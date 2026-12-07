(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // app/src/assets.ts
  var ASSET_PATHS = {
    title_bg: "assets/hd2d/title_bg.jpg",
    map_world: "assets/hd2d/map_world.jpg",
    map_clouds: "assets/hd2d/map_clouds.png",
    map_fog: "assets/hd2d/map_fog.png",
    city_north: "assets/hd2d/city_north.jpg",
    city_center: "assets/hd2d/city_center.jpg",
    city_south: "assets/hd2d/city_south.jpg",
    city_west: "assets/hd2d/city_west.jpg",
    battle_siege: "assets/hd2d/battle_siege.jpg",
    battle_field: "assets/hd2d/battle_field.jpg",
    duel_plain: "assets/hd2d/duel_plain.jpg",
    city_sprite_a: "assets/hd2d/city_sprite_a.png",
    city_sprite_b: "assets/hd2d/city_sprite_b.png",
    city_sprite_c: "assets/hd2d/city_sprite_c.png",
    army_sprite_a: "assets/hd2d/army_sprite_a.png",
    army_sprite_b: "assets/hd2d/army_sprite_b.png",
    paper_texture: "assets/hd2d/paper_texture.jpg",
    lacquer_texture: "assets/hd2d/lacquer_texture.jpg",
    gold_ornament: "assets/hd2d/gold_ornament.png",
    seal_red: "assets/hd2d/seal_red.png",
    ink_splash: "assets/hd2d/ink_splash.png",
    victory_bg: "assets/hd2d/victory_bg.jpg",
    defeat_bg: "assets/hd2d/defeat_bg.jpg",
    unit_infantry_a: "assets/hd2d/unit_infantry_a.png",
    unit_infantry_b: "assets/hd2d/unit_infantry_b.png",
    unit_archer_a: "assets/hd2d/unit_archer_a.png",
    unit_cavalry_a: "assets/hd2d/unit_cavalry_a.png",
    unit_general_a: "assets/hd2d/unit_general_a.png",
    unit_banner_a: "assets/hd2d/unit_banner_a.png",
    duel_rider_a: "assets/hd2d/duel_rider_a.png"
  };
  var PORTRAITS = {
    liubei: "assets/hd2d/portrait_liubei.jpg",
    caocao: "assets/hd2d/portrait_caocao.jpg",
    sunjian: "assets/hd2d/portrait_sunjian.jpg",
    dongzhuo: "assets/hd2d/portrait_dongzhuo.jpg",
    yuanshao: "assets/hd2d/portrait_yuanshao.jpg",
    lvbu: "assets/hd2d/portrait_lvbu.jpg",
    guanyu: "assets/hd2d/portrait_guanyu.jpg",
    zhangfei: "assets/hd2d/portrait_zhangfei.jpg",
    zhugeliang: "assets/hd2d/portrait_zhugeliang.jpg",
    zhouyu: "assets/hd2d/portrait_zhouyu.jpg",
    zhaoyun: "assets/hd2d/portrait_zhaoyun.jpg",
    simayi: "assets/hd2d/portrait_simayi.jpg",
    liubiao: "assets/hd2d/portrait_liubiao.jpg",
    mateng: "assets/hd2d/portrait_mateng.jpg",
    sunquan: "assets/hd2d/portrait_sunquan.jpg",
    liuzhang: "assets/hd2d/portrait_liuzhang.jpg"
  };
  var PORTRAIT_BY_NAME = {
    "\u5289\u5099": "liubei",
    "\u66F9\u64CD": "caocao",
    "\u5B6B\u5805": "sunjian",
    "\u5B6B\u6B0A": "sunquan",
    "\u8463\u5353": "dongzhuo",
    "\u8881\u7D39": "yuanshao",
    "\u5289\u8868": "liubiao",
    "\u99AC\u9A30": "mateng",
    "\u5289\u748B": "liuzhang",
    "\u5442\u5E03": "lvbu",
    "\u95DC\u7FBD": "guanyu",
    "\u5F35\u98DB": "zhangfei",
    "\u8AF8\u845B\u4EAE": "zhugeliang",
    "\u5468\u745C": "zhouyu",
    "\u8D99\u96F2": "zhaoyun",
    "\u53F8\u99AC\u61FF": "simayi"
  };
  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }
  async function loadAssets(onProgress) {
    const keys = Object.keys(ASSET_PATHS);
    const total = keys.length + Object.keys(PORTRAITS).length;
    let done = 0;
    const bank = {
      images: {},
      portraits: {},
      ready: false,
      get(key) {
        return this.images[key];
      },
      portrait(name) {
        const slug = PORTRAIT_BY_NAME[name];
        return slug ? this.portraits[slug] : void 0;
      }
    };
    await Promise.all(keys.map(async (key) => {
      const img = await loadImage(ASSET_PATHS[key]);
      if (img) bank.images[key] = img;
      done++;
      onProgress?.(done / total);
    }));
    await Promise.all(Object.entries(PORTRAITS).map(async ([slug, src]) => {
      const img = await loadImage(src);
      if (img) bank.portraits[slug] = img;
      done++;
      onProgress?.(done / total);
    }));
    bank.ready = true;
    return bank;
  }

  // app/src/data/game-data.json
  var game_data_default = { cities: [{ id: 1, name: "\u8944\u5E73", region: "\u5E7D\u5DDE", x: 0.899, y: 0.047, neighbors: [2, 5, 4] }, { id: 2, name: "\u858A\u7E23", region: "\u5E7D\u5DDE", x: 0.733, y: 0.065, neighbors: [3, 1, 4] }, { id: 3, name: "\u4EE3\u7E23", region: "\u5E7D\u5DDE", x: 0.606, y: 0.115, neighbors: [13, 4, 2] }, { id: 4, name: "\u4FE1\u90FD", region: "\u5180\u5DDE", x: 0.668, y: 0.222, neighbors: [7, 5, 3] }, { id: 5, name: "\u81E8\u6DC4", region: "\u9752\u5DDE", x: 0.775, y: 0.248, neighbors: [4, 6, 7] }, { id: 6, name: "\u4E0B\u90B3", region: "\u5F90\u5DDE", x: 0.797, y: 0.365, neighbors: [5, 9, 8] }, { id: 7, name: "\u6FEE\u967D", region: "\u5157\u5DDE", x: 0.657, y: 0.289, neighbors: [4, 24, 5] }, { id: 8, name: "\u5EFA\u696D", region: "\u63DA\u5DDE", x: 0.881, y: 0.494, neighbors: [9, 10, 6] }, { id: 9, name: "\u58FD\u6625", region: "\u63DA\u5DDE", x: 0.747, y: 0.482, neighbors: [15, 6, 8] }, { id: 10, name: "\u5EFA\u5B89", region: "\u63DA\u5DDE", x: 0.842, y: 0.628, neighbors: [11, 8, 9] }, { id: 11, name: "\u5357\u660C", region: "\u63DA\u5DDE", x: 0.724, y: 0.618, neighbors: [10, 17, 9] }, { id: 12, name: "\u756A\u79BA", region: "\u4EA4\u5DDE", x: 0.697, y: 0.782, neighbors: [19, 11, 10] }, { id: 13, name: "\u6649\u967D", region: "\u5E76\u5DDE", x: 0.518, y: 0.163, neighbors: [21, 3, 14] }, { id: 14, name: "\u6D1B\u967D", region: "\u53F8\u96B8", x: 0.529, y: 0.311, neighbors: [24, 21, 22] }, { id: 15, name: "\u5B89\u57CE", region: "\u8C6B\u5DDE(\u63A8\u5B9A)", x: 0.627, y: 0.462, neighbors: [17, 24, 16] }, { id: 16, name: "\u65B0\u91CE", region: "\u834A\u5DDE", x: 0.518, y: 0.467, neighbors: [26, 15, 18] }, { id: 17, name: "\u6C5F\u590F", region: "\u834A\u5DDE", x: 0.609, y: 0.551, neighbors: [15, 18, 16] }, { id: 18, name: "\u6C5F\u9675", region: "\u834A\u5DDE", x: 0.512, y: 0.587, neighbors: [26, 17, 16] }, { id: 19, name: "\u81E8\u6E58", region: "\u834A\u5DDE", x: 0.583, y: 0.69, neighbors: [18, 17, 12] }, { id: 20, name: "\u5408\u6D66", region: "\u4EA4\u5DDE", x: 0.466, y: 0.8, neighbors: [28, 19, 18] }, { id: 21, name: "\u5E73\u967D", region: "\u5E76\u5DDE", x: 0.492, y: 0.231, neighbors: [13, 22, 14] }, { id: 22, name: "\u81E8\u6649", region: "\u53F8\u96B8", x: 0.424, y: 0.284, neighbors: [23, 21, 14] }, { id: 23, name: "\u9577\u5B89", region: "\u53F8\u96B8", x: 0.371, y: 0.339, neighbors: [22, 25, 31] }, { id: 24, name: "\u8A31\u660C", region: "\u8C6B\u5DDE", x: 0.593, y: 0.364, neighbors: [14, 7, 15] }, { id: 25, name: "\u897F\u57CE", region: "\u834A\u5DDE", x: 0.364, y: 0.442, neighbors: [23, 27, 31] }, { id: 26, name: "\u8944\u967D", region: "\u834A\u5DDE", x: 0.464, y: 0.51, neighbors: [16, 27, 18] }, { id: 27, name: "\u6C38\u5B89", region: "\u834A\u5DDE", x: 0.389, y: 0.549, neighbors: [26, 25, 18] }, { id: 28, name: "\u4E14\u862D", region: "\u76CA\u5DDE", x: 0.329, y: 0.725, neighbors: [32, 33, 20] }, { id: 29, name: "\u9F8D\u7DE8", region: "\u4EA4\u5DDE", x: 0.247, y: 0.917, neighbors: [33, 28, 40] }, { id: 30, name: "\u81E8\u6D87", region: "\u6DBC\u5DDE", x: 0.298, y: 0.217, neighbors: [23, 22, 36] }, { id: 31, name: "\u6F22\u4E2D", region: "\u76CA\u5DDE", x: 0.265, y: 0.379, neighbors: [23, 25, 30] }, { id: 32, name: "\u6C5F\u5DDE", region: "\u76CA\u5DDE", x: 0.265, y: 0.592, neighbors: [27, 28, 25] }, { id: 33, name: "\u5B9B\u6EAB", region: "\u76CA\u5DDE", x: 0.197, y: 0.805, neighbors: [29, 39, 40] }, { id: 34, name: "\u59D1\u81E7", region: "\u6DBC\u5DDE", x: 0.067, y: 0.063, neighbors: [35, 36, 30] }, { id: 35, name: "\u897F\u90FD", region: "\u6DBC\u5DDE", x: 0.048, y: 0.174, neighbors: [36, 34, 30] }, { id: 36, name: "\u8944\u6B66", region: "\u6DBC\u5DDE", x: 0.138, y: 0.234, neighbors: [35, 30, 34] }, { id: 37, name: "\u6210\u90FD", region: "\u76CA\u5DDE", x: 0.089, y: 0.474, neighbors: [38, 31, 32] }, { id: 38, name: "\u6B66\u967D", region: "\u76CA\u5DDE", x: 0.079, y: 0.536, neighbors: [37, 39, 32] }, { id: 39, name: "\u96F2\u5357", region: "\u76CA\u5DDE", x: 0.09, y: 0.717, neighbors: [40, 33, 38] }, { id: 40, name: "\u4E0D\u97CB", region: "\u76CA\u5DDE", x: 0.056, y: 0.819, neighbors: [39, 33, 29] }], villages: [{ x: 0.237, y: 0.169 }, { x: 0.709, y: 0.384 }, { x: 0.209, y: 0.458 }, { x: 0.434, y: 0.666 }, { x: 0.808, y: 0.746 }, { x: 0.127, y: 0.838 }], factions: [{ name: "\u516C\u5B6B\u74DA", color: "#556774", accent: "#b9cad6" }, { name: "\u5289\u5099", color: "#3f8f5f", accent: "#9fd6b4" }, { name: "\u5289\u7109", color: "#8b2e2e", accent: "#e3adad" }, { name: "\u5289\u8868", color: "#2b7a8c", accent: "#9fd6e2" }, { name: "\u58EB\u71EE", color: "#17796a", accent: "#a3dbd0" }, { name: "\u5B54\u878D", color: "#2e86c1", accent: "#b1d7f2" }, { name: "\u5B6B\u5805", color: "#b23a2f", accent: "#eba79c" }, { name: "\u5F35\u9B6F", color: "#7d3c98", accent: "#d4b3e6" }, { name: "\u66F9\u64CD", color: "#3a5f9e", accent: "#9db9ea" }, { name: "\u738B\u6717", color: "#1f8a78", accent: "#a3e2d6" }, { name: "\u8463\u5353", color: "#5e3a72", accent: "#bda6cf" }, { name: "\u8881\u7D39", color: "#a9892f", accent: "#ead9a0" }, { name: "\u8881\u8853", color: "#b7950b", accent: "#f2dd97" }, { name: "\u9676\u8B19", color: "#8a5a2b", accent: "#e2c3a0" }, { name: "\u99AC\u9A30", color: "#a85a24", accent: "#eec09f" }, { name: "\u5289\u748B", color: "#7d6608", accent: "#dfce8d" }, { name: "\u5B6B\u6B0A", color: "#c0392b", accent: "#f0a396" }], officers: [{ id: 1, name: "\u4F0A\u7C4D", kana: "\u30A4\u30BB\u30AD", stats: { stamina: 46, might: 25, intellect: 90, virtue: 77, loyalty: 76 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: {} }, { id: 2, name: "\u5C39\u6977", kana: "\u30A4\u30F3\u30AB\u30A4", stats: { stamina: 63, might: 60, intellect: 48, virtue: 51, loyalty: 66 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 3 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 3, name: "\u4E8E\u7981", kana: "\u30A6\u30AD\u30F3", stats: { stamina: 92, might: 95, intellect: 48, virtue: 58, loyalty: 91 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 22 } }, manual: {} }, { id: 4, name: "\u8881\u7199", kana: "\u30A8\u30F3\u30AD", stats: { stamina: 67, might: 75, intellect: 51, virtue: 61, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 2 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 5, name: "\u8881\u7D39", kana: "\u30A8\u30F3\u30B7\u30E7\u30A6", stats: { stamina: 65, might: 50, intellect: 68, virtue: 59, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 4 }, "2": { kind: "lord", faction: null, city: 1 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 65, might: 50, intel: 88, virt: 59, bunkan: 170, bukan: 110 } }, { id: 6, name: "\u8881\u5C1A", kana: "\u30A8\u30F3\u30B7\u30E7\u30A6", stats: { stamina: 78, might: 80, intellect: 71, virtue: 60, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 2 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 7, name: "\u8881\u8B5A", kana: "\u30A8\u30F3\u30BF\u30F3", stats: { stamina: 80, might: 71, intellect: 31, virtue: 43, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 8, name: "\u95BB\u5703", kana: "\u30A8\u30F3\u30DB", stats: { stamina: 54, might: 34, intellect: 80, virtue: 58, loyalty: 70 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 36 } }, manual: {} }, { id: 9, name: "\u738B\u6977", kana: "\u30AA\u30A6\u30AB\u30A4", stats: { stamina: 62, might: 61, intellect: 88, virtue: 75, loyalty: 76 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 9 } }, manual: {} }, { id: 10, name: "\u738B\u7CB2", kana: "\u30AA\u30A6\u30B5\u30F3", stats: { stamina: 61, might: 39, intellect: 91, virtue: 50, loyalty: 52 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 } }, manual: {} }, { id: 11, name: "\u738B\u4FEE", kana: "\u30AA\u30A6\u30B7\u30E5\u30A6", stats: { stamina: 52, might: 42, intellect: 77, virtue: 70, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 } }, manual: {} }, { id: 12, name: "\u738B\u5FE0", kana: "\u30AA\u30A6\u30C1\u30E5\u30A6", stats: { stamina: 72, might: 81, intellect: 54, virtue: 60, loyalty: 63 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 13, name: "\u738B\u5E73", kana: "\u30AA\u30A6\u30D8\u30A4", stats: { stamina: 85, might: 89, intellect: 65, virtue: 70, loyalty: 65 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 28 } }, manual: {} }, { id: 14, name: "\u738B\u752B", kana: "\u30AA\u30A6\u30DB", stats: { stamina: 72, might: 58, intellect: 79, virtue: 76, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 25 } }, manual: {} }, { id: 15, name: "\u738B\u7D2F", kana: "\u30AA\u30A6\u30EB\u30A4", stats: { stamina: 62, might: 30, intellect: 74, virtue: 75, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 32 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 16, name: "\u84AF\u8D8A", kana: "\u30AB\u30A4\u30A8\u30C4", stats: { stamina: 53, might: 47, intellect: 85, virtue: 61, loyalty: 70 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 17, name: "\u84AF\u826F", kana: "\u30AB\u30A4\u30EA\u30E7\u30A6", stats: { stamina: 60, might: 57, intellect: 89, virtue: 72, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "wild", faction: null, city: 16 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 17 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 18, name: "\u8CC8\u83EF", kana: "\u30AB\u30AB", stats: { stamina: 72, might: 73, intellect: 53, virtue: 63, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 20 } }, manual: {} }, { id: 19, name: "\u83EF\u6B46", kana: "\u30AB\u30AD\u30F3", stats: { stamina: 66, might: 55, intellect: 78, virtue: 88, loyalty: 31 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 } }, manual: {} }, { id: 20, name: "\u8CC8\u8A61", kana: "\u30AB\u30AF", stats: { stamina: 70, might: 27, intellect: 118, virtue: 65, loyalty: 71 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 } }, manual: { sta: 70, might: 27, intel: 118, virt: 65, bunkan: 130, bukan: 40 } }, { id: 21, name: "\u90ED\u5716", kana: "\u30AB\u30AF\u30C8", stats: { stamina: 48, might: 46, intellect: 83, virtue: 42, loyalty: 56 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 3 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 22, name: "\u90ED\u5609", kana: "\u30AB\u30AB", stats: { stamina: 45, might: 39, intellect: 128, virtue: 73, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 23, name: "\u9102\u7165", kana: "\u30AC\u30AF\u30AB\u30F3", stats: { stamina: 87, might: 91, intellect: 37, virtue: 70, loyalty: 64 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 32 }, "3": { kind: "wild", faction: null, city: 39 } }, manual: {} }, { id: 24, name: "\u90ED\u6C5C", kana: "\u30AB\u30AF\u30B7", stats: { stamina: 76, might: 78, intellect: 41, virtue: 39, loyalty: 52 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 23 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 25, name: "\u6A02\u9032", kana: "\u30AC\u30AF\u30B7\u30F3", stats: { stamina: 85, might: 92, intellect: 54, virtue: 66, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {} }, { id: 26, name: "\u90ED\u6DEE", kana: "\u30AB\u30AF\u30EF\u30A4", stats: { stamina: 71, might: 75, intellect: 90, virtue: 86, loyalty: 92 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: {} }, { id: 27, name: "\u590F\u4FAF\u6DF5", kana: "\u30AB\u30B3\u30A6\u30A8\u30F3", stats: { stamina: 88, might: 89, intellect: 46, virtue: 76, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: {} }, { id: 28, name: "\u590F\u4FAF\u60C7", kana: "\u30AB\u30B3\u30A6\u30C8\u30F3", stats: { stamina: 95, might: 109, intellect: 61, virtue: 77, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 } }, manual: { sta: 95, might: 109, intel: 61, virt: 77, bunkan: 50, bukan: 130 } }, { id: 29, name: "\u590F\u4FAF\u9738", kana: "\u30AB\u30B3\u30A6\u30CF", stats: { stamina: 80, might: 82, intellect: 77, virtue: 73, loyalty: 62 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: {} }, { id: 30, name: "\u590F\u4FAF\u862D", kana: "\u30AB\u30B3\u30A6\u30E9\u30F3", stats: { stamina: 72, might: 73, intellect: 59, virtue: 56, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 24 } }, manual: {} }, { id: 31, name: "\u83EF\u96C4", kana: "\u30AB\u30E6\u30A6", stats: { stamina: 110, might: 98, intellect: 42, virtue: 65, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 22 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 32, name: "\u95DC\u7FBD", kana: "\u30AB\u30F3\u30A6", stats: { stamina: 126, might: 130, intellect: 89, virtue: 95, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u5099", city: 3 }, "2": { kind: "subordinate", faction: "\u5289\u5099", city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 16 } }, manual: { sta: 127, might: 130, intel: 89, virt: 95, bunkan: 40, bukan: 40 } }, { id: 33, name: "\u95DC\u5E73", kana: "\u30AB\u30F3\u30DA\u30A4", stats: { stamina: 89, might: 96, intellect: 75, virtue: 89, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 16 } }, manual: {} }, { id: 34, name: "\u97D3\u7384", kana: "\u30AB\u30F3\u30B2\u30F3", stats: { stamina: 65, might: 31, intellect: 52, virtue: 26, loyalty: 42 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 18 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 35, name: "\u97D3\u9042", kana: "\u30AB\u30F3\u30B9\u30A4", stats: { stamina: 87, might: 80, intellect: 76, virtue: 79, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 36, name: "\u95DE\u6FA4", kana: "\u30AB\u30F3\u30BF\u30AF", stats: { stamina: 76, might: 44, intellect: 92, virtue: 90, loyalty: 93 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {} }, { id: 37, name: "\u97D3\u7576", kana: "\u30AB\u30F3\u30C8\u30A6", stats: { stamina: 98, might: 87, intellect: 77, virtue: 82, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 38, name: "\u7518\u5BE7", kana: "\u30AB\u30F3\u30CD\u30A4", stats: { stamina: 108, might: 118, intellect: 94, virtue: 65, loyalty: 94 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 18 } }, manual: {} }, { id: 39, name: "\u7C21\u96CD", kana: "\u30AB\u30F3\u30E8\u30A6", stats: { stamina: 76, might: 65, intellect: 85, virtue: 87, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 28 } }, manual: {} }, { id: 40, name: "\u984F\u826F", kana: "\u30AC\u30F3\u30EA\u30E7\u30A6", stats: { stamina: 112, might: 118, intellect: 51, virtue: 64, loyalty: 91 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 41, name: "\u9B4F\u5EF6", kana: "\u30AE\u30A8\u30F3", stats: { stamina: 99, might: 108, intellect: 55, virtue: 76, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: {} }, { id: 42, name: "\u725B\u91D1", kana: "\u30AE\u30E5\u30A6\u30AD\u30F3", stats: { stamina: 83, might: 83, intellect: 62, virtue: 63, loyalty: 70 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 } }, manual: {} }, { id: 43, name: "\u8A31\u891A", kana: "\u30AD\u30E7\u30C1\u30E7", stats: { stamina: 120, might: 134, intellect: 45, virtue: 65, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 } }, manual: { sta: 120, might: 125, intel: 42, virt: 85, bunkan: 10, bukan: 95 } }, { id: 44, name: "\u8A31\u6538", kana: "\u30AD\u30E7\u30E6\u30A6", stats: { stamina: 48, might: 53, intellect: 82, virtue: 40, loyalty: 46 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 7 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 45, name: "\u5AAF\u89BD", kana: "\u30AE\u30E9\u30F3", stats: { stamina: 60, might: 65, intellect: 20, virtue: 31, loyalty: 25 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 8 } }, manual: {} }, { id: 46, name: "\u865E\u7FFB", kana: "\u30B0\u30DB\u30F3", stats: { stamina: 62, might: 41, intellect: 80, virtue: 60, loyalty: 69 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 } }, manual: {} }, { id: 47, name: "\u56B4\u984F", kana: "\u30B2\u30F3\u30AC\u30F3", stats: { stamina: 85, might: 95, intellect: 85, virtue: 85, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 32 } }, manual: {} }, { id: 48, name: "\u5433\u61FF", kana: "\u30B4\u30A4", stats: { stamina: 89, might: 91, intellect: 52, virtue: 70, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 38 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: {} }, { id: 49, name: "\u9EC3\u84CB", kana: "\u30B3\u30A6\u30AC\u30A4", stats: { stamina: 80, might: 85, intellect: 80, virtue: 86, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 18 } }, manual: { sta: 80, might: 85, intel: 80, virt: 86, bunkan: 110, bukan: 160 } }, { id: 50, name: "\u9AD8\u5E79", kana: "\u30B3\u30A6\u30AB\u30F3", stats: { stamina: 75, might: 73, intellect: 54, virtue: 68, loyalty: 65 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 1 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 51, name: "\u4FAF\u6210", kana: "\u30B3\u30A6\u30BB\u30A4", stats: { stamina: 77, might: 79, intellect: 42, virtue: 50, loyalty: 46 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 13 } }, manual: {} }, { id: 52, name: "\u4FAF\u9078", kana: "\u30B3\u30A6\u30BB\u30F3", stats: { stamina: 82, might: 86, intellect: 58, virtue: 62, loyalty: 50 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 34 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 34 } }, manual: {} }, { id: 53, name: "\u9EC3\u7956", kana: "\u30B3\u30A6\u30BD", stats: { stamina: 80, might: 75, intellect: 57, virtue: 36, loyalty: 62 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 17 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 54, name: "\u9EC3\u5FE0", kana: "\u30B3\u30A6\u30C1\u30E5\u30A6", stats: { stamina: 97, might: 120, intellect: 77, virtue: 95, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 16 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 18 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: { sta: 97, might: 120, intel: 77, virt: 95, bunkan: 100, bukan: 230 } }, { id: 55, name: "\u9AD8\u89BD", kana: "\u30B3\u30A6\u30E9\u30F3", stats: { stamina: 85, might: 83, intellect: 64, virtue: 60, loyalty: 50 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 21 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 56, name: "\u80E1\u8EEB", kana: "\u30B3\u30B7\u30F3", stats: { stamina: 72, might: 75, intellect: 38, virtue: 51, loyalty: 62 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 21 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 57, name: "\u9867\u96CD", kana: "\u30B3\u30E8\u30A6", stats: { stamina: 68, might: 56, intellect: 92, virtue: 88, loyalty: 84 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 12 } }, manual: {} }, { id: 58, name: "\u5433\u862D", kana: "\u30B4\u30E9\u30F3", stats: { stamina: 75, might: 78, intellect: 45, virtue: 65, loyalty: 60 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 32 }, "3": { kind: "wild", faction: null, city: 32 } }, manual: {} }, { id: 59, name: "\u8521\u7441", kana: "\u30B5\u30A4\u30DC\u30A6", stats: { stamina: 60, might: 73, intellect: 52, virtue: 30, loyalty: 23 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 16 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 60, name: "\u53F8\u99AC\u61FF", kana: "\u30B7\u30D0\u30A4", stats: { stamina: 62, might: 42, intellect: 137, virtue: 86, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: { sta: 62, might: 38, intel: 133, virt: 86, bunkan: 170, bukan: 35 } }, { id: 61, name: "\u5468\u5584", kana: "\u30B7\u30E5\u30A6\u30BC\u30F3", stats: { stamina: 89, might: 80, intellect: 72, virtue: 77, loyalty: 96 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 10 }, "3": { kind: "wild", faction: null, city: 10 } }, manual: {} }, { id: 62, name: "\u5468\u5009", kana: "\u30B7\u30E5\u30A6\u30BD\u30A6", stats: { stamina: 95, might: 88, intellect: 51, virtue: 70, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 16 } }, manual: {} }, { id: 63, name: "\u5468\u6CF0", kana: "\u30B7\u30E5\u30A6\u30BF\u30A4", stats: { stamina: 92, might: 89, intellect: 63, virtue: 63, loyalty: 73 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {} }, { id: 64, name: "\u5468\u9B74", kana: "\u30B7\u30E5\u30A6\u30DB\u30A6", stats: { stamina: 70, might: 54, intellect: 85, virtue: 70, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 } }, manual: {} }, { id: 65, name: "\u5468\u745C", kana: "\u30B7\u30E5\u30A6\u30E6", stats: { stamina: 85, might: 94, intellect: 132, virtue: 93, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 86, might: 92, intel: 128, virt: 93, bunkan: 105, bukan: 100 } }, { id: 66, name: "\u6731\u6853", kana: "\u30B7\u30E5\u30AB\u30F3", stats: { stamina: 83, might: 91, intellect: 83, virtue: 70, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 } }, manual: {} }, { id: 67, name: "\u6731\u7136", kana: "\u30B7\u30E5\u30BC\u30F3", stats: { stamina: 72, might: 82, intellect: 76, virtue: 72, loyalty: 83 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 26 } }, manual: {} }, { id: 68, name: "\u6731\u6CBB", kana: "\u30B7\u30E5\u30C1", stats: { stamina: 78, might: 75, intellect: 69, virtue: 80, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {} }, { id: 69, name: "\u6731\u9748", kana: "\u30B7\u30E5\u30EC\u30A4", stats: { stamina: 79, might: 83, intellect: 65, virtue: 72, loyalty: 76 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 21 } }, manual: {} }, { id: 70, name: "\u8340\u5F67", kana: "\u30B8\u30E5\u30F3\u30A4\u30AF", stats: { stamina: 68, might: 39, intellect: 124, virtue: 82, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 68, might: 37, intel: 121, virt: 82, bunkan: 150, bukan: 35 } }, { id: 71, name: "\u8340\u8AF6", kana: "\u30B8\u30E5\u30F3\u30B7\u30F3", stats: { stamina: 65, might: 30, intellect: 82, virtue: 70, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 2 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 72, name: "\u8340\u6538", kana: "\u30B8\u30E5\u30F3\u30E6\u30A6", stats: { stamina: 70, might: 42, intellect: 103, virtue: 80, loyalty: 93 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 73, name: "\u8523\u742C", kana: "\u30B7\u30E7\u30A6\u30A8\u30F3", stats: { stamina: 75, might: 57, intellect: 89, virtue: 90, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 38 } }, manual: {} }, { id: 74, name: "\u5F90\u6804", kana: "\u30B8\u30E7\u30A8\u30A4", stats: { stamina: 85, might: 87, intellect: 62, virtue: 60, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 75, name: "\u8AF8\u845B\u747E", kana: "\u30B7\u30E7\u30AB\u30C4\u30AD\u30F3", stats: { stamina: 61, might: 35, intellect: 105, virtue: 96, loyalty: 89 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 17 } }, manual: {} }, { id: 76, name: "\u8AF8\u845B\u4EAE", kana: "\u30B7\u30E7\u30AB\u30C4\u30EA\u30E7\u30A6", stats: { stamina: 68, might: 50, intellect: 149, virtue: 95, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 37 } }, manual: { sta: 68, might: 48, intel: 141, virt: 95, bunkan: 120, bukan: 20 } }, { id: 77, name: "\u5F90\u6643", kana: "\u30B8\u30E7\u30B3\u30A6", stats: { stamina: 95, might: 113, intellect: 63, virtue: 78, loyalty: 96 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {} }, { id: 78, name: "\u5F90\u5EB6", kana: "\u30B8\u30E7\u30B7\u30E7", stats: { stamina: 80, might: 80, intellect: 117, virtue: 88, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 17 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {} }, { id: 79, name: "\u5F90\u76DB", kana: "\u30B8\u30E7\u30BB\u30A4", stats: { stamina: 81, might: 85, intellect: 53, virtue: 71, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 20 } }, manual: {} }, { id: 80, name: "\u5BE9\u914D", kana: "\u30B7\u30F3\u30D1\u30A4", stats: { stamina: 51, might: 40, intellect: 88, virtue: 52, loyalty: 87 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 3 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 81, name: "\u8F9B\u6BD8", kana: "\u30B7\u30F3\u30D4", stats: { stamina: 52, might: 43, intellect: 85, virtue: 60, loyalty: 56 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 2 } }, manual: {} }, { id: 82, name: "\u8F9B\u8A55", kana: "\u30B7\u30F3\u30D4\u30E7\u30A6", stats: { stamina: 54, might: 50, intellect: 87, virtue: 65, loyalty: 78 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 83, name: "\u5168\u742E", kana: "\u30BC\u30F3\u30BD\u30A6", stats: { stamina: 80, might: 85, intellect: 77, virtue: 75, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 18 } }, manual: {} }, { id: 84, name: "\u66F9\u4F11", kana: "\u30BD\u30A6\u30AD\u30E5\u30A6", stats: { stamina: 87, might: 89, intellect: 77, virtue: 80, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 } }, manual: {} }, { id: 85, name: "\u66F9\u6D2A", kana: "\u30BD\u30A6\u30B3\u30A6", stats: { stamina: 94, might: 92, intellect: 46, virtue: 74, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 22 } }, manual: {} }, { id: 86, name: "\u66F9\u5F70", kana: "\u30BD\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 96, might: 97, intellect: 54, virtue: 71, loyalty: 92 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 14 } }, manual: {} }, { id: 87, name: "\u66F9\u690D", kana: "\u30BD\u30A6\u30B7\u30E7\u30AF", stats: { stamina: 65, might: 62, intellect: 92, virtue: 88, loyalty: 89 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 } }, manual: {} }, { id: 88, name: "\u66F9\u771F", kana: "\u30BD\u30A6\u30B7\u30F3", stats: { stamina: 84, might: 88, intellect: 80, virtue: 88, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {} }, { id: 89, name: "\u66F9\u4EC1", kana: "\u30BD\u30A6\u30B8\u30F3", stats: { stamina: 92, might: 90, intellect: 50, virtue: 77, loyalty: 93 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 21 } }, manual: {} }, { id: 90, name: "\u66F9\u4E15", kana: "\u30BD\u30A6\u30D2", stats: { stamina: 86, might: 87, intellect: 80, virtue: 80, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 30 } }, manual: {} }, { id: 91, name: "\u6CAE\u6388", kana: "\u30BD\u30B8\u30E5", stats: { stamina: 62, might: 52, intellect: 91, virtue: 80, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 7 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 92, name: "\u8607\u98DB", kana: "\u30BD\u30D2", stats: { stamina: 70, might: 72, intellect: 63, virtue: 86, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 25 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 93, name: "\u5B6B\u6853", kana: "\u30BD\u30F3\u30AB\u30F3", stats: { stamina: 88, might: 92, intellect: 73, virtue: 73, loyalty: 94 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {} }, { id: 94, name: "\u5B6B\u4E7E", kana: "\u30BD\u30F3\u30B1\u30F3", stats: { stamina: 76, might: 76, intellect: 91, virtue: 88, loyalty: 96 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u5099", city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 32 } }, manual: {} }, { id: 95, name: "\u5B6B\u5805", kana: "\u30BD\u30F3\u30B1\u30F3", stats: { stamina: 83, might: 90, intellect: 76, virtue: 87, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 19 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 83, might: 90, intel: 76, virt: 87, bunkan: 90, bukan: 150 } }, { id: 96, name: "\u5B6B\u793C", kana: "\u30BD\u30F3\u30EC\u30A4", stats: { stamina: 72, might: 78, intellect: 80, virtue: 70, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 } }, manual: {} }, { id: 97, name: "\u592A\u53F2\u6148", kana: "\u30BF\u30A4\u30B7\u30B8", stats: { stamina: 96, might: 122, intellect: 83, virtue: 94, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 96, might: 117, intel: 80, virt: 94, bunkan: 40, bukan: 90 } }, { id: 98, name: "\u8B5A\u96C4", kana: "\u30BF\u30F3\u30E6\u30A6", stats: { stamina: 76, might: 82, intellect: 63, virtue: 70, loyalty: 78 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {} }, { id: 99, name: "\u5F35\u5141", kana: "\u30C1\u30E7\u30A6\u30A4\u30F3", stats: { stamina: 71, might: 75, intellect: 63, virtue: 39, loyalty: 52 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 16 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 25 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 100, name: "\u8D99\u96F2", kana: "\u30C1\u30E7\u30A6\u30A6\u30F3", stats: { stamina: 120, might: 131, intellect: 83, virtue: 92, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: { sta: 120, might: 128, intel: 81, virt: 92, bunkan: 30, bukan: 65 } }, { id: 101, name: "\u5F35\u864E", kana: "\u30C1\u30E7\u30A6\u30B3", stats: { stamina: 87, might: 86, intellect: 78, virtue: 75, loyalty: 89 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 } }, manual: {} }, { id: 102, name: "\u5F35\u90C3", kana: "\u30C1\u30E7\u30A6\u30B3\u30A6", stats: { stamina: 93, might: 99, intellect: 52, virtue: 62, loyalty: 77 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 7 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 36 } }, manual: {} }, { id: 103, name: "\u5F35\u7D18", kana: "\u30C1\u30E7\u30A6\u30B3\u30A6", stats: { stamina: 68, might: 69, intellect: 112, virtue: 85, loyalty: 89 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 104, name: "\u5F35\u6E08", kana: "\u30C1\u30E7\u30A6\u30B5\u30A4", stats: { stamina: 85, might: 83, intellect: 62, virtue: 53, loyalty: 68 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 23 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 105, name: "\u5F35\u662D", kana: "\u30C1\u30E7\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 70, might: 73, intellect: 121, virtue: 86, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {} }, { id: 106, name: "\u5F35\u677E", kana: "\u30C1\u30E7\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 62, might: 55, intellect: 104, virtue: 83, loyalty: 91 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 107, name: "\u5F35\u4EFB", kana: "\u30C1\u30E7\u30A6\u30B8\u30F3", stats: { stamina: 64, might: 75, intellect: 72, virtue: 70, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 108, name: "\u5F35\u98DB", kana: "\u30C1\u30E7\u30A6\u30D2", stats: { stamina: 132, might: 135, intellect: 40, virtue: 44, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u5099", city: 3 }, "2": { kind: "subordinate", faction: "\u5289\u5099", city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: { sta: 132, might: 135, intel: 40, virt: 44, bunkan: 20, bukan: 70 } }, { id: 109, name: "\u5F35\u907C", kana: "\u30C1\u30E7\u30A6\u30EA\u30E7\u30A6", stats: { stamina: 97, might: 104, intellect: 91, virtue: 92, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 } }, manual: { sta: 97, might: 101, intel: 88, virt: 82, bunkan: 80, bukan: 150 } }, { id: 110, name: "\u5F35\u9B6F", kana: "\u30C1\u30E7\u30A6\u30ED", stats: { stamina: 63, might: 54, intellect: 66, virtue: 75, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 31 }, "2": { kind: "lord", faction: null, city: 31 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 35 } }, manual: {} }, { id: 111, name: "\u9673\u5F0F", kana: "\u30C1\u30F3\u30B7\u30AD", stats: { stamina: 79, might: 82, intellect: 69, virtue: 76, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: {} }, { id: 112, name: "\u9673\u9707", kana: "\u30C1\u30F3\u30B7\u30F3", stats: { stamina: 71, might: 64, intellect: 84, virtue: 84, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 21 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 113, name: "\u9673\u767B", kana: "\u30C1\u30F3\u30C8\u30A6", stats: { stamina: 75, might: 75, intellect: 88, virtue: 80, loyalty: 79 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 114, name: "\u9673\u6B66", kana: "\u30C1\u30F3\u30D6", stats: { stamina: 83, might: 83, intellect: 65, virtue: 65, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 115, name: "\u9673\u7433", kana: "\u30C1\u30F3\u30EA\u30F3", stats: { stamina: 52, might: 48, intellect: 95, virtue: 73, loyalty: 56 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 5 } }, manual: {} }, { id: 116, name: "\u7A0B\u6631", kana: "\u30C6\u30A4\u30A4\u30AF", stats: { stamina: 67, might: 52, intellect: 115, virtue: 80, loyalty: 89 }, loyalty: null, scenarios: { "1": { kind: "wild", faction: null, city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 } }, manual: {} }, { id: 117, name: "\u7A0B\u9280", kana: "\u30C6\u30A4\u30AE\u30F3", stats: { stamina: 80, might: 85, intellect: 51, virtue: 72, loyalty: 83 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 34 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 118, name: "\u7A0B\u666E", kana: "\u30C6\u30A4\u30D5", stats: { stamina: 88, might: 90, intellect: 79, virtue: 85, loyalty: 91 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 17 } }, manual: {} }, { id: 119, name: "\u4E01\u5949", kana: "\u30C6\u30A4\u30DB\u30A6", stats: { stamina: 94, might: 94, intellect: 80, virtue: 87, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 18 } }, manual: {} }, { id: 120, name: "\u7530\u7587", kana: "\u30C7\u30F3\u30C1\u30E5\u30A6", stats: { stamina: 72, might: 68, intellect: 70, virtue: 80, loyalty: 73 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 1 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 121, name: "\u7530\u8C50", kana: "\u30C7\u30F3\u30DB\u30A6", stats: { stamina: 63, might: 51, intellect: 87, virtue: 63, loyalty: 76 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 122, name: "\u8463\u5141", kana: "\u30C8\u30A6\u30A4\u30F3", stats: { stamina: 48, might: 44, intellect: 91, virtue: 87, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 32 } }, manual: {} }, { id: 123, name: "\u9127\u829D", kana: "\u30C8\u30A6\u30B7", stats: { stamina: 80, might: 76, intellect: 91, virtue: 87, loyalty: 96 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 37 } }, manual: {} }, { id: 124, name: "\u8463\u8972", kana: "\u30C8\u30A6\u30B7\u30E5\u30A6", stats: { stamina: 87, might: 88, intellect: 62, virtue: 78, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 20 } }, manual: {} }, { id: 125, name: "\u8463\u5353", kana: "\u30C8\u30A6\u30BF\u30AF", stats: { stamina: 81, might: 78, intellect: 65, virtue: 37, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 81, might: 78, intel: 65, virt: 37, bunkan: 175, bukan: 180 } }, { id: 126, name: "\u99AC\u73A9", kana: "\u30D0\u30AC\u30F3", stats: { stamina: 84, might: 82, intellect: 70, virtue: 77, loyalty: 87 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 34 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 127, name: "\u99AC\u9075", kana: "\u30D0\u30B8\u30E5\u30F3", stats: { stamina: 80, might: 79, intellect: 66, virtue: 70, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 30 } }, manual: {} }, { id: 128, name: "\u99AC\u8B16", kana: "\u30D0\u30B7\u30E7\u30AF", stats: { stamina: 76, might: 71, intellect: 90, virtue: 72, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: { sta: 76, might: 70, intel: 89, virt: 72, bunkan: 70, bukan: 20 } }, { id: 129, name: "\u99AC\u5CB1", kana: "\u30D0\u30BF\u30A4", stats: { stamina: 89, might: 90, intellect: 71, virtue: 85, loyalty: 91 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 25 } }, manual: {} }, { id: 130, name: "\u99AC\u5FE0", kana: "\u30D0\u30C1\u30E5\u30A6", stats: { stamina: 85, might: 88, intellect: 79, virtue: 81, loyalty: 92 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 26 } }, manual: {} }, { id: 131, name: "\u99AC\u8D85", kana: "\u30D0\u30C1\u30E7\u30A6", stats: { stamina: 114, might: 132, intellect: 81, virtue: 88, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 30 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 25 } }, manual: { sta: 114, might: 127, intel: 78, virt: 88, bunkan: 20, bukan: 70 } }, { id: 132, name: "\u99AC\u9A30", kana: "\u30D0\u30C8\u30A6", stats: { stamina: 83, might: 81, intellect: 75, virtue: 93, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 35 }, "2": { kind: "lord", faction: null, city: 30 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 83, might: 81, intel: 75, virt: 93, bunkan: 90, bukan: 130 } }, { id: 133, name: "\u99AC\u826F", kana: "\u30D0\u30EA\u30E7\u30A6", stats: { stamina: 70, might: 52, intellect: 100, virtue: 91, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 28 } }, manual: {} }, { id: 134, name: "\u6F58\u748B", kana: "\u30CF\u30F3\u30B7\u30E7\u30A6", stats: { stamina: 85, might: 88, intellect: 54, virtue: 60, loyalty: 84 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 26 } }, manual: {} }, { id: 135, name: "\u8CBB\u7995", kana: "\u30D2\u30A4", stats: { stamina: 72, might: 73, intellect: 94, virtue: 89, loyalty: 93 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 39 } }, manual: {} }, { id: 136, name: "\u7CDC\u7AFA", kana: "\u30D3\u30B8\u30AF", stats: { stamina: 65, might: 55, intellect: 90, virtue: 84, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u5099", city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 25 } }, manual: {} }, { id: 137, name: "\u7CDC\u82B3", kana: "\u30D3\u30DB\u30A6", stats: { stamina: 72, might: 66, intellect: 83, virtue: 75, loyalty: 66 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: {} }, { id: 138, name: "\u6587\u919C", kana: "\u30D6\u30F3\u30B7\u30E5\u30A6", stats: { stamina: 108, might: 119, intellect: 64, virtue: 68, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 139, name: "\u6587\u8058", kana: "\u30D6\u30F3\u30DA\u30A4", stats: { stamina: 82, might: 85, intellect: 72, virtue: 72, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 17 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 4 } }, manual: {} }, { id: 140, name: "\u9022\u7D00", kana: "\u30DB\u30A6\u30AD", stats: { stamina: 70, might: 61, intellect: 82, virtue: 43, loyalty: 65 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 21 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 141, name: "\u9B91\u4FE1", kana: "\u30DB\u30A6\u30B7\u30F3", stats: { stamina: 75, might: 76, intellect: 78, virtue: 83, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "wild", faction: null, city: 23 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 142, name: "\u6CD5\u6B63", kana: "\u30DB\u30A6\u30BB\u30A4", stats: { stamina: 63, might: 60, intellect: 93, virtue: 80, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 38 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 38 } }, manual: {} }, { id: 143, name: "\u9F90\u5FB7", kana: "\u30DB\u30A6\u30C8\u30AF", stats: { stamina: 88, might: 112, intellect: 65, virtue: 73, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "wild", faction: null, city: 35 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 22 } }, manual: {} }, { id: 144, name: "\u5B5F\u9054", kana: "\u30E2\u30A6\u30BF\u30C4", stats: { stamina: 65, might: 79, intellect: 87, virtue: 53, loyalty: 71 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 38 }, "3": { kind: "wild", faction: null, city: 38 } }, manual: {} }, { id: 145, name: "\u694A\u5100", kana: "\u30E8\u30A6\u30AE", stats: { stamina: 78, might: 80, intellect: 90, virtue: 55, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 27 } }, manual: {} }, { id: 146, name: "\u694A\u79CB", kana: "\u30E8\u30A6\u30B7\u30E5\u30A6", stats: { stamina: 84, might: 87, intellect: 60, virtue: 68, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 30 } }, manual: {} }, { id: 147, name: "\u674E\u7570", kana: "\u30EA\u30A4", stats: { stamina: 89, might: 94, intellect: 63, virtue: 72, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {} }, { id: 148, name: "\u674E\u5095", kana: "\u30EA\u30AB\u30AF", stats: { stamina: 80, might: 82, intellect: 73, virtue: 38, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 22 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 149, name: "\u9678\u7E3E", kana: "\u30EA\u30AF\u30BB\u30AD", stats: { stamina: 61, might: 60, intellect: 87, virtue: 78, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 29 } }, manual: {} }, { id: 150, name: "\u9678\u905C", kana: "\u30EA\u30AF\u30BD\u30F3", stats: { stamina: 78, might: 85, intellect: 114, virtue: 82, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 17 } }, manual: {} }, { id: 151, name: "\u674E\u56B4", kana: "\u30EA\u30B2\u30F3", stats: { stamina: 95, might: 97, intellect: 88, virtue: 76, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 37 } }, manual: {} }, { id: 152, name: "\u674E\u5112", kana: "\u30EA\u30B8\u30E5", stats: { stamina: 62, might: 65, intellect: 92, virtue: 67, loyalty: 83 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 153, name: "\u674E\u8085", kana: "\u30EA\u30B7\u30E5\u30AF", stats: { stamina: 73, might: 63, intellect: 81, virtue: 65, loyalty: 62 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 21 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 154, name: "\u674E\u5178", kana: "\u30EA\u30C6\u30F3", stats: { stamina: 87, might: 94, intellect: 86, virtue: 85, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 } }, manual: {} }, { id: 155, name: "\u5289\u748B", kana: "\u30EA\u30E5\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 53, might: 59, intellect: 67, virtue: 70, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "lord", faction: null, city: 32 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 53, might: 57, intel: 64, virt: 70, bunkan: 80, bukan: 30 } }, { id: 156, name: "\u5289\u8868", kana: "\u30EA\u30E5\u30A6\u30D2\u30E7\u30A6", stats: { stamina: 62, might: 65, intellect: 82, virtue: 75, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 16 }, "2": { kind: "lord", faction: null, city: 17 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 62, might: 85, intel: 82, virt: 75, bunkan: 110, bukan: 50 } }, { id: 157, name: "\u5289\u5C01", kana: "\u30EA\u30E5\u30A6\u30DB\u30A6", stats: { stamina: 82, might: 87, intellect: 80, virtue: 82, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 25 } }, manual: {} }, { id: 158, name: "\u5289\u66C4", kana: "\u30EA\u30E5\u30A6\u30E8\u30A6", stats: { stamina: 65, might: 63, intellect: 84, virtue: 80, loyalty: 87 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 3 } }, manual: {} }, { id: 159, name: "\u5ED6\u5316", kana: "\u30EA\u30E7\u30A6\u30AB", stats: { stamina: 87, might: 86, intellect: 79, virtue: 86, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 16 } }, manual: {} }, { id: 160, name: "\u51CC\u7D71", kana: "\u30EA\u30E7\u30A6\u30C8\u30A6", stats: { stamina: 93, might: 98, intellect: 71, virtue: 78, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 } }, manual: {} }, { id: 161, name: "\u6881\u8208", kana: "\u30EA\u30E7\u30A6\u30B3\u30A6", stats: { stamina: 78, might: 82, intellect: 76, virtue: 68, loyalty: 81 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 162, name: "\u5442\u5EE3", kana: "\u30EA\u30E7\u30B3\u30A6", stats: { stamina: 81, might: 84, intellect: 71, virtue: 52, loyalty: 45 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 7 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 163, name: "\u5442\u516C", kana: "\u30EA\u30E7\u30B3\u30A6", stats: { stamina: 73, might: 75, intellect: 67, virtue: 73, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 164, name: "\u5442\u7BC4", kana: "\u30EA\u30E7\u30CF\u30F3", stats: { stamina: 76, might: 75, intellect: 90, virtue: 53, loyalty: 76 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 17 } }, manual: {} }, { id: 165, name: "\u5442\u5E03", kana: "\u30EA\u30E7\u30D5", stats: { stamina: 138, might: 140, intellect: 47, virtue: 36, loyalty: 25 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 138, might: 140, intel: 47, virt: 36, bunkan: 45, bukan: 150 } }, { id: 166, name: "\u5442\u8499", kana: "\u30EA\u30E7\u30E2\u30A6", stats: { stamina: 82, might: 83, intellect: 77, virtue: 86, loyalty: 92 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 26 } }, manual: {} }, { id: 167, name: "\u9B6F\u8085", kana: "\u30ED\u30B7\u30E5\u30AF", stats: { stamina: 79, might: 81, intellect: 104, virtue: 97, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: { sta: 79, might: 80, intel: 100, virt: 97, bunkan: 80, bukan: 60 } }, { id: 168, name: "\u5289\u5099", kana: "\u30EA\u30E5\u30A6\u30D3", stats: { stamina: 81, might: 89, intellect: 82, virtue: 99, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 3 }, "2": { kind: "lord", faction: null, city: 16 }, "3": { kind: "lord", faction: null, city: 16 } }, manual: {} }, { id: 169, name: "\u66F9\u64CD", kana: "\u30BD\u30A6\u30BD\u30A6", stats: { stamina: 85, might: 88, intellect: 89, virtue: 87, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 7 }, "2": { kind: "lord", faction: null, city: 5 }, "3": { kind: "lord", faction: null, city: 2 } }, manual: {} }, { id: 170, name: "\u5B6B\u6B0A", kana: "\u30BD\u30F3\u30B1\u30F3", stats: { stamina: 80, might: 80, intellect: 96, virtue: 91, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "lord", faction: null, city: 8 }, "3": { kind: "lord", faction: null, city: 8 } }, manual: {} }, { id: 9e3, name: "\u516C\u5B6B\u74DA", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 2 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9001, name: "\u5289\u7109", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 37 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9002, name: "\u58EB\u71EE", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 20 }, "2": { kind: "lord", faction: null, city: 20 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9003, name: "\u5B54\u878D", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 5 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9004, name: "\u738B\u6717", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 10 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9005, name: "\u8881\u8853", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 9 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9006, name: "\u9676\u8B19", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 6 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }], scenarios: [{ id: 1, year: 189, title: "\u6843\u5712\u7D50\u7FA9", subtitle: "\u653B\u7565\u672C\u6807\u9898\u65C1\u6807\u6CE8\u300C184\u5E74\uFF5E\u300D\uFF08\u9EC4\u5DFE\u4E4B\u4E71\u5E74\u4EE3\uFF09\uFF0C\u5B9E\u9645\u5F00\u5C40\u5E74\u4EFD\u4E3A 189 \u5E74\uFF08\u8BF4\u660E\u4E66 P.7 \u521D\u59CB\u8BBE\u5B9A\u753B\u9762\uFF1A189\u5E74/200\u5E74/215\u5E74\uFF09", lords: ["\u5289\u5099", "\u66F9\u64CD", "\u8463\u5353", "\u8881\u7D39", "\u5B6B\u5805", "\u5289\u8868", "\u99AC\u9A30"], owners: { "2": "\u516C\u5B6B\u74DA", "3": "\u5289\u5099", "4": "\u8881\u7D39", "5": "\u5B54\u878D", "6": "\u9676\u8B19", "7": "\u66F9\u64CD", "9": "\u8881\u8853", "10": "\u738B\u6717", "14": "\u8463\u5353", "16": "\u5289\u8868", "19": "\u5B6B\u5805", "20": "\u58EB\u71EE", "21": "\u8463\u5353", "22": "\u8463\u5353", "23": "\u8463\u5353", "26": "\u5289\u8868", "31": "\u5F35\u9B6F", "35": "\u99AC\u9A30", "36": "\u99AC\u9A30", "37": "\u5289\u7109", "38": "\u5289\u7109" }, officers: [{ officerId: 4, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 5, faction: "\u8881\u7D39", city: 4, kind: "lord" }, { officerId: 7, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 16, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 17, faction: null, city: 16, kind: "wild" }, { officerId: 20, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 24, faction: "\u8463\u5353", city: 23, kind: "subordinate" }, { officerId: 27, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 28, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 31, faction: "\u8463\u5353", city: 22, kind: "subordinate" }, { officerId: 32, faction: "\u5289\u5099", city: 3, kind: "subordinate" }, { officerId: 35, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 37, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 40, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 49, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 53, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 54, faction: "\u5289\u8868", city: 16, kind: "subordinate" }, { officerId: 56, faction: "\u8463\u5353", city: 21, kind: "subordinate" }, { officerId: 59, faction: "\u5289\u8868", city: 16, kind: "subordinate" }, { officerId: 68, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 74, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 85, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 89, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 95, faction: "\u5B6B\u5805", city: 19, kind: "lord" }, { officerId: 99, faction: "\u5289\u8868", city: 16, kind: "subordinate" }, { officerId: 104, faction: "\u8463\u5353", city: 23, kind: "subordinate" }, { officerId: 108, faction: "\u5289\u5099", city: 3, kind: "subordinate" }, { officerId: 110, faction: "\u5F35\u9B6F", city: 31, kind: "lord" }, { officerId: 116, faction: null, city: 7, kind: "wild" }, { officerId: 117, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 118, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 121, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 125, faction: "\u8463\u5353", city: 14, kind: "lord" }, { officerId: 126, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 129, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 132, faction: "\u99AC\u9A30", city: 35, kind: "lord" }, { officerId: 138, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 141, faction: null, city: 23, kind: "wild" }, { officerId: 143, faction: null, city: 35, kind: "wild" }, { officerId: 148, faction: "\u8463\u5353", city: 22, kind: "subordinate" }, { officerId: 152, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 153, faction: "\u8463\u5353", city: 21, kind: "subordinate" }, { officerId: 156, faction: "\u5289\u8868", city: 16, kind: "lord" }, { officerId: 163, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 165, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 168, faction: "\u5289\u5099", city: 3, kind: "lord" }, { officerId: 169, faction: "\u66F9\u64CD", city: 7, kind: "lord" }, { officerId: 9e3, faction: "\u516C\u5B6B\u74DA", city: 2, kind: "lord" }, { officerId: 9001, faction: "\u5289\u7109", city: 37, kind: "lord" }, { officerId: 9002, faction: "\u58EB\u71EE", city: 20, kind: "lord" }, { officerId: 9003, faction: "\u5B54\u878D", city: 5, kind: "lord" }, { officerId: 9004, faction: "\u738B\u6717", city: 10, kind: "lord" }, { officerId: 9005, faction: "\u8881\u8853", city: 9, kind: "lord" }, { officerId: 9006, faction: "\u9676\u8B19", city: 6, kind: "lord" }], cityStats: { "1": { gold: 1380, rice: 510, population: 186e3, production: 15, publicOrder: 71, taxRate: 40, defense: 28, troops: 724, weapons: 28, morale: 70 }, "2": { gold: 5600, rice: 2400, population: 284e3, production: 22, publicOrder: 57, taxRate: 40, defense: 32, troops: 6204, weapons: 344, morale: 66 }, "3": { gold: 8e3, rice: 3e3, population: 38e4, production: 30, publicOrder: 57, taxRate: 40, defense: 46, troops: 10050, weapons: 558, morale: 76 }, "4": { gold: 6500, rice: 3200, population: 424e3, production: 33, publicOrder: 56, taxRate: 40, defense: 61, troops: 13461, weapons: 747, morale: 77 }, "5": { gold: 6500, rice: 3200, population: 505e3, production: 39, publicOrder: 72, taxRate: 40, defense: 57, troops: 14797, weapons: 822, morale: 73 }, "6": { gold: 6500, rice: 3200, population: 513e3, production: 40, publicOrder: 69, taxRate: 40, defense: 46, troops: 11616, weapons: 645, morale: 64 }, "7": { gold: 5600, rice: 2400, population: 266e3, production: 21, publicOrder: 71, taxRate: 40, defense: 42, troops: 8122, weapons: 451, morale: 72 }, "8": { gold: 1950, rice: 960, population: 484e3, production: 38, publicOrder: 67, taxRate: 40, defense: 45, troops: 2424, weapons: 96, morale: 76 }, "9": { gold: 5600, rice: 2400, population: 326e3, production: 25, publicOrder: 61, taxRate: 40, defense: 35, troops: 6579, weapons: 365, morale: 75 }, "10": { gold: 5600, rice: 2400, population: 307e3, production: 24, publicOrder: 69, taxRate: 40, defense: 30, troops: 8131, weapons: 451, morale: 72 }, "11": { gold: 1380, rice: 510, population: 141e3, production: 11, publicOrder: 59, taxRate: 40, defense: 29, troops: 493, weapons: 20, morale: 78 }, "12": { gold: 1380, rice: 510, population: 124e3, production: 10, publicOrder: 63, taxRate: 40, defense: 22, troops: 316, weapons: 20, morale: 77 }, "13": { gold: 1680, rice: 720, population: 309e3, production: 24, publicOrder: 57, taxRate: 40, defense: 34, troops: 1623, weapons: 64, morale: 75 }, "14": { gold: 6500, rice: 3200, population: 494e3, production: 39, publicOrder: 72, taxRate: 40, defense: 59, troops: 15074, weapons: 837, morale: 66 }, "15": { gold: 1680, rice: 720, population: 294e3, production: 23, publicOrder: 60, taxRate: 40, defense: 33, troops: 1597, weapons: 63, morale: 78 }, "16": { gold: 5600, rice: 2400, population: 294e3, production: 23, publicOrder: 69, taxRate: 40, defense: 33, troops: 6152, weapons: 341, morale: 70 }, "17": { gold: 1680, rice: 720, population: 226e3, production: 18, publicOrder: 57, taxRate: 40, defense: 44, troops: 1676, weapons: 67, morale: 69 }, "18": { gold: 1680, rice: 720, population: 284e3, production: 22, publicOrder: 71, taxRate: 40, defense: 36, troops: 1181, weapons: 47, morale: 64 }, "19": { gold: 5600, rice: 2400, population: 268e3, production: 21, publicOrder: 62, taxRate: 40, defense: 38, troops: 6895, weapons: 383, morale: 64 }, "20": { gold: 4600, rice: 1700, population: 112e3, production: 9, publicOrder: 69, taxRate: 40, defense: 23, troops: 2684, weapons: 149, morale: 63 }, "21": { gold: 5600, rice: 2400, population: 305e3, production: 24, publicOrder: 69, taxRate: 40, defense: 46, troops: 7002, weapons: 389, morale: 66 }, "22": { gold: 5600, rice: 2400, population: 235e3, production: 18, publicOrder: 64, taxRate: 40, defense: 41, troops: 4348, weapons: 241, morale: 71 }, "23": { gold: 6500, rice: 3200, population: 502e3, production: 39, publicOrder: 67, taxRate: 40, defense: 47, troops: 12376, weapons: 687, morale: 63 }, "24": { gold: 1950, rice: 960, population: 475e3, production: 37, publicOrder: 72, taxRate: 40, defense: 57, troops: 2743, weapons: 109, morale: 74 }, "25": { gold: 1680, rice: 720, population: 297e3, production: 23, publicOrder: 56, taxRate: 40, defense: 38, troops: 1611, weapons: 64, morale: 69 }, "26": { gold: 6500, rice: 3200, population: 432e3, production: 34, publicOrder: 72, taxRate: 40, defense: 49, troops: 10045, weapons: 558, morale: 70 }, "27": { gold: 1680, rice: 720, population: 236e3, production: 18, publicOrder: 65, taxRate: 40, defense: 45, troops: 1669, weapons: 66, morale: 67 }, "28": { gold: 1380, rice: 510, population: 184e3, production: 14, publicOrder: 55, taxRate: 40, defense: 23, troops: 640, weapons: 25, morale: 72 }, "29": { gold: 1380, rice: 510, population: 11e4, production: 9, publicOrder: 57, taxRate: 40, defense: 28, troops: 378, weapons: 20, morale: 66 }, "30": { gold: 1380, rice: 510, population: 135e3, production: 11, publicOrder: 60, taxRate: 40, defense: 19, troops: 546, weapons: 21, morale: 63 }, "31": { gold: 5600, rice: 2400, population: 276e3, production: 22, publicOrder: 59, taxRate: 40, defense: 44, troops: 4364, weapons: 242, morale: 63 }, "32": { gold: 1680, rice: 720, population: 293e3, production: 23, publicOrder: 62, taxRate: 40, defense: 41, troops: 1003, weapons: 40, morale: 70 }, "33": { gold: 1380, rice: 510, population: 18e4, production: 14, publicOrder: 64, taxRate: 40, defense: 20, troops: 447, weapons: 20, morale: 67 }, "34": { gold: 1380, rice: 510, population: 13e4, production: 10, publicOrder: 62, taxRate: 40, defense: 20, troops: 321, weapons: 20, morale: 68 }, "35": { gold: 5600, rice: 2400, population: 23e4, production: 18, publicOrder: 64, taxRate: 40, defense: 35, troops: 8521, weapons: 473, morale: 71 }, "36": { gold: 5600, rice: 2400, population: 237e3, production: 19, publicOrder: 67, taxRate: 40, defense: 31, troops: 4916, weapons: 273, morale: 76 }, "37": { gold: 6500, rice: 3200, population: 47e4, production: 37, publicOrder: 69, taxRate: 40, defense: 54, troops: 12861, weapons: 714, morale: 67 }, "38": { gold: 4600, rice: 1700, population: 193e3, production: 15, publicOrder: 63, taxRate: 40, defense: 27, troops: 2761, weapons: 153, morale: 65 }, "39": { gold: 1380, rice: 510, population: 163e3, production: 13, publicOrder: 65, taxRate: 40, defense: 17, troops: 556, weapons: 22, morale: 70 }, "40": { gold: 1380, rice: 510, population: 175e3, production: 14, publicOrder: 58, taxRate: 40, defense: 25, troops: 618, weapons: 24, morale: 78 } } }, { id: 2, year: 200, title: "\u7FA4\u661F\u4E82\u821E", subtitle: "\u653B\u7565\u672C\u4F5C\u300C200\u5E74\uFF5E\u300D", lords: ["\u5289\u5099", "\u66F9\u64CD", "\u8881\u7D39", "\u5B6B\u6B0A", "\u5289\u8868", "\u99AC\u9A30", "\u5289\u748B"], owners: { "1": "\u8881\u7D39", "2": "\u8881\u7D39", "3": "\u8881\u7D39", "4": "\u8881\u7D39", "5": "\u66F9\u64CD", "6": "\u66F9\u64CD", "7": "\u8881\u7D39", "8": "\u5B6B\u6B0A", "9": "\u5B6B\u6B0A", "10": "\u5B6B\u6B0A", "11": "\u5B6B\u6B0A", "14": "\u66F9\u64CD", "15": "\u66F9\u64CD", "16": "\u5289\u5099", "17": "\u5289\u8868", "18": "\u5289\u8868", "19": "\u5B6B\u6B0A", "20": "\u58EB\u71EE", "21": "\u8881\u7D39", "24": "\u66F9\u64CD", "25": "\u5289\u8868", "26": "\u5289\u8868", "29": "\u58EB\u71EE", "30": "\u99AC\u9A30", "31": "\u5F35\u9B6F", "32": "\u5289\u748B", "34": "\u99AC\u9A30", "35": "\u99AC\u9A30", "36": "\u99AC\u9A30", "37": "\u5289\u748B", "38": "\u5289\u748B" }, officers: [{ officerId: 1, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 2, faction: null, city: 3, kind: "wild" }, { officerId: 3, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 4, faction: "\u8881\u7D39", city: 2, kind: "subordinate" }, { officerId: 5, faction: "\u8881\u7D39", city: 1, kind: "lord" }, { officerId: 6, faction: "\u8881\u7D39", city: 2, kind: "subordinate" }, { officerId: 7, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 12, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 15, faction: "\u5289\u748B", city: 32, kind: "subordinate" }, { officerId: 17, faction: "\u5289\u8868", city: 17, kind: "subordinate" }, { officerId: 20, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 21, faction: "\u8881\u7D39", city: 3, kind: "subordinate" }, { officerId: 22, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 23, faction: "\u5289\u748B", city: 32, kind: "subordinate" }, { officerId: 25, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 27, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 28, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 32, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 34, faction: "\u5289\u8868", city: 18, kind: "subordinate" }, { officerId: 35, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 36, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 37, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 39, faction: null, city: 16, kind: "wild" }, { officerId: 43, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 44, faction: "\u8881\u7D39", city: 7, kind: "subordinate" }, { officerId: 46, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 47, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 48, faction: "\u5289\u748B", city: 38, kind: "subordinate" }, { officerId: 49, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 50, faction: "\u8881\u7D39", city: 1, kind: "subordinate" }, { officerId: 52, faction: "\u99AC\u9A30", city: 34, kind: "subordinate" }, { officerId: 53, faction: "\u5289\u8868", city: 17, kind: "subordinate" }, { officerId: 54, faction: "\u5289\u8868", city: 18, kind: "subordinate" }, { officerId: 55, faction: "\u8881\u7D39", city: 21, kind: "subordinate" }, { officerId: 57, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 58, faction: "\u5289\u748B", city: 32, kind: "subordinate" }, { officerId: 59, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 61, faction: null, city: 10, kind: "wild" }, { officerId: 62, faction: null, city: 16, kind: "wild" }, { officerId: 63, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 65, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 68, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 69, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 70, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 71, faction: null, city: 2, kind: "wild" }, { officerId: 72, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 77, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 78, faction: null, city: 17, kind: "wild" }, { officerId: 80, faction: "\u8881\u7D39", city: 3, kind: "subordinate" }, { officerId: 82, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 85, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 89, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 91, faction: "\u8881\u7D39", city: 7, kind: "subordinate" }, { officerId: 92, faction: null, city: 25, kind: "wild" }, { officerId: 94, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 97, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 99, faction: "\u5289\u8868", city: 25, kind: "subordinate" }, { officerId: 100, faction: null, city: 16, kind: "wild" }, { officerId: 102, faction: "\u8881\u7D39", city: 7, kind: "subordinate" }, { officerId: 103, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 105, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 106, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 107, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 108, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 110, faction: "\u5F35\u9B6F", city: 31, kind: "lord" }, { officerId: 112, faction: "\u8881\u7D39", city: 21, kind: "subordinate" }, { officerId: 113, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 114, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 116, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 117, faction: "\u99AC\u9A30", city: 34, kind: "subordinate" }, { officerId: 118, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 119, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 120, faction: null, city: 1, kind: "wild" }, { officerId: 121, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 126, faction: "\u99AC\u9A30", city: 34, kind: "subordinate" }, { officerId: 129, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 131, faction: "\u99AC\u9A30", city: 30, kind: "subordinate" }, { officerId: 132, faction: "\u99AC\u9A30", city: 30, kind: "lord" }, { officerId: 136, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 139, faction: "\u5289\u8868", city: 17, kind: "subordinate" }, { officerId: 140, faction: "\u8881\u7D39", city: 21, kind: "subordinate" }, { officerId: 142, faction: "\u5289\u748B", city: 38, kind: "subordinate" }, { officerId: 143, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 144, faction: "\u5289\u748B", city: 38, kind: "subordinate" }, { officerId: 146, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 154, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 155, faction: "\u5289\u748B", city: 32, kind: "lord" }, { officerId: 156, faction: "\u5289\u8868", city: 17, kind: "lord" }, { officerId: 161, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 162, faction: "\u8881\u7D39", city: 7, kind: "subordinate" }, { officerId: 164, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 166, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 167, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 168, faction: "\u5289\u5099", city: 16, kind: "lord" }, { officerId: 169, faction: "\u66F9\u64CD", city: 5, kind: "lord" }, { officerId: 170, faction: "\u5B6B\u6B0A", city: 8, kind: "lord" }, { officerId: 9002, faction: "\u58EB\u71EE", city: 20, kind: "lord" }], cityStats: { "1": { gold: 5400, rice: 2e3, population: 184e3, production: 14, publicOrder: 61, taxRate: 40, defense: 26, troops: 3361, weapons: 186, morale: 76 }, "2": { gold: 6600, rice: 2800, population: 264e3, production: 21, publicOrder: 62, taxRate: 40, defense: 32, troops: 6736, weapons: 374, morale: 67 }, "3": { gold: 7600, rice: 3700, population: 551e3, production: 43, publicOrder: 57, taxRate: 40, defense: 61, troops: 14574, weapons: 809, morale: 62 }, "4": { gold: 7600, rice: 3700, population: 593e3, production: 46, publicOrder: 70, taxRate: 40, defense: 55, troops: 13702, weapons: 761, morale: 65 }, "5": { gold: 7600, rice: 3700, population: 521e3, production: 41, publicOrder: 62, taxRate: 40, defense: 59, troops: 12495, weapons: 694, morale: 75 }, "6": { gold: 7600, rice: 3700, population: 55e4, production: 43, publicOrder: 63, taxRate: 40, defense: 60, troops: 14292, weapons: 794, morale: 74 }, "7": { gold: 6600, rice: 2800, population: 309e3, production: 24, publicOrder: 70, taxRate: 40, defense: 43, troops: 4212, weapons: 234, morale: 76 }, "8": { gold: 7600, rice: 3700, population: 543e3, production: 42, publicOrder: 69, taxRate: 40, defense: 61, troops: 12961, weapons: 720, morale: 64 }, "9": { gold: 6600, rice: 2800, population: 301e3, production: 24, publicOrder: 64, taxRate: 40, defense: 39, troops: 8245, weapons: 458, morale: 73 }, "10": { gold: 6600, rice: 2800, population: 284e3, production: 22, publicOrder: 58, taxRate: 40, defense: 48, troops: 5469, weapons: 303, morale: 62 }, "11": { gold: 5400, rice: 2e3, population: 142e3, production: 11, publicOrder: 67, taxRate: 40, defense: 22, troops: 3592, weapons: 199, morale: 68 }, "12": { gold: 1620, rice: 600, population: 182e3, production: 14, publicOrder: 57, taxRate: 40, defense: 26, troops: 434, weapons: 20, morale: 63 }, "13": { gold: 1980, rice: 840, population: 307e3, production: 24, publicOrder: 69, taxRate: 40, defense: 36, troops: 1131, weapons: 45, morale: 68 }, "14": { gold: 7600, rice: 3700, population: 532e3, production: 42, publicOrder: 64, taxRate: 40, defense: 54, troops: 10522, weapons: 584, morale: 74 }, "15": { gold: 6600, rice: 2800, population: 345e3, production: 27, publicOrder: 67, taxRate: 40, defense: 31, troops: 7400, weapons: 411, morale: 69 }, "16": { gold: 6600, rice: 2800, population: 348e3, production: 27, publicOrder: 64, taxRate: 40, defense: 39, troops: 8322, weapons: 462, morale: 72 }, "17": { gold: 6600, rice: 2800, population: 285e3, production: 22, publicOrder: 63, taxRate: 40, defense: 42, troops: 6066, weapons: 337, morale: 70 }, "18": { gold: 6600, rice: 2800, population: 371e3, production: 29, publicOrder: 65, taxRate: 40, defense: 37, troops: 8200, weapons: 455, morale: 73 }, "19": { gold: 6600, rice: 2800, population: 337e3, production: 26, publicOrder: 60, taxRate: 40, defense: 39, troops: 5995, weapons: 333, morale: 74 }, "20": { gold: 5400, rice: 2e3, population: 182e3, production: 14, publicOrder: 61, taxRate: 40, defense: 30, troops: 2406, weapons: 133, morale: 78 }, "21": { gold: 6600, rice: 2800, population: 279e3, production: 22, publicOrder: 63, taxRate: 40, defense: 37, troops: 8671, weapons: 481, morale: 69 }, "22": { gold: 1980, rice: 840, population: 383e3, production: 30, publicOrder: 55, taxRate: 40, defense: 39, troops: 1864, weapons: 74, morale: 78 }, "23": { gold: 2280, rice: 1110, population: 514e3, production: 40, publicOrder: 64, taxRate: 40, defense: 55, troops: 2864, weapons: 114, morale: 62 }, "24": { gold: 7600, rice: 3700, population: 509e3, production: 40, publicOrder: 70, taxRate: 40, defense: 62, troops: 15208, weapons: 844, morale: 77 }, "25": { gold: 6600, rice: 2800, population: 381e3, production: 30, publicOrder: 57, taxRate: 40, defense: 44, troops: 4342, weapons: 241, morale: 65 }, "26": { gold: 7600, rice: 3700, population: 583e3, production: 46, publicOrder: 57, taxRate: 40, defense: 49, troops: 13782, weapons: 765, morale: 68 }, "27": { gold: 1980, rice: 840, population: 276e3, production: 22, publicOrder: 62, taxRate: 40, defense: 47, troops: 924, weapons: 36, morale: 74 }, "28": { gold: 1620, rice: 600, population: 207e3, production: 16, publicOrder: 66, taxRate: 40, defense: 29, troops: 310, weapons: 20, morale: 76 }, "29": { gold: 5400, rice: 2e3, population: 223e3, production: 17, publicOrder: 60, taxRate: 40, defense: 25, troops: 3200, weapons: 177, morale: 63 }, "30": { gold: 5400, rice: 2e3, population: 182e3, production: 14, publicOrder: 64, taxRate: 40, defense: 16, troops: 3456, weapons: 192, morale: 62 }, "31": { gold: 6600, rice: 2800, population: 361e3, production: 28, publicOrder: 71, taxRate: 40, defense: 47, troops: 7428, weapons: 412, morale: 70 }, "32": { gold: 6600, rice: 2800, population: 276e3, production: 22, publicOrder: 59, taxRate: 40, defense: 44, troops: 4812, weapons: 267, morale: 71 }, "33": { gold: 1620, rice: 600, population: 154e3, production: 12, publicOrder: 69, taxRate: 40, defense: 23, troops: 663, weapons: 26, morale: 63 }, "34": { gold: 5400, rice: 2e3, population: 151e3, production: 12, publicOrder: 56, taxRate: 40, defense: 18, troops: 2523, weapons: 140, morale: 62 }, "35": { gold: 6600, rice: 2800, population: 386e3, production: 30, publicOrder: 62, taxRate: 40, defense: 35, troops: 7592, weapons: 421, morale: 66 }, "36": { gold: 6600, rice: 2800, population: 352e3, production: 28, publicOrder: 61, taxRate: 40, defense: 43, troops: 6150, weapons: 341, morale: 63 }, "37": { gold: 7600, rice: 3700, population: 546e3, production: 43, publicOrder: 64, taxRate: 40, defense: 46, troops: 15490, weapons: 860, morale: 72 }, "38": { gold: 5400, rice: 2e3, population: 16e4, production: 12, publicOrder: 72, taxRate: 40, defense: 27, troops: 1672, weapons: 92, morale: 63 }, "39": { gold: 1620, rice: 600, population: 195e3, production: 15, publicOrder: 55, taxRate: 40, defense: 15, troops: 774, weapons: 30, morale: 71 }, "40": { gold: 1620, rice: 600, population: 191e3, production: 15, publicOrder: 59, taxRate: 40, defense: 22, troops: 464, weapons: 20, morale: 76 } } }, { id: 3, year: 215, title: "\u4E09\u570B\u9F0E\u7ACB", subtitle: "\u653B\u7565\u672C\u4F5C\u300C215\u5E74\uFF5E\u300D", lords: ["\u5289\u5099", "\u66F9\u64CD", "\u5B6B\u6B0A"], owners: { "2": "\u66F9\u64CD", "3": "\u66F9\u64CD", "4": "\u66F9\u64CD", "5": "\u66F9\u64CD", "6": "\u66F9\u64CD", "7": "\u66F9\u64CD", "8": "\u5B6B\u6B0A", "9": "\u5B6B\u6B0A", "10": "\u5B6B\u6B0A", "11": "\u5B6B\u6B0A", "12": "\u5B6B\u6B0A", "13": "\u66F9\u64CD", "14": "\u66F9\u64CD", "15": "\u66F9\u64CD", "16": "\u5289\u5099", "17": "\u5B6B\u6B0A", "18": "\u5B6B\u6B0A", "19": "\u5B6B\u6B0A", "20": "\u5B6B\u6B0A", "21": "\u66F9\u64CD", "22": "\u66F9\u64CD", "23": "\u66F9\u64CD", "24": "\u66F9\u64CD", "25": "\u5289\u5099", "26": "\u5B6B\u6B0A", "27": "\u5289\u5099", "28": "\u5289\u5099", "29": "\u5B6B\u6B0A", "30": "\u66F9\u64CD", "31": "\u5289\u5099", "32": "\u5289\u5099", "34": "\u66F9\u64CD", "35": "\u66F9\u64CD", "36": "\u66F9\u64CD", "37": "\u5289\u5099", "38": "\u5289\u5099", "39": "\u5289\u5099" }, officers: [{ officerId: 1, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 3, faction: "\u66F9\u64CD", city: 22, kind: "subordinate" }, { officerId: 8, faction: "\u66F9\u64CD", city: 36, kind: "subordinate" }, { officerId: 9, faction: null, city: 9, kind: "wild" }, { officerId: 10, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 11, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 13, faction: "\u5289\u5099", city: 28, kind: "subordinate" }, { officerId: 14, faction: null, city: 25, kind: "wild" }, { officerId: 18, faction: "\u5B6B\u6B0A", city: 20, kind: "subordinate" }, { officerId: 19, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 20, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 23, faction: null, city: 39, kind: "wild" }, { officerId: 25, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 26, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 27, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 28, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 29, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 30, faction: null, city: 24, kind: "wild" }, { officerId: 32, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 33, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 36, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 38, faction: "\u5B6B\u6B0A", city: 18, kind: "subordinate" }, { officerId: 39, faction: "\u5289\u5099", city: 28, kind: "subordinate" }, { officerId: 41, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 42, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 43, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 45, faction: null, city: 8, kind: "wild" }, { officerId: 46, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 47, faction: "\u5289\u5099", city: 32, kind: "subordinate" }, { officerId: 48, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 49, faction: "\u5B6B\u6B0A", city: 18, kind: "subordinate" }, { officerId: 51, faction: "\u66F9\u64CD", city: 13, kind: "subordinate" }, { officerId: 52, faction: "\u66F9\u64CD", city: 34, kind: "subordinate" }, { officerId: 54, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 57, faction: "\u5B6B\u6B0A", city: 12, kind: "subordinate" }, { officerId: 58, faction: null, city: 32, kind: "wild" }, { officerId: 60, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 61, faction: null, city: 10, kind: "wild" }, { officerId: 62, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 63, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 64, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 66, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 67, faction: "\u5B6B\u6B0A", city: 26, kind: "subordinate" }, { officerId: 68, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 69, faction: "\u66F9\u64CD", city: 21, kind: "subordinate" }, { officerId: 73, faction: "\u5289\u5099", city: 38, kind: "subordinate" }, { officerId: 75, faction: "\u5B6B\u6B0A", city: 17, kind: "subordinate" }, { officerId: 76, faction: "\u5289\u5099", city: 37, kind: "subordinate" }, { officerId: 77, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 78, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 79, faction: "\u5B6B\u6B0A", city: 20, kind: "subordinate" }, { officerId: 81, faction: "\u66F9\u64CD", city: 2, kind: "subordinate" }, { officerId: 83, faction: "\u5B6B\u6B0A", city: 18, kind: "subordinate" }, { officerId: 84, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 85, faction: "\u66F9\u64CD", city: 22, kind: "subordinate" }, { officerId: 86, faction: null, city: 14, kind: "wild" }, { officerId: 87, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 88, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 89, faction: "\u66F9\u64CD", city: 21, kind: "subordinate" }, { officerId: 90, faction: "\u66F9\u64CD", city: 30, kind: "subordinate" }, { officerId: 93, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 94, faction: "\u5289\u5099", city: 32, kind: "subordinate" }, { officerId: 96, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 98, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 100, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 101, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 102, faction: "\u66F9\u64CD", city: 36, kind: "subordinate" }, { officerId: 105, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 108, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 109, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 110, faction: "\u66F9\u64CD", city: 35, kind: "subordinate" }, { officerId: 111, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 115, faction: null, city: 5, kind: "wild" }, { officerId: 116, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 118, faction: "\u5B6B\u6B0A", city: 17, kind: "subordinate" }, { officerId: 119, faction: "\u5B6B\u6B0A", city: 18, kind: "subordinate" }, { officerId: 122, faction: "\u5289\u5099", city: 32, kind: "subordinate" }, { officerId: 123, faction: "\u5289\u5099", city: 37, kind: "subordinate" }, { officerId: 124, faction: "\u5B6B\u6B0A", city: 20, kind: "subordinate" }, { officerId: 127, faction: null, city: 30, kind: "wild" }, { officerId: 128, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 129, faction: "\u5289\u5099", city: 25, kind: "subordinate" }, { officerId: 130, faction: "\u5B6B\u6B0A", city: 26, kind: "subordinate" }, { officerId: 131, faction: "\u5289\u5099", city: 25, kind: "subordinate" }, { officerId: 133, faction: "\u5289\u5099", city: 28, kind: "subordinate" }, { officerId: 134, faction: "\u5B6B\u6B0A", city: 26, kind: "subordinate" }, { officerId: 135, faction: "\u5289\u5099", city: 39, kind: "subordinate" }, { officerId: 136, faction: "\u5289\u5099", city: 25, kind: "subordinate" }, { officerId: 137, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 139, faction: "\u66F9\u64CD", city: 4, kind: "subordinate" }, { officerId: 142, faction: "\u5289\u5099", city: 38, kind: "subordinate" }, { officerId: 143, faction: "\u66F9\u64CD", city: 22, kind: "subordinate" }, { officerId: 144, faction: null, city: 38, kind: "wild" }, { officerId: 145, faction: null, city: 27, kind: "wild" }, { officerId: 146, faction: "\u66F9\u64CD", city: 30, kind: "subordinate" }, { officerId: 147, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 149, faction: "\u5B6B\u6B0A", city: 29, kind: "subordinate" }, { officerId: 150, faction: "\u5B6B\u6B0A", city: 17, kind: "subordinate" }, { officerId: 151, faction: null, city: 37, kind: "wild" }, { officerId: 154, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 157, faction: "\u5289\u5099", city: 25, kind: "subordinate" }, { officerId: 158, faction: "\u66F9\u64CD", city: 3, kind: "subordinate" }, { officerId: 159, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 160, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 164, faction: "\u5B6B\u6B0A", city: 17, kind: "subordinate" }, { officerId: 166, faction: "\u5B6B\u6B0A", city: 26, kind: "subordinate" }, { officerId: 167, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 168, faction: "\u5289\u5099", city: 16, kind: "lord" }, { officerId: 169, faction: "\u66F9\u64CD", city: 2, kind: "lord" }, { officerId: 170, faction: "\u5B6B\u6B0A", city: 8, kind: "lord" }], cityStats: { "1": { gold: 1830, rice: 660, population: 232e3, production: 18, publicOrder: 63, taxRate: 40, defense: 18, troops: 305, weapons: 20, morale: 78 }, "2": { gold: 7500, rice: 3200, population: 373e3, production: 29, publicOrder: 71, taxRate: 40, defense: 32, troops: 5782, weapons: 321, morale: 75 }, "3": { gold: 8700, rice: 4200, population: 569e3, production: 44, publicOrder: 59, taxRate: 40, defense: 60, troops: 10532, weapons: 585, morale: 72 }, "4": { gold: 8700, rice: 4200, population: 598e3, production: 47, publicOrder: 58, taxRate: 40, defense: 52, troops: 13359, weapons: 742, morale: 78 }, "5": { gold: 8700, rice: 4200, population: 631e3, production: 49, publicOrder: 64, taxRate: 40, defense: 56, troops: 10227, weapons: 568, morale: 73 }, "6": { gold: 8700, rice: 4200, population: 676e3, production: 53, publicOrder: 71, taxRate: 40, defense: 62, troops: 15480, weapons: 860, morale: 78 }, "7": { gold: 7500, rice: 3200, population: 381e3, production: 30, publicOrder: 56, taxRate: 40, defense: 48, troops: 7981, weapons: 443, morale: 70 }, "8": { gold: 8700, rice: 4200, population: 643e3, production: 50, publicOrder: 68, taxRate: 40, defense: 55, troops: 11721, weapons: 651, morale: 68 }, "9": { gold: 7500, rice: 3200, population: 32e4, production: 25, publicOrder: 67, taxRate: 40, defense: 37, troops: 6657, weapons: 369, morale: 74 }, "10": { gold: 7500, rice: 3200, population: 333e3, production: 26, publicOrder: 61, taxRate: 40, defense: 37, troops: 8103, weapons: 450, morale: 76 }, "11": { gold: 6100, rice: 2200, population: 209e3, production: 16, publicOrder: 70, taxRate: 40, defense: 26, troops: 1992, weapons: 110, morale: 65 }, "12": { gold: 6100, rice: 2200, population: 156e3, production: 12, publicOrder: 63, taxRate: 40, defense: 19, troops: 4028, weapons: 223, morale: 74 }, "13": { gold: 7500, rice: 3200, population: 31e4, production: 24, publicOrder: 68, taxRate: 40, defense: 41, troops: 4245, weapons: 235, morale: 68 }, "14": { gold: 8700, rice: 4200, population: 673e3, production: 53, publicOrder: 64, taxRate: 40, defense: 47, troops: 12200, weapons: 677, morale: 70 }, "15": { gold: 7500, rice: 3200, population: 362e3, production: 28, publicOrder: 69, taxRate: 40, defense: 40, troops: 8055, weapons: 447, morale: 71 }, "16": { gold: 7500, rice: 3200, population: 454e3, production: 35, publicOrder: 69, taxRate: 40, defense: 34, troops: 7105, weapons: 394, morale: 78 }, "17": { gold: 7500, rice: 3200, population: 408e3, production: 32, publicOrder: 64, taxRate: 40, defense: 39, troops: 7534, weapons: 418, morale: 68 }, "18": { gold: 7500, rice: 3200, population: 441e3, production: 34, publicOrder: 65, taxRate: 40, defense: 36, troops: 8149, weapons: 452, morale: 76 }, "19": { gold: 7500, rice: 3200, population: 351e3, production: 27, publicOrder: 65, taxRate: 40, defense: 30, troops: 6640, weapons: 368, morale: 78 }, "20": { gold: 6100, rice: 2200, population: 168e3, production: 13, publicOrder: 72, taxRate: 40, defense: 26, troops: 3010, weapons: 167, morale: 71 }, "21": { gold: 7500, rice: 3200, population: 438e3, production: 34, publicOrder: 58, taxRate: 40, defense: 38, troops: 5593, weapons: 310, morale: 64 }, "22": { gold: 7500, rice: 3200, population: 418e3, production: 33, publicOrder: 67, taxRate: 40, defense: 47, troops: 6614, weapons: 367, morale: 70 }, "23": { gold: 8700, rice: 4200, population: 564e3, production: 44, publicOrder: 69, taxRate: 40, defense: 63, troops: 13885, weapons: 771, morale: 65 }, "24": { gold: 8700, rice: 4200, population: 624e3, production: 49, publicOrder: 60, taxRate: 40, defense: 58, troops: 15168, weapons: 842, morale: 78 }, "25": { gold: 7500, rice: 3200, population: 317e3, production: 25, publicOrder: 71, taxRate: 40, defense: 34, troops: 7796, weapons: 433, morale: 77 }, "26": { gold: 8700, rice: 4200, population: 684e3, production: 53, publicOrder: 66, taxRate: 40, defense: 55, troops: 9626, weapons: 534, morale: 69 }, "27": { gold: 7500, rice: 3200, population: 356e3, production: 28, publicOrder: 66, taxRate: 40, defense: 30, troops: 7664, weapons: 425, morale: 68 }, "28": { gold: 6100, rice: 2200, population: 226e3, production: 18, publicOrder: 59, taxRate: 40, defense: 15, troops: 2707, weapons: 150, morale: 70 }, "29": { gold: 6100, rice: 2200, population: 236e3, production: 18, publicOrder: 71, taxRate: 40, defense: 20, troops: 2899, weapons: 161, morale: 76 }, "30": { gold: 6100, rice: 2200, population: 212e3, production: 17, publicOrder: 60, taxRate: 40, defense: 25, troops: 2278, weapons: 126, morale: 78 }, "31": { gold: 7500, rice: 3200, population: 312e3, production: 24, publicOrder: 65, taxRate: 40, defense: 44, troops: 7431, weapons: 412, morale: 77 }, "32": { gold: 7500, rice: 3200, population: 413e3, production: 32, publicOrder: 68, taxRate: 40, defense: 44, troops: 8025, weapons: 445, morale: 74 }, "33": { gold: 1830, rice: 660, population: 224e3, production: 18, publicOrder: 60, taxRate: 40, defense: 19, troops: 524, weapons: 20, morale: 64 }, "34": { gold: 6100, rice: 2200, population: 202e3, production: 16, publicOrder: 64, taxRate: 40, defense: 17, troops: 1813, weapons: 100, morale: 71 }, "35": { gold: 7500, rice: 3200, population: 322e3, production: 25, publicOrder: 61, taxRate: 40, defense: 45, troops: 5006, weapons: 278, morale: 64 }, "36": { gold: 7500, rice: 3200, population: 412e3, production: 32, publicOrder: 56, taxRate: 40, defense: 47, troops: 7726, weapons: 429, morale: 74 }, "37": { gold: 8700, rice: 4200, population: 573e3, production: 45, publicOrder: 61, taxRate: 40, defense: 59, troops: 15230, weapons: 846, morale: 78 }, "38": { gold: 6100, rice: 2200, population: 257e3, production: 20, publicOrder: 56, taxRate: 40, defense: 21, troops: 2874, weapons: 159, morale: 67 }, "39": { gold: 6100, rice: 2200, population: 237e3, production: 19, publicOrder: 61, taxRate: 40, defense: 30, troops: 3619, weapons: 201, morale: 66 }, "40": { gold: 1830, rice: 660, population: 148e3, production: 12, publicOrder: 59, taxRate: 40, defense: 22, troops: 824, weapons: 32, morale: 68 } } }], map: { villages: [{ x: 0.237, y: 0.169 }, { x: 0.709, y: 0.384 }, { x: 0.209, y: 0.458 }, { x: 0.434, y: 0.666 }, { x: 0.808, y: 0.746 }, { x: 0.127, y: 0.838 }] } };

  // app/src/data.ts
  var GAME_DATA = game_data_default;

  // app/src/store.ts
  var Store = class {
    constructor(data, assets) {
      __publicField(this, "data");
      __publicField(this, "assets");
      __publicField(this, "state", null);
      __publicField(this, "screen", "title");
      __publicField(this, "listeners", {});
      this.data = data;
      this.assets = assets;
    }
    on(type, fn) {
      var _a;
      ((_a = this.listeners)[type] ?? (_a[type] = /* @__PURE__ */ new Set())).add(fn);
      return () => this.listeners[type]?.delete(fn);
    }
    emit(type, payload) {
      this.listeners[type]?.forEach((fn) => fn(payload));
    }
    setState(s) {
      this.state = s;
      this.emit("state", s);
    }
    setScreen(screen) {
      this.screen = screen;
      this.emit("screen", screen);
    }
    toast(text, tone = "info", ttl = 2600) {
      this.emit("toast", { text, tone, ttl });
    }
    // ===== 存档 =====
    save(slot = "auto") {
      if (!this.state) return;
      try {
        localStorage.setItem("rotk3hd2d.save." + slot, JSON.stringify({ v: 1, savedAt: Date.now(), state: this.state }));
        this.emit("save", void 0);
      } catch (e) {
        console.warn("save failed", e);
      }
    }
    load(slot = "auto") {
      try {
        const raw = localStorage.getItem("rotk3hd2d.save." + slot);
        if (!raw) return null;
        const obj = JSON.parse(raw);
        return obj.state;
      } catch {
        return null;
      }
    }
    hasSave(slot = "auto") {
      return !!localStorage.getItem("rotk3hd2d.save." + slot);
    }
    clearSave(slot = "auto") {
      localStorage.removeItem("rotk3hd2d.save." + slot);
    }
  };

  // app/src/engine/mock.ts
  function mockState(data, scenarioId = 1, faction = "\u5289\u5099") {
    const sc = data.scenarios.find((s) => s.id === scenarioId);
    const state = {
      scenarioId,
      startYear: sc.year,
      year: sc.year,
      month: 1,
      turn: 1,
      phase: "domestic",
      playerFaction: faction,
      difficulty: 1,
      factions: {},
      cities: {},
      officers: {},
      armies: [],
      log: [],
      selectedCity: Object.keys(sc.owners).find((k) => sc.owners[k] === faction) ? Number(Object.keys(sc.owners).find((k) => sc.owners[k] === faction)) : null,
      spentOfficers: [],
      domesticDone: false,
      marchDone: false,
      unification: 0,
      flags: {},
      rngSeed: 12345
    };
    for (const f of data.factions) {
      state.factions[f.name] = { name: f.name, rulerId: null, color: f.color, accent: f.accent || f.color, isPlayer: f.name === faction, isAlive: true, alliances: [], atWar: [], reputation: 60 };
    }
    data.officers.forEach((o, idx) => {
      state.officers[o.id] = {
        id: o.id,
        name: o.name,
        faction: null,
        city: null,
        stats: { ...o.stats },
        loyalty: o.loyalty ?? 70,
        level: 3,
        civilRank: 100,
        militaryRank: 100,
        troops: 3e3,
        morale: 70,
        weapon: "\u7C21\u93A7",
        stamina: o.stats.stamina,
        maxStamina: o.stats.stamina,
        status: "active",
        skills: []
      };
    });
    for (const c of data.cities) {
      const cs = sc.cityStats[c.id] || sc.cityStats[String(c.id)];
      state.cities[c.id] = {
        id: c.id,
        name: c.name,
        region: c.region,
        x: c.x,
        y: c.y,
        faction: sc.owners[c.id] ?? sc.owners[String(c.id)] ?? null,
        governor: null,
        officers: [],
        gold: cs?.gold ?? 4e3,
        rice: cs?.rice ?? 2e3,
        population: cs?.population ?? 2e5,
        production: cs?.production ?? 20,
        publicOrder: cs?.publicOrder ?? 60,
        taxRate: cs?.taxRate ?? 40,
        defense: cs?.defense ?? 30,
        troops: cs?.troops ?? 3e3,
        weapons: cs?.weapons ?? 150,
        morale: cs?.morale ?? 70
      };
    }
    return state;
  }

  // app/src/render/rand.ts
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = a + 1831565813 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function smoothstep(a, b, x) {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }
  function smooth(t) {
    return t * t * (3 - 2 * t);
  }
  function hash2i(x, y, seed) {
    let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1442695041);
    h = Math.imul(h ^ h >>> 13, 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }
  var Noise2D = class {
    constructor(seed = 1) {
      __publicField(this, "seed", seed);
    }
    value(x, y) {
      const xi = Math.floor(x), yi = Math.floor(y);
      const xf = smooth(x - xi), yf = smooth(y - yi);
      const a = hash2i(xi, yi, this.seed);
      const b = hash2i(xi + 1, yi, this.seed);
      const c = hash2i(xi, yi + 1, this.seed);
      const d = hash2i(xi + 1, yi + 1, this.seed);
      return lerp(lerp(a, b, xf), lerp(c, d, xf), yf);
    }
    fbm(x, y, octaves = 4, lac = 2.02, gain = 0.5) {
      let sum = 0, amp = 1, norm = 0, fx = x, fy = y;
      for (let i = 0; i < octaves; i++) {
        sum += amp * this.value(fx, fy);
        norm += amp;
        amp *= gain;
        fx *= lac;
        fy *= lac;
        const t = fx * 0.8 - fy * 0.6;
        fy = fx * 0.6 + fy * 0.8;
        fx = t;
      }
      return sum / norm;
    }
    /** 脊線噪聲：山脈用 */
    ridged(x, y, octaves = 4) {
      let sum = 0, amp = 1, norm = 0, fx = x, fy = y;
      for (let i = 0; i < octaves; i++) {
        const n = 1 - Math.abs(this.value(fx, fy) * 2 - 1);
        sum += amp * n * n;
        norm += amp;
        amp *= 0.5;
        fx *= 2.03;
        fy *= 2.03;
        const t = fx * 0.8 - fy * 0.6;
        fy = fx * 0.6 + fy * 0.8;
        fx = t;
      }
      return sum / norm;
    }
  };
  function tileValue(x, y, period, seed) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = smooth(x - xi), yf = smooth(y - yi);
    const wrap = (v) => (v % period + period) % period;
    const x0 = wrap(xi), x1 = wrap(xi + 1), y0 = wrap(yi), y1 = wrap(yi + 1);
    const a = hash2i(x0, y0, seed), b = hash2i(x1, y0, seed);
    const c = hash2i(x0, y1, seed), d = hash2i(x1, y1, seed);
    return lerp(lerp(a, b, xf), lerp(c, d, xf), yf);
  }
  function tileFbm(u, v, period, octaves, seed) {
    let sum = 0, amp = 1, norm = 0, p = period;
    for (let i = 0; i < octaves; i++) {
      sum += amp * tileValue(u * p, v * p, p, seed + i * 131);
      norm += amp;
      amp *= 0.5;
      p *= 2;
    }
    return sum / norm;
  }

  // app/src/render/camera.ts
  var Camera = class {
    constructor() {
      /** 當前（渲染用的平滑值） */
      __publicField(this, "x", 500);
      __publicField(this, "y", 500);
      __publicField(this, "zoom", 1);
      /** 目標值 */
      __publicField(this, "tx", 500);
      __publicField(this, "ty", 500);
      __publicField(this, "tzoom", 1);
      __publicField(this, "minZoom", 0.72);
      __publicField(this, "maxZoom", 3.2);
      __publicField(this, "worldW", 1e3);
      __publicField(this, "worldH", 1e3);
      __publicField(this, "vw", 1440);
      __publicField(this, "vh", 900);
    }
    setViewport(w, h) {
      this.vw = Math.max(1, w);
      this.vh = Math.max(1, h);
    }
    /** 讓世界在 900 個單位內剛好覆蓋螢幕長邊 */
    get baseScale() {
      return Math.max(this.vw, this.vh) / 900;
    }
    get scale() {
      return this.zoom * this.baseScale;
    }
    worldToScreen(x, y) {
      const s = this.scale;
      return { x: (x - this.x) * s + this.vw / 2, y: (y - this.y) * s + this.vh / 2 };
    }
    screenToWorld(px, py) {
      const s = this.scale;
      return { x: (px - this.vw / 2) / s + this.x, y: (py - this.vh / 2) / s + this.y };
    }
    /** 目前視窗覆蓋的世界矩形（可帶外擴） */
    viewRect(pad = 0) {
      const s = this.scale;
      const hw = this.vw / 2 / s + pad;
      const hh = this.vh / 2 / s + pad;
      return { x0: this.x - hw, y0: this.y - hh, x1: this.x + hw, y1: this.y + hh };
    }
    focus(x, y, zoom) {
      this.tx = x;
      this.ty = y;
      if (zoom != null) this.tzoom = clamp(zoom, this.minZoom, this.maxZoom);
      this.clampTarget();
    }
    focusInstant(x, y, zoom) {
      this.focus(x, y, zoom);
      if (zoom != null) this.zoom = this.tzoom;
      this.x = this.tx;
      this.y = this.ty;
    }
    panByScreen(dx, dy) {
      const s = this.scale;
      this.tx -= dx / s;
      this.ty -= dy / s;
      this.clampTarget();
    }
    /** 以螢幕點為錨點縮放（滾輪/雙指） */
    zoomAt(px, py, factor) {
      const nx = clamp(this.tzoom * factor, this.minZoom, this.maxZoom);
      if (Math.abs(nx - this.tzoom) < 1e-5) return;
      const s0 = this.tzoom * this.baseScale;
      const wx = (px - this.vw / 2) / s0 + this.tx;
      const wy = (py - this.vh / 2) / s0 + this.ty;
      this.tzoom = nx;
      const s1 = this.tzoom * this.baseScale;
      this.tx = wx - (px - this.vw / 2) / s1;
      this.ty = wy - (py - this.vh / 2) / s1;
      this.clampTarget();
    }
    /** 雙指：mid 移動 + 縮放 */
    pinch(midX, midY, factor) {
      this.zoomAt(midX, midY, factor);
    }
    clampTarget() {
      const b = this.clampBounds(this.tzoom);
      this.tx = clamp(this.tx, b.minX, b.maxX);
      this.ty = clamp(this.ty, b.minY, b.maxY);
    }
    /** 邊界：視窗大於世界時居中，否則夾在世界內（不留空白，除非整個地圖都看不完） */
    clampBounds(zoom) {
      const s = zoom * this.baseScale;
      const hw = this.vw / 2 / s;
      const hh = this.vh / 2 / s;
      const minX = hw <= this.worldW / 2 ? hw : this.worldW / 2;
      const maxX = hw <= this.worldW / 2 ? this.worldW - hw : this.worldW / 2;
      const minY = hh <= this.worldH / 2 ? hh : this.worldH / 2;
      const maxY = hh <= this.worldH / 2 ? this.worldH - hh : this.worldH / 2;
      return { minX, maxX, minY, maxY };
    }
    update(dt) {
      const kPan = 1 - Math.exp(-dt * 9.5);
      const kZoom = 1 - Math.exp(-dt * 8.5);
      this.x += (this.tx - this.x) * kPan;
      this.y += (this.ty - this.y) * kPan;
      this.zoom += (this.tzoom - this.zoom) * kZoom;
      if (Math.abs(this.tzoom - this.zoom) < 1e-4) this.zoom = this.tzoom;
      if (Math.abs(this.tx - this.x) < 0.05) this.x = this.tx;
      if (Math.abs(this.ty - this.y) < 0.05) this.y = this.ty;
      this.clampTargetSilent();
    }
    clampTargetSilent() {
      const b = this.clampBounds(this.zoom);
      if (this.x < b.minX || this.x > b.maxX || this.y < b.minY || this.y > b.maxY) {
        this.x = clamp(this.x, b.minX, b.maxX);
        this.y = clamp(this.y, b.minY, b.maxY);
      }
    }
  };

  // app/src/render/input.ts
  var PointerInput = class {
    constructor(el, handlers) {
      __publicField(this, "el");
      __publicField(this, "h");
      __publicField(this, "pointers", /* @__PURE__ */ new Map());
      __publicField(this, "startX", 0);
      __publicField(this, "startY", 0);
      __publicField(this, "lastX", 0);
      __publicField(this, "lastY", 0);
      __publicField(this, "moved", false);
      __publicField(this, "downAt", 0);
      __publicField(this, "pinchDist", 0);
      __publicField(this, "lastTap", 0);
      __publicField(this, "lastTapX", 0);
      __publicField(this, "lastTapY", 0);
      __publicField(this, "hadMulti", false);
      __publicField(this, "disposed", false);
      __publicField(this, "onContext", (e) => {
        e.preventDefault();
      });
      __publicField(this, "onDown", (e) => {
        if (!this.h.isEnabled()) return;
        if (e.button !== void 0 && e.button !== 0 && e.pointerType === "mouse") return;
        const p = this.local(e);
        this.pointers.set(e.pointerId, p);
        try {
          this.el.setPointerCapture(e.pointerId);
        } catch {
        }
        if (this.pointers.size === 1) {
          this.startX = this.lastX = p.x;
          this.startY = this.lastY = p.y;
          this.moved = false;
          this.downAt = performance.now();
          this.h.onDragStart?.();
        } else if (this.pointers.size === 2) {
          this.hadMulti = true;
          const pts = [...this.pointers.values()];
          this.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        }
      });
      __publicField(this, "onMove", (e) => {
        if (!this.h.isEnabled()) return;
        const p = this.local(e);
        if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, p);
        this.h.onHover?.(p.x, p.y);
        if (this.pointers.size === 1) {
          const dx = p.x - this.lastX;
          const dy = p.y - this.lastY;
          if (!this.moved && Math.hypot(p.x - this.startX, p.y - this.startY) > 5) this.moved = true;
          if (this.moved) this.h.onDrag(dx, dy);
          this.lastX = p.x;
          this.lastY = p.y;
        } else if (this.pointers.size >= 2) {
          const pts = [...this.pointers.values()];
          const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          const cx = (pts[0].x + pts[1].x) / 2;
          const cy = (pts[0].y + pts[1].y) / 2;
          const ref = this.pinchDist || d;
          const factor = ref > 4 ? Math.max(0.5, Math.min(2, d / ref)) : 1;
          this.h.onPinch(cx, cy, factor);
          this.pinchDist = d;
          this.lastX = cx;
          this.lastY = cy;
        }
      });
      __publicField(this, "onUp", (e) => {
        const p = this.local(e);
        const wasMulti = this.pointers.size > 1 || this.hadMulti;
        this.pointers.delete(e.pointerId);
        try {
          this.el.releasePointerCapture(e.pointerId);
        } catch {
        }
        if (this.pointers.size === 0) {
          const dur = performance.now() - this.downAt;
          if (!this.moved && !wasMulti && dur < 600) {
            const now = performance.now();
            const isDouble = now - this.lastTap < 340 && Math.hypot(p.x - this.lastTapX, p.y - this.lastTapY) < 26;
            if (isDouble) {
              this.lastTap = 0;
              this.h.onDoubleClick?.(p.x, p.y);
            } else {
              this.lastTap = now;
              this.lastTapX = p.x;
              this.lastTapY = p.y;
              this.h.onClick(p.x, p.y);
            }
          }
          this.h.onDragEnd?.();
          this.hadMulti = false;
          this.moved = false;
        } else if (this.pointers.size === 1) {
          const pts = [...this.pointers.values()];
          this.lastX = pts[0].x;
          this.lastY = pts[0].y;
        }
      });
      __publicField(this, "onCancel", (e) => {
        this.pointers.delete(e.pointerId);
        if (this.pointers.size === 0) {
          this.hadMulti = false;
          this.h.onDragEnd?.();
        }
      });
      __publicField(this, "onLeave", () => {
        this.h.onLeave?.();
      });
      __publicField(this, "onWheel", (e) => {
        if (!this.h.isEnabled()) return;
        e.preventDefault();
        const p = this.local(e);
        this.h.onWheel(p.x, p.y, e.deltaY);
      });
      this.el = el;
      this.h = handlers;
      el.style.touchAction = "none";
      el.addEventListener("pointerdown", this.onDown);
      el.addEventListener("pointermove", this.onMove);
      el.addEventListener("pointerup", this.onUp);
      el.addEventListener("pointercancel", this.onCancel);
      el.addEventListener("pointerleave", this.onLeave);
      el.addEventListener("wheel", this.onWheel, { passive: false });
      el.addEventListener("contextmenu", this.onContext);
    }
    destroy() {
      if (this.disposed) return;
      this.disposed = true;
      const el = this.el;
      el.removeEventListener("pointerdown", this.onDown);
      el.removeEventListener("pointermove", this.onMove);
      el.removeEventListener("pointerup", this.onUp);
      el.removeEventListener("pointercancel", this.onCancel);
      el.removeEventListener("pointerleave", this.onLeave);
      el.removeEventListener("wheel", this.onWheel);
      el.removeEventListener("contextmenu", this.onContext);
    }
    local(e) {
      const r = this.el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
  };

  // app/src/render/procgen.ts
  function createCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }
  function ctx2d(c) {
    const ctx = c.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    return ctx;
  }
  function buildCloudTexture(size = 1024, seed = 71) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    const img = ctx.createImageData(size, size);
    const d = img.data;
    const n = new Noise2D(seed);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = x / size, v = y / size;
        const a = tileFbm(u, v, 4, 5, seed);
        const b = tileFbm(u, v, 12, 4, seed + 991);
        const cloud = smoothstep(0.46, 0.78, a * 0.72 + b * 0.4);
        const i = (y * size + x) * 4;
        const shade3 = 150 + 70 * b;
        d[i] = shade3;
        d[i + 1] = shade3;
        d[i + 2] = Math.min(255, shade3 + 10);
        d[i + 3] = Math.round(255 * cloud * 0.85);
      }
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }
  function buildFogTexture(size = 512, seed = 313) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    const img = ctx.createImageData(size, size);
    const d = img.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = x / size, v = y / size;
        const a = tileFbm(u, v, 6, 5, seed);
        const b = tileFbm(u, v, 20, 3, seed + 77);
        const f = smoothstep(0.5, 0.86, a * 0.8 + b * 0.45);
        const i = (y * size + x) * 4;
        d[i] = 255;
        d[i + 1] = 252;
        d[i + 2] = 244;
        d[i + 3] = Math.round(230 * f);
      }
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }
  function buildSparkleTexture(size = 256, seed = 5) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    ctx.clearRect(0, 0, size, size);
    const rnd = mulberry32(seed);
    ctx.globalCompositeOperation = "lighter";
    const wrapDraw = (fn) => {
      for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) fn(dx, dy);
    };
    for (let i = 0; i < 110; i++) {
      const x = rnd() * size, y = rnd() * size;
      const len = 1.5 + rnd() * 7, a = (rnd() - 0.5) * 0.6;
      const w = 0.5 + rnd() * 1;
      const alpha = 0.2 + rnd() * 0.5;
      wrapDraw((dx, dy) => {
        ctx.save();
        ctx.translate(x + dx, y + dy);
        ctx.rotate(a);
        const g = ctx.createLinearGradient(-len, 0, len, 0);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(0.5, "rgba(235,250,255," + alpha.toFixed(3) + ")");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(-len, 0);
        ctx.lineTo(len, 0);
        ctx.stroke();
        ctx.restore();
      });
    }
    for (let i = 0; i < 46; i++) {
      const x = rnd() * size, y = rnd() * size, r = 0.5 + rnd() * 1.6;
      wrapDraw((dx, dy) => {
        const g = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        g.addColorStop(0, "rgba(255,255,255,0.8)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    return c;
  }
  function buildGrainTexture(size = 256, seed = 99) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    const img = ctx.createImageData(size, size);
    const d = img.data;
    const rnd = mulberry32(seed);
    for (let i = 0; i < size * size; i++) {
      const v = Math.floor(128 + (rnd() - 0.5) * 210);
      d[i * 4] = v;
      d[i * 4 + 1] = v;
      d[i * 4 + 2] = v;
      d[i * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }
  function smoothPolyline(pts, samples = 6) {
    if (pts.length < 3) return pts.slice();
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let s = 0; s < samples; s++) {
        const t = s / samples;
        const t2 = t * t, t3 = t2 * t;
        out.push([
          0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
          0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
        ]);
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  // app/src/render/postfx.ts
  var DEFAULT_POST = {
    bloom: 0.34,
    exposure: 0.955,
    grain: 0.45,
    vignette: 0.66,
    aberration: 0.3,
    dof: 0.22,
    saturation: 1.08,
    warm: 0
  };
  var VS = `#version 300 es
precision highp float;
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;
  var BRIGHT_FS = `#version 300 es
precision highp float;
uniform sampler2D u_tex;
uniform vec2 u_texel;
uniform float u_threshold;
in vec2 v_uv;
out vec4 outColor;
void main() {
  vec3 c = texture(u_tex, v_uv).rgb;
  // 4-tap \u964D\u63A1\u6A23\uFF0C\u907F\u958B\u9583\u720D
  c += texture(u_tex, v_uv + vec2(u_texel.x, 0.0)).rgb;
  c += texture(u_tex, v_uv + vec2(0.0, u_texel.y)).rgb;
  c += texture(u_tex, v_uv + u_texel).rgb;
  c *= 0.25;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float k = smoothstep(u_threshold, u_threshold + 0.42, l);
  outColor = vec4(min(c * k, vec3(6.0)), 1.0);
}`;
  var BLUR_FS = `#version 300 es
precision highp float;
uniform sampler2D u_tex;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 outColor;
void main() {
  vec3 c = texture(u_tex, v_uv).rgb * 0.2270270270;
  c += (texture(u_tex, v_uv + u_dir * 1.3846153846).rgb + texture(u_tex, v_uv - u_dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture(u_tex, v_uv + u_dir * 3.2307692308).rgb + texture(u_tex, v_uv - u_dir * 3.2307692308).rgb) * 0.0702702703;
  outColor = vec4(c, 1.0);
}`;
  var FINAL_FS = `#version 300 es
precision highp float;
uniform sampler2D u_scene;
uniform sampler2D u_bloom1;
uniform sampler2D u_bloom2;
uniform vec2 u_res;
uniform float u_time;
uniform float u_bloom;
uniform float u_exposure;
uniform float u_grain;
uniform float u_vignette;
uniform float u_aberration;
uniform float u_dof;
uniform float u_saturation;
uniform float u_warm;
in vec2 v_uv;
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec2 uv = v_uv;
  vec2 cc = uv - 0.5;
  float r2 = dot(cc, cc);

  // ---- \u5F91\u5411\u666F\u6DF1\uFF08\u4E2D\u5FC3\u6E05\u6670\uFF0C\u908A\u7DE3\u67D4\u5316\uFF09 ----
  float radius = u_dof * smoothstep(0.075, 0.42, r2) * 5.0;
  vec2 px = vec2(radius) / u_res;
  vec3 col;
  if (radius > 0.01) {
    float ang = hash(gl_FragCoord.xy) * 6.2831853;
    float ca = cos(ang), sa = sin(ang);
    mat2 rot = mat2(ca, -sa, sa, ca);
    col = texture(u_scene, uv).rgb * 0.34;
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.7853981634;
      vec2 o = rot * (vec2(cos(a), sin(a)) * px);
      col += texture(u_scene, uv + o).rgb * 0.0825;
    }
  } else {
    col = texture(u_scene, uv).rgb;
  }

  // ---- \u8F15\u5FAE\u8272\u5DEE\uFF08\u908A\u7DE3\u66F4\u660E\u986F\uFF09 ----
  vec2 caOff = cc * u_aberration * (0.9 + 3.2 * r2) / u_res;
  if (u_aberration > 0.001) {
    col.r = mix(col.r, texture(u_scene, uv + caOff).r, 0.85);
    col.b = mix(col.b, texture(u_scene, uv - caOff).b, 0.85);
  }

  // ---- bloom ----
  vec3 b1 = texture(u_bloom1, uv).rgb;
  vec3 b2 = texture(u_bloom2, uv).rgb;
  col += (b1 * 0.62 + b2 * 0.95) * u_bloom;

  // ---- \u66DD\u5149 + \u96FB\u5F71\u8272\u8ABF\u6620\u5C04 ----
  col *= u_exposure;
  col = aces(col);

  // ---- \u6696\u91D1\u9AD8\u5149 / \u9752\u7DA0\u6697\u90E8 ----
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 shadowTint = vec3(0.79, 0.95, 1.20);
  vec3 highTint = vec3(1.045, 1.0, 0.872);
  col *= mix(shadowTint, highTint, smoothstep(0.03, 0.80, luma));
  col.r += u_warm * 0.02 * luma;
  col.b -= u_warm * 0.015 * luma;

  // \u98FD\u548C\u5EA6 & \u5C0D\u6BD4\uFF08S \u66F2\u7DDA\uFF09
  col = mix(vec3(luma), col, u_saturation);
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.26);

  // ---- \u6697\u89D2\uFF08\u4F9D\u756B\u9762\u6BD4\u4F8B\u6B78\u4E00\uFF0C\u907F\u514D\u4E0A\u4E0B\u9ED1\u908A\u904E\u91CD\uFF09 ----
  vec2 vc = vec2(cc.x * 1.0, cc.y * 0.82);
  float vig = 1.0 - u_vignette * smoothstep(0.16, 1.06, length(vc) * 1.38);
  // \u5E95\u90E8\u8FD1\u666F\u518D\u52A0\u4E00\u5C64\u6697\u89D2
  vig *= 1.0 - 0.30 * smoothstep(0.40, 1.0, uv.y) * (1.0 - smoothstep(0.0, 0.45, abs(cc.x)));
  col *= clamp(vig, 0.0, 1.0);

  // \u6975\u8F15\u5FAE\u6696\u8272\u63D0\u5347\uFF0C\u907F\u514D\u6B7B\u9ED1
  col += vec3(0.012, 0.008, 0.004) * (1.0 - luma);

  // ---- \u81A0\u7247\u9846\u7C92 ----
  float n = hash(uv * u_res + fract(u_time) * 137.0);
  float n2 = hash(uv * u_res * 1.7 + fract(u_time * 0.7) * 311.0);
  col += ((n - 0.5) * 0.75 + (n2 - 0.5) * 0.35) * u_grain * 0.075 * (1.0 - luma * 0.55);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;
  function compile(gl, vsSrc, fsSrc) {
    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, vsSrc);
    gl.compileShader(vs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
      console.warn("[render] vertex shader error:", gl.getShaderInfoLog(vs));
      return null;
    }
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, fsSrc);
    gl.compileShader(fs);
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
      console.warn("[render] fragment shader error:", gl.getShaderInfoLog(fs));
      return null;
    }
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.bindAttribLocation(p, 0, "a_pos");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.warn("[render] program link error:", gl.getProgramInfoLog(p));
      return null;
    }
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return p;
  }
  function makeProgram(gl, fsSrc) {
    const program = compile(gl, VS, fsSrc);
    if (!program) return null;
    const uniforms = {};
    const n = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const info = gl.getActiveUniform(program, i);
      if (!info) continue;
      uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
    return { program, uniforms };
  }
  function makeTex(gl, w, h) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  function makeFbo(gl, tex) {
    const f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return f;
  }
  var PostFX = class _PostFX {
    constructor(canvas2, gl, bright, blur, finalP, vao, sceneTex, b1a, b1b, b2a, b2b, f1a, f1b, f2a, f2b) {
      __publicField(this, "canvas");
      __publicField(this, "gl");
      __publicField(this, "bright");
      __publicField(this, "blur");
      __publicField(this, "final");
      __publicField(this, "vao");
      __publicField(this, "sceneTex");
      __publicField(this, "b1a");
      __publicField(this, "b1b");
      __publicField(this, "b2a");
      __publicField(this, "b2b");
      __publicField(this, "f1a");
      __publicField(this, "f1b");
      __publicField(this, "f2a");
      __publicField(this, "f2b");
      __publicField(this, "w2", 0);
      __publicField(this, "h2", 0);
      __publicField(this, "w4", 0);
      __publicField(this, "h4", 0);
      __publicField(this, "sceneW", 0);
      __publicField(this, "sceneH", 0);
      __publicField(this, "sceneAllocated", false);
      __publicField(this, "lost", false);
      __publicField(this, "destroying", false);
      __publicField(this, "enabled", true);
      this.canvas = canvas2;
      this.gl = gl;
      this.bright = bright;
      this.blur = blur;
      this.final = finalP;
      this.vao = vao;
      this.sceneTex = sceneTex;
      this.b1a = b1a;
      this.b1b = b1b;
      this.b2a = b2a;
      this.b2b = b2b;
      this.f1a = f1a;
      this.f1b = f1b;
      this.f2a = f2a;
      this.f2b = f2b;
      const onLost = (e) => {
        e.preventDefault();
        this.lost = true;
        if (!this.destroying) console.warn("[render] WebGL2 context lost\uFF0C\u5DF2\u964D\u7D1A Canvas2D \u5F8C\u671F");
      };
      gl.canvas.addEventListener("webglcontextlost", onLost);
      this.resize(gl.drawingBufferWidth, gl.drawingBufferHeight);
    }
    static create() {
      if (typeof document === "undefined") return null;
      if (window.__ROTK_FORCE_2D) {
        console.warn("[render] \u5DF2\u5F37\u5236 Canvas2D \u5F8C\u671F\uFF08__ROTK_FORCE_2D\uFF09");
        return null;
      }
      const probe = createCanvas(4, 4);
      let gl = null;
      try {
        gl = probe.getContext("webgl2", {
          alpha: false,
          antialias: false,
          depth: false,
          stencil: false,
          preserveDrawingBuffer: true,
          premultipliedAlpha: false,
          powerPreference: "high-performance"
        });
      } catch {
        gl = null;
      }
      if (!gl) {
        console.warn("[render] WebGL2 \u4E0D\u53EF\u7528\uFF0C\u5F8C\u671F\u8655\u7406\u964D\u7D1A\u70BA Canvas2D");
        return null;
      }
      const bright = makeProgram(gl, BRIGHT_FS);
      const blur = makeProgram(gl, BLUR_FS);
      const fin = makeProgram(gl, FINAL_FS);
      if (!bright || !blur || !fin) {
        console.warn("[render] WebGL2 shader \u5EFA\u7ACB\u5931\u6557\uFF0C\u5F8C\u671F\u8655\u7406\u964D\u7D1A\u70BA Canvas2D");
        return null;
      }
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.bindVertexArray(null);
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);
      const canvas2 = probe;
      const sceneTex = makeTex(gl, 4, 4);
      const b1a = makeTex(gl, 2, 2), b1b = makeTex(gl, 2, 2);
      const b2a = makeTex(gl, 1, 1), b2b = makeTex(gl, 1, 1);
      const f1a = makeFbo(gl, b1a), f1b = makeFbo(gl, b1b);
      const f2a = makeFbo(gl, b2a), f2b = makeFbo(gl, b2b);
      return new _PostFX(canvas2, gl, bright, blur, fin, vao, sceneTex, b1a, b1b, b2a, b2b, f1a, f1b, f2a, f2b);
    }
    resize(w, h) {
      if (this.lost) return;
      w = Math.max(2, Math.round(w));
      h = Math.max(2, Math.round(h));
      if (w === this.canvas.width && h === this.canvas.height) return;
      const gl = this.gl;
      this.canvas.width = w;
      this.canvas.height = h;
      const w2 = Math.max(1, Math.floor(w / 2)), h2 = Math.max(1, Math.floor(h / 2));
      const w4 = Math.max(1, Math.floor(w / 4)), h4 = Math.max(1, Math.floor(h / 4));
      this.w2 = w2;
      this.h2 = h2;
      this.w4 = w4;
      this.h4 = h4;
      const resizeTex = (tex, tw, th) => {
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      };
      resizeTex(this.b1a, w2, h2);
      resizeTex(this.b1b, w2, h2);
      resizeTex(this.b2a, w4, h4);
      resizeTex(this.b2b, w4, h4);
      this.sceneAllocated = false;
    }
    uploadScene(scene) {
      const gl = this.gl;
      if (!this.sceneAllocated || this.sceneW !== scene.width || this.sceneH !== scene.height) {
        gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, scene);
        this.sceneW = scene.width;
        this.sceneH = scene.height;
        this.sceneAllocated = true;
      } else {
        gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, scene);
      }
    }
    /** 回傳 true 表示已將後期結果畫到 this.canvas（調用方仍須 drawImage） */
    render(scene, time, s) {
      if (this.lost) return false;
      const gl = this.gl;
      const W2 = this.canvas.width, H = this.canvas.height;
      if (scene.width !== W2 || scene.height !== H) return false;
      try {
        this.uploadScene(scene);
        gl.bindVertexArray(this.vao);
        gl.viewport(0, 0, W2, H);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.f1a);
        gl.viewport(0, 0, this.w2, this.h2);
        gl.useProgram(this.bright.program);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
        gl.uniform1i(this.bright.uniforms.u_tex, 0);
        gl.uniform2f(this.bright.uniforms.u_texel, 1 / W2, 1 / H);
        gl.uniform1f(this.bright.uniforms.u_threshold, 0.72);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.useProgram(this.blur.program);
        gl.uniform1i(this.blur.uniforms.u_tex, 0);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.f1b);
        gl.bindTexture(gl.TEXTURE_2D, this.b1a);
        gl.uniform2f(this.blur.uniforms.u_dir, 1 / this.w2, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.f1a);
        gl.bindTexture(gl.TEXTURE_2D, this.b1b);
        gl.uniform2f(this.blur.uniforms.u_dir, 0, 1 / this.h2);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.f2a);
        gl.viewport(0, 0, this.w4, this.h4);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, this.b1a);
        gl.uniform1i(this.blur.uniforms.u_tex, 1);
        gl.uniform2f(this.blur.uniforms.u_dir, 0.9 / this.w4, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.f2b);
        gl.bindTexture(gl.TEXTURE_2D, this.b2a);
        gl.uniform2f(this.blur.uniforms.u_dir, 0, 1 / this.h4);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.f2a);
        gl.bindTexture(gl.TEXTURE_2D, this.b2b);
        gl.uniform2f(this.blur.uniforms.u_dir, 1.1 / this.w4, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, W2, H);
        gl.useProgram(this.final.program);
        const u = this.final.uniforms;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
        gl.uniform1i(u.u_scene, 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, this.b1a);
        gl.uniform1i(u.u_bloom1, 1);
        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, this.b2a);
        gl.uniform1i(u.u_bloom2, 2);
        gl.uniform2f(u.u_res, W2, H);
        gl.uniform1f(u.u_time, time % 1e3);
        gl.uniform1f(u.u_bloom, s.bloom);
        gl.uniform1f(u.u_exposure, s.exposure);
        gl.uniform1f(u.u_grain, s.grain);
        gl.uniform1f(u.u_vignette, s.vignette);
        gl.uniform1f(u.u_aberration, s.aberration);
        gl.uniform1f(u.u_dof, s.dof);
        gl.uniform1f(u.u_saturation, s.saturation);
        gl.uniform1f(u.u_warm, s.warm);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindVertexArray(null);
        gl.flush();
        return true;
      } catch (e) {
        console.warn("[render] WebGL2 \u5F8C\u671F\u5931\u6557\uFF1A", e);
        this.lost = true;
        return false;
      }
    }
    destroy() {
      this.destroying = true;
      this.lost = true;
      const gl = this.gl;
      try {
        gl.deleteProgram(this.bright.program);
        gl.deleteProgram(this.blur.program);
        gl.deleteProgram(this.final.program);
        gl.deleteTexture(this.sceneTex);
        gl.deleteTexture(this.b1a);
        gl.deleteTexture(this.b1b);
        gl.deleteTexture(this.b2a);
        gl.deleteTexture(this.b2b);
        gl.deleteFramebuffer(this.f1a);
        gl.deleteFramebuffer(this.f1b);
        gl.deleteFramebuffer(this.f2a);
        gl.deleteFramebuffer(this.f2b);
        gl.deleteVertexArray(this.vao);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
      }
    }
  };

  // app/src/render/procgen-world.ts
  var COAST = [
    [1, 0],
    [0.955, 0],
    [0.918, 0.012],
    [0.888, 0.026],
    [0.862, 0.045],
    [0.836, 0.058],
    [0.806, 0.064],
    [0.782, 0.078],
    [0.758, 0.086],
    [0.736, 0.098],
    [0.728, 0.114],
    [0.742, 0.128],
    [0.768, 0.138],
    [0.796, 0.15],
    [0.818, 0.166],
    [0.832, 0.184],
    [0.816, 0.2],
    [0.786, 0.21],
    [0.754, 0.22],
    [0.724, 0.232],
    [0.702, 0.246],
    [0.696, 0.262],
    [0.712, 0.274],
    [0.742, 0.282],
    [0.776, 0.292],
    [0.806, 0.306],
    [0.822, 0.322],
    [0.816, 0.338],
    [0.792, 0.35],
    [0.762, 0.36],
    [0.734, 0.372],
    [0.716, 0.388],
    [0.716, 0.404],
    [0.734, 0.418],
    [0.762, 0.43],
    [0.792, 0.442],
    [0.818, 0.458],
    [0.834, 0.476],
    [0.842, 0.494],
    [0.83, 0.512],
    [0.806, 0.528],
    [0.776, 0.544],
    [0.746, 0.56],
    [0.718, 0.578],
    [0.694, 0.598],
    [0.672, 0.62],
    [0.652, 0.644],
    [0.634, 0.668],
    [0.616, 0.692],
    [0.598, 0.716],
    [0.58, 0.74],
    [0.56, 0.764],
    [0.538, 0.788],
    [0.514, 0.812],
    [0.488, 0.836],
    [0.462, 0.86],
    [0.436, 0.884],
    [0.412, 0.908],
    [0.39, 0.932],
    [0.372, 0.956],
    [0.36, 0.978],
    [0.352, 1],
    [1, 1]
  ];
  var LAKES = [
    { x: 0.545, y: 0.705, rx: 0.03, ry: 0.018 },
    // 洞庭
    { x: 0.64, y: 0.69, rx: 0.026, ry: 0.022 },
    // 鄱陽
    { x: 0.56, y: 0.64, rx: 0.014, ry: 0.022 }
    // 雲夢
  ];
  var RIVERS = [
    {
      // 黃河
      w: 72e-4,
      pts: [
        [0.128, 0.356],
        [0.158, 0.34],
        [0.192, 0.344],
        [0.222, 0.33],
        [0.252, 0.344],
        [0.282, 0.328],
        [0.316, 0.338],
        [0.348, 0.32],
        [0.38, 0.33],
        [0.412, 0.31],
        [0.444, 0.322],
        [0.476, 0.304],
        [0.508, 0.314],
        [0.538, 0.294],
        [0.57, 0.3],
        [0.6, 0.284],
        [0.63, 0.276],
        [0.656, 0.262],
        [0.682, 0.252],
        [0.704, 0.24],
        [0.718, 0.226]
      ]
    },
    {
      // 長江
      w: 92e-4,
      pts: [
        [0.112, 0.706],
        [0.142, 0.684],
        [0.174, 0.694],
        [0.204, 0.676],
        [0.236, 0.686],
        [0.268, 0.67],
        [0.3, 0.68],
        [0.332, 0.664],
        [0.364, 0.672],
        [0.396, 0.658],
        [0.428, 0.666],
        [0.46, 0.65],
        [0.492, 0.658],
        [0.524, 0.644],
        [0.556, 0.65],
        [0.588, 0.636],
        [0.62, 0.624],
        [0.652, 0.61],
        [0.684, 0.598],
        [0.716, 0.586],
        [0.748, 0.574],
        [0.776, 0.56]
      ]
    },
    {
      // 漢水
      w: 48e-4,
      pts: [
        [0.286, 0.572],
        [0.322, 0.56],
        [0.356, 0.566],
        [0.39, 0.554],
        [0.424, 0.56],
        [0.456, 0.55],
        [0.49, 0.558],
        [0.522, 0.568],
        [0.556, 0.58],
        [0.59, 0.592],
        [0.62, 0.604],
        [0.648, 0.614]
      ]
    },
    {
      // 淮水
      w: 44e-4,
      pts: [
        [0.462, 0.466],
        [0.494, 0.47],
        [0.526, 0.468],
        [0.558, 0.474],
        [0.59, 0.466],
        [0.622, 0.462],
        [0.654, 0.452],
        [0.684, 0.442],
        [0.708, 0.43]
      ]
    },
    {
      // 珠江
      w: 42e-4,
      pts: [[0.408, 0.9], [0.44, 0.912], [0.472, 0.92], [0.504, 0.934], [0.534, 0.948], [0.556, 0.962]]
    },
    {
      // 渭水
      w: 35e-4,
      pts: [[0.246, 0.446], [0.278, 0.438], [0.31, 0.446], [0.342, 0.438], [0.372, 0.446], [0.4, 0.45]]
    },
    {
      // 遼水
      w: 32e-4,
      pts: [[0.69, 0.098], [0.704, 0.148], [0.712, 0.196], [0.706, 0.236]]
    }
  ];
  var RANGES = [
    { pts: [[0.47, 0.04], [0.53, 0.052], [0.59, 0.06], [0.648, 0.07], [0.7, 0.08]], width: 0.075, height: 0.62, density: 0.75, big: 1.05 },
    // 燕山
    { pts: [[0.462, 0.108], [0.472, 0.164], [0.466, 0.216], [0.458, 0.266], [0.45, 0.312], [0.44, 0.35]], width: 0.062, height: 0.78, density: 1, big: 1.2 },
    // 太行
    { pts: [[0.272, 0.446], [0.32, 0.434], [0.368, 0.43], [0.416, 0.432], [0.464, 0.44], [0.512, 0.452], [0.556, 0.466]], width: 0.058, height: 0.72, density: 1, big: 1.1 },
    // 秦嶺
    { pts: [[0.132, 0.212], [0.17, 0.196], [0.206, 0.204], [0.236, 0.23], [0.256, 0.268], [0.252, 0.31]], width: 0.07, height: 0.8, density: 0.85, big: 1.1 },
    // 隴西
    { pts: [[0.196, 0.516], [0.24, 0.508], [0.282, 0.514], [0.322, 0.53], [0.356, 0.552]], width: 0.06, height: 0.68, density: 0.9, big: 1.05 },
    // 大巴
    { pts: [[0.588, 0.65], [0.62, 0.68], [0.65, 0.714], [0.678, 0.748], [0.7, 0.782]], width: 0.045, height: 0.4, density: 0.65, big: 0.8 },
    // 江南丘陵
    { pts: [[0.452, 0.812], [0.5, 0.838], [0.548, 0.856], [0.596, 0.862], [0.64, 0.85]], width: 0.045, height: 0.42, density: 0.7, big: 0.85 },
    // 五嶺
    { pts: [[0.176, 0.752], [0.218, 0.788], [0.256, 0.828], [0.286, 0.874], [0.302, 0.92]], width: 0.07, height: 0.66, density: 0.8, big: 1 },
    // 雲貴
    { pts: [[0.108, 0.42], [0.128, 0.47], [0.14, 0.524], [0.136, 0.58]], width: 0.05, height: 0.62, density: 0.6, big: 0.95 },
    // 岷山
    { pts: [[0.734, 0.47], [0.76, 0.5], [0.784, 0.536], [0.8, 0.576]], width: 0.036, height: 0.34, density: 0.5, big: 0.7 }
    // 武夷
  ];
  var FORESTS = [
    { x: 0.56, y: 0.79, rx: 0.135, ry: 0.105, density: 0.95, conifer: 0.45 },
    { x: 0.66, y: 0.9, rx: 0.1, ry: 0.06, density: 0.85, conifer: 0.3 },
    { x: 0.244, y: 0.66, rx: 0.062, ry: 0.08, density: 0.8, conifer: 0.55 },
    { x: 0.286, y: 0.818, rx: 0.07, ry: 0.07, density: 0.7, conifer: 0.6 },
    { x: 0.6, y: 0.118, rx: 0.09, ry: 0.048, density: 0.6, conifer: 0.9 },
    { x: 0.36, y: 0.598, rx: 0.055, ry: 0.045, density: 0.5, conifer: 0.4 },
    { x: 0.782, y: 0.52, rx: 0.042, ry: 0.055, density: 0.45, conifer: 0.5 },
    { x: 0.4, y: 0.36, rx: 0.05, ry: 0.035, density: 0.35, conifer: 0.35 }
  ];
  function readMask(c, low) {
    const ctx = ctx2d(c);
    const data = ctx.getImageData(0, 0, low, low).data;
    const out = new Float32Array(low * low);
    for (let i = 0, j = 0; i < low * low; i++, j += 4) out[i] = data[j] / 255;
    return out;
  }
  function drawSeaShape(ctx, size, blur, anchors) {
    ctx.filter = blur > 0 ? "blur(" + blur + "px)" : "none";
    const p = new Path2D();
    const sm = smoothPolyline(COAST, 6);
    sm.forEach(([x, y], i) => {
      if (i === 0) p.moveTo(x * size, y * size);
      else p.lineTo(x * size, y * size);
    });
    p.closePath();
    ctx.fillStyle = "#fff";
    ctx.fill(p);
    for (const l of LAKES) {
      ctx.beginPath();
      ctx.ellipse(l.x * size, l.y * size, l.rx * size, l.ry * size, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (anchors && anchors.length) {
      ctx.filter = blur > 0 ? "blur(" + Math.max(1, blur * 2) + "px)" : "none";
      for (const a of anchors) {
        const cx = a.x * size, cy = a.y * size;
        const r = size * 0.055;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(0.55, "rgba(0,0,0,0.95)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.filter = "none";
  }
  function chamferDistance(passable, low) {
    const INF = 1e6;
    const d = new Float32Array(low * low);
    for (let i = 0; i < d.length; i++) d[i] = passable[i] ? 0 : INF;
    const diag = Math.SQRT2;
    for (let y = 0; y < low; y++) {
      for (let x = 0; x < low; x++) {
        const i = y * low + x;
        let v = d[i];
        if (v === 0) continue;
        if (x > 0) v = Math.min(v, d[i - 1] + 1);
        if (y > 0) v = Math.min(v, d[i - low] + 1);
        if (x > 0 && y > 0) v = Math.min(v, d[i - low - 1] + diag);
        if (x < low - 1 && y > 0) v = Math.min(v, d[i - low + 1] + diag);
        d[i] = v;
      }
    }
    for (let y = low - 1; y >= 0; y--) {
      for (let x = low - 1; x >= 0; x--) {
        const i = y * low + x;
        let v = d[i];
        if (v === 0) continue;
        if (x < low - 1) v = Math.min(v, d[i + 1] + 1);
        if (y < low - 1) v = Math.min(v, d[i + low] + 1);
        if (x < low - 1 && y < low - 1) v = Math.min(v, d[i + low + 1] + diag);
        if (x > 0 && y < low - 1) v = Math.min(v, d[i + low - 1] + diag);
        d[i] = v;
      }
    }
    return d;
  }
  function polylineDist(u, v, pts) {
    let best = 9;
    for (let i = 0; i < pts.length - 1; i++) {
      const ax = pts[i][0], ay = pts[i][1], bx = pts[i + 1][0], by = pts[i + 1][1];
      const dx = bx - ax, dy = by - ay;
      const len2 = dx * dx + dy * dy || 1;
      let t = ((u - ax) * dx + (v - ay) * dy) / len2;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const px = ax + dx * t, py = ay + dy * t;
      const d = Math.hypot(u - px, v - py);
      if (d < best) best = d;
    }
    return best;
  }
  function rangeDistance(u, v) {
    let best = 9, width = 0.06;
    for (const r of RANGES) {
      const d = polylineDist(u, v, r.pts);
      if (d < best) {
        best = d;
        width = r.width;
      }
    }
    return { d: best, w: width };
  }
  function buildHeightFields(low, seed) {
    const nBase = new Noise2D(seed);
    const nRidge = new Noise2D(seed + 101);
    const nDetail = new Noise2D(seed + 202);
    const nMoist = new Noise2D(seed + 303);
    const nMask = new Noise2D(seed + 404);
    const nColor = new Noise2D(seed + 505);
    const height = new Float32Array(low * low);
    const moist = new Float32Array(low * low);
    const shade3 = new Float32Array(low * low);
    const mtn = new Float32Array(low * low);
    const riverProx = new Float32Array(low * low);
    for (let y = 0; y < low; y++) {
      for (let x = 0; x < low; x++) {
        const u = x / low, v = y / low;
        const i = y * low + x;
        const base = nBase.fbm(u * 2.4, v * 2.4, 5);
        const ridge = nRidge.ridged(u * 3.6 + 4, v * 3.6 - 2, 4);
        const rg = rangeDistance(u, v);
        const rangeW = 1 - smoothstep(0, rg.w * 1.9, rg.d);
        let rp = 0;
        for (const rv of RIVERS) {
          const d = polylineDist(u, v, rv.pts);
          rp = Math.max(rp, 1 - smoothstep(0, 0.045, d));
        }
        riverProx[i] = rp;
        const plateau = smoothstep(0.1, 0.3, 0.34 - u) * 0.34;
        let h = base * 0.42 + ridge * 0.16 + rangeW * (0.42 + 0.3 * ridge) + plateau * (0.6 + 0.4 * nDetail.fbm(u * 5, v * 5, 3));
        h -= rp * 0.1;
        height[i] = clamp(h, 0, 1);
        mtn[i] = clamp(rangeW * (0.55 + 0.45 * ridge), 0, 1);
        moist[i] = clamp(nMoist.fbm(u * 4.2 + 7, v * 4.2 - 3, 4) * 0.9 + rp * 0.28 + smoothstep(0.35, 0.85, v) * 0.15 - smoothstep(0.25, 0, u) * 0.05, 0, 1);
      }
    }
    const strength = 1.35;
    for (let y = 0; y < low; y++) {
      for (let x = 0; x < low; x++) {
        const i = y * low + x;
        const xl = x > 0 ? i - 1 : i;
        const xr = x < low - 1 ? i + 1 : i;
        const yu = y > 0 ? i - low : i;
        const yd = y < low - 1 ? i + low : i;
        const dx = (height[xr] - height[xl]) * 0.5;
        const dy = (height[yd] - height[yu]) * 0.5;
        const nx = -dx * 26, ny = -dy * 26;
        const len = Math.sqrt(nx * nx + ny * ny + 1);
        const lambert = (nx * -0.55 + ny * -0.72 + 1 * 0.68) / len;
        shade3[i] = clamp(0.52 + lambert * strength * 0.52, 0.12, 1.5);
      }
    }
    return { height, moist, shade: shade3, mtn, riverProx, nColor };
  }
  function paintLow(low, sea, height, moist, shade3, mtn, n) {
    const seaMask = new Uint8Array(low * low);
    for (let i = 0; i < sea.length; i++) seaMask[i] = sea[i] > 0.5 ? 1 : 0;
    const seaInv = new Uint8Array(low * low);
    for (let i = 0; i < sea.length; i++) seaInv[i] = seaMask[i] ? 0 : 1;
    const distLand = chamferDistance(seaInv, low);
    const distSea = chamferDistance(seaMask, low);
    const c = createCanvas(low, low);
    const ctx = ctx2d(c);
    const img = ctx.createImageData(low, low);
    const d = img.data;
    const deep = [10, 33, 43];
    const mid = [24, 60, 68];
    const shallow = [55, 106, 108];
    const sand = [206, 188, 140];
    for (let y = 0; y < low; y++) {
      for (let x = 0; x < low; x++) {
        const i = y * low + x;
        const u = x / low, v = y / low;
        const s = sea[i];
        const h = height[i];
        const m = moist[i];
        const sh = shade3[i];
        const i4 = i * 4;
        const grain = (hash2i(x, y, 71) - 0.5) * 7;
        let r, g, b;
        if (s > 0.55) {
          const depth = clamp(distLand[i] / 62 + (n.fbm(u * 7, v * 7, 3) - 0.5) * 0.28, 0, 1);
          const t = Math.pow(depth, 0.8);
          r = lerp(shallow[0], deep[0], t);
          g = lerp(shallow[1], deep[1], t);
          b = lerp(shallow[2], deep[2], t);
          const shelf = 1 - smoothstep(0, 26, distLand[i]);
          r = lerp(r, 92, shelf * 0.35);
          g = lerp(g, 146, shelf * 0.3);
          b = lerp(b, 140, shelf * 0.3);
          const wave = Math.sin(u * 150 + v * 70 + n.fbm(u * 5, v * 5, 2) * 9) * 0.5 + 0.5;
          r += wave * 3;
          g += wave * 4;
          b += wave * 4;
        } else {
          const e = smoothstep(0.2, 0.92, h);
          let lr = lerp(196, 108, e);
          let lg = lerp(170, 98, e);
          let lb = lerp(110, 70, e);
          lr = lerp(lr, 108, m * 0.42);
          lg = lerp(lg, 126, m * 0.4);
          lb = lerp(lb, 82, m * 0.3);
          const north = 1 - v;
          lr += north * 16;
          lg += north * 6;
          lb -= north * 10;
          lr = lerp(lr, 122, mtn[i] * 0.28);
          lg = lerp(lg, 108, mtn[i] * 0.28);
          lb = lerp(lb, 92, mtn[i] * 0.28);
          const beach = 1 - smoothstep(0, 15, distSea[i]);
          lr = lerp(lr, sand[0], beach * 0.55);
          lg = lerp(lg, sand[1], beach * 0.55);
          lb = lerp(lb, sand[2], beach * 0.5);
          const ls = sh;
          r = lr * ls + grain;
          g = lg * ls + grain;
          b = lb * ls + grain;
        }
        d[i4] = clamp(r, 0, 255);
        d[i4 + 1] = clamp(g, 0, 255);
        d[i4 + 2] = clamp(b, 0, 255);
        d[i4 + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }
  var TREE_COLORS = [
    [54, 74, 46],
    [64, 84, 50],
    [46, 66, 42],
    [72, 92, 56]
  ];
  function drawTree(ctx, x, y, s, rnd, conifer) {
    const col = TREE_COLORS[Math.floor(rnd() * TREE_COLORS.length)];
    ctx.beginPath();
    ctx.ellipse(x + s * 0.55, y + s * 0.12, s * 1, s * 0.34, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(14,18,10,0.20)";
    ctx.fill();
    if (rnd() < conifer) {
      ctx.beginPath();
      ctx.moveTo(x, y - s * 2.5);
      ctx.lineTo(x + s * 0.95, y + s * 0.2);
      ctx.lineTo(x - s * 0.95, y + s * 0.2);
      ctx.closePath();
      ctx.fillStyle = "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")";
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - s * 0.05, y - s * 2.2);
      ctx.lineTo(x + s * 0.42, y - s * 0.1);
      ctx.lineTo(x - s * 0.05, y - s * 0.1);
      ctx.closePath();
      ctx.fillStyle = "rgba(" + (col[0] + 22) + "," + (col[1] + 24) + "," + (col[2] + 14) + ",0.75)";
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(x, y - s * 0.95, s * 0.95, s * 1.05, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x - s * 0.3, y - s * 1.3, s * 0.5, s * 0.55, -0.3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + (col[0] + 30) + "," + (col[1] + 32) + "," + (col[2] + 18) + ",0.8)";
      ctx.fill();
    }
    ctx.fillStyle = "rgba(60,42,26,0.85)";
    ctx.fillRect(x - s * 0.14, y - s * 0.2, s * 0.28, s * 0.42);
  }
  function mountainGlyph(ctx, x, y, w, h, alpha, far, rnd) {
    const peaks = [
      { dx: 0, dy: 0, s: 1 },
      { dx: -w * 0.46, dy: h * 0.2, s: 0.6 + rnd() * 0.12 },
      { dx: w * 0.44, dy: h * 0.24, s: 0.64 + rnd() * 0.12 }
    ];
    const dark = Math.round(lerp(52, 84, far));
    const mid = Math.round(lerp(96, 122, far));
    const lit = Math.round(lerp(158, 178, far));
    for (const p of peaks) {
      const px = x + p.dx, py = y + p.dy;
      const pw = w * p.s, ph = h * p.s;
      ctx.beginPath();
      ctx.moveTo(px, py - ph);
      ctx.lineTo(px + pw * 0.5, py + pw * 0.06);
      ctx.lineTo(px - pw * 0.02, py + pw * 0.12);
      ctx.closePath();
      const gs = ctx.createLinearGradient(px, py - ph, px + pw * 0.4, py);
      gs.addColorStop(0, "rgba(" + (lit - 34) + "," + (lit - 44) + "," + (lit - 56) + "," + alpha * 0.85 + ")");
      gs.addColorStop(1, "rgba(" + dark + "," + (dark - 6) + "," + (dark - 14) + "," + alpha * 0.8 + ")");
      ctx.fillStyle = gs;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(px, py - ph);
      ctx.lineTo(px - pw * 0.5, py + pw * 0.06);
      ctx.lineTo(px - pw * 0.02, py + pw * 0.12);
      ctx.closePath();
      const gl = ctx.createLinearGradient(px, py - ph, px - pw * 0.4, py);
      gl.addColorStop(0, "rgba(" + lit + "," + (lit - 8) + "," + (lit - 22) + "," + alpha * 0.95 + ")");
      gl.addColorStop(1, "rgba(" + mid + "," + (mid - 10) + "," + (mid - 20) + "," + alpha * 0.9 + ")");
      ctx.fillStyle = gl;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(px, py - ph);
      ctx.lineTo(px - pw * 0.02, py + pw * 0.1);
      ctx.strokeStyle = "rgba(" + (dark - 10) + "," + (dark - 14) + "," + (dark - 20) + "," + alpha * 0.55 + ")";
      ctx.lineWidth = Math.max(0.6, w * 0.012);
      ctx.stroke();
      const fog = ctx.createLinearGradient(px, py + pw * 0.02, px, py + pw * 0.34);
      fog.addColorStop(0, "rgba(196,178,132,0)");
      fog.addColorStop(1, "rgba(210,192,148," + alpha * 0.5 + ")");
      ctx.fillStyle = fog;
      ctx.beginPath();
      ctx.ellipse(px, py + pw * 0.22, pw * 0.42, pw * 0.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  function drawMountainRanges(ctx, size, seed) {
    const rnd = mulberry32(seed + 321);
    for (const range of RANGES) {
      const sm = smoothPolyline(range.pts, 10);
      const steps = Math.max(10, Math.round(sm.length * range.density * 4));
      for (let i = 0; i < steps; i++) {
        const t = i / (steps - 1);
        const idx = Math.min(sm.length - 1, Math.round(t * (sm.length - 1)));
        const p = sm[idx];
        const jitter = rnd() - 0.5;
        const u = clamp(p[0] + jitter * range.width * 0.9, 0.01, 0.99);
        const v = clamp(p[1] + (rnd() - 0.5) * range.width * 0.9, 0.01, 0.99);
        const far = clamp(0.15 + rnd() * 0.75, 0, 1);
        const scale = (0.5 + rnd() * 0.95) * range.big * (0.65 + range.height * 0.5);
        const w = size * 0.02 * scale;
        const h = size * 0.022 * scale * (1.2 + rnd() * 0.55);
        mountainGlyph(ctx, u * size, v * size, w, h, 0.62 + rnd() * 0.33, far, rnd);
      }
    }
  }
  function drawForestsFull(ctx, size, seed) {
    const rnd = mulberry32(seed + 8181);
    for (const f of FORESTS) {
      const count = Math.round(f.rx * f.ry * 9200 * f.density);
      for (let i = 0; i < count; i++) {
        const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd());
        const u = clamp(f.x + Math.cos(a) * f.rx * rr, 0.01, 0.99);
        const v = clamp(f.y + Math.sin(a) * f.ry * rr, 0.01, 0.99);
        const s = size * (18e-4 + rnd() * 22e-4);
        drawTree(ctx, u * size, v * size, s, rnd, f.conifer);
      }
    }
  }
  function drawFarmlands(ctx, size, seed) {
    const rnd = mulberry32(seed + 6547);
    const centers = [
      { x: 0.5, y: 0.43, r: 0.075, n: 22 },
      { x: 0.6, y: 0.4, r: 0.06, n: 16 },
      { x: 0.66, y: 0.505, r: 0.075, n: 20 },
      { x: 0.4, y: 0.64, r: 0.07, n: 18 },
      { x: 0.5, y: 0.7, r: 0.06, n: 16 },
      { x: 0.34, y: 0.5, r: 0.05, n: 12 },
      { x: 0.24, y: 0.6, r: 0.045, n: 10 },
      { x: 0.72, y: 0.58, r: 0.045, n: 10 }
    ];
    for (const c of centers) {
      for (let i = 0; i < c.n; i++) {
        const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd());
        const u = c.x + Math.cos(a) * c.r * rr;
        const v = c.y + Math.sin(a) * c.r * rr;
        const w = size * (8e-3 + rnd() * 0.011);
        const h = w * (0.5 + rnd() * 0.5);
        const rot = rnd() * 0.5 - 0.25;
        ctx.save();
        ctx.translate(u * size, v * size);
        ctx.rotate(rot);
        const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
        g.addColorStop(0, "rgba(150,150,86,0.30)");
        g.addColorStop(1, "rgba(108,116,64,0.26)");
        ctx.fillStyle = g;
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeStyle = "rgba(84,76,44,0.22)";
        ctx.lineWidth = 0.7;
        ctx.strokeRect(-w / 2, -h / 2, w, h);
        ctx.restore();
      }
    }
  }
  function drawRiversFull(ctx, size, seed) {
    const rnd = mulberry32(seed + 2222);
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const rv of RIVERS) {
      const sm = smoothPolyline(rv.pts, 12).map(([x, y], i) => {
        const wob = Math.sin(i * 1.7 + rv.w * 900) * 16e-4 + (rnd() - 0.5) * 12e-4;
        return [x + wob, y + (rnd() - 0.5) * 18e-4];
      });
      const w = size * rv.w * 1.25;
      const p = new Path2D();
      sm.forEach(([x, y], i) => {
        if (i === 0) p.moveTo(x * size, y * size);
        else p.lineTo(x * size, y * size);
      });
      ctx.strokeStyle = "rgba(30,66,74,0.35)";
      ctx.lineWidth = w * 2.1;
      ctx.stroke(p);
      ctx.strokeStyle = "rgba(38,94,102,0.92)";
      ctx.lineWidth = w;
      ctx.stroke(p);
      ctx.strokeStyle = "rgba(164,214,210,0.45)";
      ctx.lineWidth = Math.max(0.8, w * 0.22);
      ctx.stroke(p);
    }
    for (const l of LAKES) {
      ctx.beginPath();
      ctx.ellipse(l.x * size, l.y * size, l.rx * size, l.ry * size, 0.4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(38,94,102,0.92)";
      ctx.fill();
      ctx.strokeStyle = "rgba(164,214,210,0.4)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }
  function drawCoastFull(ctx, size, anchors) {
    const sm = smoothPolyline(COAST, 8);
    const p = new Path2D();
    sm.forEach(([x, y], i) => {
      if (i === 0) p.moveTo(x * size, y * size);
      else p.lineTo(x * size, y * size);
    });
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(222,206,158,0.35)";
    ctx.lineWidth = size * 8e-3;
    ctx.stroke(p);
    ctx.strokeStyle = "rgba(232,242,230,0.42)";
    ctx.lineWidth = size * 28e-4;
    ctx.stroke(p);
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = size * 12e-4;
    ctx.stroke(p);
    ctx.restore();
  }
  function drawParchment(ctx, size, seed) {
    ctx.save();
    const warm = ctx.createLinearGradient(0, 0, size * 0.8, size);
    warm.addColorStop(0, "rgba(255,214,150,0.22)");
    warm.addColorStop(0.4, "rgba(255,232,186,0.05)");
    warm.addColorStop(0.75, "rgba(120,140,140,0.10)");
    warm.addColorStop(1, "rgba(30,54,62,0.20)");
    ctx.globalCompositeOperation = "soft-light";
    ctx.fillStyle = warm;
    ctx.fillRect(0, 0, size, size);
    ctx.restore();
    const grain = (() => {
      const c = createCanvas(256, 256);
      const gctx = ctx2d(c);
      const img = gctx.createImageData(256, 256);
      const d = img.data;
      const rnd = mulberry32(seed + 5);
      for (let i = 0; i < 256 * 256; i++) {
        const v = Math.floor(128 + (rnd() - 0.5) * 90);
        d[i * 4] = v;
        d[i * 4 + 1] = v;
        d[i * 4 + 2] = v;
        d[i * 4 + 3] = 255;
      }
      gctx.putImageData(img, 0, 0);
      return c;
    })();
    ctx.save();
    ctx.globalAlpha = 0.06;
    ctx.globalCompositeOperation = "overlay";
    const pat = ctx.createPattern(grain, "repeat");
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, size, size);
    }
    ctx.restore();
    ctx.save();
    const rad = ctx.createRadialGradient(size * 0.5, size * 0.48, size * 0.34, size * 0.5, size * 0.5, size * 0.8);
    rad.addColorStop(0, "rgba(0,0,0,0)");
    rad.addColorStop(1, "rgba(30,20,10,0.38)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, size, size);
    ctx.restore();
  }
  function buildProceduralWorld(seed = 1337, size = 1536, landAnchors) {
    const t0 = Date.now();
    const low = 384;
    const maskCanvas = createCanvas(low, low);
    const mctx = ctx2d(maskCanvas);
    mctx.fillStyle = "#000";
    mctx.fillRect(0, 0, low, low);
    drawSeaShape(mctx, low, 1.2, landAnchors);
    const sea = readMask(maskCanvas, low);
    const fields = buildHeightFields(low, seed);
    const lowCanvas = paintLow(low, sea, fields.height, fields.moist, fields.shade, fields.mtn, fields.nColor);
    const base = createCanvas(size, size);
    const ctx = ctx2d(base);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(lowCanvas, 0, 0, size, size);
    drawFarmlands(ctx, size, seed);
    drawForestsFull(ctx, size, seed);
    drawRiversFull(ctx, size, seed);
    drawMountainRanges(ctx, size, seed);
    drawCoastFull(ctx, size, landAnchors);
    drawParchment(ctx, size, seed);
    const water = buildWaterMask(size, landAnchors);
    console.log("[render] procedural world generated in " + (Date.now() - t0) + "ms");
    return { base, water, size };
  }
  function buildWaterMask(size, landAnchors) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, size, size);
    drawSeaShape(ctx, size, 0, landAnchors);
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#fff";
    for (const rv of RIVERS) {
      const sm = smoothPolyline(rv.pts, 12);
      const p = new Path2D();
      sm.forEach(([x, y], i) => {
        if (i === 0) p.moveTo(x * size, y * size);
        else p.lineTo(x * size, y * size);
      });
      ctx.lineWidth = Math.max(3, size * rv.w * 1.3);
      ctx.stroke(p);
    }
    ctx.restore();
    return c;
  }

  // app/src/render/sprites.ts
  function grainOverlay(ctx, w, h, alpha, seed) {
    const g = buildGrainTexture(128, seed);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.globalCompositeOperation = "source-atop";
    const pat = ctx.createPattern(g, "repeat");
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }
  function stoneWall(ctx, x, y, w, h, light, warm) {
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, warm ? "rgb(" + 222 * light + "," + 200 * light + "," + 152 * light + ")" : "rgb(" + 180 * light + "," + 178 * light + "," + 166 * light + ")");
    g.addColorStop(0.55, warm ? "rgb(" + 186 * light + "," + 160 * light + "," + 116 * light + ")" : "rgb(" + 142 * light + "," + 140 * light + "," + 130 * light + ")");
    g.addColorStop(1, warm ? "rgb(" + 118 * light + "," + 94 * light + "," + 64 * light + ")" : "rgb(" + 90 * light + "," + 90 * light + "," + 86 * light + ")");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.save();
    ctx.strokeStyle = "rgba(43,32,21," + 0.28 * light + ")";
    ctx.lineWidth = Math.max(0.7, w * 4e-3);
    const rows = Math.max(3, Math.round(h / 13));
    for (let r = 1; r < rows; r++) {
      const yy = y + h / rows * r;
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x + w, yy);
      ctx.stroke();
      const off = r % 2 * 9;
      for (let xx = x + off; xx < x + w; xx += 20) {
        ctx.beginPath();
        ctx.moveTo(xx, yy);
        ctx.lineTo(xx, yy + h / rows);
        ctx.stroke();
      }
    }
    ctx.restore();
    ctx.fillStyle = "rgba(255,239,200," + 0.42 * light + ")";
    ctx.fillRect(x, y, w, Math.max(1.2, h * 0.05));
    ctx.fillStyle = "rgba(20,14,8,0.35)";
    ctx.fillRect(x, y + h - Math.max(1, h * 0.05), w, Math.max(1, h * 0.05));
  }
  function crenels(ctx, x, y, w, size, count, light) {
    const step = w / count;
    for (let i = 0; i < count; i++) {
      const bx = x + step * i + step * 0.18;
      const bw = step * 0.64;
      const g = ctx.createLinearGradient(bx, y - size, bx + bw, y);
      g.addColorStop(0, "rgba(" + Math.round(226 * light) + "," + Math.round(206 * light) + "," + Math.round(164 * light) + ",1)");
      g.addColorStop(1, "rgba(" + Math.round(152 * light) + "," + Math.round(126 * light) + "," + Math.round(86 * light) + ",1)");
      ctx.fillStyle = g;
      ctx.fillRect(bx, y - size, bw, size);
      ctx.fillStyle = "rgba(255,244,214," + 0.3 * light + ")";
      ctx.fillRect(bx, y - size, bw, Math.max(1, size * 0.16));
    }
  }
  function pagodaRoof(ctx, cx, baseY, w, h, tone, light) {
    const half = w / 2;
    const tip = h * 0.62;
    const g = ctx.createLinearGradient(cx - half, baseY - h, cx + half, baseY);
    if (tone === "dark") {
      g.addColorStop(0, "rgb(" + Math.round(96 * light) + "," + Math.round(104 * light) + "," + Math.round(106 * light) + ")");
      g.addColorStop(0.5, "rgb(" + Math.round(64 * light) + "," + Math.round(72 * light) + "," + Math.round(76 * light) + ")");
      g.addColorStop(1, "rgb(" + Math.round(34 * light) + "," + Math.round(40 * light) + "," + Math.round(44 * light) + ")");
    } else {
      g.addColorStop(0, "rgb(" + Math.round(92 * light) + "," + Math.round(110 * light) + "," + Math.round(126 * light) + ")");
      g.addColorStop(0.5, "rgb(" + Math.round(58 * light) + "," + Math.round(74 * light) + "," + Math.round(90 * light) + ")");
      g.addColorStop(1, "rgb(" + Math.round(30 * light) + "," + Math.round(42 * light) + "," + Math.round(54 * light) + ")");
    }
    ctx.beginPath();
    ctx.moveTo(cx - half, baseY);
    ctx.quadraticCurveTo(cx - half * 0.62, baseY - h * 0.1, cx - half * 0.3, baseY - h);
    ctx.lineTo(cx + half * 0.3, baseY - h);
    ctx.quadraticCurveTo(cx + half * 0.62, baseY - h * 0.1, cx + half, baseY);
    ctx.quadraticCurveTo(cx, baseY - tip * 0.18, cx - half, baseY);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(226,212,170," + 0.5 * light + ")";
    ctx.lineWidth = Math.max(1, w * 0.012);
    ctx.beginPath();
    ctx.moveTo(cx - half * 0.3, baseY - h);
    ctx.lineTo(cx + half * 0.3, baseY - h);
    ctx.stroke();
    ctx.strokeStyle = "rgba(24,22,20," + 0.75 * light + ")";
    ctx.lineWidth = Math.max(1.2, w * 0.02);
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + dir * half * 0.3, baseY - h);
      ctx.quadraticCurveTo(cx + dir * half * 0.72, baseY - h * 0.16, cx + dir * half * 1.06, baseY - h * 0.3);
      ctx.stroke();
    }
    ctx.save();
    ctx.strokeStyle = "rgba(0,0,0,0.14)";
    ctx.lineWidth = Math.max(0.6, w * 5e-3);
    for (let i = -4; i <= 4; i++) {
      const t = i / 4;
      ctx.beginPath();
      ctx.moveTo(cx + t * half * 0.32, baseY - h + 1);
      ctx.quadraticCurveTo(cx + t * half * 0.7, baseY - h * 0.45, cx + t * half * 1, baseY - 1);
      ctx.stroke();
    }
    ctx.restore();
  }
  function woodBody(ctx, x, y, w, h, light, windows) {
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, "rgb(" + Math.round(113 * light) + "," + Math.round(80 * light) + "," + Math.round(50 * light) + ")");
    g.addColorStop(0.45, "rgb(" + Math.round(150 * light) + "," + Math.round(108 * light) + "," + Math.round(68 * light) + ")");
    g.addColorStop(1, "rgb(" + Math.round(88 * light) + "," + Math.round(60 * light) + "," + Math.round(38 * light) + ")");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(58,36,20," + 0.65 * light + ")";
    for (let i = 0; i <= 3; i++) {
      ctx.fillRect(x + w / 3 * i - Math.max(1, w * 0.015), y, Math.max(2, w * 0.03), h);
    }
    ctx.fillStyle = "rgba(48,30,16," + 0.5 * light + ")";
    ctx.fillRect(x, y + h * 0.06, w, Math.max(1.5, h * 0.09));
    if (windows) {
      const cols = 3, rows = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const wx = x + w * (0.12 + c * 0.31), wy = y + h * 0.34, ww = w * 0.2, wh = h * 0.4;
          ctx.fillStyle = "rgba(28,22,14," + 0.8 * light + ")";
          ctx.fillRect(wx, wy, ww, wh);
          ctx.strokeStyle = "rgba(214,180,118," + 0.5 * light + ")";
          ctx.lineWidth = Math.max(0.8, w * 6e-3);
          ctx.strokeRect(wx + ww * 0.12, wy + wh * 0.1, ww * 0.76, wh * 0.8);
        }
      }
    }
    ctx.fillStyle = "rgba(32,20,12,0.85)";
    ctx.fillRect(x + w * 0.4, y + h * 0.28, w * 0.2, h * 0.72);
    ctx.fillStyle = "rgba(216,178,104," + 0.35 * light + ")";
    ctx.fillRect(x + w * 0.4, y + h * 0.28, w * 0.2, Math.max(1, h * 0.035));
  }
  function littleTree(ctx, x, y, s, light) {
    ctx.beginPath();
    ctx.ellipse(x, y - s * 0.7, s * 0.7, s * 0.95, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(50,72,44," + 0.9 * light + ")";
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x - s * 0.18, y - s * 1.05, s * 0.46, s * 0.62, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(88,112,62," + 0.8 * light + ")";
    ctx.fill();
    ctx.fillStyle = "rgba(54,36,20,0.9)";
    ctx.fillRect(x - s * 0.09, y - s * 0.35, s * 0.18, s * 0.35);
  }
  function pagodaTier(ctx, cx, baseY, bodyW, bodyH, roofH, light, tone) {
    woodBody(ctx, cx - bodyW / 2, baseY - bodyH, bodyW, bodyH, light, true);
    pagodaRoof(ctx, cx, baseY - bodyH + 2, bodyW * 1.55, roofH, tone, light);
    return baseY - bodyH - roofH * 0.94;
  }
  function buildCitySprite(variant, seed = 11) {
    const S = 512;
    const c = createCanvas(S, S);
    const ctx = ctx2d(c);
    const rnd = mulberry32(seed * 131 + (variant === "a" ? 1 : variant === "b" ? 2 : 3) * 17);
    const light = variant === "a" ? 1 : variant === "b" ? 0.93 : 0.86;
    const groundY = 486;
    const grandeur = variant === "a" ? 1 : variant === "b" ? 0.86 : 0.66;
    const warm = true;
    ctx.save();
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 5; i++) {
      const hx = 150 + i * 62 + rnd() * 18;
      const hh = 34 + rnd() * 26;
      const hw = 54 + rnd() * 26;
      ctx.fillStyle = "rgba(120,104,80,0.9)";
      ctx.fillRect(hx, groundY - 104 - hh, hw, hh);
      pagodaRoof(ctx, hx + hw / 2, groundY - 104 - hh + 4, hw * 1.3, 22, "dark", 0.8);
    }
    ctx.restore();
    const keepW = 150 * grandeur + 70;
    const cx = S / 2;
    let y = groundY - 34;
    stoneWall(ctx, cx - keepW * 0.82, y, keepW * 1.64, 40, light, warm);
    crenels(ctx, cx - keepW * 0.82, y, keepW * 0.32, 10, 4, light);
    crenels(ctx, cx + keepW * 0.5, y, keepW * 0.32, 10, 4, light);
    const tiers = variant === "a" ? 3 : variant === "b" ? 2 : 1;
    let baseY = y + 2;
    let bw = keepW * 0.98;
    for (let t = 0; t < tiers; t++) {
      const bh = (variant === "a" ? 54 : 46) * (1 - t * 0.08);
      const rh = (variant === "a" ? 40 : 34) * (1 - t * 0.06);
      baseY = pagodaTier(ctx, cx, baseY, bw, bh, rh, light, t % 2 === 0 ? "blue" : "dark");
      bw *= 0.76;
    }
    const apex = baseY;
    ctx.strokeStyle = "rgba(240,214,150," + 0.95 * light + ")";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, apex + 6);
    ctx.lineTo(cx, apex - 26);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(cx, apex - 2 - i * 8, 5 - i, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(246,214,142,0.95)";
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(cx, apex - 30, 6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,226,150,1)";
    ctx.fill();
    const towerY = groundY - 92;
    for (const dir of [-1, 1]) {
      const tx = cx + dir * keepW * 1.02;
      const tw = 72 * grandeur + 34;
      woodBody(ctx, tx - tw / 2, towerY, tw, 92, light * 0.95, false);
      pagodaRoof(ctx, tx, towerY + 2, tw * 1.65, 30, "dark", light);
      pagodaRoof(ctx, tx, towerY - 30, tw * 1.15, 24, "blue", light * 1.02);
      crenels(ctx, tx - tw / 2, towerY + 6, tw, 9, 3, light);
    }
    const wallW = 420;
    const wallH = 78;
    const wallY = groundY - wallH;
    stoneWall(ctx, cx - wallW / 2, wallY, wallW, wallH, light, warm);
    crenels(ctx, cx - wallW / 2, wallY, wallW, 12, 13, light);
    const gateW = 74, gateH = 58;
    ctx.beginPath();
    ctx.moveTo(cx - gateW / 2, groundY);
    ctx.lineTo(cx - gateW / 2, groundY - gateH * 0.55);
    ctx.quadraticCurveTo(cx, groundY - gateH * 1.25, cx + gateW / 2, groundY - gateH * 0.55);
    ctx.lineTo(cx + gateW / 2, groundY);
    ctx.closePath();
    const gateG = ctx.createLinearGradient(cx, groundY - gateH, cx, groundY);
    gateG.addColorStop(0, "rgb(58,38,22)");
    gateG.addColorStop(1, "rgb(24,16,10)");
    ctx.fillStyle = gateG;
    ctx.fill();
    ctx.strokeStyle = "rgba(226,188,120,0.55)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    woodBody(ctx, cx - 58, wallY - 44, 116, 44, light, false);
    pagodaRoof(ctx, cx, wallY - 42, 172, 34, "blue", light);
    ctx.fillStyle = "rgba(226,188,120,0.5)";
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      ctx.beginPath();
      ctx.arc(cx - 18 + j * 36, groundY - 30 + i * 15, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    const treeN = variant === "a" ? 5 : 3;
    for (let i = 0; i < treeN; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const tx = cx + side * (wallW / 2 + 18 + rnd() * 26);
      const ty = groundY - 6 + rnd() * 6;
      littleTree(ctx, tx, ty, 16 + rnd() * 12, light);
    }
    ctx.save();
    ctx.globalCompositeOperation = "source-atop";
    const lg = ctx.createLinearGradient(0, 0, S, 0);
    lg.addColorStop(0, "rgba(255,214,150,0.30)");
    lg.addColorStop(0.45, "rgba(255,236,200,0.04)");
    lg.addColorStop(1, "rgba(20,30,44,0.26)");
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, S, S);
    ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = "source-atop";
    const sh = ctx.createLinearGradient(0, groundY - 14, 0, groundY + 8);
    sh.addColorStop(0, "rgba(20,14,8,0)");
    sh.addColorStop(1, "rgba(20,14,8,0.5)");
    ctx.fillStyle = sh;
    ctx.fillRect(0, groundY - 14, S, 24);
    ctx.restore();
    grainOverlay(ctx, S, S, 0.16, seed + 7);
    return c;
  }
  function buildArmyToken(seed = 21) {
    const S = 160;
    const c = createCanvas(S, S);
    const ctx = ctx2d(c);
    const rnd = mulberry32(seed);
    const groundY = 138;
    const soldiers = 5;
    for (let i = 0; i < soldiers; i++) {
      const x = 32 + i * 24 + (rnd() - 0.5) * 4;
      const bob = rnd() * 4;
      const y = groundY - 12 - bob;
      ctx.strokeStyle = "rgba(44,34,24,0.9)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x + 6, y - 52);
      ctx.lineTo(x + 2, y + 4);
      ctx.stroke();
      ctx.fillStyle = "rgba(206,186,146,0.95)";
      ctx.beginPath();
      ctx.moveTo(x + 6, y - 52);
      ctx.lineTo(x + 3.4, y - 44);
      ctx.lineTo(x + 8.6, y - 44);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y - 22, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(54,48,40,0.95)";
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - 5, y - 17);
      ctx.lineTo(x + 5, y - 17);
      ctx.lineTo(x + 6, y + 2);
      ctx.lineTo(x - 6, y + 2);
      ctx.closePath();
      ctx.fillStyle = "rgba(74,62,48,0.92)";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + (i % 2 === 0 ? -7 : 7), y - 8, 5, 7, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(120,98,66,0.95)";
      ctx.fill();
      ctx.strokeStyle = "rgba(214,178,110,0.5)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    const gx = 122, gy = groundY - 2;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.fillStyle = "rgba(46,38,30,0.95)";
    ctx.beginPath();
    ctx.ellipse(0, -22, 17, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(40,32,24,0.95)";
    ctx.lineWidth = 3;
    for (const dx of [-11, -4, 7, 13]) {
      ctx.beginPath();
      ctx.moveTo(dx, -16);
      ctx.lineTo(dx - 2, 0);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-14, -26);
    ctx.quadraticCurveTo(-24, -34, -22, -44);
    ctx.lineTo(-15, -42);
    ctx.quadraticCurveTo(-12, -34, -6, -28);
    ctx.closePath();
    ctx.fillStyle = "rgba(46,38,30,0.95)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(1, -40, 6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(58,48,38,1)";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-5, -36);
    ctx.lineTo(8, -36);
    ctx.lineTo(10, -22);
    ctx.lineTo(-6, -22);
    ctx.closePath();
    ctx.fillStyle = "rgba(86,66,44,1)";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(2, -36);
    ctx.quadraticCurveTo(16, -26, 12, -12);
    ctx.lineTo(4, -20);
    ctx.closePath();
    ctx.fillStyle = "rgba(120,30,26,0.9)";
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = "source-atop";
    const lg = ctx.createLinearGradient(0, 0, S, 0);
    lg.addColorStop(0, "rgba(255,214,150,0.28)");
    lg.addColorStop(1, "rgba(20,30,44,0.18)");
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, S, S);
    ctx.restore();
    grainOverlay(ctx, S, S, 0.12, seed + 3);
    return c;
  }
  function skyGradient(ctx, w, h, top, mid, low, horizon) {
    const g = ctx.createLinearGradient(0, 0, 0, horizon);
    g.addColorStop(0, top);
    g.addColorStop(0.55, mid);
    g.addColorStop(1, low);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, horizon + 2);
  }
  function softCloud(ctx, x, y, rx, ry, color) {
    ctx.save();
    ctx.filter = "blur(" + Math.round(ry * 0.55) + "px)";
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + rx * 0.55, y + ry * 0.25, rx * 0.6, ry * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x - rx * 0.6, y + ry * 0.2, rx * 0.5, ry * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function ridgeLine(ctx, w, horizon, amp, base, seed, color, blur) {
    const n = new Noise2D(seed);
    ctx.save();
    if (blur > 0) ctx.filter = "blur(" + blur + "px)";
    ctx.beginPath();
    ctx.moveTo(-10, horizon + 10);
    for (let x = -10; x <= w + 10; x += 8) {
      const t = x / w;
      const y = horizon - base - (n.fbm(t * 3.4, 0.4, 4) - 0.35) * amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w + 10, horizon + 10);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }
  function groundGradient(ctx, w, h, horizon, top, bottom) {
    const g = ctx.createLinearGradient(0, horizon, 0, h);
    g.addColorStop(0, top);
    g.addColorStop(1, bottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, horizon, w, h - horizon);
  }
  function grassTufts(ctx, w, h, horizon, n, seed, color) {
    const rnd = mulberry32(seed);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const t = rnd();
      const y = horizon + (h - horizon) * Math.pow(t, 0.55) * 1.05;
      const x = rnd() * w;
      const depth = (y - horizon) / (h - horizon);
      const s = 3 + depth * 26;
      const lean = (rnd() - 0.5) * s * 0.7;
      ctx.lineWidth = 0.7 + depth * 2.2;
      ctx.globalAlpha = 0.22 + depth * 0.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + lean * 0.3, y - s * 0.6, x + lean, y - s);
      ctx.stroke();
      if (rnd() > 0.55) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x - lean * 0.4, y - s * 0.5, x - lean * 1.4, y - s * 0.8);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  function buildBattleBackground(terrain) {
    const W2 = 1600, H = 900;
    const c = createCanvas(W2, H);
    const ctx = ctx2d(c);
    const horizon = 470;
    const dusk = terrain === "river";
    const dawn = terrain === "city" || terrain === "mountain";
    if (dusk) {
      skyGradient(ctx, W2, H, "#2a3d4c", "#7c6a5e", "#e0a86a", horizon);
    } else if (dawn) {
      skyGradient(ctx, W2, H, "#3f4b56", "#9a8570", "#e8b478", horizon);
    } else {
      skyGradient(ctx, W2, H, "#4a5a60", "#9fa387", "#ead090", horizon);
    }
    const sunX = dusk ? W2 * 0.72 : W2 * 0.3;
    const sunY = horizon - 120;
    const sunG = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 330);
    sunG.addColorStop(0, dusk ? "rgba(255,224,170,0.95)" : "rgba(255,242,206,1)");
    sunG.addColorStop(0.16, dusk ? "rgba(255,190,120,0.65)" : "rgba(255,228,168,0.7)");
    sunG.addColorStop(1, "rgba(255,200,130,0)");
    ctx.fillStyle = sunG;
    ctx.fillRect(0, 0, W2, H);
    const rnd = mulberry32(4747);
    for (let i = 0; i < 9; i++) {
      const y = 40 + rnd() * 260;
      const x = -100 + rnd() * (W2 + 200);
      softCloud(ctx, x, y, 160 + rnd() * 220, 22 + rnd() * 30, "rgba(255,236,206," + (0.1 + rnd() * 0.13) + ")");
    }
    for (let i = 0; i < 5; i++) {
      softCloud(ctx, rnd() * W2, 120 + rnd() * 200, 220 + rnd() * 260, 28 + rnd() * 34, "rgba(96,86,84,0.14)");
    }
    ridgeLine(ctx, W2, horizon, 200, 150, 91, "rgba(120,122,116,0.55)", 3);
    ridgeLine(ctx, W2, horizon, 160, 100, 92, "rgba(92,94,88,0.7)", 1.6);
    ridgeLine(ctx, W2, horizon, 120, 55, 93, "rgba(70,72,64,0.85)", 0.6);
    if (terrain === "city") {
      ctx.save();
      const wx = W2 * 0.62, wy = horizon - 110, ww = W2 * 0.46, wh = 120;
      ctx.fillStyle = "rgba(74,64,54,0.92)";
      ctx.fillRect(wx, wy, ww, wh);
      ctx.fillStyle = "rgba(96,84,70,0.95)";
      for (let x = wx; x < wx + ww; x += 46) ctx.fillRect(x, wy - 20, 28, 22);
      for (let i = 0; i < 5; i++) {
        const tx = wx + 60 + i * (ww / 5);
        ctx.fillStyle = "rgba(60,52,44,1)";
        ctx.fillRect(tx - 26, wy - 74, 52, 74);
        ctx.beginPath();
        ctx.moveTo(tx - 44, wy - 74);
        ctx.quadraticCurveTo(tx, wy - 126, tx + 44, wy - 74);
        ctx.closePath();
        ctx.fillStyle = "rgba(38,42,48,1)";
        ctx.fill();
      }
      ctx.restore();
    }
    if (terrain === "forest") {
      const r2 = mulberry32(818);
      ctx.save();
      for (let i = 0; i < 130; i++) {
        const x = r2() * W2;
        const y = horizon - 30 - r2() * 130;
        const s = 22 + r2() * 46;
        ctx.beginPath();
        ctx.moveTo(x, y - s * 2);
        ctx.lineTo(x + s * 0.6, y);
        ctx.lineTo(x - s * 0.6, y);
        ctx.closePath();
        ctx.fillStyle = "rgba(46,58,44," + (0.4 + r2() * 0.35) + ")";
        ctx.fill();
      }
      ctx.restore();
    }
    const groundTop = terrain === "river" ? "#5b6a5a" : terrain === "mountain" ? "#6d6550" : "#7d8253";
    const groundBot = terrain === "river" ? "#2c3a34" : terrain === "mountain" ? "#3d3628" : "#3a3f26";
    groundGradient(ctx, W2, H, horizon, groundTop, groundBot);
    ctx.save();
    for (let i = 0; i < 26; i++) {
      const t = i / 26;
      const y = horizon + Math.pow(t, 1.6) * (H - horizon);
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,232,180,0.035)" : "rgba(20,24,14,0.05)";
      ctx.fillRect(0, y, W2, 16 + t * 40);
    }
    ctx.restore();
    if (terrain === "river") {
      ctx.save();
      const rg = ctx.createLinearGradient(0, horizon + 60, 0, H);
      rg.addColorStop(0, "rgba(226,190,140,0.55)");
      rg.addColorStop(0.4, "rgba(86,122,130,0.8)");
      rg.addColorStop(1, "rgba(30,52,60,0.95)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(W2 * 0.08, horizon + 40);
      ctx.bezierCurveTo(W2 * 0.32, horizon + 160, W2 * 0.44, H * 0.82, W2 * 1.1, H);
      ctx.lineTo(W2 * 1.1, H);
      ctx.lineTo(W2 * 0.02, H);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    grassTufts(ctx, W2, H, horizon, terrain === "mountain" ? 420 : 700, 5150, "rgba(212,206,150,0.85)");
    grassTufts(ctx, W2, H, horizon, 420, 6161, "rgba(54,62,36,0.9)");
    const r3 = mulberry32(333);
    for (let i = 0; i < 26; i++) {
      const x = r3() * W2;
      const t = 0.15 + r3() * 0.85;
      const y = horizon + t * (H - horizon);
      const s = 2 + t * 16;
      ctx.beginPath();
      ctx.ellipse(x, y, s * 1.5, s, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(58,52,40," + (0.4 + t * 0.4) + ")";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x - s * 0.3, y - s * 0.35, s * 1.1, s * 0.6, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(150,142,114," + (0.18 + t * 0.2) + ")";
      ctx.fill();
    }
    const haze = ctx.createLinearGradient(0, horizon - 260, 0, horizon + 80);
    haze.addColorStop(0, "rgba(240,220,180,0)");
    haze.addColorStop(0.7, "rgba(240,214,168,0.22)");
    haze.addColorStop(1, "rgba(240,214,168,0)");
    ctx.fillStyle = haze;
    ctx.fillRect(0, horizon - 260, W2, 340);
    const vg = ctx.createRadialGradient(W2 * 0.5, H * 0.45, H * 0.3, W2 * 0.5, H * 0.52, H * 0.9);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(10,8,6,0.62)");
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W2, H);
    grainOverlay(ctx, W2, H, 0.12, 1234);
    return c;
  }
  function buildDuelBackground() {
    const W2 = 1600, H = 900;
    const c = createCanvas(W2, H);
    const ctx = ctx2d(c);
    const horizon = 520;
    skyGradient(ctx, W2, H, "#38424e", "#8f7466", "#f0b06c", horizon);
    const sx = W2 * 0.5, sy = horizon - 70;
    const sunG = ctx.createRadialGradient(sx, sy, 0, sx, sy, 420);
    sunG.addColorStop(0, "rgba(255,240,205,1)");
    sunG.addColorStop(0.18, "rgba(255,205,140,0.8)");
    sunG.addColorStop(1, "rgba(255,170,110,0)");
    ctx.fillStyle = sunG;
    ctx.fillRect(0, 0, W2, H);
    const rnd = mulberry32(999);
    for (let i = 0; i < 8; i++) {
      softCloud(ctx, rnd() * W2, 60 + rnd() * 300, 180 + rnd() * 240, 20 + rnd() * 26, "rgba(255,224,190," + (0.1 + rnd() * 0.12) + ")");
    }
    ridgeLine(ctx, W2, horizon, 190, 120, 31, "rgba(112,100,96,0.55)", 3);
    ridgeLine(ctx, W2, horizon, 150, 66, 32, "rgba(80,70,64,0.72)", 1.4);
    ridgeLine(ctx, W2, horizon, 100, 30, 33, "rgba(58,50,44,0.85)", 0.4);
    groundGradient(ctx, W2, H, horizon, "#7a6a4a", "#2e2618");
    const hg = ctx.createLinearGradient(0, horizon - 18, 0, horizon + 130);
    hg.addColorStop(0, "rgba(255,214,150,0.55)");
    hg.addColorStop(1, "rgba(255,214,150,0)");
    ctx.fillStyle = hg;
    ctx.fillRect(0, horizon - 18, W2, 150);
    grassTufts(ctx, W2, H, horizon, 900, 771, "rgba(222,196,138,0.9)");
    grassTufts(ctx, W2, H, horizon, 500, 772, "rgba(58,52,30,0.9)");
    for (let i = 0; i < 14; i++) {
      const x = 60 + rnd() * (W2 - 120);
      const y = horizon - 10 + rnd() * 40;
      const s = 16 + rnd() * 16;
      ctx.strokeStyle = "rgba(38,30,22,0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - s * 2.4);
      ctx.stroke();
      ctx.fillStyle = rnd() > 0.5 ? "rgba(126,34,30,0.75)" : "rgba(44,52,72,0.75)";
      ctx.beginPath();
      ctx.moveTo(x, y - s * 2.4);
      ctx.lineTo(x + s * 1.3, y - s * 2.1);
      ctx.lineTo(x, y - s * 1.6);
      ctx.closePath();
      ctx.fill();
    }
    const vg = ctx.createRadialGradient(W2 * 0.5, H * 0.46, H * 0.28, W2 * 0.5, H * 0.5, H * 0.92);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(12,8,6,0.68)");
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W2, H);
    grainOverlay(ctx, W2, H, 0.14, 4242);
    return c;
  }

  // app/src/render/gfx.ts
  var warned = /* @__PURE__ */ new Set();
  function warnMissing(key) {
    if (warned.has(key)) return;
    warned.add(key);
    console.warn("[render] \u7F3A\u5C11 HD-2D \u8CC7\u7522\uFF1A" + key + "\uFF0C\u5DF2\u4F7F\u7528\u7A0B\u5E8F\u5316\u515C\u5E95\u756B\u9762");
  }
  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }
  function makeGlowSprite(size = 128, inner = "rgba(255,236,186,0.95)", outer = "rgba(255,170,80,0)") {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, inner);
    g.addColorStop(0.35, inner.replace(/[\d.]+\)$/, "0.45)"));
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return c;
  }
  function makeShadowSprite(size = 128) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(8,6,4,0.62)");
    g.addColorStop(0.55, "rgba(8,6,4,0.34)");
    g.addColorStop(1, "rgba(8,6,4,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return c;
  }
  function drawNamePlaque(ctx, cx, cy, text, opts) {
    const scale = opts.scale ?? 1;
    const fontPx = Math.round(13 * scale);
    const padX = Math.round(9 * scale);
    const padY = Math.round(4 * scale);
    const subPx = Math.round(9 * scale);
    ctx.save();
    ctx.font = "600 " + fontPx + 'px "Songti TC","Songti SC","Noto Serif TC","STSong",serif';
    const tw = ctx.measureText(text).width;
    let subW = 0;
    if (opts.sub) {
      ctx.font = "500 " + subPx + 'px "PingFang TC","PingFang SC",sans-serif';
      subW = ctx.measureText(opts.sub).width;
    }
    const w = Math.max(Math.round(40 * scale), tw + subW + padX * 2 + (opts.sub ? 6 * scale : 0));
    const h = Math.round(21 * scale);
    const x = Math.round(cx - w / 2), y = Math.round(cy - h / 2);
    const rr = 3 * scale;
    const bg = ctx.createLinearGradient(x, y, x, y + h);
    bg.addColorStop(0, opts.dim ? "rgba(44,42,38,0.92)" : "rgba(58,40,22,0.94)");
    bg.addColorStop(0.5, opts.dim ? "rgba(32,31,28,0.93)" : "rgba(42,28,15,0.95)");
    bg.addColorStop(1, opts.dim ? "rgba(22,22,20,0.94)" : "rgba(28,18,10,0.96)");
    roundRectPath(ctx, x, y, w, h, rr);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = opts.dim ? "rgba(150,146,132,0.55)" : opts.color ?? "rgba(216,179,106,0.85)";
    ctx.lineWidth = Math.max(1, 1.1 * scale);
    roundRectPath(ctx, x + 0.5, y + 0.5, w - 1, h - 1, rr);
    ctx.stroke();
    ctx.strokeStyle = opts.dim ? "rgba(120,116,104,0.22)" : "rgba(240,215,154,0.25)";
    ctx.lineWidth = 1;
    roundRectPath(ctx, x + 2.5 * scale, y + 2.5 * scale, w - 5 * scale, h - 5 * scale, rr * 0.6);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "600 " + fontPx + 'px "Songti TC","Songti SC","Noto Serif TC","STSong",serif';
    ctx.shadowColor = "rgba(0,0,0,0.85)";
    ctx.shadowBlur = 3 * scale;
    ctx.shadowOffsetY = 1;
    ctx.fillStyle = opts.dim ? "rgba(178,172,158,0.95)" : "#f4e3bc";
    const textX = opts.sub ? cx - subW / 2 - 3 * scale : cx;
    ctx.fillText(text, textX, cy + 1);
    if (opts.sub) {
      ctx.shadowBlur = 0;
      ctx.font = "500 " + subPx + 'px "PingFang TC","PingFang SC",sans-serif';
      ctx.fillStyle = opts.dim ? "rgba(150,146,132,0.8)" : opts.color ?? "rgba(226,196,138,0.85)";
      ctx.fillText(opts.sub, textX + tw / 2 + subW / 2 + 6 * scale, cy + 1);
    }
    ctx.restore();
    return { w, h };
  }
  function drawFlag(ctx, x, y, size, color, accent, t, phase) {
    const sway = Math.sin(t * 3.4 + phase) * 0.22;
    const poleH = size * 1.9;
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = "rgba(40,28,16,0.9)";
    ctx.lineWidth = Math.max(1.1, size * 0.055);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -poleH);
    ctx.stroke();
    ctx.fillStyle = "rgba(226,196,138,0.9)";
    ctx.beginPath();
    ctx.arc(0, -poleH - size * 0.06, size * 0.09, 0, Math.PI * 2);
    ctx.fill();
    const w = size * 1.15, h = size * 0.72;
    const top = -poleH + size * 0.18;
    ctx.beginPath();
    ctx.moveTo(0, top);
    ctx.quadraticCurveTo(w * 0.55, top - h * 0.1 + sway * size, w, top + h * 0.12 + sway * size * 0.6);
    ctx.quadraticCurveTo(w * 0.62, top + h * 0.5 + sway * size * 0.9, w * 0.12, top + h * 0.96);
    ctx.lineTo(0, top + h);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, top, w, top + h);
    g.addColorStop(0, color);
    g.addColorStop(1, shade(color, -0.28));
    ctx.fillStyle = g;
    ctx.globalAlpha = 0.95;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(1, size * 0.05);
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.arc(w * 0.42, top + h * 0.46, size * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function shade(hex, amt) {
    let h = hex.replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = parseInt(h, 16);
    if (isNaN(n)) return hex;
    let r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    if (amt >= 0) {
      r = Math.round(r + (255 - r) * amt);
      g = Math.round(g + (255 - g) * amt);
      b = Math.round(b + (255 - b) * amt);
    } else {
      r = Math.round(r * (1 + amt));
      g = Math.round(g * (1 + amt));
      b = Math.round(b * (1 + amt));
    }
    return "#" + (1 << 24 | clamp(r, 0, 255) << 16 | clamp(g, 0, 255) << 8 | clamp(b, 0, 255)).toString(16).slice(1);
  }
  function rgba(hex, a) {
    let h = hex.replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = parseInt(h, 16);
    if (isNaN(n)) return "rgba(200,170,110," + a + ")";
    return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")";
  }
  function smoothPathPts(pts, samples = 14) {
    if (pts.length < 2) return pts.slice();
    if (pts.length === 2) {
      const out2 = [];
      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        out2.push({ x: pts[0].x + (pts[1].x - pts[0].x) * t, y: pts[0].y + (pts[1].y - pts[0].y) * t });
      }
      return out2;
    }
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      const n = i === pts.length - 2 ? samples + 1 : samples;
      for (let s = 0; s < n; s++) {
        const t = s / samples, t2 = t * t, t3 = t2 * t;
        out.push({
          x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
          y: 0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3)
        });
      }
    }
    return out;
  }
  function drawFlowingPath(ctx, screenPts, time, opts) {
    if (screenPts.length < 2) return;
    const color = opts.color ?? "#f0cf86";
    const width = opts.width ?? 2.4;
    const alpha = opts.alpha ?? 0.95;
    ctx.save();
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const path = new Path2D();
    path.moveTo(screenPts[0].x, screenPts[0].y);
    for (let i = 1; i < screenPts.length; i++) path.lineTo(screenPts[i].x, screenPts[i].y);
    ctx.globalAlpha = alpha * 0.32;
    ctx.strokeStyle = color;
    ctx.lineWidth = width * 3.4;
    ctx.filter = "blur(2px)";
    ctx.stroke(path);
    ctx.filter = "none";
    ctx.globalAlpha = alpha * 0.5;
    ctx.lineWidth = width * 1.5;
    ctx.strokeStyle = "rgba(90,60,24,0.75)";
    ctx.stroke(path);
    ctx.globalAlpha = alpha;
    ctx.setLineDash([opts.dash ?? 9, (opts.dash ?? 9) * 1.15]);
    ctx.lineDashOffset = -time * 34;
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 6;
    ctx.stroke(path);
    ctx.setLineDash([]);
    ctx.shadowBlur = 0;
    if (opts.flow !== false) {
      const total = pathLen(screenPts);
      const n = opts.dots ?? 5;
      for (let i = 0; i < n; i++) {
        const u = (time * 0.16 + i / n) % 1;
        const p = pointAtLen(screenPts, total * u);
        if (!p) continue;
        ctx.beginPath();
        ctx.globalAlpha = alpha * (0.55 + 0.45 * Math.sin(u * Math.PI));
        ctx.fillStyle = "#fff6dc";
        ctx.shadowColor = color;
        ctx.shadowBlur = 8;
        ctx.arc(p.x, p.y, width * 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  function pathLen(pts) {
    let n = 0;
    for (let i = 1; i < pts.length; i++) n += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    return n;
  }
  function pointAtLen(pts, len) {
    let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      if (acc + seg >= len) {
        const t = seg <= 0 ? 0 : (len - acc) / seg;
        return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t };
      }
      acc += seg;
    }
    return pts[pts.length - 1] ?? null;
  }
  function drawOutlinedText(ctx, text, x, y, font, fill, outline = "rgba(0,0,0,0.8)", outlineW = 2.5, align = "center", baseline = "middle") {
    ctx.save();
    ctx.font = font;
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    ctx.lineJoin = "round";
    if (outlineW > 0) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = outlineW;
      ctx.strokeText(text, x, y);
    }
    ctx.fillStyle = fill;
    ctx.fillText(text, x, y);
    ctx.restore();
  }
  function makeDustSprite(size = 32) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,246,220,0.95)");
    g.addColorStop(0.35, "rgba(244,222,170,0.45)");
    g.addColorStop(1, "rgba(244,222,170,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return c;
  }
  function makeLeafSprite(seed = 3) {
    const c = createCanvas(32, 32);
    const ctx = ctx2d(c);
    const rnd = mulberry32(seed);
    ctx.translate(16, 16);
    ctx.rotate(rnd() * Math.PI);
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 3.4, 0, 0, Math.PI * 2);
    const g = ctx.createLinearGradient(-8, 0, 8, 0);
    g.addColorStop(0, "rgba(196,142,60,0.95)");
    g.addColorStop(1, "rgba(132,74,32,0.9)");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(90,52,22,0.8)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(8, 0);
    ctx.stroke();
    return c;
  }

  // app/src/render/world.ts
  var W = 1e3;
  function normCoord(v) {
    if (v == null || !isFinite(v)) return 500;
    return Math.abs(v) <= 1.5001 ? v * 1e3 : v;
  }
  function toWorldUnits(v) {
    if (v == null || !isFinite(v)) return 500;
    return Math.abs(v) <= 1.5001 ? v * 1e3 : v;
  }
  var WorldRenderer = class {
    constructor(canvas2, store) {
      __publicField(this, "canvas");
      __publicField(this, "store");
      __publicField(this, "viewCtx");
      __publicField(this, "scene");
      __publicField(this, "sceneCtx");
      __publicField(this, "scratch");
      __publicField(this, "scratchCtx");
      __publicField(this, "cssW", 1);
      __publicField(this, "cssH", 1);
      __publicField(this, "dpr", 1);
      __publicField(this, "ro", null);
      __publicField(this, "raf", 0);
      __publicField(this, "lastT", 0);
      __publicField(this, "time", 0);
      __publicField(this, "fps", 60);
      __publicField(this, "fpsAcc", 0);
      __publicField(this, "fpsN", 0);
      __publicField(this, "perf", { step: 0, scene: 0, present: 0, total: 0 });
      __publicField(this, "running", true);
      __publicField(this, "externalRenderAt", -1e9);
      __publicField(this, "lastExternalAt", -1e9);
      __publicField(this, "interactive", true);
      __publicField(this, "destroyed", false);
      __publicField(this, "camera", new Camera());
      __publicField(this, "input", null);
      __publicField(this, "post", null);
      __publicField(this, "postSettings", { ...DEFAULT_POST });
      // 紋理
      __publicField(this, "mapTex", null);
      __publicField(this, "waterMask", null);
      __publicField(this, "cloudTex", null);
      __publicField(this, "fogTex", null);
      __publicField(this, "sparkleTex");
      __publicField(this, "grainTex");
      __publicField(this, "citySprites", { a: [], b: [], c: [] });
      __publicField(this, "cityGray", { a: [], b: [], c: [] });
      __publicField(this, "citySpriteIsAsset", { a: false, b: false, c: false });
      /** HD-2D 立繪錨點（asset 為等角菱形，錨點在中心；程序化 sprite 底部為地基） */
      __publicField(this, "cityAnchor", { a: 0.94, b: 0.94, c: 0.94 });
      __publicField(this, "armySprites", []);
      // 小精靈
      __publicField(this, "glowTex");
      __publicField(this, "shadowTex");
      __publicField(this, "dustTex");
      __publicField(this, "leafTex");
      // 靜態資料
      __publicField(this, "roads", []);
      __publicField(this, "villages", []);
      __publicField(this, "modelCities", []);
      __publicField(this, "modelArmies", []);
      __publicField(this, "armyAnim", /* @__PURE__ */ new Map());
      __publicField(this, "importanceCacheKey", "");
      __publicField(this, "hoverCity", null);
      __publicField(this, "pathMode", false);
      __publicField(this, "pathPts", []);
      __publicField(this, "pathCursor", null);
      __publicField(this, "wasStateFocused", false);
      // 粒子
      __publicField(this, "dust", []);
      __publicField(this, "leaves", []);
      __publicField(this, "driftSeed", mulberry32(2024));
      __publicField(this, "debugPath", { n: 0, first: null, last: null, alpha: 1, t: 0 });
      // 暫存矩形（避免每幀配置）
      __publicField(this, "labelRects", []);
      __publicField(this, "lowPower", false);
      __publicField(this, "onResize", () => this.resize());
      __publicField(this, "onKeyDown", (e) => {
        const tag = document.activeElement && document.activeElement.tagName || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (e.key === "Enter" && this.pathMode) {
          e.preventDefault();
          this.endPath();
        } else if (e.key === "Escape" && this.pathMode) {
          e.preventDefault();
          this.cancelPath();
        }
      });
      __publicField(this, "fbCanvas", null);
      __publicField(this, "fbCtx", null);
      this.canvas = canvas2;
      this.store = store;
      const vctx = canvas2.getContext("2d", { alpha: false });
      if (!vctx) throw new Error("Canvas2D unavailable");
      this.viewCtx = vctx;
      this.scene = createCanvas(2, 2);
      this.sceneCtx = ctx2d(this.scene);
      this.scratch = createCanvas(2, 2);
      this.scratchCtx = ctx2d(this.scratch);
      this.mapTex = this.asset("map_world");
      if (this.mapTex) {
        this.waterMask = buildWaterMaskFromImage(this.mapTex, store);
      } else {
        warnMissing("map_world");
        const anchors = store.data.cities.map((c) => ({
          x: Math.abs(c.x) <= 1.5 ? c.x : c.x / 1e3,
          y: Math.abs(c.y) <= 1.5 ? c.y : c.y / 1e3
        }));
        const world = buildProceduralWorld(1337, 1536, anchors);
        this.mapTex = world.base;
        this.waterMask = world.water;
      }
      const cloudImg = this.asset("map_clouds");
      this.cloudTex = cloudImg ? prepareCloudShadow(cloudImg) : this.fallbackTexture(buildCloudTexture(1024, 71), "map_clouds");
      this.fogTex = this.asset("map_fog") ?? this.fallbackTexture(buildFogTexture(512, 313), "map_fog");
      this.sparkleTex = buildSparkleTexture(256, 5);
      this.grainTex = buildGrainTexture(256, 99);
      const cityKeys = ["city_sprite_a", "city_sprite_b", "city_sprite_c"];
      const variants = ["a", "b", "c"];
      variants.forEach((v, i) => {
        const img = this.asset(cityKeys[i]);
        if (img) {
          this.citySprites[v] = [img];
          this.cityGray[v] = [desaturate(img)];
          this.citySpriteIsAsset[v] = true;
          this.cityAnchor[v] = 0.53;
        } else {
          this.citySpriteIsAsset[v] = false;
          this.cityAnchor[v] = 0.94;
          warnMissing(cityKeys[i]);
          const list = [];
          const gray = [];
          for (let k = 0; k < 2; k++) {
            const tex = buildCitySprite(v, 11 + i * 7 + k * 131);
            list.push(tex);
            gray.push(desaturate(tex));
          }
          this.citySprites[v] = list;
          this.cityGray[v] = gray;
        }
      });
      const armyKeys = ["army_sprite_a", "army_sprite_b"];
      armyKeys.forEach((k, i) => {
        this.armySprites.push(this.asset(k) ?? this.fallbackTexture(buildArmyToken(21 + i * 11), k));
      });
      this.glowTex = makeGlowSprite(128);
      this.shadowTex = makeShadowSprite(128);
      this.dustTex = makeDustSprite(32);
      this.leafTex = makeLeafSprite(3);
      this.buildStaticMapData();
      this.initParticles();
      this.resize();
      this.post = PostFX.create();
      if (this.post) this.post.resize(this.scene.width, this.scene.height);
      this.camera.setViewport(this.cssW, this.cssH);
      this.camera.focusInstant(W * 0.55, W * 0.48, 0.92);
      this.input = new PointerInput(canvas2, {
        onDrag: (dx, dy) => this.camera.panByScreen(dx, dy),
        onClick: (x, y) => this.onClick(x, y),
        onDoubleClick: (x, y) => this.onDoubleClick(x, y),
        onHover: (x, y) => this.onHover(x, y),
        onLeave: () => {
          this.hoverCity = null;
          this.pathCursor = null;
        },
        onWheel: (x, y, dy) => {
          const factor = Math.pow(1.0016, -dy * (dy > 0 ? 1 : 0.9));
          this.camera.zoomAt(x, y, clamp(factor, 0.7, 1.35));
        },
        onPinch: (cx, cy, factor) => this.camera.pinch(cx, cy, factor),
        isEnabled: () => this.interactive && !this.destroyed
      });
      window.addEventListener("keydown", this.onKeyDown);
      window.addEventListener("resize", this.onResize);
      if (typeof ResizeObserver !== "undefined") {
        this.ro = new ResizeObserver(() => this.resize());
        this.ro.observe(canvas2);
      }
      this.lastT = performance.now();
      const loop = (now) => {
        if (this.destroyed) return;
        this.raf = requestAnimationFrame(loop);
        if (now - this.lastExternalAt < 120) return;
        const dt = Math.min(0.05, Math.max(1e-3, (now - this.lastT) / 1e3));
        this.lastT = now;
        this.frame(dt);
      };
      this.raf = requestAnimationFrame(loop);
    }
    // ---------------------------------------------------------------- 資產輔助
    asset(key) {
      try {
        const im = this.store.assets?.get?.(key);
        if (im && im.complete !== false) return im;
        return im ?? null;
      } catch {
        return null;
      }
    }
    fallbackTexture(c, key) {
      warnMissing(String(key));
      return c;
    }
    buildStaticMapData() {
      const data = this.store.data;
      const cities = data.cities.map((c) => ({ id: c.id, x: normCoord(c.x), y: normCoord(c.y), nb: c.neighbors || [] }));
      const byId = new Map(cities.map((c) => [c.id, c]));
      const seen = /* @__PURE__ */ new Set();
      const rnd = mulberry32(777);
      for (const c of cities) {
        for (const nb of c.nb) {
          const key = c.id < nb ? c.id + "-" + nb : nb + "-" + c.id;
          if (seen.has(key)) continue;
          seen.add(key);
          const other = byId.get(nb);
          if (!other) continue;
          const seed = Math.floor(rnd() * 1e6);
          this.roads.push({ pts: curveBetween(c.x, c.y, other.x, other.y, seed), seed });
        }
      }
      const vs = data.map?.villages || [];
      for (const v of vs) {
        this.villages.push({ x: normCoord(v.x), y: normCoord(v.y), s: 0.7 + rnd() * 0.6, seed: Math.floor(rnd() * 1e6) });
      }
      const dataCities = data.cities;
      for (let i = 0; i < 16; i++) {
        const x = 60 + rnd() * 880, y = 60 + rnd() * 880;
        let ok = true;
        for (const c of dataCities) {
          if (Math.hypot(normCoord(c.x) - x, normCoord(c.y) - y) < 55) {
            ok = false;
            break;
          }
        }
        if (!ok) continue;
        this.villages.push({ x, y, s: 0.55 + rnd() * 0.5, seed: Math.floor(rnd() * 1e6) });
      }
    }
    initParticles() {
      const rnd = mulberry32(515);
      this.dust = [];
      const n = this.isLowPower() ? 34 : 64;
      for (let i = 0; i < n; i++) {
        this.dust.push({ x: rnd(), y: rnd(), vx: (rnd() - 0.5) * 9, vy: -2 - rnd() * 6, r: 0.6 + rnd() * 2.1, a: 0.15 + rnd() * 0.4, ph: rnd() * 6.28 });
      }
      this.leaves = [];
      const nl = this.isLowPower() ? 7 : 13;
      for (let i = 0; i < nl; i++) {
        this.leaves.push({ x: rnd(), y: rnd(), vx: 6 + rnd() * 12, vy: 4 + rnd() * 8, r: 3 + rnd() * 4.5, a: 0.5 + rnd() * 0.4, ph: rnd() * 6.28 });
      }
    }
    computeLowPower() {
      const coarse = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
      this.lowPower = coarse || this.cssW * this.cssH < 520 * 720;
    }
    isLowPower() {
      return this.lowPower;
    }
    // ---------------------------------------------------------------- 尺寸
    resize() {
      if (this.destroyed) return;
      const rect = this.canvas.getBoundingClientRect();
      const cw = Math.max(1, Math.round(rect.width || this.canvas.clientWidth || window.innerWidth));
      const ch = Math.max(1, Math.round(rect.height || this.canvas.clientHeight || window.innerHeight));
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      const maxPixels = 58e5;
      const px = cw * ch * dpr * dpr;
      if (px > maxPixels) dpr = Math.max(1, dpr * Math.sqrt(maxPixels / px));
      this.dpr = dpr;
      if (cw === this.cssW && ch === this.cssH && this.scene.width === Math.round(cw * dpr)) return;
      this.cssW = cw;
      this.cssH = ch;
      const pw = Math.max(2, Math.round(cw * dpr));
      const ph = Math.max(2, Math.round(ch * dpr));
      this.canvas.width = pw;
      this.canvas.height = ph;
      this.scene.width = pw;
      this.scene.height = ph;
      this.scratch.width = Math.max(2, Math.round(pw * 0.5));
      this.scratch.height = Math.max(2, Math.round(ph * 0.5));
      this.camera.setViewport(cw, ch);
      this.computeLowPower();
      this.post?.resize(pw, ph);
      this.sceneCtx.imageSmoothingEnabled = true;
      this.sceneCtx.imageSmoothingQuality = "high";
      this.viewCtx.imageSmoothingEnabled = true;
      this.viewCtx.imageSmoothingQuality = "high";
      this.initParticles();
    }
    // ---------------------------------------------------------------- 狀態同步
    setState() {
      const st = this.store.state;
      if (st && !this.wasStateFocused) {
        this.wasStateFocused = true;
        this.focusPlayerCity();
      }
    }
    focusPlayerCity() {
      const st = this.store.state;
      if (!st) return;
      let cityId = st.selectedCity;
      if (cityId == null) {
        for (const k in st.cities) {
          if (st.cities[k].faction === st.playerFaction) {
            cityId = st.cities[k].id;
            break;
          }
        }
      }
      if (cityId != null) {
        const c = this.getCityWorld(cityId);
        if (c) {
          this.camera.focus(c.x, c.y, Math.max(this.camera.tzoom, 1.22));
          return;
        }
      }
      this.camera.focus(W * 0.55, W * 0.48, 1.1);
    }
    getCityWorld(id) {
      const st = this.store.state;
      if (st?.cities?.[id]) return { x: normCoord(st.cities[id].x), y: normCoord(st.cities[id].y) };
      const c = this.store.data.cities.find((c2) => c2.id === id);
      return c ? { x: normCoord(c.x), y: normCoord(c.y) } : null;
    }
    rebuildModel() {
      const st = this.store.state;
      const data = this.store.data;
      const owners = {};
      if (!st) {
        const sc = data.scenarios.find((s) => s.id === 1) ?? data.scenarios[0];
        if (sc) for (const k in sc.owners) owners[k] = sc.owners[k];
      }
      const citySrc = [];
      if (st) {
        for (const k in st.cities) {
          const c = st.cities[k];
          citySrc.push({ id: c.id, name: c.name, x: normCoord(c.x), y: normCoord(c.y), faction: c.faction, pop: c.population || 0, troops: c.troops || 0 });
        }
      } else {
        for (const c of data.cities) {
          const sc = data.scenarios.find((s) => s.id === 1) ?? data.scenarios[0];
          const stat = sc?.cityStats?.[c.id] ?? sc?.cityStats?.[String(c.id)];
          citySrc.push({
            id: c.id,
            name: c.name,
            x: normCoord(c.x),
            y: normCoord(c.y),
            faction: owners[c.id] ?? owners[String(c.id)] ?? null,
            pop: stat?.population ?? 0,
            troops: stat?.troops ?? 0
          });
        }
      }
      citySrc.sort((a, b) => b.pop + b.troops * 0.4 - (a.pop + a.troops * 0.4));
      const n = citySrc.length;
      const sel = st?.selectedCity ?? null;
      const player = st?.playerFaction ?? null;
      const next = [];
      for (let i = 0; i < n; i++) {
        const c = citySrc[i];
        const rank = n <= 1 ? 0 : i / (n - 1);
        const importance = 1 - rank;
        const fc = this.factionColor(c.faction);
        const variant = importance > 0.62 ? "a" : importance > 0.3 ? "b" : "c";
        const assetCity = this.citySpriteIsAsset[variant];
        const spriteH = assetCity ? variant === "a" ? 82 : variant === "b" ? 70 : 58 : variant === "a" ? 62 : variant === "b" ? 52 : 44;
        next.push({
          id: c.id,
          name: c.name,
          x: c.x,
          y: c.y,
          faction: c.faction,
          color: fc.color,
          accent: fc.accent,
          importance,
          empty: !c.faction,
          isPlayer: !!player && c.faction === player,
          selected: sel === c.id,
          variant,
          spriteH,
          anchor: this.cityAnchor[variant],
          troops: c.troops,
          population: c.pop
        });
      }
      next.sort((a, b) => a.id - b.id);
      this.modelCities = next;
      const armies = [];
      if (st?.armies) {
        for (const a of st.armies) {
          if (a.state === "destroyed") continue;
          const fc = this.factionColor(a.faction);
          armies.push({
            id: a.id,
            faction: a.faction,
            color: fc.color,
            accent: fc.accent,
            x: normCoord(a.x),
            y: normCoord(a.y),
            troops: a.troops,
            state: a.state,
            path: (a.path || []).map((p) => ({ x: normCoord(p.x), y: normCoord(p.y) })),
            targetCity: a.targetCity ?? null
          });
        }
      }
      this.modelArmies = armies;
      const seen = /* @__PURE__ */ new Set();
      for (const a of armies) {
        seen.add(a.id);
        let anim = this.armyAnim.get(a.id);
        if (!anim) {
          anim = { x: a.x, y: a.y, ready: false };
          this.armyAnim.set(a.id, anim);
        }
        if (!anim.ready) {
          anim.x = a.x;
          anim.y = a.y;
          anim.ready = true;
        }
      }
      for (const key of [...this.armyAnim.keys()]) {
        if (!seen.has(key)) this.armyAnim.delete(key);
      }
    }
    factionColor(name) {
      if (!name) return { color: "#8b8578", accent: "#cbc2ae" };
      const st = this.store.state;
      const f = st?.factions?.[name];
      if (f) return { color: f.color || "#b08a50", accent: f.accent || "#e0c48a" };
      const d = this.store.data.factions.find((f2) => f2.name === name);
      if (d) return { color: d.color || "#b08a50", accent: d.accent || "#e0c48a" };
      return { color: "#a8875a", accent: "#e2c68e" };
    }
    // ---------------------------------------------------------------- 主循環
    render(dt) {
      this.lastExternalAt = performance.now();
      if (this.destroyed) return;
      this.frame(dt);
    }
    frame(dt) {
      const t0 = performance.now();
      this.time += dt;
      this.camera.update(dt);
      this.rebuildModel();
      this.updateAnimations(dt);
      const t1 = performance.now();
      this.drawScene();
      const t2 = performance.now();
      this.present();
      const t3 = performance.now();
      this.perf = { step: t1 - t0, scene: t2 - t1, present: t3 - t2, total: t3 - t0 };
      const spent = this.perf.total;
      this.fpsAcc += spent;
      this.fpsN++;
      if (this.fpsN >= 10) {
        const ms = this.fpsAcc / this.fpsN;
        this.fps = Math.round(1e3 / Math.max(1, ms));
        this.fpsAcc = 0;
        this.fpsN = 0;
      }
    }
    updateAnimations(dt) {
      for (const a of this.modelArmies) {
        const anim = this.armyAnim.get(a.id);
        if (!anim) continue;
        const k = 1 - Math.exp(-dt * 3.4);
        anim.x += (a.x - anim.x) * k;
        anim.y += (a.y - anim.y) * k;
      }
      const w = this.cssW, h = this.cssH;
      for (const d of this.dust) {
        d.x += d.vx * dt / Math.max(1, w) * 60;
        d.y += d.vy * dt / Math.max(1, h) * 60;
        if (d.x < -0.05) d.x = 1.05;
        if (d.x > 1.05) d.x = -0.05;
        if (d.y < -0.05) d.y = 1.05;
        if (d.y > 1.05) d.y = -0.05;
      }
      for (const l of this.leaves) {
        l.x += l.vx * dt * 16e-4;
        l.y += l.vy * dt * 16e-4;
        if (l.x > 1.08) {
          l.x = -0.08;
          l.y = this.driftSeed() * 0.9;
        }
        if (l.y > 1.08) {
          l.y = -0.08;
          l.x = this.driftSeed();
        }
      }
    }
    // ---------------------------------------------------------------- 繪製
    drawScene() {
      const ctx = this.sceneCtx;
      const w = this.cssW, h = this.cssH, dpr = this.dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#0a0f0e";
      ctx.fillRect(0, 0, w, h);
      const cam = this.camera;
      const sc = cam.scale;
      const ox = w / 2 - cam.x * sc;
      const oy = h / 2 - cam.y * sc;
      const view = cam.viewRect(120);
      ctx.save();
      ctx.translate(ox, oy);
      ctx.scale(sc, sc);
      this.drawMapCover(ctx);
      this.drawRoads(ctx, view);
      this.drawVillageGround(ctx, view);
      this.drawCloudShadows(ctx, view);
      ctx.restore();
      this.drawWaterShimmer(ctx, w, h, ox, oy, sc);
      this.drawFog(ctx, w, h, ox, oy, sc);
      this.drawSunGlow(ctx, w, h);
      this.drawSettlements(ctx, w, h, ox, oy, sc, view);
      this.drawPathLayer(ctx, w, h);
      this.drawNearFog(ctx, w, h);
      this.drawParticles(ctx, w, h);
      this.drawDepthShade(ctx, w, h);
    }
    drawDepthShade(ctx, w, h) {
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      const top = ctx.createLinearGradient(0, 0, 0, h * 0.12);
      top.addColorStop(0, "rgba(8,10,12,0.10)");
      top.addColorStop(1, "rgba(8,10,12,0)");
      ctx.fillStyle = top;
      ctx.fillRect(0, 0, w, h * 0.12);
      const bottom = ctx.createLinearGradient(0, h * 0.66, 0, h);
      bottom.addColorStop(0, "rgba(6,6,5,0)");
      bottom.addColorStop(1, "rgba(6,6,5,0.52)");
      ctx.fillStyle = bottom;
      ctx.fillRect(0, h * 0.66, w, h * 0.34);
      ctx.restore();
    }
    /** 底圖：以邊緣像素延伸（clamp-to-edge）鋪滿整個視口，任何縮放/平移都不露黑邊 */
    drawMapCover(ctx) {
      const tex = this.mapTex;
      if (!tex) return;
      const tw = tex.naturalWidth || tex.width || 2048;
      const th = tex.naturalHeight || tex.height || 1536;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(tex, 0, 0, W, W);
      const view = this.camera.viewRect(40);
      if (view.x0 >= 0 && view.y0 >= 0 && view.x1 <= W && view.y1 <= W) return;
      const sw = Math.max(1, Math.round(tw * 8e-3));
      const sh = Math.max(1, Math.round(th * 8e-3));
      if (view.x0 < 0) ctx.drawImage(tex, 0, 0, sw, th, view.x0 - 2, 0, -view.x0 + 2, W);
      if (view.x1 > W) ctx.drawImage(tex, tw - sw, 0, sw, th, W, 0, view.x1 - W + 2, W);
      if (view.y0 < 0) ctx.drawImage(tex, 0, 0, tw, sh, 0, view.y0 - 2, W, -view.y0 + 2);
      if (view.y1 > W) ctx.drawImage(tex, 0, th - sh, tw, sh, 0, W, W, view.y1 - W + 2);
      if (view.x0 < 0 && view.y0 < 0) ctx.drawImage(tex, 0, 0, 1, 1, view.x0 - 2, view.y0 - 2, -view.x0 + 2, -view.y0 + 2);
      if (view.x1 > W && view.y0 < 0) ctx.drawImage(tex, tw - 1, 0, 1, 1, W, view.y0 - 2, view.x1 - W + 2, -view.y0 + 2);
      if (view.x0 < 0 && view.y1 > W) ctx.drawImage(tex, 0, th - 1, 1, 1, view.x0 - 2, W, -view.x0 + 2, view.y1 - W + 2);
      if (view.x1 > W && view.y1 > W) ctx.drawImage(tex, tw - 1, th - 1, 1, 1, W, W, view.x1 - W + 2, view.y1 - W + 2);
    }
    drawRoads(ctx, view) {
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const road of this.roads) {
        const p = road.pts;
        let visible = false;
        for (const pt of p) {
          if (pt.x > view.x0 && pt.x < view.x1 && pt.y > view.y0 && pt.y < view.y1) {
            visible = true;
            break;
          }
        }
        if (!visible) continue;
        ctx.beginPath();
        ctx.moveTo(p[0].x, p[0].y);
        for (let i = 1; i < p.length; i++) ctx.lineTo(p[i].x, p[i].y);
        ctx.strokeStyle = "rgba(64,48,28,0.20)";
        ctx.lineWidth = 3.4;
        ctx.stroke();
        ctx.strokeStyle = "rgba(232,206,156,0.12)";
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.strokeStyle = "rgba(46,34,20,0.16)";
        ctx.lineWidth = 0.6;
        ctx.setLineDash([2.4, 5.2]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
    drawVillageGround(ctx, view) {
      ctx.save();
      for (const v of this.villages) {
        if (v.x < view.x0 - 20 || v.x > view.x1 + 20 || v.y < view.y0 - 20 || v.y > view.y1 + 20) continue;
        const s = 9 * v.s;
        const rnd = mulberry32(v.seed);
        ctx.beginPath();
        ctx.ellipse(v.x, v.y + 1.4, s * 1.5, s * 0.6, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(20,14,8,0.25)";
        ctx.fill();
        for (let i = 0; i < 3; i++) {
          const dx = (i - 1) * s * 1.05 + (rnd() - 0.5) * 2;
          const dy = (rnd() - 0.5) * s * 0.7;
          const hw = s * (0.72 + rnd() * 0.2);
          ctx.fillStyle = "rgba(120,96,64,0.9)";
          ctx.fillRect(v.x + dx - hw / 2, v.y + dy - hw * 0.4, hw, hw * 0.55);
          ctx.beginPath();
          ctx.moveTo(v.x + dx - hw * 0.72, v.y + dy - hw * 0.38);
          ctx.lineTo(v.x + dx, v.y + dy - hw * 1.2);
          ctx.lineTo(v.x + dx + hw * 0.72, v.y + dy - hw * 0.38);
          ctx.closePath();
          ctx.fillStyle = "rgba(84,64,42,0.95)";
          ctx.fill();
          ctx.fillStyle = "rgba(224,190,132,0.28)";
          ctx.fillRect(v.x + dx - hw / 2, v.y + dy - hw * 0.4, hw, Math.max(0.5, hw * 0.09));
        }
      }
      ctx.restore();
    }
    drawCloudShadows(ctx, view) {
      if (!this.cloudTex) return;
      const tile = 1150;
      const ox = this.time * 7.5 % tile;
      const oy = this.time * 3.1 % tile;
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = this.isLowPower() ? 0.15 : 0.22;
      const startX = Math.floor((view.x0 - ox) / tile) * tile + ox;
      const startY = Math.floor((view.y0 - oy) / tile) * tile + oy;
      for (let x = startX; x < view.x1; x += tile) {
        for (let y = startY; y < view.y1; y += tile) {
          ctx.drawImage(this.cloudTex, x, y, tile, tile);
        }
      }
      if (this.isLowPower()) {
        ctx.restore();
        return;
      }
      ctx.globalAlpha = 0.09;
      const tile2 = 2100;
      const ox2 = this.time * 3.6 % tile2;
      const oy2 = this.time * 1.4 % tile2;
      const sx2 = Math.floor((view.x0 - ox2) / tile2) * tile2 + ox2;
      const sy2 = Math.floor((view.y0 - oy2) / tile2) * tile2 + oy2;
      for (let x = sx2; x < view.x1; x += tile2) {
        for (let y = sy2; y < view.y1; y += tile2) {
          ctx.drawImage(this.cloudTex, x, y, tile2, tile2);
        }
      }
      ctx.restore();
    }
    drawWaterShimmer(ctx, w, h, ox, oy, sc) {
      if (!this.waterMask) return;
      const sctx = this.scratchCtx;
      const s = this.scratch;
      sctx.setTransform(1, 0, 0, 1, 0, 0);
      sctx.globalCompositeOperation = "source-over";
      sctx.globalAlpha = 1;
      sctx.clearRect(0, 0, s.width, s.height);
      const k = 0.5;
      sctx.setTransform(this.dpr * k, 0, 0, this.dpr * k, 0, 0);
      sctx.save();
      sctx.translate(ox, oy);
      sctx.scale(sc, sc);
      sctx.globalCompositeOperation = "lighter";
      const pat = sctx.createPattern(this.sparkleTex, "repeat");
      if (pat) {
        sctx.globalAlpha = 0.22 + 0.06 * Math.sin(this.time * 0.7);
        if (typeof DOMMatrix !== "undefined" && pat.setTransform) {
          try {
            pat.setTransform(new DOMMatrix().translate(this.time * 9 % 256, this.time * 3.5 % 256));
          } catch {
          }
        }
        sctx.fillStyle = pat;
        const pad = 80;
        sctx.fillRect(this.camera.viewRect(pad).x0 - 300, this.camera.viewRect(pad).y0 - 300, this.camera.viewRect(pad).x1 - this.camera.viewRect(pad).x0 + 600, this.camera.viewRect(pad).y1 - this.camera.viewRect(pad).y0 + 600);
      }
      const pat2 = this.isLowPower() ? null : sctx.createPattern(this.sparkleTex, "repeat");
      if (pat2) {
        sctx.globalAlpha = 0.1;
        if (typeof DOMMatrix !== "undefined" && pat2.setTransform) {
          try {
            pat2.setTransform(new DOMMatrix().scale(2.1).translate(-this.time * 5 % 256, -this.time * 2 % 256));
          } catch {
          }
        }
        sctx.fillStyle = pat2;
        const vr = this.camera.viewRect(80);
        sctx.fillRect(vr.x0 - 500, vr.y0 - 500, vr.x1 - vr.x0 + 1e3, vr.y1 - vr.y0 + 1e3);
      }
      sctx.globalCompositeOperation = "destination-in";
      sctx.globalAlpha = 1;
      sctx.drawImage(this.waterMask, 0, 0, W, W);
      sctx.restore();
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = 0.5;
      ctx.drawImage(this.scratch, 0, 0, w, h);
      ctx.restore();
    }
    drawFog(ctx, w, h, ox, oy, sc) {
      if (!this.fogTex) return;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.globalCompositeOperation = "screen";
      const par = 0.22;
      const bx = -this.camera.x * par * 0.35 + this.time * 4.2;
      const by = -this.camera.y * par * 0.35 + this.time * 1.1;
      const size = Math.max(w, h) * 1.55;
      const aspect = texAspect(this.fogTex, 2);
      ctx.globalAlpha = 0.09;
      drawTiled(ctx, this.fogTex, bx, by, size, size / aspect, w, h);
      if (!this.isLowPower()) {
        ctx.globalAlpha = 0.05;
        drawTiled(ctx, this.fogTex, bx * 1.8 + size * 0.37, by * 1.6 + size * 0.21, size * 1.55, size * 1.55 / aspect, w, h);
      }
      ctx.restore();
    }
    drawNearFog(ctx, w, h) {
      if (!this.fogTex || this.isLowPower()) return;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = 0.018;
      const size = Math.max(w, h) * 2.2;
      drawTiled(ctx, this.fogTex, this.time * 2.2, -h * 0.15 + this.time * 0.8, size, size * 0.7, w, h);
      ctx.restore();
    }
    drawSunGlow(ctx, w, h) {
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.globalCompositeOperation = "screen";
      const cx = w * 0.72, cy = h * 0.06;
      const rad = Math.max(w, h) * 0.72;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, "rgba(255,226,168,0.19)");
      g.addColorStop(0.22, "rgba(255,206,132,0.095)");
      g.addColorStop(0.55, "rgba(255,184,104,0.032)");
      g.addColorStop(1, "rgba(255,170,90,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      const beam = ctx.createLinearGradient(w * 0.35, 0, w * 0.95, h * 0.6);
      beam.addColorStop(0, "rgba(255,232,186,0)");
      beam.addColorStop(0.5, "rgba(255,222,166,0.03)");
      beam.addColorStop(1, "rgba(255,222,166,0)");
      ctx.fillStyle = beam;
      ctx.fillRect(0, 0, w, h * 0.75);
      ctx.restore();
    }
    drawSettlements(ctx, w, h, ox, oy, sc, view) {
      const items = [];
      for (const c of this.modelCities) {
        if (c.x < view.x0 - 120 || c.x > view.x1 + 120 || c.y < view.y0 - 160 || c.y > view.y1 + 160) continue;
        items.push({ kind: "city", y: c.y, city: c, sx: c.x * sc + ox, sy: c.y * sc + oy });
      }
      for (const a of this.modelArmies) {
        if (a.x < view.x0 - 120 || a.x > view.x1 + 120 || a.y < view.y0 - 160 || a.y > view.y1 + 160) continue;
        const anim = this.armyAnim.get(a.id) ?? { x: a.x, y: a.y, ready: true };
        items.push({ kind: "army", y: anim.y, army: a, sx: anim.x * sc + ox, sy: anim.y * sc + oy });
      }
      items.sort((a, b) => a.y - b.y);
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      for (const it of items) {
        if (it.kind === "city") this.drawCitySprite(ctx, it.city, it.sx, it.sy, sc, w, h);
        else this.drawArmySprite(ctx, it.army, it.sx, it.sy, sc);
      }
      ctx.restore();
    }
    drawCitySprite(ctx, c, sx, sy, sc, w, h) {
      const spH = c.spriteH * sc;
      const spW = spH;
      const anchor = c.anchor;
      const isAsset = anchor < 0.7;
      const dx = sx - spW / 2;
      const dy = sy - spH * anchor;
      const shY = sy + (isAsset ? spH * 0.12 : -spH * 0.02);
      const shW = spW * (isAsset ? 0.64 : 0.92);
      const shH = spH * (isAsset ? 0.19 : 0.17);
      ctx.globalAlpha = c.empty ? 0.3 : 0.4;
      ctx.drawImage(this.shadowTex, sx - shW / 2, shY - shH / 2, shW, shH);
      ctx.globalAlpha = 1;
      const selPulse = 0.5 + 0.5 * Math.sin(this.time * 2.6);
      if (c.selected || this.hoverCity === c.id) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const glowSize = spW * 1.7;
        ctx.globalAlpha = (c.selected ? 0.3 : 0.18) * (0.72 + selPulse * 0.45);
        ctx.drawImage(this.glowTex, sx - glowSize / 2, shY - glowSize * 0.34, glowSize, glowSize * 0.68);
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = c.selected ? 0.9 : 0.55;
        ctx.strokeStyle = c.selected ? "rgba(255,220,142," + (0.55 + selPulse * 0.4) + ")" : "rgba(255,232,190,0.55)";
        ctx.lineWidth = Math.max(1.4, 2 * sc * 0.55);
        ctx.beginPath();
        ctx.ellipse(sx, shY, spW * (isAsset ? 0.3 : 0.34) + selPulse * spW * 0.03, spH * (isAsset ? 0.09 : 0.105), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (c.isPlayer && !c.selected) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.09 + 0.03 * Math.sin(this.time * 1.7);
        const gs = spW * 1.2;
        ctx.drawImage(this.glowTex, sx - gs / 2, shY - gs * 0.22, gs, gs * 0.44);
        ctx.restore();
      }
      const variantList = c.empty ? this.cityGray[c.variant] : this.citySprites[c.variant];
      const tex = variantList && variantList.length ? variantList[c.id % variantList.length] : null;
      if (tex) {
        ctx.save();
        if (c.empty) ctx.globalAlpha = 0.86;
        ctx.drawImage(tex, dx, dy, spW, spH);
        ctx.restore();
      } else {
        ctx.fillStyle = "rgba(120,100,70,0.9)";
        ctx.fillRect(sx - spW * 0.2, sy - spH * 0.25, spW * 0.4, spH * 0.25);
      }
      const showFlag = c.selected || this.hoverCity === c.id || c.isPlayer || c.importance > 0.62;
      if (showFlag && !c.empty) {
        const fs = Math.max(3.4, spH * (isAsset ? 0.07 : 0.082));
        const fy = isAsset ? sy + spH * 0.2 : sy - spH * 5e-3;
        drawFlag(ctx, sx + spW * (isAsset ? 0.3 : 0.24), fy, fs, c.color, c.accent, this.time, c.id * 1.7);
        if (c.importance > 0.8) {
          drawFlag(ctx, sx - spW * (isAsset ? 0.32 : 0.28), fy - (isAsset ? spH * 0.03 : 0), fs * 0.85, c.color, c.accent, this.time, c.id * 2.3 + 1.2);
        }
      }
      if (c.empty) {
        ctx.save();
        ctx.globalAlpha = 0.5;
        ctx.strokeStyle = "rgba(180,172,150,0.8)";
        ctx.lineWidth = Math.max(1, spH * 0.012);
        const baseY = isAsset ? sy + spH * 0.1 : sy - spH * 0.02;
        ctx.beginPath();
        ctx.moveTo(sx, baseY);
        ctx.lineTo(sx, baseY - spH * 0.32);
        ctx.stroke();
        ctx.fillStyle = "rgba(150,144,126,0.65)";
        ctx.beginPath();
        ctx.moveTo(sx, baseY - spH * 0.32);
        ctx.lineTo(sx + spH * 0.11, baseY - spH * 0.28);
        ctx.lineTo(sx, baseY - spH * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    drawArmySprite(ctx, a, sx, sy, sc) {
      const anim = this.armyAnim.get(a.id);
      const marching = a.state === "marching" || anim && Math.hypot(anim.x - a.x, anim.y - a.y) > 0.4;
      const bob = marching ? Math.sin(this.time * 7.5 + a.id.length * 3) * 0.6 : Math.sin(this.time * 2.1 + a.id.length) * 0.3;
      const size = 40 * sc;
      const anchor = 0.86;
      const dx = sx - size / 2;
      const dy = sy - size * anchor + bob * sc;
      ctx.globalAlpha = 0.55;
      ctx.drawImage(this.shadowTex, sx - size * 0.42, sy - size * 0.12, size * 0.84, size * 0.2);
      ctx.globalAlpha = 1;
      ctx.save();
      ctx.globalAlpha = 0.75;
      ctx.strokeStyle = rgba(a.color, 0.85);
      ctx.lineWidth = Math.max(1.2, size * 0.028);
      ctx.beginPath();
      ctx.ellipse(sx, sy, size * 0.3, size * 0.095, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.25;
      ctx.fillStyle = a.color;
      ctx.beginPath();
      ctx.ellipse(sx, sy, size * 0.3, size * 0.095, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const tex = this.armySprites[0];
      if (tex) ctx.drawImage(tex, dx, dy, size, size);
      drawFlag(ctx, sx + size * 0.2, sy - size * 0.02, size * 0.1, a.color, a.accent, this.time, a.id.length * 2.1);
      if (marching && !this.isLowPower()) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < 3; i++) {
          const ph = (this.time * 1.7 + i * 0.33) % 1;
          const rr = size * (0.1 + ph * 0.28);
          ctx.globalAlpha = (1 - ph) * 0.2;
          ctx.drawImage(this.dustTex, sx - rr + Math.sin(i * 2.3 + this.time) * size * 0.12, sy - rr * 0.7, rr * 2, rr * 1.6);
        }
        ctx.restore();
      }
    }
    drawPathLayer(ctx, w, h) {
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      for (const a of this.modelArmies) {
        if (!a.path || a.path.length < 2) continue;
        const anim = this.armyAnim.get(a.id) ?? { x: a.x, y: a.y };
        const pts = [{ x: anim.x, y: anim.y }, ...a.path.map((p) => ({ x: p.x, y: p.y }))];
        const sm = smoothPathPts(pts, 8).map((p) => this.camera.worldToScreen(p.x, p.y));
        ctx.globalAlpha = 0.35;
        drawFlowingPath(ctx, sm, this.time + 3, { color: a.accent, width: 1.5, dash: 6, flow: true, dots: 3 });
        ctx.globalAlpha = 1;
      }
      if (this.pathMode) {
        const pts = this.pathPts.slice();
        if (this.pathCursor) pts.push({ x: this.pathCursor.x, y: this.pathCursor.y });
        if (pts.length >= 2) {
          const sm = smoothPathPts(pts, 14).map((p) => this.camera.worldToScreen(p.x, p.y));
          this.debugPath = {
            n: sm.length,
            first: sm.length ? [sm[0].x, sm[0].y] : null,
            last: sm.length ? [sm[sm.length - 1].x, sm[sm.length - 1].y] : null,
            alpha: ctx.globalAlpha,
            t: this.time
          };
          drawFlowingPath(ctx, sm, this.time, { color: "#3b2408", width: 7, dash: 12, flow: false, alpha: 0.78 });
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          drawFlowingPath(ctx, sm, this.time, { color: "#c8862a", width: 4.6, dash: 12, flow: false, alpha: 0.5 });
          ctx.restore();
          drawFlowingPath(ctx, sm, this.time, { color: "#ffd36e", width: 2.9, dash: 12, flow: true, dots: 7 });
        }
        for (let i = 0; i < this.pathPts.length; i++) {
          const p = this.pathPts[i];
          const s = this.camera.worldToScreen(p.x, p.y);
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(Math.PI / 4);
          const sz = i === 0 ? 7 : 5;
          ctx.fillStyle = i === 0 ? "rgba(255,236,180,0.95)" : "rgba(246,212,138,0.9)";
          ctx.strokeStyle = "rgba(60,38,12,0.9)";
          ctx.lineWidth = 1.2;
          ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
          ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
          ctx.restore();
        }
        if (this.pathPts.length > 0) {
          const start = this.pathPts[0];
          const s = this.camera.worldToScreen(start.x, start.y);
          const pulse = 0.5 + 0.5 * Math.sin(this.time * 4);
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.3 + pulse * 0.25;
          const gs = 90 * (0.9 + pulse * 0.18);
          ctx.drawImage(this.glowTex, s.x - gs / 2, s.y - gs * 0.34, gs, gs * 0.68);
          ctx.globalCompositeOperation = "source-over";
          ctx.globalAlpha = 1;
        }
        if (this.pathCursor) {
          const s = this.camera.worldToScreen(this.pathCursor.x, this.pathCursor.y);
          ctx.save();
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = this.pathCursor.cityId != null ? "rgba(255,226,150,0.9)" : "rgba(244,214,148,0.7)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(s.x, s.y, this.pathCursor.cityId != null ? 16 : 9, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,240,200,0.95)";
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.restore();
    }
    drawParticles(ctx, w, h) {
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.globalCompositeOperation = "lighter";
      for (const d of this.dust) {
        const tw = 0.55 + 0.45 * Math.sin(this.time * 1.8 + d.ph);
        ctx.globalAlpha = d.a * tw * 0.5;
        const r = d.r * 7;
        ctx.drawImage(this.dustTex, d.x * w - r, d.y * h - r, r * 2, r * 2);
      }
      ctx.globalCompositeOperation = "source-over";
      for (const l of this.leaves) {
        const wob = Math.sin(this.time * 1.6 + l.ph) * 14;
        const rot = this.time * 1.3 + l.ph;
        ctx.save();
        ctx.globalAlpha = l.a * 0.65;
        ctx.translate(l.x * w + wob, l.y * h);
        ctx.rotate(rot);
        ctx.drawImage(this.leafTex, -l.r, -l.r, l.r * 2, l.r * 2);
        ctx.restore();
      }
      ctx.restore();
    }
    // ---------------------------------------------------------------- 合成 + 後期
    present() {
      const ctx = this.viewCtx;
      const w = this.cssW, h = this.cssH, dpr = this.dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#0a0f0e";
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      let usedGl = false;
      if (this.post) {
        usedGl = this.post.render(this.scene, this.time, this.postSettings);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (usedGl && this.post) {
        ctx.drawImage(this.post.canvas, 0, 0, w, h);
      } else {
        ctx.drawImage(this.scene, 0, 0, w, h);
        this.drawFallbackGrade(ctx, w, h);
      }
      this.drawLabels(ctx, w, h);
    }
    drawFallbackGrade(ctx, w, h) {
      const bw = Math.max(2, Math.floor(this.canvas.width / 4));
      const bh = Math.max(2, Math.floor(this.canvas.height / 4));
      if (!this.fbCanvas || this.fbCanvas.width !== bw || this.fbCanvas.height !== bh) {
        this.fbCanvas = createCanvas(bw, bh);
        this.fbCtx = ctx2d(this.fbCanvas);
      }
      const fctx = this.fbCtx;
      fctx.setTransform(1, 0, 0, 1, 0, 0);
      fctx.globalCompositeOperation = "source-over";
      fctx.clearRect(0, 0, bw, bh);
      fctx.filter = "blur(3px) brightness(1.35) contrast(1.1)";
      fctx.drawImage(this.scene, 0, 0, bw, bh);
      fctx.filter = "none";
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = 0.28;
      ctx.drawImage(this.fbCanvas, 0, 0, w, h);
      ctx.globalCompositeOperation = "soft-light";
      ctx.globalAlpha = 0.5;
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "rgba(255,198,120,0.42)");
      g.addColorStop(0.5, "rgba(255,226,180,0.10)");
      g.addColorStop(1, "rgba(20,54,64,0.34)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      const v = ctx.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(6,8,8,0.62)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 0.05;
      ctx.globalCompositeOperation = "overlay";
      const pat = ctx.createPattern(this.grainTex, "repeat");
      if (pat) {
        ctx.translate(this.time * 37 % 256, this.time * 61 % 256);
        ctx.fillStyle = pat;
        ctx.fillRect(-256, -256, w + 512, h + 512);
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    }
    // ---------------------------------------------------------------- 銳利疊層（文字）
    drawLabels(ctx, w, h) {
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      const cam = this.camera;
      const sc = cam.scale;
      const zoomT = clamp((cam.zoom - cam.minZoom) / (cam.maxZoom - cam.minZoom), 0, 1);
      const labelScale = clamp(0.72 + zoomT * 0.55, 0.72, 1.2);
      const rects = this.labelRects;
      rects.length = 0;
      const cities = this.modelCities.slice().sort((a, b) => b.importance - a.importance);
      const cityLabeled = [];
      for (const c of cities) {
        const s = cam.worldToScreen(c.x, c.y);
        const spH = c.spriteH * sc;
        let labelY = s.y - spH * c.anchor - 9;
        if (labelY < 96) labelY = 96;
        if (s.x < -120 || s.x > w + 120 || labelY > h + 60) continue;
        const forced = c.selected || this.hoverCity === c.id;
        const show = forced || c.importance > 0.16 && cam.zoom > 0.86 || c.isPlayer;
        if (!show) continue;
        const scale = labelScale * (c.selected ? 1.14 : 1) * (c.importance > 0.62 ? 1.04 : 1);
        ctx.font = "600 " + Math.round(13 * scale) + 'px "Songti TC","Songti SC","Noto Serif TC",serif';
        const tw = ctx.measureText(c.name).width;
        const sub = c.empty ? "\u7A7A\u57CE" : Math.round(c.troops / 100) * 100 > 0 ? "" : "";
        const bw = tw + 18 * scale;
        const bh = 21 * scale;
        const rect = { x0: s.x - bw / 2, y0: labelY - bh / 2, x1: s.x + bw / 2, y1: labelY + bh / 2 };
        let overlaps = false;
        if (!forced) {
          for (const r of rects) {
            if (rect.x0 < r.x1 && rect.x1 > r.x0 && rect.y0 < r.y1 && rect.y1 > r.y0) {
              overlaps = true;
              break;
            }
          }
        }
        if (overlaps) continue;
        rects.push(rect);
        cityLabeled.push(c);
        if (!c.empty) {
          ctx.save();
          ctx.globalAlpha = 0.9;
          ctx.fillStyle = c.color;
          ctx.fillRect(s.x - bw / 2 + 2 * scale, labelY + bh / 2 - 1.6 * scale, bw - 4 * scale, Math.max(1.4, 1.8 * scale));
          ctx.restore();
        }
        drawNamePlaque(ctx, s.x, labelY, c.name, {
          scale,
          dim: c.empty,
          color: c.selected ? "rgba(255,224,158,1)" : rgba(c.accent, 0.9),
          sub
        });
        if (c.selected) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          for (let i = 0; i < 5; i++) {
            const ph = (this.time * 0.55 + i / 5) % 1;
            const ang = i * 1.256 + this.time * 0.8;
            const rr = spH * (0.34 + 0.12 * Math.sin(this.time * 2 + i));
            const px = s.x + Math.cos(ang) * rr;
            const py = s.y - spH * 0.4 + Math.sin(ang) * rr * 0.32 - ph * 8;
            ctx.globalAlpha = 0.5 * (1 - ph);
            ctx.drawImage(this.glowTex, px - 7, py - 7, 14, 14);
          }
          ctx.restore();
        }
      }
      if (cam.zoom > 0.8) {
        for (const a of this.modelArmies) {
          const anim = this.armyAnim.get(a.id) ?? { x: a.x, y: a.y };
          const s = cam.worldToScreen(anim.x, anim.y);
          if (s.x < -60 || s.x > w + 60 || s.y < -60 || s.y > h + 60) continue;
          const size = 40 * sc;
          const y = s.y - size * 1;
          const txt = "\u5175 " + Math.round(a.troops / 100) * 100;
          if (cam.zoom > 1) {
            drawOutlinedText(ctx, txt, s.x, y, "600 " + Math.round(11 * labelScale) + 'px "PingFang TC","PingFang SC",sans-serif', "#f4e6c4", "rgba(20,12,6,0.9)", 3);
            ctx.save();
            ctx.fillStyle = a.color;
            ctx.beginPath();
            ctx.arc(s.x - ctx.measureText(txt).width / 2 - 8 * labelScale, y, 3 * labelScale, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          if (a.state === "marching" && cam.zoom > 1.2) {
            drawOutlinedText(ctx, "\u884C\u8ECD", s.x, y - 15 * labelScale, "500 " + Math.round(9 * labelScale) + 'px "PingFang TC",sans-serif', rgba(a.accent, 0.9), "rgba(20,12,6,0.85)", 2);
          }
        }
      }
      if (this.pathMode) {
        const txt = "\u79FB\u52D5\u8DEF\u7DDA\uFF1A\u9EDE\u64CA\u5730\u5716\u6DFB\u52A0\u8DEF\u5F91 \xB7 Enter \u5B8C\u6210 \xB7 Esc \u53D6\u6D88";
        const font = "500 " + Math.round(13 * labelScale) + 'px "PingFang TC","PingFang SC",sans-serif';
        ctx.save();
        ctx.font = font;
        const tw = ctx.measureText(txt).width;
        const bw = tw + 34, bh = 30;
        const bx = w / 2 - bw / 2, by = h - 54;
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = "rgba(20,14,9,0.82)";
        ctx.strokeStyle = "rgba(216,179,106,0.7)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        const r = 4;
        ctx.moveTo(bx + r, by);
        ctx.lineTo(bx + bw - r, by);
        ctx.quadraticCurveTo(bx + bw, by, bx + bw, by + r);
        ctx.lineTo(bx + bw, by + bh - r);
        ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw - r, by + bh);
        ctx.lineTo(bx + r, by + bh);
        ctx.quadraticCurveTo(bx, by + bh, bx, by + bh - r);
        ctx.lineTo(bx, by + r);
        ctx.quadraticCurveTo(bx, by, bx + r, by);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#f0dfb4";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(txt, w / 2, by + bh / 2 + 0.5);
        ctx.restore();
      }
    }
    // ---------------------------------------------------------------- 互動
    onHover(px, py) {
      this.hoverCity = this.hitTestCity(px, py);
      if (this.pathMode) {
        const wp = this.camera.screenToWorld(px, py);
        this.pathCursor = this.snapWorld(wp.x, wp.y);
      }
      this.canvas.style.cursor = this.hoverCity != null || this.pathMode ? "pointer" : "grab";
    }
    onClick(px, py) {
      if (this.pathMode) {
        const wp = this.camera.screenToWorld(px, py);
        const p = this.snapWorld(wp.x, wp.y);
        this.addPathPoint(p.x, p.y);
        return;
      }
      const id = this.hitTestCity(px, py);
      if (id != null) {
        this.dispatch("rotk:cityclick", { cityId: id });
      }
    }
    onDoubleClick(px, py) {
      if (this.pathMode) {
        this.endPath();
        return;
      }
      const id = this.hitTestCity(px, py);
      if (id != null) this.dispatch("rotk:citydblclick", { cityId: id });
    }
    snapWorld(x, y) {
      let best = null;
      let bestD = 1e9;
      for (const c of this.modelCities) {
        const d = Math.hypot(c.x - x, c.y - y);
        if (d < 26 && d < bestD) {
          bestD = d;
          best = c;
        }
      }
      if (best) return { x: best.x, y: best.y, cityId: best.id };
      return { x, y };
    }
    dispatch(name, detail) {
      try {
        this.canvas.dispatchEvent(new CustomEvent(name, { detail }));
      } catch {
      }
    }
    // ---------------------------------------------------------------- 對外 API
    /** 螢幕 → 世界（回傳 0..1 歸一化座標，與 data/engine 的 city.x/y 一致） */
    screenToWorld(px, py) {
      const p = this.camera.screenToWorld(px, py);
      return { x: p.x / 1e3, y: p.y / 1e3 };
    }
    /** 世界 → 螢幕；輸入可為 0..1（data 座標）或 0..1000（世界單位） */
    worldToScreen(x, y) {
      return this.camera.worldToScreen(toWorldUnits(x), toWorldUnits(y));
    }
    hitTestCity(px, py) {
      const cam = this.camera;
      const sc = cam.scale;
      let best = null;
      for (const c of this.modelCities) {
        const s = cam.worldToScreen(c.x, c.y);
        const spH = c.spriteH * sc;
        const spW = spH;
        const isAsset = c.anchor < 0.7;
        const left = s.x - spW * (isAsset ? 0.44 : 0.5);
        const top = s.y - spH * (isAsset ? 0.38 : 0.94);
        const right = s.x + spW * (isAsset ? 0.44 : 0.5);
        const bottom = s.y + spH * (isAsset ? 0.42 : 0.06);
        if (px >= left && px <= right && py >= top && py <= bottom) {
          const depth = py;
          if (!best || depth > best.depth) best = { id: c.id, depth };
        }
      }
      return best ? best.id : null;
    }
    focusCity(cityId, instant) {
      const c = this.getCityWorld(cityId);
      if (!c) return;
      const zoom = Math.max(this.camera.tzoom, 1.18);
      if (instant) this.camera.focusInstant(c.x, c.y, zoom);
      else this.camera.focus(c.x, c.y, zoom);
    }
    zoomBy(factor) {
      this.camera.zoomAt(this.cssW / 2, this.cssH / 2, factor);
    }
    beginPath() {
      this.pathMode = true;
      this.pathPts = [];
      const st = this.store.state;
      const sel = st?.selectedCity ?? null;
      if (sel != null) {
        const c = this.getCityWorld(sel);
        if (c) this.pathPts.push({ x: c.x, y: c.y, cityId: sel });
      }
      this.pathCursor = null;
      this.canvas.style.cursor = "crosshair";
      const start = this.pathPts[0];
      this.dispatch("rotk:pathbegin", { from: start ? { x: start.x / 1e3, y: start.y / 1e3, cityId: start.cityId } : null });
    }
    /** 加入路徑點；輸入可為 0..1 或 0..1000 */
    addPathPoint(x, y) {
      if (!this.pathMode) this.beginPath();
      const p = this.snapWorld(toWorldUnits(x), toWorldUnits(y));
      const last = this.pathPts[this.pathPts.length - 1];
      if (last && Math.hypot(last.x - p.x, last.y - p.y) < 4) return;
      this.pathPts.push(p);
      this.dispatch("rotk:pathpoint", { points: this.pathPts.length, point: { x: p.x / 1e3, y: p.y / 1e3, cityId: p.cityId } });
    }
    /** 結束並回傳 0..1 歸一化路徑（可直接交給 engine 的 dispatchArmy） */
    endPath() {
      const pts = this.pathPts.map((p) => ({ x: Math.round(p.x) / 1e3, y: Math.round(p.y) / 1e3 }));
      this.pathMode = false;
      this.pathPts = [];
      this.pathCursor = null;
      this.canvas.style.cursor = "grab";
      this.dispatch("rotk:pathend", { points: pts });
      return pts;
    }
    cancelPath() {
      this.pathMode = false;
      this.pathPts = [];
      this.pathCursor = null;
      this.canvas.style.cursor = "grab";
      this.dispatch("rotk:pathcancel", {});
    }
    setInteractive(v) {
      this.interactive = v;
      this.canvas.style.cursor = v ? "grab" : "default";
    }
    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      cancelAnimationFrame(this.raf);
      this.input?.destroy();
      this.post?.destroy();
      this.ro?.disconnect();
      window.removeEventListener("keydown", this.onKeyDown);
      window.removeEventListener("resize", this.onResize);
    }
    /** 除錯用：把程序化底圖縮小成 dataURL（避免 CDP 大 payload） */
    debugMapURL(maxSize = 768) {
      const t = this.mapTex;
      if (!t || typeof t.toDataURL !== "function") return "";
      const c = createCanvas(maxSize, maxSize);
      ctx2d(c).drawImage(t, 0, 0, maxSize, maxSize);
      return c.toDataURL("image/png");
    }
    // 除錯用
    get debug() {
      return {
        fps: this.fps,
        post: !!this.post,
        dpr: this.dpr,
        time: this.time,
        camera: { x: this.camera.x, y: this.camera.y, zoom: this.camera.zoom },
        cities: this.modelCities.length,
        armies: this.modelArmies.length,
        pathMode: this.pathMode,
        pathPoints: this.pathPts.length,
        debugPath: this.debugPath,
        perf: { ...this.perf }
      };
    }
  };
  function prepareCloudShadow(img) {
    const iw = img.naturalWidth || 1024;
    const ih = img.naturalHeight || 512;
    const w = 1024, h = Math.max(256, Math.round(w * ih / iw));
    const c = createCanvas(w, h);
    const ctx = ctx2d(c);
    ctx.drawImage(img, 0, 0, w, h);
    try {
      const data = ctx.getImageData(0, 0, w, h);
      const d = data.data;
      for (let i = 0; i < d.length; i += 4) {
        const lum = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
        d[i] = 26;
        d[i + 1] = 24;
        d[i + 2] = 20;
        d[i + 3] = Math.round(255 * Math.pow(lum, 1.35) * 0.92);
      }
      ctx.putImageData(data, 0, 0);
    } catch {
      return buildCloudTexture(1024, 71);
    }
    return c;
  }
  function texAspect(tex, fallback) {
    const tw = tex.naturalWidth || tex.width || 0;
    const th = tex.naturalHeight || tex.height || 0;
    return tw > 0 && th > 0 ? tw / th : fallback;
  }
  function drawTiled(ctx, tex, x, y, tw, th, w, h) {
    const startX = x % tw;
    const startY = y % th;
    const sx = startX > 0 ? startX - tw : startX;
    const sy = startY > 0 ? startY - th : startY;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();
    for (let px = sx; px < w + tw; px += tw) {
      for (let py = sy; py < h + th; py += th) {
        ctx.drawImage(tex, px, py, tw, th);
      }
    }
    ctx.restore();
  }
  function curveBetween(x1, y1, x2, y2, seed) {
    const rnd = mulberry32(seed);
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const pts = [];
    const steps = 10;
    const amp = 0.16 + rnd() * 0.2;
    const sign = rnd() > 0.5 ? 1 : -1;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const bow = Math.sin(t * Math.PI) * len * amp * sign;
      const jitter = i > 0 && i < steps ? (rnd() - 0.5) * len * 0.04 : 0;
      pts.push({ x: x1 + dx * t + nx * (bow + jitter), y: y1 + dy * t + ny * (bow + jitter) });
    }
    return smoothPolyline(pts.map((p) => [p.x, p.y]), 3).map((p) => ({ x: p[0], y: p[1] }));
  }
  function desaturate(tex) {
    const w = tex.naturalWidth || tex.width || 512;
    const h = tex.naturalHeight || tex.height || 512;
    const c = createCanvas(w, h);
    const ctx = ctx2d(c);
    try {
      ctx.filter = "grayscale(0.88) brightness(0.76) contrast(0.92) saturate(0.55)";
    } catch {
    }
    ctx.drawImage(tex, 0, 0, w, h);
    ctx.filter = "none";
    return c;
  }
  function buildWaterMaskFromImage(img, store) {
    const sw = 384, sh = Math.max(2, Math.round(384 * (img.naturalHeight ? img.naturalHeight / img.naturalWidth : 0.75)));
    const c = createCanvas(sw, sh);
    const ctx = ctx2d(c);
    try {
      ctx.drawImage(img, 0, 0, sw, sh);
      const data = ctx.getImageData(0, 0, sw, sh);
      const d = data.data;
      const out = ctx.createImageData(sw, sh);
      const od = out.data;
      for (let i = 0; i < sw * sh * 4; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        const sat = mx > 0 ? (mx - mn) / mx : 0;
        const blueish = b > r * 1.05 && b > 52 && g > r * 0.92 && sat > 0.1;
        const deep = b > 40 && b > r * 1.25 && g > r * 0.85;
        const water = blueish || deep;
        od[i] = 255;
        od[i + 1] = 255;
        od[i + 2] = 255;
        od[i + 3] = water ? 255 : 0;
      }
      ctx.putImageData(out, 0, 0);
    } catch {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, sw, sh);
      store?.toast?.("\u6C34\u9762\u9AD8\u5149\u4E0D\u53EF\u7528", "info", 1200);
    }
    return c;
  }
  function createWorldRenderer(canvas2, store) {
    return new WorldRenderer(canvas2, store);
  }

  // app/src/render/horseman.ts
  function drawHorseman(ctx, x, y, o) {
    const s = o.s;
    const t = o.t;
    const g = clamp(o.gallop, 0, 1);
    const dark = o.dark ?? "#17120e";
    const bodyDark = mixHex(dark, o.color, 0.1);
    const farDark = mixHex(dark, "#000000", 0.38);
    const legCol = mixHex(dark, o.color, 0.05);
    ctx.save();
    ctx.globalAlpha *= o.alpha ?? 1;
    ctx.translate(x, y);
    ctx.scale(o.facing, 1);
    const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.82);
    shadow.addColorStop(0, "rgba(6,5,3,0.65)");
    shadow.addColorStop(1, "rgba(6,5,3,0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(-s * 0.05, 2, s * 0.8, s * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();
    const bob = Math.sin(t * (3 + g * 13)) * s * (4e-3 + g * 0.012);
    ctx.translate(0, bob);
    const swing = g > 0.05 ? Math.sin(t * (3 + g * 13)) : 0.05;
    const swing2 = g > 0.05 ? Math.sin(t * (3 + g * 13) + 2.1) : -0.05;
    const leg = (x0, y0, kneeX, kneeY, hoofX, hoofY, w, col) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(kneeX, kneeY, hoofX, hoofY);
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(hoofX, hoofY - w * 0.1, w * 0.72, w * 0.46, 0, 0, Math.PI * 2);
      ctx.fill();
    };
    const legW = s * 0.04;
    leg(-s * 0.3, -s * 0.6, -s * (0.4 + swing2 * 0.08), -s * 0.3, -s * (0.36 + swing2 * 0.24), -s * 0.01, legW, farDark);
    leg(s * 0.2, -s * 0.6, s * (0.28 + swing * 0.08), -s * 0.3, s * (0.26 + swing * 0.24) + s * 0.06, -s * 0.01, legW, farDark);
    const tailSway = Math.sin(t * 5.2) * s * 0.04;
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = mixHex(dark, o.color, 0.2 + i * 0.02);
      ctx.lineWidth = s * (0.028 - i * 45e-4);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-s * 0.47, -s * 0.78);
      ctx.quadraticCurveTo(-s * (0.64 + i * 0.02), -s * (0.76 - i * 0.03) + tailSway, -s * (0.78 + i * 0.05), -s * (0.48 - i * 0.1) + tailSway * 1.6);
      ctx.stroke();
    }
    const bodyGrad = ctx.createLinearGradient(0, -s * 0.98, 0, -s * 0.4);
    bodyGrad.addColorStop(0, mixHex(dark, o.color, 0.18));
    bodyGrad.addColorStop(0.5, bodyDark);
    bodyGrad.addColorStop(1, mixHex(dark, "#000000", 0.32));
    ctx.beginPath();
    ctx.moveTo(-s * 0.5, -s * 0.62);
    ctx.bezierCurveTo(-s * 0.55, -s * 0.8, -s * 0.46, -s * 0.92, -s * 0.3, -s * 0.94);
    ctx.bezierCurveTo(-s * 0.1, -s * 0.97, s * 0.1, -s * 0.95, s * 0.24, -s * 0.88);
    ctx.bezierCurveTo(s * 0.33, -s * 0.83, s * 0.37, -s * 0.72, s * 0.34, -s * 0.6);
    ctx.bezierCurveTo(s * 0.29, -s * 0.47, s * 0.1, -s * 0.43, -s * 0.06, -s * 0.45);
    ctx.bezierCurveTo(-s * 0.26, -s * 0.47, -s * 0.44, -s * 0.51, -s * 0.5, -s * 0.62);
    ctx.closePath();
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(s * 0.14, -s * 0.84);
    ctx.bezierCurveTo(s * 0.3, -s * 0.98, s * 0.4, -s * 1.15, s * 0.47, -s * 1.3);
    ctx.lineTo(s * 0.6, -s * 1.27);
    ctx.bezierCurveTo(s * 0.56, -s * 1.09, s * 0.46, -s * 0.9, s * 0.33, -s * 0.73);
    ctx.lineTo(s * 0.24, -s * 0.7);
    ctx.closePath();
    ctx.fillStyle = mixHex(dark, o.color, 0.08);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(s * 0.46, -s * 1.32);
    ctx.bezierCurveTo(s * 0.56, -s * 1.36, s * 0.7, -s * 1.3, s * 0.79, -s * 1.17);
    ctx.lineTo(s * 0.75, -s * 1.09);
    ctx.bezierCurveTo(s * 0.67, -s * 1.09, s * 0.58, -s * 1.14, s * 0.52, -s * 1.19);
    ctx.lineTo(s * 0.44, -s * 1.24);
    ctx.closePath();
    ctx.fillStyle = mixHex(dark, o.color, 0.06);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(s * 0.46, -s * 1.32);
    ctx.lineTo(s * 0.45, -s * 1.43);
    ctx.lineTo(s * 0.53, -s * 1.32);
    ctx.closePath();
    ctx.fillStyle = mixHex(dark, o.color, 0.12);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 204, 126, 0.55)";
    ctx.beginPath();
    ctx.arc(s * 0.605, -s * 1.245, s * 0.014, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 7; i++) {
      const k = i / 6;
      const bx = s * (0.17 + k * 0.32);
      const by = -s * (0.88 + k * 0.4);
      ctx.strokeStyle = mixHex(dark, o.color, 0.24 + i % 2 * 0.06);
      ctx.lineWidth = s * 0.017;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx - s * 0.055, by - s * 0.035 + Math.sin(t * 8 + i) * s * 0.01, bx - s * 0.1, by + s * 0.045);
      ctx.stroke();
    }
    leg(-s * 0.34, -s * 0.6, -s * (0.44 + swing * 0.08), -s * 0.3, -s * (0.4 + swing * 0.26), -s * 0.01, legW * 1.15, legCol);
    leg(s * 0.24, -s * 0.6, s * (0.32 + swing2 * 0.08), -s * 0.3, s * (0.3 + swing2 * 0.26) + s * 0.05, -s * 0.01, legW * 1.15, legCol);
    ctx.beginPath();
    ctx.moveTo(s * 0.1, -s * 0.93);
    ctx.quadraticCurveTo(-s * 0.1, -s * 0.98, -s * 0.3, -s * 0.92);
    ctx.lineTo(-s * 0.29, -s * 0.63);
    ctx.quadraticCurveTo(-s * 0.06, -s * 0.58, s * 0.12, -s * 0.64);
    ctx.closePath();
    const saddle = ctx.createLinearGradient(0, -s * 0.96, 0, -s * 0.6);
    saddle.addColorStop(0, rgba(o.color, 0.88));
    saddle.addColorStop(1, rgba(o.color, 0.38));
    ctx.fillStyle = saddle;
    ctx.fill();
    ctx.strokeStyle = rgba(o.accent, 0.5);
    ctx.lineWidth = s * 7e-3;
    ctx.stroke();
    const lean = 0.08 + g * 0.26;
    ctx.save();
    ctx.translate(-s * 0.02, -s * 0.9);
    ctx.rotate(-lean);
    ctx.strokeStyle = mixHex(dark, "#000", 0.2);
    ctx.lineWidth = s * 0.042;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-s * 0.01, 0);
    ctx.quadraticCurveTo(s * 0.1, -s * 0.06, s * 0.14, s * 0.2);
    ctx.stroke();
    ctx.strokeStyle = dark;
    ctx.lineWidth = s * 0.052;
    ctx.beginPath();
    ctx.moveTo(s * 0, s * 0.01);
    ctx.quadraticCurveTo(s * 0.14, -s * 0.06, s * 0.19, s * 0.2);
    ctx.stroke();
    ctx.fillStyle = mixHex(dark, o.color, 0.3);
    ctx.beginPath();
    ctx.ellipse(s * 0.21, s * 0.21, s * 0.033, s * 0.022, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-s * 0.1, s * 0.01);
    ctx.lineTo(s * 0.09, s * 0.01);
    ctx.lineTo(s * 0.12, -s * 0.34);
    ctx.lineTo(-s * 0.03, -s * 0.38);
    ctx.closePath();
    ctx.fillStyle = mixHex(dark, o.color, 0.12);
    ctx.fill();
    ctx.strokeStyle = rgba(o.accent, 0.42);
    ctx.lineWidth = s * 0.012;
    ctx.beginPath();
    ctx.moveTo(s * 0.08, -s * 0.32);
    ctx.lineTo(s * 0.05, -s * 0.08);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(s * 0.035, -s * 0.45, s * 0.062, 0, Math.PI * 2);
    ctx.fillStyle = dark;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(s * 0.035, -s * 0.49, s * 0.082, s * 0.052, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = mixHex(dark, o.color, 0.3);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(s * 0.035, -s * 0.55);
    ctx.lineTo(s * 0.02, -s * 0.62);
    ctx.lineTo(s * 0.05, -s * 0.55);
    ctx.closePath();
    ctx.fillStyle = rgba(o.accent, 0.85);
    ctx.fill();
    ctx.strokeStyle = rgba(o.accent, 0.92);
    ctx.lineWidth = s * 0.015;
    ctx.beginPath();
    ctx.moveTo(s * 0.02, -s * 0.53);
    ctx.quadraticCurveTo(-s * 0.06, -s * 0.6, -s * (0.15 + g * 0.08), -s * (0.6 + Math.sin(t * 9) * 0.02));
    ctx.stroke();
    ctx.strokeStyle = dark;
    ctx.lineWidth = s * 0.03;
    ctx.beginPath();
    ctx.moveTo(s * 0.1, -s * 0.28);
    ctx.lineTo(s * 0.22, -s * 0.34);
    ctx.stroke();
    ctx.strokeStyle = "rgba(28,20,14,0.8)";
    ctx.lineWidth = s * 6e-3;
    ctx.beginPath();
    ctx.moveTo(s * 0.22, -s * 0.34);
    ctx.quadraticCurveTo(s * 0.4, -s * 0.46, s * 0.5, -s * 0.4);
    ctx.stroke();
    const flap = Math.sin(t * 7) * 0.08 + 0.16 + g * 0.36;
    ctx.beginPath();
    ctx.moveTo(-s * 0.04, -s * 0.36);
    ctx.quadraticCurveTo(-s * (0.18 + flap * 0.06), -s * 0.32, -s * (0.3 + flap * 0.16), -s * (0.02 - g * 0.06));
    ctx.quadraticCurveTo(-s * 0.18, s * 0.05, -s * 0.04, s * 0.01);
    ctx.closePath();
    const cape = ctx.createLinearGradient(-s * 0.3, -s * 0.3, 0, 0);
    cape.addColorStop(0, mixHex(dark, o.color, 0.38));
    cape.addColorStop(1, mixHex(dark, o.color, 0.68));
    ctx.fillStyle = cape;
    ctx.fill();
    ctx.strokeStyle = rgba(o.accent, 0.26);
    ctx.lineWidth = s * 8e-3;
    ctx.stroke();
    const weapon = o.weapon ?? "spear";
    ctx.save();
    ctx.translate(s * 0.2, -s * 0.36);
    ctx.rotate(-(0.62 + g * 0.42));
    ctx.strokeStyle = "rgba(30,22,15,0.96)";
    ctx.lineWidth = s * 0.02;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-s * 0.05, s * 0.22);
    ctx.lineTo(s * 0.02, -s * 1.05);
    ctx.stroke();
    if (weapon === "glaive") {
      ctx.beginPath();
      ctx.moveTo(s * 0.02, -s * 1.03);
      ctx.quadraticCurveTo(s * 0.16, -s * 1.1, s * 0.12, -s * 1.32);
      ctx.quadraticCurveTo(s * 0.05, -s * 1.18, -s * 0.02, -s * 1.14);
      ctx.closePath();
      ctx.fillStyle = "rgba(212,206,188,0.92)";
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(s * 0.02, -s * 1.07);
      ctx.lineTo(s * 0.065, -s * 1.24);
      ctx.lineTo(s * 0.015, -s * 0.97);
      ctx.lineTo(-s * 0.025, -s * 1.19);
      ctx.closePath();
      ctx.fillStyle = "rgba(218,212,194,0.92)";
      ctx.fill();
      ctx.strokeStyle = rgba(o.accent, 0.9);
      ctx.lineWidth = s * 0.013;
      ctx.beginPath();
      ctx.moveTo(0, -s * 1.06);
      ctx.quadraticCurveTo(s * 0.05, -s * 1, s * 0.085, -s * 0.94);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
    const rim = o.rim ?? 0.8;
    if (rim > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.strokeStyle = rgba("#ffd9a4", 0.28 * rim);
      ctx.lineWidth = s * 0.01;
      ctx.beginPath();
      ctx.moveTo(-s * 0.48, -s * 0.72);
      ctx.bezierCurveTo(-s * 0.46, -s * 0.9, -s * 0.3, -s * 0.945, -s * 0.05, -s * 0.955);
      ctx.bezierCurveTo(s * 0.12, -s * 0.95, s * 0.22, -s * 0.92, s * 0.28, -s * 0.88);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(s * 0.2, -s * 0.86);
      ctx.bezierCurveTo(s * 0.32, -s * 1, s * 0.4, -s * 1.16, s * 0.47, -s * 1.31);
      ctx.bezierCurveTo(s * 0.56, -s * 1.35, s * 0.67, -s * 1.31, s * 0.77, -s * 1.19);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 0.02, -s * 1.24);
      ctx.quadraticCurveTo(s * 0.06, -s * 1.36, s * 0.1, -s * 1.4);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  function mixHex(a, b, k) {
    const pa = parseHex(a), pb = parseHex(b);
    const r = Math.round(pa[0] + (pb[0] - pa[0]) * k);
    const g = Math.round(pa[1] + (pb[1] - pa[1]) * k);
    const bl = Math.round(pa[2] + (pb[2] - pa[2]) * k);
    return "rgb(" + r + "," + g + "," + bl + ")";
  }
  function parseHex(h) {
    let s = h.replace("#", "");
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    const n = parseInt(s, 16);
    if (isNaN(n)) return [23, 18, 14];
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }

  // app/src/render/units.ts
  var KEYS = {
    unit_infantry_a: "unit_infantry_a",
    unit_infantry_b: "unit_infantry_b",
    unit_archer_a: "unit_archer_a",
    unit_cavalry_a: "unit_cavalry_a",
    unit_general_a: "unit_general_a",
    duel_rider_a: "duel_rider_a"
  };
  var PREP = 512;
  var warned2 = /* @__PURE__ */ new Set();
  var UnitBank = class {
    constructor(store) {
      __publicField(this, "metas", {});
      __publicField(this, "cache", /* @__PURE__ */ new Map());
      for (const kind of Object.keys(KEYS)) {
        const img = store.assets?.get?.(KEYS[kind]);
        if (img) {
          const meta = prepare(img);
          if (meta) this.metas[kind] = meta;
        } else if (!warned2.has(kind)) {
          warned2.add(kind);
          console.warn("[render] \u7F3A\u5C11\u5175\u7A2E\u7CBE\u9748\uFF1A" + KEYS[kind] + "\uFF0C\u4F7F\u7528\u7A0B\u5E8F\u5316\u515C\u5E95");
        }
      }
    }
    has(kind) {
      return !!this.metas[kind];
    }
    hasAny() {
      return Object.keys(this.metas).length > 0;
    }
    /** 取得指定內容高度（px，量化到 4px）的染色精靈；回傳腳底錨點 */
    get(kind, color, height, tintAlpha = 0.16) {
      const m = this.metas[kind];
      if (!m) return null;
      const h = Math.max(12, Math.round(height / 4) * 4);
      const key = kind + "|" + color + "|" + h + "|" + tintAlpha.toFixed(2);
      const hit = this.cache.get(key);
      if (hit) return hit;
      const aspect = m.bw / Math.max(1, m.bh);
      const w = Math.max(1, Math.round(h * aspect));
      const c = createCanvas(w, h);
      const ctx = ctx2d(c);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
      if (tintAlpha > 0.01 && /^#[0-9a-fA-F]{6}$/.test(color)) {
        ctx.globalCompositeOperation = "source-atop";
        ctx.globalAlpha = tintAlpha;
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, w, h);
      }
      const foot = (m.footX - m.bx) / Math.max(1, m.bw) * w;
      const tex = { c, w, h, foot };
      this.cache.set(key, tex);
      return tex;
    }
    /**
     * 軍旗染色：素白旗面染勢力色，保留暗紅旗邊與布料褶皺。
     *  1) 鋪滿勢力色 → 2) multiply 疊精靈（保留明暗）→ 3) destination-in 取精靈 alpha
     *  → 4) 再以 35% source-atop 疊回原圖（救回旗邊紅色與高光）
     */
    getBanner(kind, color, height, dye = 0.65) {
      const m = this.metas[kind];
      if (!m) return null;
      const h = Math.max(12, Math.round(height / 4) * 4);
      const key = "dye|" + kind + "|" + color + "|" + h + "|" + dye.toFixed(2);
      const hit = this.cache.get(key);
      if (hit) return hit;
      const aspect = m.bw / Math.max(1, m.bh);
      const w = Math.max(1, Math.round(h * aspect));
      const c = createCanvas(w, h);
      const ctx = ctx2d(c);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "multiply";
      ctx.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
      ctx.globalCompositeOperation = "source-atop";
      ctx.globalAlpha = Math.max(0.06, 0.3 - dye * 0.22);
      ctx.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
      ctx.globalAlpha = 1;
      const foot = (m.footX - m.bx) / Math.max(1, m.bw) * w;
      const tex = { c, w, h, foot };
      this.cache.set(key, tex);
      return tex;
    }
    image(kind) {
      return this.metas[kind]?.tex ?? null;
    }
    forget(kind) {
      delete this.metas[kind];
      for (const key of [...this.cache.keys()]) if (key.startsWith(kind + "|")) this.cache.delete(key);
    }
    destroy() {
      this.cache.clear();
    }
  };
  function prepare(img) {
    const tex = createCanvas(PREP, PREP);
    const ctx = ctx2d(tex);
    try {
      ctx.drawImage(img, 0, 0, PREP, PREP);
      const data = ctx.getImageData(0, 0, PREP, PREP);
      const d = data.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] > 0 && d[i] + d[i + 1] + d[i + 2] <= 18) d[i + 3] = 0;
      }
      let minX = PREP, minY = PREP, maxX = -1, maxY = -1;
      for (let y = 0; y < PREP; y++) {
        for (let x = 0; x < PREP; x++) {
          if (d[(y * PREP + x) * 4 + 3] > 16) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < 0 || maxY < 0) return null;
      const footBandTop = Math.max(minY, maxY - Math.round((maxY - minY) * 0.08));
      let sum = 0, wsum = 0;
      for (let y = footBandTop; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
          const a = d[(y * PREP + x) * 4 + 3];
          if (a > 40) {
            sum += x * a;
            wsum += a;
          }
        }
      }
      const footX = wsum > 0 ? sum / wsum : (minX + maxX) / 2;
      ctx.putImageData(data, 0, 0);
      return { tex, bx: minX, by: minY, bw: maxX - minX + 1, bh: maxY - minY + 1, footX };
    } catch (e) {
      console.warn("[render] \u5175\u7A2E\u7CBE\u9748\u9810\u8655\u7406\u5931\u6557\uFF1A", e);
      return null;
    }
  }

  // app/src/render/battleview.ts
  var BattleViewImpl = class {
    constructor(canvas2, store) {
      __publicField(this, "canvas");
      __publicField(this, "store");
      __publicField(this, "ctx");
      __publicField(this, "cssW", 1);
      __publicField(this, "cssH", 1);
      __publicField(this, "dpr", 1);
      __publicField(this, "raf", 0);
      __publicField(this, "lastT", 0);
      __publicField(this, "time", 0);
      __publicField(this, "destroyed", false);
      __publicField(this, "lastExternalAt", -1e9);
      __publicField(this, "ro", null);
      __publicField(this, "battle", null);
      __publicField(this, "battleId", "");
      __publicField(this, "terrain", "plain");
      __publicField(this, "atk", { faction: "\u6211\u8ECD", color: "#8f2f2a", accent: "#e8b47a", troops: 1e4, morale: 70, isAttacker: true, formation: "fishscale", officers: [] });
      __publicField(this, "def", { faction: "\u6575\u8ECD", color: "#2f4a7a", accent: "#a8c4e8", troops: 1e4, morale: 70, isAttacker: false, formation: "square", officers: [] });
      __publicField(this, "bgs", /* @__PURE__ */ new Map());
      __publicField(this, "grainTex");
      __publicField(this, "dustTex");
      __publicField(this, "smokeTex");
      __publicField(this, "shadowTex");
      __publicField(this, "units");
      __publicField(this, "glowTex");
      __publicField(this, "dust", []);
      __publicField(this, "smoke", []);
      __publicField(this, "embers", []);
      __publicField(this, "arrows", []);
      __publicField(this, "texts", []);
      __publicField(this, "flames", []);
      __publicField(this, "shake", 0);
      __publicField(this, "flash", 0);
      __publicField(this, "flashColor", "rgba(255,236,200,");
      __publicField(this, "zoomPunch", 0);
      __publicField(this, "result", null);
      __publicField(this, "ambientTimer", 3);
      __publicField(this, "rnd", mulberry32(4711));
      __publicField(this, "onResize", () => this.resize());
      this.canvas = canvas2;
      this.store = store;
      const ctx = canvas2.getContext("2d", { alpha: false });
      if (!ctx) throw new Error("Canvas2D unavailable");
      this.ctx = ctx;
      this.units = new UnitBank(store);
      this.grainTex = buildGrain(256);
      this.dustTex = makeDustSprite(32);
      this.shadowTex = makeShadowSprite(96);
      this.smokeTex = makeSmokeSprite(128);
      this.glowTex = makeGlowSprite2(128);
      this.resize();
      window.addEventListener("resize", this.onResize);
      if (typeof ResizeObserver !== "undefined") {
        this.ro = new ResizeObserver(() => this.resize());
        this.ro.observe(canvas2);
      }
      this.initAmbient();
      this.lastT = performance.now();
      const loop = (now) => {
        if (this.destroyed) return;
        this.raf = requestAnimationFrame(loop);
        if (now - this.lastExternalAt < 120) return;
        const dt = Math.min(0.05, Math.max(1e-3, (now - this.lastT) / 1e3));
        this.lastT = now;
        this.frame(dt);
      };
      this.raf = requestAnimationFrame(loop);
    }
    // ---------------------------------------------------------------- 尺寸/素材
    resize() {
      if (this.destroyed) return;
      const rect = this.canvas.getBoundingClientRect();
      const cw = Math.max(1, Math.round(rect.width || this.canvas.clientWidth || window.innerWidth));
      const ch = Math.max(1, Math.round(rect.height || this.canvas.clientHeight || window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (cw === this.cssW && ch === this.cssH && this.canvas.width === Math.round(cw * dpr)) return;
      this.cssW = cw;
      this.cssH = ch;
      this.dpr = dpr;
      this.canvas.width = Math.max(2, Math.round(cw * dpr));
      this.canvas.height = Math.max(2, Math.round(ch * dpr));
      this.ctx.imageSmoothingEnabled = true;
      this.ctx.imageSmoothingQuality = "high";
      this.initAmbient();
    }
    bgFor(terrain) {
      const key = "battle_" + (terrain === "city" ? "siege" : "field");
      if (this.bgs.has(key)) return this.bgs.get(key);
      const assetKey = terrain === "city" ? "battle_siege" : "battle_field";
      const img = this.store.assets?.get?.(assetKey);
      const tex = img ?? buildBattleBackground(terrain);
      if (!img) console.warn("[render] \u7F3A\u5C11 HD-2D \u8CC7\u7522\uFF1A" + assetKey + "\uFF0C\u6230\u9B25\u80CC\u666F\u4F7F\u7528\u7A0B\u5E8F\u5316\u515C\u5E95");
      this.bgs.set(key, tex);
      return tex;
    }
    // ---------------------------------------------------------------- 事件
    setBattle(battle) {
      const b = battle ?? {};
      this.battle = b;
      const id = String(b.id ?? "battle");
      const terrain = b.terrain || "plain";
      if (id !== this.battleId) {
        this.battleId = id;
        this.result = null;
        this.arrows.length = 0;
        this.flames.length = 0;
        this.texts.length = 0;
        this.smoke.length = 0;
      }
      this.terrain = terrain;
      this.atk = this.sideInfo(b.attacker, true);
      this.def = this.sideInfo(b.defender, false);
      this.burstDust(this.cssW * 0.3, this.cssH * 0.8, 10);
      this.burstDust(this.cssW * 0.7, this.cssH * 0.8, 10);
      this.paintNow();
    }
    /** 立即出一幀，讓 UI 切到戰鬥畫面時不會空白 */
    paintNow() {
      if (this.cssW < 2 || this.cssH < 2) return;
      this.frame(1 / 60);
    }
    sideInfo(side, fallbackAttacker) {
      const faction = side?.faction ?? (fallbackAttacker ? "\u6211\u8ECD" : "\u6575\u8ECD");
      const st = this.store.state;
      const f = st?.factions?.[faction] ?? this.store.data.factions.find((x) => x.name === faction);
      const color = f?.color ?? (fallbackAttacker ? "#8f2f2a" : "#2f4a7a");
      const accent = f?.accent ?? shade(color, 0.45);
      return {
        faction,
        color,
        accent,
        troops: Number(side?.troops ?? 1e4),
        morale: Number(side?.morale ?? 70),
        isAttacker: side?.isAttacker ?? fallbackAttacker,
        formation: String(side?.formation ?? "fishscale"),
        officers: Array.isArray(side?.officers) ? side.officers.map((x) => Number(x)).filter((x) => isFinite(x)) : []
      };
    }
    playEvent(evt) {
      const type = evt?.type ?? "clash";
      const data = evt?.data ?? {};
      const w = this.cssW, h = this.cssH;
      const targetSide = String(data.side ?? "") === "attacker" ? "attacker" : "defender";
      const tx = targetSide === "attacker" ? w * 0.245 : w * 0.755;
      const ty = h * 0.78;
      if (type === "tactic") {
        const tactic = String(data.tactic ?? data.Tactic ?? data.name ?? "");
        if (/fire|火/i.test(tactic)) {
          this.fireBurst(tx, ty);
          this.flash = 0.55;
          this.flashColor = "rgba(255,168,70,";
          this.shake = Math.max(this.shake, 12);
        } else if (/arrow|箭|rain/i.test(tactic)) {
          this.arrowVolley(tx, ty, 22);
        } else if (/rock|石|siege/i.test(tactic)) {
          this.shake = Math.max(this.shake, 16);
          this.flash = 0.25;
          this.flashColor = "rgba(220,190,150,";
          this.burstDust(tx, ty, 26);
        } else {
          this.flash = 0.35;
          this.flashColor = "rgba(255,225,170,";
          this.shake = Math.max(this.shake, 8);
          this.burstDust(tx, ty, 14);
        }
        this.spawnText(tx, ty - h * 0.04, String(data.name ?? "\u8A08\u7565"), "#f6d98a", 26);
      } else if (type === "clash") {
        this.shake = Math.max(this.shake, 10);
        this.zoomPunch = 1;
        this.burstDust(w * 0.5, h * 0.76, 22);
        this.spawnText(w * 0.5, h * 0.62, "\u4EA4\u6230", "#ffe8b0", 22);
        for (let i = 0; i < 10; i++) this.spawnSmoke(w * (0.42 + this.rnd() * 0.16), h * (0.7 + this.rnd() * 0.1), 0.5);
      } else if (type === "damage") {
        const amount = Number(data.amount ?? data.damage ?? 0);
        const side = String(data.side ?? "defender");
        const sx = side === "attacker" ? w * 0.24 : w * 0.74;
        const sy = h * 0.6;
        const color = side === "attacker" ? "#ff9a86" : "#ffd98a";
        this.spawnText(sx + (this.rnd() - 0.5) * 60, sy, amount > 0 ? "-" + Math.round(amount) : String(data.text ?? "\u50B7\u5BB3"), color, 30);
        this.shake = Math.max(this.shake, 7);
        this.burstDust(sx, h * 0.74, 6);
      } else if (type === "duel") {
        this.flash = 0.8;
        this.flashColor = "rgba(255,250,235,";
        this.shake = Math.max(this.shake, 6);
      } else if (type === "result") {
        const winner = String(data.winner ?? "");
        const playerFaction = this.store.state?.playerFaction ?? "";
        const win = winner !== "" && winner === playerFaction;
        this.result = { text: win ? "\u52DD\u3000\u5229" : winner && winner !== this.atk.faction ? "\u6557\u3000\u5317" : "\u6C7A\u3000\u7740", tone: win ? "win" : "lose", t: 0 };
        this.flash = 0.6;
        this.flashColor = win ? "rgba(255,226,160," : "rgba(90,120,150,";
      } else if (type === "arrow") {
        this.arrowVolley(w * 0.7, h * 0.72, 14);
      } else {
        this.flash = 0.2;
        this.flashColor = "rgba(255,240,210,";
      }
    }
    // ---------------------------------------------------------------- 粒子生成
    initAmbient() {
      this.dust = [];
      for (let i = 0; i < 70; i++) {
        this.dust.push({ x: this.rnd(), y: this.rnd(), vx: 2 + this.rnd() * 8, vy: -3 - this.rnd() * 8, r: 0.5 + this.rnd() * 1.8, a: 0.12 + this.rnd() * 0.3, ph: this.rnd() * 6.28 });
      }
      this.smoke = [];
      for (let i = 0; i < 10; i++) {
        this.smoke.push({ x: this.rnd() * this.cssW, y: this.cssH * (0.62 + this.rnd() * 0.3), vx: 8 + this.rnd() * 14, vy: -1.5 - this.rnd() * 2, r: 40 + this.rnd() * 90, life: this.rnd() * 3, max: 5 + this.rnd() * 4, a: 0.04 + this.rnd() * 0.05, tone: this.rnd() });
      }
    }
    burstDust(x, y, n) {
      for (let i = 0; i < n; i++) {
        this.dust.push({
          x: (x + (this.rnd() - 0.5) * 60) / this.cssW,
          y: (y + (this.rnd() - 0.3) * 20) / this.cssH,
          vx: (this.rnd() - 0.5) * 26,
          vy: -6 - this.rnd() * 18,
          r: 1 + this.rnd() * 3,
          a: 0.25 + this.rnd() * 0.4,
          ph: this.rnd() * 6.28
        });
      }
    }
    spawnSmoke(x, y, scale = 1) {
      this.smoke.push({
        x,
        y: y - this.cssH * 0.02 * this.rnd(),
        vx: 6 + this.rnd() * 18,
        vy: -4 - this.rnd() * 8,
        r: (24 + this.rnd() * 46) * scale,
        life: 0,
        max: 2.4 + this.rnd() * 2.6,
        a: 0.05 + this.rnd() * 0.09,
        tone: this.rnd()
      });
    }
    fireBurst(x, y) {
      for (let i = 0; i < 6; i++) {
        this.flames.push({ x: x + (this.rnd() - 0.5) * 130, y: y + (this.rnd() - 0.5) * 40, life: 0, max: 1.2 + this.rnd() * 1.2, r: 26 + this.rnd() * 40, seed: this.rnd() * 1e3 });
      }
      for (let i = 0; i < 36; i++) {
        this.embers.push({ x: x + (this.rnd() - 0.5) * 150, y: y + (this.rnd() - 0.5) * 30, vx: (this.rnd() - 0.5) * 40, vy: -20 - this.rnd() * 60, life: 0, max: 0.8 + this.rnd() * 1.4, r: 1 + this.rnd() * 2.4 });
      }
      for (let i = 0; i < 8; i++) this.spawnSmoke(x + (this.rnd() - 0.5) * 120, y, 1.3);
    }
    arrowVolley(x, y, n) {
      for (let i = 0; i < n; i++) {
        const fromLeft = this.rnd() > 0.5;
        const x0 = fromLeft ? -20 : this.cssW + 20;
        const y0 = this.cssH * (0.18 + this.rnd() * 0.22);
        const tx = x + (this.rnd() - 0.5) * 220;
        const ty = y + (this.rnd() - 0.5) * 60;
        this.arrows.push({ x0, y0, x1: tx, y1: ty, t: -this.rnd() * 0.5, dur: 1 + this.rnd() * 0.5, h: 40 + this.rnd() * 90 });
      }
    }
    spawnText(x, y, text, color, size) {
      this.texts.push({ x, y, text, t: 0, max: 1.3, color, size });
    }
    // ---------------------------------------------------------------- 主循環
    render(dt) {
      this.lastExternalAt = performance.now();
      if (this.destroyed) return;
      this.frame(dt);
    }
    frame(dt) {
      this.time += dt;
      this.step(dt);
      this.draw();
    }
    step(dt) {
      const w = this.cssW, h = this.cssH;
      for (const d of this.dust) {
        d.x += d.vx * dt / Math.max(1, w);
        d.y += d.vy * dt / Math.max(1, h);
        if (d.y < -0.05) {
          d.y = 1.02;
          d.x = this.rnd();
        }
        if (d.x > 1.05) d.x = -0.05;
        if (d.x < -0.05) d.x = 1.05;
      }
      for (const s of this.smoke) {
        s.life += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.r += dt * 9;
        if (s.life > s.max) {
          s.life = 0;
          s.x = this.rnd() * w;
          s.y = h * (0.66 + this.rnd() * 0.28);
          s.r = 30 + this.rnd() * 70;
          s.a = 0.03 + this.rnd() * 0.05;
          s.max = 4 + this.rnd() * 4;
        }
      }
      for (let i = this.smoke.length - 1; i >= 0; i--) {
        if (this.smoke.length > 30 && this.smoke[i].life > this.smoke[i].max * 0.6) this.smoke.splice(i, 1);
      }
      for (const e of this.embers) {
        e.life += dt;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.vy += 18 * dt;
        e.vx *= 1 - dt * 0.8;
      }
      this.embers = this.embers.filter((e) => e.life < e.max);
      for (const a of this.arrows) {
        a.t += dt;
      }
      this.arrows = this.arrows.filter((a) => a.t < a.dur);
      for (const f of this.flames) {
        f.life += dt;
      }
      this.flames = this.flames.filter((f) => f.life < f.max);
      for (const t of this.texts) {
        t.t += dt;
        t.y -= dt * 26;
      }
      this.texts = this.texts.filter((t) => t.t < t.max);
      if (this.result) this.result.t += dt;
      this.shake = Math.max(0, this.shake - dt * 42);
      this.flash = Math.max(0, this.flash - dt * 2.2);
      this.zoomPunch = Math.max(0, this.zoomPunch - dt * 3.2);
      this.ambientTimer -= dt;
      if (this.ambientTimer <= 0 && this.battle && !this.battle.finished) {
        this.ambientTimer = 6 + this.rnd() * 6;
        if (this.rnd() > 0.45) this.arrowVolley(this.rnd() > 0.5 ? w * 0.26 : w * 0.74, h * 0.72, 7 + Math.floor(this.rnd() * 6));
      }
    }
    draw() {
      const ctx = this.ctx;
      const w = this.cssW, h = this.cssH, dpr = this.dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#0b0a08";
      ctx.fillRect(0, 0, w, h);
      const shakeX = this.shake > 0 ? (this.rnd() - 0.5) * this.shake : 0;
      const shakeY = this.shake > 0 ? (this.rnd() - 0.5) * this.shake : 0;
      const punch = 1 + this.zoomPunch * 0.025;
      ctx.save();
      ctx.translate(w / 2 + shakeX, h / 2 + shakeY);
      ctx.scale(punch, punch);
      ctx.translate(-w / 2, -h / 2);
      this.drawBackground(ctx, w, h);
      this.drawArmies(ctx, w, h);
      this.drawSmokeAndDust(ctx, w, h);
      this.drawArrows(ctx);
      this.drawFire(ctx);
      this.drawForeground(ctx, w, h);
      this.drawTexts(ctx);
      ctx.restore();
      this.drawOverlays(ctx, w, h);
      if (this.result) this.drawResult(ctx, w, h);
    }
    drawBackground(ctx, w, h) {
      const tex = this.bgFor(this.terrain);
      const iw = tex.naturalWidth || tex.width || 1600;
      const ih = tex.naturalHeight || tex.height || 900;
      const zoom = 1.055 + 0.035 * Math.sin(this.time * 0.055);
      const panX = Math.sin(this.time * 0.032) * w * 0.012;
      const panY = Math.cos(this.time * 0.041) * h * 8e-3;
      const scale = Math.max(w / iw, h / ih) * zoom;
      const dw = iw * scale, dh = ih * scale;
      const dx = (w - dw) / 2 + panX;
      const dy = (h - dh) / 2 + panY;
      ctx.drawImage(tex, dx, dy, dw, dh);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const g = ctx.createRadialGradient(w * 0.68, h * 0.1, 0, w * 0.68, h * 0.1, Math.max(w, h) * 0.75);
      g.addColorStop(0, "rgba(255,222,166,0.18)");
      g.addColorStop(0.4, "rgba(255,190,120,0.06)");
      g.addColorStop(1, "rgba(255,170,100,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      const bg = ctx.createLinearGradient(0, h * 0.55, 0, h);
      bg.addColorStop(0, "rgba(6,6,5,0)");
      bg.addColorStop(1, "rgba(6,6,5,0.55)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, h * 0.55, w, h * 0.45);
    }
    drawArmies(ctx, w, h) {
      const groundY = h * 0.805;
      const siege = this.terrain === "city";
      const rows = siege ? 2 : 3;
      const atkX = siege ? w * 0.285 : w * 0.245;
      const defX = siege ? w * 0.715 : w * 0.755;
      this.drawFormation(ctx, atkX, groundY, 1, this.atk, rows, w, h);
      this.drawFormation(ctx, defX, groundY, -1, this.def, rows, w, h);
    }
    drawFormation(ctx, cx, groundY, facing, side, rows, w, h) {
      const unitH = Math.max(36, Math.min(h * 0.092, w * 0.064));
      const colGap = unitH * 0.56;
      const rowGap = unitH * 0.72;
      const formation = String(side.formation || "fishscale");
      let frontCols = this.terrain === "city" ? 13 : 15;
      if (formation === "square") frontCols += 1;
      else if (formation === "longsnake") frontCols -= 3;
      else if (formation === "crane") frontCols += 0;
      const formationW = (frontCols - 1) * colGap;
      const rnd = mulberry32(facing > 0 ? 61 : 137);
      const list = [];
      for (let row = 0; row < rows; row++) {
        const depth = rows === 1 ? 1 : row / (rows - 1);
        const rowScale = 0.86 + depth * 0.26;
        const cols = Math.max(6, frontCols - (rows - 1 - row) * 2);
        const y = groundY - (rows - 1 - row) * rowGap;
        for (let i = 0; i < cols; i++) {
          const x = cx + facing * (i - (cols - 1) / 2) * colGap + facing * (row % 2) * colGap * 0.32;
          const edge = Math.abs(i - (cols - 1) / 2) / Math.max(1, (cols - 1) / 2);
          let shapeY = 0;
          if (formation === "crane") shapeY = edge * unitH * 0.2;
          else if (formation === "crescent") shapeY = -edge * unitH * 0.2;
          else if (formation === "longsnake") shapeY = (i / Math.max(1, cols - 1) - 0.5) * unitH * 0.35;
          const rv = rnd();
          let kind;
          if (row === rows - 1 && rows >= 2) {
            kind = rv < 0.62 ? "unit_archer_a" : rv < 0.86 ? "unit_infantry_a" : "unit_infantry_b";
          } else {
            kind = rv < 0.44 ? "unit_infantry_a" : rv < 0.84 ? "unit_infantry_b" : "unit_archer_a";
          }
          list.push({
            x: x + (rnd() - 0.5) * unitH * 0.06,
            y: y + shapeY + (rnd() - 0.5) * unitH * 0.05,
            h: unitH * rowScale * (0.94 + rnd() * 0.1),
            kind,
            phase: rnd() * 6.283,
            row,
            tint: 0.1 + rnd() * 0.04
          });
        }
      }
      if (this.terrain !== "city") {
        for (let k = 0; k < 2; k++) {
          list.push({
            x: cx - facing * (formationW * 0.5 + colGap * (0.9 + k * 1.2)),
            y: groundY + unitH * (0.02 + k * 0.055),
            h: unitH * (1.4 - k * 0.07),
            kind: "unit_cavalry_a",
            phase: rnd() * 6.283,
            row: rows,
            tint: 0.14
          });
        }
      }
      const gx = cx + facing * unitH * 0.95;
      const gy = groundY - (rows - 0.35) * rowGap - unitH * 0.55;
      list.push({ x: gx, y: gy, h: unitH * 2.6, kind: "unit_general_a", phase: 1.7, row: rows + 1, tint: 0.1 });
      ctx.save();
      const bandW = Math.max(formationW * 1.1, unitH * 6);
      const dust = ctx.createRadialGradient(cx, groundY + unitH * 0.02, 0, cx, groundY + unitH * 0.02, bandW * 0.52);
      dust.addColorStop(0, "rgba(214,196,156,0.16)");
      dust.addColorStop(0.55, "rgba(206,186,146,0.09)");
      dust.addColorStop(1, "rgba(200,180,140,0)");
      ctx.fillStyle = dust;
      ctx.beginPath();
      ctx.ellipse(cx, groundY + unitH * 0.03, bandW * 0.52, unitH * 0.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      for (const p of list) {
        const shW = p.h * 0.7;
        const shH = p.h * 0.22;
        ctx.globalAlpha = 0.35;
        ctx.drawImage(this.shadowTex, p.x - shW / 2, p.y - shH * 0.48, shW, shH);
      }
      ctx.globalAlpha = 1;
      this.drawPennant(ctx, cx - facing * formationW * 0.5, groundY - rowGap * 0.15, unitH * 1, side, facing, 0);
      this.drawPennant(ctx, cx + facing * formationW * 0.5, groundY - rowGap * 0.15, unitH * 1, side, facing, 1);
      list.sort((a, b) => a.y - b.y);
      for (const p of list) {
        if (p.kind === "unit_general_a") continue;
        const depth = rows > 1 ? p.row / (rows - 1) : 1;
        ctx.globalAlpha = 0.86 + depth * 0.14;
        if (p.kind === "unit_cavalry_a" && !this.units.has("unit_cavalry_a")) {
          drawHorseman(ctx, p.x, p.y, {
            facing,
            s: p.h * 0.78,
            t: this.time + p.phase,
            gallop: 0,
            color: side.color,
            accent: side.accent,
            rim: 0.9
          });
          ctx.globalAlpha = 1;
          continue;
        }
        this.drawUnitSprite(ctx, p.x, p.y, p.h, p.kind, side, facing, p.phase, p.tint);
        ctx.globalAlpha = 1;
      }
      this.drawGeneral(ctx, gx, gy, unitH, side, facing);
    }
    /** 程序繪製軍旗：深棕旗杆 + 勢力色飄動旗面 + 8% 暗金斜紋 + 1px 暗紅邊 + 主將姓氏 */
    drawWarBanner(ctx, x, y, hgt, side, facing, label, seed) {
      const w = hgt * 0.55;
      const top = y - hgt + hgt * 0.05;
      const clothH = hgt * 0.64;
      const sway = Math.sin(this.time * 1.9 + seed * 2.4) * hgt * 0.02;
      ctx.save();
      ctx.strokeStyle = "rgba(46,31,19,0.96)";
      ctx.lineWidth = Math.max(2, hgt * 0.012);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - hgt);
      ctx.stroke();
      ctx.fillStyle = "rgba(226,196,128,0.95)";
      ctx.beginPath();
      ctx.moveTo(x, y - hgt - hgt * 0.07);
      ctx.lineTo(x + hgt * 0.018, y - hgt + hgt * 5e-3);
      ctx.lineTo(x - hgt * 0.018, y - hgt + hgt * 5e-3);
      ctx.closePath();
      ctx.fill();
      const cloth = new Path2D();
      cloth.moveTo(x, top);
      cloth.quadraticCurveTo(x + facing * w * 0.55, top + hgt * 0.015 + sway, x + facing * w, top + hgt * 0.075 + sway * 1.2);
      cloth.lineTo(x + facing * w, top + clothH - hgt * 0.045 + sway * 0.8);
      cloth.quadraticCurveTo(x + facing * w * 0.55, top + clothH - hgt * 0.01 + sway * 0.4, x, top + clothH + sway * 0.2);
      cloth.closePath();
      const g = ctx.createLinearGradient(x, top, x + facing * w, top + clothH);
      g.addColorStop(0, shade(side.color, 0.16));
      g.addColorStop(0.55, side.color);
      g.addColorStop(1, shade(side.color, -0.28));
      ctx.fillStyle = g;
      ctx.fill(cloth);
      ctx.save();
      ctx.clip(cloth);
      ctx.globalAlpha = 0.08;
      ctx.strokeStyle = "#3a2a0c";
      ctx.lineWidth = Math.max(1, hgt * 0.012);
      for (let i = -6; i < 12; i++) {
        const sx = x - w * 0.2 + i * (w * 0.16);
        ctx.beginPath();
        ctx.moveTo(sx, top + clothH);
        ctx.lineTo(sx + clothH * 0.5, top);
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = "rgba(128,36,28,0.88)";
      ctx.lineWidth = 1.2;
      ctx.stroke(cloth);
      const fontPx = Math.min(44, Math.max(30, Math.round(hgt * 0.3)));
      ctx.font = "700 " + fontPx + 'px "Songti TC","Songti SC","Noto Serif TC","STSong",serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(0,0,0,0.55)";
      ctx.shadowBlur = 3;
      ctx.fillStyle = "rgba(252,244,220,0.94)";
      ctx.fillText(label, x + facing * w * 0.5, top + clothH * 0.44);
      ctx.restore();
    }
    /** 程序繪製三角牙旗（陣列兩端的小旗） */
    drawPennant(ctx, x, y, hgt, side, facing, seed) {
      const sway = Math.sin(this.time * 2.2 + seed * 1.7) * hgt * 0.05;
      ctx.save();
      ctx.strokeStyle = "rgba(46,31,19,0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - hgt);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y - hgt);
      ctx.quadraticCurveTo(x + facing * hgt * 0.36, y - hgt * 0.94 + sway, x + facing * hgt * 0.62, y - hgt * 0.72 + sway);
      ctx.lineTo(x, y - hgt * 0.42);
      ctx.closePath();
      const g = ctx.createLinearGradient(x, y - hgt, x + facing * hgt * 0.6, y - hgt * 0.45);
      g.addColorStop(0, shade(side.color, 0.12));
      g.addColorStop(1, shade(side.color, -0.25));
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "rgba(128,36,28,0.7)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
    drawUnitSprite(ctx, x, y, hgt, kind, side, facing, phase, tint) {
      const tex = this.units.get(kind, side.color, hgt, tint);
      const bob = Math.sin(this.time * 2.2 + phase) * 1.7;
      const sway = Math.sin(this.time * 1.55 + phase * 1.3) * 1.1;
      if (tex) {
        ctx.save();
        ctx.translate(x + sway, y + bob);
        if (facing < 0) ctx.scale(-1, 1);
        ctx.drawImage(tex.c, -tex.foot, -tex.h, tex.w, tex.h);
        ctx.restore();
        return;
      }
      this.drawSoldierFallback(ctx, x + sway, y + bob, hgt, side, facing, kind === "unit_archer_a");
    }
    drawSoldierFallback(ctx, x, y, s, side, facing, archer) {
      const dark = mixHex("#18130f", side.color, 0.12);
      const mid = mixHex("#241b13", side.color, 0.26);
      const rim = rgba("#ffd9a2", 0.38);
      ctx.save();
      if (archer) {
        ctx.strokeStyle = "rgba(78,52,30,0.95)";
        ctx.lineWidth = Math.max(1, s * 0.045);
        ctx.beginPath();
        ctx.moveTo(x - facing * s * 0.02, y - s * 1.02);
        ctx.quadraticCurveTo(x + facing * s * 0.26, y - s * 0.72, x - facing * s * 0.02, y - s * 0.34);
        ctx.stroke();
        ctx.strokeStyle = rgba(side.accent, 0.55);
        ctx.lineWidth = Math.max(0.7, s * 0.016);
        ctx.beginPath();
        ctx.moveTo(x - facing * s * 0.02, y - s * 1.02);
        ctx.lineTo(x - facing * s * 0.02, y - s * 0.34);
        ctx.stroke();
      } else {
        ctx.strokeStyle = "rgba(46,34,22,0.95)";
        ctx.lineWidth = Math.max(1.1, s * 0.038);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x + facing * s * 0.2, y - s * 1.3);
        ctx.lineTo(x - facing * s * 0.1, y - s * 0.02);
        ctx.stroke();
        ctx.fillStyle = "rgba(214,210,192,0.92)";
        ctx.beginPath();
        ctx.moveTo(x + facing * s * 0.2, y - s * 1.33);
        ctx.lineTo(x + facing * s * 0.27, y - s * 1.19);
        ctx.lineTo(x + facing * s * 0.15, y - s * 1.18);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = rgba(side.accent, 0.85);
        ctx.lineWidth = Math.max(0.8, s * 0.024);
        ctx.beginPath();
        ctx.moveTo(x + facing * s * 0.19, y - s * 1.3);
        ctx.quadraticCurveTo(x + facing * s * 0.1, y - s * 1.24, x + facing * s * 0.02, y - s * 1.18);
        ctx.stroke();
      }
      ctx.strokeStyle = dark;
      ctx.lineWidth = Math.max(1.2, s * 0.075);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - s * 0.06, y - s * 0.34);
      ctx.lineTo(x - s * 0.1, y - s * 0.02);
      ctx.moveTo(x + s * 0.06, y - s * 0.34);
      ctx.lineTo(x + s * 0.11, y - s * 0.02);
      ctx.stroke();
      ctx.fillStyle = "rgba(30,22,14,0.95)";
      ctx.beginPath();
      ctx.ellipse(x - s * 0.1, y - s * 0.015, s * 0.06, s * 0.028, 0, 0, Math.PI * 2);
      ctx.ellipse(x + s * 0.11, y - s * 0.015, s * 0.06, s * 0.028, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - s * 0.155, y - s * 0.32);
      ctx.lineTo(x + s * 0.155, y - s * 0.32);
      ctx.lineTo(x + s * 0.115, y - s * 0.74);
      ctx.lineTo(x - s * 0.115, y - s * 0.76);
      ctx.closePath();
      ctx.fillStyle = mid;
      ctx.fill();
      ctx.strokeStyle = "rgba(20,14,9,0.55)";
      ctx.lineWidth = Math.max(0.6, s * 0.012);
      for (let i = 0; i < 3; i++) {
        const yy = y - s * (0.4 + i * 0.11);
        ctx.beginPath();
        ctx.moveTo(x - s * 0.14, yy);
        ctx.lineTo(x + s * 0.14, yy);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.ellipse(x - s * 0.15, y - s * 0.7, s * 0.06, s * 0.045, -0.5, 0, Math.PI * 2);
      ctx.ellipse(x + s * 0.15, y - s * 0.7, s * 0.06, s * 0.045, 0.5, 0, Math.PI * 2);
      ctx.fillStyle = rgba(side.color, 0.72);
      ctx.fill();
      ctx.strokeStyle = dark;
      ctx.lineWidth = Math.max(1, s * 0.05);
      ctx.beginPath();
      ctx.moveTo(x + facing * s * 0.13, y - s * 0.66);
      ctx.lineTo(x + facing * s * 0.2, y - s * 0.46);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y - s * 0.83, s * 0.085, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(36,26,18,0.98)";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x, y - s * 0.875, s * 0.105, s * 0.06, 0, Math.PI, Math.PI * 2);
      ctx.fillStyle = mixHex(dark, side.color, 0.42);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x, y - s * 0.86, s * 0.118, s * 0.03, 0, Math.PI, Math.PI * 2);
      ctx.fillStyle = "rgba(24,18,12,0.9)";
      ctx.fill();
      ctx.strokeStyle = rgba(side.accent, 0.9);
      ctx.lineWidth = Math.max(1, s * 0.022);
      ctx.beginPath();
      ctx.moveTo(x, y - s * 0.94);
      ctx.quadraticCurveTo(x - facing * s * 0.06, y - s * 1.02, x - facing * s * 0.14, y - s * 1.05);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(x - facing * s * 0.15, y - s * 0.55, s * 0.055, s * 0.12, facing * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = mixHex(dark, side.color, 0.35);
      ctx.fill();
      ctx.strokeStyle = rgba(side.accent, 0.5);
      ctx.lineWidth = Math.max(0.6, s * 0.014);
      ctx.stroke();
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(0.7, s * 0.018);
      ctx.beginPath();
      ctx.moveTo(x - facing * s * 0.115, y - s * 0.76);
      ctx.lineTo(x - facing * s * 0.15, y - s * 0.34);
      ctx.stroke();
      ctx.restore();
    }
    drawGeneral(ctx, x, y, unitH, side, facing) {
      const hgt = unitH * 2.6;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const pulse = 0.55 + 0.45 * Math.sin(this.time * 2.1);
      const aura = ctx.createRadialGradient(x, y - hgt * 0.34, 0, x, y - hgt * 0.34, hgt * 0.62);
      aura.addColorStop(0, rgba(side.color, 0.2 + pulse * 0.1));
      aura.addColorStop(0.55, rgba(side.color, 0.08 + pulse * 0.04));
      aura.addColorStop(1, rgba(side.color, 0));
      ctx.globalAlpha = 1;
      ctx.fillStyle = aura;
      ctx.fillRect(x - hgt * 0.7, y - hgt * 1.1, hgt * 1.4, hgt * 1.4);
      ctx.globalAlpha = 0.1 + pulse * 0.06;
      ctx.drawImage(this.glowTex, x - hgt * 0.45, y - hgt * 0.55, hgt * 0.9, hgt * 0.8);
      ctx.restore();
      const label = this.generalSurname(side);
      const flagH = Math.min(150, Math.max(110, unitH * 1.75));
      const flagX = this.cssW * (facing > 0 ? 0.18 : 0.82);
      const flagY = y - unitH * 0.18;
      this.drawWarBanner(ctx, flagX, flagY, flagH, side, -facing, label, 0);
      const tex = this.units.get("unit_general_a", side.color, hgt, 0.22);
      const bob = Math.sin(this.time * 1.7) * 1.8;
      if (tex) {
        ctx.save();
        ctx.translate(x, y + bob);
        if (facing < 0) ctx.scale(-1, 1);
        ctx.drawImage(tex.c, -tex.foot, -tex.h, tex.w, tex.h);
        ctx.restore();
      } else {
        drawHorseman(ctx, x, y + bob, {
          facing,
          s: hgt * 0.62,
          t: this.time,
          gallop: 0,
          color: side.color,
          accent: side.accent,
          rim: 1
        });
      }
      const name = this.sideGeneralName(side);
      drawNamePlaque(ctx, x, y - hgt * 0.98 - 10, name, {
        scale: clamp(unitH / 76, 0.9, 1.3),
        color: rgba(side.accent, 0.95),
        sub: name === side.faction ? "\u4E3B\u5C07" : side.faction
      });
    }
    generalSurname(side) {
      const name = this.sideGeneralName(side);
      if (name && name.length) return name[0];
      return side.faction ? side.faction[0] : "\u5C07";
    }
    sideGeneralName(side) {
      const st = this.store.state;
      for (const id of side.officers ?? []) {
        const o = st?.officers?.[id];
        if (o?.name) return o.name;
      }
      return side.faction || (side.isAttacker ? "\u4E3B\u5C07" : "\u6575\u5C07");
    }
    drawSmokeAndDust(ctx, w, h) {
      ctx.save();
      for (const s of this.smoke) {
        const lf = s.life / s.max;
        const a = s.a * (1 - Math.abs(lf - 0.35) * 1.2);
        if (a <= 0) continue;
        ctx.globalAlpha = clamp(a, 0, 1);
        const tone = s.tone > 0.5 ? "120,104,86" : "150,132,106";
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        g.addColorStop(0, "rgba(" + tone + ",0.55)");
        g.addColorStop(0.6, "rgba(" + tone + ",0.22)");
        g.addColorStop(1, "rgba(" + tone + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, s.r, s.r * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "lighter";
      for (const d of this.dust) {
        const tw = 0.55 + 0.45 * Math.sin(this.time * 2.1 + d.ph);
        ctx.globalAlpha = d.a * tw * 0.55;
        const r = d.r * 8;
        ctx.drawImage(this.dustTex, d.x * w - r, d.y * h - r, r * 2, r * 2);
      }
      ctx.globalCompositeOperation = "source-over";
      for (const e of this.embers) {
        const lf = 1 - e.life / e.max;
        ctx.globalAlpha = lf * 0.9;
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = "rgba(255," + Math.round(120 + 100 * lf) + ",60," + 0.8 * lf + ")";
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * (0.6 + lf * 0.9), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    }
    drawArrows(ctx) {
      ctx.save();
      for (const a of this.arrows) {
        if (a.t < 0) continue;
        const t = clamp(a.t / a.dur, 0, 1);
        const x = lerp(a.x0, a.x1, t);
        const y = lerp(a.y0, a.y1, t) - Math.sin(t * Math.PI) * a.h;
        const dx = (a.x1 - a.x0) * 0.012;
        const dy = (a.y1 - a.y0) * 0.012 - Math.cos(t * Math.PI) * a.h * 0.03;
        const ang = Math.atan2(dy, dx);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(ang);
        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = "rgba(44,34,22,0.9)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.lineTo(6, 0);
        ctx.stroke();
        ctx.fillStyle = "rgba(214,208,184,0.9)";
        ctx.beginPath();
        ctx.moveTo(8, 0);
        ctx.lineTo(2, -2.4);
        ctx.lineTo(2, 2.4);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(220,200,160,0.6)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.lineTo(-19, -2);
        ctx.moveTo(-14, 0);
        ctx.lineTo(-19, 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    drawFire(ctx) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const f of this.flames) {
        const lf = 1 - f.life / f.max;
        const flick = 0.72 + 0.28 * Math.sin(this.time * 22 + f.seed);
        const r = f.r * (1.1 - lf * 0.3) * flick;
        const g = ctx.createRadialGradient(f.x, f.y - r * 0.3, 0, f.x, f.y - r * 0.3, r);
        g.addColorStop(0, "rgba(255,238,180," + 0.55 * lf + ")");
        g.addColorStop(0.35, "rgba(255,160,64," + 0.42 * lf + ")");
        g.addColorStop(0.7, "rgba(200,64,24," + 0.2 * lf + ")");
        g.addColorStop(1, "rgba(120,20,8,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(f.x, f.y - r * 0.2, r * 0.7, r, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      if (this.flames.length > 0) {
        const maxA = Math.min(0.22, this.flames.length * 0.03);
        const g2 = this.ctx.createRadialGradient(this.cssW * 0.55, this.cssH * 0.7, 0, this.cssW * 0.55, this.cssH * 0.7, Math.max(this.cssW, this.cssH) * 0.6);
        g2.addColorStop(0, "rgba(255,140,60," + maxA + ")");
        g2.addColorStop(1, "rgba(255,120,40,0)");
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, this.cssW, this.cssH);
        ctx.restore();
      }
    }
    drawForeground(ctx, w, h) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      const rnd = mulberry32(9182);
      for (let i = 0; i < 60; i++) {
        const x = rnd() * w;
        const y = h * (0.86 + rnd() * 0.16);
        const s = 8 + rnd() * 26;
        ctx.strokeStyle = "rgba(18,16,10,0.9)";
        ctx.lineWidth = 1 + rnd() * 2.2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + (rnd() - 0.5) * s * 0.4, y - s * 0.5, x + (rnd() - 0.5) * s, y - s * 1.3);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawTexts(ctx) {
      for (const t of this.texts) {
        const lf = t.t / t.max;
        const a = lf < 0.15 ? lf / 0.15 : 1 - (lf - 0.15) / 0.85;
        const scale = 1 + Math.sin(Math.min(1, lf * 2.2) * Math.PI) * 0.22;
        ctx.save();
        ctx.globalAlpha = clamp(a, 0, 1);
        const font = "700 " + Math.round(t.size * scale * this.dpr) / this.dpr + 'px "Songti TC","Songti SC","Noto Serif TC",serif';
        drawOutlinedText(ctx, t.text, t.x, t.y, font, t.color, "rgba(24,10,4,0.92)", 5);
        ctx.restore();
      }
    }
    drawOverlays(ctx, w, h) {
      const dpr = this.dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (this.flash > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = this.flashColor + (this.flash * 0.55).toFixed(3) + ")";
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
      ctx.save();
      ctx.globalCompositeOperation = "soft-light";
      ctx.globalAlpha = 0.55;
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "rgba(255,196,120,0.38)");
      g.addColorStop(0.5, "rgba(255,226,180,0.06)");
      g.addColorStop(1, "rgba(18,50,60,0.30)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      const v = ctx.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.26, w * 0.5, h * 0.5, Math.max(w, h) * 0.74);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(4,5,5,0.66)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.045;
      ctx.globalCompositeOperation = "overlay";
      const pat = ctx.createPattern(this.grainTex, "repeat");
      if (pat) {
        const ox = this.time * 41 % 256, oy = this.time * 67 % 256;
        ctx.translate(ox, oy);
        ctx.fillStyle = pat;
        ctx.fillRect(-256, -256, w + 512, h + 512);
      }
      ctx.restore();
    }
    drawResult(ctx, w, h) {
      const t = this.result;
      const a = clamp(t.t / 0.8, 0, 1);
      ctx.save();
      ctx.globalAlpha = a * 0.55;
      ctx.fillStyle = "rgba(6,5,4,0.9)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = a;
      const cy = h * 0.42;
      const bw = Math.min(w * 0.62, 560), bh = h * 0.22;
      const g = ctx.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2);
      g.addColorStop(0, "rgba(38,26,14,0.94)");
      g.addColorStop(1, "rgba(20,13,8,0.96)");
      ctx.fillStyle = g;
      ctx.fillRect(w / 2 - bw / 2, cy - bh / 2, bw, bh);
      ctx.strokeStyle = t.tone === "win" ? "rgba(240,206,128,0.95)" : "rgba(150,168,186,0.9)";
      ctx.lineWidth = 2;
      ctx.strokeRect(w / 2 - bw / 2 + 5, cy - bh / 2 + 5, bw - 10, bh - 10);
      const font = "700 " + Math.round(Math.min(64, h * 0.085)) + 'px "Songti TC","Songti SC","Noto Serif TC",serif';
      drawOutlinedText(ctx, t.text, w / 2, cy, font, t.tone === "win" ? "#f6e2ae" : "#c8d6e2", "rgba(0,0,0,0.85)", 6);
      ctx.restore();
    }
    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      cancelAnimationFrame(this.raf);
      this.units.destroy();
      this.ro?.disconnect();
      window.removeEventListener("resize", this.onResize);
    }
  };
  function buildGrain(size) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    const img = ctx.createImageData(size, size);
    const d = img.data;
    const rnd = mulberry32(31337);
    for (let i = 0; i < size * size; i++) {
      const v = Math.floor(128 + (rnd() - 0.5) * 220);
      d[i * 4] = v;
      d[i * 4 + 1] = v;
      d[i * 4 + 2] = v;
      d[i * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }
  function makeSmokeSprite(size) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(180,160,130,0.55)");
    g.addColorStop(0.55, "rgba(150,132,106,0.25)");
    g.addColorStop(1, "rgba(150,132,106,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return c;
  }
  function makeGlowSprite2(size) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,244,214,0.95)");
    g.addColorStop(0.4, "rgba(255,220,150,0.35)");
    g.addColorStop(1, "rgba(255,190,110,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return c;
  }
  function createBattleView(canvas2, store) {
    return new BattleViewImpl(canvas2, store);
  }

  // app/src/render/duelview.ts
  var DuelViewImpl = class {
    constructor(canvas2, store) {
      __publicField(this, "canvas");
      __publicField(this, "store");
      __publicField(this, "ctx");
      __publicField(this, "cssW", 1);
      __publicField(this, "cssH", 1);
      __publicField(this, "dpr", 1);
      __publicField(this, "raf", 0);
      __publicField(this, "lastT", 0);
      __publicField(this, "time", 0);
      __publicField(this, "destroyed", false);
      __publicField(this, "lastExternalAt", -1e9);
      __publicField(this, "ro", null);
      __publicField(this, "duel", null);
      __publicField(this, "duelId", "");
      __publicField(this, "bg", null);
      __publicField(this, "grainTex");
      __publicField(this, "dustSprite");
      __publicField(this, "units");
      __publicField(this, "atk", { name: "\u6211\u5C07", faction: "", color: "#8f2f2a", accent: "#e8b47a", x: 0.22, baseX: 0.225, facing: 1, hp: 100, maxHp: 100 });
      __publicField(this, "def", { name: "\u6575\u5C07", faction: "", color: "#2f4a7a", accent: "#a8c4e8", x: 0.78, baseX: 0.775, facing: -1, hp: 100, maxHp: 100 });
      __publicField(this, "phase", "intro");
      __publicField(this, "phaseT", 0);
      __publicField(this, "introT", 0);
      __publicField(this, "clashOffset", 0);
      // 0 = 原位, 1 = 交鋒點
      __publicField(this, "shake", 0);
      __publicField(this, "flash", 0);
      __publicField(this, "zoom", 1);
      __publicField(this, "autoTimer", 5);
      __publicField(this, "rnd", mulberry32(8123));
      __publicField(this, "puffs", []);
      __publicField(this, "sparks", []);
      __publicField(this, "lines", []);
      __publicField(this, "onResize", () => this.resize());
      this.canvas = canvas2;
      this.store = store;
      const ctx = canvas2.getContext("2d", { alpha: false });
      if (!ctx) throw new Error("Canvas2D unavailable");
      this.ctx = ctx;
      this.units = new UnitBank(store);
      this.grainTex = buildGrain2(256);
      this.dustSprite = makeGlowSprite(48);
      this.resize();
      window.addEventListener("resize", this.onResize);
      if (typeof ResizeObserver !== "undefined") {
        this.ro = new ResizeObserver(() => this.resize());
        this.ro.observe(canvas2);
      }
      this.lastT = performance.now();
      const loop = (now) => {
        if (this.destroyed) return;
        this.raf = requestAnimationFrame(loop);
        if (now - this.lastExternalAt < 120) return;
        const dt = Math.min(0.05, Math.max(1e-3, (now - this.lastT) / 1e3));
        this.lastT = now;
        this.frame(dt);
      };
      this.raf = requestAnimationFrame(loop);
    }
    resize() {
      if (this.destroyed) return;
      const rect = this.canvas.getBoundingClientRect();
      const cw = Math.max(1, Math.round(rect.width || this.canvas.clientWidth || window.innerWidth));
      const ch = Math.max(1, Math.round(rect.height || this.canvas.clientHeight || window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (cw === this.cssW && ch === this.cssH && this.canvas.width === Math.round(cw * dpr)) return;
      this.cssW = cw;
      this.cssH = ch;
      this.dpr = dpr;
      this.canvas.width = Math.max(2, Math.round(cw * dpr));
      this.canvas.height = Math.max(2, Math.round(ch * dpr));
      this.ctx.imageSmoothingEnabled = true;
      this.ctx.imageSmoothingQuality = "high";
    }
    // ---------------------------------------------------------------- API
    setDuel(duel) {
      const d = duel ?? {};
      const id = String(d.id ?? String(d.attackerOfficer) + "-" + String(d.defenderOfficer) + "-" + String(d.round));
      this.duel = d;
      const newDuel = id !== this.duelId;
      if (newDuel) {
        this.duelId = id;
        this.phase = "intro";
        this.phaseT = 0;
        this.introT = 0;
        this.puffs.length = 0;
        this.sparks.length = 0;
        this.lines.length = 0;
      }
      this.atk = this.riderFrom(d.attackerOfficer, true, d.attackerHp, d.attackerMaxHp);
      this.def = this.riderFrom(d.defenderOfficer, false, d.defenderHp, d.defenderMaxHp);
      if (newDuel) {
        this.atk.x = -0.25;
        this.def.x = 1.25;
      }
      if (this.cssW > 2 && this.cssH > 2) this.frame(1 / 60);
    }
    riderFrom(officerId, isAttacker, hp, maxHp) {
      const st = this.store.state;
      const idNum = Number(officerId);
      const off = st && isFinite(idNum) ? st.officers?.[idNum] : void 0;
      const faction = off?.faction ?? (isAttacker ? st?.playerFaction ?? "" : "");
      const f = st?.factions?.[faction] ?? this.store.data.factions.find((x) => x.name === faction);
      const color = f?.color ?? (isAttacker ? "#8f2f2a" : "#2f4a7a");
      const accent = f?.accent ?? shade(color, 0.5);
      const max = Number(maxHp ?? 100) || 100;
      return {
        name: off?.name ?? (isAttacker ? "\u6211\u5C07" : "\u6575\u5C07"),
        faction,
        color,
        accent,
        x: isAttacker ? this.atk.x : this.def.x,
        baseX: isAttacker ? 0.235 : 0.765,
        facing: isAttacker ? 1 : -1,
        hp: Number(hp ?? max),
        maxHp: max
      };
    }
    playEvent(evt) {
      const type = evt?.type ?? "clash";
      if (type === "clash" || type === "charge") {
        if (this.phase === "idle" || this.phase === "intro" || this.phase === "recover" || this.phase === "result") {
          if (this.phase !== "result") {
            this.phase = "charge";
            this.phaseT = 0;
          }
        }
      } else if (type === "damage" || type === "hit") {
        this.spawnSparks(this.cssW * 0.5, this.cssH * 0.52, 26);
        this.shake = Math.max(this.shake, 12);
        this.flash = Math.max(this.flash, 0.35);
      } else if (type === "duel") {
        this.phase = "charge";
        this.phaseT = 0;
      } else if (type === "result") {
        const winner = Number(evt?.data?.winner);
        this.phase = "result";
        this.phaseT = 0;
        this.zoom = 1.05;
        this.shake = Math.max(this.shake, 8);
        this.flash = 0.5;
        if (isFinite(winner)) {
          const attackerWin = winner === Number(this.duel?.attackerOfficer);
          this.clashOffset = 0.85;
        }
      }
    }
    render(dt) {
      this.lastExternalAt = performance.now();
      if (this.destroyed) return;
      this.frame(dt);
    }
    frame(dt) {
      this.time += dt;
      this.step(dt);
      this.draw();
    }
    step(dt) {
      this.introT += dt;
      this.phaseT += dt;
      const inPhase = (d) => this.phaseT >= d;
      if (this.phase === "intro") {
        const t = clamp(this.introT / 1.15, 0, 1);
        const e = 1 - Math.pow(1 - t, 3);
        this.atk.x = lerp(-0.25, this.atk.baseX, e);
        this.def.x = lerp(1.25, this.def.baseX, e);
        this.spawnHoofDust(0.035);
        if (t >= 1) {
          this.phase = "idle";
          this.phaseT = 0;
        }
      } else if (this.phase === "idle") {
        this.atk.x += (this.atk.baseX - this.atk.x) * Math.min(1, dt * 6);
        this.def.x += (this.def.baseX - this.def.x) * Math.min(1, dt * 6);
        this.spawnHoofDust(0.012);
        this.autoTimer -= dt;
        if (this.autoTimer <= 0) {
          this.autoTimer = 6 + this.rnd() * 5;
          this.phase = "charge";
          this.phaseT = 0;
        }
      } else if (this.phase === "charge") {
        const t = clamp(this.phaseT / 0.62, 0, 1);
        const e = t * t * (3 - 2 * t);
        this.atk.x = lerp(this.atk.baseX, 0.335, e);
        this.def.x = lerp(this.def.baseX, 0.665, e);
        this.spawnHoofDust(0.09);
        this.spawnSpeedLines();
        if (t >= 1) {
          this.phase = "impact";
          this.phaseT = 0;
          this.spawnSparks(this.cssW * 0.5, this.cssH * 0.52, 34);
          this.shake = Math.max(this.shake, 18);
          this.flash = 0.55;
          this.zoom = 1.035;
        }
      } else if (this.phase === "impact") {
        const t = clamp(this.phaseT / 0.28, 0, 1);
        this.atk.x = lerp(0.335, 0.322, t);
        this.def.x = lerp(0.665, 0.678, t);
        if (t >= 1) {
          this.phase = "recover";
          this.phaseT = 0;
        }
      } else if (this.phase === "recover") {
        const t = clamp(this.phaseT / 0.75, 0, 1);
        this.atk.x = lerp(0.322, this.atk.baseX, t);
        this.def.x = lerp(0.678, this.def.baseX, t);
        if (t >= 1) {
          this.phase = "idle";
          this.phaseT = 0;
        }
      } else if (this.phase === "result") {
        this.atk.x += (0.4 - this.atk.x) * Math.min(1, dt * 2.2);
        this.def.x += (0.6 - this.def.x) * Math.min(1, dt * 2.2);
      }
      for (const p of this.puffs) {
        p.life += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 6 * dt;
        p.r += dt * 12;
      }
      this.puffs = this.puffs.filter((p) => p.life < p.max);
      for (const s of this.sparks) {
        s.life += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 260 * dt;
        s.vx *= 1 - dt * 1.2;
      }
      this.sparks = this.sparks.filter((s) => s.life < s.max);
      for (const l of this.lines) {
        l.a -= dt * 2.4;
      }
      this.lines = this.lines.filter((l) => l.a > 0);
      this.shake = Math.max(0, this.shake - dt * 58);
      this.flash = Math.max(0, this.flash - dt * 2.6);
      this.zoom += (1 - this.zoom) * Math.min(1, dt * 3.2);
    }
    spawnHoofDust(rate) {
      if (this.rnd() > rate * 3) return;
      for (const rider of [this.atk, this.def]) {
        const x = rider.x * this.cssW - rider.facing * 26;
        const y = this.cssH * 0.875;
        this.puffs.push({
          x: x + (this.rnd() - 0.5) * 16,
          y: y + (this.rnd() - 0.5) * 6,
          vx: -rider.facing * (10 + this.rnd() * 40),
          vy: -6 - this.rnd() * 20,
          r: 6 + this.rnd() * 16,
          life: 0,
          max: 0.8 + this.rnd() * 0.9,
          a: 0.16 + this.rnd() * 0.2
        });
      }
    }
    spawnSpeedLines() {
      const n = 2;
      for (let i = 0; i < n; i++) {
        this.lines.push({
          x: this.rnd() * this.cssW,
          y: this.cssH * (0.18 + this.rnd() * 0.5),
          len: 60 + this.rnd() * 160,
          a: 0.25 + this.rnd() * 0.4
        });
      }
    }
    spawnSparks(x, y, n) {
      for (let i = 0; i < n; i++) {
        const ang = this.rnd() * Math.PI * 2;
        const sp = 120 + this.rnd() * 420;
        this.sparks.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 80, life: 0, max: 0.35 + this.rnd() * 0.5, r: 1 + this.rnd() * 2.4 });
      }
    }
    // ---------------------------------------------------------------- 繪製
    draw() {
      const ctx = this.ctx;
      const w = this.cssW, h = this.cssH, dpr = this.dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#0a0806";
      ctx.fillRect(0, 0, w, h);
      const sx = this.shake > 0 ? (this.rnd() - 0.5) * this.shake : 0;
      const sy = this.shake > 0 ? (this.rnd() - 0.5) * this.shake * 0.6 : 0;
      ctx.save();
      ctx.translate(w / 2 + sx, h / 2 + sy);
      ctx.scale(this.zoom, this.zoom);
      ctx.translate(-w / 2, -h / 2);
      this.drawBackground(ctx, w, h);
      this.drawSpeedLines(ctx, w, h);
      this.drawPuffs(ctx);
      this.drawRider(ctx, this.atk, w, h, 1);
      this.drawRider(ctx, this.def, w, h, -1);
      this.drawSparks(ctx);
      this.drawAtmosphere(ctx, w, h);
      ctx.restore();
      this.drawOverlays(ctx, w, h);
    }
    getBg() {
      if (this.bg) return this.bg;
      const key = "duel_plain";
      const img = this.store.assets?.get?.(key);
      if (!img) console.warn("[render] \u7F3A\u5C11 HD-2D \u8CC7\u7522\uFF1Aduel_plain\uFF0C\u4E00\u9A0E\u8A0E\u80CC\u666F\u4F7F\u7528\u7A0B\u5E8F\u5316\u515C\u5E95");
      this.bg = img ?? buildDuelBackground();
      return this.bg;
    }
    drawBackground(ctx, w, h) {
      const tex = this.getBg();
      const iw = tex.naturalWidth || tex.width || 1600;
      const ih = tex.naturalHeight || tex.height || 900;
      const zoom = 1.05 + 0.03 * Math.sin(this.time * 0.05);
      const scale = Math.max(w / iw, h / ih) * zoom;
      const dw = iw * scale, dh = ih * scale;
      const panX = Math.sin(this.time * 0.03) * w * 8e-3;
      ctx.drawImage(tex, (w - dw) / 2 + panX, (h - dh) / 2, dw, dh);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const g = ctx.createRadialGradient(w * 0.5, h * 0.42, 0, w * 0.5, h * 0.42, Math.max(w, h) * 0.7);
      g.addColorStop(0, "rgba(255,210,150,0.20)");
      g.addColorStop(0.4, "rgba(255,180,110,0.07)");
      g.addColorStop(1, "rgba(255,160,90,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
    drawSpeedLines(ctx, w, h) {
      if (this.lines.length === 0) return;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.strokeStyle = "rgba(255,240,210,0.5)";
      ctx.lineCap = "round";
      for (const l of this.lines) {
        ctx.globalAlpha = l.a * 0.5;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x + l.len, l.y - l.len * 0.06);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawPuffs(ctx) {
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      for (const p of this.puffs) {
        const lf = p.life / p.max;
        ctx.globalAlpha = p.a * (1 - lf) * 0.9;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, "rgba(214,190,148,0.7)");
        g.addColorStop(1, "rgba(190,166,124,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.r, p.r * 0.66, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    drawRider(ctx, rider, w, h, dirSign) {
      const groundY = h * 0.86;
      const targetH = Math.min(h * 0.31, w * 0.36);
      const x = rider.x * w;
      const charging = this.phase === "charge" || this.phase === "impact";
      const gallop = this.phase === "charge" ? 1 : this.phase === "impact" ? 0.75 : this.phase === "recover" ? 0.45 : 0.06;
      const bob = Math.sin(this.time * 2 + dirSign * 2.3) * 1.8 - (charging ? 2.5 : 0);
      const shW = targetH * 0.62;
      ctx.save();
      ctx.globalAlpha = 0.5;
      const sg = ctx.createRadialGradient(x, groundY, 0, x, groundY, shW * 0.55);
      sg.addColorStop(0, "rgba(10,7,5,0.8)");
      sg.addColorStop(1, "rgba(10,7,5,0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(x, groundY + 2, shW * 0.55, targetH * 0.055, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (charging) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.strokeStyle = "rgba(255,238,208,0.32)";
        ctx.lineCap = "round";
        for (let i = 0; i < 5; i++) {
          const yy = groundY - targetH * (0.1 + i * 0.16);
          const len = targetH * (0.22 + this.rnd() * 0.28) * (1 - i * 0.1);
          ctx.lineWidth = Math.max(0.8, targetH * 4e-3);
          ctx.beginPath();
          ctx.moveTo(x - rider.facing * targetH * (0.18 + i * 0.08), yy);
          ctx.lineTo(x - rider.facing * (targetH * 0.18 + len), yy);
          ctx.stroke();
        }
        ctx.restore();
      }
      const tex = this.units.get("duel_rider_a", rider.color, targetH, 0.07);
      if (tex) {
        const lean = (charging ? 0.035 : 0) * rider.facing;
        ctx.save();
        ctx.translate(x, groundY + bob);
        if (rider.facing < 0) ctx.scale(-1, 1);
        ctx.rotate(lean);
        ctx.drawImage(tex.c, -tex.foot, -tex.h, tex.w, tex.h);
        ctx.restore();
        if (charging) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          for (let i = 0; i < 2; i++) {
            const ph = (this.time * 1.9 + i * 0.5) % 1;
            ctx.globalAlpha = (1 - ph) * 0.28;
            const rr = targetH * (0.06 + ph * 0.14);
            ctx.drawImage(this.dustSprite, x - rider.facing * targetH * 0.18 - rr, groundY - rr * 0.7, rr * 2, rr * 1.4);
          }
          ctx.restore();
        }
        return;
      }
      drawHorseman(ctx, x, groundY + bob, {
        facing: rider.facing,
        s: targetH / 1.62,
        t: this.time + dirSign * 5,
        gallop,
        color: rider.color,
        accent: rider.accent,
        rim: 1,
        weapon: "glaive"
      });
    }
    drawSparks(ctx) {
      if (this.sparks.length === 0) return;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const s of this.sparks) {
        const lf = 1 - s.life / s.max;
        ctx.globalAlpha = lf;
        ctx.fillStyle = "rgba(255," + Math.round(180 + 70 * lf) + "," + Math.round(90 + 60 * lf) + ",0.95)";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (0.5 + lf), 0, Math.PI * 2);
        ctx.fill();
      }
      if (this.flash > 0.05) {
        const g = ctx.createRadialGradient(this.cssW * 0.5, this.cssH * 0.52, 0, this.cssW * 0.5, this.cssH * 0.52, Math.min(this.cssW, this.cssH) * 0.22);
        g.addColorStop(0, "rgba(255,250,225," + this.flash * 0.9 + ")");
        g.addColorStop(0.3, "rgba(255,220,150," + this.flash * 0.35 + ")");
        g.addColorStop(1, "rgba(255,200,120,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, this.cssW, this.cssH);
      }
      ctx.restore();
    }
    drawAtmosphere(ctx, w, h) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 16; i++) {
        const t = (this.time * 0.06 + i / 16) % 1;
        const x = i * 137.5 % w + Math.sin(this.time * 0.8 + i) * 22;
        const y = h * (0.75 - t * 0.55);
        ctx.globalAlpha = (1 - t) * 0.35;
        ctx.fillStyle = "rgba(255,220,160,0.8)";
        ctx.beginPath();
        ctx.arc(x, y, 1.2 + i % 3 * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    drawOverlays(ctx, w, h) {
      const dpr = this.dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.save();
      ctx.globalCompositeOperation = "soft-light";
      ctx.globalAlpha = 0.55;
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "rgba(255,190,110,0.40)");
      g.addColorStop(0.5, "rgba(255,226,180,0.06)");
      g.addColorStop(1, "rgba(18,48,58,0.32)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      const v = ctx.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(5,4,4,0.68)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.globalAlpha = 0.045;
      ctx.globalCompositeOperation = "overlay";
      const pat = ctx.createPattern(this.grainTex, "repeat");
      if (pat) {
        ctx.translate(this.time * 39 % 256, this.time * 63 % 256);
        ctx.fillStyle = pat;
        ctx.fillRect(-256, -256, w + 512, h + 512);
      }
      ctx.restore();
    }
    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      cancelAnimationFrame(this.raf);
      this.units.destroy();
      this.ro?.disconnect();
      window.removeEventListener("resize", this.onResize);
    }
  };
  function buildGrain2(size) {
    const c = createCanvas(size, size);
    const ctx = ctx2d(c);
    const img = ctx.createImageData(size, size);
    const d = img.data;
    const rnd = mulberry32(2718);
    for (let i = 0; i < size * size; i++) {
      const v = Math.floor(128 + (rnd() - 0.5) * 220);
      d[i * 4] = v;
      d[i * 4 + 1] = v;
      d[i * 4 + 2] = v;
      d[i * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }
  function createDuelView(canvas2, store) {
    return new DuelViewImpl(canvas2, store);
  }

  // app/src/render/dev.ts
  var params = new URLSearchParams(location.search);
  var force2D = params.get("nogl") === "1";
  if (force2D) window.__ROTK_FORCE_2D = true;
  var startMode = params.get("mode") || "world";
  var canvas = document.getElementById("stage");
  var hud = document.getElementById("hud");
  var fpsEl = document.getElementById("fps");
  var hintEl = document.getElementById("hint");
  function byName(name) {
    return GAME_DATA.officers.find((o) => o.name === name);
  }
  async function injectDemoUnits(assets) {
    const mk = async (kind) => {
      const S = 1024;
      const c = document.createElement("canvas");
      c.width = S;
      c.height = S;
      const ctx = c.getContext("2d");
      ctx.clearRect(0, 0, S, S);
      const dark = "rgba(40,34,28,1)";
      const mid = "rgba(150,140,120,1)";
      const steel = "rgba(170,180,190,1)";
      const frame = (fn) => {
        fn();
      };
      if (kind === "cavalry" || kind === "general" || kind === "rider") {
        const gy = 980, h = kind === "general" || kind === "rider" ? 760 : 620;
        ctx.strokeStyle = dark;
        ctx.lineCap = "round";
        ctx.lineWidth = 34;
        for (const lx of [-190, -120, 120, 190]) {
          ctx.beginPath();
          ctx.moveTo(512 + lx, gy - h * 0.42);
          ctx.quadraticCurveTo(512 + lx + (lx > 0 ? 40 : -40), gy - h * 0.2, 512 + lx + (lx > 0 ? 70 : -70), gy);
          ctx.stroke();
        }
        ctx.fillStyle = dark;
        ctx.beginPath();
        ctx.ellipse(512, gy - h * 0.55, 260, 110, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(700, gy - h * 0.6);
        ctx.quadraticCurveTo(830, gy - h * 0.85, 860, gy - h * 0.95);
        ctx.lineTo(930, gy - h * 0.9);
        ctx.quadraticCurveTo(880, gy - h * 0.68, 760, gy - h * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(860, gy - h * 0.96);
        ctx.quadraticCurveTo(960, gy - h * 0.98, 985, gy - h * 0.86);
        ctx.lineTo(950, gy - h * 0.78);
        ctx.quadraticCurveTo(900, gy - h * 0.82, 860, gy - h * 0.86);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = dark;
        ctx.lineWidth = 26;
        ctx.beginPath();
        ctx.moveTo(260, gy - h * 0.62);
        ctx.quadraticCurveTo(160, gy - h * 0.55, 120, gy - h * 0.28);
        ctx.stroke();
        ctx.fillStyle = mid;
        ctx.beginPath();
        ctx.moveTo(470, gy - h * 0.64);
        ctx.lineTo(610, gy - h * 0.64);
        ctx.lineTo(628, gy - h * 0.92);
        ctx.lineTo(470, gy - h * 0.96);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(556, gy - h * 1.02, 48, 0, Math.PI * 2);
        ctx.fillStyle = dark;
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(556, gy - h * 1.06, 68, 38, 0, Math.PI, Math.PI * 2);
        ctx.fillStyle = steel;
        ctx.fill();
        ctx.fillStyle = "rgba(120,120,120,0.9)";
        ctx.beginPath();
        ctx.moveTo(470, gy - h * 0.92);
        ctx.quadraticCurveTo(370, gy - h * 0.85, 330, gy - h * 0.55);
        ctx.lineTo(455, gy - h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = dark;
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(640, gy - h * 1.25);
        ctx.lineTo(480, gy - h * 0.6);
        ctx.stroke();
        ctx.fillStyle = steel;
        ctx.beginPath();
        ctx.moveTo(645, gy - h * 1.28);
        ctx.lineTo(690, gy - h * 1.16);
        ctx.lineTo(620, gy - h * 1.14);
        ctx.closePath();
        ctx.fill();
      } else if (kind === "banner") {
        const gy = 990;
        ctx.strokeStyle = "#3a2a18";
        ctx.lineWidth = 20;
        ctx.beginPath();
        ctx.moveTo(500, gy);
        ctx.lineTo(500, 120);
        ctx.stroke();
        ctx.fillStyle = mid;
        ctx.beginPath();
        ctx.moveTo(500, 150);
        ctx.quadraticCurveTo(720, 140, 830, 240);
        ctx.quadraticCurveTo(700, 360, 500, 430);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = steel;
        ctx.beginPath();
        ctx.arc(660, 290, 52, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const gy = 985;
        const hh = 700;
        const cx = 500;
        ctx.strokeStyle = dark;
        ctx.lineCap = "round";
        ctx.lineWidth = 56;
        ctx.beginPath();
        ctx.moveTo(cx - 10, gy - hh * 0.36);
        ctx.lineTo(cx - 46, gy);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + 20, gy - hh * 0.36);
        ctx.lineTo(cx + 60, gy);
        ctx.stroke();
        ctx.fillStyle = dark;
        ctx.beginPath();
        ctx.ellipse(cx - 46, gy - 14, 58, 26, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx + 60, gy - 14, 58, 26, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - 120, gy - hh * 0.36);
        ctx.lineTo(cx + 120, gy - hh * 0.36);
        ctx.lineTo(cx + 92, gy - hh * 0.72);
        ctx.lineTo(cx - 92, gy - hh * 0.74);
        ctx.closePath();
        ctx.fillStyle = mid;
        ctx.fill();
        ctx.strokeStyle = "rgba(70,60,48,0.65)";
        ctx.lineWidth = 10;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.moveTo(cx - 105, gy - hh * (0.44 + i * 0.09));
          ctx.lineTo(cx + 105, gy - hh * (0.44 + i * 0.09));
          ctx.stroke();
        }
        ctx.fillStyle = steel;
        ctx.beginPath();
        ctx.ellipse(cx - 112, gy - hh * 0.68, 54, 38, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx + 112, gy - hh * 0.68, 54, 38, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = mid;
        ctx.lineWidth = 46;
        ctx.beginPath();
        ctx.moveTo(cx + 100, gy - hh * 0.64);
        ctx.lineTo(cx + 170, gy - hh * 0.42);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, gy - hh * 0.8, 62, 0, Math.PI * 2);
        ctx.fillStyle = dark;
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx, gy - hh * 0.84, 88, 52, 0, Math.PI, Math.PI * 2);
        ctx.fillStyle = steel;
        ctx.fill();
        ctx.fillStyle = "rgba(50,40,30,1)";
        ctx.beginPath();
        ctx.ellipse(cx, gy - hh * 0.82, 100, 22, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = steel;
        ctx.lineWidth = 20;
        ctx.beginPath();
        ctx.moveTo(cx, gy - hh * 0.9);
        ctx.quadraticCurveTo(cx - 70, gy - hh * 0.98, cx - 140, gy - hh * 1);
        ctx.stroke();
        if (kind === "archer") {
          ctx.strokeStyle = "#6a4a28";
          ctx.lineWidth = 22;
          ctx.beginPath();
          ctx.moveTo(cx + 30, gy - hh * 1);
          ctx.quadraticCurveTo(cx + 250, gy - hh * 0.72, cx + 30, gy - hh * 0.36);
          ctx.stroke();
          ctx.strokeStyle = steel;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(cx + 30, gy - hh * 1);
          ctx.lineTo(cx + 30, gy - hh * 0.36);
          ctx.stroke();
        } else {
          ctx.strokeStyle = dark;
          ctx.lineWidth = 20;
          ctx.beginPath();
          ctx.moveTo(cx + 190, gy - hh * 1.28);
          ctx.lineTo(cx - 60, gy - hh * 0.08);
          ctx.stroke();
          ctx.fillStyle = steel;
          ctx.beginPath();
          ctx.moveTo(cx + 195, gy - hh * 1.31);
          ctx.lineTo(cx + 250, gy - hh * 1.14);
          ctx.lineTo(cx + 150, gy - hh * 1.13);
          ctx.closePath();
          ctx.fill();
        }
      }
      const img = new Image();
      img.src = c.toDataURL("image/png");
      await img.decode();
      return img;
    };
    const kinds = [
      ["unit_infantry_a", "infantry"],
      ["unit_infantry_b", "infantry"],
      ["unit_archer_a", "archer"],
      ["unit_cavalry_a", "cavalry"],
      ["unit_general_a", "general"],
      ["duel_rider_a", "rider"]
    ];
    for (const [key, kind] of kinds) {
      assets.images[key] = await mk(kind);
    }
    console.warn("[dev] \u5DF2\u6CE8\u5165\u5408\u6210\u5175\u7A2E\u7CBE\u9748\uFF08?units=demo\uFF09");
  }
  async function main() {
    const assets = await loadAssets();
    if (params.get("units") === "demo") await injectDemoUnits(assets);
    const store = new Store(GAME_DATA, assets);
    const state = mockState(GAME_DATA, 1, "\u5289\u5099");
    const c = (id) => state.cities[id];
    const p = (id) => ({ x: c(id).x, y: c(id).y });
    const march = (from, to, t = 0.45) => {
      const a = p(from), b = p(to);
      return [a, { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }, b];
    };
    state.armies = [
      {
        id: "a-caocao",
        faction: "\u66F9\u64CD",
        officerIds: [],
        troops: 8200,
        gold: 0,
        rice: 0,
        x: c(7).x + (c(6).x - c(7).x) * 0.45,
        y: c(7).y + (c(6).y - c(7).y) * 0.45,
        fromCity: 7,
        targetCity: 6,
        path: march(7, 6),
        pathIndex: 1,
        movement: 0,
        state: "marching",
        supplyDays: 30
      },
      {
        id: "a-sunjian",
        faction: "\u5B6B\u5805",
        officerIds: [],
        troops: 6400,
        gold: 0,
        rice: 0,
        x: c(11).x + (c(9).x - c(11).x) * 0.55,
        y: c(11).y + (c(9).y - c(11).y) * 0.55,
        fromCity: 11,
        targetCity: 9,
        path: march(11, 9),
        pathIndex: 1,
        movement: 0,
        state: "marching",
        supplyDays: 24
      },
      {
        id: "a-yuanshao",
        faction: "\u8881\u7D39",
        officerIds: [],
        troops: 11e3,
        gold: 0,
        rice: 0,
        x: c(4).x + (c(5).x - c(4).x) * 0.35,
        y: c(4).y + (c(5).y - c(4).y) * 0.35,
        fromCity: 4,
        targetCity: 5,
        path: march(4, 5),
        pathIndex: 1,
        movement: 0,
        state: "marching",
        supplyDays: 40
      }
    ];
    state.selectedCity = Object.keys(state.cities).map(Number).find((id) => state.cities[id].faction === "\u5289\u5099") ?? null;
    store.setState(state);
    let mode = "world";
    let world = null;
    let battle = null;
    let duel = null;
    let timer = null;
    let timerIdx = 0;
    const clearTimer = () => {
      if (timer != null) {
        window.clearInterval(timer);
        timer = null;
      }
    };
    const battleState = {
      id: "demo-battle",
      round: 1,
      maxRounds: 30,
      terrain: "plain",
      attacker: { faction: "\u5289\u5099", officers: [], troops: 12e3, morale: 74, formation: "fishscale", isAttacker: true, cityId: 6 },
      defender: { faction: "\u66F9\u64CD", officers: [], troops: 9800, morale: 62, formation: "square", isAttacker: false, cityId: 6 },
      log: [],
      finished: false
    };
    const duelState = {
      attackerOfficer: byName("\u95DC\u7FBD")?.id ?? 1,
      defenderOfficer: byName("\u5442\u5E03")?.id ?? 2,
      attackerHp: 100,
      defenderHp: 100,
      round: 1,
      log: [],
      finished: false,
      manual: false
    };
    const battleEvents = [
      { type: "tactic", data: { tactic: "fire", name: "\u706B\u8A08", side: "defender" } },
      { type: "clash" },
      { type: "damage", data: { amount: 640, side: "defender" } },
      { type: "tactic", data: { tactic: "arrow", name: "\u7BAD\u96E8", side: "defender" } },
      { type: "damage", data: { amount: 380, side: "attacker" } },
      { type: "tactic", data: { tactic: "rockslide", name: "\u843D\u77F3", side: "attacker" } },
      { type: "clash" }
    ];
    function setMode(next) {
      if (next === mode && (world || battle || duel)) return;
      clearTimer();
      world?.destroy();
      battle?.destroy();
      duel?.destroy();
      world = null;
      battle = null;
      duel = null;
      mode = next;
      document.body.dataset.mode = mode;
      const btn = (id) => document.getElementById(id);
      btn("btn-world")?.classList.toggle("on", mode === "world");
      btn("btn-battle")?.classList.toggle("on", mode === "battle");
      btn("btn-duel")?.classList.toggle("on", mode === "duel");
      if (mode === "world") {
        world = createWorldRenderer(canvas, store);
        world.setState();
        hintEl.textContent = "\u62D6\u62FD\u5E73\u79FB \xB7 \u6EFE\u8F2A/\u96D9\u6307\u7E2E\u653E \xB7 \u9EDE\u57CE\u9078\u4E2D \xB7 \u300C\u756B\u884C\u8ECD\u8DEF\u7DDA\u300D\u5F8C\u9EDE\u64CA\u52A0\u8DEF\u5F91\uFF0CEnter \u5B8C\u6210 / Esc \u53D6\u6D88";
      } else if (mode === "battle") {
        battle = createBattleView(canvas, store);
        battle.setBattle(battleState);
        hintEl.textContent = "\u6230\u9B25\u6F14\u793A\uFF1A\u706B\u8A08 / \u7BAD\u96E8 / \u4EA4\u6230 / \u50B7\u5BB3\u98C4\u5B57 / \u9707\u5C4F\uFF08\u6BCF 2.2s \u89F8\u767C\u4E00\u500B\u4E8B\u4EF6\uFF09";
        timerIdx = 0;
        battleEvents.slice(0, 1).forEach((e) => battle.playEvent(e));
        timer = window.setInterval(() => {
          timerIdx = (timerIdx + 1) % battleEvents.length;
          battle?.playEvent(battleEvents[timerIdx]);
        }, 2200);
      } else {
        duel = createDuelView(canvas, store);
        duel.setDuel(duelState);
        hintEl.textContent = "\u4E00\u9A0E\u8A0E\u6F14\u793A\uFF1A\u5165\u5834 \u2192 \u5C0D\u885D \u2192 \u4EA4\u92D2\u706B\u82B1 \u2192 \u56DE\u5230\u539F\u4F4D\uFF08\u6BCF 3.5s \u81EA\u52D5\u885D\u92D2\uFF09";
        timer = window.setInterval(() => {
          duel?.playEvent?.({ type: "clash" });
        }, 3500);
      }
    }
    document.getElementById("btn-world").addEventListener("click", () => setMode("world"));
    document.getElementById("btn-battle").addEventListener("click", () => setMode("battle"));
    document.getElementById("btn-duel").addEventListener("click", () => setMode("duel"));
    document.getElementById("btn-path").addEventListener("click", () => {
      if (mode !== "world" || !world) return;
      world.beginPath();
      hintEl.textContent = "\u884C\u8ECD\u8DEF\u7DDA\u7E6A\u88FD\u4E2D\uFF1A\u9EDE\u64CA\u6DFB\u52A0\u822A\u9EDE\uFF0CEnter \u5B8C\u6210\uFF0CEsc \u53D6\u6D88\uFF08\u5B8C\u6210\u5F8C\u8DEF\u7DDA\u6703\u56DE\u50B3\u5230 window.__DEV.lastPath\uFF09";
    });
    document.getElementById("btn-focus").addEventListener("click", () => {
      if (!world) return;
      const st = store.state;
      const ids = Object.keys(st.cities).map(Number).filter((id) => st.cities[id].faction === st.playerFaction);
      if (ids.length) world.focusCity(ids[Math.floor(Math.random() * ids.length)]);
    });
    document.getElementById("btn-zoom").addEventListener("click", () => {
      world?.zoomBy(1.25);
    });
    canvas.addEventListener("rotk:pathend", (e) => {
      const pts = e.detail?.points ?? [];
      window.__DEV.lastPath = pts;
      hintEl.textContent = "\u884C\u8ECD\u8DEF\u7DDA\u5B8C\u6210\uFF1A" + pts.length + " \u500B\u822A\u9EDE\uFF08window.__DEV.lastPath \u53EF\u53D6\u5F97\uFF09";
      console.log("[dev] path", JSON.stringify(pts));
    });
    canvas.addEventListener("rotk:cityclick", (e) => {
      const id = e.detail?.cityId;
      if (id != null) {
        const c2 = store.state.cities[id];
        if (c2) {
          hintEl.textContent = "\u9EDE\u64CA\u57CE\u6C60\uFF1A" + c2.name + "\uFF08" + (c2.faction ?? "\u7A7A\u57CE") + "\uFF09\xB7 \u5175\u529B " + c2.troops;
        }
      }
    });
    window.__DEV = {
      store,
      get renderer() {
        return world;
      },
      get battle() {
        return battle;
      },
      get duel() {
        return duel;
      },
      setMode,
      lastPath: [],
      dumpMap: (n) => world?.debugMapURL ? world.debugMapURL(n) : "",
      info: () => ({
        mode,
        assets: Object.keys(assets.images).length,
        forced2D: force2D,
        debug: world?.debug ?? null
      })
    };
    let frames = 0, last = performance.now();
    const tick = (now) => {
      frames++;
      if (now - last > 500) {
        const fps = Math.round(frames * 1e3 / (now - last));
        frames = 0;
        last = now;
        const dbg = world?.debug;
        fpsEl.textContent = fps + " fps" + (dbg ? " \xB7 post " + (dbg.post ? "WebGL2" : "2D") + " \xB7 dpr " + (dbg.dpr ?? 1).toFixed(2) : "");
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    setMode(startMode);
  }
  main().catch((err) => {
    console.error(err);
    document.body.innerHTML = '<pre style="color:#f99;padding:24px;white-space:pre-wrap">' + String(err && err.stack || err) + "</pre>";
  });
})();
