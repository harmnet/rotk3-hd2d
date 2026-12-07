package com.qkzz.rotk3hd2d;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.InputDevice;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * 三國志列傳 HD-2D — 单一全屏 WebView 容器。
 *
 * 打包时 build.sh 会把 web-dist/ 整体复制到 app/src/main/assets/web/，
 * 因此这里固定加载 file:///android_asset/web/index.html，页面内的
 * 相对路径（图片 / JS / CSS）由 WebView 按 assets/web/ 解析。
 */
public class MainActivity extends Activity {

    private static final String START_URL = "file:///android_asset/web/index.html";
    private WebView webView;

    // ===== 藍牙遊戲手柄（KeyEvent / MotionEvent 對應 Web 層 gamepad.ts） =====
    private String lastDir = null;
    private long nextRepeatAt = 0;
    private long lastPadAnnounce = 0L;
    private String lastPadName = null;
    private int lastPadDeviceId = -1;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams attrs = getWindow().getAttributes();
            attrs.layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(attrs);
        }
        getWindow().setStatusBarColor(Color.BLACK);
        getWindow().setNavigationBarColor(Color.BLACK);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.BLACK);
        configureSettings(webView.getSettings());
        hardenInput(webView);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                // 纯本地单页：禁止任何导航离开游戏页面
                return true;
            }

            @Override
            @SuppressWarnings("deprecation")
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return true;
            }
        });
        webView.setWebChromeClient(new WebChromeClient());

        setContentView(webView);
        hideSystemUi();
        webView.loadUrl(START_URL);
    }

    private void configureSettings(WebSettings settings) {
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);          // localStorage / sessionStorage
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);            // 允许 file:// 访问 assets
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccessFromFileURLs(true);   // 本地页面可读同源 file 资源
        settings.setAllowUniversalAccessFromFileURLs(true); // 图片/JS 相对路径；不用于网络
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(false);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setTextZoom(100);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        // 纯静态单机游戏：直接阻断一切网络加载（无 INTERNET 权限，双保险）
        settings.setBlockNetworkLoads(true);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            settings.setSafeBrowsingEnabled(false);
        }
    }

    private void hardenInput(WebView view) {
        view.setVerticalScrollBarEnabled(false);
        view.setHorizontalScrollBarEnabled(false);
        view.setOverScrollMode(View.OVER_SCROLL_NEVER);
        view.setLongClickable(false);
        view.setHapticFeedbackEnabled(false);
        view.setOnLongClickListener(new View.OnLongClickListener() {
            @Override
            public boolean onLongClick(View v) {
                // 吞掉长按，避免文本选择 / 复制菜单 / 图片保存菜单
                return true;
            }
        });
    }

    private void hideSystemUi() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null) {
                controller.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                controller.setSystemBarsBehavior(
                        WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    // ===== 遊戲手柄 =====
    private void sendGamepadAction(String action) {
        if (webView == null || action == null) return;
        webView.evaluateJavascript(
                "window.__gamepadAction && window.__gamepadAction('" + action + "');", null);
    }

    private void announceGamepad(InputDevice device, String fallbackName) {
        long now = SystemClock.uptimeMillis();
        String name = device != null && device.getName() != null ? device.getName() : fallbackName;
        int id = device != null ? device.getId() : -1;
        if (name.equals(lastPadName) && id == lastPadDeviceId && now - lastPadAnnounce < 5000) return;
        lastPadName = name;
        lastPadDeviceId = id;
        lastPadAnnounce = now;
        String safe = name.replace("\\", "").replace("'", "").replace("\"", "");
        if (webView != null) {
            webView.evaluateJavascript(
                    "window.__gamepadConnected && window.__gamepadConnected('" + safe + "');", null);
        }
    }

    private boolean handleDirectionalKey(int keyCode, KeyEvent event) {
        String dir;
        switch (keyCode) {
            case KeyEvent.KEYCODE_DPAD_UP: dir = "up"; break;
            case KeyEvent.KEYCODE_DPAD_DOWN: dir = "down"; break;
            case KeyEvent.KEYCODE_DPAD_LEFT: dir = "left"; break;
            case KeyEvent.KEYCODE_DPAD_RIGHT: dir = "right"; break;
            default: return false;
        }
        if (event.getAction() == KeyEvent.ACTION_DOWN) {
            long now = SystemClock.uptimeMillis();
            if (event.getRepeatCount() > 0) {
                if (now < nextRepeatAt) return true;
                nextRepeatAt = now + 90;
            } else {
                nextRepeatAt = now + 280;
            }
            sendGamepadAction(dir);
        }
        return true;
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        int code = event.getKeyCode();
        if (handleDirectionalKey(code, event)) return true;
        String action = null;
        switch (code) {
            case KeyEvent.KEYCODE_BUTTON_A: action = "confirm"; break;
            case KeyEvent.KEYCODE_BUTTON_B: action = "back"; break;
            case KeyEvent.KEYCODE_BUTTON_X: action = "log"; break;
            case KeyEvent.KEYCODE_BUTTON_Y: action = "roster"; break;
            case KeyEvent.KEYCODE_BUTTON_L1: action = "tabPrev"; break;
            case KeyEvent.KEYCODE_BUTTON_R1: action = "tabNext"; break;
            case KeyEvent.KEYCODE_BUTTON_L2: action = "tabPrev"; break;
            case KeyEvent.KEYCODE_BUTTON_R2: action = "tabNext"; break;
            case KeyEvent.KEYCODE_BUTTON_START: action = "menu"; break;
            case KeyEvent.KEYCODE_BUTTON_SELECT: action = "select"; break;
            default: break;
        }
        if (action == null) return super.dispatchKeyEvent(event);
        if (event.getAction() == KeyEvent.ACTION_DOWN) {
            announceGamepad(event.getDevice(), "藍牙手柄");
            sendGamepadAction(action);
        }
        return true;
    }

    @Override
    public boolean dispatchGenericMotionEvent(MotionEvent event) {
        int source = event.getSource();
        boolean joystick = (source & InputDevice.SOURCE_JOYSTICK) == InputDevice.SOURCE_JOYSTICK
                || (source & InputDevice.SOURCE_GAMEPAD) == InputDevice.SOURCE_GAMEPAD;
        if (joystick && event.getAction() == MotionEvent.ACTION_MOVE) {
            float hatX = event.getAxisValue(MotionEvent.AXIS_HAT_X);
            float hatY = event.getAxisValue(MotionEvent.AXIS_HAT_Y);
            float x = event.getAxisValue(MotionEvent.AXIS_X);
            float y = event.getAxisValue(MotionEvent.AXIS_Y);
            float z = event.getAxisValue(MotionEvent.AXIS_Z);
            float rz = event.getAxisValue(MotionEvent.AXIS_RZ);
            String dir = null;
            if (Math.abs(hatX) > 0.5f) dir = hatX > 0 ? "right" : "left";
            else if (Math.abs(hatY) > 0.5f) dir = hatY > 0 ? "down" : "up";
            else if (Math.abs(x) > 0.5f || Math.abs(y) > 0.5f) {
                dir = Math.abs(x) > Math.abs(y) ? (x > 0 ? "right" : "left") : (y > 0 ? "down" : "up");
            } else if (Math.abs(z) > 0.5f || Math.abs(rz) > 0.5f) {
                dir = Math.abs(z) > Math.abs(rz) ? (z > 0 ? "right" : "left") : (rz > 0 ? "down" : "up");
            }
            if (dir != null) {
                long now = SystemClock.uptimeMillis();
                if (!dir.equals(lastDir)) {
                    lastDir = dir;
                    nextRepeatAt = now + 280;
                    announceGamepad(event.getDevice(), "藍牙手柄");
                    sendGamepadAction(dir);
                } else if (now >= nextRepeatAt) {
                    nextRepeatAt = now + 90;
                    sendGamepadAction(dir);
                }
                return true;
            } else {
                lastDir = null;
            }
        }
        return super.dispatchGenericMotionEvent(event);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            hideSystemUi();
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (webView != null) {
            webView.onPause();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
        }
        hideSystemUi();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.loadUrl("about:blank");
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        // 游戏中误触返回键不退出，最小化回桌面
        moveTaskToBack(true);
    }
}