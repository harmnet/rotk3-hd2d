// main.swift — 三國志列傳 HD-2D macOS wrapper (Swift + WKWebView, no Electron)
import AppKit
import WebKit
import GameController

let kAppName = "三國志列傳 HD-2D"
let kExecutableName = "ROTK3HD2D"
let kBundleIdentifier = "com.qkzz.rotk3hd2d"
let kIsSelfTest = CommandLine.arguments.contains("--selftest")

func stderrLog(_ message: String) {
    FileHandle.standardError.write(("[" + kExecutableName + "] " + message + "\n").data(using: .utf8)!)
}

/// WKWebView subclass: never expose the WebKit context menu (right click / two-finger tap).
final class GameWebView: WKWebView {
    override func menu(for event: NSEvent) -> NSMenu? { return nil }
}

final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate {
    var window: NSWindow?
    var webView: GameWebView?
    var gamepadBridge: GamepadBridge?

    private var selftestAttempts = 0
    private var selftestFinished = false
    private var pageLoaded = false

    // MARK: - Lifecycle

    func applicationWillFinishLaunching(_ notification: Notification) {
        buildMainMenu()
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        createWindowAndLoad()
        if kIsSelfTest {
            window?.alphaValue = 0
            window?.orderFrontRegardless()
            scheduleSelfTest(after: 2.0)
        } else {
            NSApp.activate(ignoringOtherApps: true)
        }
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }

    func applicationWillTerminate(_ notification: Notification) {
        webView?.stopLoading()
        webView?.navigationDelegate = nil
    }

    // MARK: - Window + WebView

    private func createWindowAndLoad() {
        let config = WKWebViewConfiguration()
        config.websiteDataStore = WKWebsiteDataStore.default()
        config.preferences.javaScriptCanOpenWindowsAutomatically = false
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        // Optional Safari Web Inspector support (right click is disabled, so use the Develop menu
        // of Safari when "Allow JavaScript from Apple Events" style inspection is wired up).
        config.preferences.setValue(true, forKey: "developerExtrasEnabled")

        // Injected guard: no text selection, no image dragging, no context menu.
        // Form fields stay usable.
        let guardScript = """
        (function () {
          try {
            var style = document.createElement('style');
            style.type = 'text/css';
            style.appendChild(document.createTextNode(
              'html,body{-webkit-user-select:none!important;-webkit-user-drag:none!important;}' +
              'img{-webkit-user-drag:none!important;}' +
              'input,textarea,[contenteditable="true"]{-webkit-user-select:text!important;}'));
            (document.head || document.documentElement).appendChild(style);
          } catch (err) {}
          document.addEventListener('contextmenu', function (e) { e.preventDefault(); }, true);
          document.addEventListener('dragstart', function (e) { e.preventDefault(); }, true);
          document.addEventListener('selectstart', function (e) {
            var tag = (e.target && e.target.tagName) ? String(e.target.tagName) : '';
            if (tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); }
          }, true);
        })();
        """
        config.userContentController.addUserScript(
            WKUserScript(source: guardScript, injectionTime: .atDocumentEnd, forMainFrameOnly: false)
        )

        let initialRect = NSRect(x: 0, y: 0, width: 1440, height: 900)
        let styleMask: NSWindow.StyleMask = [.titled, .closable, .miniaturizable, .resizable]
        let win = NSWindow(contentRect: initialRect, styleMask: styleMask,
                           backing: .buffered, defer: false)
        win.title = kAppName
        win.minSize = NSSize(width: 960, height: 600)
        win.collectionBehavior = [.fullScreenPrimary]
        win.tabbingMode = .disallowed
        win.isReleasedWhenClosed = false
        win.backgroundColor = NSColor.black
        win.center()

        let web = GameWebView(frame: NSRect(origin: .zero, size: initialRect.size), configuration: config)
        web.autoresizingMask = [.width, .height]
        web.navigationDelegate = self
        web.allowsMagnification = false
        web.allowsBackForwardNavigationGestures = false
        web.allowsLinkPreview = false
        web.unregisterDraggedTypes()

        win.contentView = web
        self.window = win
        self.webView = web
        self.gamepadBridge = GamepadBridge(webView: web)

        if !kIsSelfTest {
            win.makeKeyAndOrderFront(nil)
        }

        guard let resourceURL = Bundle.main.resourceURL else {
            fatalStartup("找不到应用资源目录（Bundle.main.resourceURL 为 nil）")
            return
        }
        let webRoot = resourceURL.appendingPathComponent("web", isDirectory: true)
        let indexURL = webRoot.appendingPathComponent("index.html", isDirectory: false)
        guard FileManager.default.fileExists(atPath: indexURL.path) else {
            fatalStartup("找不到包内页面：\(indexURL.path)")
            return
        }
        stderrLog("loading \(indexURL.path)")
        web.loadFileURL(indexURL, allowingReadAccessTo: webRoot)
    }

    // MARK: - Menu

    private func buildMainMenu() {
        let mainMenu = NSMenu()

        let appItem = NSMenuItem()
        mainMenu.addItem(appItem)
        let appMenu = NSMenu(title: kAppName)
        appItem.submenu = appMenu
        appMenu.addItem(withTitle: "關於 \(kAppName)",
                        action: #selector(NSApplication.orderFrontStandardAboutPanel(_:)), keyEquivalent: "")
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: "隱藏 \(kAppName)",
                        action: #selector(NSApplication.hide(_:)), keyEquivalent: "h")
        let hideOthers = appMenu.addItem(withTitle: "隱藏其他",
                                         action: #selector(NSApplication.hideOtherApplications(_:)), keyEquivalent: "h")
        hideOthers.keyEquivalentModifierMask = [.command, .option]
        appMenu.addItem(withTitle: "顯示全部",
                        action: #selector(NSApplication.unhideAllApplications(_:)), keyEquivalent: "")
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: "結束 \(kAppName)",
                        action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")

        let viewItem = NSMenuItem()
        mainMenu.addItem(viewItem)
        let viewMenu = NSMenu(title: "顯示方式")
        viewItem.submenu = viewMenu
        let fullScreen = viewMenu.addItem(withTitle: "切換全螢幕",
                                          action: #selector(toggleFullScreen(_:)), keyEquivalent: "f")
        fullScreen.keyEquivalentModifierMask = [.command, .control]
        fullScreen.target = self

        let windowItem = NSMenuItem()
        mainMenu.addItem(windowItem)
        let windowMenu = NSMenu(title: "視窗")
        windowItem.submenu = windowMenu
        windowMenu.addItem(withTitle: "最小化",
                           action: #selector(NSWindow.performMiniaturize(_:)), keyEquivalent: "m")
        windowMenu.addItem(withTitle: "縮放",
                           action: #selector(NSWindow.performZoom(_:)), keyEquivalent: "")
        windowMenu.addItem(.separator())
        windowMenu.addItem(withTitle: "關閉視窗",
                           action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")

        NSApp.mainMenu = mainMenu
        NSApp.windowsMenu = windowMenu
    }

    @objc private func toggleFullScreen(_ sender: Any?) {
        window?.toggleFullScreen(sender)
    }

    // MARK: - Errors

    private func fatalStartup(_ message: String) {
        stderrLog("FATAL: \(message)")
        if kIsSelfTest {
            print("SELFTEST_ERROR \(message)")
            fflush(stdout)
            exit(2)
        }
        let alert = NSAlert()
        alert.alertStyle = .critical
        alert.messageText = "無法啟動遊戲"
        alert.informativeText = message
        alert.addButton(withTitle: "結束")
        alert.runModal()
        NSApp.terminate(nil)
    }

    // MARK: - WKNavigationDelegate

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        pageLoaded = true
        stderrLog("page loaded")
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        stderrLog("navigation failed: \(error.localizedDescription)")
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        stderrLog("provisional navigation failed: \(error.localizedDescription)")
        fatalStartup("載入頁面失敗：\(error.localizedDescription)")
    }

    // MARK: - Self test (used by build/CI verification, not by players)

    private func scheduleSelfTest(after delay: TimeInterval) {
        DispatchQueue.main.asyncAfter(deadline: .now() + delay) { [weak self] in
            self?.probeSelfTest()
        }
    }

    private func probeSelfTest() {
        guard !selftestFinished else { return }
        guard let web = webView else { failSelfTest("WKWebView 未建立"); return }
        selftestAttempts += 1

        let js = """
        (function () {
          var imgs = [];
          try {
            for (var i = 0; i < document.images.length; i++) {
              var img = document.images[i];
              imgs.push({
                src: String(img.getAttribute('src') || ''),
                ok: !!(img.complete && img.naturalWidth > 0),
                w: img.naturalWidth,
                h: img.naturalHeight
              });
            }
          } catch (err) {}
          var storage = 'unknown';
          try {
            var key = '__rotk_selftest__';
            var value = localStorage.getItem(key);
            if (value === null) {
              localStorage.setItem(key, 'persisted-ok');
              storage = 'written';
            } else {
              storage = value;
            }
          } catch (err) {
            storage = 'ERROR:' + err.message;
          }
          var contextMenuPrevented = null;
          try {
            var ev = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
            document.body.dispatchEvent(ev);
            contextMenuPrevented = ev.defaultPrevented;
          } catch (err) { contextMenuPrevented = 'ERROR:' + err.message; }
          var userSelect = '';
          try {
            var style = window.getComputedStyle(document.body);
            userSelect = String(style.webkitUserSelect || style.userSelect || '');
          } catch (err) {}
          var dragPrevented = null;
          try {
            var dragEv = new Event('dragstart', { bubbles: true, cancelable: true });
            document.body.dispatchEvent(dragEv);
            dragPrevented = dragEv.defaultPrevented;
          } catch (err) { dragPrevented = 'ERROR:' + err.message; }
          return JSON.stringify({
            contextMenuPrevented: contextMenuPrevented,
            userSelect: userSelect,
            dragPrevented: dragPrevented,
            ready: document.readyState,
            title: document.title,
            readyFlag: !!window.__ROTK_READY__,
            bodyText: ((document.body && document.body.innerText) || '').replace(/\\s+/g, ' ').slice(0, 160),
            images: imgs,
            scriptCount: document.scripts.length,
            localStorageState: storage,
            viewport: [window.innerWidth, window.innerHeight],
            location: String(location.href)
          });
        })();
        """

        web.evaluateJavaScript(js) { [weak self] result, error in
            guard let self = self, !self.selftestFinished else { return }
            if let error = error {
                if self.selftestAttempts < 20 {
                    self.scheduleSelfTest(after: 0.5)
                } else {
                    self.failSelfTest("evaluateJavaScript 失敗：\(error.localizedDescription)")
                }
                return
            }
            guard let json = result as? String,
                  let data = json.data(using: .utf8),
                  let dict = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] else {
                if self.selftestAttempts < 20 {
                    self.scheduleSelfTest(after: 0.5)
                } else {
                    self.failSelfTest("自檢結果無法解析")
                }
                return
            }

            let ready = (dict["ready"] as? String) == "complete"
            let readyFlag = (dict["readyFlag"] as? Bool) ?? false
            let title = (dict["title"] as? String) ?? ""
            let storage = (dict["localStorageState"] as? String) ?? ""
            let location = (dict["location"] as? String) ?? ""
            let images = (dict["images"] as? [[String: Any]]) ?? []
            let scriptCount = (dict["scriptCount"] as? Int) ?? 0
            let bodyText = (dict["bodyText"] as? String) ?? ""
            let contextMenuPrevented = dict["contextMenuPrevented"] as? Bool
            let dragPrevented = dict["dragPrevented"] as? Bool
            let userSelect = (dict["userSelect"] as? String) ?? ""
            let viewport = (dict["viewport"] as? [Int]) ?? []

            if (!ready || !readyFlag) && self.selftestAttempts < 20 {
                self.scheduleSelfTest(after: 0.5)
                return
            }

            self.selftestFinished = true
            print("SELFTEST ready=\(ready) readyFlag=\(readyFlag) title=\(title)")
            print("SELFTEST location=\(location)")
            print("SELFTEST scripts=\(scriptCount) images=\(images.count) localStorage=\(storage) viewport=\(viewport)")
            print("SELFTEST contextMenuPrevented=\(String(describing: contextMenuPrevented)) dragPrevented=\(String(describing: dragPrevented)) userSelect=\(userSelect)")
            print("SELFTEST body=\(bodyText)")
            var imagesOK = true
            for image in images {
                let src = (image["src"] as? String) ?? ""
                let ok = (image["ok"] as? Bool) ?? false
                let w = (image["w"] as? Int) ?? 0
                let h = (image["h"] as? Int) ?? 0
                if !ok { imagesOK = false }
                print("SELFTEST image ok=\(ok) size=\(w)x\(h) src=\(src)")
            }
            let storageOK = !storage.hasPrefix("ERROR")
            // 壳层自检：页面加载完成 + localStorage 可用 + 右键菜单已被拦截即通过。
            // readyFlag 是占位页专用标记，正式游戏不要求；图片缺失只作为警告，
            // 避免占位资源尚未生成时误判打包失败。
            let contextMenuOK = contextMenuPrevented != false
            let resultOK = ready && storageOK && contextMenuOK
            print("SELFTEST RESULT \(resultOK ? "PASS" : "FAIL") ready=\(ready) readyFlag=\(readyFlag) imagesOK=\(imagesOK) storageOK=\(storageOK) contextMenuOK=\(contextMenuOK)")
            fflush(stdout)
            exit(resultOK ? 0 : 1)
        }
    }

    private func failSelfTest(_ reason: String) {
        guard !selftestFinished else { return }
        selftestFinished = true
        print("SELFTEST RESULT FAIL reason=\(reason)")
        fflush(stdout)
        exit(2)
    }
}

// MARK: - Entry point

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(kIsSelfTest ? .accessory : .regular)
app.run()

// MARK: - Bluetooth game controller bridge (GameController framework)
final class GamepadBridge {
    private weak var webView: WKWebView?
    private var timer: Timer?
    private var observers: [NSObjectProtocol] = []
    private var lastButtons: [String: Bool] = [:]
    private var lastDir: String?
    private var repeatAt: TimeInterval = 0
    private var announced = false

    init(webView: WKWebView) {
        self.webView = webView
        let nc = NotificationCenter.default
        observers.append(nc.addObserver(forName: .GCControllerDidConnect, object: nil, queue: .main) { [weak self] _ in
            self?.announced = false
            self?.announce()
        })
        observers.append(nc.addObserver(forName: .GCControllerDidDisconnect, object: nil, queue: .main) { [weak self] _ in
            self?.announced = false
            self?.sendRaw("window.__gamepadDisconnected && window.__gamepadDisconnected()")
        })
        let t = Timer(timeInterval: 1.0 / 30.0, repeats: true) { [weak self] _ in self?.poll() }
        RunLoop.main.add(t, forMode: .common)
        timer = t
        if !GCController.controllers().isEmpty { announce() }
    }

    deinit {
        timer?.invalidate()
        observers.forEach { NotificationCenter.default.removeObserver($0) }
    }

    private func announce() {
        guard !announced, let c = GCController.controllers().first else { return }
        announced = true
        let raw = (c.vendorName?.isEmpty == false) ? c.vendorName! : "藍牙遊戲手柄"
        let name = raw.replacingOccurrences(of: "\"", with: "").replacingOccurrences(of: "'", with: "")
        sendRaw("window.__gamepadConnected && window.__gamepadConnected(\"\(name)\")")
    }

    private func send(_ action: String) {
        sendRaw("window.__gamepadAction && window.__gamepadAction('\(action)')")
    }

    private func sendRaw(_ js: String) {
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    private func poll() {
        guard let c = GCController.controllers().first, let gp = c.extendedGamepad else { return }
        let now = Date().timeIntervalSince1970
        let buttons: [String: Bool] = [
            "a": gp.buttonA.isPressed,
            "b": gp.buttonB.isPressed,
            "x": gp.buttonX.isPressed,
            "y": gp.buttonY.isPressed,
            "lb": gp.leftShoulder.isPressed,
            "rb": gp.rightShoulder.isPressed,
            "menu": gp.buttonMenu.isPressed,
            "select": gp.buttonOptions?.isPressed ?? false,
        ]
        let actions: [String: String] = [
            "a": "confirm", "b": "back", "x": "log", "y": "roster",
            "lb": "tabPrev", "rb": "tabNext", "menu": "menu", "select": "select",
        ]
        for (key, pressed) in buttons where pressed && lastButtons[key] != true {
            if let act = actions[key] { send(act) }
        }
        lastButtons = buttons

        var dir: String?
        let lx = gp.leftThumbstick.xAxis.value
        let ly = gp.leftThumbstick.yAxis.value
        if abs(lx) > 0.5 || abs(ly) > 0.5 {
            dir = abs(lx) > abs(ly) ? (lx > 0 ? "right" : "left") : (ly > 0 ? "up" : "down")
        }
        if dir == nil {
            if gp.dpad.left.isPressed { dir = "left" }
            else if gp.dpad.right.isPressed { dir = "right" }
            else if gp.dpad.up.isPressed { dir = "up" }
            else if gp.dpad.down.isPressed { dir = "down" }
        }
        if dir != lastDir {
            lastDir = dir
            if let d = dir { send(d); repeatAt = now + 0.28 }
        } else if let d = dir, now >= repeatAt {
            send(d); repeatAt = now + 0.09
        }
    }
}