(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // app/src/data/game-data.json
  var game_data_default = { cities: [{ id: 1, name: "\u8944\u5E73", region: "\u5E7D\u5DDE", x: 0.899, y: 0.047, neighbors: [2, 5, 4] }, { id: 2, name: "\u858A\u7E23", region: "\u5E7D\u5DDE", x: 0.733, y: 0.065, neighbors: [3, 1, 4] }, { id: 3, name: "\u4EE3\u7E23", region: "\u5E7D\u5DDE", x: 0.606, y: 0.115, neighbors: [13, 4, 2] }, { id: 4, name: "\u4FE1\u90FD", region: "\u5180\u5DDE", x: 0.668, y: 0.222, neighbors: [7, 5, 3] }, { id: 5, name: "\u81E8\u6DC4", region: "\u9752\u5DDE", x: 0.775, y: 0.248, neighbors: [4, 6, 7] }, { id: 6, name: "\u4E0B\u90B3", region: "\u5F90\u5DDE", x: 0.797, y: 0.365, neighbors: [5, 9, 8] }, { id: 7, name: "\u6FEE\u967D", region: "\u5157\u5DDE", x: 0.657, y: 0.289, neighbors: [4, 24, 5] }, { id: 8, name: "\u5EFA\u696D", region: "\u63DA\u5DDE", x: 0.881, y: 0.494, neighbors: [9, 10, 6] }, { id: 9, name: "\u58FD\u6625", region: "\u63DA\u5DDE", x: 0.747, y: 0.482, neighbors: [15, 6, 8] }, { id: 10, name: "\u5EFA\u5B89", region: "\u63DA\u5DDE", x: 0.842, y: 0.628, neighbors: [11, 8, 9] }, { id: 11, name: "\u5357\u660C", region: "\u63DA\u5DDE", x: 0.724, y: 0.618, neighbors: [10, 17, 9] }, { id: 12, name: "\u756A\u79BA", region: "\u4EA4\u5DDE", x: 0.697, y: 0.782, neighbors: [19, 11, 10] }, { id: 13, name: "\u6649\u967D", region: "\u5E76\u5DDE", x: 0.518, y: 0.163, neighbors: [21, 3, 14] }, { id: 14, name: "\u6D1B\u967D", region: "\u53F8\u96B8", x: 0.529, y: 0.311, neighbors: [24, 21, 22] }, { id: 15, name: "\u5B89\u57CE", region: "\u8C6B\u5DDE(\u63A8\u5B9A)", x: 0.627, y: 0.462, neighbors: [17, 24, 16] }, { id: 16, name: "\u65B0\u91CE", region: "\u834A\u5DDE", x: 0.518, y: 0.467, neighbors: [26, 15, 18] }, { id: 17, name: "\u6C5F\u590F", region: "\u834A\u5DDE", x: 0.609, y: 0.551, neighbors: [15, 18, 16] }, { id: 18, name: "\u6C5F\u9675", region: "\u834A\u5DDE", x: 0.512, y: 0.587, neighbors: [26, 17, 16] }, { id: 19, name: "\u81E8\u6E58", region: "\u834A\u5DDE", x: 0.583, y: 0.69, neighbors: [18, 17, 12] }, { id: 20, name: "\u5408\u6D66", region: "\u4EA4\u5DDE", x: 0.466, y: 0.8, neighbors: [28, 19, 18] }, { id: 21, name: "\u5E73\u967D", region: "\u5E76\u5DDE", x: 0.492, y: 0.231, neighbors: [13, 22, 14] }, { id: 22, name: "\u81E8\u6649", region: "\u53F8\u96B8", x: 0.424, y: 0.284, neighbors: [23, 21, 14] }, { id: 23, name: "\u9577\u5B89", region: "\u53F8\u96B8", x: 0.371, y: 0.339, neighbors: [22, 25, 31] }, { id: 24, name: "\u8A31\u660C", region: "\u8C6B\u5DDE", x: 0.593, y: 0.364, neighbors: [14, 7, 15] }, { id: 25, name: "\u897F\u57CE", region: "\u834A\u5DDE", x: 0.364, y: 0.442, neighbors: [23, 27, 31] }, { id: 26, name: "\u8944\u967D", region: "\u834A\u5DDE", x: 0.464, y: 0.51, neighbors: [16, 27, 18] }, { id: 27, name: "\u6C38\u5B89", region: "\u834A\u5DDE", x: 0.389, y: 0.549, neighbors: [26, 25, 18] }, { id: 28, name: "\u4E14\u862D", region: "\u76CA\u5DDE", x: 0.329, y: 0.725, neighbors: [32, 33, 20] }, { id: 29, name: "\u9F8D\u7DE8", region: "\u4EA4\u5DDE", x: 0.247, y: 0.917, neighbors: [33, 28, 40] }, { id: 30, name: "\u81E8\u6D87", region: "\u6DBC\u5DDE", x: 0.298, y: 0.217, neighbors: [23, 22, 36] }, { id: 31, name: "\u6F22\u4E2D", region: "\u76CA\u5DDE", x: 0.265, y: 0.379, neighbors: [23, 25, 30] }, { id: 32, name: "\u6C5F\u5DDE", region: "\u76CA\u5DDE", x: 0.265, y: 0.592, neighbors: [27, 28, 25] }, { id: 33, name: "\u5B9B\u6EAB", region: "\u76CA\u5DDE", x: 0.197, y: 0.805, neighbors: [29, 39, 40] }, { id: 34, name: "\u59D1\u81E7", region: "\u6DBC\u5DDE", x: 0.067, y: 0.063, neighbors: [35, 36, 30] }, { id: 35, name: "\u897F\u90FD", region: "\u6DBC\u5DDE", x: 0.048, y: 0.174, neighbors: [36, 34, 30] }, { id: 36, name: "\u8944\u6B66", region: "\u6DBC\u5DDE", x: 0.138, y: 0.234, neighbors: [35, 30, 34] }, { id: 37, name: "\u6210\u90FD", region: "\u76CA\u5DDE", x: 0.089, y: 0.474, neighbors: [38, 31, 32] }, { id: 38, name: "\u6B66\u967D", region: "\u76CA\u5DDE", x: 0.079, y: 0.536, neighbors: [37, 39, 32] }, { id: 39, name: "\u96F2\u5357", region: "\u76CA\u5DDE", x: 0.09, y: 0.717, neighbors: [40, 33, 38] }, { id: 40, name: "\u4E0D\u97CB", region: "\u76CA\u5DDE", x: 0.056, y: 0.819, neighbors: [39, 33, 29] }], villages: [{ x: 0.237, y: 0.169 }, { x: 0.709, y: 0.384 }, { x: 0.209, y: 0.458 }, { x: 0.434, y: 0.666 }, { x: 0.808, y: 0.746 }, { x: 0.127, y: 0.838 }], factions: [{ name: "\u516C\u5B6B\u74DA", color: "#556774", accent: "#b9cad6" }, { name: "\u5289\u5099", color: "#3f8f5f", accent: "#9fd6b4" }, { name: "\u5289\u7109", color: "#8b2e2e", accent: "#e3adad" }, { name: "\u5289\u8868", color: "#2b7a8c", accent: "#9fd6e2" }, { name: "\u58EB\u71EE", color: "#17796a", accent: "#a3dbd0" }, { name: "\u5B54\u878D", color: "#2e86c1", accent: "#b1d7f2" }, { name: "\u5B6B\u5805", color: "#b23a2f", accent: "#eba79c" }, { name: "\u5F35\u9B6F", color: "#7d3c98", accent: "#d4b3e6" }, { name: "\u66F9\u64CD", color: "#3a5f9e", accent: "#9db9ea" }, { name: "\u738B\u6717", color: "#1f8a78", accent: "#a3e2d6" }, { name: "\u8463\u5353", color: "#5e3a72", accent: "#bda6cf" }, { name: "\u8881\u7D39", color: "#a9892f", accent: "#ead9a0" }, { name: "\u8881\u8853", color: "#b7950b", accent: "#f2dd97" }, { name: "\u9676\u8B19", color: "#8a5a2b", accent: "#e2c3a0" }, { name: "\u99AC\u9A30", color: "#a85a24", accent: "#eec09f" }, { name: "\u5289\u748B", color: "#7d6608", accent: "#dfce8d" }, { name: "\u5B6B\u6B0A", color: "#c0392b", accent: "#f0a396" }], officers: [{ id: 1, name: "\u4F0A\u7C4D", kana: "\u30A4\u30BB\u30AD", stats: { stamina: 46, might: 25, intellect: 90, virtue: 77, loyalty: 76 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: {} }, { id: 2, name: "\u5C39\u6977", kana: "\u30A4\u30F3\u30AB\u30A4", stats: { stamina: 63, might: 60, intellect: 48, virtue: 51, loyalty: 66 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 3 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 3, name: "\u4E8E\u7981", kana: "\u30A6\u30AD\u30F3", stats: { stamina: 92, might: 95, intellect: 48, virtue: 58, loyalty: 91 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 22 } }, manual: {} }, { id: 4, name: "\u8881\u7199", kana: "\u30A8\u30F3\u30AD", stats: { stamina: 67, might: 75, intellect: 51, virtue: 61, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 2 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 5, name: "\u8881\u7D39", kana: "\u30A8\u30F3\u30B7\u30E7\u30A6", stats: { stamina: 65, might: 50, intellect: 68, virtue: 59, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 4 }, "2": { kind: "lord", faction: null, city: 1 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 65, might: 50, intel: 88, virt: 59, bunkan: 170, bukan: 110 } }, { id: 6, name: "\u8881\u5C1A", kana: "\u30A8\u30F3\u30B7\u30E7\u30A6", stats: { stamina: 78, might: 80, intellect: 71, virtue: 60, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 2 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 7, name: "\u8881\u8B5A", kana: "\u30A8\u30F3\u30BF\u30F3", stats: { stamina: 80, might: 71, intellect: 31, virtue: 43, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 8, name: "\u95BB\u5703", kana: "\u30A8\u30F3\u30DB", stats: { stamina: 54, might: 34, intellect: 80, virtue: 58, loyalty: 70 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 36 } }, manual: {} }, { id: 9, name: "\u738B\u6977", kana: "\u30AA\u30A6\u30AB\u30A4", stats: { stamina: 62, might: 61, intellect: 88, virtue: 75, loyalty: 76 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 9 } }, manual: {} }, { id: 10, name: "\u738B\u7CB2", kana: "\u30AA\u30A6\u30B5\u30F3", stats: { stamina: 61, might: 39, intellect: 91, virtue: 50, loyalty: 52 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 } }, manual: {} }, { id: 11, name: "\u738B\u4FEE", kana: "\u30AA\u30A6\u30B7\u30E5\u30A6", stats: { stamina: 52, might: 42, intellect: 77, virtue: 70, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 } }, manual: {} }, { id: 12, name: "\u738B\u5FE0", kana: "\u30AA\u30A6\u30C1\u30E5\u30A6", stats: { stamina: 72, might: 81, intellect: 54, virtue: 60, loyalty: 63 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 13, name: "\u738B\u5E73", kana: "\u30AA\u30A6\u30D8\u30A4", stats: { stamina: 85, might: 89, intellect: 65, virtue: 70, loyalty: 65 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 28 } }, manual: {} }, { id: 14, name: "\u738B\u752B", kana: "\u30AA\u30A6\u30DB", stats: { stamina: 72, might: 58, intellect: 79, virtue: 76, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 25 } }, manual: {} }, { id: 15, name: "\u738B\u7D2F", kana: "\u30AA\u30A6\u30EB\u30A4", stats: { stamina: 62, might: 30, intellect: 74, virtue: 75, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 32 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 16, name: "\u84AF\u8D8A", kana: "\u30AB\u30A4\u30A8\u30C4", stats: { stamina: 53, might: 47, intellect: 85, virtue: 61, loyalty: 70 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 17, name: "\u84AF\u826F", kana: "\u30AB\u30A4\u30EA\u30E7\u30A6", stats: { stamina: 60, might: 57, intellect: 89, virtue: 72, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "wild", faction: null, city: 16 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 17 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 18, name: "\u8CC8\u83EF", kana: "\u30AB\u30AB", stats: { stamina: 72, might: 73, intellect: 53, virtue: 63, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 20 } }, manual: {} }, { id: 19, name: "\u83EF\u6B46", kana: "\u30AB\u30AD\u30F3", stats: { stamina: 66, might: 55, intellect: 78, virtue: 88, loyalty: 31 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 } }, manual: {} }, { id: 20, name: "\u8CC8\u8A61", kana: "\u30AB\u30AF", stats: { stamina: 70, might: 27, intellect: 118, virtue: 65, loyalty: 71 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 } }, manual: { sta: 70, might: 27, intel: 118, virt: 65, bunkan: 130, bukan: 40 } }, { id: 21, name: "\u90ED\u5716", kana: "\u30AB\u30AF\u30C8", stats: { stamina: 48, might: 46, intellect: 83, virtue: 42, loyalty: 56 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 3 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 22, name: "\u90ED\u5609", kana: "\u30AB\u30AB", stats: { stamina: 45, might: 39, intellect: 128, virtue: 73, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 23, name: "\u9102\u7165", kana: "\u30AC\u30AF\u30AB\u30F3", stats: { stamina: 87, might: 91, intellect: 37, virtue: 70, loyalty: 64 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 32 }, "3": { kind: "wild", faction: null, city: 39 } }, manual: {} }, { id: 24, name: "\u90ED\u6C5C", kana: "\u30AB\u30AF\u30B7", stats: { stamina: 76, might: 78, intellect: 41, virtue: 39, loyalty: 52 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 23 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 25, name: "\u6A02\u9032", kana: "\u30AC\u30AF\u30B7\u30F3", stats: { stamina: 85, might: 92, intellect: 54, virtue: 66, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {} }, { id: 26, name: "\u90ED\u6DEE", kana: "\u30AB\u30AF\u30EF\u30A4", stats: { stamina: 71, might: 75, intellect: 90, virtue: 86, loyalty: 92 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: {} }, { id: 27, name: "\u590F\u4FAF\u6DF5", kana: "\u30AB\u30B3\u30A6\u30A8\u30F3", stats: { stamina: 88, might: 89, intellect: 46, virtue: 76, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: {} }, { id: 28, name: "\u590F\u4FAF\u60C7", kana: "\u30AB\u30B3\u30A6\u30C8\u30F3", stats: { stamina: 95, might: 109, intellect: 61, virtue: 77, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 } }, manual: { sta: 95, might: 109, intel: 61, virt: 77, bunkan: 50, bukan: 130 } }, { id: 29, name: "\u590F\u4FAF\u9738", kana: "\u30AB\u30B3\u30A6\u30CF", stats: { stamina: 80, might: 82, intellect: 77, virtue: 73, loyalty: 62 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: {} }, { id: 30, name: "\u590F\u4FAF\u862D", kana: "\u30AB\u30B3\u30A6\u30E9\u30F3", stats: { stamina: 72, might: 73, intellect: 59, virtue: 56, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 24 } }, manual: {} }, { id: 31, name: "\u83EF\u96C4", kana: "\u30AB\u30E6\u30A6", stats: { stamina: 110, might: 98, intellect: 42, virtue: 65, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 22 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 32, name: "\u95DC\u7FBD", kana: "\u30AB\u30F3\u30A6", stats: { stamina: 126, might: 130, intellect: 89, virtue: 95, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u5099", city: 3 }, "2": { kind: "subordinate", faction: "\u5289\u5099", city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 16 } }, manual: { sta: 127, might: 130, intel: 89, virt: 95, bunkan: 40, bukan: 40 } }, { id: 33, name: "\u95DC\u5E73", kana: "\u30AB\u30F3\u30DA\u30A4", stats: { stamina: 89, might: 96, intellect: 75, virtue: 89, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 16 } }, manual: {} }, { id: 34, name: "\u97D3\u7384", kana: "\u30AB\u30F3\u30B2\u30F3", stats: { stamina: 65, might: 31, intellect: 52, virtue: 26, loyalty: 42 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 18 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 35, name: "\u97D3\u9042", kana: "\u30AB\u30F3\u30B9\u30A4", stats: { stamina: 87, might: 80, intellect: 76, virtue: 79, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 36, name: "\u95DE\u6FA4", kana: "\u30AB\u30F3\u30BF\u30AF", stats: { stamina: 76, might: 44, intellect: 92, virtue: 90, loyalty: 93 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {} }, { id: 37, name: "\u97D3\u7576", kana: "\u30AB\u30F3\u30C8\u30A6", stats: { stamina: 98, might: 87, intellect: 77, virtue: 82, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 38, name: "\u7518\u5BE7", kana: "\u30AB\u30F3\u30CD\u30A4", stats: { stamina: 108, might: 118, intellect: 94, virtue: 65, loyalty: 94 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 18 } }, manual: {} }, { id: 39, name: "\u7C21\u96CD", kana: "\u30AB\u30F3\u30E8\u30A6", stats: { stamina: 76, might: 65, intellect: 85, virtue: 87, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 28 } }, manual: {} }, { id: 40, name: "\u984F\u826F", kana: "\u30AC\u30F3\u30EA\u30E7\u30A6", stats: { stamina: 112, might: 118, intellect: 51, virtue: 64, loyalty: 91 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 41, name: "\u9B4F\u5EF6", kana: "\u30AE\u30A8\u30F3", stats: { stamina: 99, might: 108, intellect: 55, virtue: 76, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: {} }, { id: 42, name: "\u725B\u91D1", kana: "\u30AE\u30E5\u30A6\u30AD\u30F3", stats: { stamina: 83, might: 83, intellect: 62, virtue: 63, loyalty: 70 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 } }, manual: {} }, { id: 43, name: "\u8A31\u891A", kana: "\u30AD\u30E7\u30C1\u30E7", stats: { stamina: 120, might: 134, intellect: 45, virtue: 65, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 } }, manual: { sta: 120, might: 125, intel: 42, virt: 85, bunkan: 10, bukan: 95 } }, { id: 44, name: "\u8A31\u6538", kana: "\u30AD\u30E7\u30E6\u30A6", stats: { stamina: 48, might: 53, intellect: 82, virtue: 40, loyalty: 46 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 7 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 45, name: "\u5AAF\u89BD", kana: "\u30AE\u30E9\u30F3", stats: { stamina: 60, might: 65, intellect: 20, virtue: 31, loyalty: 25 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 8 } }, manual: {} }, { id: 46, name: "\u865E\u7FFB", kana: "\u30B0\u30DB\u30F3", stats: { stamina: 62, might: 41, intellect: 80, virtue: 60, loyalty: 69 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 } }, manual: {} }, { id: 47, name: "\u56B4\u984F", kana: "\u30B2\u30F3\u30AC\u30F3", stats: { stamina: 85, might: 95, intellect: 85, virtue: 85, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 32 } }, manual: {} }, { id: 48, name: "\u5433\u61FF", kana: "\u30B4\u30A4", stats: { stamina: 89, might: 91, intellect: 52, virtue: 70, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 38 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: {} }, { id: 49, name: "\u9EC3\u84CB", kana: "\u30B3\u30A6\u30AC\u30A4", stats: { stamina: 80, might: 85, intellect: 80, virtue: 86, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 18 } }, manual: { sta: 80, might: 85, intel: 80, virt: 86, bunkan: 110, bukan: 160 } }, { id: 50, name: "\u9AD8\u5E79", kana: "\u30B3\u30A6\u30AB\u30F3", stats: { stamina: 75, might: 73, intellect: 54, virtue: 68, loyalty: 65 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 1 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 51, name: "\u4FAF\u6210", kana: "\u30B3\u30A6\u30BB\u30A4", stats: { stamina: 77, might: 79, intellect: 42, virtue: 50, loyalty: 46 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 13 } }, manual: {} }, { id: 52, name: "\u4FAF\u9078", kana: "\u30B3\u30A6\u30BB\u30F3", stats: { stamina: 82, might: 86, intellect: 58, virtue: 62, loyalty: 50 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 34 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 34 } }, manual: {} }, { id: 53, name: "\u9EC3\u7956", kana: "\u30B3\u30A6\u30BD", stats: { stamina: 80, might: 75, intellect: 57, virtue: 36, loyalty: 62 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 17 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 54, name: "\u9EC3\u5FE0", kana: "\u30B3\u30A6\u30C1\u30E5\u30A6", stats: { stamina: 97, might: 120, intellect: 77, virtue: 95, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 16 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 18 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: { sta: 97, might: 120, intel: 77, virt: 95, bunkan: 100, bukan: 230 } }, { id: 55, name: "\u9AD8\u89BD", kana: "\u30B3\u30A6\u30E9\u30F3", stats: { stamina: 85, might: 83, intellect: 64, virtue: 60, loyalty: 50 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 21 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 56, name: "\u80E1\u8EEB", kana: "\u30B3\u30B7\u30F3", stats: { stamina: 72, might: 75, intellect: 38, virtue: 51, loyalty: 62 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 21 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 57, name: "\u9867\u96CD", kana: "\u30B3\u30E8\u30A6", stats: { stamina: 68, might: 56, intellect: 92, virtue: 88, loyalty: 84 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 12 } }, manual: {} }, { id: 58, name: "\u5433\u862D", kana: "\u30B4\u30E9\u30F3", stats: { stamina: 75, might: 78, intellect: 45, virtue: 65, loyalty: 60 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 32 }, "3": { kind: "wild", faction: null, city: 32 } }, manual: {} }, { id: 59, name: "\u8521\u7441", kana: "\u30B5\u30A4\u30DC\u30A6", stats: { stamina: 60, might: 73, intellect: 52, virtue: 30, loyalty: 23 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 16 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 60, name: "\u53F8\u99AC\u61FF", kana: "\u30B7\u30D0\u30A4", stats: { stamina: 62, might: 42, intellect: 137, virtue: 86, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: { sta: 62, might: 38, intel: 133, virt: 86, bunkan: 170, bukan: 35 } }, { id: 61, name: "\u5468\u5584", kana: "\u30B7\u30E5\u30A6\u30BC\u30F3", stats: { stamina: 89, might: 80, intellect: 72, virtue: 77, loyalty: 96 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 10 }, "3": { kind: "wild", faction: null, city: 10 } }, manual: {} }, { id: 62, name: "\u5468\u5009", kana: "\u30B7\u30E5\u30A6\u30BD\u30A6", stats: { stamina: 95, might: 88, intellect: 51, virtue: 70, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 16 } }, manual: {} }, { id: 63, name: "\u5468\u6CF0", kana: "\u30B7\u30E5\u30A6\u30BF\u30A4", stats: { stamina: 92, might: 89, intellect: 63, virtue: 63, loyalty: 73 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {} }, { id: 64, name: "\u5468\u9B74", kana: "\u30B7\u30E5\u30A6\u30DB\u30A6", stats: { stamina: 70, might: 54, intellect: 85, virtue: 70, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 } }, manual: {} }, { id: 65, name: "\u5468\u745C", kana: "\u30B7\u30E5\u30A6\u30E6", stats: { stamina: 85, might: 94, intellect: 132, virtue: 93, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 86, might: 92, intel: 128, virt: 93, bunkan: 105, bukan: 100 } }, { id: 66, name: "\u6731\u6853", kana: "\u30B7\u30E5\u30AB\u30F3", stats: { stamina: 83, might: 91, intellect: 83, virtue: 70, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 } }, manual: {} }, { id: 67, name: "\u6731\u7136", kana: "\u30B7\u30E5\u30BC\u30F3", stats: { stamina: 72, might: 82, intellect: 76, virtue: 72, loyalty: 83 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 26 } }, manual: {} }, { id: 68, name: "\u6731\u6CBB", kana: "\u30B7\u30E5\u30C1", stats: { stamina: 78, might: 75, intellect: 69, virtue: 80, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {} }, { id: 69, name: "\u6731\u9748", kana: "\u30B7\u30E5\u30EC\u30A4", stats: { stamina: 79, might: 83, intellect: 65, virtue: 72, loyalty: 76 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 21 } }, manual: {} }, { id: 70, name: "\u8340\u5F67", kana: "\u30B8\u30E5\u30F3\u30A4\u30AF", stats: { stamina: 68, might: 39, intellect: 124, virtue: 82, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 68, might: 37, intel: 121, virt: 82, bunkan: 150, bukan: 35 } }, { id: 71, name: "\u8340\u8AF6", kana: "\u30B8\u30E5\u30F3\u30B7\u30F3", stats: { stamina: 65, might: 30, intellect: 82, virtue: 70, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 2 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 72, name: "\u8340\u6538", kana: "\u30B8\u30E5\u30F3\u30E6\u30A6", stats: { stamina: 70, might: 42, intellect: 103, virtue: 80, loyalty: 93 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 73, name: "\u8523\u742C", kana: "\u30B7\u30E7\u30A6\u30A8\u30F3", stats: { stamina: 75, might: 57, intellect: 89, virtue: 90, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 38 } }, manual: {} }, { id: 74, name: "\u5F90\u6804", kana: "\u30B8\u30E7\u30A8\u30A4", stats: { stamina: 85, might: 87, intellect: 62, virtue: 60, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 75, name: "\u8AF8\u845B\u747E", kana: "\u30B7\u30E7\u30AB\u30C4\u30AD\u30F3", stats: { stamina: 61, might: 35, intellect: 105, virtue: 96, loyalty: 89 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 17 } }, manual: {} }, { id: 76, name: "\u8AF8\u845B\u4EAE", kana: "\u30B7\u30E7\u30AB\u30C4\u30EA\u30E7\u30A6", stats: { stamina: 68, might: 50, intellect: 149, virtue: 95, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 37 } }, manual: { sta: 68, might: 48, intel: 141, virt: 95, bunkan: 120, bukan: 20 } }, { id: 77, name: "\u5F90\u6643", kana: "\u30B8\u30E7\u30B3\u30A6", stats: { stamina: 95, might: 113, intellect: 63, virtue: 78, loyalty: 96 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {} }, { id: 78, name: "\u5F90\u5EB6", kana: "\u30B8\u30E7\u30B7\u30E7", stats: { stamina: 80, might: 80, intellect: 117, virtue: 88, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 17 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {} }, { id: 79, name: "\u5F90\u76DB", kana: "\u30B8\u30E7\u30BB\u30A4", stats: { stamina: 81, might: 85, intellect: 53, virtue: 71, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 20 } }, manual: {} }, { id: 80, name: "\u5BE9\u914D", kana: "\u30B7\u30F3\u30D1\u30A4", stats: { stamina: 51, might: 40, intellect: 88, virtue: 52, loyalty: 87 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 3 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 81, name: "\u8F9B\u6BD8", kana: "\u30B7\u30F3\u30D4", stats: { stamina: 52, might: 43, intellect: 85, virtue: 60, loyalty: 56 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 2 } }, manual: {} }, { id: 82, name: "\u8F9B\u8A55", kana: "\u30B7\u30F3\u30D4\u30E7\u30A6", stats: { stamina: 54, might: 50, intellect: 87, virtue: 65, loyalty: 78 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 83, name: "\u5168\u742E", kana: "\u30BC\u30F3\u30BD\u30A6", stats: { stamina: 80, might: 85, intellect: 77, virtue: 75, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 18 } }, manual: {} }, { id: 84, name: "\u66F9\u4F11", kana: "\u30BD\u30A6\u30AD\u30E5\u30A6", stats: { stamina: 87, might: 89, intellect: 77, virtue: 80, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 } }, manual: {} }, { id: 85, name: "\u66F9\u6D2A", kana: "\u30BD\u30A6\u30B3\u30A6", stats: { stamina: 94, might: 92, intellect: 46, virtue: 74, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 22 } }, manual: {} }, { id: 86, name: "\u66F9\u5F70", kana: "\u30BD\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 96, might: 97, intellect: 54, virtue: 71, loyalty: 92 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 14 } }, manual: {} }, { id: 87, name: "\u66F9\u690D", kana: "\u30BD\u30A6\u30B7\u30E7\u30AF", stats: { stamina: 65, might: 62, intellect: 92, virtue: 88, loyalty: 89 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 } }, manual: {} }, { id: 88, name: "\u66F9\u771F", kana: "\u30BD\u30A6\u30B7\u30F3", stats: { stamina: 84, might: 88, intellect: 80, virtue: 88, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {} }, { id: 89, name: "\u66F9\u4EC1", kana: "\u30BD\u30A6\u30B8\u30F3", stats: { stamina: 92, might: 90, intellect: 50, virtue: 77, loyalty: 93 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 21 } }, manual: {} }, { id: 90, name: "\u66F9\u4E15", kana: "\u30BD\u30A6\u30D2", stats: { stamina: 86, might: 87, intellect: 80, virtue: 80, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 30 } }, manual: {} }, { id: 91, name: "\u6CAE\u6388", kana: "\u30BD\u30B8\u30E5", stats: { stamina: 62, might: 52, intellect: 91, virtue: 80, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 7 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 92, name: "\u8607\u98DB", kana: "\u30BD\u30D2", stats: { stamina: 70, might: 72, intellect: 63, virtue: 86, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 25 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 93, name: "\u5B6B\u6853", kana: "\u30BD\u30F3\u30AB\u30F3", stats: { stamina: 88, might: 92, intellect: 73, virtue: 73, loyalty: 94 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {} }, { id: 94, name: "\u5B6B\u4E7E", kana: "\u30BD\u30F3\u30B1\u30F3", stats: { stamina: 76, might: 76, intellect: 91, virtue: 88, loyalty: 96 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u5099", city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 32 } }, manual: {} }, { id: 95, name: "\u5B6B\u5805", kana: "\u30BD\u30F3\u30B1\u30F3", stats: { stamina: 83, might: 90, intellect: 76, virtue: 87, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 19 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 83, might: 90, intel: 76, virt: 87, bunkan: 90, bukan: 150 } }, { id: 96, name: "\u5B6B\u793C", kana: "\u30BD\u30F3\u30EC\u30A4", stats: { stamina: 72, might: 78, intellect: 80, virtue: 70, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 } }, manual: {} }, { id: 97, name: "\u592A\u53F2\u6148", kana: "\u30BF\u30A4\u30B7\u30B8", stats: { stamina: 96, might: 122, intellect: 83, virtue: 94, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 96, might: 117, intel: 80, virt: 94, bunkan: 40, bukan: 90 } }, { id: 98, name: "\u8B5A\u96C4", kana: "\u30BF\u30F3\u30E6\u30A6", stats: { stamina: 76, might: 82, intellect: 63, virtue: 70, loyalty: 78 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {} }, { id: 99, name: "\u5F35\u5141", kana: "\u30C1\u30E7\u30A6\u30A4\u30F3", stats: { stamina: 71, might: 75, intellect: 63, virtue: 39, loyalty: 52 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 16 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 25 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 100, name: "\u8D99\u96F2", kana: "\u30C1\u30E7\u30A6\u30A6\u30F3", stats: { stamina: 120, might: 131, intellect: 83, virtue: 92, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: { sta: 120, might: 128, intel: 81, virt: 92, bunkan: 30, bukan: 65 } }, { id: 101, name: "\u5F35\u864E", kana: "\u30C1\u30E7\u30A6\u30B3", stats: { stamina: 87, might: 86, intellect: 78, virtue: 75, loyalty: 89 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 } }, manual: {} }, { id: 102, name: "\u5F35\u90C3", kana: "\u30C1\u30E7\u30A6\u30B3\u30A6", stats: { stamina: 93, might: 99, intellect: 52, virtue: 62, loyalty: 77 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 7 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 36 } }, manual: {} }, { id: 103, name: "\u5F35\u7D18", kana: "\u30C1\u30E7\u30A6\u30B3\u30A6", stats: { stamina: 68, might: 69, intellect: 112, virtue: 85, loyalty: 89 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 104, name: "\u5F35\u6E08", kana: "\u30C1\u30E7\u30A6\u30B5\u30A4", stats: { stamina: 85, might: 83, intellect: 62, virtue: 53, loyalty: 68 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 23 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 105, name: "\u5F35\u662D", kana: "\u30C1\u30E7\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 70, might: 73, intellect: 121, virtue: 86, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {} }, { id: 106, name: "\u5F35\u677E", kana: "\u30C1\u30E7\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 62, might: 55, intellect: 104, virtue: 83, loyalty: 91 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 107, name: "\u5F35\u4EFB", kana: "\u30C1\u30E7\u30A6\u30B8\u30F3", stats: { stamina: 64, might: 75, intellect: 72, virtue: 70, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 108, name: "\u5F35\u98DB", kana: "\u30C1\u30E7\u30A6\u30D2", stats: { stamina: 132, might: 135, intellect: 40, virtue: 44, loyalty: 99 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u5099", city: 3 }, "2": { kind: "subordinate", faction: "\u5289\u5099", city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: { sta: 132, might: 135, intel: 40, virt: 44, bunkan: 20, bukan: 70 } }, { id: 109, name: "\u5F35\u907C", kana: "\u30C1\u30E7\u30A6\u30EA\u30E7\u30A6", stats: { stamina: 97, might: 104, intellect: 91, virtue: 92, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 } }, manual: { sta: 97, might: 101, intel: 88, virt: 82, bunkan: 80, bukan: 150 } }, { id: 110, name: "\u5F35\u9B6F", kana: "\u30C1\u30E7\u30A6\u30ED", stats: { stamina: 63, might: 54, intellect: 66, virtue: 75, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 31 }, "2": { kind: "lord", faction: null, city: 31 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 35 } }, manual: {} }, { id: 111, name: "\u9673\u5F0F", kana: "\u30C1\u30F3\u30B7\u30AD", stats: { stamina: 79, might: 82, intellect: 69, virtue: 76, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: {} }, { id: 112, name: "\u9673\u9707", kana: "\u30C1\u30F3\u30B7\u30F3", stats: { stamina: 71, might: 64, intellect: 84, virtue: 84, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 21 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 113, name: "\u9673\u767B", kana: "\u30C1\u30F3\u30C8\u30A6", stats: { stamina: 75, might: 75, intellect: 88, virtue: 80, loyalty: 79 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 114, name: "\u9673\u6B66", kana: "\u30C1\u30F3\u30D6", stats: { stamina: 83, might: 83, intellect: 65, virtue: 65, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 115, name: "\u9673\u7433", kana: "\u30C1\u30F3\u30EA\u30F3", stats: { stamina: 52, might: 48, intellect: 95, virtue: 73, loyalty: 56 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 5 } }, manual: {} }, { id: 116, name: "\u7A0B\u6631", kana: "\u30C6\u30A4\u30A4\u30AF", stats: { stamina: 67, might: 52, intellect: 115, virtue: 80, loyalty: 89 }, loyalty: null, scenarios: { "1": { kind: "wild", faction: null, city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 } }, manual: {} }, { id: 117, name: "\u7A0B\u9280", kana: "\u30C6\u30A4\u30AE\u30F3", stats: { stamina: 80, might: 85, intellect: 51, virtue: 72, loyalty: 83 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 34 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 118, name: "\u7A0B\u666E", kana: "\u30C6\u30A4\u30D5", stats: { stamina: 88, might: 90, intellect: 79, virtue: 85, loyalty: 91 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 17 } }, manual: {} }, { id: 119, name: "\u4E01\u5949", kana: "\u30C6\u30A4\u30DB\u30A6", stats: { stamina: 94, might: 94, intellect: 80, virtue: 87, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 18 } }, manual: {} }, { id: 120, name: "\u7530\u7587", kana: "\u30C7\u30F3\u30C1\u30E5\u30A6", stats: { stamina: 72, might: 68, intellect: 70, virtue: 80, loyalty: 73 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 1 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 121, name: "\u7530\u8C50", kana: "\u30C7\u30F3\u30DB\u30A6", stats: { stamina: 63, might: 51, intellect: 87, virtue: 63, loyalty: 76 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 122, name: "\u8463\u5141", kana: "\u30C8\u30A6\u30A4\u30F3", stats: { stamina: 48, might: 44, intellect: 91, virtue: 87, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 32 } }, manual: {} }, { id: 123, name: "\u9127\u829D", kana: "\u30C8\u30A6\u30B7", stats: { stamina: 80, might: 76, intellect: 91, virtue: 87, loyalty: 96 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 37 } }, manual: {} }, { id: 124, name: "\u8463\u8972", kana: "\u30C8\u30A6\u30B7\u30E5\u30A6", stats: { stamina: 87, might: 88, intellect: 62, virtue: 78, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 20 } }, manual: {} }, { id: 125, name: "\u8463\u5353", kana: "\u30C8\u30A6\u30BF\u30AF", stats: { stamina: 81, might: 78, intellect: 65, virtue: 37, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 81, might: 78, intel: 65, virt: 37, bunkan: 175, bukan: 180 } }, { id: 126, name: "\u99AC\u73A9", kana: "\u30D0\u30AC\u30F3", stats: { stamina: 84, might: 82, intellect: 70, virtue: 77, loyalty: 87 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 34 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 127, name: "\u99AC\u9075", kana: "\u30D0\u30B8\u30E5\u30F3", stats: { stamina: 80, might: 79, intellect: 66, virtue: 70, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 30 } }, manual: {} }, { id: 128, name: "\u99AC\u8B16", kana: "\u30D0\u30B7\u30E7\u30AF", stats: { stamina: 76, might: 71, intellect: 90, virtue: 72, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: { sta: 76, might: 70, intel: 89, virt: 72, bunkan: 70, bukan: 20 } }, { id: 129, name: "\u99AC\u5CB1", kana: "\u30D0\u30BF\u30A4", stats: { stamina: 89, might: 90, intellect: 71, virtue: 85, loyalty: 91 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 25 } }, manual: {} }, { id: 130, name: "\u99AC\u5FE0", kana: "\u30D0\u30C1\u30E5\u30A6", stats: { stamina: 85, might: 88, intellect: 79, virtue: 81, loyalty: 92 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 26 } }, manual: {} }, { id: 131, name: "\u99AC\u8D85", kana: "\u30D0\u30C1\u30E7\u30A6", stats: { stamina: 114, might: 132, intellect: 81, virtue: 88, loyalty: 95 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 30 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 25 } }, manual: { sta: 114, might: 127, intel: 78, virt: 88, bunkan: 20, bukan: 70 } }, { id: 132, name: "\u99AC\u9A30", kana: "\u30D0\u30C8\u30A6", stats: { stamina: 83, might: 81, intellect: 75, virtue: 93, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 35 }, "2": { kind: "lord", faction: null, city: 30 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 83, might: 81, intel: 75, virt: 93, bunkan: 90, bukan: 130 } }, { id: 133, name: "\u99AC\u826F", kana: "\u30D0\u30EA\u30E7\u30A6", stats: { stamina: 70, might: 52, intellect: 100, virtue: 91, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 28 } }, manual: {} }, { id: 134, name: "\u6F58\u748B", kana: "\u30CF\u30F3\u30B7\u30E7\u30A6", stats: { stamina: 85, might: 88, intellect: 54, virtue: 60, loyalty: 84 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 26 } }, manual: {} }, { id: 135, name: "\u8CBB\u7995", kana: "\u30D2\u30A4", stats: { stamina: 72, might: 73, intellect: 94, virtue: 89, loyalty: 93 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 39 } }, manual: {} }, { id: 136, name: "\u7CDC\u7AFA", kana: "\u30D3\u30B8\u30AF", stats: { stamina: 65, might: 55, intellect: 90, virtue: 84, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u5099", city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 25 } }, manual: {} }, { id: 137, name: "\u7CDC\u82B3", kana: "\u30D3\u30DB\u30A6", stats: { stamina: 72, might: 66, intellect: 83, virtue: 75, loyalty: 66 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: {} }, { id: 138, name: "\u6587\u919C", kana: "\u30D6\u30F3\u30B7\u30E5\u30A6", stats: { stamina: 108, might: 119, intellect: 64, virtue: 68, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 139, name: "\u6587\u8058", kana: "\u30D6\u30F3\u30DA\u30A4", stats: { stamina: 82, might: 85, intellect: 72, virtue: 72, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 17 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 4 } }, manual: {} }, { id: 140, name: "\u9022\u7D00", kana: "\u30DB\u30A6\u30AD", stats: { stamina: 70, might: 61, intellect: 82, virtue: 43, loyalty: 65 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 21 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 141, name: "\u9B91\u4FE1", kana: "\u30DB\u30A6\u30B7\u30F3", stats: { stamina: 75, might: 76, intellect: 78, virtue: 83, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "wild", faction: null, city: 23 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 142, name: "\u6CD5\u6B63", kana: "\u30DB\u30A6\u30BB\u30A4", stats: { stamina: 63, might: 60, intellect: 93, virtue: 80, loyalty: 82 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 38 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 38 } }, manual: {} }, { id: 143, name: "\u9F90\u5FB7", kana: "\u30DB\u30A6\u30C8\u30AF", stats: { stamina: 88, might: 112, intellect: 65, virtue: 73, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "wild", faction: null, city: 35 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 22 } }, manual: {} }, { id: 144, name: "\u5B5F\u9054", kana: "\u30E2\u30A6\u30BF\u30C4", stats: { stamina: 65, might: 79, intellect: 87, virtue: 53, loyalty: 71 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 38 }, "3": { kind: "wild", faction: null, city: 38 } }, manual: {} }, { id: 145, name: "\u694A\u5100", kana: "\u30E8\u30A6\u30AE", stats: { stamina: 78, might: 80, intellect: 90, virtue: 55, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 27 } }, manual: {} }, { id: 146, name: "\u694A\u79CB", kana: "\u30E8\u30A6\u30B7\u30E5\u30A6", stats: { stamina: 84, might: 87, intellect: 60, virtue: 68, loyalty: 72 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 30 } }, manual: {} }, { id: 147, name: "\u674E\u7570", kana: "\u30EA\u30A4", stats: { stamina: 89, might: 94, intellect: 63, virtue: 72, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {} }, { id: 148, name: "\u674E\u5095", kana: "\u30EA\u30AB\u30AF", stats: { stamina: 80, might: 82, intellect: 73, virtue: 38, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 22 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 149, name: "\u9678\u7E3E", kana: "\u30EA\u30AF\u30BB\u30AD", stats: { stamina: 61, might: 60, intellect: 87, virtue: 78, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 29 } }, manual: {} }, { id: 150, name: "\u9678\u905C", kana: "\u30EA\u30AF\u30BD\u30F3", stats: { stamina: 78, might: 85, intellect: 114, virtue: 82, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 17 } }, manual: {} }, { id: 151, name: "\u674E\u56B4", kana: "\u30EA\u30B2\u30F3", stats: { stamina: 95, might: 97, intellect: 88, virtue: 76, loyalty: 85 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 37 } }, manual: {} }, { id: 152, name: "\u674E\u5112", kana: "\u30EA\u30B8\u30E5", stats: { stamina: 62, might: 65, intellect: 92, virtue: 67, loyalty: 83 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 153, name: "\u674E\u8085", kana: "\u30EA\u30B7\u30E5\u30AF", stats: { stamina: 73, might: 63, intellect: 81, virtue: 65, loyalty: 62 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 21 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 154, name: "\u674E\u5178", kana: "\u30EA\u30C6\u30F3", stats: { stamina: 87, might: 94, intellect: 86, virtue: 85, loyalty: 88 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 } }, manual: {} }, { id: 155, name: "\u5289\u748B", kana: "\u30EA\u30E5\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 53, might: 59, intellect: 67, virtue: 70, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "lord", faction: null, city: 32 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 53, might: 57, intel: 64, virt: 70, bunkan: 80, bukan: 30 } }, { id: 156, name: "\u5289\u8868", kana: "\u30EA\u30E5\u30A6\u30D2\u30E7\u30A6", stats: { stamina: 62, might: 65, intellect: 82, virtue: 75, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 16 }, "2": { kind: "lord", faction: null, city: 17 }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 62, might: 85, intel: 82, virt: 75, bunkan: 110, bukan: 50 } }, { id: 157, name: "\u5289\u5C01", kana: "\u30EA\u30E5\u30A6\u30DB\u30A6", stats: { stamina: 82, might: 87, intellect: 80, virtue: 82, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 25 } }, manual: {} }, { id: 158, name: "\u5289\u66C4", kana: "\u30EA\u30E5\u30A6\u30E8\u30A6", stats: { stamina: 65, might: 63, intellect: 84, virtue: 80, loyalty: 87 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 3 } }, manual: {} }, { id: 159, name: "\u5ED6\u5316", kana: "\u30EA\u30E7\u30A6\u30AB", stats: { stamina: 87, might: 86, intellect: 79, virtue: 86, loyalty: 90 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 16 } }, manual: {} }, { id: 160, name: "\u51CC\u7D71", kana: "\u30EA\u30E7\u30A6\u30C8\u30A6", stats: { stamina: 93, might: 98, intellect: 71, virtue: 78, loyalty: 75 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 } }, manual: {} }, { id: 161, name: "\u6881\u8208", kana: "\u30EA\u30E7\u30A6\u30B3\u30A6", stats: { stamina: 78, might: 82, intellect: 76, virtue: 68, loyalty: 81 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 162, name: "\u5442\u5EE3", kana: "\u30EA\u30E7\u30B3\u30A6", stats: { stamina: 81, might: 84, intellect: 71, virtue: 52, loyalty: 45 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 7 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 163, name: "\u5442\u516C", kana: "\u30EA\u30E7\u30B3\u30A6", stats: { stamina: 73, might: 75, intellect: 67, virtue: 73, loyalty: 80 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 164, name: "\u5442\u7BC4", kana: "\u30EA\u30E7\u30CF\u30F3", stats: { stamina: 76, might: 75, intellect: 90, virtue: 53, loyalty: 76 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 17 } }, manual: {} }, { id: 165, name: "\u5442\u5E03", kana: "\u30EA\u30E7\u30D5", stats: { stamina: 138, might: 140, intellect: 47, virtue: 36, loyalty: 25 }, loyalty: null, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: { sta: 138, might: 140, intel: 47, virt: 36, bunkan: 45, bukan: 150 } }, { id: 166, name: "\u5442\u8499", kana: "\u30EA\u30E7\u30E2\u30A6", stats: { stamina: 82, might: 83, intellect: 77, virtue: 86, loyalty: 92 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 26 } }, manual: {} }, { id: 167, name: "\u9B6F\u8085", kana: "\u30ED\u30B7\u30E5\u30AF", stats: { stamina: 79, might: 81, intellect: 104, virtue: 97, loyalty: 98 }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: { sta: 79, might: 80, intel: 100, virt: 97, bunkan: 80, bukan: 60 } }, { id: 168, name: "\u5289\u5099", kana: "\u30EA\u30E5\u30A6\u30D3", stats: { stamina: 81, might: 89, intellect: 82, virtue: 99, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 3 }, "2": { kind: "lord", faction: null, city: 16 }, "3": { kind: "lord", faction: null, city: 16 } }, manual: {} }, { id: 169, name: "\u66F9\u64CD", kana: "\u30BD\u30A6\u30BD\u30A6", stats: { stamina: 85, might: 88, intellect: 89, virtue: 87, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 7 }, "2": { kind: "lord", faction: null, city: 5 }, "3": { kind: "lord", faction: null, city: 2 } }, manual: {} }, { id: 170, name: "\u5B6B\u6B0A", kana: "\u30BD\u30F3\u30B1\u30F3", stats: { stamina: 80, might: 80, intellect: 96, virtue: 91, loyalty: null }, loyalty: null, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "lord", faction: null, city: 8 }, "3": { kind: "lord", faction: null, city: 8 } }, manual: {} }, { id: 300, name: "\u9F90\u7D71", kana: "\u30DB\u30A6\u30C8\u30A6", stats: { stamina: 62, might: 42, intellect: 132, virtue: 88 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 16 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u919C\u9762\u77ED\u9B1A\uFF0C\u6FC3\u7709\u6380\u9F3B\uFF0C\u8910\u888D\u845B\u5DFE\uFF0C\u795E\u60C5\u5B64\u50B2" }, { id: 301, name: "\u9EC3\u6B0A", kana: "\u30B3\u30A6\u30B1\u30F3", stats: { stamina: 82, might: 88, intellect: 92, virtue: 85 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 32 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: {}, appearance: "\u4E2D\u5E74\u5112\u5C07\uFF0C\u4E09\u7E37\u9577\u9B1A\uFF0C\u9752\u888D\u8EDF\u7532\uFF0C\u76EE\u5149\u6C89\u975C" }, { id: 302, name: "\u5289\u5DF4", kana: "\u30EA\u30E5\u30A6\u30CF", stats: { stamina: 55, might: 38, intellect: 108, virtue: 80 }, loyalty: 82, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 37 } }, manual: {}, appearance: "\u6E05\u7626\u6587\u58EB\uFF0C\u77ED\u9B1A\u5E03\u51A0\uFF0C\u7D20\u767D\u9577\u888D\uFF0C\u795E\u8272\u77DC\u6301" }, { id: 303, name: "\u674E\u6062", kana: "\u30EA\u30AB\u30A4", stats: { stamina: 78, might: 80, intellect: 90, virtue: 86 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 33 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 39 } }, manual: {}, appearance: "\u5357\u4E2D\u8C6A\u5091\uFF0C\u9ED1\u9B1A\u9435\u7532\uFF0C\u76AE\u9774\u4F69\u5200\uFF0C\u76EE\u5149\u7CBE\u608D" }, { id: 304, name: "\u5442\u51F1", kana: "\u30EA\u30E7\u30AC\u30A4", stats: { stamina: 72, might: 70, intellect: 88, virtue: 92 }, loyalty: 95, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 40 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 39 } }, manual: {}, appearance: "\u897F\u5357\u6587\u540F\uFF0C\u9577\u9B1A\u9752\u888D\uFF0C\u624B\u6301\u7AF9\u7C21\uFF0C\u6C23\u5EA6\u525B\u6B63" }, { id: 305, name: "\u5F35\u7FFC", kana: "\u30C1\u30E7\u30A6\u30E8\u30AF", stats: { stamina: 88, might: 90, intellect: 80, virtue: 80 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 32 } }, manual: {}, appearance: "\u4E2D\u5E74\u6B66\u5C07\uFF0C\u77ED\u9B1A\u9ED1\u7532\uFF0C\u80A9\u62AB\u7D05\u5DFE\uFF0C\u795E\u60C5\u525B\u6BC5" }, { id: 306, name: "\u5F35\u5DB7", kana: "\u30C1\u30E7\u30A6\u30AE\u30E7\u30AF", stats: { stamina: 85, might: 88, intellect: 78, virtue: 83 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 38 } }, manual: {}, appearance: "\u5DDD\u4E2D\u608D\u5C07\uFF0C\u866F\u9AEF\u8D64\u7532\uFF0C\u8170\u61F8\u96D9\u5200\uFF0C\u76EE\u5149\u5982\u70AC" }, { id: 307, name: "\u970D\u5CFB", kana: "\u30AB\u30AF\u30B7\u30E5\u30F3", stats: { stamina: 88, might: 90, intellect: 76, virtue: 85 }, loyalty: 92, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: {}, appearance: "\u5B88\u57CE\u540D\u5C07\uFF0C\u6FC3\u9B1A\u91CD\u7532\uFF0C\u624B\u6301\u9577\u69CD\uFF0C\u6C89\u7A69\u5982\u5C71" }, { id: 308, name: "\u9673\u5230", kana: "\u30C1\u30F3\u30C8\u30A6", stats: { stamina: 90, might: 92, intellect: 76, virtue: 88 }, loyalty: 95, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u5099", city: 16 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: {}, appearance: "\u767D\u6BE6\u7D71\u9818\uFF0C\u9280\u7532\u767D\u7E93\uFF0C\u9762\u7121\u8868\u60C5\uFF0C\u6C23\u52E2\u51DC\u7136" }, { id: 309, name: "\u5085\u5F64", kana: "\u30D5\u30C8\u30A6", stats: { stamina: 82, might: 85, intellect: 60, virtue: 82 }, loyalty: 96, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 38 } }, manual: {}, appearance: "\u5FE0\u52C7\u8001\u5C07\uFF0C\u82B1\u767D\u77ED\u9B1A\uFF0C\u7384\u7532\u7D05\u888D\uFF0C\u76EE\u9732\u6C7A\u7136" }, { id: 310, name: "\u5085\u50C9", kana: "\u30D5\u30BB\u30F3", stats: { stamina: 80, might: 86, intellect: 68, virtue: 85 }, loyalty: 95, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: {}, appearance: "\u9752\u5E74\u5C0F\u5C07\uFF0C\u767D\u9762\u7121\u9B1A\uFF0C\u9280\u7070\u93A7\u7532\uFF0C\u773C\u795E\u5805\u5B9A" }, { id: 311, name: "\u95DC\u8208", kana: "\u30AB\u30F3\u30B3\u30A6", stats: { stamina: 95, might: 100, intellect: 72, virtue: 85 }, loyalty: 97, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 16 } }, manual: {}, appearance: "\u5C11\u5E74\u82F1\u6B66\uFF0C\u9762\u5982\u51A0\u7389\uFF0C\u7DA0\u888D\u9280\u7532\uFF0C\u7709\u76EE\u542B\u5A01" }, { id: 312, name: "\u5F35\u82DE", kana: "\u30C1\u30E7\u30A6\u30DB\u30A6", stats: { stamina: 96, might: 102, intellect: 55, virtue: 80 }, loyalty: 96, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 27 } }, manual: {}, appearance: "\u9ED1\u81C9\u58EF\u6F22\uFF0C\u8C79\u982D\u74B0\u773C\uFF0C\u9ED1\u9435\u91CD\u7532\uFF0C\u6027\u60C5\u66B4\u70C8" }, { id: 313, name: "\u5B97\u9810", kana: "\u30BD\u30A6\u30E8", stats: { stamina: 70, might: 68, intellect: 85, virtue: 88 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: {}, appearance: "\u8001\u6210\u6587\u81E3\uFF0C\u7070\u767D\u9577\u9B1A\uFF0C\u6DF1\u9752\u5B98\u888D\uFF0C\u8209\u6B62\u5F9E\u5BB9" }, { id: 314, name: "\u970D\u5F0B", kana: "\u30AB\u30AF\u30E8\u30AF", stats: { stamina: 78, might: 76, intellect: 85, virtue: 90 }, loyalty: 92, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 37 } }, manual: {}, appearance: "\u5357\u7586\u9752\u5E74\uFF0C\u675F\u9AEE\u9280\u51A0\uFF0C\u9752\u7532\u767D\u888D\uFF0C\u76EE\u5149\u6E05\u6717" }, { id: 315, name: "\u5433\u73ED", kana: "\u30B4\u30CF\u30F3", stats: { stamina: 88, might: 90, intellect: 70, virtue: 80 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 37 } }, manual: {}, appearance: "\u5916\u621A\u6B66\u5C07\uFF0C\u77ED\u9B1A\u95CA\u9762\uFF0C\u8D6D\u7D05\u6230\u7532\uFF0C\u8072\u5982\u6D2A\u9418" }, { id: 316, name: "\u8463\u548C", kana: "\u30C8\u30A6\u30EF", stats: { stamina: 65, might: 55, intellect: 88, virtue: 92 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 37 } }, manual: {}, appearance: "\u6E05\u5EC9\u6587\u5B98\uFF0C\u82B1\u767D\u9B1A\u9AEF\uFF0C\u7070\u888D\u5E03\u5C65\uFF0C\u795E\u60C5\u6EAB\u539A" }, { id: 317, name: "\u59DC\u7DAD", kana: "\u30AD\u30E7\u30A6\u30A4", stats: { stamina: 88, might: 105, intellect: 118, virtue: 86 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 23 } }, manual: {}, appearance: "\u5929\u6C34\u4FCA\u5091\uFF0C\u767D\u9762\u77ED\u9B1A\uFF0C\u9280\u7532\u85CD\u888D\uFF0C\u76EE\u5149\u92B3\u5229" }, { id: 318, name: "\u9EC3\u6708\u82F1", kana: "\u30B3\u30A6\u30B2\u30C4\u30A8\u30A4", stats: { stamina: 50, might: 25, intellect: 120, virtue: 88 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 18 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 37 } }, manual: {}, appearance: "\u834A\u5DDE\u624D\u5973\uFF0C\u9EC3\u9AEE\u7D20\u7C2A\uFF0C\u6DE1\u9752\u5E03\u8863\uFF0C\u624B\u57F7\u6A5F\u5DE7\u6728\u9CF6" }, { id: 319, name: "\u51B7\u82DE", kana: "\u30EC\u30A4\u30DB\u30A6", stats: { stamina: 80, might: 84, intellect: 55, virtue: 55 }, loyalty: 70, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 32 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5DDD\u4E2D\u6B66\u592B\uFF0C\u6EFF\u81C9\u6A6B\u8089\uFF0C\u9ED1\u7532\u76AE\u76D4\uFF0C\u795E\u8272\u6840\u9A41" }, { id: 320, name: "\u5289\u749D", kana: "\u30EA\u30E5\u30A6\u30AB\u30A4", stats: { stamina: 78, might: 82, intellect: 65, virtue: 70 }, loyalty: 80, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u8700\u5730\u5C07\u9818\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u7070\u7532\u7D05\u7E93\uFF0C\u76EE\u5149\u5014\u5F37" }, { id: 321, name: "\u9127\u8CE2", kana: "\u30C8\u30A6\u30B1\u30F3", stats: { stamina: 76, might: 78, intellect: 60, virtue: 60 }, loyalty: 65, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 38 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u9752\u5E74\u504F\u5C07\uFF0C\u7626\u524A\u77ED\u9B1A\uFF0C\u8910\u7532\u6301\u77DB\uFF0C\u9762\u9732\u7336\u7591" }, { id: 322, name: "\u96F7\u9285", kana: "\u30E9\u30A4\u30C9\u30A6", stats: { stamina: 82, might: 86, intellect: 58, virtue: 65 }, loyalty: 72, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 32 }, "3": { kind: "subordinate", faction: "\u5289\u5099", city: 31 } }, manual: {}, appearance: "\u897F\u5DDD\u731B\u58EB\uFF0C\u7D61\u816E\u9ED1\u9B1A\uFF0C\u9435\u7532\u8D64\u5DFE\uFF0C\u6027\u60C5\u7C97\u8C6A" }, { id: 323, name: "\u694A\u61F7", kana: "\u30E8\u30A6\u30AB\u30A4", stats: { stamina: 75, might: 78, intellect: 55, virtue: 55 }, loyalty: 65, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u767D\u6C34\u5B88\u5C07\uFF0C\u516B\u5B57\u77ED\u9B1A\uFF0C\u9752\u7070\u8F15\u7532\uFF0C\u773C\u795E\u7CBE\u660E" }, { id: 324, name: "\u9AD8\u6C9B", kana: "\u30B3\u30A6\u30CF\u30A4", stats: { stamina: 76, might: 80, intellect: 52, virtue: 50 }, loyalty: 60, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 37 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u767D\u6C34\u526F\u5C07\uFF0C\u5713\u81C9\u6FC3\u7709\uFF0C\u6697\u7D05\u76AE\u7532\uFF0C\u8209\u6B62\u7C97\u9B6F" }, { id: 325, name: "\u8D99\u97D9", kana: "\u30C1\u30E7\u30A6\u30A4", stats: { stamina: 70, might: 65, intellect: 78, virtue: 45 }, loyalty: 60, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u7109", city: 37 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6771\u5DDE\u5175\u9996\uFF0C\u77ED\u9B1A\u51B7\u9762\uFF0C\u6DF1\u7070\u5B98\u888D\uFF0C\u76EE\u5149\u9670\u6C89" }, { id: 326, name: "\u8CC8\u9F8D", kana: "\u30AB\u30EA\u30E5\u30A6", stats: { stamina: 68, might: 72, intellect: 62, virtue: 65 }, loyalty: 70, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u7109", city: 38 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u76CA\u5DDE\u820A\u5C07\uFF0C\u82B1\u767D\u77ED\u9B1A\uFF0C\u8D6D\u8272\u6230\u888D\uFF0C\u795E\u8272\u4E0D\u7518" }, { id: 327, name: "\u5289\u7441", kana: "\u30EA\u30E5\u30A6\u30DC\u30A6", stats: { stamina: 60, might: 58, intellect: 60, virtue: 70 }, loyalty: 75, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u748B", city: 38 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u76CA\u5DDE\u5B97\u5BA4\uFF0C\u767D\u9762\u7121\u9B1A\uFF0C\u7D2B\u888D\u7389\u51A0\uFF0C\u8209\u6B62\u6587\u5F31" }, { id: 328, name: "\u5178\u97CB", kana: "\u30C6\u30F3\u30A4", stats: { stamina: 112, might: 128, intellect: 40, virtue: 62 }, loyalty: 85, scenarios: { "1": { kind: "wild", faction: null, city: 7 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u53E4\u4E4B\u60E1\u4F86\uFF0C\u864E\u80CC\u718A\u8170\uFF0C\u9ED1\u9435\u91CD\u7532\uFF0C\u624B\u6301\u96D9\u621F" }, { id: 329, name: "\u66F9\u7D14", kana: "\u30BD\u30A6\u30B8\u30E5\u30F3", stats: { stamina: 85, might: 92, intellect: 75, virtue: 80 }, loyalty: 92, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u66F9\u6C0F\u864E\u9A0E\uFF0C\u9ED1\u7532\u7D05\u888D\uFF0C\u77ED\u9B1A\u51B7\u9762\uFF0C\u9A0E\u59FF\u77EF\u5065" }, { id: 330, name: "\u66F9\u6602", kana: "\u30BD\u30A6\u30B3\u30A6", stats: { stamina: 80, might: 78, intellect: 70, virtue: 88 }, loyalty: 95, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u66F9\u5BB6\u9577\u5B50\uFF0C\u767D\u9762\u6EAB\u96C5\uFF0C\u7D20\u9280\u7532\u888D\uFF0C\u76EE\u5149\u4EC1\u539A" }, { id: 331, name: "\u66F9\u5B89\u6C11", kana: "\u30BD\u30A6\u30A2\u30F3\u30DF\u30F3", stats: { stamina: 65, might: 62, intellect: 50, virtue: 60 }, loyalty: 85, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u66F9\u6C0F\u5B50\u59EA\uFF0C\u5713\u81C9\u5C11\u5E74\uFF0C\u9752\u5E03\u8F15\u7532\uFF0C\u795E\u60C5\u62D8\u8B39" }, { id: 332, name: "\u590F\u4FAF\u5C1A", kana: "\u30AB\u30B3\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 82, might: 88, intellect: 78, virtue: 75 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: {}, appearance: "\u590F\u4FAF\u5B97\u89AA\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u7384\u7532\u767D\u888D\uFF0C\u76EE\u5149\u6C89\u8457" }, { id: 333, name: "\u590F\u4FAF\u7384", kana: "\u30AB\u30B3\u30A6\u30B2\u30F3", stats: { stamina: 62, might: 58, intellect: 100, virtue: 78 }, loyalty: 80, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {}, appearance: "\u6E05\u4FCA\u540D\u58EB\uFF0C\u767D\u9762\u7121\u9B1A\uFF0C\u5EE3\u8896\u7384\u888D\uFF0C\u795E\u60C5\u50B2\u7136" }, { id: 334, name: "\u5F35\u7E61", kana: "\u30C1\u30E7\u30A6\u30B7\u30E5\u30A6", stats: { stamina: 95, might: 102, intellect: 72, virtue: 55 }, loyalty: 60, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 23 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5317\u5730\u9A4D\u5C07\uFF0C\u864E\u76EE\u77ED\u9B1A\uFF0C\u9280\u7532\u767D\u888D\uFF0C\u6C23\u5EA6\u527D\u608D" }, { id: 335, name: "\u80E1\u8ECA\u5152", kana: "\u30B3\u30B7\u30E3\u30B8", stats: { stamina: 88, might: 92, intellect: 50, virtue: 45 }, loyalty: 60, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 23 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u897F\u6DBC\u529B\u58EB\uFF0C\u8180\u5927\u8170\u5713\uFF0C\u76AE\u7532\u77ED\u5200\uFF0C\u9762\u5E36\u6A6B\u6C23" }, { id: 336, name: "\u725B\u8F14", kana: "\u30AE\u30E5\u30A6\u30DB", stats: { stamina: 75, might: 78, intellect: 50, virtue: 40 }, loyalty: 65, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 23 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u8463\u5353\u5973\u5A7F\uFF0C\u6FC3\u9B1A\u95CA\u9762\uFF0C\u9ED1\u7532\u9435\u76D4\uFF0C\u795E\u60C5\u8CAA\u72E0" }, { id: 337, name: "\u6A0A\u7A20", kana: "\u30CF\u30F3\u30C1\u30E5\u30A6", stats: { stamina: 82, might: 85, intellect: 55, virtue: 50 }, loyalty: 70, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 23 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u897F\u6DBC\u608D\u5C07\uFF0C\u866F\u9AEF\u8C79\u773C\uFF0C\u7384\u9435\u93A7\u7532\uFF0C\u6BBA\u6C23\u9A30\u9A30" }, { id: 338, name: "\u6BB5\u7168", kana: "\u30C0\u30F3\u30AB\u30A4", stats: { stamina: 70, might: 65, intellect: 78, virtue: 72 }, loyalty: 75, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 23 }, "2": { kind: "wild", faction: null, city: 23 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u897F\u6DBC\u8001\u5C07\uFF0C\u7070\u767D\u9577\u9B1A\uFF0C\u8910\u8272\u820A\u7532\uFF0C\u76EE\u5149\u5BE9\u614E" }, { id: 339, name: "\u5F35\u694A", kana: "\u30C1\u30E7\u30A6\u30E8\u30A6", stats: { stamina: 78, might: 82, intellect: 65, virtue: 60 }, loyalty: 70, scenarios: { "1": { kind: "wild", faction: null, city: 21 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6CB3\u5167\u592A\u5B88\uFF0C\u77ED\u9B1A\u9577\u9762\uFF0C\u9752\u7532\u7D05\u888D\uFF0C\u8209\u6B62\u8C6A\u723D" }, { id: 340, name: "\u694A\u5949", kana: "\u30E8\u30A6\u30DB\u30A6", stats: { stamina: 78, might: 85, intellect: 55, virtue: 40 }, loyalty: 55, scenarios: { "1": { kind: "wild", faction: null, city: 21 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u767D\u6CE2\u820A\u5E25\uFF0C\u9ED1\u9762\u77ED\u9B1A\uFF0C\u7834\u820A\u9435\u7532\uFF0C\u773C\u795E\u6840\u9A41" }, { id: 341, name: "\u97D3\u66B9", kana: "\u30AB\u30F3\u30BB\u30F3", stats: { stamina: 72, might: 78, intellect: 45, virtue: 30 }, loyalty: 50, scenarios: { "1": { kind: "wild", faction: null, city: 21 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u767D\u6CE2\u8CCA\u9996\uFF0C\u7626\u524A\u5C16\u81C9\uFF0C\u7070\u8910\u76AE\u7532\uFF0C\u795E\u60C5\u72E1\u9EE0" }, { id: 342, name: "\u9AD8\u9806", kana: "\u30B3\u30A6\u30B8\u30E5\u30F3", stats: { stamina: 92, might: 108, intellect: 70, virtue: 80 }, loyalty: 90, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u9677\u9663\u7D71\u9818\uFF0C\u6C89\u9ED8\u51B7\u9762\uFF0C\u9ED1\u9435\u91CD\u7532\uFF0C\u624B\u6301\u9577\u77DB" }, { id: 343, name: "\u9673\u5BAE", kana: "\u30C1\u30F3\u30AD\u30E5\u30A6", stats: { stamina: 65, might: 55, intellect: 112, virtue: 70 }, loyalty: 60, scenarios: { "1": { kind: "wild", faction: null, city: 7 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u525B\u76F4\u8B00\u58EB\uFF0C\u4E09\u7E37\u77ED\u9B1A\uFF0C\u9752\u888D\u65B9\u5DFE\uFF0C\u76EE\u5149\u70AF\u7136" }, { id: 344, name: "\u9B4F\u7E8C", kana: "\u30AE\u30BE\u30AF", stats: { stamina: 75, might: 78, intellect: 55, virtue: 45 }, loyalty: 50, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5442\u5E03\u90E8\u5C07\uFF0C\u77ED\u9B1A\u95CA\u9762\uFF0C\u7070\u7532\u76AE\u76D4\uFF0C\u795E\u8272\u6E38\u79FB" }, { id: 345, name: "\u5B8B\u61B2", kana: "\u30BD\u30A6\u30B1\u30F3", stats: { stamina: 78, might: 82, intellect: 50, virtue: 40 }, loyalty: 50, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5442\u5E03\u820A\u90E8\uFF0C\u6FC3\u7709\u65B9\u81C9\uFF0C\u9ED1\u7532\u9577\u5200\uFF0C\u8209\u6B62\u7C97\u8C6A" }, { id: 346, name: "\u90DD\u840C", kana: "\u30AB\u30AF\u30DC\u30A6", stats: { stamina: 75, might: 80, intellect: 45, virtue: 40 }, loyalty: 50, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 22 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6CB3\u5167\u608D\u5352\uFF0C\u6EFF\u81C9\u9B0D\u6E23\uFF0C\u8910\u7532\u77ED\u65A7\uFF0C\u76EE\u5149\u6D6E\u8E81" }, { id: 347, name: "\u66F9\u6027", kana: "\u30BD\u30A6\u30BB\u30A4", stats: { stamina: 72, might: 78, intellect: 55, virtue: 45 }, loyalty: 50, scenarios: { "1": { kind: "subordinate", faction: "\u8463\u5353", city: 22 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5442\u5E03\u8ECD\u6821\uFF0C\u7626\u9577\u51B7\u9762\uFF0C\u9752\u7070\u8F15\u7532\uFF0C\u64C5\u5C04\u5584\u6230" }, { id: 348, name: "\u81E7\u9738", kana: "\u30BE\u30A6\u30CF", stats: { stamina: 85, might: 100, intellect: 70, virtue: 60 }, loyalty: 70, scenarios: { "1": { kind: "wild", faction: null, city: 5 }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 } }, manual: {}, appearance: "\u6CF0\u5C71\u8C6A\u5E25\uFF0C\u864E\u76EE\u866F\u9AEF\uFF0C\u9ED1\u7532\u7D05\u888D\uFF0C\u6C23\u52E2\u96C4\u70C8" }, { id: 349, name: "\u5B6B\u89C0", kana: "\u30BD\u30F3\u30AB\u30F3", stats: { stamina: 78, might: 85, intellect: 60, virtue: 50 }, loyalty: 65, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6CF0\u5C71\u9A4D\u5C07\uFF0C\u77ED\u9B1A\u9ED1\u9762\uFF0C\u8910\u7532\u9577\u69CD\uFF0C\u6027\u60C5\u525B\u70C8" }, { id: 350, name: "\u5433\u6566", kana: "\u30B4\u30C8\u30F3", stats: { stamina: 75, might: 80, intellect: 50, virtue: 45 }, loyalty: 55, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6CF0\u5C71\u6B66\u4EBA\uFF0C\u5713\u81C9\u6FC3\u7709\uFF0C\u7070\u7532\u8170\u5200\uFF0C\u6C89\u9ED8\u5BE1\u8A00" }, { id: 351, name: "\u5C39\u79AE", kana: "\u30A4\u30F3\u30E9\u30A4", stats: { stamina: 74, might: 82, intellect: 50, virtue: 45 }, loyalty: 55, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6CF0\u5C71\u504F\u5C07\uFF0C\u7626\u524A\u77ED\u9B1A\uFF0C\u9752\u7532\u6301\u77DB\uFF0C\u76EE\u5149\u92B3\u5229" }, { id: 352, name: "\u5F35\u71D5", kana: "\u30C1\u30E7\u30A6\u30A8\u30F3", stats: { stamina: 88, might: 95, intellect: 70, virtue: 65 }, loyalty: 70, scenarios: { "1": { kind: "wild", faction: null, city: 4 }, "2": { kind: "wild", faction: null, city: 4 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 4 } }, manual: {}, appearance: "\u9ED1\u5C71\u7D71\u5E25\uFF0C\u77EF\u5065\u7CBE\u608D\uFF0C\u7070\u9ED1\u8F15\u7532\uFF0C\u76EE\u5149\u9748\u52D5" }, { id: 353, name: "\u4E8E\u6BD2", kana: "\u30A6\u30C9\u30AF", stats: { stamina: 78, might: 82, intellect: 45, virtue: 30 }, loyalty: 50, scenarios: { "1": { kind: "wild", faction: null, city: 4 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u9ED1\u5C71\u8CCA\u5C07\uFF0C\u84EC\u9AEE\u57A2\u9762\uFF0C\u7834\u721B\u76AE\u7532\uFF0C\u795E\u8272\u51F6\u608D" }, { id: 354, name: "\u772D\u56FA", kana: "\u30B1\u30A4\u30B3", stats: { stamina: 76, might: 80, intellect: 50, virtue: 35 }, loyalty: 50, scenarios: { "1": { kind: "wild", faction: null, city: 4 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u9ED1\u5C71\u5C0F\u5E25\uFF0C\u77ED\u9B1A\u51B7\u9762\uFF0C\u96DC\u8272\u76AE\u7532\uFF0C\u8209\u6B62\u7C97\u91CE" }, { id: 355, name: "\u5289\u5CB1", kana: "\u30EA\u30E5\u30A6\u30BF\u30A4", stats: { stamina: 65, might: 60, intellect: 72, virtue: 70 }, loyalty: 65, scenarios: { "1": { kind: "wild", faction: null, city: 24 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6F22\u5BA4\u5B97\u89AA\uFF0C\u9577\u9B1A\u65B9\u81C9\uFF0C\u6731\u7D05\u5B98\u888D\uFF0C\u795E\u60C5\u77DC\u8CB4" }, { id: 356, name: "\u6A4B\u7441", kana: "\u30AD\u30E7\u30A6\u30DC\u30A6", stats: { stamina: 70, might: 68, intellect: 60, virtue: 75 }, loyalty: 70, scenarios: { "1": { kind: "wild", faction: null, city: 24 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6771\u90E1\u592A\u5B88\uFF0C\u4E09\u7E37\u9577\u9B1A\uFF0C\u9752\u888D\u7389\u5E36\uFF0C\u8209\u6B62\u5112\u96C5" }, { id: 357, name: "\u738B\u5321", kana: "\u30AA\u30A6\u30AD\u30E7\u30A6", stats: { stamina: 72, might: 75, intellect: 55, virtue: 60 }, loyalty: 65, scenarios: { "1": { kind: "wild", faction: null, city: 13 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6CB3\u5167\u540D\u58EB\uFF0C\u77ED\u9B1A\u9577\u8EAB\uFF0C\u7384\u8272\u5B98\u888D\uFF0C\u610F\u6C23\u98A8\u767C" }, { id: 358, name: "\u5F35\u9088", kana: "\u30C1\u30E7\u30A6\u30D0\u30AF", stats: { stamina: 68, might: 65, intellect: 72, virtue: 65 }, loyalty: 55, scenarios: { "1": { kind: "wild", faction: null, city: 15 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u9673\u7559\u540D\u58EB\uFF0C\u6E05\u7626\u9577\u9B1A\uFF0C\u7D20\u888D\u5E45\u5DFE\uFF0C\u795E\u8272\u8907\u96DC" }, { id: 359, name: "\u5F35\u8D85", kana: "\u30C1\u30E7\u30A6\u30C1\u30E7\u30A6", stats: { stamina: 70, might: 72, intellect: 60, virtue: 60 }, loyalty: 60, scenarios: { "1": { kind: "wild", faction: null, city: 15 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u9673\u7559\u8C6A\u5091\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u9752\u7532\u4F69\u528D\uFF0C\u8209\u6B62\u723D\u6717" }, { id: 360, name: "\u885B\u8332", kana: "\u30A8\u30A4\u30B8", stats: { stamina: 78, might: 80, intellect: 72, virtue: 85 }, loyalty: 85, scenarios: { "1": { kind: "subordinate", faction: "\u66F9\u64CD", city: 7 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u9673\u7559\u7FA9\u58EB\uFF0C\u6FC3\u9B1A\u91CD\u7532\uFF0C\u624B\u6301\u5927\u5200\uFF0C\u5FE0\u6BC5\u6C89\u96C4" }, { id: 361, name: "\u97D3\u99A5", kana: "\u30AB\u30F3\u30D5\u30AF", stats: { stamina: 60, might: 50, intellect: 65, virtue: 45 }, loyalty: 50, scenarios: { "1": { kind: "wild", faction: null, city: 4 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5180\u5DDE\u820A\u7267\uFF0C\u80A5\u9762\u77ED\u9B1A\uFF0C\u9326\u888D\u7389\u51A0\uFF0C\u795E\u8272\u602F\u61E6" }, { id: 362, name: "\u6DF3\u4E8E\u74CA", kana: "\u30B8\u30E5\u30F3\u30A6\u30B1\u30A4", stats: { stamina: 82, might: 85, intellect: 55, virtue: 45 }, loyalty: 60, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 7 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u8881\u8ECD\u5BBF\u5C07\uFF0C\u55DC\u9152\u7D05\u9762\uFF0C\u9ED1\u7532\u9577\u77DB\uFF0C\u8209\u6B62\u72C2\u50B2" }, { id: 363, name: "\u9EB4\u7FA9", kana: "\u30AD\u30AF\u30AE", stats: { stamina: 80, might: 98, intellect: 88, virtue: 55 }, loyalty: 60, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6DBC\u5DDE\u608D\u5C07\uFF0C\u51B7\u9762\u77ED\u9B1A\uFF0C\u7384\u7532\u767D\u888D\uFF0C\u5584\u7528\u5F37\u5F29" }, { id: 364, name: "\u727D\u62DB", kana: "\u30B1\u30F3\u30B7\u30E7\u30A6", stats: { stamina: 78, might: 85, intellect: 90, virtue: 80 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 4 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 4 } }, manual: {}, appearance: "\u5E7D\u5DDE\u5112\u5C07\uFF0C\u77ED\u9B1A\u9577\u9762\uFF0C\u9752\u7532\u6587\u888D\uFF0C\u76EE\u5149\u6C89\u6BC5" }, { id: 365, name: "\u7126\u89F8", kana: "\u30B7\u30E7\u30A6\u30B7\u30E7\u30AF", stats: { stamina: 74, might: 80, intellect: 55, virtue: 50 }, loyalty: 55, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 2 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5E7D\u5DDE\u6821\u5C09\uFF0C\u5713\u81C9\u9B0D\u6E23\uFF0C\u8910\u7532\u77ED\u5200\uFF0C\u6027\u60C5\u7C97\u76F4" }, { id: 366, name: "\u90ED\u63F4", kana: "\u30AB\u30AF\u30A8\u30F3", stats: { stamina: 76, might: 82, intellect: 65, virtue: 55 }, loyalty: 60, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u8881\u7D39", city: 21 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u8881\u6C0F\u5916\u5C07\uFF0C\u6FC3\u7709\u77ED\u9B1A\uFF0C\u9ED1\u7532\u7D05\u7E93\uFF0C\u6C23\u52E2\u51CC\u4EBA" }, { id: 367, name: "\u8463\u662D", kana: "\u30C8\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 58, might: 45, intellect: 105, virtue: 75 }, loyalty: 80, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 } }, manual: {}, appearance: "\u66F9\u9B4F\u8B00\u81E3\uFF0C\u6E05\u7626\u9577\u9B1A\uFF0C\u6DF1\u9752\u5B98\u888D\uFF0C\u76EE\u5149\u6DF1\u6C89" }, { id: 368, name: "\u6EFF\u5BF5", kana: "\u30DE\u30F3\u30C1\u30E7\u30A6", stats: { stamina: 68, might: 60, intellect: 102, virtue: 85 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {}, appearance: "\u57F7\u6CD5\u540D\u81E3\uFF0C\u65B9\u81C9\u77ED\u9B1A\uFF0C\u7384\u8272\u5B98\u888D\uFF0C\u795E\u60C5\u56B4\u5CFB" }, { id: 369, name: "\u674E\u901A", kana: "\u30EA\u30C4\u30A6", stats: { stamina: 82, might: 90, intellect: 65, virtue: 70 }, loyalty: 80, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 15 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6C5F\u590F\u8C6A\u5091\uFF0C\u864E\u80CC\u77ED\u9B1A\uFF0C\u9ED1\u7532\u9577\u5200\uFF0C\u52C7\u70C8\u679C\u6C7A" }, { id: 370, name: "\u5442\u8654", kana: "\u30EA\u30E7\u30B1\u30F3", stats: { stamina: 78, might: 84, intellect: 70, virtue: 72 }, loyalty: 75, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 6 } }, manual: {}, appearance: "\u5157\u5DDE\u6B66\u5C07\uFF0C\u6FC3\u9B1A\u95CA\u9762\uFF0C\u8910\u8272\u93A7\u7532\uFF0C\u6C89\u7A69\u5E79\u7DF4" }, { id: 371, name: "\u6BDB\u73A0", kana: "\u30E2\u30A6\u30AB\u30A4", stats: { stamina: 55, might: 45, intellect: 92, virtue: 85 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6E05\u5EC9\u6587\u81E3\uFF0C\u7626\u9762\u77ED\u9B1A\uFF0C\u7D20\u767D\u5B98\u888D\uFF0C\u76EE\u5149\u6E05\u6B63" }, { id: 372, name: "\u5D14\u7430", kana: "\u30B5\u30A4\u30A8\u30F3", stats: { stamina: 60, might: 50, intellect: 98, virtue: 88 }, loyalty: 80, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6E05\u6B63\u540D\u58EB\uFF0C\u9577\u9B1A\u7F8E\u9AEF\uFF0C\u9752\u888D\u9AD8\u51A0\uFF0C\u5100\u614B\u5A01\u91CD" }, { id: 373, name: "\u694A\u4FEE", kana: "\u30E8\u30A6\u30B7\u30E5\u30A6", stats: { stamina: 45, might: 40, intellect: 105, virtue: 55 }, loyalty: 60, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {}, appearance: "\u624D\u5B50\u5E55\u50DA\uFF0C\u767D\u9762\u77ED\u9B1A\uFF0C\u9326\u888D\u7389\u5E36\uFF0C\u7709\u5B87\u98DB\u63DA" }, { id: 374, name: "\u8CC8\u9035", kana: "\u30AB\u30AD", stats: { stamina: 62, might: 60, intellect: 98, virtue: 80 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 14 } }, manual: {}, appearance: "\u6CB3\u6771\u80FD\u81E3\uFF0C\u7626\u9577\u77ED\u9B1A\uFF0C\u8D6D\u8272\u5B98\u888D\uFF0C\u76EE\u5149\u679C\u6C7A" }, { id: 375, name: "\u937E\u7E47", kana: "\u30B7\u30E7\u30A6\u30E8\u30A6", stats: { stamina: 55, might: 30, intellect: 112, virtue: 85 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: {}, appearance: "\u66F8\u6CD5\u540D\u5BB6\uFF0C\u4E09\u7E37\u9577\u9B1A\uFF0C\u7D2B\u888D\u7389\u51A0\uFF0C\u6C23\u5EA6\u96CD\u5BB9" }, { id: 376, name: "\u937E\u6703", kana: "\u30B7\u30E7\u30A6\u30AB\u30A4", stats: { stamina: 65, might: 70, intellect: 110, virtue: 55 }, loyalty: 70, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: {}, appearance: "\u5C11\u5E74\u624D\u4FCA\uFF0C\u767D\u9762\u7121\u9B1A\uFF0C\u9326\u888D\u7389\u51A0\uFF0C\u795E\u8272\u81EA\u8CA0" }, { id: 377, name: "\u9127\u827E", kana: "\u30C8\u30A6\u30AC\u30A4", stats: { stamina: 78, might: 92, intellect: 118, virtue: 80 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 15 } }, manual: {}, appearance: "\u5BD2\u9580\u540D\u5C07\uFF0C\u53E3\u5403\u8C8C\u6A38\uFF0C\u7070\u7532\u820A\u888D\uFF0C\u76EE\u5149\u5805\u5FCD" }, { id: 378, name: "\u90DD\u662D", kana: "\u30AB\u30AF\u30B7\u30E7\u30A6", stats: { stamina: 85, might: 92, intellect: 92, virtue: 85 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 23 } }, manual: {}, appearance: "\u9673\u5009\u5B88\u5C07\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u9ED1\u7532\u9435\u76D4\uFF0C\u795E\u8272\u525B\u6BC5" }, { id: 379, name: "\u5B6B\u7B56", kana: "\u30BD\u30F3\u30B5\u30AF", stats: { stamina: 100, might: 115, intellect: 85, virtue: 80 }, loyalty: 95, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6C5F\u6771\u5C0F\u9738\u738B\uFF0C\u82F1\u59FF\u52C3\u767C\uFF0C\u9280\u7532\u7D05\u888D\uFF0C\u76EE\u82E5\u6717\u661F" }, { id: 380, name: "\u5B6B\u975C", kana: "\u30BD\u30F3\u30BB\u30A4", stats: { stamina: 72, might: 70, intellect: 82, virtue: 85 }, loyalty: 88, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5B6B\u6C0F\u9577\u8F29\uFF0C\u9577\u9B1A\u9752\u888D\uFF0C\u8209\u6B62\u6C89\u7A69\uFF0C\u5584\u64AB\u90E8\u773E" }, { id: 381, name: "\u5B6B\u8CC1", kana: "\u30BD\u30F3\u30D5\u30F3", stats: { stamina: 78, might: 80, intellect: 70, virtue: 80 }, loyalty: 85, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5B6B\u6C0F\u5B97\u5C07\uFF0C\u6FC3\u9B1A\u9ED1\u7532\uFF0C\u6301\u77DB\u7ACB\u99AC\uFF0C\u5FE0\u539A\u525B\u76F4" }, { id: 382, name: "\u5B6B\u8F14", kana: "\u30BD\u30F3\u30DB", stats: { stamina: 75, might: 78, intellect: 68, virtue: 75 }, loyalty: 80, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5B97\u5BA4\u6B66\u5C07\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u9752\u7532\u7D05\u7E93\uFF0C\u795E\u8272\u51DD\u91CD" }, { id: 383, name: "\u5B6B\u768E", kana: "\u30BD\u30F3\u30B3\u30A6", stats: { stamina: 82, might: 85, intellect: 75, virtue: 80 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 17 } }, manual: {}, appearance: "\u5B6B\u6C0F\u864E\u5C07\uFF0C\u82F1\u6B66\u77ED\u9B1A\uFF0C\u9280\u7532\u767D\u888D\uFF0C\u76EE\u5149\u679C\u6C7A" }, { id: 384, name: "\u5B6B\u5950", kana: "\u30BD\u30F3\u30AB\u30F3", stats: { stamina: 78, might: 80, intellect: 70, virtue: 78 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 } }, manual: {}, appearance: "\u5B97\u5BA4\u5112\u5C07\uFF0C\u767D\u9762\u77ED\u9B1A\uFF0C\u9752\u7532\u9577\u888D\uFF0C\u8209\u6B62\u6EAB\u96C5" }, { id: 385, name: "\u5B6B\u745C", kana: "\u30BD\u30F3\u30E6", stats: { stamina: 80, might: 82, intellect: 72, virtue: 80 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u4E39\u967D\u5B97\u5E25\uFF0C\u6FC3\u7709\u77ED\u9B1A\uFF0C\u9ED1\u7532\u7D05\u888D\uFF0C\u6027\u60C5\u8C6A\u723D" }, { id: 386, name: "\u5B6B\u97F6", kana: "\u30BD\u30F3\u30B7\u30E7\u30A6", stats: { stamina: 85, might: 88, intellect: 76, virtue: 82 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {}, appearance: "\u4EAC\u53E3\u5BBF\u5C07\uFF0C\u864E\u76EE\u866F\u9AEF\uFF0C\u9435\u7532\u9577\u69CD\uFF0C\u5A01\u98A8\u51DC\u51DC" }, { id: 387, name: "\u5B6B\u7FCA", kana: "\u30BD\u30F3\u30E8\u30AF", stats: { stamina: 85, might: 90, intellect: 55, virtue: 60 }, loyalty: 75, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5B6B\u6C0F\u9A4D\u5C07\uFF0C\u8C79\u982D\u74B0\u773C\uFF0C\u9ED1\u7532\u77ED\u65A7\uFF0C\u6027\u60C5\u66B4\u8E81" }, { id: 388, name: "\u5B6B\u5321", kana: "\u30BD\u30F3\u30AD\u30E7\u30A6", stats: { stamina: 70, might: 72, intellect: 60, virtue: 70 }, loyalty: 80, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5B6B\u6C0F\u5C11\u5B50\uFF0C\u5713\u81C9\u5C11\u5E74\uFF0C\u9752\u888D\u8F15\u7532\uFF0C\u8209\u6B62\u9766\u8146" }, { id: 389, name: "\u5433\u666F", kana: "\u30B4\u30B1\u30A4", stats: { stamina: 78, might: 78, intellect: 70, virtue: 80 }, loyalty: 88, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5B6B\u6C0F\u59FB\u89AA\uFF0C\u6FC3\u9B1A\u91CD\u7532\uFF0C\u624B\u6301\u5927\u5200\uFF0C\u5FE0\u52C7\u6C89\u7A69" }, { id: 390, name: "\u5F90\u7428", kana: "\u30B8\u30E7\u30B3\u30F3", stats: { stamina: 76, might: 80, intellect: 65, virtue: 75 }, loyalty: 85, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6C5F\u6771\u5B97\u59FB\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u9280\u7070\u93A7\u7532\uFF0C\u52C7\u5065\u5584\u6230" }, { id: 391, name: "\u7956\u8302", kana: "\u30BD\u30E2", stats: { stamina: 78, might: 82, intellect: 60, virtue: 80 }, loyalty: 90, scenarios: { "1": { kind: "subordinate", faction: "\u5B6B\u5805", city: 19 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5B6B\u5805\u89AA\u885B\uFF0C\u6EFF\u81C9\u866F\u9AEF\uFF0C\u8D64\u8272\u982D\u5DFE\uFF0C\u5FE0\u70C8\u525B\u731B" }, { id: 392, name: "\u8523\u6B3D", kana: "\u30B7\u30E7\u30A6\u30AD\u30F3", stats: { stamina: 88, might: 92, intellect: 72, virtue: 80 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 18 } }, manual: {}, appearance: "\u6C5F\u6771\u5BBF\u5C07\uFF0C\u864E\u80CC\u77ED\u9B1A\uFF0C\u9ED1\u7532\u9577\u77DB\uFF0C\u6C89\u6BC5\u5BE1\u8A00" }, { id: 393, name: "\u51CC\u64CD", kana: "\u30EA\u30E7\u30A6\u30BD\u30A6", stats: { stamina: 85, might: 90, intellect: 60, virtue: 70 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u51CC\u7D71\u4E4B\u7236\uFF0C\u96C4\u58EF\u866F\u9AEF\uFF0C\u8D64\u7532\u767D\u888D\uFF0C\u52C7\u731B\u8F15\u6575" }, { id: 394, name: "\u5442\u5CB1", kana: "\u30EA\u30E7\u30BF\u30A4", stats: { stamina: 85, might: 88, intellect: 82, virtue: 85 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 20 } }, manual: {}, appearance: "\u6C5F\u6771\u8001\u5C07\uFF0C\u7070\u767D\u9577\u9B1A\uFF0C\u9752\u7532\u6230\u888D\uFF0C\u76EE\u5149\u6DF1\u9060" }, { id: 395, name: "\u8CC0\u9F4A", kana: "\u30AC\u30BB\u30A4", stats: { stamina: 88, might: 92, intellect: 84, virtue: 80 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 } }, manual: {}, appearance: "\u5C71\u8D8A\u540D\u5C07\uFF0C\u77ED\u9B1A\u95CA\u9762\uFF0C\u9ED1\u7532\u9326\u888D\uFF0C\u6C23\u5EA6\u5A01\u56B4" }, { id: 396, name: "\u5168\u67D4", kana: "\u30BC\u30F3\u30B8\u30E5\u30A6", stats: { stamina: 72, might: 75, intellect: 70, virtue: 78 }, loyalty: 82, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 } }, manual: {}, appearance: "\u6842\u967D\u592A\u5B88\uFF0C\u9577\u9B1A\u6E05\u7626\uFF0C\u9752\u888D\u8EDF\u7532\uFF0C\u8209\u6B62\u6EAB\u548C" }, { id: 397, name: "\u6731\u64DA", kana: "\u30B7\u30E5\u30AD\u30E7", stats: { stamina: 70, might: 65, intellect: 82, virtue: 85 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {}, appearance: "\u5433\u90E1\u540D\u58EB\uFF0C\u767D\u9762\u9577\u9B1A\uFF0C\u7D2B\u888D\u7389\u5E36\uFF0C\u98A8\u5EA6\u5112\u96C5" }, { id: 398, name: "\u99F1\u7D71", kana: "\u30E9\u30AF\u30C8\u30A6", stats: { stamina: 72, might: 70, intellect: 88, virtue: 88 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 10 } }, manual: {}, appearance: "\u6703\u7A3D\u6587\u540F\uFF0C\u6E05\u7626\u77ED\u9B1A\uFF0C\u7D20\u9752\u5B98\u888D\uFF0C\u5FC3\u7E6B\u767E\u59D3" }, { id: 399, name: "\u5F35\u6EAB", kana: "\u30C1\u30E7\u30A6\u30AA\u30F3", stats: { stamina: 65, might: 60, intellect: 92, virtue: 80 }, loyalty: 82, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {}, appearance: "\u5433\u4E2D\u624D\u4FCA\uFF0C\u767D\u9762\u77ED\u9B1A\uFF0C\u9326\u888D\u9AD8\u51A0\uFF0C\u795E\u8272\u6E05\u6717" }, { id: 400, name: "\u6B65\u9A2D", kana: "\u30DB\u30B7\u30C4", stats: { stamina: 75, might: 78, intellect: 90, virtue: 82 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 11 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 12 } }, manual: {}, appearance: "\u6DEE\u9670\u540D\u58EB\uFF0C\u9577\u9B1A\u9752\u888D\uFF0C\u624B\u63E1\u5175\u66F8\uFF0C\u6C89\u975C\u591A\u8B00" }, { id: 401, name: "\u859B\u7D9C", kana: "\u30BB\u30C4\u30BD\u30A6", stats: { stamina: 60, might: 50, intellect: 88, virtue: 80 }, loyalty: 82, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 29 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 12 } }, manual: {}, appearance: "\u4EA4\u5DDE\u6587\u81E3\uFF0C\u7626\u524A\u77ED\u9B1A\uFF0C\u7D20\u888D\u5E03\u51A0\uFF0C\u535A\u5B78\u591A\u8B58" }, { id: 402, name: "\u8AF8\u845B\u606A", kana: "\u30B7\u30E7\u30AB\u30C4\u30AB\u30AF", stats: { stamina: 70, might: 75, intellect: 115, virtue: 60 }, loyalty: 75, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {}, appearance: "\u8AF8\u845B\u4E4B\u59EA\uFF0C\u767D\u9762\u77ED\u9B1A\uFF0C\u9326\u888D\u7389\u51A0\uFF0C\u6043\u624D\u50B2\u7269" }, { id: 403, name: "\u6731\u7570", kana: "\u30B7\u30E5\u30A4", stats: { stamina: 82, might: 88, intellect: 72, virtue: 70 }, loyalty: 82, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 18 } }, manual: {}, appearance: "\u6731\u6C0F\u5C11\u5C07\uFF0C\u82F1\u6B66\u77ED\u9B1A\uFF0C\u9280\u7532\u767D\u888D\uFF0C\u679C\u92B3\u597D\u52DD" }, { id: 404, name: "\u7559\u8D0A", kana: "\u30EA\u30E5\u30A6\u30B5\u30F3", stats: { stamina: 85, might: 90, intellect: 70, virtue: 78 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {}, appearance: "\u6771\u5433\u9A4D\u5C07\uFF0C\u9ED1\u9762\u866F\u9AEF\uFF0C\u8D64\u7532\u9577\u5200\uFF0C\u5FE0\u52C7\u525B\u70C8" }, { id: 405, name: "\u9678\u6297", kana: "\u30EA\u30AF\u30B3\u30A6", stats: { stamina: 82, might: 85, intellect: 112, virtue: 88 }, loyalty: 92, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 17 } }, manual: {}, appearance: "\u9678\u905C\u4E4B\u5B50\uFF0C\u6E05\u4FCA\u77ED\u9B1A\uFF0C\u767D\u888D\u9280\u7532\uFF0C\u6C89\u6BC5\u591A\u8B00" }, { id: 406, name: "\u80E1\u7D9C", kana: "\u30B3\u30BD\u30A6", stats: { stamina: 68, might: 65, intellect: 90, virtue: 82 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {}, appearance: "\u5B6B\u6B0A\u5E55\u50DA\uFF0C\u77ED\u9B1A\u6E05\u7626\uFF0C\u9752\u888D\u57F7\u7C21\uFF0C\u6A5F\u654F\u5E79\u7DF4" }, { id: 407, name: "\u662F\u5100", kana: "\u30B7\u30AE", stats: { stamina: 62, might: 55, intellect: 88, virtue: 85 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 9 } }, manual: {}, appearance: "\u6771\u5433\u8001\u81E3\uFF0C\u82B1\u767D\u9577\u9B1A\uFF0C\u7D20\u8272\u5B98\u888D\uFF0C\u8B39\u614E\u5BE1\u8A00" }, { id: 408, name: "\u5289\u7426", kana: "\u30EA\u30E5\u30A6\u30AD", stats: { stamina: 65, might: 60, intellect: 75, virtue: 80 }, loyalty: 85, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u834A\u5DDE\u9577\u5B50\uFF0C\u6E05\u7626\u6182\u9B31\uFF0C\u9752\u888D\u7389\u51A0\uFF0C\u795E\u8272\u4E0D\u5B89" }, { id: 409, name: "\u5289\u742E", kana: "\u30EA\u30E5\u30A6\u30BD\u30A6", stats: { stamina: 58, might: 50, intellect: 60, virtue: 55 }, loyalty: 70, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 5 } }, manual: {}, appearance: "\u834A\u5DDE\u5E7C\u5B50\uFF0C\u767D\u80D6\u602F\u61E6\uFF0C\u9326\u888D\u7389\u5E36\uFF0C\u76EE\u5149\u9583\u720D" }, { id: 410, name: "\u8521\u548C", kana: "\u30B5\u30A4\u30AB", stats: { stamina: 70, might: 72, intellect: 55, virtue: 40 }, loyalty: 60, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u8521\u6C0F\u5B97\u89AA\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u7070\u7532\u6301\u77DB\uFF0C\u795E\u8272\u6D6E\u8E81" }, { id: 411, name: "\u8521\u4E2D", kana: "\u30B5\u30A4\u30C1\u30E5\u30A6", stats: { stamina: 68, might: 70, intellect: 50, virtue: 40 }, loyalty: 55, scenarios: { "1": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u8521\u6C0F\u504F\u5C07\uFF0C\u7626\u9577\u77ED\u9B1A\uFF0C\u8910\u7532\u8170\u5200\uFF0C\u8209\u6B62\u8F15\u6D6E" }, { id: 412, name: "\u738B\u5A01", kana: "\u30AA\u30A6\u30A4", stats: { stamina: 78, might: 80, intellect: 65, virtue: 70 }, loyalty: 80, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 17 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u834A\u5DDE\u6B66\u5C07\uFF0C\u6FC3\u9B1A\u91CD\u7532\uFF0C\u624B\u6301\u9577\u5200\uFF0C\u5FE0\u52C7\u6C89\u8457" }, { id: 413, name: "\u9127\u7FA9", kana: "\u30C8\u30A6\u30AE", stats: { stamina: 70, might: 68, intellect: 70, virtue: 70 }, loyalty: 75, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 18 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u834A\u5DDE\u6587\u540F\uFF0C\u9577\u9B1A\u9752\u888D\uFF0C\u624B\u6367\u6587\u66F8\uFF0C\u795E\u8272\u8B39\u614E" }, { id: 414, name: "\u5289\u5148", kana: "\u30EA\u30E5\u30A6\u30BB\u30F3", stats: { stamina: 72, might: 65, intellect: 85, virtue: 80 }, loyalty: 82, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 17 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {}, appearance: "\u834A\u5DDE\u5225\u99D5\uFF0C\u4E09\u7E37\u9577\u9B1A\uFF0C\u6DF1\u9752\u5B98\u888D\uFF0C\u5584\u65BC\u8FAD\u4EE4" }, { id: 415, name: "\u97D3\u5D69", kana: "\u30AB\u30F3\u30B9\u30A6", stats: { stamina: 70, might: 60, intellect: 85, virtue: 75 }, loyalty: 78, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 18 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {}, appearance: "\u834A\u5DDE\u5F9E\u4E8B\uFF0C\u82B1\u767D\u77ED\u9B1A\uFF0C\u7D20\u888D\u5E03\u51A0\uFF0C\u8001\u6210\u6301\u91CD" }, { id: 416, name: "\u5085\u5DFD", kana: "\u30D5\u30BD\u30F3", stats: { stamina: 60, might: 50, intellect: 90, virtue: 55 }, loyalty: 60, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5289\u8868", city: 26 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 24 } }, manual: {}, appearance: "\u834A\u5DDE\u8AAA\u5BA2\uFF0C\u767D\u9762\u77ED\u9B1A\uFF0C\u9326\u888D\u7389\u5E36\uFF0C\u5DE7\u8A00\u5584\u8FAF" }, { id: 417, name: "\u5F35\u6B66", kana: "\u30C1\u30E7\u30A6\u30D6", stats: { stamina: 76, might: 80, intellect: 50, virtue: 40 }, loyalty: 50, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 17 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6C5F\u590F\u76DC\u9B41\uFF0C\u6EFF\u81C9\u9B0D\u6E23\uFF0C\u7834\u820A\u76AE\u7532\uFF0C\u795E\u8272\u5147\u608D" }, { id: 418, name: "\u9673\u5B6B", kana: "\u30C1\u30F3\u30BD\u30F3", stats: { stamina: 74, might: 78, intellect: 45, virtue: 35 }, loyalty: 50, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 17 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6C5F\u590F\u8CCA\u9996\uFF0C\u7626\u524A\u9ED1\u9762\uFF0C\u96DC\u7532\u77ED\u5200\uFF0C\u76EE\u5149\u9583\u720D" }, { id: 419, name: "\u99AC\u4F11", kana: "\u30D0\u30AD\u30E5\u30A6", stats: { stamina: 82, might: 88, intellect: 62, virtue: 80 }, loyalty: 90, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u99AC\u9A30\u6B21\u5B50\uFF0C\u767D\u9762\u77ED\u9B1A\uFF0C\u9280\u7532\u767D\u888D\uFF0C\u82F1\u6C23\u52C3\u52C3" }, { id: 420, name: "\u99AC\u9435", kana: "\u30D0\u30C6\u30C4", stats: { stamina: 80, might: 86, intellect: 58, virtue: 78 }, loyalty: 88, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 35 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u99AC\u9A30\u5E7C\u5B50\uFF0C\u6FC3\u7709\u65B9\u81C9\uFF0C\u8D64\u7532\u7D05\u7E93\uFF0C\u52C7\u5065\u5C11\u8A00" }, { id: 421, name: "\u674E\u582A", kana: "\u30EA\u30AB\u30F3", stats: { stamina: 80, might: 85, intellect: 55, virtue: 60 }, loyalty: 65, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 30 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u95DC\u4E2D\u8ECD\u95A5\uFF0C\u77ED\u9B1A\u9ED1\u9762\uFF0C\u8910\u7532\u9577\u5200\uFF0C\u6027\u60C5\u5F6A\u608D" }, { id: 422, name: "\u5F35\u6A6B", kana: "\u30C1\u30E7\u30A6\u30AA\u30A6", stats: { stamina: 78, might: 84, intellect: 58, virtue: 62 }, loyalty: 65, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 30 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u95DC\u4E2D\u608D\u5C07\uFF0C\u866F\u9AEF\u95CA\u9762\uFF0C\u7384\u7532\u6301\u77DB\uFF0C\u6840\u9A41\u4E0D\u99B4" }, { id: 423, name: "\u6210\u5B9C", kana: "\u30BB\u30A4\u30AE", stats: { stamina: 76, might: 82, intellect: 55, virtue: 60 }, loyalty: 65, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 34 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u897F\u6DBC\u5C07\u9818\uFF0C\u7626\u9577\u77ED\u9B1A\uFF0C\u7070\u7532\u8D64\u5DFE\uFF0C\u76EE\u5149\u92B3\u5229" }, { id: 424, name: "\u95BB\u884C", kana: "\u30A8\u30F3\u30B3\u30A6", stats: { stamina: 80, might: 85, intellect: 70, virtue: 65 }, loyalty: 70, scenarios: { "1": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "2": { kind: "subordinate", faction: "\u99AC\u9A30", city: 36 }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 22 } }, manual: {}, appearance: "\u97D3\u9042\u5916\u7525\uFF0C\u51B7\u9762\u77ED\u9B1A\uFF0C\u9ED1\u7532\u9577\u69CD\uFF0C\u52C7\u6BC5\u679C\u6C7A" }, { id: 425, name: "\u56B4\u7DB2", kana: "\u30B2\u30F3\u30E2\u30A6", stats: { stamina: 85, might: 90, intellect: 65, virtue: 75 }, loyalty: 85, scenarios: { "1": { kind: "subordinate", faction: "\u516C\u5B6B\u74DA", city: 2 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u767D\u99AC\u7FA9\u5F9E\uFF0C\u767D\u888D\u767D\u7532\uFF0C\u77ED\u9B1A\u51B7\u9762\uFF0C\u9A0E\u5C04\u7CBE\u7D55" }, { id: 426, name: "\u7530\u6977", kana: "\u30C7\u30F3\u30AB\u30A4", stats: { stamina: 75, might: 78, intellect: 65, virtue: 70 }, loyalty: 80, scenarios: { "1": { kind: "subordinate", faction: "\u516C\u5B6B\u74DA", city: 2 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5E7D\u5DDE\u5C07\u9818\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u9752\u7532\u7D05\u7E93\uFF0C\u6C89\u7A69\u6301\u91CD" }, { id: 427, name: "\u55AE\u7D93", kana: "\u30BF\u30F3\u30B1\u30A4", stats: { stamina: 72, might: 75, intellect: 60, virtue: 65 }, loyalty: 75, scenarios: { "1": { kind: "subordinate", faction: "\u516C\u5B6B\u74DA", city: 2 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5E7D\u5DDE\u6821\u5C09\uFF0C\u6FC3\u7709\u77ED\u9B1A\uFF0C\u8910\u7532\u9577\u77DB\uFF0C\u6027\u683C\u525B\u76F4" }, { id: 428, name: "\u516C\u5B6B\u8D8A", kana: "\u30B3\u30A6\u30BD\u30F3\u30A8\u30C4", stats: { stamina: 70, might: 75, intellect: 58, virtue: 70 }, loyalty: 90, scenarios: { "1": { kind: "subordinate", faction: "\u516C\u5B6B\u74DA", city: 2 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u516C\u5B6B\u65CF\u5F1F\uFF0C\u767D\u9762\u77ED\u9B1A\uFF0C\u9280\u7532\u767D\u888D\uFF0C\u5F85\u4EBA\u548C\u5584" }, { id: 429, name: "\u95DC\u9756", kana: "\u30AB\u30F3\u30BB\u30A4", stats: { stamina: 60, might: 55, intellect: 80, virtue: 65 }, loyalty: 75, scenarios: { "1": { kind: "subordinate", faction: "\u516C\u5B6B\u74DA", city: 2 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u516C\u5B6B\u5E55\u50DA\uFF0C\u6E05\u7626\u9577\u9B1A\uFF0C\u9752\u888D\u65B9\u5DFE\uFF0C\u9577\u65BC\u8B00\u5283" }, { id: 430, name: "\u7530\u8C6B", kana: "\u30C7\u30F3\u30E8", stats: { stamina: 78, might: 85, intellect: 90, virtue: 80 }, loyalty: 85, scenarios: { "1": { kind: "subordinate", faction: "\u516C\u5B6B\u74DA", city: 2 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u66F9\u64CD", city: 2 } }, manual: {}, appearance: "\u5E7D\u5DDE\u5112\u5C07\uFF0C\u77ED\u9B1A\u9577\u9762\uFF0C\u9752\u7532\u6587\u888D\uFF0C\u76EE\u5149\u6C89\u9060" }, { id: 431, name: "\u6B66\u5B89\u570B", kana: "\u30D6\u30A2\u30F3\u30B3\u30AF", stats: { stamina: 82, might: 88, intellect: 55, virtue: 80 }, loyalty: 85, scenarios: { "1": { kind: "subordinate", faction: "\u5B54\u878D", city: 5 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5317\u6D77\u52C7\u58EB\uFF0C\u864E\u80CC\u718A\u8170\uFF0C\u9ED1\u9435\u91CD\u7532\uFF0C\u624B\u6301\u9435\u939A" }, { id: 432, name: "\u66F9\u8C79", kana: "\u30BD\u30A6\u30D2\u30E7\u30A6", stats: { stamina: 65, might: 68, intellect: 55, virtue: 50 }, loyalty: 60, scenarios: { "1": { kind: "subordinate", faction: "\u9676\u8B19", city: 6 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5F90\u5DDE\u820A\u5C07\uFF0C\u5713\u81C9\u77ED\u9B1A\uFF0C\u8910\u7532\u8170\u5200\uFF0C\u6027\u60C5\u602F\u61E6" }, { id: 433, name: "\u8A31\u803D", kana: "\u30AD\u30E7\u30BF\u30F3", stats: { stamina: 62, might: 60, intellect: 58, virtue: 60 }, loyalty: 65, scenarios: { "1": { kind: "subordinate", faction: "\u9676\u8B19", city: 6 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5F90\u5DDE\u90FD\u5C09\uFF0C\u7626\u9577\u77ED\u9B1A\uFF0C\u9752\u7532\u6301\u77DB\uFF0C\u5584\u89C0\u98A8\u8272" }, { id: 434, name: "\u7B2E\u878D", kana: "\u30B5\u30AF\u30E6\u30A6", stats: { stamina: 70, might: 72, intellect: 65, virtue: 20 }, loyalty: 50, scenarios: { "1": { kind: "subordinate", faction: "\u9676\u8B19", city: 6 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u4E39\u967D\u8C6A\u5F37\uFF0C\u80A5\u9762\u77ED\u9B1A\uFF0C\u9326\u888D\u50E7\u73E0\uFF0C\u795E\u8272\u8CAA\u623E" }, { id: 435, name: "\u5468\u6615", kana: "\u30B7\u30E5\u30A6\u30AD\u30F3", stats: { stamina: 70, might: 75, intellect: 65, virtue: 70 }, loyalty: 75, scenarios: { "1": { kind: "subordinate", faction: "\u738B\u6717", city: 10 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6703\u7A3D\u540D\u58EB\uFF0C\u9577\u9B1A\u9752\u888D\uFF0C\u624B\u6301\u66F8\u5377\uFF0C\u6587\u6B66\u517C\u8CC7" }, { id: 436, name: "\u5F35\u52F3", kana: "\u30C1\u30E7\u30A6\u30AF\u30F3", stats: { stamina: 78, might: 88, intellect: 55, virtue: 50 }, loyalty: 65, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u8853", city: 9 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u8881\u8853\u5927\u5C07\uFF0C\u6FC3\u9B1A\u95CA\u9762\uFF0C\u9ED1\u7532\u9577\u77DB\uFF0C\u52C7\u800C\u5BE1\u8B00" }, { id: 437, name: "\u7D00\u9748", kana: "\u30AD\u30EC\u30A4", stats: { stamina: 88, might: 94, intellect: 60, virtue: 55 }, loyalty: 70, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u8853", city: 9 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6DEE\u5357\u731B\u5C07\uFF0C\u864E\u76EE\u866F\u9AEF\uFF0C\u7384\u7532\u4E09\u5C16\u5200\uFF0C\u5A01\u731B\u51FA\u540D" }, { id: 438, name: "\u9673\u862D", kana: "\u30C1\u30F3\u30E9\u30F3", stats: { stamina: 75, might: 78, intellect: 50, virtue: 45 }, loyalty: 55, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u8853", city: 9 }, "2": { kind: "wild", faction: null, city: 9 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5EEC\u6C5F\u504F\u5C07\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u7070\u7532\u6301\u5200\uFF0C\u53CD\u8986\u7121\u5E38" }, { id: 439, name: "\u96F7\u8584", kana: "\u30E9\u30A4\u30CF\u30AF", stats: { stamina: 72, might: 76, intellect: 48, virtue: 45 }, loyalty: 55, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u8853", city: 9 }, "2": { kind: "wild", faction: null, city: 9 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6DEE\u5357\u6B66\u592B\uFF0C\u6EFF\u81C9\u9B0D\u6E23\uFF0C\u8910\u7532\u77ED\u77DB\uFF0C\u6027\u60C5\u7C97\u9119" }, { id: 440, name: "\u694A\u5F18", kana: "\u30E8\u30A6\u30B3\u30A6", stats: { stamina: 60, might: 55, intellect: 80, virtue: 60 }, loyalty: 70, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u8853", city: 9 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u8881\u8853\u5E55\u50DA\uFF0C\u6E05\u7626\u77ED\u9B1A\uFF0C\u9752\u888D\u57F7\u7C21\uFF0C\u5584\u65BC\u9022\u8FCE" }, { id: 441, name: "\u95BB\u8C61", kana: "\u30A8\u30F3\u30B7\u30E7\u30A6", stats: { stamina: 58, might: 50, intellect: 82, virtue: 65 }, loyalty: 72, scenarios: { "1": { kind: "subordinate", faction: "\u8881\u8853", city: 9 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6DEE\u5357\u6587\u81E3\uFF0C\u4E09\u7E37\u9577\u9B1A\uFF0C\u7D20\u888D\u5E03\u51A0\uFF0C\u6562\u65BC\u76F4\u8AEB" }, { id: 442, name: "\u694A\u6602", kana: "\u30E8\u30A6\u30B3\u30A6", stats: { stamina: 78, might: 85, intellect: 60, virtue: 55 }, loyalty: 70, scenarios: { "1": { kind: "subordinate", faction: "\u5F35\u9B6F", city: 31 }, "2": { kind: "subordinate", faction: "\u5F35\u9B6F", city: 31 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6F22\u4E2D\u608D\u5C07\uFF0C\u6FC3\u9B1A\u9ED1\u7532\uFF0C\u624B\u6301\u5927\u5200\uFF0C\u51F6\u608D\u597D\u6230" }, { id: 443, name: "\u694A\u4EFB", kana: "\u30E8\u30A6\u30B8\u30F3", stats: { stamina: 76, might: 82, intellect: 62, virtue: 60 }, loyalty: 72, scenarios: { "1": { kind: "subordinate", faction: "\u5F35\u9B6F", city: 31 }, "2": { kind: "subordinate", faction: "\u5F35\u9B6F", city: 31 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6F22\u4E2D\u6B66\u5C07\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u9435\u7532\u9577\u77DB\uFF0C\u52C7\u6BC5\u6C89\u7A69" }, { id: 444, name: "\u694A\u677E", kana: "\u30E8\u30A6\u30B7\u30E7\u30A6", stats: { stamina: 55, might: 40, intellect: 65, virtue: 20 }, loyalty: 50, scenarios: { "1": { kind: "subordinate", faction: "\u5F35\u9B6F", city: 31 }, "2": { kind: "subordinate", faction: "\u5F35\u9B6F", city: 31 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6F22\u4E2D\u4F5E\u81E3\uFF0C\u7626\u524A\u77ED\u9B1A\uFF0C\u9326\u888D\u7389\u5E36\uFF0C\u8CAA\u8CC4\u5584\u8B92" }, { id: 445, name: "\u5F35\u885B", kana: "\u30C1\u30E7\u30A6\u30A8\u30A4", stats: { stamina: 80, might: 86, intellect: 65, virtue: 60 }, loyalty: 75, scenarios: { "1": { kind: "subordinate", faction: "\u5F35\u9B6F", city: 31 }, "2": { kind: "subordinate", faction: "\u5F35\u9B6F", city: 31 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5F35\u9B6F\u4E4B\u5F1F\uFF0C\u864E\u80CC\u77ED\u9B1A\uFF0C\u9ED1\u7532\u7D05\u888D\uFF0C\u52C7\u731B\u8E81\u9032" }, { id: 446, name: "\u58EB\u58F9", kana: "\u30B7\u30A4\u30C4", stats: { stamina: 62, might: 58, intellect: 70, virtue: 70 }, loyalty: 85, scenarios: { "1": { kind: "subordinate", faction: "\u58EB\u71EE", city: 20 }, "2": { kind: "subordinate", faction: "\u58EB\u71EE", city: 20 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 20 } }, manual: {}, appearance: "\u4EA4\u5DDE\u5B97\u5BA4\uFF0C\u9577\u9B1A\u9752\u888D\uFF0C\u8209\u6B62\u5112\u96C5\uFF0C\u5584\u7406\u653F\u52D9" }, { id: 447, name: "\u58EB\u6B66", kana: "\u30B7\u30E0", stats: { stamina: 60, might: 55, intellect: 65, virtue: 68 }, loyalty: 82, scenarios: { "1": { kind: "subordinate", faction: "\u58EB\u71EE", city: 20 }, "2": { kind: "subordinate", faction: "\u58EB\u71EE", city: 20 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 29 } }, manual: {}, appearance: "\u4EA4\u5DDE\u6B66\u5C07\uFF0C\u77ED\u9B1A\u65B9\u81C9\uFF0C\u9752\u7070\u8F15\u7532\uFF0C\u6C89\u9ED8\u5BE1\u8A00" }, { id: 448, name: "\u58EB\u5FBD", kana: "\u30B7\u30AD", stats: { stamina: 55, might: 50, intellect: 62, virtue: 55 }, loyalty: 70, scenarios: { "1": { kind: "subordinate", faction: "\u58EB\u71EE", city: 20 }, "2": { kind: "subordinate", faction: "\u58EB\u71EE", city: 29 }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 29 } }, manual: {}, appearance: "\u4EA4\u5DDE\u5C11\u723A\uFF0C\u767D\u9762\u7121\u9B1A\uFF0C\u9326\u888D\u7389\u51A0\uFF0C\u6027\u60C5\u9A55\u7E31" }, { id: 449, name: "\u7BA1\u4EA5", kana: "\u30AB\u30F3\u30AC\u30A4", stats: { stamina: 80, might: 90, intellect: 50, virtue: 40 }, loyalty: 60, scenarios: { "1": { kind: "wild", faction: null, city: 5 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u9EC3\u5DFE\u6E20\u5E25\uFF0C\u866F\u9AEF\u9ED1\u9762\uFF0C\u7834\u820A\u76AE\u7532\uFF0C\u624B\u6301\u9577\u5200" }, { id: 450, name: "\u56B4\u767D\u864E", kana: "\u30B2\u30F3\u30CF\u30AF\u30B3", stats: { stamina: 72, might: 80, intellect: 55, virtue: 50 }, loyalty: 60, scenarios: { "1": { kind: "wild", faction: null, city: 8 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6C5F\u6771\u5C71\u8CCA\uFF0C\u864E\u76EE\u77ED\u9B1A\uFF0C\u96DC\u8272\u76AE\u7532\uFF0C\u527D\u608D\u597D\u9B25" }, { id: 451, name: "\u5289\u7E47", kana: "\u30EA\u30E5\u30A6\u30E8\u30A6", stats: { stamina: 70, might: 68, intellect: 80, virtue: 75 }, loyalty: 78, scenarios: { "1": { kind: "wild", faction: null, city: 8 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6F22\u5BA4\u5B97\u89AA\uFF0C\u9577\u9B1A\u6E05\u7626\uFF0C\u6731\u7D05\u5B98\u888D\uFF0C\u529B\u4E0D\u5F9E\u5FC3" }, { id: 452, name: "\u8A31\u8CA2", kana: "\u30AD\u30E7\u30B3\u30A6", stats: { stamina: 62, might: 58, intellect: 72, virtue: 55 }, loyalty: 65, scenarios: { "1": { kind: "wild", faction: null, city: 8 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u5433\u90E1\u592A\u5B88\uFF0C\u7626\u9577\u77ED\u9B1A\uFF0C\u9752\u888D\u9AD8\u51A0\uFF0C\u795E\u8272\u9670\u6C89" }, { id: 453, name: "\u91D1\u65CB", kana: "\u30AD\u30F3\u30BB\u30F3", stats: { stamina: 72, might: 75, intellect: 65, virtue: 65 }, loyalty: 70, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 19 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6B66\u9675\u592A\u5B88\uFF0C\u6FC3\u9B1A\u65B9\u81C9\uFF0C\u9752\u7532\u9577\u77DB\uFF0C\u525B\u610E\u81EA\u7528" }, { id: 454, name: "\u5289\u5EA6", kana: "\u30EA\u30E5\u30A6\u30C9", stats: { stamina: 65, might: 60, intellect: 70, virtue: 72 }, loyalty: 75, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "wild", faction: null, city: 19 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u96F6\u9675\u592A\u5B88\uFF0C\u9577\u9B1A\u6E05\u7626\uFF0C\u7D20\u888D\u8EDF\u7532\uFF0C\u602F\u61E6\u591A\u616E" }, { id: 455, name: "\u8C82\u87EC", kana: "\u30C1\u30E7\u30A6\u30BB\u30F3", stats: { stamina: 55, might: 25, intellect: 70, virtue: 65 }, loyalty: 80, scenarios: { "1": { kind: "wild", faction: null, city: 14 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u7D55\u8272\u6B4C\u59EC\uFF0C\u9ED1\u9AEE\u73E0\u91F5\uFF0C\u7D05\u7D17\u821E\u8863\uFF0C\u773C\u6CE2\u542B\u6101" }, { id: 456, name: "\u5927\u55AC", kana: "\u30C0\u30A4\u30AD\u30E7\u30A6", stats: { stamina: 45, might: 20, intellect: 70, virtue: 90 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6C5F\u6771\u4F73\u4EBA\uFF0C\u96F2\u9B22\u73E0\u91F5\uFF0C\u6DE1\u9752\u7F85\u88D9\uFF0C\u6EAB\u5A49\u7AEF\u838A" }, { id: 457, name: "\u5C0F\u55AC", kana: "\u30B7\u30E7\u30A6\u30AD\u30E7\u30A6", stats: { stamina: 45, might: 20, intellect: 75, virtue: 90 }, loyalty: 88, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 19 }, "3": { kind: "absent", faction: null, city: null } }, manual: {}, appearance: "\u6C5F\u6771\u4F73\u4EBA\uFF0C\u7D05\u599D\u7389\u7C2A\uFF0C\u6DFA\u7D05\u7D17\u88D9\uFF0C\u9748\u79C0\u5B0C\u4FCF" }, { id: 458, name: "\u5B6B\u5C1A\u9999", kana: "\u30BD\u30F3\u30B7\u30E7\u30A6\u30B3\u30A6", stats: { stamina: 75, might: 80, intellect: 70, virtue: 82 }, loyalty: 90, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "subordinate", faction: "\u5B6B\u6B0A", city: 8 } }, manual: {}, appearance: "\u5B6B\u6C0F\u90E1\u4E3B\uFF0C\u77ED\u9AEE\u675F\u5DFE\uFF0C\u8D64\u7D05\u8F15\u7532\uFF0C\u5F13\u99AC\u98AF\u723D" }, { id: 459, name: "\u795D\u878D", kana: "\u30B7\u30E5\u30AF\u30E6\u30A6", stats: { stamina: 85, might: 92, intellect: 60, virtue: 70 }, loyalty: 80, scenarios: { "1": { kind: "absent", faction: null, city: null }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "wild", faction: null, city: 39 } }, manual: {}, appearance: "\u5357\u883B\u592B\u4EBA\uFF0C\u53E4\u9285\u819A\u8272\uFF0C\u7D05\u9ED1\u76AE\u7532\uFF0C\u8170\u61F8\u98DB\u5200" }, { id: 9e3, name: "\u516C\u5B6B\u74DA", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 2 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9001, name: "\u5289\u7109", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 37 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9002, name: "\u58EB\u71EE", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 20 }, "2": { kind: "lord", faction: null, city: 20 }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9003, name: "\u5B54\u878D", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 5 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9004, name: "\u738B\u6717", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 10 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9005, name: "\u8881\u8853", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 9 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }, { id: 9006, name: "\u9676\u8B19", kana: "", stats: { stamina: 78, might: 76, intellect: 70, virtue: 72 }, loyalty: null, scenarios: { "1": { kind: "lord", faction: null, city: 6 }, "2": { kind: "absent", faction: null, city: null }, "3": { kind: "absent", faction: null, city: null } }, manual: {} }], scenarios: [{ id: 1, year: 189, title: "\u6843\u5712\u7D50\u7FA9", subtitle: "\u653B\u7565\u672C\u6807\u9898\u65C1\u6807\u6CE8\u300C184\u5E74\uFF5E\u300D\uFF08\u9EC4\u5DFE\u4E4B\u4E71\u5E74\u4EE3\uFF09\uFF0C\u5B9E\u9645\u5F00\u5C40\u5E74\u4EFD\u4E3A 189 \u5E74\uFF08\u8BF4\u660E\u4E66 P.7 \u521D\u59CB\u8BBE\u5B9A\u753B\u9762\uFF1A189\u5E74/200\u5E74/215\u5E74\uFF09", lords: ["\u5289\u5099", "\u66F9\u64CD", "\u8463\u5353", "\u8881\u7D39", "\u5B6B\u5805", "\u5289\u8868", "\u99AC\u9A30"], owners: { "2": "\u516C\u5B6B\u74DA", "3": "\u5289\u5099", "4": "\u8881\u7D39", "5": "\u5B54\u878D", "6": "\u9676\u8B19", "7": "\u66F9\u64CD", "9": "\u8881\u8853", "10": "\u738B\u6717", "14": "\u8463\u5353", "16": "\u5289\u8868", "19": "\u5B6B\u5805", "20": "\u58EB\u71EE", "21": "\u8463\u5353", "22": "\u8463\u5353", "23": "\u8463\u5353", "26": "\u5289\u8868", "31": "\u5F35\u9B6F", "35": "\u99AC\u9A30", "36": "\u99AC\u9A30", "37": "\u5289\u7109", "38": "\u5289\u7109" }, officers: [{ officerId: 4, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 5, faction: "\u8881\u7D39", city: 4, kind: "lord" }, { officerId: 7, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 16, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 17, faction: null, city: 16, kind: "wild" }, { officerId: 20, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 24, faction: "\u8463\u5353", city: 23, kind: "subordinate" }, { officerId: 27, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 28, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 31, faction: "\u8463\u5353", city: 22, kind: "subordinate" }, { officerId: 32, faction: "\u5289\u5099", city: 3, kind: "subordinate" }, { officerId: 35, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 37, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 40, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 49, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 53, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 54, faction: "\u5289\u8868", city: 16, kind: "subordinate" }, { officerId: 56, faction: "\u8463\u5353", city: 21, kind: "subordinate" }, { officerId: 59, faction: "\u5289\u8868", city: 16, kind: "subordinate" }, { officerId: 68, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 74, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 85, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 89, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 95, faction: "\u5B6B\u5805", city: 19, kind: "lord" }, { officerId: 99, faction: "\u5289\u8868", city: 16, kind: "subordinate" }, { officerId: 104, faction: "\u8463\u5353", city: 23, kind: "subordinate" }, { officerId: 108, faction: "\u5289\u5099", city: 3, kind: "subordinate" }, { officerId: 110, faction: "\u5F35\u9B6F", city: 31, kind: "lord" }, { officerId: 116, faction: null, city: 7, kind: "wild" }, { officerId: 117, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 118, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 121, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 125, faction: "\u8463\u5353", city: 14, kind: "lord" }, { officerId: 126, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 129, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 132, faction: "\u99AC\u9A30", city: 35, kind: "lord" }, { officerId: 138, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 141, faction: null, city: 23, kind: "wild" }, { officerId: 143, faction: null, city: 35, kind: "wild" }, { officerId: 148, faction: "\u8463\u5353", city: 22, kind: "subordinate" }, { officerId: 152, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 153, faction: "\u8463\u5353", city: 21, kind: "subordinate" }, { officerId: 156, faction: "\u5289\u8868", city: 16, kind: "lord" }, { officerId: 163, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 165, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 168, faction: "\u5289\u5099", city: 3, kind: "lord" }, { officerId: 169, faction: "\u66F9\u64CD", city: 7, kind: "lord" }, { officerId: 325, faction: "\u5289\u7109", city: 37, kind: "subordinate" }, { officerId: 326, faction: "\u5289\u7109", city: 38, kind: "subordinate" }, { officerId: 328, faction: null, city: 7, kind: "wild" }, { officerId: 329, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 330, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 331, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 334, faction: "\u8463\u5353", city: 23, kind: "subordinate" }, { officerId: 335, faction: "\u8463\u5353", city: 23, kind: "subordinate" }, { officerId: 336, faction: "\u8463\u5353", city: 23, kind: "subordinate" }, { officerId: 337, faction: "\u8463\u5353", city: 23, kind: "subordinate" }, { officerId: 338, faction: "\u8463\u5353", city: 23, kind: "subordinate" }, { officerId: 339, faction: null, city: 21, kind: "wild" }, { officerId: 340, faction: null, city: 21, kind: "wild" }, { officerId: 341, faction: null, city: 21, kind: "wild" }, { officerId: 342, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 343, faction: null, city: 7, kind: "wild" }, { officerId: 344, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 345, faction: "\u8463\u5353", city: 14, kind: "subordinate" }, { officerId: 346, faction: "\u8463\u5353", city: 22, kind: "subordinate" }, { officerId: 347, faction: "\u8463\u5353", city: 22, kind: "subordinate" }, { officerId: 348, faction: null, city: 5, kind: "wild" }, { officerId: 352, faction: null, city: 4, kind: "wild" }, { officerId: 353, faction: null, city: 4, kind: "wild" }, { officerId: 354, faction: null, city: 4, kind: "wild" }, { officerId: 355, faction: null, city: 24, kind: "wild" }, { officerId: 356, faction: null, city: 24, kind: "wild" }, { officerId: 357, faction: null, city: 13, kind: "wild" }, { officerId: 358, faction: null, city: 15, kind: "wild" }, { officerId: 359, faction: null, city: 15, kind: "wild" }, { officerId: 360, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 361, faction: null, city: 4, kind: "wild" }, { officerId: 362, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 363, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 379, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 380, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 381, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 389, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 390, faction: "\u5B6B\u5805", city: 19, kind: "subordinate" }, { officerId: 391, faction: null, city: 19, kind: "wild" }, { officerId: 410, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 411, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 419, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 420, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 421, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 422, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 423, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 424, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 425, faction: "\u516C\u5B6B\u74DA", city: 2, kind: "subordinate" }, { officerId: 426, faction: "\u516C\u5B6B\u74DA", city: 2, kind: "subordinate" }, { officerId: 427, faction: "\u516C\u5B6B\u74DA", city: 2, kind: "subordinate" }, { officerId: 428, faction: "\u516C\u5B6B\u74DA", city: 2, kind: "subordinate" }, { officerId: 429, faction: "\u516C\u5B6B\u74DA", city: 2, kind: "subordinate" }, { officerId: 430, faction: "\u516C\u5B6B\u74DA", city: 2, kind: "subordinate" }, { officerId: 431, faction: "\u5B54\u878D", city: 5, kind: "subordinate" }, { officerId: 432, faction: "\u9676\u8B19", city: 6, kind: "subordinate" }, { officerId: 433, faction: "\u9676\u8B19", city: 6, kind: "subordinate" }, { officerId: 434, faction: "\u9676\u8B19", city: 6, kind: "subordinate" }, { officerId: 435, faction: "\u738B\u6717", city: 10, kind: "subordinate" }, { officerId: 436, faction: "\u8881\u8853", city: 9, kind: "subordinate" }, { officerId: 437, faction: "\u8881\u8853", city: 9, kind: "subordinate" }, { officerId: 438, faction: "\u8881\u8853", city: 9, kind: "subordinate" }, { officerId: 439, faction: "\u8881\u8853", city: 9, kind: "subordinate" }, { officerId: 440, faction: "\u8881\u8853", city: 9, kind: "subordinate" }, { officerId: 441, faction: "\u8881\u8853", city: 9, kind: "subordinate" }, { officerId: 442, faction: "\u5F35\u9B6F", city: 31, kind: "subordinate" }, { officerId: 443, faction: "\u5F35\u9B6F", city: 31, kind: "subordinate" }, { officerId: 444, faction: "\u5F35\u9B6F", city: 31, kind: "subordinate" }, { officerId: 445, faction: "\u5F35\u9B6F", city: 31, kind: "subordinate" }, { officerId: 446, faction: "\u58EB\u71EE", city: 20, kind: "subordinate" }, { officerId: 447, faction: "\u58EB\u71EE", city: 20, kind: "subordinate" }, { officerId: 448, faction: "\u58EB\u71EE", city: 20, kind: "subordinate" }, { officerId: 449, faction: null, city: 5, kind: "wild" }, { officerId: 450, faction: null, city: 8, kind: "wild" }, { officerId: 451, faction: null, city: 8, kind: "wild" }, { officerId: 452, faction: null, city: 8, kind: "wild" }, { officerId: 455, faction: null, city: 14, kind: "wild" }, { officerId: 9e3, faction: "\u516C\u5B6B\u74DA", city: 2, kind: "lord" }, { officerId: 9001, faction: "\u5289\u7109", city: 37, kind: "lord" }, { officerId: 9002, faction: "\u58EB\u71EE", city: 20, kind: "lord" }, { officerId: 9003, faction: "\u5B54\u878D", city: 5, kind: "lord" }, { officerId: 9004, faction: "\u738B\u6717", city: 10, kind: "lord" }, { officerId: 9005, faction: "\u8881\u8853", city: 9, kind: "lord" }, { officerId: 9006, faction: "\u9676\u8B19", city: 6, kind: "lord" }], cityStats: { "1": { gold: 1380, rice: 510, population: 186e3, production: 15, publicOrder: 71, taxRate: 40, defense: 28, troops: 724, weapons: 28, morale: 70 }, "2": { gold: 5600, rice: 2400, population: 284e3, production: 22, publicOrder: 57, taxRate: 40, defense: 32, troops: 6204, weapons: 344, morale: 66 }, "3": { gold: 8e3, rice: 3e3, population: 38e4, production: 30, publicOrder: 57, taxRate: 40, defense: 46, troops: 10050, weapons: 558, morale: 76 }, "4": { gold: 6500, rice: 3200, population: 424e3, production: 33, publicOrder: 56, taxRate: 40, defense: 61, troops: 13461, weapons: 747, morale: 77 }, "5": { gold: 6500, rice: 3200, population: 505e3, production: 39, publicOrder: 72, taxRate: 40, defense: 57, troops: 14797, weapons: 822, morale: 73 }, "6": { gold: 6500, rice: 3200, population: 513e3, production: 40, publicOrder: 69, taxRate: 40, defense: 46, troops: 11616, weapons: 645, morale: 64 }, "7": { gold: 5600, rice: 2400, population: 266e3, production: 21, publicOrder: 71, taxRate: 40, defense: 42, troops: 8122, weapons: 451, morale: 72 }, "8": { gold: 1950, rice: 960, population: 484e3, production: 38, publicOrder: 67, taxRate: 40, defense: 45, troops: 2424, weapons: 96, morale: 76 }, "9": { gold: 5600, rice: 2400, population: 326e3, production: 25, publicOrder: 61, taxRate: 40, defense: 35, troops: 6579, weapons: 365, morale: 75 }, "10": { gold: 5600, rice: 2400, population: 307e3, production: 24, publicOrder: 69, taxRate: 40, defense: 30, troops: 8131, weapons: 451, morale: 72 }, "11": { gold: 1380, rice: 510, population: 141e3, production: 11, publicOrder: 59, taxRate: 40, defense: 29, troops: 493, weapons: 20, morale: 78 }, "12": { gold: 1380, rice: 510, population: 124e3, production: 10, publicOrder: 63, taxRate: 40, defense: 22, troops: 316, weapons: 20, morale: 77 }, "13": { gold: 1680, rice: 720, population: 309e3, production: 24, publicOrder: 57, taxRate: 40, defense: 34, troops: 1623, weapons: 64, morale: 75 }, "14": { gold: 6500, rice: 3200, population: 494e3, production: 39, publicOrder: 72, taxRate: 40, defense: 59, troops: 15074, weapons: 837, morale: 66 }, "15": { gold: 1680, rice: 720, population: 294e3, production: 23, publicOrder: 60, taxRate: 40, defense: 33, troops: 1597, weapons: 63, morale: 78 }, "16": { gold: 5600, rice: 2400, population: 294e3, production: 23, publicOrder: 69, taxRate: 40, defense: 33, troops: 6152, weapons: 341, morale: 70 }, "17": { gold: 1680, rice: 720, population: 226e3, production: 18, publicOrder: 57, taxRate: 40, defense: 44, troops: 1676, weapons: 67, morale: 69 }, "18": { gold: 1680, rice: 720, population: 284e3, production: 22, publicOrder: 71, taxRate: 40, defense: 36, troops: 1181, weapons: 47, morale: 64 }, "19": { gold: 5600, rice: 2400, population: 268e3, production: 21, publicOrder: 62, taxRate: 40, defense: 38, troops: 6895, weapons: 383, morale: 64 }, "20": { gold: 4600, rice: 1700, population: 112e3, production: 9, publicOrder: 69, taxRate: 40, defense: 23, troops: 2684, weapons: 149, morale: 63 }, "21": { gold: 5600, rice: 2400, population: 305e3, production: 24, publicOrder: 69, taxRate: 40, defense: 46, troops: 7002, weapons: 389, morale: 66 }, "22": { gold: 5600, rice: 2400, population: 235e3, production: 18, publicOrder: 64, taxRate: 40, defense: 41, troops: 4348, weapons: 241, morale: 71 }, "23": { gold: 6500, rice: 3200, population: 502e3, production: 39, publicOrder: 67, taxRate: 40, defense: 47, troops: 12376, weapons: 687, morale: 63 }, "24": { gold: 1950, rice: 960, population: 475e3, production: 37, publicOrder: 72, taxRate: 40, defense: 57, troops: 2743, weapons: 109, morale: 74 }, "25": { gold: 1680, rice: 720, population: 297e3, production: 23, publicOrder: 56, taxRate: 40, defense: 38, troops: 1611, weapons: 64, morale: 69 }, "26": { gold: 6500, rice: 3200, population: 432e3, production: 34, publicOrder: 72, taxRate: 40, defense: 49, troops: 10045, weapons: 558, morale: 70 }, "27": { gold: 1680, rice: 720, population: 236e3, production: 18, publicOrder: 65, taxRate: 40, defense: 45, troops: 1669, weapons: 66, morale: 67 }, "28": { gold: 1380, rice: 510, population: 184e3, production: 14, publicOrder: 55, taxRate: 40, defense: 23, troops: 640, weapons: 25, morale: 72 }, "29": { gold: 1380, rice: 510, population: 11e4, production: 9, publicOrder: 57, taxRate: 40, defense: 28, troops: 378, weapons: 20, morale: 66 }, "30": { gold: 1380, rice: 510, population: 135e3, production: 11, publicOrder: 60, taxRate: 40, defense: 19, troops: 546, weapons: 21, morale: 63 }, "31": { gold: 5600, rice: 2400, population: 276e3, production: 22, publicOrder: 59, taxRate: 40, defense: 44, troops: 4364, weapons: 242, morale: 63 }, "32": { gold: 1680, rice: 720, population: 293e3, production: 23, publicOrder: 62, taxRate: 40, defense: 41, troops: 1003, weapons: 40, morale: 70 }, "33": { gold: 1380, rice: 510, population: 18e4, production: 14, publicOrder: 64, taxRate: 40, defense: 20, troops: 447, weapons: 20, morale: 67 }, "34": { gold: 1380, rice: 510, population: 13e4, production: 10, publicOrder: 62, taxRate: 40, defense: 20, troops: 321, weapons: 20, morale: 68 }, "35": { gold: 5600, rice: 2400, population: 23e4, production: 18, publicOrder: 64, taxRate: 40, defense: 35, troops: 8521, weapons: 473, morale: 71 }, "36": { gold: 5600, rice: 2400, population: 237e3, production: 19, publicOrder: 67, taxRate: 40, defense: 31, troops: 4916, weapons: 273, morale: 76 }, "37": { gold: 6500, rice: 3200, population: 47e4, production: 37, publicOrder: 69, taxRate: 40, defense: 54, troops: 12861, weapons: 714, morale: 67 }, "38": { gold: 4600, rice: 1700, population: 193e3, production: 15, publicOrder: 63, taxRate: 40, defense: 27, troops: 2761, weapons: 153, morale: 65 }, "39": { gold: 1380, rice: 510, population: 163e3, production: 13, publicOrder: 65, taxRate: 40, defense: 17, troops: 556, weapons: 22, morale: 70 }, "40": { gold: 1380, rice: 510, population: 175e3, production: 14, publicOrder: 58, taxRate: 40, defense: 25, troops: 618, weapons: 24, morale: 78 } } }, { id: 2, year: 200, title: "\u7FA4\u661F\u4E82\u821E", subtitle: "\u653B\u7565\u672C\u4F5C\u300C200\u5E74\uFF5E\u300D", lords: ["\u5289\u5099", "\u66F9\u64CD", "\u8881\u7D39", "\u5B6B\u6B0A", "\u5289\u8868", "\u99AC\u9A30", "\u5289\u748B"], owners: { "1": "\u8881\u7D39", "2": "\u8881\u7D39", "3": "\u8881\u7D39", "4": "\u8881\u7D39", "5": "\u66F9\u64CD", "6": "\u66F9\u64CD", "7": "\u8881\u7D39", "8": "\u5B6B\u6B0A", "9": "\u5B6B\u6B0A", "10": "\u5B6B\u6B0A", "11": "\u5B6B\u6B0A", "14": "\u66F9\u64CD", "15": "\u66F9\u64CD", "16": "\u5289\u5099", "17": "\u5289\u8868", "18": "\u5289\u8868", "19": "\u5B6B\u6B0A", "20": "\u58EB\u71EE", "21": "\u8881\u7D39", "24": "\u66F9\u64CD", "25": "\u5289\u8868", "26": "\u5289\u8868", "29": "\u58EB\u71EE", "30": "\u99AC\u9A30", "31": "\u5F35\u9B6F", "32": "\u5289\u748B", "34": "\u99AC\u9A30", "35": "\u99AC\u9A30", "36": "\u99AC\u9A30", "37": "\u5289\u748B", "38": "\u5289\u748B" }, officers: [{ officerId: 1, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 2, faction: null, city: 3, kind: "wild" }, { officerId: 3, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 4, faction: "\u8881\u7D39", city: 2, kind: "subordinate" }, { officerId: 5, faction: "\u8881\u7D39", city: 1, kind: "lord" }, { officerId: 6, faction: "\u8881\u7D39", city: 2, kind: "subordinate" }, { officerId: 7, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 12, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 15, faction: "\u5289\u748B", city: 32, kind: "subordinate" }, { officerId: 17, faction: "\u5289\u8868", city: 17, kind: "subordinate" }, { officerId: 20, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 21, faction: "\u8881\u7D39", city: 3, kind: "subordinate" }, { officerId: 22, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 23, faction: "\u5289\u748B", city: 32, kind: "subordinate" }, { officerId: 25, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 27, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 28, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 32, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 34, faction: "\u5289\u8868", city: 18, kind: "subordinate" }, { officerId: 35, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 36, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 37, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 39, faction: null, city: 16, kind: "wild" }, { officerId: 43, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 44, faction: "\u8881\u7D39", city: 7, kind: "subordinate" }, { officerId: 46, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 47, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 48, faction: "\u5289\u748B", city: 38, kind: "subordinate" }, { officerId: 49, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 50, faction: "\u8881\u7D39", city: 1, kind: "subordinate" }, { officerId: 52, faction: "\u99AC\u9A30", city: 34, kind: "subordinate" }, { officerId: 53, faction: "\u5289\u8868", city: 17, kind: "subordinate" }, { officerId: 54, faction: "\u5289\u8868", city: 18, kind: "subordinate" }, { officerId: 55, faction: "\u8881\u7D39", city: 21, kind: "subordinate" }, { officerId: 57, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 58, faction: "\u5289\u748B", city: 32, kind: "subordinate" }, { officerId: 59, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 61, faction: null, city: 10, kind: "wild" }, { officerId: 62, faction: null, city: 16, kind: "wild" }, { officerId: 63, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 65, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 68, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 69, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 70, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 71, faction: null, city: 2, kind: "wild" }, { officerId: 72, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 77, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 78, faction: null, city: 17, kind: "wild" }, { officerId: 80, faction: "\u8881\u7D39", city: 3, kind: "subordinate" }, { officerId: 82, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 85, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 89, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 91, faction: "\u8881\u7D39", city: 7, kind: "subordinate" }, { officerId: 92, faction: null, city: 25, kind: "wild" }, { officerId: 94, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 97, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 99, faction: "\u5289\u8868", city: 25, kind: "subordinate" }, { officerId: 100, faction: null, city: 16, kind: "wild" }, { officerId: 102, faction: "\u8881\u7D39", city: 7, kind: "subordinate" }, { officerId: 103, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 105, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 106, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 107, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 108, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 110, faction: "\u5F35\u9B6F", city: 31, kind: "lord" }, { officerId: 112, faction: "\u8881\u7D39", city: 21, kind: "subordinate" }, { officerId: 113, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 114, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 116, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 117, faction: "\u99AC\u9A30", city: 34, kind: "subordinate" }, { officerId: 118, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 119, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 120, faction: null, city: 1, kind: "wild" }, { officerId: 121, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 126, faction: "\u99AC\u9A30", city: 34, kind: "subordinate" }, { officerId: 129, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 131, faction: "\u99AC\u9A30", city: 30, kind: "subordinate" }, { officerId: 132, faction: "\u99AC\u9A30", city: 30, kind: "lord" }, { officerId: 136, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 139, faction: "\u5289\u8868", city: 17, kind: "subordinate" }, { officerId: 140, faction: "\u8881\u7D39", city: 21, kind: "subordinate" }, { officerId: 142, faction: "\u5289\u748B", city: 38, kind: "subordinate" }, { officerId: 143, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 144, faction: "\u5289\u748B", city: 38, kind: "subordinate" }, { officerId: 146, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 154, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 155, faction: "\u5289\u748B", city: 32, kind: "lord" }, { officerId: 156, faction: "\u5289\u8868", city: 17, kind: "lord" }, { officerId: 161, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 162, faction: "\u8881\u7D39", city: 7, kind: "subordinate" }, { officerId: 164, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 166, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 167, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 168, faction: "\u5289\u5099", city: 16, kind: "lord" }, { officerId: 169, faction: "\u66F9\u64CD", city: 5, kind: "lord" }, { officerId: 170, faction: "\u5B6B\u6B0A", city: 8, kind: "lord" }, { officerId: 300, faction: null, city: 16, kind: "wild" }, { officerId: 301, faction: "\u5289\u748B", city: 32, kind: "subordinate" }, { officerId: 302, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 303, faction: null, city: 33, kind: "wild" }, { officerId: 304, faction: null, city: 40, kind: "wild" }, { officerId: 307, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 308, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 316, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 318, faction: null, city: 18, kind: "wild" }, { officerId: 319, faction: "\u5289\u748B", city: 32, kind: "subordinate" }, { officerId: 320, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 321, faction: "\u5289\u748B", city: 38, kind: "subordinate" }, { officerId: 322, faction: "\u5289\u748B", city: 32, kind: "subordinate" }, { officerId: 323, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 324, faction: "\u5289\u748B", city: 37, kind: "subordinate" }, { officerId: 327, faction: "\u5289\u748B", city: 38, kind: "subordinate" }, { officerId: 329, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 332, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 334, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 335, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 338, faction: null, city: 23, kind: "wild" }, { officerId: 348, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 349, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 350, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 351, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 352, faction: null, city: 4, kind: "wild" }, { officerId: 362, faction: "\u8881\u7D39", city: 7, kind: "subordinate" }, { officerId: 364, faction: "\u8881\u7D39", city: 4, kind: "subordinate" }, { officerId: 365, faction: "\u8881\u7D39", city: 2, kind: "subordinate" }, { officerId: 366, faction: "\u8881\u7D39", city: 21, kind: "subordinate" }, { officerId: 367, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 368, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 369, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 370, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 371, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 372, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 375, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 380, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 381, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 382, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 383, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 384, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 385, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 386, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 387, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 388, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 389, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 392, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 393, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 394, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 395, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 396, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 400, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 401, faction: null, city: 29, kind: "wild" }, { officerId: 408, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 409, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 410, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 411, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 412, faction: "\u5289\u8868", city: 17, kind: "subordinate" }, { officerId: 413, faction: "\u5289\u8868", city: 18, kind: "subordinate" }, { officerId: 414, faction: "\u5289\u8868", city: 17, kind: "subordinate" }, { officerId: 415, faction: "\u5289\u8868", city: 18, kind: "subordinate" }, { officerId: 416, faction: "\u5289\u8868", city: 26, kind: "subordinate" }, { officerId: 417, faction: null, city: 17, kind: "wild" }, { officerId: 418, faction: null, city: 17, kind: "wild" }, { officerId: 419, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 420, faction: "\u99AC\u9A30", city: 35, kind: "subordinate" }, { officerId: 421, faction: "\u99AC\u9A30", city: 30, kind: "subordinate" }, { officerId: 422, faction: "\u99AC\u9A30", city: 30, kind: "subordinate" }, { officerId: 423, faction: "\u99AC\u9A30", city: 34, kind: "subordinate" }, { officerId: 424, faction: "\u99AC\u9A30", city: 36, kind: "subordinate" }, { officerId: 438, faction: null, city: 9, kind: "wild" }, { officerId: 439, faction: null, city: 9, kind: "wild" }, { officerId: 442, faction: "\u5F35\u9B6F", city: 31, kind: "subordinate" }, { officerId: 443, faction: "\u5F35\u9B6F", city: 31, kind: "subordinate" }, { officerId: 444, faction: "\u5F35\u9B6F", city: 31, kind: "subordinate" }, { officerId: 445, faction: "\u5F35\u9B6F", city: 31, kind: "subordinate" }, { officerId: 446, faction: "\u58EB\u71EE", city: 20, kind: "subordinate" }, { officerId: 447, faction: "\u58EB\u71EE", city: 20, kind: "subordinate" }, { officerId: 448, faction: "\u58EB\u71EE", city: 29, kind: "subordinate" }, { officerId: 453, faction: null, city: 19, kind: "wild" }, { officerId: 454, faction: null, city: 19, kind: "wild" }, { officerId: 456, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 457, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 9002, faction: "\u58EB\u71EE", city: 20, kind: "lord" }], cityStats: { "1": { gold: 5400, rice: 2e3, population: 184e3, production: 14, publicOrder: 61, taxRate: 40, defense: 26, troops: 3361, weapons: 186, morale: 76 }, "2": { gold: 6600, rice: 2800, population: 264e3, production: 21, publicOrder: 62, taxRate: 40, defense: 32, troops: 6736, weapons: 374, morale: 67 }, "3": { gold: 7600, rice: 3700, population: 551e3, production: 43, publicOrder: 57, taxRate: 40, defense: 61, troops: 14574, weapons: 809, morale: 62 }, "4": { gold: 7600, rice: 3700, population: 593e3, production: 46, publicOrder: 70, taxRate: 40, defense: 55, troops: 13702, weapons: 761, morale: 65 }, "5": { gold: 7600, rice: 3700, population: 521e3, production: 41, publicOrder: 62, taxRate: 40, defense: 59, troops: 12495, weapons: 694, morale: 75 }, "6": { gold: 7600, rice: 3700, population: 55e4, production: 43, publicOrder: 63, taxRate: 40, defense: 60, troops: 14292, weapons: 794, morale: 74 }, "7": { gold: 6600, rice: 2800, population: 309e3, production: 24, publicOrder: 70, taxRate: 40, defense: 43, troops: 4212, weapons: 234, morale: 76 }, "8": { gold: 7600, rice: 3700, population: 543e3, production: 42, publicOrder: 69, taxRate: 40, defense: 61, troops: 12961, weapons: 720, morale: 64 }, "9": { gold: 6600, rice: 2800, population: 301e3, production: 24, publicOrder: 64, taxRate: 40, defense: 39, troops: 8245, weapons: 458, morale: 73 }, "10": { gold: 6600, rice: 2800, population: 284e3, production: 22, publicOrder: 58, taxRate: 40, defense: 48, troops: 5469, weapons: 303, morale: 62 }, "11": { gold: 5400, rice: 2e3, population: 142e3, production: 11, publicOrder: 67, taxRate: 40, defense: 22, troops: 3592, weapons: 199, morale: 68 }, "12": { gold: 1620, rice: 600, population: 182e3, production: 14, publicOrder: 57, taxRate: 40, defense: 26, troops: 434, weapons: 20, morale: 63 }, "13": { gold: 1980, rice: 840, population: 307e3, production: 24, publicOrder: 69, taxRate: 40, defense: 36, troops: 1131, weapons: 45, morale: 68 }, "14": { gold: 7600, rice: 3700, population: 532e3, production: 42, publicOrder: 64, taxRate: 40, defense: 54, troops: 10522, weapons: 584, morale: 74 }, "15": { gold: 6600, rice: 2800, population: 345e3, production: 27, publicOrder: 67, taxRate: 40, defense: 31, troops: 7400, weapons: 411, morale: 69 }, "16": { gold: 6600, rice: 2800, population: 348e3, production: 27, publicOrder: 64, taxRate: 40, defense: 39, troops: 8322, weapons: 462, morale: 72 }, "17": { gold: 6600, rice: 2800, population: 285e3, production: 22, publicOrder: 63, taxRate: 40, defense: 42, troops: 6066, weapons: 337, morale: 70 }, "18": { gold: 6600, rice: 2800, population: 371e3, production: 29, publicOrder: 65, taxRate: 40, defense: 37, troops: 8200, weapons: 455, morale: 73 }, "19": { gold: 6600, rice: 2800, population: 337e3, production: 26, publicOrder: 60, taxRate: 40, defense: 39, troops: 5995, weapons: 333, morale: 74 }, "20": { gold: 5400, rice: 2e3, population: 182e3, production: 14, publicOrder: 61, taxRate: 40, defense: 30, troops: 2406, weapons: 133, morale: 78 }, "21": { gold: 6600, rice: 2800, population: 279e3, production: 22, publicOrder: 63, taxRate: 40, defense: 37, troops: 8671, weapons: 481, morale: 69 }, "22": { gold: 1980, rice: 840, population: 383e3, production: 30, publicOrder: 55, taxRate: 40, defense: 39, troops: 1864, weapons: 74, morale: 78 }, "23": { gold: 2280, rice: 1110, population: 514e3, production: 40, publicOrder: 64, taxRate: 40, defense: 55, troops: 2864, weapons: 114, morale: 62 }, "24": { gold: 7600, rice: 3700, population: 509e3, production: 40, publicOrder: 70, taxRate: 40, defense: 62, troops: 15208, weapons: 844, morale: 77 }, "25": { gold: 6600, rice: 2800, population: 381e3, production: 30, publicOrder: 57, taxRate: 40, defense: 44, troops: 4342, weapons: 241, morale: 65 }, "26": { gold: 7600, rice: 3700, population: 583e3, production: 46, publicOrder: 57, taxRate: 40, defense: 49, troops: 13782, weapons: 765, morale: 68 }, "27": { gold: 1980, rice: 840, population: 276e3, production: 22, publicOrder: 62, taxRate: 40, defense: 47, troops: 924, weapons: 36, morale: 74 }, "28": { gold: 1620, rice: 600, population: 207e3, production: 16, publicOrder: 66, taxRate: 40, defense: 29, troops: 310, weapons: 20, morale: 76 }, "29": { gold: 5400, rice: 2e3, population: 223e3, production: 17, publicOrder: 60, taxRate: 40, defense: 25, troops: 3200, weapons: 177, morale: 63 }, "30": { gold: 5400, rice: 2e3, population: 182e3, production: 14, publicOrder: 64, taxRate: 40, defense: 16, troops: 3456, weapons: 192, morale: 62 }, "31": { gold: 6600, rice: 2800, population: 361e3, production: 28, publicOrder: 71, taxRate: 40, defense: 47, troops: 7428, weapons: 412, morale: 70 }, "32": { gold: 6600, rice: 2800, population: 276e3, production: 22, publicOrder: 59, taxRate: 40, defense: 44, troops: 4812, weapons: 267, morale: 71 }, "33": { gold: 1620, rice: 600, population: 154e3, production: 12, publicOrder: 69, taxRate: 40, defense: 23, troops: 663, weapons: 26, morale: 63 }, "34": { gold: 5400, rice: 2e3, population: 151e3, production: 12, publicOrder: 56, taxRate: 40, defense: 18, troops: 2523, weapons: 140, morale: 62 }, "35": { gold: 6600, rice: 2800, population: 386e3, production: 30, publicOrder: 62, taxRate: 40, defense: 35, troops: 7592, weapons: 421, morale: 66 }, "36": { gold: 6600, rice: 2800, population: 352e3, production: 28, publicOrder: 61, taxRate: 40, defense: 43, troops: 6150, weapons: 341, morale: 63 }, "37": { gold: 7600, rice: 3700, population: 546e3, production: 43, publicOrder: 64, taxRate: 40, defense: 46, troops: 15490, weapons: 860, morale: 72 }, "38": { gold: 5400, rice: 2e3, population: 16e4, production: 12, publicOrder: 72, taxRate: 40, defense: 27, troops: 1672, weapons: 92, morale: 63 }, "39": { gold: 1620, rice: 600, population: 195e3, production: 15, publicOrder: 55, taxRate: 40, defense: 15, troops: 774, weapons: 30, morale: 71 }, "40": { gold: 1620, rice: 600, population: 191e3, production: 15, publicOrder: 59, taxRate: 40, defense: 22, troops: 464, weapons: 20, morale: 76 } } }, { id: 3, year: 215, title: "\u4E09\u570B\u9F0E\u7ACB", subtitle: "\u653B\u7565\u672C\u4F5C\u300C215\u5E74\uFF5E\u300D", lords: ["\u5289\u5099", "\u66F9\u64CD", "\u5B6B\u6B0A"], owners: { "2": "\u66F9\u64CD", "3": "\u66F9\u64CD", "4": "\u66F9\u64CD", "5": "\u66F9\u64CD", "6": "\u66F9\u64CD", "7": "\u66F9\u64CD", "8": "\u5B6B\u6B0A", "9": "\u5B6B\u6B0A", "10": "\u5B6B\u6B0A", "11": "\u5B6B\u6B0A", "12": "\u5B6B\u6B0A", "13": "\u66F9\u64CD", "14": "\u66F9\u64CD", "15": "\u66F9\u64CD", "16": "\u5289\u5099", "17": "\u5B6B\u6B0A", "18": "\u5B6B\u6B0A", "19": "\u5B6B\u6B0A", "20": "\u5B6B\u6B0A", "21": "\u66F9\u64CD", "22": "\u66F9\u64CD", "23": "\u66F9\u64CD", "24": "\u66F9\u64CD", "25": "\u5289\u5099", "26": "\u5B6B\u6B0A", "27": "\u5289\u5099", "28": "\u5289\u5099", "29": "\u5B6B\u6B0A", "30": "\u66F9\u64CD", "31": "\u5289\u5099", "32": "\u5289\u5099", "34": "\u66F9\u64CD", "35": "\u66F9\u64CD", "36": "\u66F9\u64CD", "37": "\u5289\u5099", "38": "\u5289\u5099", "39": "\u5289\u5099" }, officers: [{ officerId: 1, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 3, faction: "\u66F9\u64CD", city: 22, kind: "subordinate" }, { officerId: 8, faction: "\u66F9\u64CD", city: 36, kind: "subordinate" }, { officerId: 9, faction: null, city: 9, kind: "wild" }, { officerId: 10, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 11, faction: "\u66F9\u64CD", city: 7, kind: "subordinate" }, { officerId: 13, faction: "\u5289\u5099", city: 28, kind: "subordinate" }, { officerId: 14, faction: null, city: 25, kind: "wild" }, { officerId: 18, faction: "\u5B6B\u6B0A", city: 20, kind: "subordinate" }, { officerId: 19, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 20, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 23, faction: null, city: 39, kind: "wild" }, { officerId: 25, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 26, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 27, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 28, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 29, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 30, faction: null, city: 24, kind: "wild" }, { officerId: 32, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 33, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 36, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 38, faction: "\u5B6B\u6B0A", city: 18, kind: "subordinate" }, { officerId: 39, faction: "\u5289\u5099", city: 28, kind: "subordinate" }, { officerId: 41, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 42, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 43, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 45, faction: null, city: 8, kind: "wild" }, { officerId: 46, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 47, faction: "\u5289\u5099", city: 32, kind: "subordinate" }, { officerId: 48, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 49, faction: "\u5B6B\u6B0A", city: 18, kind: "subordinate" }, { officerId: 51, faction: "\u66F9\u64CD", city: 13, kind: "subordinate" }, { officerId: 52, faction: "\u66F9\u64CD", city: 34, kind: "subordinate" }, { officerId: 54, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 57, faction: "\u5B6B\u6B0A", city: 12, kind: "subordinate" }, { officerId: 58, faction: null, city: 32, kind: "wild" }, { officerId: 60, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 61, faction: null, city: 10, kind: "wild" }, { officerId: 62, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 63, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 64, faction: "\u5B6B\u6B0A", city: 11, kind: "subordinate" }, { officerId: 66, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 67, faction: "\u5B6B\u6B0A", city: 26, kind: "subordinate" }, { officerId: 68, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 69, faction: "\u66F9\u64CD", city: 21, kind: "subordinate" }, { officerId: 73, faction: "\u5289\u5099", city: 38, kind: "subordinate" }, { officerId: 75, faction: "\u5B6B\u6B0A", city: 17, kind: "subordinate" }, { officerId: 76, faction: "\u5289\u5099", city: 37, kind: "subordinate" }, { officerId: 77, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 78, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 79, faction: "\u5B6B\u6B0A", city: 20, kind: "subordinate" }, { officerId: 81, faction: "\u66F9\u64CD", city: 2, kind: "subordinate" }, { officerId: 83, faction: "\u5B6B\u6B0A", city: 18, kind: "subordinate" }, { officerId: 84, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 85, faction: "\u66F9\u64CD", city: 22, kind: "subordinate" }, { officerId: 86, faction: null, city: 14, kind: "wild" }, { officerId: 87, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 88, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 89, faction: "\u66F9\u64CD", city: 21, kind: "subordinate" }, { officerId: 90, faction: "\u66F9\u64CD", city: 30, kind: "subordinate" }, { officerId: 93, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 94, faction: "\u5289\u5099", city: 32, kind: "subordinate" }, { officerId: 96, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 98, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 100, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 101, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 102, faction: "\u66F9\u64CD", city: 36, kind: "subordinate" }, { officerId: 105, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 108, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 109, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 110, faction: "\u66F9\u64CD", city: 35, kind: "subordinate" }, { officerId: 111, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 115, faction: null, city: 5, kind: "wild" }, { officerId: 116, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 118, faction: "\u5B6B\u6B0A", city: 17, kind: "subordinate" }, { officerId: 119, faction: "\u5B6B\u6B0A", city: 18, kind: "subordinate" }, { officerId: 122, faction: "\u5289\u5099", city: 32, kind: "subordinate" }, { officerId: 123, faction: "\u5289\u5099", city: 37, kind: "subordinate" }, { officerId: 124, faction: "\u5B6B\u6B0A", city: 20, kind: "subordinate" }, { officerId: 127, faction: null, city: 30, kind: "wild" }, { officerId: 128, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 129, faction: "\u5289\u5099", city: 25, kind: "subordinate" }, { officerId: 130, faction: "\u5B6B\u6B0A", city: 26, kind: "subordinate" }, { officerId: 131, faction: "\u5289\u5099", city: 25, kind: "subordinate" }, { officerId: 133, faction: "\u5289\u5099", city: 28, kind: "subordinate" }, { officerId: 134, faction: "\u5B6B\u6B0A", city: 26, kind: "subordinate" }, { officerId: 135, faction: "\u5289\u5099", city: 39, kind: "subordinate" }, { officerId: 136, faction: "\u5289\u5099", city: 25, kind: "subordinate" }, { officerId: 137, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 139, faction: "\u66F9\u64CD", city: 4, kind: "subordinate" }, { officerId: 142, faction: "\u5289\u5099", city: 38, kind: "subordinate" }, { officerId: 143, faction: "\u66F9\u64CD", city: 22, kind: "subordinate" }, { officerId: 144, faction: null, city: 38, kind: "wild" }, { officerId: 145, faction: null, city: 27, kind: "wild" }, { officerId: 146, faction: "\u66F9\u64CD", city: 30, kind: "subordinate" }, { officerId: 147, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 149, faction: "\u5B6B\u6B0A", city: 29, kind: "subordinate" }, { officerId: 150, faction: "\u5B6B\u6B0A", city: 17, kind: "subordinate" }, { officerId: 151, faction: null, city: 37, kind: "wild" }, { officerId: 154, faction: "\u66F9\u64CD", city: 15, kind: "subordinate" }, { officerId: 157, faction: "\u5289\u5099", city: 25, kind: "subordinate" }, { officerId: 158, faction: "\u66F9\u64CD", city: 3, kind: "subordinate" }, { officerId: 159, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 160, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 164, faction: "\u5B6B\u6B0A", city: 17, kind: "subordinate" }, { officerId: 166, faction: "\u5B6B\u6B0A", city: 26, kind: "subordinate" }, { officerId: 167, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 168, faction: "\u5289\u5099", city: 16, kind: "lord" }, { officerId: 169, faction: "\u66F9\u64CD", city: 2, kind: "lord" }, { officerId: 170, faction: "\u5B6B\u6B0A", city: 8, kind: "lord" }, { officerId: 301, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 302, faction: "\u5289\u5099", city: 37, kind: "subordinate" }, { officerId: 303, faction: "\u5289\u5099", city: 39, kind: "subordinate" }, { officerId: 304, faction: "\u5289\u5099", city: 39, kind: "subordinate" }, { officerId: 305, faction: "\u5289\u5099", city: 32, kind: "subordinate" }, { officerId: 306, faction: "\u5289\u5099", city: 38, kind: "subordinate" }, { officerId: 307, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 308, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 309, faction: "\u5289\u5099", city: 38, kind: "subordinate" }, { officerId: 310, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 311, faction: "\u5289\u5099", city: 16, kind: "subordinate" }, { officerId: 312, faction: "\u5289\u5099", city: 27, kind: "subordinate" }, { officerId: 313, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 314, faction: "\u5289\u5099", city: 37, kind: "subordinate" }, { officerId: 315, faction: "\u5289\u5099", city: 37, kind: "subordinate" }, { officerId: 316, faction: "\u5289\u5099", city: 37, kind: "subordinate" }, { officerId: 317, faction: null, city: 23, kind: "wild" }, { officerId: 318, faction: "\u5289\u5099", city: 37, kind: "subordinate" }, { officerId: 322, faction: "\u5289\u5099", city: 31, kind: "subordinate" }, { officerId: 332, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 333, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 348, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 352, faction: "\u66F9\u64CD", city: 4, kind: "subordinate" }, { officerId: 364, faction: "\u66F9\u64CD", city: 4, kind: "subordinate" }, { officerId: 367, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 368, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 370, faction: "\u66F9\u64CD", city: 6, kind: "subordinate" }, { officerId: 373, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 374, faction: "\u66F9\u64CD", city: 14, kind: "subordinate" }, { officerId: 375, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 376, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 377, faction: null, city: 15, kind: "wild" }, { officerId: 378, faction: "\u66F9\u64CD", city: 23, kind: "subordinate" }, { officerId: 383, faction: "\u5B6B\u6B0A", city: 17, kind: "subordinate" }, { officerId: 384, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 386, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 392, faction: "\u5B6B\u6B0A", city: 18, kind: "subordinate" }, { officerId: 394, faction: "\u5B6B\u6B0A", city: 20, kind: "subordinate" }, { officerId: 395, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 396, faction: "\u5B6B\u6B0A", city: 19, kind: "subordinate" }, { officerId: 397, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 398, faction: "\u5B6B\u6B0A", city: 10, kind: "subordinate" }, { officerId: 399, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 400, faction: "\u5B6B\u6B0A", city: 12, kind: "subordinate" }, { officerId: 401, faction: "\u5B6B\u6B0A", city: 12, kind: "subordinate" }, { officerId: 402, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 403, faction: "\u5B6B\u6B0A", city: 18, kind: "subordinate" }, { officerId: 404, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 405, faction: "\u5B6B\u6B0A", city: 17, kind: "subordinate" }, { officerId: 406, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 407, faction: "\u5B6B\u6B0A", city: 9, kind: "subordinate" }, { officerId: 409, faction: "\u66F9\u64CD", city: 5, kind: "subordinate" }, { officerId: 414, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 415, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 416, faction: "\u66F9\u64CD", city: 24, kind: "subordinate" }, { officerId: 424, faction: "\u66F9\u64CD", city: 22, kind: "subordinate" }, { officerId: 430, faction: "\u66F9\u64CD", city: 2, kind: "subordinate" }, { officerId: 446, faction: "\u5B6B\u6B0A", city: 20, kind: "subordinate" }, { officerId: 447, faction: "\u5B6B\u6B0A", city: 29, kind: "subordinate" }, { officerId: 448, faction: "\u5B6B\u6B0A", city: 29, kind: "subordinate" }, { officerId: 458, faction: "\u5B6B\u6B0A", city: 8, kind: "subordinate" }, { officerId: 459, faction: null, city: 39, kind: "wild" }], cityStats: { "1": { gold: 1830, rice: 660, population: 232e3, production: 18, publicOrder: 63, taxRate: 40, defense: 18, troops: 305, weapons: 20, morale: 78 }, "2": { gold: 7500, rice: 3200, population: 373e3, production: 29, publicOrder: 71, taxRate: 40, defense: 32, troops: 5782, weapons: 321, morale: 75 }, "3": { gold: 8700, rice: 4200, population: 569e3, production: 44, publicOrder: 59, taxRate: 40, defense: 60, troops: 10532, weapons: 585, morale: 72 }, "4": { gold: 8700, rice: 4200, population: 598e3, production: 47, publicOrder: 58, taxRate: 40, defense: 52, troops: 13359, weapons: 742, morale: 78 }, "5": { gold: 8700, rice: 4200, population: 631e3, production: 49, publicOrder: 64, taxRate: 40, defense: 56, troops: 10227, weapons: 568, morale: 73 }, "6": { gold: 8700, rice: 4200, population: 676e3, production: 53, publicOrder: 71, taxRate: 40, defense: 62, troops: 15480, weapons: 860, morale: 78 }, "7": { gold: 7500, rice: 3200, population: 381e3, production: 30, publicOrder: 56, taxRate: 40, defense: 48, troops: 7981, weapons: 443, morale: 70 }, "8": { gold: 8700, rice: 4200, population: 643e3, production: 50, publicOrder: 68, taxRate: 40, defense: 55, troops: 11721, weapons: 651, morale: 68 }, "9": { gold: 7500, rice: 3200, population: 32e4, production: 25, publicOrder: 67, taxRate: 40, defense: 37, troops: 6657, weapons: 369, morale: 74 }, "10": { gold: 7500, rice: 3200, population: 333e3, production: 26, publicOrder: 61, taxRate: 40, defense: 37, troops: 8103, weapons: 450, morale: 76 }, "11": { gold: 6100, rice: 2200, population: 209e3, production: 16, publicOrder: 70, taxRate: 40, defense: 26, troops: 1992, weapons: 110, morale: 65 }, "12": { gold: 6100, rice: 2200, population: 156e3, production: 12, publicOrder: 63, taxRate: 40, defense: 19, troops: 4028, weapons: 223, morale: 74 }, "13": { gold: 7500, rice: 3200, population: 31e4, production: 24, publicOrder: 68, taxRate: 40, defense: 41, troops: 4245, weapons: 235, morale: 68 }, "14": { gold: 8700, rice: 4200, population: 673e3, production: 53, publicOrder: 64, taxRate: 40, defense: 47, troops: 12200, weapons: 677, morale: 70 }, "15": { gold: 7500, rice: 3200, population: 362e3, production: 28, publicOrder: 69, taxRate: 40, defense: 40, troops: 8055, weapons: 447, morale: 71 }, "16": { gold: 7500, rice: 3200, population: 454e3, production: 35, publicOrder: 69, taxRate: 40, defense: 34, troops: 7105, weapons: 394, morale: 78 }, "17": { gold: 7500, rice: 3200, population: 408e3, production: 32, publicOrder: 64, taxRate: 40, defense: 39, troops: 7534, weapons: 418, morale: 68 }, "18": { gold: 7500, rice: 3200, population: 441e3, production: 34, publicOrder: 65, taxRate: 40, defense: 36, troops: 8149, weapons: 452, morale: 76 }, "19": { gold: 7500, rice: 3200, population: 351e3, production: 27, publicOrder: 65, taxRate: 40, defense: 30, troops: 6640, weapons: 368, morale: 78 }, "20": { gold: 6100, rice: 2200, population: 168e3, production: 13, publicOrder: 72, taxRate: 40, defense: 26, troops: 3010, weapons: 167, morale: 71 }, "21": { gold: 7500, rice: 3200, population: 438e3, production: 34, publicOrder: 58, taxRate: 40, defense: 38, troops: 5593, weapons: 310, morale: 64 }, "22": { gold: 7500, rice: 3200, population: 418e3, production: 33, publicOrder: 67, taxRate: 40, defense: 47, troops: 6614, weapons: 367, morale: 70 }, "23": { gold: 8700, rice: 4200, population: 564e3, production: 44, publicOrder: 69, taxRate: 40, defense: 63, troops: 13885, weapons: 771, morale: 65 }, "24": { gold: 8700, rice: 4200, population: 624e3, production: 49, publicOrder: 60, taxRate: 40, defense: 58, troops: 15168, weapons: 842, morale: 78 }, "25": { gold: 7500, rice: 3200, population: 317e3, production: 25, publicOrder: 71, taxRate: 40, defense: 34, troops: 7796, weapons: 433, morale: 77 }, "26": { gold: 8700, rice: 4200, population: 684e3, production: 53, publicOrder: 66, taxRate: 40, defense: 55, troops: 9626, weapons: 534, morale: 69 }, "27": { gold: 7500, rice: 3200, population: 356e3, production: 28, publicOrder: 66, taxRate: 40, defense: 30, troops: 7664, weapons: 425, morale: 68 }, "28": { gold: 6100, rice: 2200, population: 226e3, production: 18, publicOrder: 59, taxRate: 40, defense: 15, troops: 2707, weapons: 150, morale: 70 }, "29": { gold: 6100, rice: 2200, population: 236e3, production: 18, publicOrder: 71, taxRate: 40, defense: 20, troops: 2899, weapons: 161, morale: 76 }, "30": { gold: 6100, rice: 2200, population: 212e3, production: 17, publicOrder: 60, taxRate: 40, defense: 25, troops: 2278, weapons: 126, morale: 78 }, "31": { gold: 7500, rice: 3200, population: 312e3, production: 24, publicOrder: 65, taxRate: 40, defense: 44, troops: 7431, weapons: 412, morale: 77 }, "32": { gold: 7500, rice: 3200, population: 413e3, production: 32, publicOrder: 68, taxRate: 40, defense: 44, troops: 8025, weapons: 445, morale: 74 }, "33": { gold: 1830, rice: 660, population: 224e3, production: 18, publicOrder: 60, taxRate: 40, defense: 19, troops: 524, weapons: 20, morale: 64 }, "34": { gold: 6100, rice: 2200, population: 202e3, production: 16, publicOrder: 64, taxRate: 40, defense: 17, troops: 1813, weapons: 100, morale: 71 }, "35": { gold: 7500, rice: 3200, population: 322e3, production: 25, publicOrder: 61, taxRate: 40, defense: 45, troops: 5006, weapons: 278, morale: 64 }, "36": { gold: 7500, rice: 3200, population: 412e3, production: 32, publicOrder: 56, taxRate: 40, defense: 47, troops: 7726, weapons: 429, morale: 74 }, "37": { gold: 8700, rice: 4200, population: 573e3, production: 45, publicOrder: 61, taxRate: 40, defense: 59, troops: 15230, weapons: 846, morale: 78 }, "38": { gold: 6100, rice: 2200, population: 257e3, production: 20, publicOrder: 56, taxRate: 40, defense: 21, troops: 2874, weapons: 159, morale: 67 }, "39": { gold: 6100, rice: 2200, population: 237e3, production: 19, publicOrder: 61, taxRate: 40, defense: 30, troops: 3619, weapons: 201, morale: 66 }, "40": { gold: 1830, rice: 660, population: 148e3, production: 12, publicOrder: 59, taxRate: 40, defense: 22, troops: 824, weapons: 32, morale: 68 } } }], map: { villages: [{ x: 0.237, y: 0.169 }, { x: 0.709, y: 0.384 }, { x: 0.209, y: 0.458 }, { x: 0.434, y: 0.666 }, { x: 0.808, y: 0.746 }, { x: 0.127, y: 0.838 }] } };

  // app/src/data.ts
  var GAME_DATA = game_data_default;

  // app/src/data/officer-portraits.json
  var officer_portraits_default = {
    \u5289\u5099: "assets/hd2d/portrait_liubei.jpg",
    \u66F9\u64CD: "assets/hd2d/portrait_caocao.jpg",
    \u5B6B\u5805: "assets/hd2d/portrait_sunjian.jpg",
    \u5B6B\u6B0A: "assets/hd2d/portrait_sunquan.jpg",
    \u8463\u5353: "assets/hd2d/portrait_dongzhuo.jpg",
    \u8881\u7D39: "assets/hd2d/portrait_yuanshao.jpg",
    \u5442\u5E03: "assets/hd2d/portrait_lvbu.jpg",
    \u95DC\u7FBD: "assets/hd2d/portrait_guanyu.jpg",
    \u5F35\u98DB: "assets/hd2d/portrait_zhangfei.jpg",
    \u8AF8\u845B\u4EAE: "assets/hd2d/portrait_zhugeliang.jpg",
    \u5468\u745C: "assets/hd2d/portrait_zhouyu.jpg",
    \u8D99\u96F2: "assets/hd2d/portrait_zhaoyun.jpg",
    \u53F8\u99AC\u61FF: "assets/hd2d/portrait_simayi.jpg",
    \u5289\u8868: "assets/hd2d/portrait_liubiao.jpg",
    \u99AC\u9A30: "assets/hd2d/portrait_mateng.jpg",
    \u5289\u748B: "assets/hd2d/portrait_liuzhang.jpg",
    \u5442\u8499: "assets/hd2d/officers/a_lvmeng.jpg",
    \u9678\u905C: "assets/hd2d/officers/a_luxun.jpg",
    \u5B6B\u7B56: "assets/hd2d/officers/a_sunce.jpg",
    \u592A\u53F2\u6148: "assets/hd2d/officers/a_taishici.jpg",
    \u7518\u5BE7: "assets/hd2d/officers/a_ganning.jpg",
    \u9B6F\u8085: "assets/hd2d/officers/a_lusu.jpg",
    \u5468\u6CF0: "assets/hd2d/officers/a_zhoutai.jpg",
    \u9EC3\u84CB: "assets/hd2d/officers/a_huanggai.jpg",
    \u7A0B\u666E: "assets/hd2d/officers/a_chengpu.jpg",
    \u5B6B\u5C1A\u9999: "assets/hd2d/officers/a_sunshangxiang.jpg",
    \u9F90\u7D71: "assets/hd2d/officers/a_pangtong.jpg",
    \u9EC3\u5FE0: "assets/hd2d/officers/a_huangzhong.jpg",
    \u99AC\u8D85: "assets/hd2d/officers/a_machao.jpg",
    \u9B4F\u5EF6: "assets/hd2d/officers/a_weiyan.jpg",
    \u59DC\u7DAD: "assets/hd2d/officers/a_jiangwei.jpg",
    \u9127\u827E: "assets/hd2d/officers/a_dengai.jpg",
    \u937E\u6703: "assets/hd2d/officers/a_zhonghui.jpg",
    \u6CD5\u6B63: "assets/hd2d/officers/a_fazheng.jpg",
    \u5F35\u90C3: "assets/hd2d/officers/a_zhanghe.jpg",
    \u5F90\u6643: "assets/hd2d/officers/a_xuhuang.jpg",
    \u5F35\u907C: "assets/hd2d/officers/a_zhangliao.jpg",
    \u8A31\u891A: "assets/hd2d/officers/a_xuchu.jpg",
    \u5178\u97CB: "assets/hd2d/officers/a_dianwei.jpg",
    \u590F\u4FAF\u60C7: "assets/hd2d/officers/a_xiahoudun.jpg",
    \u8340\u5F67: "assets/hd2d/officers/b_xunyu.jpg",
    \u8340\u6538: "assets/hd2d/officers/b_xunyou.jpg",
    \u90ED\u5609: "assets/hd2d/officers/b_guojia.jpg",
    \u8CC8\u8A61: "assets/hd2d/officers/b_jiaxu.jpg",
    \u7A0B\u6631: "assets/hd2d/officers/b_chengyu.jpg",
    \u66F9\u4E15: "assets/hd2d/officers/b_caopi.jpg",
    \u66F9\u690D: "assets/hd2d/officers/b_caozhi.jpg",
    \u9F90\u5FB7: "assets/hd2d/officers/b_pangde.jpg",
    \u984F\u826F: "assets/hd2d/officers/b_yanliang.jpg",
    \u6587\u919C: "assets/hd2d/officers/b_wenchou.jpg",
    \u83EF\u96C4: "assets/hd2d/officers/b_huaxiong.jpg",
    \u516C\u5B6B\u74DA: "assets/hd2d/officers/b_gongsunzan.jpg",
    \u9676\u8B19: "assets/hd2d/officers/b_taoqian.jpg",
    \u8881\u8853: "assets/hd2d/officers/b_yuanshu.jpg",
    \u5F35\u9B6F: "assets/hd2d/officers/b_zhanglu.jpg",
    \u5B54\u878D: "assets/hd2d/officers/b_kongrong.jpg",
    \u5F35\u89D2: "assets/hd2d/officers/b_zhangjiao.jpg",
    \u8C82\u87EC: "assets/hd2d/officers/b_diaochan.jpg",
    \u795D\u878D: "assets/hd2d/officers/b_zhurong.jpg",
    \u5B5F\u7372: "assets/hd2d/officers/b_menghuo.jpg",
    \u51CC\u7D71: "assets/hd2d/officers/b_lingtong.jpg",
    \u9678\u6297: "assets/hd2d/officers/b_lukang.jpg",
    \u7F8A\u795C: "assets/hd2d/officers/b_yanghu.jpg",
    \u675C\u9810: "assets/hd2d/officers/b_duyu.jpg",
    \u53F8\u99AC\u5E2B: "assets/hd2d/officers/b_simashi.jpg",
    \u53F8\u99AC\u662D: "assets/hd2d/officers/b_simazhao.jpg",
    \u4F0A\u7C4D: "assets/hd2d/officers/s_1_1_01_1.jpg",
    \u5C39\u6977: "assets/hd2d/officers/s_1_1_01_2.jpg",
    \u4E8E\u7981: "assets/hd2d/officers/s_1_1_01_3.jpg",
    \u8881\u7199: "assets/hd2d/officers/s_1_1_01_4.jpg",
    \u8881\u5C1A: "assets/hd2d/officers/s_1_1_01_5.jpg",
    \u8881\u8B5A: "assets/hd2d/officers/s_1_1_01_6.jpg",
    \u90ED\u5716: "assets/hd2d/officers/s_1_1_02_1.jpg",
    \u9102\u7165: "assets/hd2d/officers/s_1_1_02_2.jpg",
    \u90ED\u6C5C: "assets/hd2d/officers/s_1_1_02_3.jpg",
    \u6A02\u9032: "assets/hd2d/officers/s_1_1_02_4.jpg",
    \u90ED\u6DEE: "assets/hd2d/officers/s_1_1_02_5.jpg",
    \u590F\u4FAF\u6DF5: "assets/hd2d/officers/s_1_1_02_6.jpg",
    \u56B4\u984F: "assets/hd2d/officers/s_1_1_03_1.jpg",
    \u5433\u61FF: "assets/hd2d/officers/s_1_1_03_2.jpg",
    \u9AD8\u5E79: "assets/hd2d/officers/s_1_1_03_3.jpg",
    \u4FAF\u6210: "assets/hd2d/officers/s_1_1_03_4.jpg",
    \u4FAF\u9078: "assets/hd2d/officers/s_1_1_03_5.jpg",
    \u9EC3\u7956: "assets/hd2d/officers/s_1_1_03_6.jpg",
    \u8340\u8AF6: "assets/hd2d/officers/s_1_1_04_1.jpg",
    \u8523\u742C: "assets/hd2d/officers/s_1_1_04_2.jpg",
    \u5F90\u6804: "assets/hd2d/officers/s_1_1_04_3.jpg",
    \u8AF8\u845B\u747E: "assets/hd2d/officers/s_1_1_04_4.jpg",
    \u5F90\u5EB6: "assets/hd2d/officers/s_1_1_04_5.jpg",
    \u5F90\u76DB: "assets/hd2d/officers/s_1_1_04_6.jpg",
    \u5B6B\u4E7E: "assets/hd2d/officers/s_1_1_05_1.jpg",
    \u5B6B\u793C: "assets/hd2d/officers/s_1_1_05_2.jpg",
    \u8B5A\u96C4: "assets/hd2d/officers/s_1_1_05_3.jpg",
    \u5F35\u5141: "assets/hd2d/officers/s_1_1_05_4.jpg",
    \u5F35\u864E: "assets/hd2d/officers/s_1_1_05_5.jpg",
    \u5F35\u7D18: "assets/hd2d/officers/s_1_1_05_6.jpg",
    \u7530\u8C50: "assets/hd2d/officers/s_1_1_06_1.jpg",
    \u8463\u5141: "assets/hd2d/officers/s_1_1_06_2.jpg",
    \u9127\u829D: "assets/hd2d/officers/s_1_1_06_3.jpg",
    \u8463\u8972: "assets/hd2d/officers/s_1_1_06_4.jpg",
    \u99AC\u73A9: "assets/hd2d/officers/s_1_1_06_5.jpg",
    \u99AC\u9075: "assets/hd2d/officers/s_1_1_06_6.jpg",
    \u694A\u5100: "assets/hd2d/officers/s_1_1_07_1.jpg",
    \u694A\u79CB: "assets/hd2d/officers/s_1_1_07_2.jpg",
    \u674E\u7570: "assets/hd2d/officers/s_1_1_07_3.jpg",
    \u674E\u5095: "assets/hd2d/officers/s_1_1_07_4.jpg",
    \u9678\u7E3E: "assets/hd2d/officers/s_1_1_07_5.jpg",
    \u674E\u56B4: "assets/hd2d/officers/s_1_1_07_6.jpg",
    \u58EB\u71EE: "assets/hd2d/officers/s_1_1_08_1.jpg",
    \u516C\u5B6B\u5EB7: "assets/hd2d/officers/s_1_1_08_2.jpg",
    \u95BB\u5703: "assets/hd2d/officers/s_2_01_1.jpg",
    \u738B\u6977: "assets/hd2d/officers/s_2_01_2.jpg",
    \u738B\u7CB2: "assets/hd2d/officers/s_2_01_3.jpg",
    \u738B\u4FEE: "assets/hd2d/officers/s_2_01_4.jpg",
    \u738B\u5FE0: "assets/hd2d/officers/s_2_01_5.jpg",
    \u738B\u5E73: "assets/hd2d/officers/s_2_01_6.jpg",
    \u590F\u4FAF\u9738: "assets/hd2d/officers/s_2_02_1.jpg",
    \u590F\u4FAF\u862D: "assets/hd2d/officers/s_2_02_2.jpg",
    \u95DC\u5E73: "assets/hd2d/officers/s_2_02_3.jpg",
    \u97D3\u7384: "assets/hd2d/officers/s_2_02_4.jpg",
    \u97D3\u9042: "assets/hd2d/officers/s_2_02_5.jpg",
    \u95DE\u6FA4: "assets/hd2d/officers/s_2_02_6.jpg",
    \u9AD8\u89BD: "assets/hd2d/officers/s_2_03_1.jpg",
    \u80E1\u8EEB: "assets/hd2d/officers/s_2_03_2.jpg",
    \u9867\u96CD: "assets/hd2d/officers/s_2_03_3.jpg",
    \u5433\u862D: "assets/hd2d/officers/s_2_03_4.jpg",
    \u8521\u7441: "assets/hd2d/officers/s_2_03_5.jpg",
    \u5468\u5584: "assets/hd2d/officers/s_2_03_6.jpg",
    \u5BE9\u914D: "assets/hd2d/officers/s_2_04_1.jpg",
    \u8F9B\u6BD8: "assets/hd2d/officers/s_2_04_2.jpg",
    \u8F9B\u8A55: "assets/hd2d/officers/s_2_04_3.jpg",
    \u5168\u742E: "assets/hd2d/officers/s_2_04_4.jpg",
    \u66F9\u4F11: "assets/hd2d/officers/s_2_04_5.jpg",
    \u66F9\u6D2A: "assets/hd2d/officers/s_2_04_6.jpg",
    \u5F35\u6E08: "assets/hd2d/officers/s_2_05_1.jpg",
    \u5F35\u662D: "assets/hd2d/officers/s_2_05_2.jpg",
    \u5F35\u677E: "assets/hd2d/officers/s_2_05_3.jpg",
    \u5F35\u4EFB: "assets/hd2d/officers/s_2_05_4.jpg",
    \u9673\u5F0F: "assets/hd2d/officers/s_2_05_5.jpg",
    \u9673\u9707: "assets/hd2d/officers/s_2_05_6.jpg",
    \u99AC\u8B16: "assets/hd2d/officers/s_2_06_1.jpg",
    \u99AC\u5CB1: "assets/hd2d/officers/s_2_06_2.jpg",
    \u99AC\u5FE0: "assets/hd2d/officers/s_2_06_3.jpg",
    \u99AC\u826F: "assets/hd2d/officers/s_2_06_4.jpg",
    \u6F58\u748B: "assets/hd2d/officers/s_2_06_5.jpg",
    \u8CBB\u7995: "assets/hd2d/officers/s_2_06_6.jpg",
    \u674E\u5112: "assets/hd2d/officers/s_2_07_1.jpg",
    \u674E\u8085: "assets/hd2d/officers/s_2_07_2.jpg",
    \u674E\u5178: "assets/hd2d/officers/s_2_07_3.jpg",
    \u5289\u5C01: "assets/hd2d/officers/s_2_07_4.jpg",
    \u5289\u66C4: "assets/hd2d/officers/s_2_07_5.jpg",
    \u5ED6\u5316: "assets/hd2d/officers/s_2_07_6.jpg",
    \u738B\u752B: "assets/hd2d/officers/s_3_3_01_1.jpg",
    \u738B\u7D2F: "assets/hd2d/officers/s_3_3_01_2.jpg",
    \u84AF\u8D8A: "assets/hd2d/officers/s_3_3_01_3.jpg",
    \u84AF\u826F: "assets/hd2d/officers/s_3_3_01_4.jpg",
    \u8CC8\u83EF: "assets/hd2d/officers/s_3_3_01_5.jpg",
    \u83EF\u6B46: "assets/hd2d/officers/s_3_3_01_6.jpg",
    \u97D3\u7576: "assets/hd2d/officers/s_3_3_02_1.jpg",
    \u7C21\u96CD: "assets/hd2d/officers/s_3_3_02_2.jpg",
    \u725B\u91D1: "assets/hd2d/officers/s_3_3_02_3.jpg",
    \u8A31\u6538: "assets/hd2d/officers/s_3_3_02_4.jpg",
    \u5AAF\u89BD: "assets/hd2d/officers/s_3_3_02_5.jpg",
    \u865E\u7FFB: "assets/hd2d/officers/s_3_3_02_6.jpg",
    \u5468\u5009: "assets/hd2d/officers/s_3_3_03_1.jpg",
    \u5468\u9B74: "assets/hd2d/officers/s_3_3_03_2.jpg",
    \u6731\u6853: "assets/hd2d/officers/s_3_3_03_3.jpg",
    \u6731\u7136: "assets/hd2d/officers/s_3_3_03_4.jpg",
    \u6731\u6CBB: "assets/hd2d/officers/s_3_3_03_5.jpg",
    \u6731\u9748: "assets/hd2d/officers/s_3_3_03_6.jpg",
    \u66F9\u5F70: "assets/hd2d/officers/s_3_3_04_1.jpg",
    \u66F9\u771F: "assets/hd2d/officers/s_3_3_04_2.jpg",
    \u66F9\u4EC1: "assets/hd2d/officers/s_3_3_04_3.jpg",
    \u6CAE\u6388: "assets/hd2d/officers/s_3_3_04_4.jpg",
    \u8607\u98DB: "assets/hd2d/officers/s_3_3_04_5.jpg",
    \u5B6B\u6853: "assets/hd2d/officers/s_3_3_04_6.jpg",
    \u9673\u767B: "assets/hd2d/officers/s_3_3_05_1.jpg",
    \u9673\u6B66: "assets/hd2d/officers/s_3_3_05_2.jpg",
    \u9673\u7433: "assets/hd2d/officers/s_3_3_05_3.jpg",
    \u7A0B\u9280: "assets/hd2d/officers/s_3_3_05_4.jpg",
    \u4E01\u5949: "assets/hd2d/officers/s_3_3_05_5.jpg",
    \u7530\u7587: "assets/hd2d/officers/s_3_3_05_6.jpg",
    \u7CDC\u7AFA: "assets/hd2d/officers/s_3_3_06_1.jpg",
    \u7CDC\u82B3: "assets/hd2d/officers/s_3_3_06_2.jpg",
    \u6587\u8058: "assets/hd2d/officers/s_3_3_06_3.jpg",
    \u9022\u7D00: "assets/hd2d/officers/s_3_3_06_4.jpg",
    \u9B91\u4FE1: "assets/hd2d/officers/s_3_3_06_5.jpg",
    \u5B5F\u9054: "assets/hd2d/officers/s_3_3_06_6.jpg",
    \u6881\u8208: "assets/hd2d/officers/s_3_3_07_1.jpg",
    \u5442\u5EE3: "assets/hd2d/officers/s_3_3_07_2.jpg",
    \u5442\u516C: "assets/hd2d/officers/s_3_3_07_3.jpg",
    \u5442\u7BC4: "assets/hd2d/officers/s_3_3_07_4.jpg",
    \u738B\u6717: "assets/hd2d/officers/s_3_3_07_5.jpg",
    \u5289\u7109: "assets/hd2d/officers/s_3_3_07_6.jpg",
    \u9EC3\u6B0A: "assets/hd2d/officers/s_4_4_01_1.jpg",
    \u5289\u5DF4: "assets/hd2d/officers/s_4_4_01_2.jpg",
    \u674E\u6062: "assets/hd2d/officers/s_4_4_01_3.jpg",
    \u5442\u51F1: "assets/hd2d/officers/s_4_4_01_4.jpg",
    \u5F35\u7FFC: "assets/hd2d/officers/s_4_4_01_5.jpg",
    \u5F35\u5DB7: "assets/hd2d/officers/s_4_4_01_6.jpg",
    \u5289\u749D: "assets/hd2d/officers/s_4_4_02_1.jpg",
    \u9127\u8CE2: "assets/hd2d/officers/s_4_4_02_2.jpg",
    \u96F7\u9285: "assets/hd2d/officers/s_4_4_02_3.jpg",
    \u694A\u61F7: "assets/hd2d/officers/s_4_4_02_4.jpg",
    \u9AD8\u6C9B: "assets/hd2d/officers/s_4_4_02_5.jpg",
    \u8D99\u97D9: "assets/hd2d/officers/s_4_4_02_6.jpg",
    \u5F35\u694A: "assets/hd2d/officers/s_4_4_03_1.jpg",
    \u694A\u5949: "assets/hd2d/officers/s_4_4_03_2.jpg",
    \u97D3\u66B9: "assets/hd2d/officers/s_4_4_03_3.jpg",
    \u9AD8\u9806: "assets/hd2d/officers/s_4_4_03_4.jpg",
    \u9673\u5BAE: "assets/hd2d/officers/s_4_4_03_5.jpg",
    \u9B4F\u7E8C: "assets/hd2d/officers/s_4_4_03_6.jpg",
    \u738B\u5321: "assets/hd2d/officers/s_4_4_04_1.jpg",
    \u5F35\u9088: "assets/hd2d/officers/s_4_4_04_2.jpg",
    \u5F35\u8D85: "assets/hd2d/officers/s_4_4_04_3.jpg",
    \u885B\u8332: "assets/hd2d/officers/s_4_4_04_4.jpg",
    \u97D3\u99A5: "assets/hd2d/officers/s_4_4_04_5.jpg",
    \u6DF3\u4E8E\u74CA: "assets/hd2d/officers/s_4_4_04_6.jpg",
    \u937E\u7E47: "assets/hd2d/officers/s_4_4_05_1.jpg",
    \u90DD\u662D: "assets/hd2d/officers/s_4_4_05_2.jpg",
    \u5B6B\u975C: "assets/hd2d/officers/s_4_4_05_3.jpg",
    \u5B6B\u8CC1: "assets/hd2d/officers/s_4_4_05_4.jpg",
    \u5B6B\u8F14: "assets/hd2d/officers/s_4_4_05_5.jpg",
    \u5B6B\u768E: "assets/hd2d/officers/s_4_4_05_6.jpg",
    \u5168\u67D4: "assets/hd2d/officers/s_4_4_06_1.jpg",
    \u6731\u64DA: "assets/hd2d/officers/s_4_4_06_2.jpg",
    \u99F1\u7D71: "assets/hd2d/officers/s_4_4_06_3.jpg",
    \u5F35\u6EAB: "assets/hd2d/officers/s_4_4_06_4.jpg",
    \u6B65\u9A2D: "assets/hd2d/officers/s_4_4_06_5.jpg",
    \u859B\u7D9C: "assets/hd2d/officers/s_4_4_06_6.jpg",
    \u97D3\u5D69: "assets/hd2d/officers/s_4_4_07_1.jpg",
    \u5085\u5DFD: "assets/hd2d/officers/s_4_4_07_2.jpg",
    \u5F35\u6B66: "assets/hd2d/officers/s_4_4_07_3.jpg",
    \u9673\u5B6B: "assets/hd2d/officers/s_4_4_07_4.jpg",
    \u99AC\u4F11: "assets/hd2d/officers/s_4_4_07_5.jpg",
    \u99AC\u9435: "assets/hd2d/officers/s_4_4_07_6.jpg",
    \u8A31\u803D: "assets/hd2d/officers/s_4_4_08_1.jpg",
    \u7B2E\u878D: "assets/hd2d/officers/s_4_4_08_2.jpg",
    \u5468\u6615: "assets/hd2d/officers/s_4_4_08_3.jpg",
    \u5F35\u52F3: "assets/hd2d/officers/s_4_4_08_4.jpg",
    \u7D00\u9748: "assets/hd2d/officers/s_4_4_08_5.jpg",
    \u9673\u862D: "assets/hd2d/officers/s_4_4_08_6.jpg",
    \u5289\u7E47: "assets/hd2d/officers/gap_liuyao.jpg",
    \u8A31\u8CA2: "assets/hd2d/officers/gap_xugong.jpg",
    \u91D1\u65CB: "assets/hd2d/officers/gap_jinxuan.jpg",
    \u5289\u5EA6: "assets/hd2d/officers/gap_liudu.jpg",
    \u5927\u55AC: "assets/hd2d/officers/gap_daqiao.jpg",
    \u5C0F\u55AC: "assets/hd2d/officers/gap_xiaoqiao.jpg",
    \u970D\u5CFB: "assets/hd2d/officers/s_5_01_1.jpg",
    \u9673\u5230: "assets/hd2d/officers/s_5_01_2.jpg",
    \u5085\u5F64: "assets/hd2d/officers/s_5_01_3.jpg",
    \u5085\u50C9: "assets/hd2d/officers/s_5_01_4.jpg",
    \u95DC\u8208: "assets/hd2d/officers/s_5_01_5.jpg",
    \u5F35\u82DE: "assets/hd2d/officers/s_5_01_6.jpg",
    \u8CC8\u9F8D: "assets/hd2d/officers/s_5_02_1.jpg",
    \u5289\u7441: "assets/hd2d/officers/s_5_02_2.jpg",
    \u66F9\u7D14: "assets/hd2d/officers/s_5_02_3.jpg",
    \u66F9\u6602: "assets/hd2d/officers/s_5_02_4.jpg",
    \u66F9\u5B89\u6C11: "assets/hd2d/officers/s_5_02_5.jpg",
    \u590F\u4FAF\u5C1A: "assets/hd2d/officers/s_5_02_6.jpg",
    \u5B8B\u61B2: "assets/hd2d/officers/s_5_03_1.jpg",
    \u90DD\u840C: "assets/hd2d/officers/s_5_03_2.jpg",
    \u66F9\u6027: "assets/hd2d/officers/s_5_03_3.jpg",
    \u81E7\u9738: "assets/hd2d/officers/s_5_03_4.jpg",
    \u5B6B\u89C0: "assets/hd2d/officers/s_5_03_5.jpg",
    \u5433\u6566: "assets/hd2d/officers/s_5_03_6.jpg",
    \u9EB4\u7FA9: "assets/hd2d/officers/s_5_04_1.jpg",
    \u727D\u62DB: "assets/hd2d/officers/s_5_04_2.jpg",
    \u7126\u89F8: "assets/hd2d/officers/s_5_04_3.jpg",
    \u90ED\u63F4: "assets/hd2d/officers/s_5_04_4.jpg",
    \u8463\u662D: "assets/hd2d/officers/s_5_04_5.jpg",
    \u6EFF\u5BF5: "assets/hd2d/officers/s_5_04_6.jpg",
    \u5B6B\u5950: "assets/hd2d/officers/s_5_05_1.jpg",
    \u5B6B\u745C: "assets/hd2d/officers/s_5_05_2.jpg",
    \u5B6B\u97F6: "assets/hd2d/officers/s_5_05_3.jpg",
    \u5B6B\u7FCA: "assets/hd2d/officers/s_5_05_4.jpg",
    \u5B6B\u5321: "assets/hd2d/officers/s_5_05_5.jpg",
    \u5433\u666F: "assets/hd2d/officers/s_5_05_6.jpg",
    \u8AF8\u845B\u606A: "assets/hd2d/officers/s_5_06_1.jpg",
    \u6731\u7570: "assets/hd2d/officers/s_5_06_2.jpg",
    \u7559\u8D0A: "assets/hd2d/officers/s_5_06_3.jpg",
    \u80E1\u7D9C: "assets/hd2d/officers/s_5_06_4.jpg",
    \u662F\u5100: "assets/hd2d/officers/s_5_06_5.jpg",
    \u5289\u7426: "assets/hd2d/officers/s_5_06_6.jpg",
    \u674E\u582A: "assets/hd2d/officers/s_5_07_1.jpg",
    \u5F35\u6A6B: "assets/hd2d/officers/s_5_07_2.jpg",
    \u6210\u5B9C: "assets/hd2d/officers/s_5_07_3.jpg",
    \u95BB\u884C: "assets/hd2d/officers/s_5_07_4.jpg",
    \u56B4\u7DB2: "assets/hd2d/officers/s_5_07_5.jpg",
    \u7530\u6977: "assets/hd2d/officers/s_5_07_6.jpg",
    \u96F7\u8584: "assets/hd2d/officers/s_5_08_1.jpg",
    \u694A\u5F18: "assets/hd2d/officers/s_5_08_2.jpg",
    \u95BB\u8C61: "assets/hd2d/officers/s_5_08_3.jpg",
    \u694A\u6602: "assets/hd2d/officers/s_5_08_4.jpg",
    \u694A\u4EFB: "assets/hd2d/officers/s_5_08_5.jpg",
    \u694A\u677E: "assets/hd2d/officers/s_5_08_6.jpg",
    \u5B97\u9810: "assets/hd2d/officers/s_6_6_01_1.jpg",
    \u970D\u5F0B: "assets/hd2d/officers/s_6_6_01_2.jpg",
    \u5433\u73ED: "assets/hd2d/officers/s_6_6_01_3.jpg",
    \u8463\u548C: "assets/hd2d/officers/s_6_6_01_4.jpg",
    \u9EC3\u6708\u82F1: "assets/hd2d/officers/s_6_6_01_5.jpg",
    \u51B7\u82DE: "assets/hd2d/officers/s_6_6_01_6.jpg",
    \u590F\u4FAF\u7384: "assets/hd2d/officers/s_6_6_02_1.jpg",
    \u5F35\u7E61: "assets/hd2d/officers/s_6_6_02_2.jpg",
    \u80E1\u8ECA\u5152: "assets/hd2d/officers/s_6_6_02_3.jpg",
    \u725B\u8F14: "assets/hd2d/officers/s_6_6_02_4.jpg",
    \u6A0A\u7A20: "assets/hd2d/officers/s_6_6_02_5.jpg",
    \u6BB5\u7168: "assets/hd2d/officers/s_6_6_02_6.jpg",
    \u5C39\u79AE: "assets/hd2d/officers/s_6_6_03_1.jpg",
    \u5F35\u71D5: "assets/hd2d/officers/s_6_6_03_2.jpg",
    \u4E8E\u6BD2: "assets/hd2d/officers/s_6_6_03_3.jpg",
    \u772D\u56FA: "assets/hd2d/officers/s_6_6_03_4.jpg",
    \u5289\u5CB1: "assets/hd2d/officers/s_6_6_03_5.jpg",
    \u6A4B\u7441: "assets/hd2d/officers/s_6_6_03_6.jpg",
    \u674E\u901A: "assets/hd2d/officers/s_6_6_04_1.jpg",
    \u5442\u8654: "assets/hd2d/officers/s_6_6_04_2.jpg",
    \u6BDB\u73A0: "assets/hd2d/officers/s_6_6_04_3.jpg",
    \u5D14\u7430: "assets/hd2d/officers/s_6_6_04_4.jpg",
    \u694A\u4FEE: "assets/hd2d/officers/s_6_6_04_5.jpg",
    \u8CC8\u9035: "assets/hd2d/officers/s_6_6_04_6.jpg",
    \u5F90\u7428: "assets/hd2d/officers/s_6_6_05_1.jpg",
    \u7956\u8302: "assets/hd2d/officers/s_6_6_05_2.jpg",
    \u8523\u6B3D: "assets/hd2d/officers/s_6_6_05_3.jpg",
    \u51CC\u64CD: "assets/hd2d/officers/s_6_6_05_4.jpg",
    \u5442\u5CB1: "assets/hd2d/officers/s_6_6_05_5.jpg",
    \u8CC0\u9F4A: "assets/hd2d/officers/s_6_6_05_6.jpg",
    \u5289\u742E: "assets/hd2d/officers/s_6_6_06_1.jpg",
    \u8521\u548C: "assets/hd2d/officers/s_6_6_06_2.jpg",
    \u8521\u4E2D: "assets/hd2d/officers/s_6_6_06_3.jpg",
    \u738B\u5A01: "assets/hd2d/officers/s_6_6_06_4.jpg",
    \u9127\u7FA9: "assets/hd2d/officers/s_6_6_06_5.jpg",
    \u5289\u5148: "assets/hd2d/officers/s_6_6_06_6.jpg",
    \u55AE\u7D93: "assets/hd2d/officers/s_6_6_07_1.jpg",
    \u516C\u5B6B\u8D8A: "assets/hd2d/officers/s_6_6_07_2.jpg",
    \u95DC\u9756: "assets/hd2d/officers/s_6_6_07_3.jpg",
    \u7530\u8C6B: "assets/hd2d/officers/s_6_6_07_4.jpg",
    \u6B66\u5B89\u570B: "assets/hd2d/officers/s_6_6_07_5.jpg",
    \u66F9\u8C79: "assets/hd2d/officers/s_6_6_07_6.jpg",
    \u5F35\u885B: "assets/hd2d/officers/s_6_6_08_1.jpg",
    \u58EB\u58F9: "assets/hd2d/officers/s_6_6_08_2.jpg",
    \u58EB\u6B66: "assets/hd2d/officers/s_6_6_08_3.jpg",
    \u58EB\u5FBD: "assets/hd2d/officers/s_6_6_08_4.jpg",
    \u7BA1\u4EA5: "assets/hd2d/officers/s_6_6_08_5.jpg",
    \u56B4\u767D\u864E: "assets/hd2d/officers/s_6_6_08_6.jpg"
  };

  // app/src/portraits.ts
  var W = 512;
  var H = 640;
  var cache = /* @__PURE__ */ new Map();
  var customPortraits = /* @__PURE__ */ new Map();
  var customDefs = /* @__PURE__ */ new Map();
  function preloadCustomPortraits2(state) {
    const officers = state && state.officers ? Object.values(state.officers) : [];
    const items = officers.filter((o) => o && o.portraitPath);
    return Promise.all(items.map((o) => new Promise((resolve) => {
      const prev = customPortraits.get(o.name);
      if (prev && prev.dataset.src === o.portraitPath) {
        resolve();
        return;
      }
      const img = new Image();
      img.dataset.src = o.portraitPath;
      img.onload = () => {
        customPortraits.set(o.name, img);
        resolve();
      };
      img.onerror = () => resolve();
      img.src = o.portraitPath;
    }))).then(() => void 0);
  }
  function customPortraitOf(name) {
    return customPortraits.get(name);
  }
  function registerCustomOfficer(name, stats, appearance, portraitPath) {
    customDefs.set(name, { stats, appearance });
    cache.clear();
    if (portraitPath) {
      const prev = customPortraits.get(name);
      if (!prev || prev.dataset.src !== portraitPath) {
        const img = new Image();
        img.dataset.src = portraitPath;
        img.onload = () => {
          customPortraits.set(name, img);
          try {
            window.dispatchEvent(new Event("rotk:portraits"));
          } catch {
          }
        };
        img.src = portraitPath;
      }
    }
  }
  var FEMALE_NAMES = /* @__PURE__ */ new Set(["\u8C82\u87EC", "\u5B6B\u5C1A\u9999", "\u795D\u878D", "\u5927\u55AC", "\u5C0F\u55AC", "\u7504\u59EC", "\u8521\u6587\u59EC", "\u9EC3\u6708\u82F1", "\u738B\u5143\u59EC", "\u8F9B\u61B2\u82F1", "\u5433\u570B\u592A", "\u9112\u6C0F", "\u6A0A\u6C0F", "\u7518\u592B\u4EBA", "\u7CDC\u592B\u4EBA", "\u535E\u592B\u4EBA", "\u4E01\u592B\u4EBA", "\u66F9\u7BC0", "\u90ED\u5973\u738B"]);
  var SPECIAL = {
    "\u590F\u4FAF\u60C7": { scar: 2, face: 0, beard: 1, hat: 1 },
    "\u95DC\u7FBD": { beard: 2, hat: 2, robeHue: 2, face: 1 },
    "\u5F35\u98DB": { beard: 3, hat: 1, face: 3, armor: 2 },
    "\u5442\u5E03": { hat: 1, armor: 2, face: 3, robeHue: 0 },
    "\u8463\u5353": { beard: 3, face: 2, armor: 2, age: 2 },
    "\u8AF8\u845B\u4EAE": { hat: 2, beard: 1, face: 1, robeHue: 4 },
    "\u53F8\u99AC\u61FF": { face: 2, beard: 1, hat: 0, age: 1 },
    "\u8D99\u96F2": { hat: 1, armor: 2, face: 0, robeHue: 9 },
    "\u5B6B\u6B0A": { hat: 3, face: 1, beard: 1, robeHue: 0 },
    "\u66F9\u64CD": { hat: 3, face: 2, beard: 1, robeHue: 5 },
    "\u5289\u5099": { hat: 3, face: 1, beard: 1, robeHue: 2 },
    "\u5B6B\u5805": { hat: 1, armor: 2, face: 0, beard: 2 },
    "\u8881\u7D39": { hat: 3, face: 1, beard: 1, robeHue: 4 },
    "\u5289\u8868": { hat: 0, face: 1, beard: 2, robeHue: 3 },
    "\u99AC\u9A30": { hat: 1, armor: 2, face: 3, beard: 3 },
    "\u5289\u748B": { hat: 0, face: 1, beard: 1, robeHue: 5 },
    "\u9F90\u7D71": { face: 2, beard: 1, hat: 5, robeHue: 6 },
    "\u5F35\u89D2": { hat: 4, beard: 2, face: 3, robeHue: 8 },
    "\u8A31\u891A": { hat: 1, armor: 2, face: 3, beard: 3 },
    "\u5178\u97CB": { hat: 1, armor: 2, face: 3, beard: 3, scar: 1 }
  };
  var HUE = [
    ["#7a2f27", "#d47a66"],
    ["#2f5d45", "#74b492"],
    ["#2b3f63", "#7292c8"],
    ["#6b5524", "#d0ad60"],
    ["#4a2f5c", "#9a7dbd"],
    ["#1f4f5c", "#61a3b8"],
    ["#5c3a22", "#bf8a5c"],
    ["#1f5c52", "#64bba9"],
    ["#5c2323", "#bd7373"],
    ["#323a44", "#8493a3"],
    ["#5c4a10", "#d0ba50"],
    ["#3f2a5c", "#977fc9"]
  ];
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function factionColorOf(name) {
    const o = GAME_DATA.officers.find((o2) => o2.name === name);
    if (o) {
      for (const sc of GAME_DATA.scenarios) {
        for (const p of sc.officers) {
          if (p.officerId === o.id && p.faction) {
            const f = GAME_DATA.factions.find((f2) => f2.name === p.faction);
            if (f) return f.color;
          }
        }
      }
    }
    return "#8a6a3a";
  }
  function parseAppearanceText(txt) {
    if (!txt) return null;
    const out = {};
    if (/女|郡主|美人|夫人|公主|太后/.test(txt)) {
      out.female = true;
      out.beard = 0;
    }
    if (/少年|青年|年輕|英氣|二十/.test(txt)) out.age = 0;
    else if (/老|白鬚|白髮|灰鬚|年邁/.test(txt)) out.age = 2;
    else out.age = 1;
    if (/虯髯|絡腮/.test(txt)) out.beard = 3;
    else if (/長鬚|美髯|三縷/.test(txt)) out.beard = 2;
    else if (/短鬚|細鬚/.test(txt)) out.beard = 1;
    else if (/無鬚|無須|淨白/.test(txt)) out.beard = 0;
    if (/眼罩|獨眼/.test(txt)) out.scar = 2;
    else if (/刀疤|傷疤|疤痕/.test(txt)) out.scar = 1;
    if (/道冠|道袍|天師/.test(txt)) out.hat = 4;
    else if (/冕|帝冠|王冠/.test(txt)) out.hat = 3;
    else if (/綸巾|諸葛巾/.test(txt)) out.hat = 2;
    else if (/頭盔|鐵盔|銀盔|金盔|兜鍪/.test(txt)) out.hat = 1;
    else if (/進賢冠|冠|朝服|儒服|深衣/.test(txt)) out.hat = 0;
    else out.hat = 5;
    if (/重甲|鐵甲|鎧|札甲|銀甲|金甲/.test(txt)) out.armor = 2;
    else if (/皮甲|輕甲|甲/.test(txt)) out.armor = 1;
    else if (/華服|錦袍|玉帶/.test(txt)) out.armor = 3;
    else out.armor = 0;
    if (/剛毅|兇悍|勇猛|桀驁/.test(txt)) out.face = 0;
    else if (/儒雅|溫和|沉靜|清雅/.test(txt)) out.face = 1;
    else if (/陰鷙|權臣|毒士/.test(txt)) out.face = 2;
    else if (/豪邁|魁梧|粗豪/.test(txt)) out.face = 3;
    else if (/清秀|俊美|美貌/.test(txt)) out.face = 4;
    return out;
  }
  function derive(opts) {
    if (opts.appearance) return opts.appearance;
    const name = opts.name;
    const dataOfficer = GAME_DATA.officers.find((x) => x.name === name);
    const parsed = dataOfficer && dataOfficer.appearance ? parseAppearanceText(dataOfficer.appearance) : null;
    if (parsed) {
      const female2 = !!parsed.female;
      const st2 = opts.stats;
      const might2 = st2?.might ?? 60, intel2 = st2?.intellect ?? 60;
      return {
        age: parsed.age ?? 1,
        face: parsed.face ?? (might2 >= 100 ? 0 : intel2 >= 100 ? 1 : 1),
        beard: female2 ? 0 : parsed.beard ?? 1,
        hat: parsed.hat ?? (might2 >= 90 ? 1 : 5),
        armor: parsed.armor ?? (might2 >= 90 ? 2 : 1),
        robeHue: hash(name) % 12,
        scar: parsed.scar ?? 0,
        female: female2
      };
    }
    const sp = SPECIAL[name];
    if (sp) return { age: 1, face: 0, beard: 1, hat: 1, armor: 2, robeHue: hash(name) % 12, scar: 0, ...sp };
    const female = FEMALE_NAMES.has(name) || /女|郡主|美人|夫人/.test(name);
    const st = opts.stats;
    const might = st?.might ?? 60, intel = st?.intellect ?? 60, virtue = st?.virtue ?? 60, stamina = st?.stamina ?? 80;
    const age = stamina >= 115 ? 0 : stamina <= 66 ? 2 : 1;
    const face = might >= 112 ? 3 : intel >= 106 ? 1 : virtue <= 40 ? 2 : might >= 92 ? 0 : 4;
    const h = hash(name);
    const beard = female ? 0 : age === 2 ? 2 : age === 0 ? h % 3 === 0 ? 1 : 0 : h % 5 === 0 ? 3 : 1 + h % 2;
    const hat = female ? 5 : might >= 92 ? 1 : intel >= 100 ? h % 2 ? 0 : 2 : age === 2 ? 0 : 5;
    const armor = might >= 90 ? 2 : might >= 70 ? 1 : 0;
    let robeHue = h % 12;
    const fc = factionColorOf(name);
    if (fc.startsWith("#") && fc.length === 7) {
      const r = parseInt(fc.slice(1, 3), 16), g = parseInt(fc.slice(3, 5), 16), b = parseInt(fc.slice(5, 7), 16);
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      if (max - min > 18) {
        let hh = 0;
        if (max === r) hh = (g - b) / (max - min) % 6;
        else if (max === g) hh = (b - r) / (max - min) + 2;
        else hh = (r - g) / (max - min) + 4;
        robeHue = (Math.round(hh * 2) % 12 + 12) % 12;
      }
    }
    return { age, face, beard, hat, armor, robeHue, scar: name === "\u590F\u4FAF\u60C7" ? 2 : 0, female };
  }
  function drawBackground(ctx3, accent, robe, R) {
    const g = ctx3.createRadialGradient(W * 0.42, H * 0.34, 30, W * 0.5, H * 0.5, W * 0.9);
    g.addColorStop(0, accent + "bb");
    g.addColorStop(0.42, "#1b1410");
    g.addColorStop(1, "#070504");
    ctx3.fillStyle = g;
    ctx3.fillRect(0, 0, W, H);
    ctx3.save();
    ctx3.globalAlpha = 0.5;
    ctx3.fillStyle = "#000";
    const base = H * 0.78;
    ctx3.beginPath();
    ctx3.moveTo(0, base);
    for (let i = 0; i <= 12; i++) {
      const x = i / 12 * W;
      const y = base - Math.sin(i * 1.7 + R() * 2) * 40 - R() * 30;
      ctx3.lineTo(x, y);
    }
    ctx3.lineTo(W, H);
    ctx3.lineTo(0, H);
    ctx3.closePath();
    ctx3.fill();
    ctx3.restore();
    for (let i = 0; i < 18; i++) {
      ctx3.save();
      ctx3.globalAlpha = 0.05 + R() * 0.07;
      ctx3.strokeStyle = R() < 0.5 ? "#000" : robe;
      ctx3.lineWidth = 6 + R() * 26;
      ctx3.lineCap = "round";
      ctx3.beginPath();
      ctx3.moveTo(R() * W, R() * H);
      ctx3.quadraticCurveTo(R() * W, R() * H, R() * W, R() * H);
      ctx3.stroke();
      ctx3.restore();
    }
  }
  function headPath(ctx3, cx, cy, hw) {
    ctx3.beginPath();
    ctx3.moveTo(cx - hw * 0.5, cy - hw * 0.3);
    ctx3.quadraticCurveTo(cx - hw * 0.62, cy + hw * 0.08, cx - hw * 0.54, cy + hw * 0.34);
    ctx3.lineTo(cx - hw * 0.66, cy + hw * 0.42);
    ctx3.lineTo(cx - hw * 0.54, cy + hw * 0.48);
    ctx3.quadraticCurveTo(cx - hw * 0.52, cy + hw * 0.66, cx - hw * 0.32, cy + hw * 0.78);
    ctx3.quadraticCurveTo(cx - hw * 0.02, cy + hw * 0.92, cx + hw * 0.22, cy + hw * 0.72);
    ctx3.quadraticCurveTo(cx + hw * 0.48, cy + hw * 0.52, cx + hw * 0.54, cy + hw * 0.16);
    ctx3.quadraticCurveTo(cx + hw * 0.62, cy - hw * 0.22, cx + hw * 0.38, cy - hw * 0.48);
    ctx3.quadraticCurveTo(cx + hw * 0.06, cy - hw * 0.66, cx - hw * 0.22, cy - hw * 0.54);
    ctx3.quadraticCurveTo(cx - hw * 0.46, cy - hw * 0.46, cx - hw * 0.5, cy - hw * 0.3);
    ctx3.closePath();
  }
  function drawHat(ctx3, hat, cx, top, hw, fill, accent) {
    ctx3.save();
    ctx3.fillStyle = fill;
    ctx3.strokeStyle = "rgba(0,0,0,.6)";
    ctx3.lineWidth = 2;
    switch (hat) {
      case 0:
        ctx3.beginPath();
        ctx3.moveTo(cx - hw * 0.52, top + 10);
        ctx3.lineTo(cx - hw * 0.3, top - 44);
        ctx3.quadraticCurveTo(cx - hw * 0.02, top - 62, cx + hw * 0.28, top - 42);
        ctx3.lineTo(cx + hw * 0.52, top + 12);
        ctx3.closePath();
        ctx3.fill();
        ctx3.strokeStyle = accent;
        ctx3.globalAlpha = 0.5;
        ctx3.lineWidth = 3;
        ctx3.beginPath();
        ctx3.moveTo(cx - hw * 0.34, top + 2);
        ctx3.lineTo(cx + hw * 0.34, top + 2);
        ctx3.stroke();
        break;
      case 1:
        ctx3.beginPath();
        ctx3.arc(cx, top + 16, hw * 0.58, Math.PI, 0);
        ctx3.lineTo(cx + hw * 0.58, top + 24);
        ctx3.lineTo(cx - hw * 0.58, top + 24);
        ctx3.closePath();
        ctx3.fill();
        ctx3.strokeStyle = accent;
        ctx3.lineWidth = 3;
        ctx3.globalAlpha = 0.9;
        ctx3.beginPath();
        ctx3.moveTo(cx, top - 18);
        ctx3.quadraticCurveTo(cx + 12, top - 46, cx + 30, top - 58);
        ctx3.stroke();
        ctx3.fillStyle = accent;
        ctx3.beginPath();
        ctx3.arc(cx + 30, top - 58, 6, 0, Math.PI * 2);
        ctx3.fill();
        break;
      case 2:
        ctx3.beginPath();
        ctx3.moveTo(cx - hw * 0.58, top + 12);
        ctx3.quadraticCurveTo(cx - hw * 0.22, top - 30, cx + hw * 0.46, top - 8);
        ctx3.quadraticCurveTo(cx + hw * 0.62, top + 8, cx + hw * 0.48, top + 20);
        ctx3.lineTo(cx - hw * 0.54, top + 20);
        ctx3.closePath();
        ctx3.fill();
        ctx3.strokeStyle = accent;
        ctx3.globalAlpha = 0.45;
        ctx3.beginPath();
        ctx3.moveTo(cx - hw * 0.44, top + 2);
        ctx3.lineTo(cx + hw * 0.4, top - 2);
        ctx3.stroke();
        break;
      case 3:
        ctx3.fillStyle = fill;
        ctx3.fillRect(cx - hw * 0.62, top - 8, hw * 1.24, 10);
        ctx3.fillRect(cx - hw * 0.46, top - 28, hw * 0.92, 9);
        ctx3.fillStyle = accent;
        ctx3.globalAlpha = 0.9;
        for (let i = 0; i < 5; i++) ctx3.fillRect(cx - hw * 0.36 + i * hw * 0.18, top - 24, 3, 16);
        break;
      case 4:
        ctx3.beginPath();
        ctx3.moveTo(cx - hw * 0.26, top + 10);
        ctx3.quadraticCurveTo(cx, top - 36, cx + hw * 0.26, top + 10);
        ctx3.closePath();
        ctx3.fill();
        break;
      default:
        ctx3.beginPath();
        ctx3.moveTo(cx - hw * 0.52, top + 12);
        ctx3.quadraticCurveTo(cx, top - 20, cx + hw * 0.5, top + 12);
        ctx3.lineTo(cx + hw * 0.44, top + 22);
        ctx3.lineTo(cx - hw * 0.48, top + 22);
        ctx3.closePath();
        ctx3.fill();
    }
    ctx3.restore();
  }
  function drawBeard(ctx3, beard, cx, cy, hw, fill) {
    if (beard === 0) return;
    ctx3.save();
    ctx3.fillStyle = fill;
    ctx3.beginPath();
    if (beard === 1) {
      ctx3.moveTo(cx - hw * 0.34, cy + hw * 0.52);
      ctx3.quadraticCurveTo(cx - hw * 0.2, cy + hw * 0.78, cx - hw * 0.02, cy + hw * 0.68);
      ctx3.quadraticCurveTo(cx + hw * 0.18, cy + hw * 0.74, cx + hw * 0.26, cy + hw * 0.5);
      ctx3.quadraticCurveTo(cx - hw * 0.02, cy + hw * 0.58, cx - hw * 0.34, cy + hw * 0.52);
    } else if (beard === 2) {
      ctx3.moveTo(cx - hw * 0.36, cy + hw * 0.46);
      ctx3.quadraticCurveTo(cx - hw * 0.24, cy + hw * 1.25, cx - hw * 0.02, cy + hw * 1.55);
      ctx3.quadraticCurveTo(cx + hw * 0.22, cy + hw * 1.1, cx + hw * 0.28, cy + hw * 0.48);
      ctx3.quadraticCurveTo(cx - hw * 0.04, cy + hw * 0.62, cx - hw * 0.36, cy + hw * 0.46);
    } else if (beard === 3) {
      ctx3.moveTo(cx - hw * 0.48, cy + hw * 0.34);
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const x = cx - hw * 0.48 + t * hw * 0.94;
        const y = cy + hw * 0.42 + Math.sin(t * Math.PI * 3.2) * hw * 0.1;
        ctx3.quadraticCurveTo(x + 3, y + hw * 0.12, x, y + hw * 0.3);
      }
      ctx3.quadraticCurveTo(cx, cy + hw * 0.54, cx - hw * 0.48, cy + hw * 0.34);
    } else {
      ctx3.moveTo(cx - hw * 0.08, cy + hw * 0.62);
      ctx3.quadraticCurveTo(cx - hw * 0.02, cy + hw * 1.04, cx + hw * 0.1, cy + hw * 0.58);
    }
    ctx3.closePath();
    ctx3.fill();
    ctx3.restore();
  }
  function makePortrait(name, stats, appearance) {
    const ap = derive({ name, stats, appearance });
    const cv = document.createElement("canvas");
    cv.width = W;
    cv.height = H;
    const ctx3 = cv.getContext("2d");
    const seed = hash(name + ap.age + ap.face + ap.beard + ap.hat + ap.robeHue);
    let x = seed;
    const R = () => {
      x = x * 1664525 + 1013904223 >>> 0;
      return x / 4294967296;
    };
    const [robe, accent] = HUE[ap.robeHue % 12];
    const ink = "#0d0a08";
    const bodyInk = "#16110d";
    const rimWarm = "rgba(255,205,140,.9)";
    const rimCool = "rgba(115,225,200,.55)";
    const cx = W * 0.45, cy = H * 0.38, hw = W * (ap.female ? 0.27 : 0.3);
    drawBackground(ctx3, accent, robe, R);
    ctx3.save();
    ctx3.beginPath();
    ctx3.moveTo(-30, H);
    ctx3.quadraticCurveTo(W * 0.1, H * 0.7, W * 0.3, H * 0.615);
    ctx3.quadraticCurveTo(W * 0.38, H * 0.585, cx, H * 0.585);
    ctx3.quadraticCurveTo(W * 0.72, H * 0.585, W * 0.84, H * 0.64);
    ctx3.quadraticCurveTo(W * 1.02, H * 0.72, W + 30, H);
    ctx3.closePath();
    const rg = ctx3.createLinearGradient(0, H * 0.58, 0, H);
    rg.addColorStop(0, bodyInk);
    rg.addColorStop(1, ink);
    ctx3.fillStyle = rg;
    ctx3.fill();
    ctx3.globalAlpha = 0.3;
    ctx3.fillStyle = robe;
    ctx3.beginPath();
    ctx3.moveTo(W * 0.1, H);
    ctx3.quadraticCurveTo(W * 0.18, H * 0.74, W * 0.32, H * 0.66);
    ctx3.lineTo(W * 0.2, H);
    ctx3.closePath();
    ctx3.fill();
    ctx3.globalAlpha = 1;
    ctx3.strokeStyle = "rgba(216,179,106,.18)";
    ctx3.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const y = H * 0.7 + i * H * 0.06;
      ctx3.beginPath();
      ctx3.moveTo(W * 0.12, y);
      ctx3.quadraticCurveTo(cx, y + 10, W * 0.9, y - 6);
      ctx3.stroke();
    }
    ctx3.restore();
    ctx3.fillStyle = bodyInk;
    ctx3.fillRect(cx - hw * 0.26, cy + hw * 0.82, hw * 0.52, hw * 0.42);
    ctx3.save();
    headPath(ctx3, cx, cy, hw);
    const hg = ctx3.createLinearGradient(cx - hw, cy - hw, cx + hw, cy + hw);
    hg.addColorStop(0, "#2a1f17");
    hg.addColorStop(0.5, "#17120e");
    hg.addColorStop(1, "#0b0806");
    ctx3.fillStyle = hg;
    ctx3.fill();
    ctx3.save();
    ctx3.globalAlpha = 0.22;
    ctx3.fillStyle = "#8a6a4a";
    ctx3.beginPath();
    ctx3.ellipse(cx - hw * 0.22, cy + hw * 0.05, hw * 0.21, hw * 0.16, -0.2, 0, Math.PI * 2);
    ctx3.fill();
    ctx3.restore();
    ctx3.fillStyle = "#080605";
    ctx3.beginPath();
    ctx3.moveTo(cx + hw * 0.36, cy - hw * 0.46);
    ctx3.quadraticCurveTo(cx + hw * 0.56, cy + hw * 0.06, cx + hw * 0.44, cy + hw * 0.46);
    ctx3.quadraticCurveTo(cx + hw * 0.3, cy + hw * 0.1, cx + hw * 0.26, cy - hw * 0.3);
    ctx3.closePath();
    ctx3.fill();
    ctx3.restore();
    drawBeard(ctx3, ap.beard, cx, cy, hw, "#0a0705");
    drawHat(ctx3, ap.hat, cx, cy - hw * 0.52, hw, "#100c09", accent);
    if (ap.scar === 2) {
      ctx3.fillStyle = "#060403";
      ctx3.beginPath();
      ctx3.ellipse(cx - hw * 0.24, cy + hw * 0.02, hw * 0.16, hw * 0.11, -0.1, 0, Math.PI * 2);
      ctx3.fill();
      ctx3.strokeStyle = "#060403";
      ctx3.lineWidth = 4;
      ctx3.beginPath();
      ctx3.moveTo(cx - hw * 0.46, cy - hw * 0.04);
      ctx3.lineTo(cx - hw * 0.02, cy + hw * 0.1);
      ctx3.stroke();
    } else if (ap.scar === 1) {
      ctx3.strokeStyle = "rgba(120,60,45,.6)";
      ctx3.lineWidth = 3;
      ctx3.beginPath();
      ctx3.moveTo(cx - hw * 0.06, cy + hw * 0.1);
      ctx3.lineTo(cx + hw * 0.06, cy + hw * 0.44);
      ctx3.stroke();
    }
    ctx3.save();
    ctx3.lineWidth = 3.2;
    ctx3.lineCap = "round";
    ctx3.strokeStyle = rimWarm;
    ctx3.shadowColor = "rgba(255,195,120,.9)";
    ctx3.shadowBlur = 16;
    ctx3.beginPath();
    ctx3.moveTo(cx - hw * 0.5, cy - hw * 0.28);
    ctx3.quadraticCurveTo(cx - hw * 0.64, cy + hw * 0.1, cx - hw * 0.52, cy + hw * 0.4);
    ctx3.lineTo(cx - hw * 0.64, cy + hw * 0.45);
    ctx3.quadraticCurveTo(cx - hw * 0.48, cy + hw * 0.7, cx - hw * 0.18, cy + hw * 0.84);
    ctx3.stroke();
    ctx3.strokeStyle = rimCool;
    ctx3.shadowColor = "rgba(90,210,190,.7)";
    ctx3.beginPath();
    ctx3.moveTo(cx + hw * 0.52, cy - hw * 0.26);
    ctx3.quadraticCurveTo(cx + hw * 0.58, cy + hw * 0.2, cx + hw * 0.28, cy + hw * 0.62);
    ctx3.stroke();
    ctx3.strokeStyle = "rgba(255,210,150,.35)";
    ctx3.lineWidth = 2.4;
    ctx3.shadowBlur = 8;
    ctx3.beginPath();
    ctx3.moveTo(W * 0.06, H * 0.82);
    ctx3.quadraticCurveTo(W * 0.16, H * 0.7, W * 0.33, H * 0.635);
    ctx3.stroke();
    ctx3.restore();
    for (let i = 0; i < 1100; i++) {
      ctx3.fillStyle = R() < 0.55 ? "rgba(255,235,200,.028)" : "rgba(0,0,0,.055)";
      ctx3.fillRect(R() * W, R() * H, 1.3, 1.3);
    }
    const vg = ctx3.createRadialGradient(W * 0.45, H * 0.42, W * 0.18, W * 0.5, H * 0.5, W * 0.82);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(0,0,0,.66)");
    ctx3.fillStyle = vg;
    ctx3.fillRect(0, 0, W, H);
    ctx3.strokeStyle = "rgba(216,179,106,.45)";
    ctx3.lineWidth = 3;
    ctx3.strokeRect(14, 14, W - 28, H - 28);
    const chars = name.split("");
    ctx3.font = '600 58px "Songti TC","Songti SC","Noto Serif CJK TC",serif';
    ctx3.fillStyle = "rgba(240,228,198,.92)";
    ctx3.textAlign = "center";
    ctx3.textBaseline = "middle";
    ctx3.shadowColor = "rgba(0,0,0,.85)";
    ctx3.shadowBlur = 10;
    chars.slice(0, 4).forEach((ch, i) => ctx3.fillText(ch, W * 0.865, H * 0.26 + i * 64));
    ctx3.shadowBlur = 0;
    ctx3.fillStyle = robe;
    ctx3.globalAlpha = 0.75;
    ctx3.fillRect(0, H - 52, W, 52);
    ctx3.globalAlpha = 1;
    ctx3.fillStyle = "rgba(250,235,205,.8)";
    ctx3.font = '22px "Songti TC","Songti SC",serif';
    ctx3.textAlign = "left";
    const label = ap.female ? "\u5973\u5C07" : ap.armor >= 2 ? "\u6B66\u5C07" : ap.hat === 0 || ap.hat === 2 ? "\u6587\u81E3" : "\u6B66\u5C07";
    ctx3.fillText(label, 28, H - 24);
    ctx3.textAlign = "right";
    ctx3.fillStyle = "rgba(250,235,205,.55)";
    ctx3.fillText(ap.age === 2 ? "\u8001\u6210" : ap.age === 0 ? "\u5C11\u5E74" : "\u58EF\u5E74", W - 28, H - 24);
    ctx3.fillStyle = "#9e2b24";
    ctx3.fillRect(W - 116, H - 168, 84, 84);
    ctx3.strokeStyle = "rgba(255,230,190,.75)";
    ctx3.lineWidth = 3;
    ctx3.strokeRect(W - 110, H - 162, 72, 72);
    ctx3.fillStyle = "#f4dcb4";
    ctx3.font = '600 50px "Songti TC",serif';
    ctx3.textAlign = "center";
    ctx3.fillText(chars[0] || "\u5C07", W - 74, H - 114);
    return cv;
  }
  function portraitCanvas(name, stats, dress, appearance) {
    const reg = customDefs.get(name);
    const st = stats ?? reg?.stats;
    const ap = appearance ?? reg?.appearance;
    const key = [name, st?.might, st?.intellect, st?.virtue, st?.stamina, dress, JSON.stringify(ap)].join("|");
    let cv = cache.get(key);
    if (!cv) {
      cv = makePortrait(name, st, ap);
      cache.set(key, cv);
    }
    return cv;
  }
  function portraitDataURL(name, stats, appearance) {
    return portraitCanvas(name, stats, void 0, appearance).toDataURL("image/png");
  }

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
  var GAME_DATA_REF = { officers: [] };
  function setGameDataRef(d) {
    GAME_DATA_REF = d;
  }
  async function loadImagePool(items, limit, fn) {
    let idx2 = 0;
    const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (idx2 < items.length) {
        const i = idx2++;
        try {
          await fn(items[i]);
        } catch {
        }
      }
    });
    await Promise.all(workers);
  }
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
    const extraMap = officer_portraits_default;
    const total = keys.length + Object.keys(PORTRAITS).length;
    let done = 0;
    const bank = {
      images: {},
      portraits: {},
      officerPortraits: {},
      ready: false,
      get(key) {
        return this.images[key];
      },
      portrait(name) {
        const custom = customPortraitOf(name);
        if (custom) return custom;
        const extra = this.officerPortraits[name];
        if (extra) return extra;
        const slug = PORTRAIT_BY_NAME[name];
        if (slug && this.portraits[slug]) return this.portraits[slug];
        try {
          const o = GAME_DATA_REF.officers.find((x) => x.name === name);
          return portraitCanvas(name, o?.stats);
        } catch {
          return void 0;
        }
      }
    };
    await Promise.all(keys.map(async (key) => {
      const img = await loadImage(ASSET_PATHS[key]);
      if (img) bank.images[key] = img;
      done++;
      onProgress?.(done / total);
    }));
    await loadImagePool(Object.entries(PORTRAITS), 8, async ([slug, src]) => {
      const img = await loadImage(src);
      if (img) bank.portraits[slug] = img;
      done++;
      onProgress?.(done / total);
    });
    bank.ready = true;
    const extraEntries = Object.entries(extraMap);
    if (extraEntries.length) {
      let bgDone = 0;
      const startBg = () => void loadImagePool(extraEntries, 8, async ([name, src]) => {
        const img = await loadImage(src);
        if (img) bank.officerPortraits[name] = img;
        bgDone++;
        if (bgDone % 16 === 0 || bgDone === extraEntries.length) {
          try {
            window.dispatchEvent(new Event("rotk:portraits"));
          } catch {
          }
        }
      });
      setTimeout(startBg, 1800);
    }
    return bank;
  }

  // app/src/engine/rules.ts
  var COMMANDS = [
    { id: "develop", category: "domestic", name: "\u958B\u767C", description: "\u6295\u5165\u9810\u7B97\u8208\u4FEE\u6C34\u5229\u3001\u958B\u58BE\u8FB2\u7530\uFF0C\u63D0\u5347\u7522\u696D\u503C\uFF08\u4E0A\u9650999\uFF09\u3002", target: "amount" },
    { id: "transfer", category: "domestic", name: "\u8ABF\u52D5", description: "\u5728\u672C\u52E2\u529B\u57CE\u6C60\u9593\u8ABF\u52D5\u6B66\u5C07\u3001\u5175\u529B\u8207\u7269\u8CC7\u3002", target: "city", cost: { gold: 100 } },
    { id: "intel", category: "domestic", name: "\u60C5\u5831", description: "\u8ABF\u67E5\u672C\u57CE\u6216\u9130\u8FD1\u6575\u57CE\u7684\u8A73\u7D30\u60C5\u5831\u3002", target: "enemyCity", cost: { gold: 50 } },
    { id: "welfare", category: "domestic", name: "\u798F\u5229", description: "\u6295\u5165\u9810\u7B97\u8CD1\u6FDF\u767E\u59D3\uFF0C\u63D0\u5347\u7D71\u6CBB\u5EA6\u8207\u6B66\u5C07\u5FE0\u8AA0\u3002", target: "amount" },
    { id: "appoint", category: "domestic", name: "\u4EFB\u547D", description: "\u4EFB\u547D\u672C\u57CE\u592A\u5B88\u3002", target: "officer" },
    { id: "tax", category: "domestic", name: "\u7A05\u7387", description: "\u8ABF\u6574\u7A05\u7387\uFF0820%~60%\uFF09\uFF0C\u7A05\u9AD8\u5247\u6C11\u6028\u7D2F\u7A4D\u3002", target: "amount" },
    { id: "educate", category: "domestic", name: "\u6559\u80B2", description: "\u57F9\u990A\u6B66\u5C07\uFF0C\u63D0\u5347\u6587\u5B98\u7D1A/\u6B66\u5B98\u7D1A\u8207\u80FD\u529B\u3002", target: "officer", cost: { gold: 300 } },
    { id: "transport", category: "domestic", name: "\u904B\u8F38", description: "\u5411\u672C\u52E2\u529B\u5176\u4ED6\u57CE\u6C60\u904B\u9001\u91D1\u8207\u7C73\u3002", target: "city", cost: { gold: 50 } },
    { id: "alliance", category: "diplomacy", name: "\u540C\u76DF", description: "\u6D3E\u9063\u4F7F\u8005\u7DE0\u7D50\u540C\u76DF\u3002", target: "city", cost: { gold: 500 } },
    { id: "scheme", category: "diplomacy", name: "\u8A08\u7B56", description: "\u96E2\u9593\u3001\u6697\u6BBA\u3001\u706B\u8A08\uFF0C\u524A\u5F31\u6575\u570B\u3002", target: "enemyCity", cost: { gold: 400 } },
    { id: "diplomacyIntel", category: "diplomacy", name: "\u60C5\u5831", description: "\u8ABF\u67E5\u5404\u570B\u5916\u4EA4\u95DC\u4FC2\u8207\u570B\u529B\u3002", target: "none", cost: { gold: 100 } },
    { id: "borrow", category: "diplomacy", name: "\u501F\u6B3E", description: "\u5411\u4ED6\u570B\u501F\u8CB8\u9322\u7CE7\uFF0C\u65E5\u5F8C\u9700\u511F\u9084\u3002", target: "amount" },
    { id: "repay", category: "diplomacy", name: "\u9084\u6B3E", description: "\u511F\u9084\u501F\u6B3E\uFF0C\u7DAD\u6301\u4FE1\u7528\u3002", target: "amount" },
    { id: "recruit", category: "military", name: "\u5FB5\u5175", description: "\u62DB\u52DF\u65B0\u5175\uFF1A\u6BCF 100 \u5175\u9700 300 \u91D1\uFF083 \u91D1/\u5175\uFF09\uFF0C\u4E26\u6D88\u8017\u4EBA\u53E3\u3002", target: "amount" },
    { id: "weapons", category: "military", name: "\u6B66\u5668", description: "\u4EE5\u9810\u7B97\u8CFC\u7F6E\u5175\u5668\uFF08\u7D04 10 \u91D1/\u4EF6\uFF09\uFF0C\u63D0\u5347\u90E8\u968A\u6230\u529B\u3002", target: "amount" },
    { id: "militaryIntel", category: "military", name: "\u60C5\u5831", description: "\u5075\u5BDF\u6575\u57CE\u5175\u99AC\u8207\u9632\u79A6\u3002", target: "enemyCity", cost: { gold: 50 } },
    { id: "talent", category: "military", name: "\u4EBA\u6750", description: "\u63A2\u7D22\u5728\u91CE\u6B66\u5C07\uFF0C\u6216\u62C9\u650F\u6575\u5C07\u3002", target: "none", cost: { gold: 200 } },
    { id: "defend", category: "military", name: "\u9632\u885B", description: "\u6295\u5165\u9810\u7B97\u52A0\u56FA\u57CE\u9632\uFF0C\u63D0\u5347\u9632\u79A6\u7387\u3002", target: "amount" },
    { id: "train", category: "military", name: "\u8A13\u7DF4", description: "\u64CD\u7DF4\u5175\u99AC\uFF1A\u8CBB\u7528\uFF1D\u58EB\u5175\u6578\xD70.1 \u91D1\uFF0C\u58EB\u6C23\u63D0\u5347\u3002", target: "none" }
  ];
  var FORMATIONS = {
    fishscale: { id: "fishscale", name: "\u9B5A\u9C57", desc: "\u524D\u7AEF\u5C16\u92B3\u3001\u7A81\u64CA\u529B\u5F37\uFF0C\u9069\u5408\u9A0E\u5175\u7A81\u7834\u3002", attackMod: 0.18, defenseMod: -0.05, vsCavalry: 0.1 },
    crane: { id: "crane", name: "\u9DB4\u7FFC", desc: "\u5169\u7FFC\u5F35\u958B\uFF0C\u64C5\u9577\u5305\u593E\u6575\u8ECD\u3002", attackMod: 0.12, defenseMod: 0.02, vsCavalry: 0.02 },
    square: { id: "square", name: "\u65B9\u5713", desc: "\u7A69\u5982\u78D0\u77F3\uFF0C\u9632\u79A6\u529B\u6700\u9AD8\u3002", attackMod: -0.08, defenseMod: 0.2, vsCavalry: -0.05 },
    crescent: { id: "crescent", name: "\u5043\u6708", desc: "\u4E2D\u8ECD\u7A81\u51FA\uFF0C\u5DE6\u53F3\u547C\u61C9\u3002", attackMod: 0.15, defenseMod: 0.04, vsCavalry: 0.06 },
    longsnake: { id: "longsnake", name: "\u9577\u86C7", desc: "\u7E31\u968A\u63A8\u9032\uFF0C\u6A5F\u52D5\u9748\u6D3B\u3002", attackMod: 0.08, defenseMod: -0.02, vsCavalry: 0.12 }
  };
  var TACTICS = {
    fire: { name: "\u706B\u8A08", desc: "\u711A\u71D2\u6575\u9663\uFF0C\u6575\u4EBA\u58EB\u6C23\u5927\u964D\u3002", cost: 0 },
    rockslide: { name: "\u843D\u77F3", desc: "\u5C71\u9053\u8A2D\u4F0F\uFF0C\u6575\u5175\u5927\u640D\u3002", cost: 0 },
    stonewall: { name: "\u6B62\u77F3", desc: "\u58D8\u77F3\u64DA\u5B88\uFF0C\u6575\u8ECD\u7121\u6CD5\u524D\u9032\u3002", cost: 0 },
    provoke: { name: "\u6311\u767A", desc: "\u8A98\u6575\u51FA\u6230\uFF0C\u6575\u8ECD\u4E8C\u65E5\u4E0D\u5F97\u884C\u52D5\u3002", cost: 0 },
    persuade: { name: "\u8AAC\u5F97", desc: "\u52F8\u964D\u6575\u5C07\uFF0C\u6575\u5C07\u53EF\u80FD\u5012\u6208\u3002", cost: 0 },
    chain: { name: "\u9023\u74B0", desc: "\u9435\u9396\u9023\u821F\uFF0C\u6575\u8ECD\u7121\u6CD5\u884C\u52D5\u3002", cost: 0 },
    siege: { name: "\u653B\u57CE", desc: "\u5168\u8ECD\u653B\u6253\u57CE\u9580\uFF0C\u57CE\u9632\u5927\u964D\u3002", cost: 0 }
  };
  var WEAPONS = {
    "\u7C21\u93A7": { name: "\u7C21\u93A7", attack: 0, defense: 5, price: 0 },
    "\u93A7": { name: "\u93A7", attack: 3, defense: 18, price: 1e3 },
    "\u62D0\u7A81\u69CD": { name: "\u62D0\u7A81\u69CD", attack: 20, defense: 2, price: 2e3 },
    "\u80A9\u5C16\u5200": { name: "\u80A9\u5C16\u5200", attack: 34, defense: 4, price: 3e3 }
  };
  var AI_PRESETS = {
    1: { aggression: 0.45, economy: 0.85, combat: 0.92, schemeResist: 0.85, startGold: 0.9 },
    2: { aggression: 0.7, economy: 1, combat: 1, schemeResist: 1, startGold: 1 },
    3: { aggression: 0.95, economy: 1.18, combat: 1.1, schemeResist: 1.25, startGold: 1.12 }
  };
  var DIFFICULTY = AI_PRESETS;
  function aiConfigOf(state) {
    const custom = state.flags.aiConfig;
    return custom ?? AI_PRESETS[state.difficulty] ?? AI_PRESETS[2];
  }
  var MONTH_NAMES = ["", "\u6B63\u6708", "\u4E8C\u6708", "\u4E09\u6708", "\u56DB\u6708", "\u4E94\u6708", "\u516D\u6708", "\u4E03\u6708", "\u516B\u6708", "\u4E5D\u6708", "\u5341\u6708", "\u5341\u4E00\u6708", "\u5341\u4E8C\u6708"];

  // app/src/engine/state.ts
  var logCounter = 1;
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function() {
      a |= 0;
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function rand(state) {
    if (!state.flags.__rng) state.flags.__rng = mulberry32(state.rngSeed);
    return state.flags.__rng();
  }
  function randInt(state, lo, hi) {
    return Math.floor(rand(state) * (hi - lo + 1)) + lo;
  }
  function addLog(state, text, tone2 = "info") {
    state.log.push({ id: logCounter++, year: state.year, month: state.month, text, tone: tone2 });
    if (state.log.length > 400) state.log.splice(0, state.log.length - 400);
  }
  function scenarioOf(data, id) {
    const s = data.scenarios.find((s2) => s2.id === id);
    if (!s) throw new Error("scenario not found");
    return s;
  }
  function officerLevel(o) {
    const s = o.stats;
    return Math.max(2, Math.min(7, Math.round((s.might + s.intellect) / 45) + 1));
  }
  function initialRanks(o, level) {
    const m = o.manual || {};
    const civil = m.civilRank ?? Math.round(o.stats.intellect * 0.9 + level * 8 + 10);
    const military = m.militaryRank ?? Math.round(o.stats.might * 0.9 + level * 8 + 10);
    return { civil: Math.min(999, civil), military: Math.min(999, military) };
  }
  function chooseWeapon(o) {
    const might = o.stats.might;
    if (might >= 125) return "\u80A9\u5C16\u5200";
    if (might >= 105) return "\u62D0\u7A81\u69CD";
    if (might >= 85) return "\u93A7";
    return "\u7C21\u93A7";
  }
  function hueColor(hue) {
    const h = hue % 12 * 30;
    return {
      color: `hsl(${h} 52% 42%)`,
      accent: `hsl(${h} 60% 68%)`
    };
  }
  function customOfficerState(def, faction, city, id, isRuler) {
    const level = isRuler ? 6 : Math.max(2, Math.min(7, Math.round((def.stats.might + def.stats.intellect) / 45)));
    const weapon = def.stats.might >= 125 ? "\u80A9\u5C16\u5200" : def.stats.might >= 105 ? "\u62D0\u7A81\u69CD" : def.stats.might >= 85 ? "\u93A7" : "\u7C21\u93A7";
    return {
      id,
      name: def.name,
      faction,
      city,
      stats: { ...def.stats },
      loyalty: isRuler ? 100 : 80,
      level,
      civilRank: Math.round(def.stats.intellect * 0.9 + level * 8 + 10),
      militaryRank: Math.round(def.stats.might * 0.9 + level * 8 + 10),
      troops: isRuler ? 12e3 : Math.round(600 + level * 700 + def.stats.might * 18),
      morale: 72,
      weapon,
      stamina: def.stats.stamina,
      maxStamina: def.stats.stamina,
      status: "active",
      skills: [],
      appearance: def.appearance,
      portraitPath: def.portraitPath
    };
  }
  function createNewGame(data, opts) {
    const sc = scenarioOf(data, opts.scenarioId);
    const seed = opts.seed ?? Math.floor(Math.random() * 1e9);
    const state = {
      scenarioId: sc.id,
      startYear: sc.year,
      year: sc.year,
      month: 1,
      turn: 1,
      phase: "domestic",
      playerFaction: opts.faction,
      difficulty: opts.difficulty,
      factions: {},
      cities: {},
      officers: {},
      armies: [],
      log: [],
      selectedCity: null,
      spentOfficers: [],
      domesticDone: false,
      marchDone: false,
      unification: 0,
      flags: {},
      rngSeed: seed
    };
    state.flags.__rng = mulberry32(seed);
    const factionNames = /* @__PURE__ */ new Set([...Object.values(sc.owners), ...sc.lords]);
    for (const name of factionNames) {
      const fd = data.factions.find((f) => f.name === name);
      const st = {
        name,
        rulerId: null,
        color: fd?.color ?? "#888",
        accent: fd?.accent ?? "#ccc",
        isPlayer: name === opts.faction,
        isAlive: true,
        alliances: [],
        atWar: [],
        reputation: 60
      };
      state.factions[name] = st;
    }
    for (const c of data.cities) {
      const stat = sc.cityStats[c.id] ?? sc.cityStats[String(c.id)];
      const faction = sc.owners[c.id] ?? sc.owners[String(c.id)] ?? null;
      const city = {
        id: c.id,
        name: c.name,
        region: c.region,
        x: Math.round(c.x * 1e3),
        y: Math.round(c.y * 1e3),
        faction,
        governor: null,
        officers: [],
        gold: stat?.gold ?? 3e3,
        rice: stat?.rice ?? 2e3,
        population: stat?.population ?? 15e4,
        production: stat?.production ?? 15,
        publicOrder: stat?.publicOrder ?? 60,
        taxRate: stat?.taxRate ?? 40,
        defense: stat?.defense ?? 25,
        troops: stat?.troops ?? 2e3,
        weapons: stat?.weapons ?? 100,
        morale: stat?.morale ?? 65
      };
      state.cities[c.id] = city;
    }
    const officerData8 = /* @__PURE__ */ new Map();
    data.officers.forEach((o) => officerData8.set(o.id, o));
    for (const o of data.officers) {
      const s = o.scenarios[String(sc.id)];
      const level = officerLevel(o);
      const ranks = initialRanks(o, level);
      let faction = null;
      let city = null;
      if (s && s.kind === "lord") {
        faction = o.name;
        city = s.city ?? null;
      } else if (s && s.kind === "subordinate") {
        faction = s.faction ?? null;
        city = s.city ?? null;
      } else if (s && s.kind === "wild") {
        faction = null;
        city = s.city ?? null;
      } else continue;
      const isLord = s.kind === "lord";
      const os = {
        id: o.id,
        name: o.name,
        faction,
        city,
        stats: { ...o.stats },
        loyalty: o.loyalty ?? (isLord ? 100 : 70),
        level,
        civilRank: ranks.civil,
        militaryRank: ranks.military,
        troops: isLord ? sc.id === 1 ? 12e3 : 15e3 : Math.round(600 + level * 700 + o.stats.might * 18),
        morale: 70,
        weapon: chooseWeapon(o),
        stamina: o.stats.stamina,
        maxStamina: o.stats.stamina,
        status: "active",
        skills: []
      };
      state.officers[o.id] = os;
      if (city != null && state.cities[city]) {
        if (faction) state.cities[city].officers.push(o.id);
        if (isLord) {
          const fac = city != null ? state.cities[city].faction : null;
          if (fac && state.factions[fac]) state.factions[fac].rulerId = o.id;
          if (city != null && state.cities[city].faction === faction) state.cities[city].governor = o.id;
        }
      }
    }
    for (const o of Object.values(state.officers)) {
      if (o.faction && !o.city) o.faction = null;
    }
    for (const city of Object.values(state.cities)) {
      if (!city.faction) continue;
      const officers = city.officers.map((id) => state.officers[id]).filter((o) => o && o.faction === city.faction);
      if (!officers.length) continue;
      if (!city.governor || !city.officers.includes(city.governor)) {
        officers.sort((a, b) => b.civilRank + b.militaryRank - (a.civilRank + a.militaryRank));
        city.governor = officers[0].id;
      }
    }
    const ai = opts.aiConfig ?? AI_PRESETS[opts.difficulty] ?? AI_PRESETS[2];
    state.flags.aiConfig = ai;
    state.flags.customDifficulty = !!opts.aiConfig;
    if (ai.startGold !== 1) {
      for (const c of Object.values(state.cities)) {
        if (!c.faction || c.faction === opts.faction) continue;
        c.gold = Math.round(c.gold * ai.startGold);
        c.rice = Math.round(c.rice * ai.startGold);
      }
    }
    let nextCustomId = 1e4;
    const addCustom = (def, faction, cityId, isRuler) => {
      const id = nextCustomId++;
      const st = customOfficerState(def, faction, cityId, id, isRuler);
      state.officers[id] = st;
      state.cities[cityId].officers.push(id);
      return st;
    };
    if (opts.customRuler) {
      const def = opts.customRuler;
      let facName = def.name && def.name.trim() ? def.name.trim() : "\u7121\u540D\u8ECD";
      while (state.factions[facName]) facName = facName + "\u8ECD";
      let cityId = opts.customCity && state.cities[opts.customCity] ? opts.customCity : null;
      if (!cityId) {
        const empty = Object.values(state.cities).find((c) => !c.faction);
        cityId = empty ? empty.id : findCapital(state, opts.faction) ?? 3;
      }
      const city = state.cities[cityId];
      if (city.faction && city.faction !== facName) {
        const prev = city.faction;
        const prevFaction = state.factions[prev];
        for (const oid of [...city.officers]) {
          const o = state.officers[oid];
          if (!o) continue;
          const refuge = Object.values(state.cities).find((c) => c.faction === prev && c.id !== city.id);
          if (refuge) {
            o.city = refuge.id;
            refuge.officers.push(oid);
          } else {
            o.faction = null;
            o.city = city.id;
          }
        }
        city.officers = [];
        const remaining = Object.values(state.cities).filter((c) => c.faction === prev && c.id !== city.id);
        if (prevFaction && remaining.length === 0) prevFaction.isAlive = false;
      }
      const { color, accent } = hueColor(def.appearance?.robeHue ?? 1);
      const fac = {
        name: facName,
        rulerId: null,
        color,
        accent,
        isPlayer: true,
        isAlive: true,
        alliances: [],
        atWar: [],
        reputation: 60
      };
      state.factions[facName] = fac;
      const prevPlayer = state.factions[state.playerFaction];
      if (prevPlayer) prevPlayer.isPlayer = false;
      state.playerFaction = facName;
      const ruler = addCustom(def, facName, cityId, true);
      fac.rulerId = ruler.id;
      city.faction = facName;
      city.governor = ruler.id;
      city.troops = Math.max(city.troops, 6e3);
      city.gold = Math.max(city.gold, 6e3);
      city.rice = Math.max(city.rice, 3e3);
      state.selectedCity = cityId;
      addLog(state, `${facName} \u65BC ${city.name} \u8209\u5175\uFF0C\u81EA\u8A02\u541B\u4E3B\u767B\u5834\u3002`, "good");
    }
    if (opts.customOfficers?.length) {
      const targetCityId = (opts.customRuler ? state.selectedCity : findCapital(state, state.playerFaction)) ?? 3;
      const city = state.cities[targetCityId];
      let added = 0;
      for (const def of opts.customOfficers) {
        if (!def || !def.name) continue;
        if (Object.values(state.officers).some((o) => o.name === def.name)) continue;
        if (city.officers.length >= 10) break;
        addCustom(def, state.playerFaction, targetCityId, false);
        added++;
      }
      if (added > 0) addLog(state, `${added} \u540D\u81EA\u8A02\u6B66\u5C07\u52A0\u5165 ${city.name}\u3002`, "good");
    }
    state.selectedCity = state.selectedCity ?? findCapital(state, state.playerFaction);
    const capId = state.selectedCity;
    const cap = capId != null ? state.cities[capId] : null;
    if (cap) {
      if (typeof opts.startGold === "number" && Number.isFinite(opts.startGold)) {
        cap.gold = Math.max(0, Math.min(999999, Math.round(opts.startGold)));
      }
      if (typeof opts.startRice === "number" && Number.isFinite(opts.startRice)) {
        cap.rice = Math.max(0, Math.min(999999, Math.round(opts.startRice)));
      }
    }
    addLog(state, `${sc.year}\u5E74 \u6B63\u6708\uFF0C${state.playerFaction}\u8ECD\u5D1B\u8D77\u65BC\u4E82\u4E16\u3002`, "info");
    return state;
  }
  function findCapital(state, faction) {
    const ruler = Object.values(state.officers).find((o) => o.faction === faction && state.factions[faction]?.rulerId === o.id);
    if (ruler && ruler.city) return ruler.city;
    const c = Object.values(state.cities).find((c2) => c2.faction === faction);
    return c ? c.id : null;
  }
  function citiesOf(state, faction) {
    return Object.values(state.cities).filter((c) => c.faction === faction);
  }
  function officersOf(state, faction) {
    return Object.values(state.officers).filter((o) => o.faction === faction && o.status === "active");
  }
  function rulerOf(state, faction) {
    const f = state.factions[faction];
    return f?.rulerId != null ? state.officers[f.rulerId] : void 0;
  }
  function fmt(n) {
    if (n >= 1e4) return (n / 1e4).toFixed(1).replace(/\.0$/, "") + "\u842C";
    return String(Math.round(n));
  }
  function leadership(o) {
    return Math.max(60, Math.min(150, Math.round(60 + o.stats.might * 0.45 + o.level * 4)));
  }
  function mobility(o) {
    return Math.max(4, Math.min(10, Math.round(4 + o.stats.stamina / 40)));
  }
  function troopCapacity(o) {
    return leadership(o) * 100;
  }
  function addOfficerToCity(state, city, officerId) {
    if (!city || !state.officers[officerId]) return;
    if (!city.officers.includes(officerId)) city.officers.push(officerId);
    const o = state.officers[officerId];
    o.city = city.id;
  }
  function removeOfficerFromCity(city, officerId) {
    if (!city) return;
    city.officers = city.officers.filter((id) => id !== officerId);
    if (city.governor === officerId) city.governor = city.officers[0] ?? null;
  }
  function sanitizeState(state) {
    if (!state || !state.cities || !state.officers) return 0;
    let fixed = 0;
    for (const city of Object.values(state.cities)) {
      if (!Array.isArray(city.officers)) {
        city.officers = [];
        continue;
      }
      const seen = /* @__PURE__ */ new Set();
      const kept = [];
      for (const id of city.officers) {
        const o = state.officers[id];
        if (!o) {
          fixed++;
          continue;
        }
        if (o.status === "dead") {
          fixed++;
          continue;
        }
        if (seen.has(id)) {
          fixed++;
          continue;
        }
        seen.add(id);
        kept.push(id);
      }
      if (kept.length !== city.officers.length) city.officers = kept;
      if (city.governor != null && !city.officers.includes(city.governor)) {
        city.governor = city.officers[0] ?? null;
        fixed++;
      }
    }
    const homeOf = /* @__PURE__ */ new Map();
    for (const city of Object.values(state.cities)) {
      for (const id of city.officers) homeOf.set(id, city.id);
    }
    for (const id of Object.keys(state.officers)) {
      const oid = Number(id);
      const o = state.officers[oid];
      if (!o) continue;
      if (o.status === "dead") continue;
      const listed = homeOf.get(oid);
      if (o.city != null) {
        const c = state.cities[o.city];
        if (c && c.faction === o.faction && listed !== o.city) {
          if (listed != null) {
            const old = state.cities[listed];
            if (old) {
              old.officers = old.officers.filter((x) => x !== oid);
              fixed++;
            }
          }
          if (!c.officers.includes(oid)) {
            c.officers.push(oid);
            fixed++;
          }
          homeOf.set(oid, o.city);
        } else if (!c) {
          o.city = null;
        }
      } else if (listed != null) {
        o.city = listed;
      }
    }
    for (const army of state.armies || []) {
      if (!army) continue;
      if (Array.isArray(army.path)) {
        for (const p of army.path) {
          if (!p) continue;
          if (Math.abs(p.x) <= 1.5001) {
            p.x = p.x * 1e3;
            fixed++;
          }
          if (Math.abs(p.y) <= 1.5001) {
            p.y = p.y * 1e3;
            fixed++;
          }
        }
      }
      if (Math.abs(army.x) <= 1.5001) {
        army.x *= 1e3;
        fixed++;
      }
      if (Math.abs(army.y) <= 1.5001) {
        army.y *= 1e3;
        fixed++;
      }
    }
    return fixed;
  }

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
      try {
        for (const o of Object.values(s.officers)) {
          if (o.appearance) registerCustomOfficer(o.name, o.stats, o.appearance, o.portraitPath);
        }
      } catch {
      }
      this.emit("state", s);
    }
    setScreen(screen) {
      this.screen = screen;
      this.emit("screen", screen);
    }
    toast(text, tone2 = "info", ttl = 2600) {
      this.emit("toast", { text, tone: tone2, ttl });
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
        const state = obj.state;
        try {
          sanitizeState(state);
        } catch (e) {
          console.warn("sanitize failed", e);
        }
        return state;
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

  // app/src/ui/core.ts
  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  function el(tag, cls, html) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }
  function fmt2(n) {
    if (n == null || !isFinite(n)) return "\u2014";
    return Math.round(n).toLocaleString("zh-Hant");
  }
  function fmtWan(n) {
    if (n == null || !isFinite(n)) return "\u2014";
    if (Math.abs(n) >= 1e4) return (n / 1e4).toFixed(n % 1e4 === 0 ? 0 : 1) + "\u842C";
    return fmt2(n);
  }
  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }
  function monthLabel(m) {
    return ["", "\u6B63\u6708", "\u4E8C\u6708", "\u4E09\u6708", "\u56DB\u6708", "\u4E94\u6708", "\u516D\u6708", "\u4E03\u6708", "\u516B\u6708", "\u4E5D\u6708", "\u5341\u6708", "\u5341\u4E00\u6708", "\u5341\u4E8C\u6708"][m] || m + "\u6708";
  }
  function difficultyLabel(d) {
    return ["", "\u521D\u7D1A", "\u4E2D\u7D1A", "\u9AD8\u7D1A"][d] || "\u521D\u7D1A";
  }
  function assetUrl(app, key) {
    const img = app.store.assets.get(key);
    return img && img.src ? img.src : null;
  }
  function bgStyle(app, key) {
    const url = assetUrl(app, key);
    return url ? `style="background-image:url('${url}')"` : "";
  }
  var canvasUrlCache = /* @__PURE__ */ new Map();
  function portraitUrl(app, name) {
    const src = app.store.assets.portrait(name);
    if (!src) return null;
    if (src instanceof HTMLCanvasElement) {
      let url = canvasUrlCache.get(name);
      if (!url) {
        url = src.toDataURL("image/png");
        canvasUrlCache.set(name, url);
      }
      return url;
    }
    return src.src || null;
  }
  function portraitHtml(app, name, size = 40, cls = "") {
    const url = portraitUrl(app, name);
    const dim = `--ps:${size}px`;
    if (url) {
      return `<span class="pt-frame ${cls}" style="${dim}"><img class="pt-img" src="${url}" alt="${esc(name)}" draggable="false"/></span>`;
    }
    const ch = (name || "\uFF1F").slice(0, 1);
    return `<span class="pt-frame pt-seal ${cls}" style="${dim}" aria-label="${esc(name)}"><b>${esc(ch)}</b></span>`;
  }
  function factionColor(app, name) {
    if (!name) return "#8a8170";
    const st = app.store.state;
    const fromState = st?.factions?.[name]?.color;
    if (fromState) return fromState;
    return app.data.factions.find((f) => f.name === name)?.color || "#8a8170";
  }
  function flagHtml(app, name, cls = "") {
    const color = factionColor(app, name);
    return `<i class="flag ${cls}" style="--fc:${color}" title="${esc(name || "\u7A7A\u57CE")}"></i>`;
  }
  var OFFICE_CIVIL = ["", "\u4E1E\u76F8", "\u5C1A\u66F8\u4EE4", "\u53F8\u5F92", "\u4F8D\u4E2D", "\u6587\u5B98"];
  var OFFICE_MILITARY = ["", "\u5927\u5C07\u8ECD", "\u8ECA\u9A0E\u5C07\u8ECD", "\u9A43\u9A0E\u5C07\u8ECD", "\u504F\u5C07\u8ECD", "\u6B66\u5B98"];
  var ModalLayer = class {
    constructor(root) {
      __publicField(this, "layer");
      __publicField(this, "stack", []);
      this.layer = el("div", "modal-layer");
      root.appendChild(this.layer);
    }
    get depth() {
      return this.stack.length;
    }
    open(opts) {
      const backdrop = el("div", "modal-backdrop");
      const panel = el("div", "modal-panel gold-frame " + (opts.className || ""));
      const w = typeof opts.width === "number" ? opts.width + "px" : opts.width || "720px";
      panel.style.setProperty("--mw", w);
      const head = el("div", "modal-head");
      head.innerHTML = `
      <div class="modal-head-txt">
        <h3 class="serif">${esc(opts.title || "")}</h3>
        ${opts.subtitle ? `<p>${opts.subtitle}</p>` : ""}
      </div>
      ${opts.headExtra || ""}
      <button class="modal-x" type="button" aria-label="\u95DC\u9589">\u2715</button>`;
      const body = el("div", "modal-body");
      const footer = el("div", "modal-foot");
      panel.append(head, body, footer);
      backdrop.appendChild(panel);
      this.layer.appendChild(backdrop);
      const handle = {
        el: panel,
        body,
        footer,
        close: () => this.close(handle),
        setBody(v) {
          if (typeof v === "string") body.innerHTML = v;
          else {
            body.innerHTML = "";
            body.appendChild(v);
          }
        },
        setFooter(v) {
          if (typeof v === "string") footer.innerHTML = v;
          else {
            footer.innerHTML = "";
            footer.appendChild(v);
          }
        },
        setTitle(t) {
          const h = head.querySelector("h3");
          if (h) h.textContent = t;
        }
      };
      handle.setBody(opts.body);
      if (opts.footer) handle.setFooter(opts.footer);
      if (opts.actions && opts.actions.length) {
        for (const a of opts.actions) {
          const b = el("button", "btn modal-btn " + (a.cls || "") + (a.primary ? " primary" : ""), esc(a.label));
          if (a.disabled) b.classList.add("disabled");
          b.type = "button";
          b.addEventListener("click", (ev) => {
            a.onClick?.(ev);
            if (a.close !== false) this.close(handle);
          });
          footer.appendChild(b);
        }
      }
      if (footer.childElementCount === 0) footer.style.display = "none";
      const x = head.querySelector(".modal-x");
      x.addEventListener("click", () => this.close(handle));
      if (opts.dismissible !== false) {
        backdrop.addEventListener("click", (ev) => {
          if (ev.target === backdrop) this.close(handle);
        });
      }
      this.stack.push({ backdrop, handle, onClose: opts.onClose });
      requestAnimationFrame(() => backdrop.classList.add("open"));
      setTimeout(() => panel.querySelector(".modal-btn.primary")?.focus(), 60);
      return handle;
    }
    close(handle) {
      const idx2 = this.stack.findIndex((s) => s.handle === handle);
      if (idx2 < 0) return;
      const [entry] = this.stack.splice(idx2, 1);
      entry.backdrop.classList.remove("open");
      entry.backdrop.classList.add("closing");
      entry.onClose?.();
      setTimeout(() => entry.backdrop.remove(), 260);
    }
    closeTop() {
      const top = this.stack[this.stack.length - 1];
      if (!top) return false;
      this.close(top.handle);
      return true;
    }
    closeAll() {
      while (this.stack.length) this.closeTop();
    }
  };
  function confirmDialog2(app, opts) {
    return app.modal.open({
      title: opts.title || "\u78BA\u8A8D",
      body: `<div class="confirm-body">${opts.icon ? `<div class="confirm-icon">${opts.icon}</div>` : '<div class="confirm-icon">\u25C6</div>'}<p class="serif confirm-text">${opts.text}</p></div>`,
      actions: [
        { label: opts.no || "\u53D6\u6D88", cls: "ghost" },
        { label: opts.yes || "\u78BA\u5B9A", primary: true, cls: opts.yesCls, onClick: () => opts.onYes() }
      ]
    });
  }
  function infoDialog(app, title, text, subtitle) {
    return app.modal.open({ title, subtitle, body: `<div class="info-body serif">${text}</div>`, actions: [{ label: "\u77E5\u9053\u4E86", primary: true }] });
  }
  function bar(label, value, max, cls = "", suffix = "") {
    const p = clamp(value / max * 100, 0, 100);
    return `<div class="stat-bar ${cls}"><div class="sb-head"><span>${esc(label)}</span><b>${fmt2(value)}${suffix}</b></div><div class="sb-track"><i style="width:${p}%"></i></div></div>`;
  }

  // app/src/gamepad.ts
  var FOCUS_CLASS = "gp-focus";
  var appRef = null;
  var started = false;
  var focusedEl = null;
  var padName = "";
  var lastButtons = [];
  var lastDir = null;
  var repeatAt = 0;
  var indicator = null;
  var lastActionName = "";
  var lastActionAt = 0;
  var BUTTON_ACTIONS = {
    0: "confirm",
    1: "back",
    2: "log",
    3: "roster",
    4: "tabPrev",
    5: "tabNext",
    8: "select",
    9: "menu",
    12: "up",
    13: "down",
    14: "left",
    15: "right"
  };
  function visibleFocusables() {
    const selector = 'button, [role="button"], a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const all = Array.from(document.querySelectorAll(selector));
    const modal = document.querySelector(".modal-backdrop.open");
    const active = document.querySelector(".ui-screen.is-active");
    return all.filter((el2) => {
      if (el2.disabled) return false;
      if (el2.closest('[aria-hidden="true"]')) return false;
      if (modal) {
        if (!modal.contains(el2)) return false;
      } else if (active) {
        if (!active.contains(el2)) return false;
      } else return false;
      const r = el2.getBoundingClientRect();
      if (r.width < 3 || r.height < 3) return false;
      const cs = getComputedStyle(el2);
      if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) return false;
      if (r.bottom < 0 || r.top > innerHeight + 4 || r.right < 0 || r.left > innerWidth + 4) return false;
      return true;
    });
  }
  function setFocus(el2) {
    if (focusedEl === el2) return;
    if (focusedEl) focusedEl.classList.remove(FOCUS_CLASS);
    focusedEl = el2;
    if (el2) {
      el2.classList.add(FOCUS_CLASS);
      try {
        el2.focus({ preventScroll: true });
      } catch {
      }
      try {
        el2.scrollIntoView({ block: "nearest", inline: "nearest" });
      } catch {
      }
    }
  }
  function preferredFocus(list) {
    const preferred = list.find((el2) => el2.matches(".btn.primary, .primary, .sv-lord, .pg-card, .roster-card, .cf-cmd"));
    if (preferred) return preferred;
    const big = list.find((el2) => {
      if (el2.matches('.city-tab, .officer-tab, .cf-step, [data-page], [role="tab"]')) return false;
      const r = el2.getBoundingClientRect();
      return r.width >= 64 && r.height >= 30;
    });
    return big || list[0] || null;
  }
  function ensureFocus() {
    const list = visibleFocusables();
    if (!list.length) {
      setFocus(null);
      return null;
    }
    if (focusedEl && list.includes(focusedEl)) return focusedEl;
    const auto = preferredFocus(list);
    setFocus(auto);
    return auto;
  }
  function moveFocus(dir) {
    const list = visibleFocusables();
    if (!list.length) return;
    const cur = ensureFocus();
    if (!cur) return;
    const cr = cur.getBoundingClientRect();
    const cx = cr.left + cr.width / 2;
    const cy = cr.top + cr.height / 2;
    let best = null;
    let bestScore = Infinity;
    for (const el2 of list) {
      if (el2 === cur) continue;
      const r = el2.getBoundingClientRect();
      const ex = r.left + r.width / 2;
      const ey = r.top + r.height / 2;
      const dx = ex - cx;
      const dy = ey - cy;
      let primary = 0, perp = 0;
      if (dir === "left") {
        if (dx >= -3) continue;
        primary = -dx;
        perp = Math.abs(dy);
      } else if (dir === "right") {
        if (dx <= 3) continue;
        primary = dx;
        perp = Math.abs(dy);
      } else if (dir === "up") {
        if (dy >= -3) continue;
        primary = -dy;
        perp = Math.abs(dx);
      } else {
        if (dy <= 3) continue;
        primary = dy;
        perp = Math.abs(dx);
      }
      if (perp > primary * 3.2) continue;
      const score = primary + perp * 1.35;
      if (score < bestScore) {
        bestScore = score;
        best = el2;
      }
    }
    if (best) setFocus(best);
  }
  function clickFocused() {
    const el2 = ensureFocus();
    if (!el2) return;
    if (el2 instanceof HTMLInputElement && el2.type === "range") {
      el2.dispatchEvent(new Event("input", { bubbles: true }));
      el2.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }
    try {
      el2.click();
    } catch {
    }
  }
  function findButton(pattern) {
    const modal = document.querySelector(".modal-backdrop.open");
    const scope = modal || document.body;
    const buttons = Array.from(scope.querySelectorAll('button, [role="button"], .list-menu button, [data-act]'));
    return buttons.find((b) => pattern.test((b.textContent || "").replace(/\s+/g, "")) && b.getBoundingClientRect().width > 2) || null;
  }
  function pressLog() {
    const b = findButton(/日誌|軍報/) || findButton(/戰報/);
    if (b) b.click();
  }
  function pressRoster() {
    const b = findButton(/武將名冊/) || findButton(/武將一覽/);
    if (b) {
      b.click();
      return;
    }
    const overview = findButton(/^一覽/);
    if (overview) {
      overview.click();
      setTimeout(() => {
        const b2 = findButton(/武將一覽/);
        if (b2) {
          b2.click();
          setTimeout(autoFocus, 250);
        } else autoFocus();
      }, 250);
    }
  }
  function pressMenu() {
    const b = findButton(/^☰$/) || findButton(/系統/) || findButton(/^選單/);
    if (b) {
      b.click();
      return;
    }
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  }
  function cycleTab(step) {
    const next = document.querySelector('[data-page="next"]');
    const prev = document.querySelector('[data-page="prev"]');
    if (next && prev && step > 0) {
      next.click();
      return;
    }
    if (next && prev && step < 0) {
      prev.click();
      return;
    }
    const tabs = Array.from(document.querySelectorAll('.city-tab, .officer-tab, .cf-step, .tab, [role="tab"]')).filter((t) => t.getBoundingClientRect().width > 2);
    if (!tabs.length) {
      moveFocus(step > 0 ? "right" : "left");
      return;
    }
    const idx2 = tabs.findIndex((t) => t.classList.contains("active") || t.getAttribute("aria-selected") === "true");
    const n = tabs.length;
    const target = idx2 < 0 ? 0 : (idx2 + step + n) % n;
    tabs[target]?.click();
  }
  function autoFocus() {
    if (!padName) return;
    const ae = document.activeElement;
    if (ae && ae !== document.body && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) {
      const r = ae.getBoundingClientRect();
      if (r.width > 2 && r.height > 2) return;
    }
    const list = visibleFocusables();
    if (!list.length) return;
    if (focusedEl && list.includes(focusedEl)) return;
    const p = preferredFocus(list);
    if (p) setFocus(p);
  }
  function gamepadAction(action) {
    if (!appRef) return;
    const nowMs = performance.now();
    if (action === lastActionName && nowMs - lastActionAt < 45) return;
    lastActionName = action;
    lastActionAt = nowMs;
    if (action === "up" || action === "down" || action === "left" || action === "right") {
      moveFocus(action);
      return;
    }
    if (action === "confirm") {
      clickFocused();
      return;
    }
    if (action === "back") {
      const modal = document.querySelector(".modal-backdrop.open");
      if (modal) {
        appRef.modal.closeTop();
        return;
      }
      const screen = appRef.store.screen;
      if (screen === "title" || screen === "ending") return;
      if (screen === "setup") {
        appRef.go("title");
        return;
      }
      if (screen === "battle" || screen === "duel") {
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        return;
      }
      appRef.back();
      return;
    }
    if (action === "menu") {
      pressMenu();
      return;
    }
    if (action === "log") {
      pressLog();
      return;
    }
    if (action === "roster") {
      pressRoster();
      return;
    }
    if (action === "select") {
      findButton(/操作說明|說明/)?.click();
      return;
    }
    if (action === "tabPrev") {
      cycleTab(-1);
      return;
    }
    if (action === "tabNext") {
      cycleTab(1);
      return;
    }
  }
  function poll(now) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = Array.from(pads).find((p) => p && p.connected) || null;
    if (!pad) {
      if (padName) {
        padName = "";
        setIndicator("");
        try {
          window.dispatchEvent(new CustomEvent("rotk:gamepad", { detail: { connected: false } }));
        } catch {
        }
      }
      lastButtons = [];
      lastDir = null;
      return;
    }
    if (pad.id !== padName) {
      padName = pad.id;
      setIndicator(pad.id);
      appRef?.store.toast("\u904A\u6232\u624B\u67C4\u5DF2\u9023\u63A5\uFF1A" + shortName(pad.id), "good", 3200);
      setTimeout(autoFocus, 350);
      try {
        window.dispatchEvent(new CustomEvent("rotk:gamepad", { detail: { connected: true, name: pad.id } }));
      } catch {
      }
    }
    const buttons = pad.buttons.map((b) => !!b && (typeof b === "object" ? b.pressed || b.value > 0.5 : b > 0.5));
    buttons.forEach((pressed, idx2) => {
      const was = lastButtons[idx2];
      if (pressed && !was) {
        const act = BUTTON_ACTIONS[idx2];
        if (act) gamepadAction(act);
      }
    });
    const ax = pad.axes || [];
    const x = ax[0] || 0, y = ax[1] || 0;
    const dz = 0.5;
    let dir = null;
    if (Math.abs(x) > dz || Math.abs(y) > dz) {
      if (Math.abs(x) > Math.abs(y)) dir = x > 0 ? "right" : "left";
      else dir = y > 0 ? "down" : "up";
    }
    if (!dir) {
      if (buttons[14]) dir = "left";
      else if (buttons[15]) dir = "right";
      else if (buttons[12]) dir = "up";
      else if (buttons[13]) dir = "down";
    }
    if (dir !== lastDir) {
      lastDir = dir;
      if (dir) {
        gamepadAction(dir);
        repeatAt = now + 280;
      }
    } else if (dir && now >= repeatAt) {
      gamepadAction(dir);
      repeatAt = now + 90;
    }
    lastButtons = buttons;
  }
  function shortName(id) {
    const m = id.match(/\(([^)]+)\)/);
    return (m ? m[1] : id).slice(0, 28);
  }
  function setIndicator(name) {
    if (!name) {
      indicator?.classList.remove("on");
      return;
    }
    if (!indicator) {
      indicator = document.createElement("div");
      indicator.className = "gp-indicator";
      document.getElementById("ui-root")?.appendChild(indicator);
    }
    indicator.textContent = "\u{1F3AE} " + shortName(name);
    indicator.classList.add("on");
  }
  function initGamepad(app) {
    if (started) return;
    started = true;
    appRef = app;
    window.__gamepadAction = (a) => gamepadAction(a);
    window.__gamepadConnected = (name) => {
      padName = name || "native";
      setIndicator(padName);
      app.store.toast("\u904A\u6232\u624B\u67C4\u5DF2\u9023\u63A5", "good", 3e3);
      setTimeout(autoFocus, 350);
    };
    window.__gamepadDisconnected = () => {
      padName = "";
      setIndicator("");
    };
    window.addEventListener("gamepadconnected", (ev) => {
      const id = ev.gamepad?.id || "gamepad";
      padName = id;
      setIndicator(id);
      app.store.toast("\u904A\u6232\u624B\u67C4\u5DF2\u9023\u63A5\uFF1A" + shortName(id), "good", 3200);
    });
    window.addEventListener("gamepaddisconnected", () => {
      padName = "";
      setIndicator("");
    });
    let focusTimer = null;
    const obs = new MutationObserver(() => {
      if (!padName) return;
      if (focusTimer) window.clearTimeout(focusTimer);
      focusTimer = window.setTimeout(() => {
        focusTimer = null;
        autoFocus();
      }, 120);
    });
    const target = document.getElementById("ui-root");
    if (target) obs.observe(target, { childList: true, subtree: true });
    const tick = (now) => {
      try {
        poll(now);
      } catch {
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    setInterval(() => {
      if (focusedEl && !document.contains(focusedEl)) setFocus(null);
      if (padName && !indicator?.classList.contains("on")) setIndicator(padName);
    }, 1500);
  }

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
    data.officers.forEach((o, idx2) => {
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

  // app/src/ui/state.ts
  function officerData(app, id) {
    return app.data.officers.find((o) => o.id === id);
  }
  function cityData(app, id) {
    return app.data.cities.find((c) => c.id === id);
  }
  function getState(app) {
    return app.store.state;
  }
  function playerCities(app) {
    const s = app.store.state;
    if (!s) return [];
    return Object.values(s.cities).filter((c) => c.faction === s.playerFaction);
  }
  function factionCities(state, faction) {
    return Object.values(state.cities).filter((c) => c.faction === faction);
  }
  function factionOfficers(state, faction) {
    return Object.values(state.officers).filter((o) => o.faction === faction && o.status === "active");
  }
  function cityOfficers(state, cityId) {
    const city = state.cities[cityId];
    if (!city) return [];
    const ids = city.officers?.length ? city.officers : Object.values(state.officers).filter((o) => o.city === cityId && o.faction).map((o) => o.id);
    const seen = /* @__PURE__ */ new Set();
    const list = [];
    for (const id of ids) {
      if (seen.has(id)) continue;
      seen.add(id);
      const o = state.officers[id];
      if (o && o.status !== "dead") list.push(o);
    }
    return list.sort((a, b) => b.level - a.level || b.stats.intellect + b.stats.might - a.stats.intellect - a.stats.might);
  }
  function cityOfficersAway(state, cityId) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const army of state.armies || []) {
      if (army.state === "destroyed") continue;
      if (army.fromCity !== cityId) continue;
      for (const id of army.officerIds) {
        if (seen.has(id)) continue;
        const o = state.officers[id];
        if (o && o.status !== "dead" && o.status !== "captured") {
          seen.add(id);
          out.push(o);
        }
      }
    }
    return out;
  }
  function availableOfficers(state, cityId) {
    return cityOfficers(state, cityId).filter((o) => !state.spentOfficers.includes(o.id) && o.status === "active" && o.faction === state.playerFaction);
  }
  function rulerOf2(state, faction) {
    const f = state.factions[faction];
    if (!f) return null;
    if (f.rulerId != null) return state.officers[f.rulerId] || null;
    const cand = Object.values(state.officers).filter((o) => o.faction === faction);
    cand.sort((a, b) => b.stats.virtue - a.stats.virtue);
    return cand[0] || null;
  }
  function controlledCities(state) {
    return Object.values(state.cities).filter((c) => c.faction && state.factions[c.faction]?.isAlive !== false).length;
  }
  function relations(state, a, b) {
    const fa = state.factions[a];
    if (!fa) return "\u4E2D\u7ACB";
    if (fa.alliances?.includes(b)) return "\u540C\u76DF";
    if (fa.atWar?.includes(b)) return "\u6575\u5C0D";
    return "\u4E2D\u7ACB";
  }
  function derivedCommand(o) {
    return clamp(40 + Math.round(o.stats.might * 0.7 + o.stats.virtue * 0.2 + o.level * 1.5), 30, 150);
  }
  function derivedMobility(o) {
    return clamp(Math.round(5 + (o.stats.stamina + o.stats.intellect) / 45 + o.level * 0.2), 3, 15);
  }
  function officerBattleAttack(o) {
    return Math.round(o.stats.might * 0.7 + derivedCommand(o) * 0.5);
  }
  var WEAPONS3 = [
    { name: "\u624B\u5200", kind: "\u528D", price: 1e3, power: 4, weight: 1 },
    { name: "\u77ED\u528D", kind: "\u528D", price: 1800, power: 8, weight: 2 },
    { name: "\u4E03\u661F\u528D", kind: "\u528D", price: 3200, power: 14, weight: 2 },
    { name: "\u62D0\u7A81\u69CD", kind: "\u69CD", price: 2e3, power: 10, weight: 3 },
    { name: "\u86C7\u77DB", kind: "\u69CD", price: 3600, power: 18, weight: 4 },
    { name: "\u65B9\u5929\u756B\u621F", kind: "\u69CD", price: 6e3, power: 26, weight: 5 },
    { name: "\u7709\u5C16\u5200", kind: "\u5927\u5200", price: 3e3, power: 15, weight: 4 },
    { name: "\u5043\u6708\u5200", kind: "\u5927\u5200", price: 4800, power: 21, weight: 5 },
    { name: "\u96CC\u96C4\u96D9\u80A1\u528D", kind: "\u5927\u5200", price: 8e3, power: 30, weight: 5 }
  ];
  function correctedOwners(data, scenarioId) {
    const sc = data.scenarios.find((s) => s.id === scenarioId);
    if (!sc) return {};
    const owners = {};
    for (const [k, v] of Object.entries(sc.owners || {})) owners[Number(k)] = v;
    for (const lord of sc.lords) {
      const has = Object.values(owners).includes(lord);
      if (has) continue;
      const lordPlacement = (sc.officers || []).find((p) => {
        const od = data.officers.find((o) => o.id === p.officerId);
        return p.kind === "lord" && od?.name === lord;
      });
      if (lordPlacement?.city) owners[lordPlacement.city] = lord;
    }
    return owners;
  }
  function lordChoices(data, scenarioId) {
    const sc = data.scenarios.find((s) => s.id === scenarioId);
    if (!sc) return [];
    const owners = correctedOwners(data, scenarioId);
    return sc.lords.map((name) => {
      const cityIds = Object.keys(owners).filter((k) => owners[Number(k)] === name).map(Number);
      const factionData = [...data.factions].reverse().find((f) => f.name === name);
      const lordPlacement = (sc.officers || []).find((p) => {
        const od = data.officers.find((o) => o.id === p.officerId);
        return p.kind === "lord" && od?.name === name;
      });
      const fallbackOfficer = data.officers.find((o) => o.name === name);
      const rulerId = lordPlacement?.officerId ?? fallbackOfficer?.id ?? null;
      const officerCount = (sc.officers || []).filter((p) => p.faction === name).length;
      let note = "";
      if (name === "\u5289\u5099" && scenarioId === 1) note = "\u6843\u5712\u7D50\u7FA9";
      if (name === "\u66F9\u64CD" && scenarioId === 1) note = "\u4E82\u4E16\u4E4B\u689F\u96C4";
      if (name === "\u5B6B\u5805") note = "\u6C5F\u6771\u4E4B\u864E";
      if (name === "\u8463\u5353") note = "\u66B4\u8650\u592A\u5E2B";
      if (name === "\u8881\u7D39") note = "\u56DB\u4E16\u4E09\u516C";
      if (name === "\u5289\u8868") note = "\u834A\u5DDE\u4E4B\u4E3B";
      if (name === "\u99AC\u9A30") note = "\u897F\u6DBC\u8C6A\u5091";
      return {
        name,
        color: factionData?.color || "#8a8170",
        accent: factionData?.accent || "#c9bd9a",
        cityCount: cityIds.length,
        cityIds,
        officerCount,
        rulerId,
        note
      };
    });
  }
  function buildFallbackState(app, opts) {
    var _a;
    const data = app.data;
    const sc = data.scenarios.find((s) => s.id === opts.scenarioId) || data.scenarios[0];
    const state = mockState(data, sc.id, opts.faction);
    state.difficulty = opts.difficulty;
    state.scenarioId = sc.id;
    state.year = sc.year;
    state.startYear = sc.year;
    state.month = 1;
    state.phase = "domestic";
    state.turn = 1;
    state.domesticDone = false;
    state.marchDone = false;
    state.spentOfficers = [];
    state.armies = [];
    state.log = [];
    state.flags = { animation: opts.animation, speed: opts.speed, fallback: true };
    state.rngSeed = opts.seed || 12345;
    const owners = correctedOwners(data, sc.id);
    for (const cd of data.cities) {
      const cs = state.cities[cd.id];
      if (!cs) continue;
      cs.faction = owners[cd.id] || null;
      const st = sc.cityStats[String(cd.id)];
      if (st) {
        cs.gold = st.gold;
        cs.rice = st.rice;
        cs.population = st.population;
        cs.production = st.production;
        cs.publicOrder = st.publicOrder;
        cs.taxRate = st.taxRate;
        cs.defense = st.defense;
        cs.troops = st.troops;
        cs.weapons = st.weapons;
        cs.morale = st.morale;
      }
      cs.officers = [];
      cs.governor = null;
    }
    for (const f of data.factions) {
      const fs = state.factions[f.name];
      if (!fs) continue;
      fs.color = f.color;
      fs.accent = f.accent || f.color;
      fs.isPlayer = f.name === opts.faction;
      fs.isAlive = Object.values(owners).includes(f.name);
      fs.rulerId = null;
      fs.alliances = [];
      fs.atWar = [];
      fs.reputation = 55 + (f.name === opts.faction ? 10 : 0);
    }
    for (const os of Object.values(state.officers)) {
      os.faction = null;
      os.city = null;
      os.status = "active";
      os.troops = 0;
    }
    const placements = sc.officers || [];
    for (const p of placements) {
      const os = state.officers[p.officerId];
      if (!os) continue;
      if (p.kind === "absent" || p.kind === "unknown") continue;
      if (p.faction) os.faction = p.faction;
      if (p.city) os.city = p.city;
      if (p.kind === "wild") {
        os.faction = null;
        os.city = p.city || null;
      }
    }
    for (const lord of sc.lords) {
      const owned2 = Object.values(owners).includes(lord);
      if (owned2) continue;
      const lordPlacement = placements.find((p) => {
        const od = data.officers.find((o) => o.id === p.officerId);
        return p.kind === "lord" && od?.name === lord;
      });
      if (lordPlacement?.city) {
        owners[lordPlacement.city] = lord;
        const c = state.cities[lordPlacement.city];
        if (c) {
          c.faction = lord;
        }
        const fs = state.factions[lord];
        if (fs) fs.isAlive = true;
        if (lordPlacement.officerId) {
          const os = state.officers[lordPlacement.officerId];
          if (os) {
            os.faction = lord;
            os.city = lordPlacement.city;
          }
        }
      }
    }
    for (const f of data.factions) {
      const fs = state.factions[f.name];
      if (!fs) continue;
      const officers = Object.values(state.officers).filter((o) => o.faction === f.name);
      fs.isAlive = Object.values(owners).includes(f.name) || officers.length > 0;
      if (fs.rulerId == null) {
        const named = data.officers.find((o) => o.name === f.name);
        const candidate = (named && state.officers[named.id]?.faction === f.name ? named.id : null) ?? officers.sort((a, b) => b.stats.virtue - a.stats.virtue)[0]?.id ?? null;
        fs.rulerId = candidate;
      }
    }
    const officerIdsByCity = {};
    for (const os of Object.values(state.officers)) {
      if (!os.faction || !os.city) continue;
      const od = data.officers.find((o) => o.id === os.id);
      const manual = od?.manual || {};
      const city = state.cities[os.city];
      if (!city) {
        os.city = null;
        continue;
      }
      if (city.faction !== os.faction) {
        const fc = Object.values(state.cities).filter((c) => c.faction === os.faction);
        if (fc.length) {
          os.city = fc[0].id;
        } else {
          os.faction = null;
          os.city = null;
          continue;
        }
      }
      const baseLoyalty = od?.stats?.loyalty;
      os.loyalty = os.faction === state.factions[state.playerFaction]?.name && os.id === state.factions[os.faction]?.rulerId ? 100 : typeof baseLoyalty === "number" ? baseLoyalty : od?.loyalty ?? 72;
      os.stamina = os.stats.stamina;
      os.maxStamina = os.stats.stamina;
      os.level = manual.level ? Number(manual.level) : clamp(1 + Math.round((os.stats.intellect + os.stats.might + os.stats.virtue) / 150), 1, 12);
      os.civilRank = manual.bunkan ? Number(manual.bunkan) : Math.round(os.stats.intellect * 1.1);
      os.militaryRank = manual.bukan ? Number(manual.bukan) : Math.round(os.stats.might * 1.1);
      os.weapon = WEAPONS3[clamp(Math.floor((os.stats.might + os.level * 8) / 60), 0, WEAPONS3.length - 1)].name;
      os.morale = city.morale;
      os.skills = [];
      if (os.stats.intellect >= 80) os.skills.push("\u706B\u8A08");
      if (os.stats.intellect >= 90) os.skills.push("\u9023\u74B0");
      if (os.stats.virtue >= 80) os.skills.push("\u8AAC\u5F97");
      (officerIdsByCity[_a = os.city] || (officerIdsByCity[_a] = [])).push(os.id);
    }
    for (const [cityIdStr, ids] of Object.entries(officerIdsByCity)) {
      const cityId = Number(cityIdStr);
      const city = state.cities[cityId];
      if (!city) continue;
      city.officers = ids;
      const per = Math.max(100, Math.floor(city.troops / Math.max(1, ids.length)));
      ids.forEach((id) => {
        const os = state.officers[id];
        if (!os) return;
        os.troops = clamp(Math.round(per * (0.75 + os.stats.might / 400)), 100, derivedCommand(os) * 100);
        os.morale = city.morale;
      });
      const ruler = state.factions[city.faction || ""]?.rulerId;
      const inCity = ruler != null && ids.includes(ruler);
      city.governor = inCity ? ruler : ids.sort((a, b) => state.officers[b].stats.virtue - state.officers[a].stats.virtue)[0];
      if (!city.officers.length) city.troops = Math.round(city.troops);
    }
    const owned = Object.values(state.cities).filter((c) => c.faction === opts.faction).sort((a, b) => a.id - b.id);
    state.selectedCity = owned[0]?.id ?? null;
    state.playerFaction = opts.faction;
    state.unification = Math.round(owned.length / (Object.keys(state.cities).length || 40) * 100);
    state.log = [
      { id: 1, year: state.year, month: state.month, text: `${state.year}\u5E74 ${state.month}\u6708\u3000${opts.faction}\u8ECD\uFF0C\u7FA4\u96C4\u9010\u9E7F\u4E4B\u52E2\u5DF2\u8D77\u3002`, tone: "info" },
      { id: 2, year: state.year, month: state.month, text: `\u672C\u6708\u70BA\u8996\u5BDF\u60C5\u6CC1\u9762\uFF0C\u8ACB\u4E0B\u9054\u5167\u653F\u3001\u5916\u4EA4\u6216\u8ECD\u4E8B\u547D\u4EE4\u3002`, tone: "info" },
      { id: 3, year: state.year, month: state.month, text: `\u4F54\u9818\u5929\u4E0B\u56DB\u5341\u57CE\u8005\uFF0C\u53EF\u6210\u9738\u696D\u3002`, tone: "good" }
    ];
    return state;
  }
  function addLog2(state, text, tone2 = "info") {
    state.log.unshift({ id: (state.log[0]?.id || 0) + 1, year: state.year, month: state.month, text, tone: tone2 });
    if (state.log.length > 200) state.log.length = 200;
  }
  function logToneLabel(tone2) {
    return { info: "\u8ECD\u5831", good: "\u5409\u5831", bad: "\u51F6\u5831", battle: "\u6230\u5831", diplomacy: "\u5916\u4EA4" }[tone2 || "info"] || "\u8ECD\u5831";
  }
  function cityBackgroundKey(region) {
    if (["\u5E7D\u5DDE", "\u5180\u5DDE", "\u5E76\u5DDE", "\u9752\u5DDE", "\u6DBC\u5DDE", "\u53F8\u96B8", "\u5157\u5DDE"].some((r) => region.includes(r))) return "city_north";
    if (["\u834A\u5DDE", "\u8C6B\u5DDE"].some((r) => region.includes(r))) return "city_center";
    if (["\u63DA\u5DDE", "\u4EA4\u5DDE", "\u5F90\u5DDE"].some((r) => region.includes(r))) return "city_south";
    return "city_west";
  }

  // app/src/ui/custom.ts
  var PORTRAIT_MAP = officer_portraits_default;
  var PORTRAIT_GALLERY = Object.entries(PORTRAIT_MAP).filter(([, p]) => !!p).map(([name, path]) => ({ name, path }));
  var PORTRAIT_NAME_BY_PATH = Object.fromEntries(Object.entries(PORTRAIT_MAP).map(([n, p]) => [p, n]));
  var CUSTOM_KEY = "rotk3hd2d.customOfficers.v1";
  var AI_CONFIG_KEY = "rotk3hd2d.aiConfig.v1";
  var FACE_LABELS = ["\u525B\u6BC5", "\u5112\u96C5", "\u9670\u9DD9", "\u8C6A\u9081", "\u6E05\u79C0"];
  var BEARD_LABELS = ["\u7121", "\u77ED\u9B1A", "\u9577\u9B1A", "\u866F\u9AEF", "\u5C71\u7F8A\u9B1A"];
  var HAT_LABELS = ["\u9032\u8CE2\u51A0", "\u982D\u76D4", "\u7DB8\u5DFE", "\u5195\u51A0", "\u9053\u51A0", "\u5DFE\u5E58"];
  var ARMOR_LABELS = ["\u5E03\u888D", "\u76AE\u7532", "\u91CD\u93A7", "\u83EF\u670D"];
  var SCAR_LABELS = ["\u7121", "\u5200\u75A4", "\u773C\u7F69"];
  var AGE_LABELS = ["\u5C11\u5E74", "\u58EF\u5E74", "\u8001\u6210"];
  var HUE_PALETTE = ["#7a2f27", "#2f5d45", "#2b3f63", "#6b5524", "#4a2f5c", "#1f4f5c", "#5c3a22", "#1f5c52", "#5c2323", "#323a44", "#5c4a10", "#3f2a5c"];
  var STAT_RANGES = [
    { key: "stamina", label: "\u9AD4\u529B", min: 40, max: 135 },
    { key: "might", label: "\u6B66\u529B", min: 20, max: 140 },
    { key: "intellect", label: "\u77E5\u529B", min: 20, max: 140 },
    { key: "virtue", label: "\u5FB3", min: 20, max: 100 }
  ];
  function defaultAppearance() {
    return { age: 1, face: 0, beard: 1, hat: 0, armor: 1, robeHue: 2, scar: 0, female: false };
  }
  function defaultStats() {
    return { stamina: 80, might: 70, intellect: 70, virtue: 60 };
  }
  function createEmptyRecord() {
    return {
      key: "custom_" + Date.now().toString(36) + "_" + Math.floor(Math.random() * 999),
      name: "",
      stats: defaultStats(),
      appearance: defaultAppearance(),
      desc: "",
      createdAt: Date.now(),
      asRuler: false,
      joinGame: true
    };
  }
  function loadCustomRecords() {
    try {
      const raw = localStorage.getItem(CUSTOM_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.filter((x) => x && typeof x.name === "string").map((x) => normalizeRecord(x));
    } catch {
      return [];
    }
  }
  function normalizeRecord(x) {
    const ap = { ...defaultAppearance(), ...x.appearance || {} };
    const st = { ...defaultStats(), ...x.stats || {} };
    for (const r of STAT_RANGES) st[r.key] = clamp(Number(st[r.key]) || r.min, r.min, r.max);
    return {
      key: String(x.key || "custom_" + x.name),
      name: String(x.name || "").slice(0, 4),
      stats: st,
      appearance: {
        age: clamp(Number(ap.age) || 0, 0, 2),
        face: clamp(Number(ap.face) || 0, 0, 4),
        beard: clamp(Number(ap.beard) || 0, 0, 4),
        hat: clamp(Number(ap.hat) || 0, 0, 5),
        armor: clamp(Number(ap.armor) || 0, 0, 3),
        robeHue: clamp(Number(ap.robeHue) || 0, 0, 11),
        scar: clamp(Number(ap.scar) || 0, 0, 2),
        female: !!ap.female
      },
      desc: typeof x.desc === "string" ? x.desc : "",
      portraitPath: typeof x.portraitPath === "string" && PORTRAIT_NAME_BY_PATH[x.portraitPath] ? x.portraitPath : void 0,
      createdAt: Number(x.createdAt) || Date.now(),
      asRuler: !!x.asRuler,
      joinGame: x.joinGame !== false
    };
  }
  function saveCustomRecords(list) {
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn("save custom failed", e);
    }
  }
  function upsertCustomRecord(rec) {
    const list = loadCustomRecords();
    const i = list.findIndex((x) => x.key === rec.key);
    if (i >= 0) list[i] = rec;
    else list.unshift(rec);
    saveCustomRecords(list);
    return list;
  }
  function deleteCustomRecord(key) {
    const list = loadCustomRecords().filter((x) => x.key !== key);
    saveCustomRecords(list);
    return list;
  }
  var DEFAULT_AI = { aggression: 0.75, economy: 1, combat: 1, schemeResist: 1, startGold: 1 };
  function loadAiConfig() {
    try {
      const raw = localStorage.getItem(AI_CONFIG_KEY);
      if (!raw) return { ...DEFAULT_AI };
      const x = JSON.parse(raw);
      return clampAiConfig({ ...DEFAULT_AI, ...x });
    } catch {
      return { ...DEFAULT_AI };
    }
  }
  function saveAiConfig(cfg) {
    try {
      localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(cfg));
    } catch {
    }
  }
  function clampAiConfig(c) {
    return {
      aggression: clamp(Number(c.aggression ?? DEFAULT_AI.aggression), 0, 1),
      economy: clamp(Number(c.economy ?? 1), 0.6, 1.8),
      combat: clamp(Number(c.combat ?? 1), 0.8, 1.3),
      schemeResist: clamp(Number(c.schemeResist ?? 1), 0.5, 2),
      startGold: clamp(Number(c.startGold ?? 1), 0.5, 2)
    };
  }
  function aiSummary(cfg) {
    return `\u4FB5\u7565${Math.round(cfg.aggression * 100)}\uFF0F\u7D93\u6FDF${Math.round(cfg.economy * 100)}%\uFF0F\u6230\u529B${Math.round(cfg.combat * 100)}%\uFF0F\u8A08\u6297${Math.round(cfg.schemeResist * 100)}%\uFF0F\u8CC7\u6E90${Math.round(cfg.startGold * 100)}%`;
  }
  function customPortraitDataURL(def) {
    return portraitDataURL(def.name || "\u81EA\u8A02\u6B66\u5C07", def.stats || defaultStats(), def.appearance || defaultAppearance());
  }
  function customPortraitImage(def) {
    return def.portraitPath || customPortraitDataURL(def);
  }
  function portraitNameOf(path) {
    return path ? PORTRAIT_NAME_BY_PATH[path] || "\u5DF2\u9078\u64C7\u7ACB\u7E6A" : "\u7A0B\u5E8F\u5316\u526A\u5F71";
  }
  function segButtons(kind, labels, value, cls = "") {
    return `<div class="ce-seg ${cls}" data-seg="${kind}">${labels.map((l, i) => `<button type="button" class="ce-seg-btn ${i === value ? "active" : ""}" data-seg-kind="${kind}" data-seg-val="${i}">${esc(l)}</button>`).join("")}</div>`;
  }
  function openCustomOfficerEditor(app, record, onSaved) {
    const draft = record ? JSON.parse(JSON.stringify(record)) : createEmptyRecord();
    const isNew = !record;
    let previewUrl = customPortraitImage(draft);
    const modal = app.modal.open({
      title: isNew ? "\u65B0 \u5EFA \u81EA \u8A02 \u6B66 \u5C07" : "\u7DE8 \u8F2F \u81EA \u8A02 \u6B66 \u5C07",
      subtitle: "\u5916\u89C0\u5373\u6642\u9810\u89BD \xB7 \u5132\u5B58\u5F8C\u53EF\u4F5C\u70BA\u541B\u4E3B\u6216\u90E8\u4E0B\u52A0\u5165\u672C\u5C40",
      width: 900,
      className: "custom-editor-modal",
      body: "",
      actions: [
        { label: "\u53D6\u6D88", cls: "ghost" },
        { label: "\u5132\u5B58\u6B66\u5C07", primary: true, onClick: () => {
          if (saveDraft()) modal.close();
        } }
      ]
    });
    function updatePreview() {
      previewUrl = customPortraitImage(draft);
      const img = modal.body.querySelector("#ce-preview-img");
      if (img) img.src = previewUrl;
      const nameEl = modal.body.querySelector(".ce-preview-name");
      if (nameEl) nameEl.textContent = draft.name || "\u59D3 \u540D";
      const statsEl = modal.body.querySelector(".ce-preview-stats");
      if (statsEl) statsEl.innerHTML = STAT_RANGES.map((r) => `<span>${r.label}<b>${draft.stats[r.key]}</b></span>`).join("");
    }
    function validateName() {
      const n = draft.name.trim();
      if (n.length < 2) return "\u59D3\u540D\u81F3\u5C11 2 \u5B57";
      if (n.length > 4) return "\u59D3\u540D\u6700\u591A 4 \u5B57";
      return null;
    }
    function saveDraft() {
      const err = validateName();
      if (err) {
        app.store.toast(err, "bad");
        return false;
      }
      draft.name = draft.name.trim();
      draft.stats = { ...draft.stats };
      for (const r of STAT_RANGES) draft.stats[r.key] = clamp(Math.round(draft.stats[r.key]), r.min, r.max);
      upsertCustomRecord(draft);
      app.store.toast(`\u5DF2\u5132\u5B58\u300C${draft.name}\u300D`, "good");
      onSaved?.(draft);
      return true;
    }
    function openPortraitGallery(onPick) {
      let query = "";
      let page = 0;
      const PAGE = 24;
      const gallery = app.modal.open({
        title: "\u9078 \u64C7 \u6B66 \u5C07 \u7ACB \u7E6A",
        subtitle: `\u5171 ${PORTRAIT_GALLERY.length} \u5F35 \xB7 \u53EF\u9078\u7528\u904A\u6232\u5167\u4EFB\u4F55\u6B66\u5C07\u7ACB\u7E6A\u4F5C\u70BA\u81EA\u8A02\u982D\u50CF`,
        width: 1e3,
        className: "portrait-gallery-modal",
        body: "",
        actions: [{ label: "\u8FD4\u56DE\u7DE8\u8F2F", cls: "ghost", onClick: () => gallery.close() }]
      });
      const paintGallery = () => {
        const list = PORTRAIT_GALLERY.filter((e) => !query || e.name.includes(query));
        const pages = Math.max(1, Math.ceil(list.length / PAGE));
        page = Math.min(Math.max(0, page), pages - 1);
        const slice = list.slice(page * PAGE, (page + 1) * PAGE);
        gallery.setBody(`
        <div class="pg-bar">
          <input class="pg-search" id="pg-search" placeholder="\u641C\u5C0B\u6B66\u5C07\u59D3\u540D\u2026" value="${esc(query)}"/>
          <span class="pg-count">\u5171 ${list.length} \u5F35 \xB7 \u7B2C ${page + 1} / ${pages} \u9801</span>
        </div>
        <div class="pg-grid">
          ${slice.map((e) => `<button type="button" class="pg-card ${draft.portraitPath === e.path ? "active" : ""}" data-pg-path="${esc(e.path)}" title="${esc(e.name)}">
            <img src="${esc(e.path)}" alt="${esc(e.name)}" loading="lazy" draggable="false"/>
            <span>${esc(e.name)}</span>
          </button>`).join("")}
        </div>
        <div class="pg-pager">
          <button type="button" class="btn small ghost" data-pg-page="prev" ${page <= 0 ? "disabled" : ""}>\u25C0 \u4E0A\u4E00\u9801</button>
          <button type="button" class="btn small ghost" data-pg-page="next" ${page >= pages - 1 ? "disabled" : ""}>\u4E0B\u4E00\u9801 \u25B6</button>
        </div>
      `);
        const input = gallery.body.querySelector("#pg-search");
        if (input) {
          input.addEventListener("input", () => {
            query = input.value.trim();
            page = 0;
            paintGallery();
            const again = gallery.body.querySelector("#pg-search");
            if (again) {
              again.focus();
              again.setSelectionRange(again.value.length, again.value.length);
            }
          });
        }
        gallery.body.querySelectorAll("[data-pg-page]").forEach((b) => b.addEventListener("click", () => {
          page += b.dataset.pgPage === "next" ? 1 : -1;
          paintGallery();
        }));
        gallery.body.querySelectorAll("[data-pg-path]").forEach((b) => b.addEventListener("click", () => {
          const path = b.dataset.pgPath || "";
          gallery.close();
          onPick(path);
        }));
      };
      paintGallery();
    }
    function paint() {
      previewUrl = customPortraitImage(draft);
      const err = validateName();
      modal.setBody(`
      <div class="ce-layout">
        <aside class="ce-left">
          <div class="ce-preview">
            <img id="ce-preview-img" src="${previewUrl}" alt="\u9810\u89BD" draggable="false"/>
            <div class="ce-preview-shade"></div>
            <b class="ce-preview-name serif">${esc(draft.name || "\u59D3 \u540D")}</b>
            <span class="ce-preview-badge">\u81EA\u8A02\u6B66\u5C07</span>
            <button type="button" class="ce-preview-pick" id="ce-pick-portrait-top">\u66F4\u63DB\u7ACB\u7E6A</button>
          </div>
          <div class="ce-preview-stats">${STAT_RANGES.map((r) => `<span>${r.label}<b>${draft.stats[r.key]}</b></span>`).join("")}</div>
          <label class="ce-check"><input type="checkbox" id="ce-as-ruler" ${draft.asRuler ? "checked" : ""}/><span>\u53EF\u4F5C\u70BA\u541B\u4E3B</span></label>
          <label class="ce-check"><input type="checkbox" id="ce-join" ${draft.joinGame !== false ? "checked" : ""}/><span>\u52A0\u5165\u672C\u5C40\uFF08\u90E8\u4E0B\uFF09</span></label>
        </aside>
        <div class="ce-right">
          <section class="ce-sec">
            <div class="ce-sec-head"><h3 class="serif">\u57FA\u672C</h3><span>\u59D3\u540D 2\u20134 \u5B57</span></div>
            <div class="ce-row"><label>\u59D3\u540D</label><input class="ce-input" id="ce-name" maxlength="4" value="${esc(draft.name)}" placeholder="\u4F8B\uFF1A\u6E2C\u8A66\u5C07\u8ECD"/></div>
            <div class="ce-row"><label>\u6027\u5225</label><div class="ce-seg ce-gender"><button type="button" class="ce-seg-btn ${!draft.appearance.female ? "active" : ""}" data-gender="m">\u7537</button><button type="button" class="ce-seg-btn ${draft.appearance.female ? "active" : ""}" data-gender="f">\u5973</button></div></div>
            <div class="ce-row"><label>\u5E74\u9F61\u6BB5</label>${segButtons("age", AGE_LABELS, draft.appearance.age)}</div>
            <div class="ce-row ce-row-top"><label>\u63CF\u8FF0</label><textarea class="ce-textarea" id="ce-desc" maxlength="120" placeholder="\u9078\u586B\uFF1A\u4E00\u53E5\u751F\u5E73\u6216\u8A55\u8A9E">${esc(draft.desc || "")}</textarea></div>
          </section>
          <section class="ce-sec">
            <div class="ce-sec-head"><h3 class="serif">\u80FD\u529B</h3><span>\u6ED1\u687F\u8ABF\u6574</span></div>
            <div class="ce-stats">
              ${STAT_RANGES.map((r) => `<div class="ce-stat-row"><span>${r.label}</span><input type="range" min="${r.min}" max="${r.max}" value="${draft.stats[r.key]}" data-stat="${r.key}"/><b class="serif" data-stat-v="${r.key}">${draft.stats[r.key]}</b></div>`).join("")}
            </div>
          </section>
          <section class="ce-sec">
            <div class="ce-sec-head"><h3 class="serif">\u5BB9\u8C8C</h3><span>\u5373\u6642\u53CD\u6620\u65BC\u982D\u50CF</span></div>
            <div class="ce-row"><label>\u81C9\u578B</label>${segButtons("face", FACE_LABELS, draft.appearance.face)}</div>
            <div class="ce-row"><label>\u9B0D\u578B</label>${segButtons("beard", BEARD_LABELS, draft.appearance.beard)}</div>
            <div class="ce-row"><label>\u51A0\u5E3D</label>${segButtons("hat", HAT_LABELS, draft.appearance.hat)}</div>
            <div class="ce-row"><label>\u7532\u5191</label>${segButtons("armor", ARMOR_LABELS, draft.appearance.armor)}</div>
            <div class="ce-row"><label>\u888D\u8272</label><div class="ce-hues">${HUE_PALETTE.map((c, i) => `<button type="button" class="ce-hue ${draft.appearance.robeHue === i ? "active" : ""}" data-hue="${i}" style="--c:${c}" title="\u888D\u8272 ${i + 1}"></button>`).join("")}</div></div>
            <div class="ce-row"><label>\u50B7\u75D5</label>${segButtons("scar", SCAR_LABELS, draft.appearance.scar)}</div>
          </section>
          <section class="ce-sec">
            <div class="ce-sec-head"><h3 class="serif">\u982D\u50CF</h3><span>\u53EF\u9078\u7528\u904A\u6232\u5167\u4EFB\u4F55\u6B66\u5C07\u7ACB\u7E6A</span></div>
            <div class="ce-row"><label>\u7ACB\u7E6A</label>
              <div class="ce-portrait-row">
                <img class="ce-portrait-thumb" src="${previewUrl}" alt="\u982D\u50CF\u9810\u89BD" draggable="false"/>
                <div class="ce-portrait-actions">
                  <button type="button" class="btn small" id="ce-pick-portrait">\u9078\u64C7\u7ACB\u7E6A</button>
                  <button type="button" class="btn small ghost" id="ce-clear-portrait">\u4F7F\u7528\u7A0B\u5E8F\u5316\u526A\u5F71</button>
                  <span class="ce-portrait-name">${esc(portraitNameOf(draft.portraitPath))}</span>
                </div>
              </div>
            </div>
          </section>
          <div class="ce-error ${err ? "" : "hidden"}">${esc(err || "")}</div>
        </div>
      </div>
    `);
      const nameInput = modal.body.querySelector("#ce-name");
      nameInput.addEventListener("input", () => {
        draft.name = nameInput.value;
        updatePreview();
        const e = validateName();
        const errEl = modal.body.querySelector(".ce-error");
        if (errEl) {
          errEl.textContent = e || "";
          errEl.classList.toggle("hidden", !e);
        }
        const save2 = modal.el.querySelector(".modal-btn.primary");
        if (save2) save2.disabled = !!e;
      });
      modal.body.querySelector("#ce-desc")?.addEventListener("input", (ev) => {
        draft.desc = ev.target.value;
      });
      modal.body.querySelector("#ce-as-ruler")?.addEventListener("change", (ev) => {
        draft.asRuler = ev.target.checked;
      });
      modal.body.querySelector("#ce-join")?.addEventListener("change", (ev) => {
        draft.joinGame = ev.target.checked;
      });
      modal.body.querySelectorAll("[data-stat]").forEach((inp) => inp.addEventListener("input", () => {
        const k = inp.dataset.stat;
        draft.stats[k] = Number(inp.value);
        const label = modal.body.querySelector(`[data-stat-v="${k}"]`);
        if (label) label.textContent = inp.value;
        updatePreview();
      }));
      modal.body.querySelectorAll(".ce-seg-btn[data-seg-kind]").forEach((b) => b.addEventListener("click", () => {
        const kind = b.dataset.segKind;
        const val = Number(b.dataset.segVal);
        draft.appearance[kind] = val;
        const group = b.closest(".ce-seg");
        group?.querySelectorAll(".ce-seg-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        updatePreview();
      }));
      modal.body.querySelectorAll("[data-gender]").forEach((b) => b.addEventListener("click", () => {
        draft.appearance.female = b.dataset.gender === "f";
        modal.body.querySelectorAll("[data-gender]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        updatePreview();
      }));
      modal.body.querySelectorAll("[data-hue]").forEach((b) => b.addEventListener("click", () => {
        draft.appearance.robeHue = Number(b.dataset.hue);
        modal.body.querySelectorAll("[data-hue]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        updatePreview();
      }));
      const pickPortrait = () => {
        openPortraitGallery((path) => {
          draft.portraitPath = path;
          paint();
          app.store.toast(`\u5DF2\u9078\u7528\u300C${portraitNameOf(path)}\u300D\u7ACB\u7E6A`, "good");
        });
      };
      modal.body.querySelector("#ce-pick-portrait")?.addEventListener("click", pickPortrait);
      modal.body.querySelector("#ce-pick-portrait-top")?.addEventListener("click", pickPortrait);
      modal.body.querySelector("#ce-clear-portrait")?.addEventListener("click", () => {
        draft.portraitPath = void 0;
        paint();
        app.store.toast("\u5DF2\u6539\u56DE\u7A0B\u5E8F\u5316\u526A\u5F71", "info");
      });
      const save = modal.el.querySelector(".modal-btn.primary");
      if (save) save.disabled = !!err;
      updatePreview();
    }
    paint();
  }
  function openCustomOfficerManager(app, opts = {}) {
    let list = loadCustomRecords();
    const modal = app.modal.open({
      title: "\u81EA \u8A02 \u6B66 \u5C07",
      subtitle: "\u81EA\u8A02\u541B\u4E3B\u8207\u90E8\u4E0B \xB7 \u5132\u5B58\u65BC\u700F\u89BD\u5668",
      width: 880,
      className: "custom-manager-modal",
      body: "",
      actions: [{ label: "\u95DC\u9589", cls: "ghost" }]
    });
    function paint() {
      list = loadCustomRecords();
      modal.setBody(`
      <div class="cm-toolbar">
        <button class="btn primary small" data-cm="new" type="button">\uFF0B \u65B0\u5EFA\u6B66\u5C07</button>
        <span class="cm-hint">\u53EF\u8A2D\u70BA\u541B\u4E3B\u6216\u52FE\u9078\u300C\u52A0\u5165\u672C\u5C40\u300D\u4F5C\u70BA\u90E8\u4E0B\uFF08\u4E0A\u9650 9 \u540D\uFF09</span>
      </div>
      <div class="cm-grid">
        ${list.length ? list.map((rec) => `
          <div class="cm-card">
            <div class="cm-portrait"><img src="${customPortraitDataURL(rec)}" alt="${esc(rec.name)}"/></div>
            <div class="cm-main">
              <b class="serif">${esc(rec.name)}</b>
              <span class="cm-stats">\u9AD4${rec.stats.stamina} \u6B66${rec.stats.might} \u77E5${rec.stats.intellect} \u5FB3${rec.stats.virtue}</span>
              <span class="cm-badges">${rec.asRuler ? "<i>\u53EF\u70BA\u541B\u4E3B</i>" : ""}${rec.joinGame !== false ? "<i>\u52A0\u5165\u672C\u5C40</i>" : ""}</span>
              ${rec.desc ? `<p>${esc(rec.desc)}</p>` : ""}
            </div>
            <div class="cm-actions">
              <button class="mini-btn" data-cm="edit" data-key="${esc(rec.key)}" type="button">\u7DE8\u8F2F</button>
              <button class="mini-btn danger" data-cm="del" data-key="${esc(rec.key)}" type="button">\u522A\u9664</button>
            </div>
          </div>`).join("") : '<div class="cm-empty serif">\u5C1A\u672A\u5EFA\u7ACB\u81EA\u8A02\u6B66\u5C07\u3002<br/>\u9EDE\u64CA\u5DE6\u4E0A\u300C\u65B0\u5EFA\u6B66\u5C07\u300D\u958B\u59CB\u3002</div>'}
      </div>
    `);
      modal.body.querySelectorAll("[data-cm]").forEach((b) => b.addEventListener("click", () => {
        const act = b.dataset.cm;
        if (act === "new") openCustomOfficerEditor(app, null, () => {
          paint();
          opts.onChange?.(loadCustomRecords());
        });
        else if (act === "edit") {
          const rec = list.find((x) => x.key === b.dataset.key);
          if (rec) openCustomOfficerEditor(app, rec, () => {
            paint();
            opts.onChange?.(loadCustomRecords());
          });
        } else if (act === "del") {
          const rec = list.find((x) => x.key === b.dataset.key);
          if (!rec) return;
          app.modal.open({
            title: "\u522A\u9664\u81EA\u8A02\u6B66\u5C07",
            width: 420,
            body: `<div class="confirm-body"><p class="confirm-text serif">\u78BA\u5B9A\u522A\u9664\u300C${esc(rec.name)}\u300D\uFF1F</p></div>`,
            actions: [{ label: "\u53D6\u6D88", cls: "ghost" }, { label: "\u522A\u9664", cls: "danger", primary: true, onClick: () => {
              deleteCustomRecord(rec.key);
              paint();
              opts.onChange?.(loadCustomRecords());
            } }]
          });
        }
      }));
    }
    paint();
  }
  function openAiConfigEditor(app, initial, onSave) {
    const draft = clampAiConfig({ ...initial });
    const modal = app.modal.open({
      title: "\u81EA \u8A02 \u96E3 \u5EA6",
      subtitle: "\u8ABF\u6574\u96FB\u8166\u52E2\u529B\u7684\u884C\u70BA\u53C3\u6578 \xB7 \u5132\u5B58\u5F8C\u5957\u7528\u65BC\u65B0\u904A\u6232",
      width: 640,
      className: "ai-modal",
      body: "",
      actions: [
        { label: "\u91CD\u8A2D\u70BA\u9810\u8A2D", cls: "ghost", close: false, onClick: () => {
          Object.assign(draft, DEFAULT_AI);
          paint();
        } },
        { label: "\u53D6\u6D88", cls: "ghost" },
        { label: "\u5132\u5B58\u96E3\u5EA6", primary: true, onClick: () => {
          const c = clampAiConfig(draft);
          saveAiConfig(c);
          onSave(c);
          modal.close();
          app.store.toast("\u5DF2\u5132\u5B58\u81EA\u8A02\u96E3\u5EA6", "good");
        } }
      ]
    });
    const ROWS = [
      { key: "aggression", label: "AI \u4FB5\u7565\u6027", min: 0, max: 100, unit: "", conv: (v) => v / 100, show: (v) => String(v) },
      { key: "economy", label: "AI \u7D93\u6FDF", min: 60, max: 180, unit: "%", conv: (v) => v / 100, show: (v) => String(v) },
      { key: "combat", label: "AI \u6230\u529B", min: 80, max: 130, unit: "%", conv: (v) => v / 100, show: (v) => String(v) },
      { key: "schemeResist", label: "\u8A08\u7565\u6297\u6027", min: 50, max: 200, unit: "%", conv: (v) => v / 100, show: (v) => String(v) },
      { key: "startGold", label: "AI \u521D\u59CB\u8CC7\u6E90", min: 50, max: 200, unit: "%", conv: (v) => v / 100, show: (v) => String(v) }
    ];
    function paint() {
      modal.setBody(`
      <div class="ai-form">
        ${ROWS.map((r) => {
        const raw = Math.round(draft[r.key] * 100);
        return `<div class="ai-row"><div class="ai-row-head"><span>${r.label}</span><b class="serif" data-ai-v="${r.key}">${r.show(raw)}${r.unit}</b></div>
            <input type="range" min="${r.min}" max="${r.max}" value="${raw}" data-ai="${r.key}" data-min="${r.min}" data-max="${r.max}"/>
            <div class="ai-scale"><span>${r.min}${r.unit}</span><span>${r.max}${r.unit}</span></div></div>`;
      }).join("")}
        <p class="ai-note">\u6578\u503C\u8D8A\u9AD8\uFF0C\u96FB\u8166\u52E2\u529B\u8D8A\u5177\u4FB5\u7565\u6027\u8207\u6548\u7387\u3002\u81EA\u8A02\u96E3\u5EA6\u6703\u8986\u84CB\u521D\u7D1A/\u4E2D\u7D1A/\u9AD8\u7D1A\u7684\u9810\u8A2D\u3002</p>
      </div>
    `);
      modal.body.querySelectorAll("[data-ai]").forEach((inp) => inp.addEventListener("input", () => {
        const key = inp.dataset.ai;
        const row = ROWS.find((r) => r.key === key);
        const value = row.conv(Number(inp.value));
        draft[key] = value;
        const label = modal.body.querySelector(`[data-ai-v="${key}"]`);
        if (label) label.textContent = row.show(Number(inp.value)) + row.unit;
      }));
    }
    paint();
  }

  // app/src/ui/system.ts
  var SLOT_LABEL = { auto: "\u81EA\u52D5\u5B58\u6A94", slot1: "\u9032\u5EA6\u4E00", slot2: "\u9032\u5EA6\u4E8C", slot3: "\u9032\u5EA6\u4E09" };
  var SLOTS = ["auto", "slot1", "slot2", "slot3"];
  function applySettings(app) {
    const s = app.settings;
    const root = document.documentElement;
    const anim = s.animSpeed === "slow" ? 1.45 : s.animSpeed === "fast" ? 0.65 : 1;
    root.style.setProperty("--anim-scale", String(anim));
    root.style.setProperty("--fs-scale", String(s.fontScale));
    root.dataset.settingsSpeed = s.animSpeed;
    root.dataset.settingsFont = s.fontScale > 1 ? "large" : s.fontScale < 1 ? "small" : "normal";
    app.root.classList.toggle("hide-map-pins", !s.mapPins);
  }
  function savedMeta(slot) {
    try {
      const raw = localStorage.getItem("rotk3hd2d.save." + slot);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return { at: obj.savedAt || 0, state: obj.state || null };
    } catch {
      return null;
    }
  }
  function savedTime(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }
  function openSaveLoadPanel(app, opts = {}) {
    const mode = opts.mode || "save";
    const handle = app.modal.open({
      title: mode === "save" ? "\u5B58 \u6A94" : "\u8B80 \u53D6 \u9032 \u5EA6",
      subtitle: mode === "save" ? "\u5947\u6578\u6708\u6708\u672B\u65B9\u53EF\u5B58\u6A94\uFF08\u539F\u7248\u898F\u5247\uFF09\xB7 \u672C\u4F5C\u96A8\u6642\u53EF\u5B58" : "\u9078\u64C7\u8981\u8F09\u5165\u7684\u9032\u5EA6",
      width: 760,
      className: "save-modal",
      body: ""
    });
    function paint() {
      const state = app.store.state;
      const current = state ? `${state.year}\u5E74 ${state.month}\u6708 \xB7 ${state.playerFaction}\u8ECD \xB7 \u57CE\u6C60 ${factionCities(state, state.playerFaction).length}/${Object.keys(state.cities).length}` : "\u5C1A\u672A\u958B\u59CB\u904A\u6232";
      const cards = SLOTS.map((slot) => {
        const meta = savedMeta(slot);
        const st = meta?.state;
        const summary = st ? `${st.year}\u5E74 ${st.month}\u6708 \xB7 ${st.playerFaction}\u8ECD \xB7 \u57CE ${Object.values(st.cities || {}).filter((c) => c.faction === st.playerFaction).length}` : "\u7A7A";
        return `<div class="save-slot ${meta ? "has-data" : "empty"}">
        <div class="ss-head"><b class="serif">${SLOT_LABEL[slot]}</b><span>${meta ? savedTime(meta.at) : "\u2014"}</span></div>
        <div class="ss-body">
          ${meta ? `<div class="ss-summary serif">${esc(summary)}</div>` : '<div class="ss-summary dim">\u5C1A\u672A\u4F7F\u7528</div>'}
        </div>
        <div class="ss-actions">
          ${mode === "save" ? `<button class="btn small primary" data-act="save" data-slot="${slot}" ${state ? "" : "disabled"}>\u5B58\u6A94</button>` : `<button class="btn small primary" data-act="load" data-slot="${slot}" ${meta ? "" : "disabled"}>\u8B80\u53D6</button>`}
          <button class="btn small ghost" data-act="del" data-slot="${slot}" ${meta ? "" : "disabled"}>\u522A\u9664</button>
        </div>
      </div>`;
      }).join("");
      handle.setBody(`
      <div class="save-current">\u7576\u524D\uFF1A<span class="serif">${esc(current)}</span></div>
      <div class="save-grid">${cards}</div>
      <p class="save-tip">\u5B58\u6A94\u4FDD\u5B58\u5728\u700F\u89BD\u5668 localStorage\uFF1B\u6E05\u9664\u700F\u89BD\u5668\u8CC7\u6599\u5C07\u4E00\u4F75\u6E05\u9664\u5B58\u6A94\u3002</p>`);
      handle.body.querySelectorAll("button[data-act]").forEach((b) => {
        b.addEventListener("click", () => {
          const slot = b.dataset.slot;
          const act = b.dataset.act;
          if (act === "save") {
            app.store.save(slot);
            app.store.toast(`\u5DF2\u5B58\u6A94\u81F3\u300C${SLOT_LABEL[slot]}\u300D`, "good");
            paint();
          } else if (act === "load") {
            confirmDialog2(app, {
              title: "\u8B80\u53D6\u9032\u5EA6",
              text: `\u78BA\u5B9A\u8981\u8B80\u53D6\u300C${SLOT_LABEL[slot]}\u300D\u55CE\uFF1F<br/>\u7576\u524D\u672A\u5B58\u7684\u9032\u5EA6\u5C07\u6703\u907A\u5931\u3002`,
              yes: "\u8B80\u53D6",
              onYes: () => {
                const st = app.store.load(slot);
                if (!st) {
                  app.store.toast("\u8B80\u53D6\u5931\u6557", "bad");
                  return;
                }
                void preloadCustomPortraits2(st).then(() => {
                  app.store.setState(st);
                  app.renderer.setState();
                  app.modal.closeAll();
                  opts.onLoaded ? opts.onLoaded() : app.go("main");
                  app.store.toast(`\u5DF2\u8B80\u53D6\u300C${SLOT_LABEL[slot]}\u300D`, "good");
                });
              }
            });
          } else {
            confirmDialog2(app, {
              title: "\u522A\u9664\u5B58\u6A94",
              text: `\u78BA\u5B9A\u522A\u9664\u300C${SLOT_LABEL[slot]}\u300D\uFF1F`,
              yes: "\u522A\u9664",
              yesCls: "danger",
              onYes: () => {
                app.store.clearSave(slot);
                app.store.toast("\u5B58\u6A94\u5DF2\u522A\u9664");
                paint();
              }
            });
          }
        });
      });
    }
    paint();
  }
  function openSettingsPanel(app) {
    const handle = app.modal.open({
      title: "\u8A2D \u5B9A",
      subtitle: "\u7CFB\u7D71\u8A2D\u5B9A \xB7 \u986F\u793A\u8207\u97F3\u6548",
      width: 620,
      className: "settings-modal",
      body: ""
    });
    function paint() {
      const s = app.settings;
      const seg = (key, value, options) => `
      <div class="seg-control">${options.map((o) => `<button class="seg ${String(value) === o.v ? "active" : ""}" data-set="${key}" data-val="${o.v}" type="button">${esc(o.l)}</button>`).join("")}</div>`;
      handle.setBody(`
      <div class="settings-list">
        ${(() => {
        const st = app.store.state;
        if (!st) return "";
        const ai = st.flags.aiConfig;
        const custom = !!st.flags.customDifficulty;
        const label = custom ? "\u81EA\u8A02" : difficultyLabel(st.difficulty);
        return `<div class="set-row"><div class="set-info"><b>\u76EE\u524D\u96E3\u5EA6</b><span>${label}${ai ? " \xB7 " + aiSummary(ai) : " \xB7 \u9810\u8A2D\u53C3\u6578"}</span></div><span class="set-value-badge">${label}</span></div>`;
      })()}
        <div class="set-row"><div class="set-info"><b>\u8A9E\u8A00</b><span>\u7C21\u7E41\u4ECB\u9762</span></div>
          <div class="seg-v2 set-lang">
            <button class="segv ${window.__ROTK?.locale !== "zh-Hant" ? "active" : ""}" data-locale="zh-Hans" type="button"><b>\u7B80\u4F53\u4E2D\u6587</b></button>
            <button class="segv ${window.__ROTK?.locale === "zh-Hant" ? "active" : ""}" data-locale="zh-Hant" type="button"><b>\u7E41\u9AD4\u4E2D\u6587</b></button>
            <button class="segv" disabled type="button" title="\u7FFB\u8B6F\u6E96\u5099\u4E2D"><b>English</b></button>
            <button class="segv" disabled type="button" title="\u7FFB\u8B6F\u6E96\u5099\u4E2D"><b>\u65E5\u672C\u8A9E</b></button>
            <button class="segv" disabled type="button" title="\u7FFB\u8B6F\u6E96\u5099\u4E2D"><b>\uD55C\uAD6D\uC5B4</b></button>
          </div></div>
        <div class="set-row"><div class="set-info"><b>\u52D5\u756B\u901F\u5EA6</b><span>\u9762\u677F\u5C55\u958B\u3001\u6D88\u606F\u3001\u6F14\u51FA\u901F\u5EA6</span></div>
          ${seg("animSpeed", s.animSpeed, [{ v: "slow", l: "\u6162" }, { v: "normal", l: "\u666E\u901A" }, { v: "fast", l: "\u5FEB" }])}</div>
        <div class="set-row"><div class="set-info"><b>\u5B57\u865F\u7E2E\u653E</b><span>\u6574\u9AD4\u5B57\u7D1A\u8207\u9762\u677F\u5BC6\u5EA6</span></div>
          ${seg("fontScale", String(s.fontScale), [{ v: "0.92", l: "\u5C0F" }, { v: "1", l: "\u6A19\u6E96" }, { v: "1.08", l: "\u5927" }])}</div>
        <div class="set-row"><div class="set-info"><b>\u5730\u5716\u57CE\u6C60\u6A19\u8A18</b><span>\u5728\u5730\u5716\u4E0A\u986F\u793A\u53EF\u9EDE\u64CA\u7684\u57CE\u6C60\u5716\u91D8</span></div>
          ${seg("mapPins", String(s.mapPins), [{ v: "true", l: "\u986F\u793A" }, { v: "false", l: "\u96B1\u85CF" }])}</div>
      </div>
`);
      handle.body.querySelectorAll("button[data-locale]").forEach((b) => {
        b.addEventListener("click", () => {
          const loc = b.dataset.locale;
          const R = window.__ROTK;
          if (R?.setLocale && R.locale !== loc) {
            R.setLocale(loc);
            return;
          }
          app.store.toast(loc === "zh-Hans" ? "\u5DF2\u4F7F\u7528\u7C21\u9AD4\u4E2D\u6587" : "\u5DF2\u4F7F\u7528\u7E41\u9AD4\u4E2D\u6587");
        });
      });
      handle.body.querySelectorAll("button[data-set]").forEach((b) => {
        b.addEventListener("click", () => {
          const key = b.dataset.set;
          const val = b.dataset.val;
          if (key === "sound") {
            s.sound = val === "true";
            if (s.sound) app.store.toast("\u97F3\u6548\u5C1A\u672A\u63A5\u5165\uFF0C\u50C5\u70BA\u4F54\u4F4D\u8A2D\u5B9A");
          } else if (key === "animSpeed") s.animSpeed = val;
          else if (key === "fontScale") s.fontScale = Number(val);
          else if (key === "mapPins") s.mapPins = val === "true";
          else if (key === "originalCompat") s.originalCompat = val === "true";
          app.saveSettings();
          applySettings(app);
          paint();
        });
      });
    }
    paint();
  }
  function openLogPanel(app) {
    const state = app.store.state;
    if (!state) {
      infoDialog(app, "\u65E5\u8A8C", "\u5C1A\u672A\u958B\u59CB\u904A\u6232\u3002");
      return;
    }
    const handle = app.modal.open({ title: "\u8ECD \u5831 \xB7 \u65E5 \u8A8C", subtitle: "\u5F81\u6230\u8207\u5167\u653F\u8A18\u4E8B", width: 760, className: "log-modal", body: "" });
    let filter = "all";
    function paint() {
      const entries = state.log.filter((e) => filter === "all" || (filter === "battle" ? e.tone === "battle" : filter === "diplomacy" ? e.tone === "diplomacy" : e.tone === "good" || e.tone === "bad" || e.tone === "info"));
      handle.setBody(`
      <div class="log-tabs">${[["all", "\u5168\u90E8"], ["battle", "\u6230\u5831"], ["diplomacy", "\u5916\u4EA4"], ["domestic", "\u5167\u653F"]].map(([k, l]) => `<button class="tab ${filter === k ? "active" : ""}" data-filter="${k}" type="button">${l}</button>`).join("")}</div>
      <div class="log-list">
        ${entries.length ? entries.map((e, i) => `
          <div class="log-row tone-${e.tone || "info"}">
            <span class="log-date serif">${e.year}\u5E74 ${e.month}\u6708</span>
            <span class="log-tag">${logToneLabel(e.tone)}</span>
            <span class="log-text">${esc(e.text)}</span>
          </div>`).join("") : '<p class="empty-tip">\u66AB\u7121\u8A18\u4E8B\u3002</p>'}
      </div>`);
      handle.body.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
        filter = b.dataset.filter;
        paint();
      }));
    }
    paint();
  }
  function openFactionPanel(app) {
    const state = app.store.state;
    if (!state) {
      infoDialog(app, "\u52E2\u529B\u4E00\u89BD", "\u5C1A\u672A\u958B\u59CB\u904A\u6232\u3002");
      return;
    }
    const player = state.playerFaction;
    const rows = Object.values(state.factions).map((f) => {
      const cities = factionCities(state, f.name);
      const officers = factionOfficers(state, f.name);
      const ruler = rulerOf2(state, f.name);
      const rel = f.name === player ? "\u672C\u8ECD" : relations(state, player, f.name);
      return { f, cities: cities.length, officers: officers.length, ruler, rel };
    }).filter((r) => r.cities > 0 || r.officers > 0 || r.f.name === player).sort((a, b) => b.cities - a.cities || b.officers - a.officers);
    app.modal.open({
      title: "\u52E2 \u529B \u4E00 \u89BD",
      subtitle: `\u5929\u4E0B ${rows.length} \u52E2\u529B \xB7 40 \u57CE\u722D\u96C4`,
      width: 820,
      className: "faction-modal",
      body: `
      <div class="faction-table">
        <div class="ft-head"><span>\u52E2\u529B</span><span>\u541B\u4E3B</span><span>\u57CE\u6C60</span><span>\u6B66\u5C07</span><span>\u95DC\u4FC2</span><span>\u4EBA\u5FB7</span></div>
        ${rows.map(({ f, cities, officers, ruler, rel }) => `
          <div class="ft-row ${f.name === player ? "is-player" : ""}" style="--fc:${f.color}">
            <span class="ft-name">${flagHtml(app, f.name)}<b class="serif">${esc(f.name)}</b>${f.isAlive === false ? "<em>\uFF08\u6EC5\u4EA1\uFF09</em>" : ""}</span>
            <span>${esc(ruler?.name || "\u2014")}</span>
            <span class="num">${cities}</span>
            <span class="num">${officers}</span>
            <span class="rel rel-${rel}">${rel}</span>
            <span class="num">${f.reputation ?? "\u2014"}</span>
          </div>`).join("")}
      </div>
      <p class="faction-tip">\u95DC\u4FC2\u70BA\u5C0D\u73A9\u5BB6\u52E2\u529B\uFF08${esc(player)}\uFF09\u4E4B\u5916\u4EA4\u72C0\u614B\uFF1B\u540C\u76DF\u53EF\u501F\u6B3E\uFF0C\u6575\u5C0D\u5247\u53EF\u80FD\u4F86\u72AF\u3002</p>`,
      actions: [{ label: "\u95DC\u9589", primary: true }]
    });
  }
  function openHelpPanel(app) {
    const handle = app.modal.open({ title: "\u64CD \u4F5C \u8AAA \u660E", subtitle: "\u9375\u9F20 \xB7 \u89F8\u5C4F \xB7 \u904A\u6232\u6D41\u7A0B", width: 820, className: "help-modal", body: "" });
    let tab = "flow";
    function paint() {
      handle.setBody(`
      <div class="log-tabs">${[["flow", "\u904A\u6232\u6D41\u7A0B"], ["keys", "\u9375\u9F20"], ["pad", "\u624B\u628A"], ["touch", "\u89F8\u5C4F"], ["faq", "\u8981\u9EDE"]].map(([k, l]) => `<button class="tab ${tab === k ? "active" : ""}" data-tab="${k}" type="button">${l}</button>`).join("")}</div>
      <div class="help-body">${content()}</div>`);
      handle.body.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
        tab = b.dataset.tab;
        paint();
      }));
    }
    function content() {
      if (tab === "keys") return `
      <ul class="help-list">
        <li><kbd>Esc</kbd> \u8FD4\u56DE\u4E0A\u4E00\u5C64\uFF0F\u95DC\u9589\u9762\u677F</li>
        <li><kbd>Enter</kbd> \u78BA\u8A8D\uFF0F\u958B\u555F\u547D\u4EE4</li>
        <li><kbd>\u65B9\u5411\u9375</kbd> \u9078\u55AE\u79FB\u52D5\uFF08\u6A19\u984C\u3001\u8A2D\u5B9A\uFF09</li>
        <li><kbd>\u6ED1\u9F20\u5DE6\u9375</kbd> \u9078\u64C7\u57CE\u6C60\u3001\u6B66\u5C07\u8207\u547D\u4EE4\u6309\u9215</li>
        <li><kbd>\u96D9\u64CA\u57CE\u6C60</kbd> \u9032\u5165\u57CE\u6C60\u8A73\u60C5</li>
        <li><kbd>\u9EDE\u64CA\u884C\u8ECD\u90E8\u968A</kbd> \u67E5\u770B\u90E8\u968A\u4E26\u4E0B\u4EE4\uFF1A\u539F\u5730\u5F85\u547D\uFF0F\u7E7C\u7E8C\u884C\u8ECD\uFF0F\u8FD4\u56DE\u57CE\u6C60\uFF0F\u66F4\u6539\u76EE\u7684\u5730</li>
        <li><kbd>\u6EFE\u8F2A</kbd> \u5730\u5716\u7E2E\u653E\uFF1B\u62D6\u66F3\u5730\u5716\u53EF\u5E73\u79FB</li>
        <li><kbd>\u53F3\u9375</kbd> \u8FD4\u56DE\u4E0A\u4E00\u5C64\uFF0F\u95DC\u9589\u9762\u677F\uFF08\u8207 Esc \u76F8\u540C\uFF09</li>
      </ul>`;
      if (tab === "pad") return `
      <ul class="help-list">
        <li><kbd>\u5341\u5B57\u9375\uFF0F\u5DE6\u6416\u687F</kbd> \u79FB\u52D5\u7126\u9EDE\uFF08\u91D1\u6846\u6A19\u793A\uFF09</li>
        <li><kbd>A</kbd> \u78BA\u8A8D\uFF0F\u9EDE\u64CA\u76EE\u524D\u7126\u9EDE</li>
        <li><kbd>B</kbd> \u8FD4\u56DE\u3001\u95DC\u9589\u9762\u677F\uFF1B\u6230\u9B25\u4E2D\u64A4\u9000</li>
        <li><kbd>X</kbd> \u958B\u555F\u65E5\u8A8C\uFF0F\u6230\u5831\u3000<kbd>Y</kbd> \u6B66\u5C07\u540D\u518A</li>
        <li><kbd>LB\uFF0FRB</kbd> \u5207\u63DB\u5206\u9801\u3001\u540D\u518A\u7FFB\u9801\u3001\u57CE\u6C60\u5206\u9801</li>
        <li><kbd>Start</kbd> \u958B\u555F\u7CFB\u7D71\u9078\u55AE\uFF08\u2630\uFF09\u3000<kbd>Select</kbd> \u64CD\u4F5C\u8AAA\u660E</li>
        <li>\u652F\u63F4\u85CD\u7259\uFF0FUSB \u6A19\u6E96\u624B\u628A\uFF08Xbox\u3001PlayStation\u3001Switch Pro \u7B49\uFF09\uFF1B\u9023\u7DDA\u5F8C\u5DE6\u4E0B\u89D2\u986F\u793A\u624B\u628A\u540D\u7A31\u3002macOS App \u4F7F\u7528 GameController \u6846\u67B6\u3001Android App \u4F7F\u7528 KeyEvent/MotionEvent \u539F\u751F\u6A4B\u63A5\uFF0C\u7DB2\u9801\u7248\u4F7F\u7528 Gamepad API\u3002</li>
      </ul>`;
      if (tab === "touch") return `
      <ul class="help-list">
        <li>\u6240\u6709\u6309\u9215\u5747\u53EF\u76F4\u63A5\u9EDE\u64CA\uFF0C\u4E3B\u8981\u64CD\u4F5C\u6309\u9215\u9AD8\u5EA6 \u2265 44px\u3002</li>
        <li>\u5730\u5716\u53EF\u62D6\u66F3\u5E73\u79FB\u3001\u96D9\u6307\u7E2E\u653E\uFF08\u7531\u6E32\u67D3\u5668\u8655\u7406\uFF09\uFF1B\u57CE\u6C60\u5716\u91D8\u53EF\u76F4\u63A5\u9EDE\u9078\u3002</li>
        <li>\u9762\u677F\u53EF\u6372\u52D5\u5340\u57DF\u4EE5\u624B\u6307\u6ED1\u52D5\u700F\u89BD\u3002</li>
        <li>\u624B\u6A5F\u6A6B\u5C4F 844\xD7390 \u5DF2\u7279\u5225\u8ABF\u6574\u7248\u9762\uFF1A\u53F3\u5074\u57CE\u6C60\u9762\u677F\u6539\u70BA\u6D6E\u52D5\u62BD\u5C5C\u3002</li>
      </ul>`;
      if (tab === "faq") return `
      <ul class="help-list">
        <li>\u672C\u4F5C\u63A1\u300C\u5169\u6708\u4E00\u56DE\u5408\u300D\uFF1A\u5947\u6578\u6708\u70BA\u8996\u5BDF\u60C5\u6CC1\u9762\uFF08\u5167\u653F\uFF0F\u5916\u4EA4\uFF0F\u8ECD\u4E8B\u64C7\u4E00\uFF09\uFF0C\u5076\u6578\u6708\u70BA\u884C\u8ECD\u9762\u3002</li>
        <li>\u6BCF\u6708\u6BCF\u540D\u6B66\u5C07\u50C5\u80FD\u57F7\u884C\u4E00\u689D\u547D\u4EE4\uFF1B\u60C5\u5831\u4E0D\u9650\u6B21\u6578\u4E14\u4E0D\u6D88\u8017\u884C\u52D5\u3002</li>
        <li>\u6BCF\u5E74\u56DB\u6708\u6536\u91D1\u3001\u5341\u6708\u6536\u7C73\uFF1B\u7A05\u7387\u8D8A\u9AD8\u6536\u5165\u8D8A\u591A\uFF0C\u4F46\u7D71\u6CBB\u5EA6\u6703\u4E0B\u964D\u3002</li>
        <li>\u4F54\u9818\u5168\u90E8 40 \u57CE\u5373\u53EF\u7D71\u4E00\u5929\u4E0B\uFF0C\u7D50\u5C40\u4F9D\u5168\u570B\u72C0\u614B\u5206\u70BA\u4E09\u6A94\u3002</li>
      </ul>`;
      return `
      <div class="flow-steps">
        <div class="flow-step"><b>\u2460</b><div><h4>\u8996\u5BDF\u60C5\u6CC1\u9762\uFF08\u5947\u6578\u6708\uFF09</h4><p>\u9078\u64C7\u5167\u653F\uFF0F\u5916\u4EA4\uFF0F\u8ECD\u4E8B\u5176\u4E2D\u4E00\u985E\uFF0C\u518D\u9078\u5B50\u547D\u4EE4\u3001\u57F7\u884C\u6B66\u5C07\u8207\u76EE\u6A19\u3002\u6BCF\u6708\u5168\u570B\u50C5\u80FD\u9078\u4E00\u985E\u3002</p></div></div>
        <div class="flow-step"><b>\u2461</b><div><h4>\u884C\u8ECD\u9762\uFF08\u5076\u6578\u6708\uFF09</h4><p>\u81EA\u57CE\u6C60\u51FA\u9663\uFF0C\u7DE8\u6210\u8ECD\u8CC7\u91D1\u8207\u5175\u7CE7\uFF0C\u65BC\u5730\u5716\u6307\u5B9A\u884C\u8ECD\u8DEF\u7DDA\uFF1B\u906D\u9047\u6575\u8ECD\u9032\u5165\u90E8\u968A\u6230\uFF0C\u62B5\u9054\u6575\u57CE\u9032\u5165\u653B\u57CE\u6230\u3002</p></div></div>
        <div class="flow-step"><b>\u2462</b><div><h4>\u6708\u672B\u7D50\u7B97</h4><p>\u56DB\u6708\u6536\u91D1\u3001\u5341\u6708\u6536\u7C73\uFF0C\u5176\u4ED6\u541B\u4E3B\u884C\u52D5\uFF0C\u7136\u5F8C\u9032\u5165\u4E0B\u4E00\u6708\u3002</p></div></div>
        <div class="flow-step"><b>\u2463</b><div><h4>\u7D71\u4E00\u5929\u4E0B</h4><p>\u4F54\u9818 40 \u57CE\u5F8C\u9032\u5165\u7D50\u5C40\uFF1B\u82E5\u52E2\u529B\u6EC5\u4EA1\u5247\u904A\u6232\u5931\u6557\u3002</p></div></div>
      </div>`;
    }
    paint();
  }
  function openAboutPanel(app) {
    app.modal.open({
      title: "\u95DC \u65BC",
      subtitle: "\u4E09\u570B\u5FD7\u5217\u50B3 \xB7 \u4E82\u4E16\u7FA4\u82F1 HD-2D \u91CD\u88FD",
      width: 660,
      className: "about-modal",
      body: `
      <div class="about-body">
        <div class="about-seal serif">\u50B3</div>
        <h3 class="serif">\u4E09\u570B\u5FD7\u5217\u50B3 <span>\u4E82\u4E16\u7FA4\u82F1</span></h3>
        <p class="about-sub">HD-2D \u91CD\u88FD\u7248 \xB7 \u7D14\u524D\u7AEF TypeScript + DOM</p>
        <p>\u672C\u4F5C\u70BA 1991 \u5E74 SEGA MEGA DRIVE\u300A\u4E09\u570B\u5FD7\u5217\u50B3 \u4E82\u4E16\u7FA4\u82F1\u300B\uFF08\u4E09\u570B\u5FD7\u5217\u4F1D \u4E71\u4E16\u306E\u82F1\u96C4\u305F\u3061\uFF09\u4E4B\u975E\u5546\u696D\u540C\u4EBA\u91CD\u88FD\uFF0C\u50C5\u4F9B\u500B\u4EBA\u5B78\u7FD2\u3001\u7814\u7A76\u8207\u61F7\u820A\u4E4B\u7528\uFF0C\u4E0D\u63D0\u4F9B\u4EFB\u4F55\u5546\u696D\u7528\u9014\u3002</p>
        <p>\u539F\u4F5C\u7248\u6B0A\u6B78 SEGA \u53CA\u76F8\u95DC\u6B0A\u5229\u4EBA\u6240\u6709\u3002\u904A\u6232\u898F\u5247\u3001\u6578\u503C\u8207\u6587\u6848\u8003\u64DA\u53C3\u8003\u65E5\u7248\u8AAA\u660E\u66F8\u8207 MDFan \u653B\u7565\u672C\uFF0C\u7E41\u9AD4\u4E2D\u6587\u6587\u6848\u4EE5\u5B98\u65B9\u4E2D\u6587\u7248\u70BA\u6E96\u3002</p>
        <dl class="about-meta">
          <div><dt>\u539F\u4F5C</dt><dd>SEGA / TOSE \xB7 1991-04-29</dd></div>
          <div><dt>\u91CD\u88FD</dt><dd>HD-2D \u540C\u4EBA\u4F01\u5283 \xB7 2026</dd></div>
          <div><dt>\u6280\u8853</dt><dd>TypeScript \xB7 DOM \xB7 Canvas 2D \xB7 esbuild</dd></div>
          <div><dt>\u5B57\u9AD4</dt><dd>\u7CFB\u7D71\u896F\u7DDA\uFF08\u5B8B\u9AD4\uFF09\uFF0B\u9ED1\u9AD4\u5B57\u68E7\uFF0C\u7121\u7DB2\u8DEF\u5B57\u578B</dd></div>
        </dl>
        <p class="about-copy">\xA9 SEGA 1991 \xB7 \u672C\u91CD\u88FD\u4F5C\u54C1\u975E\u5B98\u65B9\uFF0C\u8207 SEGA \u7121\u4EFB\u4F55\u95DC\u806F\u3002</p>
      </div>`,
      actions: [{ label: "\u95DC\u9589", primary: true }]
    });
  }
  function openOfficerRoster(app, opts = {}) {
    const state = app.store.state;
    if (!state) {
      infoDialog(app, "\u6B66\u5C07\u4E00\u89BD", "\u5C1A\u672A\u958B\u59CB\u904A\u6232\u3002");
      return;
    }
    const handle = app.modal.open({ title: opts.title || "\u6B66 \u5C07 \u4E00 \u89BD", subtitle: "\u5206\u9801\u700F\u89BD \xB7 \u59D3\u540D\uFF0F\u52E2\u529B\uFF0F\u57CE\u6C60\u641C\u5C0B", width: 920, className: "roster-modal", body: "" });
    let scope = opts.scope || "own";
    let page = 0;
    let query = "";
    const PAGE = 24;
    function pool() {
      let ids = Object.values(state.officers).filter((o) => o.status !== "dead").map((o) => o.id);
      if (scope === "own") ids = ids.filter((id) => state.officers[id].faction === state.playerFaction);
      if (scope === "city") ids = ids.filter((id) => state.officers[id].city === opts.cityId);
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        ids = ids.filter((id) => {
          const o = state.officers[id];
          const c = o.city != null ? state.cities[o.city] : null;
          return o.name.toLowerCase().includes(q) || (o.faction || "").toLowerCase().includes(q) || (c ? c.name.toLowerCase().includes(q) : false);
        });
      }
      return ids.sort((a, b) => {
        const oa = state.officers[a], ob = state.officers[b];
        const fa = oa.faction === state.playerFaction ? 0 : 1, fb = ob.faction === state.playerFaction ? 0 : 1;
        return fa - fb || ob.level - oa.level || oa.id - ob.id;
      });
    }
    function paint() {
      const ids = pool();
      const maxPage = Math.max(1, Math.ceil(ids.length / PAGE));
      page = clamp(page, 0, maxPage - 1);
      const slice = ids.slice(page * PAGE, page * PAGE + PAGE);
      handle.setBody(`
      <div class="roster-toolbar">
        <div class="log-tabs">${[["own", "\u6211\u8ECD"], ["all", "\u5168\u90E8"], ["city", "\u672C\u57CE"]].map(([k, l]) => `<button class="tab ${scope === k ? "active" : ""}" data-scope="${k}" type="button" ${k === "city" && !opts.cityId ? "disabled" : ""}>${l}</button>`).join("")}</div>
        <input class="roster-search" id="roster-search" placeholder="\u641C\u5C0B\u59D3\u540D\uFF0F\u52E2\u529B\uFF0F\u57CE\u6C60" value="${esc(query)}"/>
        <span class="roster-count">\u5171 ${ids.length} \u540D \xB7 \u6BCF\u9801 ${PAGE}</span>
      </div>
      <div class="roster-grid">
        ${slice.map((id) => {
        const o = state.officers[id];
        const od = officerData(app, id);
        const city = o.city ? state.cities[o.city] : null;
        return `<button class="roster-card" data-officer-id="${id}" type="button">
            ${portraitHtml(app, o.name, 44)}
            <span class="rc-main">
              <b class="serif">${esc(o.name)}</b>
              <small>Lv${o.level}</small>
              <small class="rc-loc">${o.faction ? esc(o.faction + "\u8ECD") : "\u5728\u91CE"}${city ? " \xB7 " + esc(city.name) : ""}</small>
            </span>
            <span class="rc-stats">
              <i>\u6B66 ${o.stats.might}</i><i>\u77E5 ${o.stats.intellect}</i><i>\u5FB3 ${o.stats.virtue}</i>
              <i class="rc-loyal">\u5FE0 ${o.faction ? o.loyalty : "\u2014"}</i>
            </span>
          </button>`;
      }).join("")}
      </div>
      <div class="roster-pager">
        <button class="btn small ghost" data-page="prev" ${page === 0 ? "disabled" : ""}>\u25C0 \u4E0A\u4E00\u9801</button>
        <span class="serif">${page + 1} / ${maxPage}</span>
        <button class="btn small ghost" data-page="next" ${page >= maxPage - 1 ? "disabled" : ""}>\u4E0B\u4E00\u9801 \u25B6</button>
      </div>`);
      handle.body.querySelectorAll("[data-scope]").forEach((b) => b.addEventListener("click", () => {
        if (b.disabled) return;
        scope = b.dataset.scope;
        page = 0;
        paint();
      }));
      handle.body.querySelectorAll("[data-page]").forEach((b) => b.addEventListener("click", () => {
        page += b.dataset.page === "next" ? 1 : -1;
        paint();
      }));
      const search = handle.body.querySelector("#roster-search");
      if (search) {
        search.addEventListener("input", () => {
          query = search.value;
          page = 0;
          paint();
          requestAnimationFrame(() => {
            const again = handle.body.querySelector("#roster-search");
            if (again) {
              again.focus();
              again.setSelectionRange(again.value.length, again.value.length);
            }
          });
        });
      }
      handle.body.querySelectorAll("[data-officer-id]").forEach((b) => b.addEventListener("click", () => {
        const id = Number(b.dataset.officerId);
        const allIds = pool();
        app.modal.closeAll();
        app.nav.officerIds = allIds;
        app.nav.officerIndex = Math.max(0, allIds.indexOf(id));
        app.nav.officerTitle = "\u6B66\u5C07\u540D\u518A";
        app.nav.returnTo = app.store.screen;
        app.go("officer");
      }));
    }
    paint();
  }
  function openCityRoster(app) {
    const state = app.store.state;
    if (!state) {
      infoDialog(app, "\u57CE\u6C60\u4E00\u89BD", "\u5C1A\u672A\u958B\u59CB\u904A\u6232\u3002");
      return;
    }
    const handle = app.modal.open({ title: "\u57CE \u6C60 \u4E00 \u89BD", subtitle: `\u5929\u4E0B\u56DB\u5341\u57CE \xB7 \u5DF2\u63A2\u660E ${controlledCities(state)} \u57CE\u6709\u4E3B`, width: 860, className: "cities-modal", body: "" });
    let scope = "all";
    function paint() {
      const cities = Object.values(state.cities).filter((c) => scope === "all" || c.faction === state.playerFaction).sort((a, b) => (a.faction === state.playerFaction ? -1 : b.faction === state.playerFaction ? 1 : 0) || a.id - b.id);
      handle.setBody(`
      <div class="roster-toolbar">
        <div class="log-tabs">${[["all", "\u5168\u90E8\u57CE\u6C60"], ["own", "\u672C\u8ECD\u57CE\u6C60"]].map(([k, l]) => `<button class="tab ${scope === k ? "active" : ""}" data-scope="${k}" type="button">${l}</button>`).join("")}</div>
        <span class="roster-count">\u5171 ${cities.length} \u57CE</span>
      </div>
      <div class="city-list-table">
        <div class="cl-head"><span>\u57CE\u6C60</span><span>\u5730\u57DF</span><span>\u6240\u5C6C</span><span>\u592A\u5B88</span><span>\u5175\u529B</span><span>\u91D1</span><span>\u7C73</span><span></span></div>
        ${cities.map((c) => {
        const gov = c.governor != null ? state.officers[c.governor] : null;
        return `<div class="cl-row ${c.faction === state.playerFaction ? "is-own" : ""}">
            <span class="cl-name">${flagHtml(app, c.faction)}<b class="serif">${c.id}. ${esc(c.name)}</b></span>
            <span>${esc(c.region)}</span>
            <span style="color:${factionColor(app, c.faction)}">${esc(c.faction || "\u7A7A\u57CE")}</span>
            <span>${esc(gov?.name || "\u2014")}</span>
            <span class="num">${fmt2(c.troops)}</span>
            <span class="num">${fmt2(c.gold)}</span>
            <span class="num">${fmt2(c.rice)}</span>
            <span><button class="mini-btn" data-city-id="${c.id}" type="button">\u67E5\u770B</button></span>
          </div>`;
      }).join("")}
      </div>`);
      handle.body.querySelectorAll("[data-scope]").forEach((b) => b.addEventListener("click", () => {
        scope = b.dataset.scope;
        paint();
      }));
      handle.body.querySelectorAll("[data-city-id]").forEach((b) => b.addEventListener("click", () => {
        const id = Number(b.dataset.cityId);
        if (state) state.selectedCity = id;
        app.modal.closeAll();
        app.nav.returnTo = "main";
        app.go("city", { cityId: id, returnTo: "main" });
      }));
    }
    paint();
  }
  function openSystemMenu(app) {
    app.modal.open({
      title: "\u7CFB \u7D71",
      width: 520,
      body: `
      <div class="sys-menu">
        <button class="sys-item" data-act="save" type="button"><b>\u5B58\u6A94</b><span>\u4FDD\u5B58\u76EE\u524D\u9032\u5EA6</span></button>
        <button class="sys-item" data-act="load" type="button"><b>\u8B80\u53D6\u9032\u5EA6</b><span>\u8F09\u5165\u65E2\u6709\u5B58\u6A94</span></button>
        <button class="sys-item" data-act="settings" type="button"><b>\u8A2D\u5B9A</b><span>\u97F3\u6548\u3001\u901F\u5EA6\u3001\u5B57\u7D1A</span></button>
        <button class="sys-item" data-act="help" type="button"><b>\u64CD\u4F5C\u8AAA\u660E</b><span>\u9375\u9F20\u8207\u89F8\u5C4F\u64CD\u4F5C</span></button>
        <button class="sys-item" data-act="about" type="button"><b>\u95DC\u65BC</b><span>\u7248\u672C\u8207\u7248\u6B0A\u8072\u660E</span></button>
        <button class="sys-item danger" data-act="title" type="button"><b>\u56DE\u5230\u6A19\u984C</b><span>\u8FD4\u56DE\u6A19\u984C\u756B\u9762</span></button>
      </div>`
    });
    const layer2 = app.modal.layer.lastElementChild;
    layer2.querySelectorAll(".sys-item").forEach((b) => b.addEventListener("click", () => {
      const act = b.dataset.act;
      if (act === "save") {
        app.modal.closeAll();
        openSaveLoadPanel(app, { mode: "save" });
      } else if (act === "load") {
        app.modal.closeAll();
        openSaveLoadPanel(app, { mode: "load" });
      } else if (act === "settings") {
        app.modal.closeAll();
        openSettingsPanel(app);
      } else if (act === "help") {
        app.modal.closeAll();
        openHelpPanel(app);
      } else if (act === "about") {
        app.modal.closeAll();
        openAboutPanel(app);
      } else if (act === "title") {
        confirmDialog2(app, { title: "\u56DE\u5230\u6A19\u984C", text: "\u78BA\u5B9A\u56DE\u5230\u6A19\u984C\u756B\u9762\uFF1F\u672A\u5B58\u7684\u9032\u5EA6\u5C07\u907A\u5931\u3002", yes: "\u56DE\u6A19\u984C", onYes: () => {
          app.modal.closeAll();
          app.go("title");
        } });
      }
    }));
  }

  // app/src/ui/title.ts
  function createTitleScreen(app) {
    const el2 = document.createElement("section");
    el2.className = "ui-screen title-screen";
    const { store } = app;
    let selected = 0;
    let menuEls = [];
    function render() {
      const titleBg = assetUrl(app, "title_bg");
      const hasAuto = store.hasSave("auto");
      const items = [
        { id: "new", label: "\u65B0\u904A\u6232", sub: "\u958B\u59CB\u65B0\u7684\u5929\u4E0B\u5E03\u6B66", enabled: true },
        { id: "continue", label: "\u7E7C\u7E8C\u904A\u6232", sub: "Continue", enabled: hasAuto },
        { id: "load", label: "\u8B80\u53D6\u9032\u5EA6", sub: "Load", enabled: store.hasSave("auto") || store.hasSave("slot1") || store.hasSave("slot2") || store.hasSave("slot3") },
        { id: "custom", label: "\u81EA\u8A02\u6B66\u5C07", sub: "Custom Officers", enabled: true },
        { id: "settings", label: "\u8A2D\u5B9A", sub: "Settings", enabled: true },
        { id: "help", label: "\u64CD\u4F5C\u8AAA\u660E", sub: "How to Play", enabled: true },
        { id: "about", label: "\u95DC\u65BC", sub: "About", enabled: true }
      ];
      if (selected >= items.length) selected = 0;
      el2.innerHTML = `
      <div class="title-bg ${titleBg ? "" : "title-bg-ref"}" ${titleBg ? `style="background-image:url('${titleBg}')"` : ""}></div>
      <div class="title-vignette"></div>
      <div class="title-clouds"><i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i><i class="cloud c4"></i></div>
      <div class="title-grain"></div>

      <div class="title-topbar">
        <span class="title-top-left serif">\u4E09\u570B\u5FD7\u5217\u50B3 <em>HD-2D \u91CD\u88FD</em></span>
      </div>

      <div class="title-main">
        <div class="title-seal serif" aria-hidden="true"><span>\u50B3</span></div>
        <h1 class="game-title serif">
          <span class="gt-main">\u4E09\u570B\u5FD7\u5217\u50B3</span>
          <span class="gt-sub">\u4E82\u4E16\u7FA4\u82F1</span>
        </h1>
        <p class="title-sub serif">HD-2D \u91CD\u88FD\u7248 <i></i> \u7FA4\u96C4\u5272\u64DA\uFF0C\u5929\u4E0B\u6B78\u4E00</p>
        <div class="title-divider"><span></span><b>\u25C6</b><span></span></div>
      </div>

      <nav class="title-menu" role="menu" aria-label="\u4E3B\u9078\u55AE">
        ${items.map((it, i) => `
          <button class="title-menu-btn ${i === selected ? "active" : ""} ${it.enabled ? "" : "disabled"}" data-idx="${i}" data-id="${it.id}" type="button" role="menuitem" ${it.enabled ? "" : 'aria-disabled="true"'}>
            <i class="tmb-mark">\u25C6</i>
            <span class="tmb-label serif">${esc(it.label)}</span>
            <span class="tmb-sub">${esc(it.sub)}</span>
          </button>
        `).join("")}
      </nav>

      <div class="title-foot">
        <div class="title-foot-line"></div>
      </div>
    `;
      menuEls = Array.from(el2.querySelectorAll(".title-menu-btn"));
      menuEls.forEach((b) => {
        b.addEventListener("click", () => {
          const idx2 = Number(b.dataset.idx);
          const item = items[idx2];
          if (!item.enabled) {
            store.toast("\u5C1A\u7121\u53EF\u7528\u5B58\u6A94", "info");
            return;
          }
          selected = idx2;
          render();
          act(item.id);
        });
        b.addEventListener("mouseenter", () => {
          if (Number(b.dataset.idx) !== selected) {
            selected = Number(b.dataset.idx);
            paintActive();
          }
        });
      });
      paintActive();
    }
    function paintActive() {
      menuEls.forEach((b, i) => b.classList.toggle("active", i === selected));
    }
    function act(id) {
      switch (id) {
        case "new":
          app.go("scenario", { returnTo: "title" });
          break;
        case "continue": {
          const st = store.load("auto");
          if (!st) {
            store.toast("\u5C1A\u7121\u81EA\u52D5\u5B58\u6A94", "bad");
            return;
          }
          void preloadCustomPortraits(st).then(() => {
            store.setState(st);
            app.renderer.setState();
            app.go("main");
            store.toast("\u5DF2\u8F09\u5165\u81EA\u52D5\u5B58\u6A94", "good");
          });
          break;
        }
        case "load":
          openSaveLoadPanel(app, { mode: "load", onLoaded: () => app.go("main") });
          break;
        case "custom":
          openCustomOfficerManager(app, { onChange: () => {
            render();
          } });
          break;
        case "settings":
          openSettingsPanel(app);
          break;
        case "help":
          openHelpPanel(app);
          break;
        case "about":
          openAboutPanel(app);
          break;
      }
    }
    el2.addEventListener("keydown", (ev) => {
      if (!el2.classList.contains("is-active")) return;
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        selected = (selected + 1) % menuEls.length;
        paintActive();
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        selected = (selected - 1 + menuEls.length) % menuEls.length;
        paintActive();
      } else if (ev.key === "Enter") {
        ev.preventDefault();
        menuEls[selected]?.click();
      }
    });
    let raf = 0;
    el2.addEventListener("pointermove", (ev) => {
      const r = el2.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width - 0.5;
      const py = (ev.clientY - r.top) / r.height - 0.5;
      el2.style.setProperty("--px", px.toFixed(3));
      el2.style.setProperty("--py", py.toFixed(3));
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
      });
    });
    return {
      el: el2,
      show() {
        render();
        el2.classList.add("is-active");
        el2.setAttribute("tabindex", "-1");
        el2.focus({ preventScroll: true });
      },
      hide() {
        el2.classList.remove("is-active");
      },
      refresh() {
        if (el2.classList.contains("is-active")) render();
      }
    };
  }

  // app/src/engine/index.ts
  var engine_exports = {};
  __export(engine_exports, {
    COMMANDS: () => COMMANDS,
    DIFFICULTY: () => DIFFICULTY,
    FORMATIONS: () => FORMATIONS,
    MONTH_NAMES: () => MONTH_NAMES,
    TACTICS: () => TACTICS,
    WEAPONS: () => WEAPONS,
    addLog: () => addLog,
    advanceMonth: () => advanceMonth,
    applyCommand: () => applyCommand,
    armiesOf: () => armiesOf,
    armyMovementBudget: () => armyMovementBudget,
    autoResolve: () => autoResolve,
    availableArmies: () => availableArmies,
    availableOfficers: () => availableOfficers2,
    battleRound: () => battleRound,
    battleTactic: () => battleTactic,
    checkGameEnd: () => checkGameEnd,
    chooseFormation: () => chooseFormation,
    citiesOf: () => citiesOf,
    commandSpecs: () => commandSpecs,
    computeEndingTier: () => computeEndingTier,
    continueArmies: () => continueArmies,
    createNewGame: () => createNewGame,
    currentBattle: () => currentBattle,
    currentDuel: () => currentDuel,
    dispatchArmy: () => dispatchArmy,
    duelAuto: () => duelAuto,
    duelChoose: () => duelChoose,
    findCapital: () => findCapital,
    finishDomesticPhase: () => finishDomesticPhase,
    finishMarchPhase: () => finishMarchPhase,
    fmt: () => fmt,
    gameOver: () => gameOver,
    getActiveBattle: () => getActiveBattle,
    getActiveDuel: () => getActiveDuel,
    holdArmy: () => holdArmy,
    leadership: () => leadership,
    mobility: () => mobility,
    monthCategory: () => monthCategory,
    offerDuel: () => offerDuel,
    officersOf: () => officersOf,
    orderArmyMove: () => orderArmyMove,
    orderArmyReturn: () => orderArmyReturn,
    previewPath: () => previewPath,
    resumeArmy: () => resumeArmy,
    retreat: () => retreat,
    rulerOf: () => rulerOf,
    setMonthCategory: () => setMonthCategory,
    settleBattle: () => settleBattle,
    settleDuel: () => settleDuel,
    troopCapacity: () => troopCapacity,
    unificationScore: () => unificationScore
  });

  // app/src/engine/actions.ts
  var fail = (message) => ({ ok: false, message });
  function isSpent(state, officerId) {
    return state.spentOfficers.includes(officerId);
  }
  function commandDef(id) {
    return COMMANDS.find((c) => c.id === id);
  }
  function clamp2(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }
  function applyCommand(state, req) {
    const cmd = commandDef(req.command);
    if (!cmd) return fail("\u672A\u77E5\u547D\u4EE4");
    const city = state.cities[req.cityId];
    if (!city) return fail("\u57CE\u6C60\u4E0D\u5B58\u5728");
    const faction = req.faction ?? state.playerFaction;
    if (city.faction !== faction) return fail("\u53EA\u80FD\u5728\u5DF1\u65B9\u57CE\u6C60\u57F7\u884C\u547D\u4EE4");
    const officer = state.officers[req.officerId];
    if (!officer || officer.faction !== faction || officer.city !== req.cityId) return fail("\u8A72\u6B66\u5C07\u4E0D\u5728\u672C\u57CE");
    if (officer.status !== "active") return fail("\u8A72\u6B66\u5C07\u7121\u6CD5\u884C\u52D5");
    if (isSpent(state, officer.id)) return fail("\u8A72\u6B66\u5C07\u672C\u6708\u5DF2\u884C\u52D5");
    if (cmd.cost?.gold && city.gold < cmd.cost.gold) return fail("\u91D1\u4E0D\u8DB3");
    const isIntel = req.command === "intel" || req.command === "militaryIntel" || req.command === "diplomacyIntel";
    const flags = state.flags;
    if (!isIntel) {
      flags.monthCategoryByFaction = flags.monthCategoryByFaction || {};
      const chosen = flags.monthCategoryByFaction[faction];
      if (!chosen) flags.monthCategoryByFaction[faction] = cmd.category;
      else if (chosen !== cmd.category) {
        const names = { domestic: "\u5167\u653F", diplomacy: "\u5916\u4EA4", military: "\u8ECD\u4E8B" };
        return fail(`\u672C\u6708\u5DF2\u5B9A\u70BA\u300C${names[chosen]}\u300D\uFF0C\u7121\u6CD5\u518D\u57F7\u884C${names[cmd.category]}\u547D\u4EE4`);
      }
    }
    const settle = (msg, events, officerId) => {
      state.spentOfficers.push(officer.id);
      if (cmd.cost?.gold) city.gold = Math.max(0, city.gold - cmd.cost.gold);
      addLog(state, `${officer.name}\u65BC${city.name}\u57F7\u884C\u300C${cmd.name}\u300D\uFF1A${msg}`);
      return { ok: true, message: msg, events, officerId };
    };
    const done = (msg, events = [], officerId) => settle(msg, events, officerId);
    const attempted = (msg, officerId) => {
      const r = settle(msg, [], officerId);
      return { ...r, ok: false };
    };
    switch (req.command) {
      case "develop": {
        const budget = clamp2(Math.round(req.amount ?? 300), 100, Math.min(5e3, city.gold));
        if (city.gold < budget) return fail("\u9810\u7B97\u4E0D\u8DB3");
        city.gold -= budget;
        const gain = clamp2(Math.round(1 + officer.stats.intellect / 55 + budget / 500 + randInt(state, 0, 2)), 1, 20);
        const before = city.production;
        city.production = clamp2(city.production + gain, 0, 999);
        return done(`\u6295\u5165 ${budget} \u91D1\uFF1A\u7522\u696D\u503C +${city.production - before}\uFF08\u73FE ${city.production}\uFF09`);
      }
      case "welfare": {
        const budget = clamp2(Math.round(req.amount ?? 200), 50, Math.min(3e3, city.gold));
        if (city.gold < budget) return fail("\u9810\u7B97\u4E0D\u8DB3");
        city.gold -= budget;
        const gain = clamp2(Math.round(2 + officer.stats.virtue / 45 + budget / 700), 2, 12);
        city.publicOrder = clamp2(city.publicOrder + gain, 0, 100);
        city.officers.forEach((id) => {
          const o = state.officers[id];
          if (o && o.faction === faction) o.loyalty = clamp2(o.loyalty + randInt(state, 1, 3), 0, 100);
        });
        return done(`\u6295\u5165 ${budget} \u91D1\uFF1A\u7D71\u6CBB\u5EA6 +${gain}\uFF0C\u6C11\u5FC3\u7A0D\u5B89`);
      }
      case "tax": {
        const rate = clamp2(Math.round(req.amount ?? city.taxRate), 0, 99);
        city.taxRate = rate;
        return done(`\u7A05\u7387\u5B9A\u70BA ${rate}%`);
      }
      case "appoint": {
        const target = state.officers[req.targetOfficer ?? 0];
        if (!target || target.faction !== faction || target.city !== city.id) return fail("\u4EFB\u547D\u5C0D\u8C61\u4E0D\u5728\u672C\u57CE");
        city.governor = target.id;
        return done(`\u4EFB\u547D ${target.name} \u70BA\u592A\u5B88`);
      }
      case "educate": {
        const target = state.officers[req.targetOfficer ?? 0];
        if (!target || target.faction !== faction || target.city !== city.id) return fail("\u6559\u80B2\u5C0D\u8C61\u4E0D\u5728\u672C\u57CE");
        const gain = clamp2(3 + Math.floor(officer.stats.virtue / 30), 3, 12);
        const before = target.loyalty;
        target.loyalty = clamp2(target.loyalty + gain, 0, 100);
        target.civilRank = clamp2(target.civilRank + randInt(state, 1, 2), 0, 999);
        let extra = "";
        if (rand(state) < 0.2) {
          target.stats.intellect = clamp2(target.stats.intellect + 1, 0, 150);
          extra = "\uFF0C\u77E5\u529B +1";
        }
        return done(`${target.name} \u5FE0\u8AA0 ${before} \u2192 ${target.loyalty}${extra}`);
      }
      case "transport": {
        const targetCity = state.cities[req.targetCity ?? 0];
        if (!targetCity || targetCity.faction !== faction || targetCity.id === city.id) return fail("\u76EE\u6A19\u57CE\u6C60\u7121\u6548");
        const amount = clamp2(Math.round(req.amount ?? 500), 0, city.gold);
        city.gold -= amount;
        targetCity.gold += amount;
        const rice = Math.min(city.rice, Math.round(city.rice * 0.3));
        city.rice -= rice;
        targetCity.rice += rice;
        return done(`\u5411 ${targetCity.name} \u904B\u9001 \u91D1 ${amount}\u3001\u7C73 ${rice}`);
      }
      case "transfer": {
        const targetCity = state.cities[req.targetCity ?? 0];
        if (!targetCity || targetCity.faction !== faction || targetCity.id === city.id) return fail("\u76EE\u6A19\u57CE\u6C60\u7121\u6548");
        const troops = Math.min(city.troops, 3e3);
        city.troops -= troops;
        targetCity.troops += troops;
        removeOfficerFromCity(city, officer.id);
        addOfficerToCity(state, targetCity, officer.id);
        if (city.governor === officer.id) city.governor = city.officers[0] ?? null;
        if (!targetCity.governor) targetCity.governor = officer.id;
        return done(`${officer.name} \u7387 ${troops} \u5175\u8ABF\u5F80 ${targetCity.name}`);
      }
      case "intel":
      case "militaryIntel": {
        const target = state.cities[req.targetCity ?? 0];
        if (!target) return fail("\u76EE\u6A19\u57CE\u6C60\u7121\u6548");
        const flags2 = state.flags;
        flags2.intel = flags2.intel || {};
        flags2.intel[target.id] = state.year * 12 + state.month;
        const msg = `${target.name}\uFF1A${target.faction ?? "\u7A7A\u57CE"}\uFF0C\u5175 ${target.troops}\uFF0C\u9632\u79A6 ${target.defense}\uFF0C\u91D1 ${target.gold}\uFF0C\u7C73 ${target.rice}`;
        return done(msg);
      }
      case "alliance": {
        const targetCity = state.cities[req.targetCity ?? 0];
        const other = targetCity?.faction;
        if (!other || other === faction) return fail("\u76EE\u6A19\u52E2\u529B\u7121\u6548");
        const chance = clamp2(0.25 + officer.stats.virtue / 300 + officer.stats.intellect / 400 - 0.1, 0.05, 0.85);
        if (rand(state) < chance) {
          state.factions[faction].alliances.push(other);
          state.factions[other].alliances.push(faction);
          state.factions[faction].atWar = state.factions[faction].atWar.filter((f) => f !== other);
          return done(`\u8207 ${other} \u7DE0\u7D50\u540C\u76DF\uFF01`);
        }
        return done(`${other} \u62D2\u7D55\u4E86\u540C\u76DF\u8ACB\u6C42`);
      }
      case "scheme": {
        const target = state.cities[req.targetCity ?? 0];
        if (!target || !target.faction || target.faction === faction) return fail("\u76EE\u6A19\u57CE\u6C60\u7121\u6548");
        const scheme = req.scheme ?? "\u96E2\u9593";
        const diff = officer.stats.intellect - 70;
        const ai = aiConfigOf(state);
        const resist = target.faction !== faction ? ai.schemeResist : 1;
        const base = clamp2((0.35 + diff / 200) / resist, 0.05, 0.8);
        if (rand(state) > base) return done(`${scheme}\u5931\u6557\uFF0C\u6575\u8ECD\u6709\u6240\u5BDF\u89BA`);
        if (scheme === "\u96E2\u9593") {
          const enemies = target.officers.map((id) => state.officers[id]).filter((o) => o && o.faction === target.faction);
          if (enemies.length) {
            const t = enemies[randInt(state, 0, enemies.length - 1)];
            const loss = randInt(state, 5, 15);
            t.loyalty = clamp2(t.loyalty - loss, 0, 100);
            return done(`\u96E2\u9593\u6210\u529F\uFF1A${t.name} \u5FE0\u8AA0 -${loss}`);
          }
          return done("\u57CE\u4E2D\u7121\u5C07\u53EF\u96E2\u9593");
        }
        if (scheme === "\u6697\u6BBA") {
          const enemies = target.officers.map((id) => state.officers[id]).filter((o) => o && o.faction === target.faction);
          if (enemies.length && rand(state) < 0.35) {
            const t = enemies[randInt(state, 0, enemies.length - 1)];
            t.status = "dead";
            target.officers = target.officers.filter((id) => id !== t.id);
            return done(`\u6697\u6BBA\u6210\u529F\uFF1A${t.name} \u8EAB\u4EA1\uFF01`, [{ type: "officerDeath", text: t.name }]);
          }
          return done("\u6697\u6BBA\u5931\u6557\uFF0C\u523A\u5BA2\u9003\u812B");
        }
        const goldLoss = Math.round(target.gold * 0.25), riceLoss = Math.round(target.rice * 0.25);
        target.gold -= goldLoss;
        target.rice -= riceLoss;
        target.troops = Math.round(target.troops * 0.92);
        return done(`\u706B\u8A08\u6210\u529F\uFF1A\u6575\u57CE\u91D1 -${goldLoss}\u3001\u7C73 -${riceLoss}\u3001\u5175 -${Math.round(target.troops * 0.08)}`);
      }
      case "diplomacyIntel": {
        const lines = Object.values(state.factions).filter((f) => f.isAlive).map((f) => `${f.name}(${citiesOf(state, f.name).length}\u57CE)`);
        return done(lines.join("\u3001"));
      }
      case "borrow": {
        const amount = clamp2(Math.round(req.amount ?? 1e3), 500, 5e3);
        const flags2 = state.flags;
        flags2.debt = (flags2.debt ?? 0) + amount;
        city.gold += amount;
        return done(`\u501F\u6B3E ${amount} \u91D1\uFF08\u7D2F\u8A08\u8CA0\u50B5 ${flags2.debt}\uFF09`);
      }
      case "repay": {
        const flags2 = state.flags;
        const debt = flags2.debt ?? 0;
        if (debt <= 0) return fail("\u4E26\u7121\u8CA0\u50B5");
        const amount = clamp2(Math.round(req.amount ?? debt), 0, Math.min(debt, city.gold));
        city.gold -= amount;
        flags2.debt -= amount;
        return done(`\u511F\u9084 ${amount} \u91D1\uFF08\u5269\u9918\u8CA0\u50B5 ${flags2.debt}\uFF09`);
      }
      case "recruit": {
        const amount = clamp2(Math.round(req.amount ?? 1e3), 300, city.gold);
        let soldiers = Math.min(Math.floor(amount / 3), Math.floor(city.population * 0.012));
        soldiers = Math.max(0, Math.floor(soldiers / 100) * 100);
        if (soldiers <= 0) return fail("\u4EBA\u53E3\u4E0D\u8DB3\uFF0C\u7121\u6CD5\u5FB5\u5175");
        city.gold -= soldiers * 3;
        city.troops += soldiers;
        city.population = Math.max(1e3, city.population - soldiers * 2);
        return done(`\u5FB5\u5175 ${soldiers} \u4EBA\uFF08\u91D1 -${soldiers * 3}\u3001\u6C11 -${soldiers * 2}\uFF09`);
      }
      case "weapons": {
        const amount = clamp2(Math.round(req.amount ?? 500), 100, city.gold);
        city.gold -= amount;
        const w = Math.floor(amount / 10);
        city.weapons += w;
        return done(`\u8CFC\u7F6E\u5175\u5668 ${w} \u4EF6\uFF08\u91D1 -${amount}\uFF09`);
      }
      case "talent": {
        const mode = req.option;
        if (mode !== "\u62C9\u650F") {
          const wilds = Object.values(state.officers).filter((o) => !o.faction && o.city === city.id && o.status === "active");
          if (!wilds.length) {
            return fail(mode === "\u63A2\u7D22" ? "\u6B64\u57CE\u66AB\u7121\u5728\u91CE\u4EBA\u6750" : "\u6B64\u57CE\u8207\u6307\u5B9A\u6575\u57CE\u7686\u7121\u53EF\u62DB\u652C\u5C0D\u8C61");
          }
          const t2 = wilds[randInt(state, 0, wilds.length - 1)];
          const chance2 = clamp2(0.3 + officer.stats.virtue / 250 - t2.stats.virtue / 600, 0.08, 0.85);
          if (rand(state) < chance2) {
            t2.faction = faction;
            t2.loyalty = 60;
            addOfficerToCity(state, city, t2.id);
            return done(`\u767B\u7528 ${t2.name}`, [{ type: "officerJoin", text: t2.name }], t2.id);
          }
          return attempted(`${t2.name} \u5A49\u62D2\u4E86\u62DB\u652C`, t2.id);
        }
        const target = state.cities[req.targetCity ?? 0];
        if (!target || !target.faction || target.faction === faction) return fail("\u8ACB\u9078\u64C7\u6575\u65B9\u57CE\u6C60");
        const cands = target.officers.map((id) => state.officers[id]).filter((o) => o && o.faction === target.faction && o.loyalty < 75);
        if (!cands.length) return fail("\u8A72\u57CE\u66AB\u7121\u53EF\u62C9\u650F\u4E4B\u5C07");
        const t = cands[randInt(state, 0, cands.length - 1)];
        const chance = clamp2(0.1 + (75 - t.loyalty) / 100 + officer.stats.virtue / 500, 0.05, 0.7);
        if (rand(state) < chance) {
          t.faction = faction;
          t.city = city.id;
          t.loyalty = 55;
          removeOfficerFromCity(target, t.id);
          addOfficerToCity(state, city, t.id);
          return done(`\u62C9\u650F ${t.name} \u6210\u529F`, [{ type: "officerJoin", text: t.name }], t.id);
        }
        return attempted(`\u62C9\u650F ${t.name} \u5931\u6557`, t.id);
      }
      case "defend": {
        const budget = clamp2(Math.round(req.amount ?? 300), 50, Math.min(5e3, city.gold));
        if (city.gold < budget) return fail("\u9810\u7B97\u4E0D\u8DB3");
        city.gold -= budget;
        const gain = clamp2(Math.round(3 + officer.stats.intellect / 60 + budget / 600), 3, 15);
        city.defense = clamp2(city.defense + gain, 0, 100);
        return done(`\u6295\u5165 ${budget} \u91D1\uFF1A\u57CE\u9632 +${gain}\uFF08\u73FE ${city.defense}\uFF09`);
      }
      case "train": {
        const fee = Math.max(10, Math.round(city.troops * 0.1));
        if (city.gold < fee) return fail(`\u8A13\u7DF4\u8CBB\u4E0D\u8DB3\uFF08\u9700 ${fee} \u91D1\uFF09`);
        city.gold -= fee;
        const gain = clamp2(2 + Math.floor(officer.stats.might / 60), 2, 5);
        city.morale = clamp2(city.morale + gain, 0, 100);
        city.officers.forEach((id) => {
          const o = state.officers[id];
          if (o && o.faction === faction) o.militaryRank = clamp2(o.militaryRank + randInt(state, 1, 2), 0, 999);
        });
        return done(`\u8A13\u7DF4\u5B8C\u6210\uFF08\u8CBB ${fee} \u91D1\uFF09\uFF1A\u58EB\u6C23 +${gain}\uFF08\u73FE ${city.morale}\uFF09`);
      }
    }
    return fail("\u672A\u5BE6\u4F5C\u547D\u4EE4");
  }
  function availableOfficers2(state, cityId) {
    const city = state.cities[cityId];
    if (!city) return [];
    return city.officers.map((id) => state.officers[id]).filter((o) => o && o.status === "active" && !isSpent(state, o.id));
  }

  // app/src/engine/battle.ts
  function avg(state, ids, key) {
    const os = ids.map((id) => state.officers[id]).filter(Boolean);
    if (!os.length) return 60;
    return os.reduce((s, o) => s + (key === "level" ? o.level : o.stats[key]), 0) / os.length;
  }
  function sidePower(state, side, cityDefense = 0) {
    const f = FORMATIONS[side.formation];
    const avgLevel = avg(state, side.officers, "level");
    const avgMight = avg(state, side.officers, "might");
    const base = side.troops / 1e3 * (0.65 + side.morale / 130);
    const officerBonus = 0.6 + avgLevel * 0.045 + avgMight / 260;
    const formation = 1 + f.attackMod;
    const def = side.isAttacker ? 1 : 1 + cityDefense / 160;
    const ai = aiConfigOf(state);
    const aiMult = side.faction !== state.playerFaction && side.faction ? ai.combat : 1;
    return Math.max(1, base * officerBonus * formation * def * aiMult);
  }
  function createBattle(state, attacker, defender, terrain, cityId) {
    const mkSide = (s, formation) => ({
      faction: s.faction,
      officerIds: [...s.officerIds],
      officers: [...s.officerIds],
      troops: Math.max(1, Math.round(s.troops)),
      morale: s.morale,
      formation,
      isAttacker: s.isAttacker,
      cityId: s.cityId
    });
    const battle = {
      id: "b" + (state.turn * 97 + state.flags.battleSeq++ % 1e3),
      attacker: mkSide(attacker, "fishscale"),
      defender: mkSide(defender, "square"),
      round: 1,
      maxRounds: 12,
      terrain,
      log: [],
      finished: false,
      cityId
    };
    state.flags.battleSeq = (state.flags.battleSeq ?? 1) + 1;
    state.flags.activeBattle = battle;
    battle.log.push(attacker.isAttacker ? `${attacker.faction}\u8ECD\u5411${defender.faction}\u8ECD\u767C\u8D77\u9032\u653B\uFF01` : `${attacker.faction}\u8ECD\u8FCE\u64CA${defender.faction}\u8ECD\uFF01`);
    return battle;
  }
  function getActiveBattle(state) {
    return state.flags.activeBattle ?? null;
  }
  function chooseFormation(state, battle, side, formation) {
    battle[side].formation = formation;
    return `${side === "attacker" ? "\u6211\u8ECD" : "\u6575\u8ECD"}\u6539\u5217${FORMATIONS[formation].name}\u9663`;
  }
  function battleTactic(state, battle, side, tactic) {
    const me = battle[side];
    const foe = battle[side === "attacker" ? "defender" : "attacker"];
    const intel = avg(state, me.officers, "intellect");
    const city = battle.cityId ? state.cities[battle.cityId] : null;
    const logs = [];
    const failChance = Math.max(0.12, 0.5 - intel / 400);
    if (rand(state) < failChance) {
      logs.push("\u8A08\u7B56\u5931\u6557\uFF0C\u6575\u8ECD\u8B58\u7834\u4E86\u610F\u5716");
      return logs;
    }
    switch (tactic) {
      case "fire":
        if (["mountain", "forest", "river"].includes(battle.terrain) || true) {
          const cas = Math.round(foe.troops * (0.06 + rand(state) * 0.06));
          foe.troops = Math.max(0, foe.troops - cas);
          foe.morale = Math.max(0, foe.morale - 12);
          logs.push(`\u706B\u8A08\u6210\u529F\uFF01\u6575\u8ECD\u50B7\u4EA1 ${cas}\uFF0C\u58EB\u6C23\u5927\u632B`);
        }
        break;
      case "rockslide":
        if (battle.terrain === "mountain") {
          const cas = Math.round(foe.troops * 0.12);
          foe.troops = Math.max(0, foe.troops - cas);
          logs.push(`\u843D\u77F3\u5982\u96E8\uFF01\u6575\u8ECD\u640D\u5931 ${cas} \u5175`);
        } else logs.push("\u6B64\u8655\u7121\u5C71\u53EF\u8A2D\u843D\u77F3\uFF0C\u6548\u679C\u5927\u6E1B");
        break;
      case "stonewall":
        me.formation = "square";
        me.morale = Math.min(100, me.morale + 8);
        logs.push("\u58D8\u77F3\u64DA\u5B88\uFF0C\u6211\u8ECD\u9632\u79A6\u5927\u589E");
        break;
      case "provoke":
        foe.morale = Math.max(0, foe.morale - 18);
        logs.push("\u6575\u8ECD\u53D7\u6311\u767A\uFF0C\u9663\u8173\u5927\u4E82");
        break;
      case "persuade": {
        const cands = foe.officers.map((id) => state.officers[id]).filter((o) => o && o.loyalty < 80);
        if (cands.length && rand(state) < 0.5) {
          const t = cands[randInt(state, 0, cands.length - 1)];
          t.faction = me.faction;
          t.city = battle.cityId ?? t.city;
          t.loyalty = 55;
          foe.officers = foe.officers.filter((id) => id !== t.id);
          logs.push(`\u8AAC\u5F97\u6210\u529F\uFF01${t.name} \u5012\u6208\u52A0\u5165\u6211\u8ECD`);
        } else logs.push("\u8AAC\u5F97\u5931\u6557\uFF0C\u6575\u5C07\u4E0D\u70BA\u6240\u52D5");
        break;
      }
      case "chain":
        if (battle.terrain === "river") {
          foe.troops = Math.round(foe.troops * 0.88);
          logs.push("\u9023\u74B0\u9396\u6575\uFF0C\u6575\u8ECD\u6F70\u6563");
        } else logs.push("\u6B64\u5730\u7121\u6C34\uFF0C\u9023\u74B0\u4E4B\u8A08\u96E3\u4EE5\u65BD\u5C55");
        break;
      case "siege": {
        if (!city) {
          logs.push("\u4E26\u975E\u653B\u57CE\u6230");
          break;
        }
        const before = city.defense;
        city.defense = Math.max(0, city.defense - 12);
        logs.push(`\u653B\u57CE\u8ECA\u7834\u9580\uFF01\u57CE\u9632 ${before} \u2192 ${city.defense}`);
        break;
      }
    }
    battle.log.push(...logs);
    return logs;
  }
  function duelModifier(state, battle, side, winnerSide) {
    if (winnerSide === side) {
      battle[side].morale = Math.min(100, battle[side].morale + 10);
      battle[side === "attacker" ? "defender" : "attacker"].morale = Math.max(0, battle[side === "attacker" ? "defender" : "attacker"].morale - 10);
    }
  }
  function battleRound(state, battle) {
    if (battle.finished) return [];
    const events = [];
    const cityDef = battle.cityId && state.cities[battle.cityId] ? state.cities[battle.cityId].defense : 0;
    const atk = sidePower(state, battle.attacker, 0);
    const def = sidePower(state, battle.defender, cityDef);
    const ratio = atk / (atk + def);
    const dmgDef = Math.round(battle.defender.troops * (0.05 + 0.1 * ratio) * (0.8 + rand(state) * 0.4));
    const dmgAtk = Math.round(battle.attacker.troops * (0.05 + 0.1 * (1 - ratio)) * (0.8 + rand(state) * 0.4));
    battle.defender.troops = Math.max(0, battle.defender.troops - dmgDef);
    battle.attacker.troops = Math.max(0, battle.attacker.troops - dmgAtk);
    battle.defender.morale = Math.max(1, battle.defender.morale - Math.round(3 + dmgDef / Math.max(1, battle.defender.troops) * 60));
    battle.attacker.morale = Math.max(1, battle.attacker.morale - Math.round(3 + dmgAtk / Math.max(1, battle.attacker.troops) * 60));
    battle.log.push(`\u7B2C${battle.round}\u9663\uFF1A${battle.attacker.faction}\u8ECD\u9020\u6210 ${dmgDef} \u50B7\u4EA1\uFF0C${battle.defender.faction}\u8ECD\u9020\u6210 ${dmgAtk} \u50B7\u4EA1`);
    if (battle.round >= battle.maxRounds || battle.defender.troops <= 0 || battle.attacker.troops <= 0 || battle.defender.morale <= 5 || battle.attacker.morale <= 5) {
      finishBattle(state, battle);
      events.push({ type: "battle", data: { finished: true, winner: battle.winner } });
    } else {
      battle.round++;
    }
    return events;
  }
  function finishBattle(state, battle) {
    battle.finished = true;
    const atkAlive = battle.attacker.troops > 0 && battle.attacker.morale > 4;
    const defAlive = battle.defender.troops > 0 && battle.defender.morale > 4;
    if (atkAlive && !defAlive) battle.winner = battle.attacker.faction;
    else if (defAlive && !atkAlive) battle.winner = battle.defender.faction;
    else battle.winner = battle.attacker.troops >= battle.defender.troops ? battle.attacker.faction : battle.defender.faction;
    battle.log.push(battle.winner === battle.attacker.faction ? `${battle.attacker.faction}\u8ECD\u53D6\u5F97\u52DD\u5229\uFF01` : `${battle.defender.faction}\u8ECD\u5B88\u4F4F\u4E86\u9663\u5730\uFF01`);
  }
  function autoResolve(state, battle) {
    let guard = 40;
    while (!battle.finished && guard-- > 0) {
      const evs = battleRound(state, battle);
      if (evs.length) break;
      if (battle.round > battle.maxRounds) {
        finishBattle(state, battle);
        break;
      }
    }
    if (!battle.finished) finishBattle(state, battle);
    return battle;
  }
  function retreat(state, battle, side) {
    const me = battle[side];
    me.troops = Math.round(me.troops * 0.7);
    me.morale = Math.max(1, me.morale - 20);
    battle.finished = true;
    battle.winner = side === "attacker" ? battle.defender.faction : battle.attacker.faction;
    battle.log.push(`${me.faction}\u8ECD\u64A4\u9000\uFF0C\u640D\u5931\u90E8\u5206\u5175\u99AC`);
    return battle.log[battle.log.length - 1];
  }
  function settleBattle(state, battle) {
    const events = [];
    const winnerSide = battle.winner === battle.attacker.faction ? "attacker" : "defender";
    const loserSide = winnerSide === "attacker" ? "defender" : "attacker";
    const winner = battle[winnerSide], loser = battle[loserSide];
    for (const sideName of ["attacker", "defender"]) {
      const side = battle[sideName];
      for (const oid of side.officers) {
        const o = state.officers[oid];
        if (!o) continue;
        const lost = sideName !== winnerSide;
        if (lost && rand(state) < 0.35) {
          o.status = "captured";
          events.push({ type: "officerDeath", text: `${o.name} \u88AB\u4FD8` });
          const captor = state.factions[winner.faction];
          if (captor) {
            o.faction = winner.faction;
            o.status = "active";
            o.loyalty = 45;
            const wc = Object.values(state.cities).find((c) => c.faction === winner.faction);
            if (wc) addOfficerToCity(state, wc, o.id);
            events.push({ type: "officerJoin", text: `${o.name} \u6B78\u9806${winner.faction}` });
          }
        } else if (lost) {
          o.status = "wounded";
          o.stamina = Math.max(1, Math.round(o.maxStamina * 0.4));
        }
      }
    }
    if (battle.cityId) {
      const city = state.cities[battle.cityId];
      if (winnerSide === "attacker" && winner.troops > 0) {
        const prevFaction = city.faction;
        const keep = [];
        for (const oid of [...city.officers]) {
          const o = state.officers[oid];
          if (!o || o.status !== "active") continue;
          if (o.faction === winner.faction) {
            keep.push(oid);
            continue;
          }
          if (o.faction === prevFaction) {
            if (rand(state) < 0.4) {
              o.faction = winner.faction;
              o.loyalty = 50;
              keep.push(oid);
              events.push({ type: "officerJoin", text: `${o.name} \u6B78\u9806${winner.faction}` });
              addLog(state, `${o.name} \u6B78\u9806${winner.faction}`, "good");
            } else {
              const refuge = Object.values(state.cities).find((c) => c.faction === o.faction && c.id !== city.id);
              if (refuge) {
                o.faction = prevFaction;
                addOfficerToCity(state, refuge, oid);
              } else {
                o.faction = null;
                o.city = city.id;
                o.loyalty = 50;
              }
            }
          }
        }
        city.faction = winner.faction;
        city.troops = Math.max(300, Math.round(winner.troops * 0.55));
        city.morale = Math.max(30, winner.morale);
        city.defense = Math.max(5, Math.round(city.defense * 0.6));
        city.gold = Math.round(city.gold * 0.7);
        city.rice = Math.round(city.rice * 0.7);
        city.officers = keep;
        city.governor = city.officers[0] ?? null;
        addLog(state, `${winner.faction}\u653B\u9677${city.name}\uFF01`, "battle");
        events.push({ type: "cityCapture", text: city.name });
        if (prevFaction) checkFactionAlive(state, prevFaction);
      } else if (winnerSide === "defender") {
        city.troops = Math.max(200, Math.round(battle.defender.troops));
        city.defense = Math.max(0, city.defense - 5);
        addLog(state, `${city.name}\u5B88\u4F4F\u4E86${battle.attacker.faction}\u8ECD\u7684\u9032\u653B`, "battle");
      }
    } else {
      if (winnerSide === "attacker") {
        addLog(state, `${winner.faction}\u8ECD\u65BC\u91CE\u6230\u64CA\u7834${loser.faction}\u8ECD`, "battle");
      } else {
        addLog(state, `${winner.faction}\u8ECD\u64CA\u9000${loser.faction}\u8ECD`, "battle");
      }
    }
    for (const oid of [...battle.attacker.officers, ...battle.defender.officers]) {
      const o = state.officers[oid];
      if (o && o.status === "active") {
        o.stamina = Math.max(1, o.stamina - Math.round(o.maxStamina * (0.15 + rand(state) * 0.2)));
        if (o.stamina <= 1) o.status = "wounded";
      }
    }
    const involved = /* @__PURE__ */ new Set([...battle.attacker.officers, ...battle.defender.officers]);
    for (const army of state.armies) {
      if (army.state === "destroyed") continue;
      if (!army.officerIds.some((id) => involved.has(id))) continue;
      const won = army.faction === battle.winner;
      if (!won) {
        army.state = "destroyed";
        continue;
      }
      if (battle.cityId && winnerSide === "attacker") {
        const city = state.cities[battle.cityId];
        if (city && city.faction === army.faction) {
          city.troops += Math.round(army.troops * 0.4);
          for (const id of army.officerIds) {
            const o = state.officers[id];
            if (o && o.status === "active") addOfficerToCity(state, city, id);
          }
          army.state = "destroyed";
        } else army.state = "idle";
      } else {
        army.state = "idle";
      }
    }
    state.flags.activeBattle = null;
    sanitizeState(state);
    checkGameEnd(state);
    return events;
  }
  function checkFactionAlive(state, faction) {
    const f = state.factions[faction];
    if (!f || !f.isAlive) return;
    const cities = Object.values(state.cities).filter((c) => c.faction === faction);
    if (!cities.length) {
      f.isAlive = false;
      for (const o of Object.values(state.officers)) {
        if (o.faction !== faction) continue;
        const home = cityById(state, o.city) ?? Object.values(state.cities)[0];
        o.faction = null;
        o.city = home ? home.id : null;
        o.loyalty = 45;
      }
      addLog(state, `${faction}\u52E2\u529B\u6EC5\u4EA1`, "bad");
    }
  }
  function cityById(state, id) {
    return id != null ? state.cities[id] : void 0;
  }
  function checkGameEnd(state) {
    const playerCities2 = Object.values(state.cities).filter((c) => c.faction === state.playerFaction);
    const playerFaction2 = state.factions[state.playerFaction];
    if (!playerFaction2) return;
    if (playerCities2.length === 0 || !playerFaction2.isAlive) {
      state.flags.gameOver = "defeat";
      addLog(state, "\u5927\u52E2\u5DF2\u53BB\u2026\u2026", "bad");
    } else if (playerCities2.length === 40) {
      state.flags.gameOver = "victory";
      state.flags.endingTier = computeEndingTier(state);
      addLog(state, "\u5929\u4E0B\u7D71\u4E00\uFF01", "good");
    }
  }
  function computeEndingTier(state) {
    const cities = Object.values(state.cities);
    const avgOrder = cities.reduce((s, c) => s + c.publicOrder, 0) / cities.length;
    const officers = Object.values(state.officers).filter((o) => o.faction === state.playerFaction);
    const avgLoyalty = officers.length ? officers.reduce((s, o) => s + o.loyalty, 0) / officers.length : 0;
    const score = avgOrder + avgLoyalty + (state.factions[state.playerFaction]?.reputation ?? 60);
    if (score >= 260) return 1;
    if (score >= 200) return 2;
    return 3;
  }

  // app/src/engine/march.ts
  function normPoint(p) {
    const fx = Math.abs(p.x) <= 1.5001 ? p.x * 1e3 : p.x;
    const fy = Math.abs(p.y) <= 1.5001 ? p.y * 1e3 : p.y;
    return { x: fx, y: fy };
  }
  function armiesOf(state, faction) {
    return state.armies.filter((a) => a.faction === faction && a.state !== "destroyed");
  }
  function armyMovementBudget(state, army) {
    const os = army.officerIds.map((id) => state.officers[id]).filter(Boolean);
    const avgLevel = os.length ? os.reduce((s, o) => s + o.level, 0) / os.length : 3;
    return 130 + avgLevel * 6;
  }
  function pathLength(path) {
    let len = 0;
    for (let i = 1; i < path.length; i++) len += Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y);
    return len;
  }
  function pointAt(path, dist) {
    let rem = dist;
    for (let i = 1; i < path.length; i++) {
      const seg = Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y);
      if (rem <= seg && seg > 0) {
        const t = rem / seg;
        return { x: path[i - 1].x + (path[i].x - path[i - 1].x) * t, y: path[i - 1].y + (path[i].y - path[i - 1].y) * t };
      }
      rem -= seg;
    }
    return path.length ? path[path.length - 1] : null;
  }
  function dispatchArmy(state, req) {
    const city = state.cities[req.cityId];
    if (!city) return { ok: false, message: "\u57CE\u6C60\u4E0D\u5B58\u5728", events: [] };
    if (city.faction !== state.playerFaction) return { ok: false, message: "\u53EA\u80FD\u5F9E\u5DF1\u65B9\u57CE\u6C60\u51FA\u9663", events: [] };
    if (state.phase !== "march") return { ok: false, message: "\u7576\u524D\u975E\u884C\u8ECD\u6708", events: [] };
    if (!req.officerIds.length) return { ok: false, message: "\u9700\u9078\u64C7\u81F3\u5C11\u4E00\u540D\u6B66\u5C07", events: [] };
    for (const id of req.officerIds) {
      const o = state.officers[id];
      if (!o || o.faction !== state.playerFaction || o.city !== city.id || o.status !== "active") return { ok: false, message: "\u6B66\u5C07\u4E0D\u53EF\u51FA\u9663", events: [] };
    }
    if (req.troops < 100 || req.troops > city.troops) return { ok: false, message: "\u5175\u529B\u4E0D\u8DB3", events: [] };
    const cap = req.officerIds.reduce((sum, id) => sum + troopCapacity(state.officers[id]), 0);
    if (req.troops > cap) return { ok: false, message: `\u8D85\u51FA\u7D71\u7387\u4E0A\u9650\uFF08${cap}\uFF09`, events: [] };
    const used = armiesOf(state, state.playerFaction).length;
    if (used >= 4) return { ok: false, message: "\u672C\u6708\u51FA\u9663\u90E8\u968A\u5DF2\u9054\u4E0A\u9650\uFF084\uFF09", events: [] };
    const gold = Math.min(city.gold, Math.max(0, req.gold | 0));
    const rice = Math.min(city.rice, Math.max(0, req.rice | 0));
    city.troops -= req.troops;
    city.gold -= gold;
    city.rice -= rice;
    for (const id of req.officerIds) {
      city.officers = city.officers.filter((i) => i !== id);
      const o = state.officers[id];
      o.city = null;
      o.troops = Math.round(req.troops / req.officerIds.length);
    }
    if (city.governor != null && req.officerIds.includes(city.governor)) city.governor = city.officers[0] ?? null;
    const path = [{ x: city.x, y: city.y }, ...req.path.map(normPoint)];
    const army = {
      id: "a" + (state.armies.length + 1) + "_" + state.turn,
      faction: state.playerFaction,
      officerIds: [...req.officerIds],
      troops: req.troops,
      gold,
      rice,
      x: city.x,
      y: city.y,
      fromCity: city.id,
      targetCity: req.targetCity ?? null,
      path,
      pathIndex: 1,
      movement: armyMovementBudget(state, { officerIds: req.officerIds }),
      state: "marching",
      supplyDays: Math.round((rice || 0) / Math.max(1, req.troops / 800))
    };
    state.armies.push(army);
    addLog(state, `${state.officers[req.officerIds[0]].name} \u7387 ${req.troops} \u5175\u81EA ${city.name} \u51FA\u9663`, "info");
    const events = moveArmy(state, army);
    return { ok: true, message: "\u51FA\u9663", events, army };
  }
  function moveArmy(state, army) {
    const events = [];
    const total = pathLength(army.path);
    const start = distanceAlong(army.path, army.x, army.y);
    let remain = army.movement;
    while (remain > 3) {
      const target = pointAt(army.path, start + remain);
      if (!target) {
        army.state = "idle";
        break;
      }
      const step = Math.min(remain, 12);
      const cur = pointAt(army.path, start + (army.movement - remain) + step);
      if (!cur) break;
      army.x = cur.x;
      army.y = cur.y;
      remain -= step;
      const ev = contactAt(state, army);
      if (ev) {
        events.push(ev);
        break;
      }
      const distTotal = distanceAlong(army.path, cur.x, cur.y);
      if (distTotal >= total - 2) {
        army.state = "idle";
        break;
      }
    }
    if (army.state !== "battle") army.state = remain > 3 ? "idle" : "marching";
    return events;
  }
  function distanceAlong(path, x, y) {
    let best = 0, bestD = Infinity, acc = 0;
    for (let i = 1; i < path.length; i++) {
      const seg = Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y);
      if (seg > 0) {
        const t = Math.max(0, Math.min(1, ((x - path[i - 1].x) * (path[i].x - path[i - 1].x) + (y - path[i - 1].y) * (path[i].y - path[i - 1].y)) / (seg * seg)));
        const px = path[i - 1].x + (path[i].x - path[i - 1].x) * t;
        const py = path[i - 1].y + (path[i].y - path[i - 1].y) * t;
        const d = Math.hypot(px - x, py - y);
        if (d < bestD - 1e-3) {
          bestD = d;
          best = acc + seg * t;
        }
      }
      acc += seg;
    }
    return best;
  }
  function contactAt(state, army) {
    for (const other of state.armies) {
      if (other.state === "destroyed" || other.faction === army.faction) continue;
      if (Math.hypot(other.x - army.x, other.y - army.y) < 14) {
        const battle = createBattle(
          state,
          { faction: army.faction, officerIds: army.officerIds, troops: army.troops, morale: 70, isAttacker: true },
          { faction: other.faction, officerIds: other.officerIds, troops: other.troops, morale: 70, isAttacker: false },
          "plain"
        );
        army.state = "battle";
        other.state = "battle";
        addLog(state, `${army.faction}\u8ECD\u8207${other.faction}\u8ECD\u65BC\u91CE\u5916\u4EA4\u92D2\uFF01`, "battle");
        return { type: "battle", data: { battleId: battle.id, terrain: "plain" } };
      }
    }
    for (const city of Object.values(state.cities)) {
      const d = Math.hypot(city.x - army.x, city.y - army.y);
      if (d < 10) {
        if (!city.faction) {
          city.faction = army.faction;
          city.troops = Math.max(300, Math.round(army.troops * 0.3));
          city.governor = army.officerIds[0];
          for (const id of army.officerIds) addOfficerToCity(state, city, id);
          army.state = "destroyed";
          addLog(state, `${army.faction}\u8ECD\u9032\u4F54\u7A7A\u57CE ${city.name}`, "good");
          return { type: "cityCapture", text: city.name };
        }
        if (city.faction !== army.faction) {
          const battle = createBattle(
            state,
            { faction: army.faction, officerIds: army.officerIds, troops: army.troops, morale: 70, isAttacker: true },
            { faction: city.faction, officerIds: [...city.officers], troops: Math.max(300, city.troops), morale: city.morale, isAttacker: false, cityId: city.id },
            "city",
            city.id
          );
          army.state = "battle";
          addLog(state, `${army.faction}\u8ECD\u5175\u81E8 ${city.name} \u57CE\u4E0B\uFF01`, "battle");
          return { type: "battle", data: { battleId: battle.id, terrain: "city", cityId: city.id } };
        }
        army.state = "idle";
        return null;
      }
    }
    return null;
  }
  function continueArmies(state, faction) {
    const events = [];
    for (const army of armiesOf(state, faction)) {
      if (getActiveBattle(state)) break;
      if (army.state === "idle" || army.state === "marching") {
        army.state = "marching";
        army.movement = armyMovementBudget(state, army);
        events.push(...moveArmy(state, army));
      }
    }
    return events;
  }
  function supplyArmies(state) {
    for (const army of state.armies) {
      if (army.state === "destroyed") continue;
      const need = Math.round((army.troops / 100 + army.officerIds.length) * 15);
      if (army.rice >= need) army.rice -= need;
      else {
        army.rice = 0;
        army.troops = Math.max(0, Math.round(army.troops * 0.85));
        for (const id of army.officerIds) {
          const o = state.officers[id];
          if (o) {
            o.stamina = Math.max(1, o.stamina - 8);
            if (o.stamina <= 1) o.status = "wounded";
          }
        }
        if (army.troops <= 0) army.state = "destroyed";
      }
    }
  }
  function ownArmy(state, armyId) {
    const army = state.armies.find((a) => a.id === armyId);
    if (!army) return null;
    if (army.faction !== state.playerFaction) return null;
    if (army.state === "destroyed") return null;
    return army;
  }
  function nearestOwnCity(state, x, y, exceptCity) {
    let best = null;
    let bestD = Infinity;
    for (const c of Object.values(state.cities)) {
      if (c.faction !== state.playerFaction) continue;
      if (exceptCity != null && c.id === exceptCity) continue;
      const d = Math.hypot(c.x - x, c.y - y);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    return best;
  }
  function holdArmy(state, armyId) {
    const army = ownArmy(state, armyId);
    if (!army) return { ok: false, message: "\u90E8\u968A\u4E0D\u5B58\u5728" };
    if (army.state === "battle") return { ok: false, message: "\u4EA4\u6230\u4E2D\u7684\u90E8\u968A\u7121\u6CD5\u4E0B\u4EE4" };
    army.state = "hold";
    army.movement = 0;
    const lead = state.officers[army.officerIds[0]];
    addLog(state, `${lead ? lead.name : "\u90E8\u968A"} \u5949\u547D\u539F\u5730\u5F85\u547D`, "info");
    return { ok: true, message: "\u5DF2\u4E0B\u4EE4\uFF1A\u539F\u5730\u5F85\u547D", army };
  }
  function resumeArmy(state, armyId) {
    const army = ownArmy(state, armyId);
    if (!army) return { ok: false, message: "\u90E8\u968A\u4E0D\u5B58\u5728" };
    if (army.state === "battle") return { ok: false, message: "\u4EA4\u6230\u4E2D\u7684\u90E8\u968A\u7121\u6CD5\u4E0B\u4EE4" };
    if (!army.path || army.path.length < 2) return { ok: false, message: "\u6B64\u90E8\u968A\u5C1A\u7121\u884C\u8ECD\u8DEF\u7DDA" };
    army.state = "marching";
    const lead = state.officers[army.officerIds[0]];
    addLog(state, `${lead ? lead.name : "\u90E8\u968A"} \u7E7C\u7E8C\u884C\u8ECD`, "info");
    return { ok: true, message: "\u5DF2\u4E0B\u4EE4\uFF1A\u7E7C\u7E8C\u884C\u8ECD", army };
  }
  function orderArmyMove(state, armyId, dest) {
    const army = ownArmy(state, armyId);
    if (!army) return { ok: false, message: "\u90E8\u968A\u4E0D\u5B58\u5728" };
    if (army.state === "battle") return { ok: false, message: "\u4EA4\u6230\u4E2D\u7684\u90E8\u968A\u7121\u6CD5\u4E0B\u4EE4" };
    let tx = dest.x, ty = dest.y;
    let targetCity = dest.cityId ?? null;
    if (targetCity != null) {
      const c = state.cities[targetCity];
      if (!c) return { ok: false, message: "\u76EE\u7684\u5730\u57CE\u6C60\u4E0D\u5B58\u5728" };
      tx = c.x;
      ty = c.y;
    }
    if (tx == null || ty == null) return { ok: false, message: "\u76EE\u7684\u5730\u7121\u6548" };
    let plan = [];
    if (dest.path && dest.path.length > 1) {
      plan = dest.path.map(normPoint);
      while (plan.length > 1 && Math.hypot(plan[0].x - army.x, plan[0].y - army.y) < 0.5) plan.shift();
    }
    army.path = plan.length ? [{ x: army.x, y: army.y }, ...plan] : [{ x: army.x, y: army.y }, { x: tx, y: ty }];
    army.pathIndex = 1;
    army.targetCity = targetCity;
    army.state = "marching";
    const lead = state.officers[army.officerIds[0]];
    const destName = targetCity != null ? state.cities[targetCity].name : "\u6307\u5B9A\u5730\u9EDE";
    addLog(state, `${lead ? lead.name : "\u90E8\u968A"} \u6539\u5411 ${destName} \u884C\u8ECD`, "info");
    return { ok: true, message: `\u5DF2\u4E0B\u4EE4\uFF1A\u524D\u5F80 ${destName}`, army };
  }
  function orderArmyReturn(state, armyId, cityId, path) {
    const army = ownArmy(state, armyId);
    if (!army) return { ok: false, message: "\u90E8\u968A\u4E0D\u5B58\u5728" };
    if (army.state === "battle") return { ok: false, message: "\u4EA4\u6230\u4E2D\u7684\u90E8\u968A\u7121\u6CD5\u4E0B\u4EE4" };
    let home = null;
    if (cityId != null) {
      const c = state.cities[cityId];
      if (c && c.faction === state.playerFaction) home = c;
    }
    if (!home) {
      const from = state.cities[army.fromCity];
      home = from && from.faction === state.playerFaction ? from : nearestOwnCity(state, army.x, army.y);
    }
    if (!home) return { ok: false, message: "\u6C92\u6709\u53EF\u8FD4\u56DE\u7684\u5DF1\u65B9\u57CE\u6C60" };
    let plan2 = [];
    if (path && path.length > 1) {
      plan2 = path.map(normPoint);
      while (plan2.length > 1 && Math.hypot(plan2[0].x - army.x, plan2[0].y - army.y) < 0.5) plan2.shift();
    }
    army.path = plan2.length ? [{ x: army.x, y: army.y }, ...plan2] : [{ x: army.x, y: army.y }, { x: home.x, y: home.y }];
    army.pathIndex = 1;
    army.targetCity = home.id;
    army.state = "marching";
    const lead = state.officers[army.officerIds[0]];
    addLog(state, `${lead ? lead.name : "\u90E8\u968A"} \u5949\u547D\u8FD4\u56DE ${home.name}`, "info");
    return { ok: true, message: `\u5DF2\u4E0B\u4EE4\uFF1A\u8FD4\u56DE ${home.name}`, army };
  }

  // app/src/engine/ai.ts
  function pickOfficers(state, city, n) {
    return city.officers.map((id) => state.officers[id]).filter((o) => o && o.status === "active").sort((a, b) => b.stats.might + b.stats.intellect - (a.stats.might + a.stats.intellect)).slice(0, n);
  }
  function aiDomesticTurn(state) {
    const events = [];
    const diff = aiConfigOf(state);
    for (const faction of Object.values(state.factions)) {
      if (!faction.isAlive || faction.isPlayer) continue;
      const cities = citiesOf(state, faction.name);
      for (const city of cities) {
        if (rand(state) > 0.85) continue;
        const officers = city.officers.map((id) => state.officers[id]).filter((o) => o && o.status === "active" && !state.spentOfficers.includes(o.id));
        if (!officers.length) continue;
        const officer = officers[randInt(state, 0, officers.length - 1)];
        const actions = [];
        if (city.gold > 1500) actions.push({ cmd: "develop" });
        if (city.gold > 1e3) actions.push({ cmd: "recruit", amount: Math.min(city.gold, 800) });
        if (city.troops > 2500) actions.push({ cmd: "train" });
        if (city.publicOrder < 60) actions.push({ cmd: "welfare" });
        if (city.defense < 50 && city.gold > 500) actions.push({ cmd: "defend" });
        const act = actions[randInt(state, 0, Math.max(0, actions.length - 1))];
        if (!act) continue;
        const res = applyCommand(state, { command: act.cmd, cityId: city.id, officerId: officer.id, faction: faction.name, amount: act.amount, targetCity: act.targetCity });
        if (!res.ok && city.gold > 800) {
          applyCommand(state, { command: "develop", cityId: city.id, officerId: officer.id, faction: faction.name });
        }
      }
    }
    return events;
  }
  function nearestTarget(state, from, faction, aggression) {
    const options = Object.values(state.cities).filter((c) => c.faction !== faction);
    if (!options.length) return null;
    let best = null, bestScore = Infinity;
    for (const c of options) {
      const d = Math.hypot(c.x - from.x, c.y - from.y);
      if (d > 340) continue;
      const strength = c.faction ? c.troops + c.defense * 40 : 400;
      const score = d + strength * 0.35 * (1.2 - aggression);
      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return best;
  }
  function aiMarchTurn(state) {
    const events = [];
    const diff = aiConfigOf(state);
    for (const faction of Object.values(state.factions)) {
      if (!faction.isAlive || faction.isPlayer) continue;
      if (getActiveBattle(state)) break;
      const cities = citiesOf(state, faction.name).filter((c) => c.troops > 2200 && c.officers.length > 0);
      if (!cities.length) continue;
      if (rand(state) > 0.3 + diff.aggression * 0.65) continue;
      const from = cities[randInt(state, 0, cities.length - 1)];
      const target = nearestTarget(state, from, faction.name, diff.aggression);
      if (!target) continue;
      const officers = pickOfficers(state, from, Math.min(2, from.officers.length));
      if (!officers.length) continue;
      const troops = Math.round(Math.min(from.troops * 0.7, 9e3) * Math.min(1.25, diff.combat));
      if (troops < 800) continue;
      from.troops -= troops;
      for (const o of officers) {
        from.officers = from.officers.filter((id) => id !== o.id);
        o.city = null;
      }
      const army = {
        id: "ai" + state.turn + "_" + faction.name + "_" + from.id + "_" + randInt(state, 1, 9999),
        faction: faction.name,
        officerIds: officers.map((o) => o.id),
        troops,
        gold: 0,
        rice: Math.round(from.rice * 0.2),
        x: from.x,
        y: from.y,
        fromCity: from.id,
        targetCity: target.id,
        path: [{ x: from.x, y: from.y }, { x: target.x, y: target.y }],
        pathIndex: 1,
        movement: 0,
        state: "marching",
        supplyDays: 30
      };
      from.rice -= army.rice;
      army.movement = armyMovementBudget(state, army);
      state.armies.push(army);
      const evs = moveArmy(state, army);
      events.push(...evs);
      addLog(state, `${faction.name}\u8ECD\u81EA${from.name}\u51FA\u9663\uFF0C\u5175\u92D2\u76F4\u6307${target.name}`, "info");
      const battle = getActiveBattle(state);
      if (battle) {
        autoResolve(state, battle);
        events.push(...settleBattle(state, battle));
        if (army.state === "battle") army.state = "idle";
        checkGameEnd(state);
      }
    }
    return events;
  }

  // app/src/engine/economy.ts
  function monthlyUpkeep(state) {
    for (const city of Object.values(state.cities)) {
      const officers = city.officers.map((id) => state.officers[id]).filter(Boolean);
      const eat = Math.round(city.troops / 450 + officers.length * 2);
      if (city.rice >= eat) city.rice -= eat;
      else {
        city.rice = 0;
        city.troops = Math.max(0, Math.round(city.troops * 0.93));
        city.morale = Math.max(10, city.morale - 3);
        addLog(state, `${city.name}\u5175\u7CE7\u4E0D\u8DB3\uFF0C\u58EB\u5352\u9003\u6563`, "bad");
      }
      if (city.taxRate > 50) city.publicOrder = Math.max(0, city.publicOrder - 1);
      else if (city.taxRate <= 40) city.publicOrder = Math.min(100, city.publicOrder + 0.5);
    }
    supplyArmies(state);
    for (const o of Object.values(state.officers)) {
      if (o.status === "wounded") {
        o.stamina = Math.min(o.maxStamina, o.stamina + Math.round(o.maxStamina * 0.3) + 6);
        if (o.stamina >= Math.round(o.maxStamina * 0.6)) {
          o.status = "active";
          o.stamina = Math.max(o.stamina, Math.round(o.maxStamina * 0.6));
        }
      } else if (o.status === "active" && o.stamina < o.maxStamina) {
        o.stamina = Math.min(o.maxStamina, o.stamina + Math.max(1, Math.round(o.maxStamina * 0.05)));
      }
    }
  }
  function collectIncome(state) {
    const events = [];
    let gold = 0, rice = 0;
    const ai = aiConfigOf(state);
    for (const city of Object.values(state.cities)) {
      const mult = city.faction && city.faction !== state.playerFaction ? ai.economy : 1;
      if (state.month === 4) {
        const g = Math.round((city.production * 22 * (city.taxRate / 100) + city.population / 2600) * mult);
        city.gold += g;
        gold += g;
      }
      if (state.month === 10) {
        const r = Math.round((city.production * 30 + city.population / 1600) * mult);
        city.rice += r;
        rice += r;
      }
    }
    if (ai.economy !== 1) {
      for (const city of Object.values(state.cities)) {
        if (!city.faction || city.faction === state.playerFaction) continue;
        if (ai.economy > 1) city.gold += Math.round(city.production * (ai.economy - 1) * 2.2);
      }
    }
    if (state.month === 4 && gold > 0) {
      addLog(state, `\u56DB\u6708\u5FB5\u7A05\uFF1A\u5168\u570B\u5165\u91D1 ${gold}`, "good");
      events.push({ type: "toast", text: `\u56DB\u6708\u5FB5\u7A05\uFF1A\u91D1 +${gold}`, tone: "good" });
    }
    if (state.month === 10 && rice > 0) {
      addLog(state, `\u5341\u6708\u79CB\u6536\uFF1A\u5168\u570B\u5165\u7C73 ${rice}`, "good");
      events.push({ type: "toast", text: `\u5341\u6708\u79CB\u6536\uFF1A\u7C73 +${rice}`, tone: "good" });
    }
    return events;
  }
  function advanceMonth(state) {
    const events = [];
    state.month++;
    if (state.month > 12) {
      state.month = 1;
      state.year++;
    }
    state.turn++;
    state.spentOfficers = [];
    state.flags.monthCategory = null;
    state.flags.monthCategoryByFaction = {};
    state.domesticDone = false;
    state.marchDone = false;
    state.phase = state.month % 2 === 1 ? "domestic" : "march";
    monthlyUpkeep(state);
    const incomeEvents = collectIncome(state);
    events.push(...incomeEvents);
    if (state.month === 1) {
      for (const o of Object.values(state.officers)) {
        if (o.faction && o.status === "active") {
          if (o.loyalty < 50) o.loyalty = Math.min(100, o.loyalty + 3);
          else if (o.loyalty > 90) o.loyalty = Math.max(60, o.loyalty - 1);
        }
      }
    }
    for (const army of state.armies) {
      if (army.state === "destroyed") continue;
      if (!army.officerIds.some((id) => state.officers[id]?.status === "active")) {
        army.state = "destroyed";
        continue;
      }
      if (army.state === "idle" || army.state === "hold") {
        const home = Object.values(state.cities).find((c) => c.faction === army.faction && Math.hypot(c.x - army.x, c.y - army.y) < 12);
        if (home && army.state === "idle") {
          home.troops += Math.round(army.troops * 0.9);
          home.rice += army.rice;
          for (const id of army.officerIds) {
            const o = state.officers[id];
            if (o && o.status === "active") addOfficerToCity(state, home, id);
            if (o) o.troops = 0;
          }
          army.state = "destroyed";
        }
      }
    }
    state.armies = state.armies.filter((a) => a.state !== "destroyed");
    sanitizeState(state);
    state.unification = unificationScore(state);
    addLog(state, `${state.year}\u5E74 ${state.month}\u6708`, "info");
    events.push({ type: "monthChange", text: `${state.year}\u5E74${state.month}\u6708`, data: { phase: state.phase } });
    if (state.phase === "march") {
      const evs = continueArmies(state, state.playerFaction);
      events.push(...evs);
    }
    checkGameEnd(state);
    return events;
  }
  function finishDomesticPhase(state) {
    if (state.phase !== "domestic") return [];
    const events = [];
    events.push(...aiDomesticTurn(state));
    state.domesticDone = true;
    events.push(...advanceMonth(state));
    return events;
  }
  function finishMarchPhase(state) {
    if (state.phase !== "march") return [];
    const events = [];
    events.push(...aiMarchTurn(state));
    state.marchDone = true;
    events.push(...advanceMonth(state));
    return events;
  }
  function unificationScore(state) {
    const cities = Object.values(state.cities);
    const owned = cities.filter((c) => c.faction === state.playerFaction);
    const order = cities.reduce((s, c) => s + c.publicOrder, 0) / Math.max(1, cities.length);
    return Math.round(owned.length * 2 + order + owned.reduce((s, c) => s + c.production, 0) / 8);
  }

  // app/src/engine/duel.ts
  function getActiveDuel(state) {
    return state.flags.activeDuel ?? null;
  }
  function officerCombatValue(state, oid) {
    const o = state.officers[oid];
    if (!o) return 50;
    const w = WEAPONS[o.weapon] ?? WEAPONS["\u7C21\u93A7"];
    return o.stats.might * 2 + o.stats.stamina * 0.6 + o.level * 8 + w.attack * 0.8;
  }
  function offerDuel(state, side = "attacker") {
    const battle = getActiveBattle(state);
    if (!battle) return null;
    const me = battle[side];
    const foe = battle[side === "attacker" ? "defender" : "attacker"];
    const pick = (ids) => ids.filter((id) => state.officers[id]?.status === "active").sort((a2, b) => officerCombatValue(state, b) - officerCombatValue(state, a2))[0];
    const a = pick(me.officers), d = pick(foe.officers);
    if (!a || !d) return null;
    const oa = state.officers[a], od = state.officers[d];
    const duel = {
      attackerOfficer: a,
      defenderOfficer: d,
      attackerHp: oa?.maxStamina ?? 80,
      defenderHp: od?.maxStamina ?? 80,
      round: 1,
      log: [`${me.faction}${oa?.name} \u9663\u524D\u53EB\u9663\uFF0C${foe.faction}${od?.name} \u62CD\u99AC\u8FCE\u6230\uFF01`],
      finished: false,
      manual: true
    };
    state.flags.activeDuel = duel;
    state.flags.duelSide = side;
    return duel;
  }
  function duelChoose(state, attackLevel) {
    const duel = getActiveDuel(state);
    if (!duel || duel.finished) return { log: [], finished: true };
    const oa = state.officers[duel.attackerOfficer], od = state.officers[duel.defenderOfficer];
    if (!oa || !od) return { log: [], finished: true };
    const aiChoice = randInt(state, 0, 2);
    const names = ["\u4E0B\u6BB5", "\u4E2D\u6BB5", "\u4E0A\u6BB5"];
    const hitChance = [0.85, 0.7, 0.55][attackLevel];
    const baseDmg = [0.06, 0.1, 0.15][attackLevel];
    const logs = [`\u7B2C${duel.round}\u5408\uFF1A${oa.name}\u4F7F\u51FA${names[attackLevel]}\u653B\u64CA\uFF08\u6575\u7528${names[aiChoice]}\uFF09`];
    const wA = WEAPONS[oa.weapon] ?? WEAPONS["\u7C21\u93A7"];
    const wD = WEAPONS[od.weapon] ?? WEAPONS["\u7C21\u93A7"];
    const powerA = officerCombatValue(state, oa.id) + wA.attack * 0.5;
    const powerD = officerCombatValue(state, od.id) + wD.attack * 0.5;
    if (rand(state) < hitChance) {
      const dmg = Math.round(duel.defenderHp * baseDmg * (0.75 + rand(state) * 0.5) * Math.min(1.5, powerA / Math.max(1, powerD)));
      duel.defenderHp = Math.max(0, duel.defenderHp - dmg);
      logs.push(`${oa.name} \u4E00\u64CA\u547D\u4E2D\uFF0C${od.name} \u9AD4\u529B -${dmg}`);
    } else logs.push(`${oa.name} \u4E00\u64CA\u843D\u7A7A\uFF01`);
    const counterChance = [0.7, 0.55, 0.35][aiChoice];
    if (rand(state) < counterChance) {
      const dmg = Math.round(duel.attackerHp * [0.05, 0.08, 0.12][aiChoice] * (0.7 + rand(state) * 0.5) * Math.min(1.5, powerD / Math.max(1, powerA)));
      duel.attackerHp = Math.max(0, duel.attackerHp - dmg);
      logs.push(`${od.name} \u53CD\u64CA\u5F97\u624B\uFF0C${oa.name} \u9AD4\u529B -${dmg}`);
    } else logs.push(`${od.name} \u53CD\u64CA\u88AB\u9583\u907F`);
    duel.round++;
    if (duel.attackerHp <= 0 || duel.defenderHp <= 0 || duel.round > 5) {
      duel.finished = true;
      duel.winner = duel.attackerHp === duel.defenderHp ? powerA >= powerD ? oa.id : od.id : duel.attackerHp > duel.defenderHp ? oa.id : od.id;
      logs.push(duel.winner === oa.id ? `${oa.name} \u52DD\u51FA\uFF01` : `${od.name} \u52DD\u51FA\uFF01`);
    }
    duel.log.push(...logs);
    return { log: logs, finished: duel.finished };
  }
  function duelAuto(state) {
    const duel = getActiveDuel(state);
    if (!duel) return null;
    duel.manual = false;
    while (!duel.finished) {
      duelChoose(state, randInt(state, 0, 2));
      if (duel.round > 6) break;
    }
    if (!duel.finished) {
      duel.finished = true;
      duel.winner = duel.attackerHp >= duel.defenderHp ? duel.attackerOfficer : duel.defenderOfficer;
    }
    return duel;
  }
  function settleDuel(state) {
    const duel = getActiveDuel(state);
    const events = [];
    if (!duel || !duel.winner) return events;
    const battle = getActiveBattle(state);
    const side = state.flags.duelSide ?? "attacker";
    const winnerIsAttacker = duel.winner === duel.attackerOfficer;
    const winnerSide = winnerIsAttacker ? side : side === "attacker" ? "defender" : "attacker";
    if (battle) duelModifier(state, battle, winnerSide, winnerSide);
    const loserId = duel.winner === duel.attackerOfficer ? duel.defenderOfficer : duel.attackerOfficer;
    const loser = state.officers[loserId];
    if (loser) {
      if (rand(state) < 0.3) {
        loser.status = "dead";
        addLog(state, `${loser.name} \u9663\u524D\u843D\u99AC\u8EAB\u4EA1`, "battle");
        const b = battle;
        if (b) {
          if (b.attacker.officers.includes(loserId)) b.attacker.officers = b.attacker.officers.filter((i) => i !== loserId);
          if (b.defender.officers.includes(loserId)) b.defender.officers = b.defender.officers.filter((i) => i !== loserId);
        }
        events.push({ type: "officerDeath", text: loser.name });
      } else {
        loser.stamina = Math.max(1, Math.round(loser.maxStamina * 0.3));
        loser.status = "wounded";
        addLog(state, `${loser.name} \u8CA0\u50B7\u6557\u9000`, "battle");
      }
    }
    state.flags.activeDuel = null;
    return events;
  }

  // app/src/engine/index.ts
  function commandSpecs() {
    return COMMANDS.map((c) => ({ id: c.id, category: c.category, name: c.name, description: c.description, target: c.target, cost: c.cost }));
  }
  function currentBattle(state) {
    return getActiveBattle(state);
  }
  function currentDuel(state) {
    return getActiveDuel(state);
  }
  function previewPath(_state, fromCity, to) {
    return [{ x: to.x, y: to.y }];
  }
  function monthCategory(state, faction) {
    const map = state.flags.monthCategoryByFaction || {};
    return map[faction ?? state.playerFaction] ?? null;
  }
  function setMonthCategory(state, c, faction) {
    const flags = state.flags;
    flags.monthCategoryByFaction = flags.monthCategoryByFaction || {};
    flags.monthCategoryByFaction[faction ?? state.playerFaction] = c;
  }
  function availableArmies(state) {
    return Math.max(0, 4 - armiesOf(state, state.playerFaction).length);
  }
  function gameOver(state) {
    const flags = state.flags;
    if (flags.gameOver === "victory") return { over: true, kind: "victory", tier: flags.endingTier ?? computeEndingTier(state) };
    if (flags.gameOver === "defeat") return { over: true, kind: "defeat" };
    return { over: false };
  }

  // app/src/ui/engineBridge.ts
  var E = engine_exports;
  function hasEngine(name) {
    return typeof E[name] === "function";
  }
  var CATEGORY_META = {
    domestic: { name: "\u5167\u653F", desc: "\u5BCC\u570B\u5F37\u5175\uFF0C\u6CBB\u6C11\u7A4D\u7CE7", icon: "\u653F" },
    diplomacy: { name: "\u5916\u4EA4", desc: "\u5408\u7E31\u9023\u6A6B\uFF0C\u9060\u4EA4\u8FD1\u653B", icon: "\u4EA4" },
    military: { name: "\u8ECD\u4E8B", desc: "\u5FB5\u5175\u7DF4\u6B66\uFF0C\u6574\u8ECD\u7D93\u6B66", icon: "\u6B66" }
  };
  var FALLBACK_COMMANDS = [
    { id: "develop", category: "domestic", name: "\u958B\u767C", description: "\u6295\u5165\u91D1\u9322\u63D0\u5347\u7522\u696D\u503C\uFF0C\u6BCF\u5E74\u56DB\u6708\u7A05\u6536\u589E\u52A0\u3002\u77E5\u529B\u8D8A\u9AD8\u6210\u6548\u8D8A\u4F73\u3002", target: "none", costLabel: "\u91D1\uFF08\u81EA\u8A02\u9810\u7B97\uFF09", detail: "\u7522\u696D\u503C\u4E0A\u9650 999\u3002" },
    { id: "transfer", category: "domestic", name: "\u8ABF\u52D5", description: "\u5C07\u672C\u57CE\u6B66\u5C07\u8ABF\u5F80\u53E6\u4E00\u5EA7\u672C\u570B\u57CE\u6C60\u3002\u8CBB\u7528\u4F9D\u8DDD\u96E2\u8207\u6A5F\u52D5\u529B\u800C\u5B9A\u3002", target: "ownCity", costLabel: "\u91D1\uFF08\u4F9D\u8DDD\u96E2\uFF09" },
    { id: "intel", category: "domestic", name: "\u60C5\u5831", description: "\u67E5\u770B\u672C\u570B\u6216\u4ED6\u570B\u57CE\u6C60\u7684\u8A73\u7D30\u72C0\u614B\u3002\u4E0D\u6D88\u8017\u6B66\u5C07\u884C\u52D5\uFF0C\u6B21\u6578\u4E0D\u9650\u3002", target: "city", costLabel: "\u7121" },
    { id: "welfare", category: "domestic", name: "\u798F\u5229", description: "\u6295\u5165\u91D1\u9322\u63D0\u5347\u7D71\u6CBB\u5EA6\uFF0C\u5B89\u64AB\u6C11\u5FC3\u3002\u7D71\u6CBB\u5EA6\u4F4E\u65BC 70 \u6613\u751F\u53DB\u4E82\u3002", target: "none", costLabel: "\u91D1\uFF08\u81EA\u8A02\u9810\u7B97\uFF09", detail: "\u9023\u7E8C\u57F7\u884C\u53EF\u63D0\u5347\u64D4\u7576\u6B66\u5C07\u4E4B\u5FB3\u3002" },
    { id: "appoint", category: "domestic", name: "\u4EFB\u547D", description: "\u4EFB\u547D\u592A\u5B88\u3001\u8ECD\u5E2B\u6216\u6388\u4E88\u5B98\u4F4D\u3002\u8ECD\u5E2B\u9700\u77E5\u529B 100 \u4EE5\u4E0A\u3002", target: "ownOfficer", costLabel: "\u7121" },
    { id: "tax", category: "domestic", name: "\u7A05\u7387", description: "\u8A2D\u5B9A\u8A72\u57CE\u7A05\u7387\uFF080\uFF5E99\uFF09\uFF0C\u5F71\u97FF\u56DB\u6708\u7A05\u6536\u8207\u5341\u6708\u7C73\u6536\u3002\u7A05\u7387\u904E\u9AD8\u5C07\u964D\u4F4E\u7D71\u6CBB\u5EA6\u3002", target: "none", costLabel: "\u7121" },
    { id: "educate", category: "domestic", name: "\u6559\u80B2", description: "\u6295\u5165\u91D1\u9322\u63D0\u5347\u4E00\u540D\u6B66\u5C07\u7684\u5FE0\u8AA0\u5EA6\u3002\u4E00\u6B21\u53EA\u80FD\u6559\u80B2\u4E00\u4EBA\u3002", target: "ownOfficer", costLabel: "\u91D1\uFF08\u81EA\u8A02\uFF09" },
    { id: "transport", category: "domestic", name: "\u904B\u8F38", description: "\u5C07\u91D1\u6216\u7C73\u904B\u5F80\u672C\u570B\u53E6\u4E00\u5EA7\u57CE\u6C60\u3002\u8F38\u9001\u7576\u6708\u53EF\u884C\u8ECD\u8DDD\u96E2\u6703\u7E2E\u77ED\u3002", target: "ownCity", costLabel: "\u91D1\uFF0F\u7C73 1 \u842C" },
    { id: "alliance", category: "diplomacy", name: "\u540C\u76DF", description: "\u5411\u4ED6\u570B\u63D0\u8B70\u540C\u76DF\u3002\u53EF\u9078\u8CA2\u7269\u6216\u8AAC\u5F97\uFF1B\u6210\u529F\u5F8C\u5C0D\u65B9\u5168\u9818\u5730\u8207\u6211\u540C\u76DF\u3002", target: "enemyCity", costLabel: "\u91D1\uFF08\u8CA2\u7269\u6642\uFF09" },
    { id: "scheme", category: "diplomacy", name: "\u8A08\u7B56", description: "\u96E2\u9593\u3001\u6697\u6BBA\u6216\u706B\u8A08\u3002\u4F9D\u6575\u5C07\u667A\u529B\u8207\u6211\u65B9\u80FD\u529B\u5224\u5B9A\u6210\u6557\uFF0C\u5931\u6557\u6703\u640D\u5FB3\u3002", target: "targetCity", costLabel: "\u91D1\uFF08\u4F9D\u8A08\u7B56\uFF09" },
    { id: "diplomacyIntel", category: "diplomacy", name: "\u60C5\u5831", description: "\u67E5\u770B\u4ED6\u570B\u57CE\u6C60\u72C0\u614B\uFF0C\u4F5C\u70BA\u5916\u4EA4\u5224\u65B7\u4F9D\u64DA\u3002\u6B21\u6578\u4E0D\u9650\u3002", target: "enemyCity", costLabel: "\u7121" },
    { id: "borrow", category: "diplomacy", name: "\u501F\u6B3E", description: "\u5411\u540C\u76DF\u570B\u501F\u91D1\u3002\u6BCF\u6708\u8A08\u606F\uFF0C\u672A\u9084\u6E05\u524D\u4E0D\u5F97\u518D\u501F\u3002", target: "none", costLabel: "\u2014" },
    { id: "repay", category: "diplomacy", name: "\u9084\u6B3E", description: "\u511F\u9084\u540C\u76DF\u570B\u501F\u6B3E\u8207\u5229\u606F\u3002", target: "none", costLabel: "\u91D1" },
    { id: "recruit", category: "military", name: "\u5FB5\u5175", description: "\u4EE5 100 \u4EBA\u70BA\u55AE\u4F4D\u5FB5\u5175\uFF0C\u6BCF 100 \u4EBA\u9700 300 \u91D1\u3002\u5FB5\u5175\u6703\u6E1B\u5C11\u4EBA\u53E3\u3002", target: "ownOfficer", costLabel: "300 \u91D1\uFF0F100 \u4EBA" },
    { id: "weapons", category: "military", name: "\u6B66\u5668", description: "\u70BA\u6B66\u5C07\u8CFC\u8CB7\u6B66\u5668\uFF0C\u63D0\u5347\u653B\u64CA\u529B\u8207\u5FE0\u8AA0\u5EA6\u3002\u53EF\u8CB7\u5230\u7684\u6B66\u5668\u4F9D\u57CE\u6C60\u800C\u7570\u3002", target: "ownOfficer", costLabel: "\u91D1\uFF08\u4F9D\u6B66\u5668\uFF09" },
    { id: "militaryIntel", category: "military", name: "\u60C5\u5831", description: "\u67E5\u770B\u6575\u570B\u57CE\u6C60\u7684\u5175\u529B\u8207\u9632\u79A6\uFF0C\u4F5C\u70BA\u51FA\u5175\u4F9D\u64DA\u3002\u6B21\u6578\u4E0D\u9650\u3002", target: "enemyCity", costLabel: "\u7121" },
    { id: "talent", category: "military", name: "\u4EBA\u6750", description: "\u63A2\u7D22\u5728\u91CE\u6B66\u5C07\uFF0C\u6216\u62C9\u650F\u6575\u5C07\u3002\u62C9\u650F\u6210\u529F\u53EF\u7372\u5F97\u6575\u5C07\uFF0C\u751A\u81F3\u596A\u53D6\u5176\u57CE\u3002", target: "targetCity", costLabel: "\u91D1 200" },
    { id: "defend", category: "military", name: "\u9632\u885B", description: "\u6295\u5165\u9810\u7B97\u63D0\u5347\u57CE\u6C60\u9632\u79A6\u7387\u3002\u77E5\u529B\u8D8A\u9AD8\u6210\u6548\u8D8A\u4F73\u3002", target: "none", costLabel: "\u91D1\uFF08\u81EA\u8A02\u9810\u7B97\uFF09" },
    { id: "train", category: "military", name: "\u8A13\u7DF4", description: "\u63D0\u5347\u90E8\u968A\u58EB\u6C23\u3002\u8CBB\u7528\u70BA\u58EB\u5175\u6578 \xD7 0.1 \u91D1\uFF0C\u6BCF\u6B21\u58EB\u6C23\u7D04 +3\u3002", target: "ownOfficer", costLabel: "\u5175\u6578 \xD7 0.1 \u91D1" }
  ];
  function commandSpecs2() {
    if (hasEngine("commandSpecs")) {
      try {
        const raw = E.commandSpecs();
        if (Array.isArray(raw) && raw.length) {
          return FALLBACK_COMMANDS.map((base) => {
            const hit = raw.find((r) => String(r.id) === base.id);
            if (!hit) return base;
            return {
              ...base,
              name: typeof hit.name === "string" ? hit.name : base.name,
              description: typeof hit.description === "string" ? hit.description : base.description,
              category: hit.category || base.category
            };
          });
        }
      } catch (err) {
        console.warn("[ui] commandSpecs failed", err);
      }
    }
    return FALLBACK_COMMANDS;
  }
  function createNewGame2(app, opts) {
    if (hasEngine("createNewGame")) {
      try {
        const state = E.createNewGame(app.data, {
          scenarioId: opts.scenarioId,
          faction: opts.faction,
          difficulty: opts.difficulty,
          seed: opts.seed,
          customRuler: opts.customRuler,
          customOfficers: opts.customOfficers,
          customCity: opts.customCity,
          aiConfig: opts.aiConfig,
          startGold: opts.startGold,
          startRice: opts.startRice
        });
        if (state && state.cities && state.officers && Object.keys(state.cities).length) {
          ensurePlayable(app, state, opts);
          return { state, source: "engine" };
        }
        console.warn("[ui] createNewGame \u56DE\u50B3\u7121\u6548\uFF0C\u4F7F\u7528 UI \u793A\u7BC4\u72C0\u614B");
      } catch (err) {
        console.warn("[ui] createNewGame \u5C1A\u672A\u53EF\u7528\uFF0C\u4F7F\u7528 UI \u793A\u7BC4\u72C0\u614B", err);
      }
    }
    return { state: buildFallbackState(app, opts), source: "fallback", note: "\u5F15\u64CE\u5C1A\u672A\u63D0\u4F9B createNewGame\uFF0C\u76EE\u524D\u4F7F\u7528 UI \u5167\u5EFA\u793A\u7BC4\u5B58\u6A94\u3002" };
  }
  function ensurePlayable(app, state, opts) {
    const own = Object.values(state.cities).filter((c) => c.faction === opts.faction);
    if (!own.length) {
      const owners = correctedOwners(app.data, opts.scenarioId);
      const cityId = Object.keys(owners).map(Number).find((id) => owners[id] === opts.faction);
      if (cityId != null && state.cities[cityId]) {
        const city = state.cities[cityId];
        city.faction = opts.faction;
        const lord = Object.values(state.officers).find((o) => o.faction === opts.faction && o.name === opts.faction) || Object.values(state.officers).find((o) => o.faction === opts.faction);
        const fac = state.factions[opts.faction];
        if (fac) {
          fac.isAlive = true;
          if (lord) fac.rulerId = lord.id;
        }
        if (lord) {
          lord.city = cityId;
          if (!city.officers.includes(lord.id)) city.officers.push(lord.id);
          city.governor = lord.id;
        }
        addLog2(state, `${opts.faction}\u8ECD\u65BC${city.name}\u7ACB\u8DB3\u3002`, "info");
      }
    }
    if (state.selectedCity == null) {
      const c = Object.values(state.cities).find((c2) => c2.faction === opts.faction);
      if (c) state.selectedCity = c.id;
    }
  }
  function rng(state) {
    state.rngSeed = Math.imul(state.rngSeed || 12345, 1103515245) + 12345 | 0;
    return Math.abs(state.rngSeed % 1e4) / 1e4;
  }
  function fail2(msg) {
    return { ok: false, message: msg };
  }
  function logEvent(state, text, tone2 = "info") {
    addLog2(state, text, tone2);
    return { type: "log", text, tone: tone2 };
  }
  function spendGold(app, cityId, amount) {
    const state = app.store.state;
    const city = state.cities[cityId];
    if (!city) return "\u57CE\u6C60\u4E0D\u5B58\u5728\u3002";
    if (!isFinite(amount) || amount < 0) return "\u91D1\u984D\u7121\u6548\u3002";
    if (city.gold < amount) return `\u91D1\u4E0D\u8DB3\uFF08\u73FE\u6709 ${city.gold} \u91D1\uFF09\u3002`;
    city.gold -= amount;
    return null;
  }
  function markSpent(state, officerId) {
    if (!state.spentOfficers.includes(officerId)) state.spentOfficers.push(officerId);
  }
  function adjustOfficerTroops(state, cityId, officerId, delta) {
    const o = state.officers[officerId];
    const c = state.cities[cityId];
    if (!o || !c) return;
    o.troops = Math.max(0, o.troops + delta);
    c.troops = Math.max(0, c.troops + delta);
  }
  function applyCommand2(app, req) {
    const state = app.store.state;
    if (!state) return { result: fail2("\u5C1A\u672A\u958B\u59CB\u904A\u6232\u3002"), fallback: false };
    if (hasEngine("applyCommand")) {
      try {
        const result = E.applyCommand(state, req);
        if (result && typeof result.ok === "boolean") return { result, fallback: false };
      } catch (err) {
        console.warn("[ui] applyCommand \u5C1A\u672A\u53EF\u7528\uFF0C\u4F7F\u7528 UI \u515C\u5E95\u7D50\u7B97", err);
      }
    }
    return { result: fallbackApplyCommand(app, req), fallback: true };
  }
  function fallbackApplyCommand(app, req) {
    const state = app.store.state;
    const city = state.cities[req.cityId];
    const officer = state.officers[req.officerId];
    if (!city) return fail2("\u57CE\u6C60\u4E0D\u5B58\u5728\u3002");
    if (!officer) return fail2("\u57F7\u884C\u6B66\u5C07\u4E0D\u5B58\u5728\u3002");
    const cmd = req.command;
    const amount = Math.max(0, Math.round(req.amount || 0));
    const intel = officer.stats.intellect;
    const virtue = officer.stats.virtue;
    const events = [];
    const isIntel = cmd === "intel" || cmd === "diplomacyIntel" || cmd === "militaryIntel";
    if (!isIntel && state.spentOfficers.includes(officer.id)) return fail2(`${officer.name} \u672C\u6708\u5DF2\u884C\u52D5\u3002`);
    if (!isIntel && state.phase !== "domestic") return fail2("\u76EE\u524D\u4E0D\u662F\u8996\u5BDF\u60C5\u6CC1\u9762\u3002");
    let msg = "";
    let tone2 = "good";
    switch (cmd) {
      case "develop": {
        if (amount <= 0) return fail2("\u8ACB\u6C7A\u5B9A\u958B\u767C\u9810\u7B97\u3002");
        const err = spendGold(app, city.id, amount);
        if (err) return fail2(err);
        const gain = Math.max(1, Math.round(amount / 150 * (0.55 + intel / 110)));
        const before = city.production;
        city.production = Math.min(999, city.production + gain);
        officer.civilRank = (officer.civilRank || 0) + 1;
        msg = `${officer.name} \u65BC ${city.name} \u958B\u767C\uFF0C\u6295\u5165 ${amount} \u91D1\uFF0C\u7522\u696D\u503C ${before} \u2192 ${city.production}\u3002`;
        if (city.production >= 999) msg += "\uFF08\u5DF2\u9054\u4E0A\u9650\uFF09";
        break;
      }
      case "welfare": {
        if (amount <= 0) return fail2("\u8ACB\u6C7A\u5B9A\u798F\u5229\u9810\u7B97\u3002");
        const err = spendGold(app, city.id, amount);
        if (err) return fail2(err);
        const gain = Math.max(1, Math.round(amount / 180 * (0.5 + intel / 120)));
        const before = city.publicOrder;
        city.publicOrder = Math.min(100, city.publicOrder + gain);
        if (rng(state) < 0.35) officer.stats.virtue = Math.min(120, officer.stats.virtue + 1);
        msg = `${officer.name} \u5B89\u64AB ${city.name} \u6C11\u5FC3\uFF0C\u7D71\u6CBB\u5EA6 ${before} \u2192 ${city.publicOrder}\u3002`;
        break;
      }
      case "educate": {
        const target = req.targetOfficer ? state.officers[req.targetOfficer] : null;
        if (!target) return fail2("\u8ACB\u9078\u64C7\u53D7\u6559\u80B2\u6B66\u5C07\u3002");
        if (amount <= 0) return fail2("\u8ACB\u6C7A\u5B9A\u6559\u80B2\u8CBB\u7528\u3002");
        const err = spendGold(app, city.id, amount);
        if (err) return fail2(err);
        const gain = clamp(Math.round(3 + amount / 400 + intel / 60), 3, 15);
        target.loyalty = Math.min(100, (target.loyalty || 0) + gain);
        if (amount <= 10) officer.stats.virtue = Math.min(120, officer.stats.virtue + 1);
        msg = `${officer.name} \u6559\u80B2 ${target.name}\uFF0C\u5FE0\u8AA0\u5EA6 +\u6062\u5FA9 ${gain}\uFF08\u73FE ${target.loyalty}\uFF09\u3002`;
        break;
      }
      case "appoint": {
        const target = req.targetOfficer ? state.officers[req.targetOfficer] : null;
        if (!target) return fail2("\u8ACB\u9078\u64C7\u4EFB\u547D\u5C0D\u8C61\u3002");
        const role = req.option || "\u5B98\u4F4D";
        if (role === "\u592A\u5B88") {
          city.governor = target.id;
          target.loyalty = Math.min(100, target.loyalty + 5);
          msg = `\u4EFB\u547D ${target.name} \u70BA ${city.name} \u592A\u5B88\u3002`;
        } else if (role === "\u8ECD\u5E2B") {
          state.flags["strategist_" + city.id] = target.id;
          target.loyalty = Math.min(100, target.loyalty + 5);
          msg = `\u4EFB\u547D ${target.name} \u70BA ${city.name} \u8ECD\u5E2B\u3002`;
        } else {
          target.militaryRank = Math.min(999, target.militaryRank + 20);
          target.civilRank = Math.min(999, target.civilRank + 20);
          target.loyalty = Math.min(100, target.loyalty + 6);
          msg = `\u6388\u4E88 ${target.name} \u5B98\u4F4D\uFF0C\u5FE0\u8AA0\u5EA6\u4E0A\u5347\u3002`;
        }
        break;
      }
      case "tax": {
        if (amount < 0 || amount > 99) return fail2("\u7A05\u7387\u9700\u5728 0\uFF5E99 \u4E4B\u9593\u3002");
        city.taxRate = amount;
        if (amount > 45) city.publicOrder = Math.max(0, city.publicOrder - 1);
        msg = `${city.name} \u7A05\u7387\u8A2D\u5B9A\u70BA ${amount}%\u3002`;
        tone2 = amount > 45 ? "info" : "good";
        break;
      }
      case "transfer": {
        const dest = req.targetCity ? state.cities[req.targetCity] : null;
        if (!dest) return fail2("\u8ACB\u9078\u64C7\u76EE\u7684\u5730\u3002");
        if (dest.faction !== state.playerFaction) return fail2("\u53EA\u80FD\u8ABF\u5F80\u672C\u570B\u57CE\u6C60\u3002");
        if (dest.id === city.id) return fail2("\u76EE\u7684\u5730\u4E0D\u53EF\u8207\u6240\u5728\u57CE\u76F8\u540C\u3002");
        const cd1 = cityData(app, city.id), cd2 = cityData(app, dest.id);
        const dist = cd1 && cd2 ? Math.hypot(cd1.x - cd2.x, cd1.y - cd2.y) * 900 : 300;
        const cost = Math.round(dist + 100);
        const err = spendGold(app, city.id, cost);
        if (err) return fail2(err);
        city.officers = (city.officers || []).filter((id) => id !== officer.id);
        dest.officers = (dest.officers || []).concat(officer.id);
        officer.city = dest.id;
        msg = `${officer.name} \u7531 ${city.name} \u8ABF\u5F80 ${dest.name}\uFF0C\u8CBB\u7528 ${cost} \u91D1\u3002`;
        break;
      }
      case "transport": {
        const dest = req.targetCity ? state.cities[req.targetCity] : null;
        if (!dest || dest.faction !== state.playerFaction) return fail2("\u8ACB\u9078\u64C7\u672C\u570B\u76EE\u7684\u5730\u3002");
        const kind = req.option || "\u91D1\u7C73";
        const g = kind.includes("\u91D1") ? Math.min(city.gold, 1e4) : 0;
        const r = kind.includes("\u7C73") ? Math.min(city.rice, 1e4) : 0;
        if (!g && !r) return fail2("\u57CE\u4E2D\u5DF2\u7121\u53EF\u904B\u9001\u7684\u7269\u8CC7\u3002");
        city.gold -= g;
        city.rice -= r;
        dest.gold += g;
        dest.rice += r;
        msg = `\u81EA ${city.name} \u904B\u5F80 ${dest.name}\uFF1A\u91D1 ${g}\u3001\u7C73 ${r}\u3002`;
        break;
      }
      case "intel":
      case "diplomacyIntel":
      case "militaryIntel": {
        const target = req.targetCity ? state.cities[req.targetCity] : city;
        msg = `${officer.name} \u56DE\u5831 ${target.name}\uFF08${target.region}\uFF09\uFF1A\u91D1 ${target.gold}\u3001\u7C73 ${target.rice}\u3001\u6C11 ${target.population}\u3001\u7522\u696D ${target.production}\u3001\u7D71\u6CBB ${target.publicOrder}\u3001\u7A05\u7387 ${target.taxRate}\u3001\u9632\u79A6 ${target.defense}\u3001\u5175 ${target.troops}\u3002`;
        tone2 = "info";
        return { ok: true, message: msg, events: [logEvent(state, msg, "info")], sound: "intel" };
      }
      case "alliance": {
        const targetCity = req.targetCity ? state.cities[req.targetCity] : null;
        const faction = targetCity?.faction;
        if (!faction || faction === state.playerFaction) return fail2("\u8ACB\u9078\u64C7\u4ED6\u570B\u57CE\u6C60\u3002");
        const method = req.option || "\u8AAC\u5F97";
        let cost = 0;
        if (method === "\u8CA2\u7269") {
          if (amount <= 0) return fail2("\u8ACB\u6C7A\u5B9A\u8CA2\u7269\u91D1\u984D\u3002");
          const err = spendGold(app, city.id, amount);
          if (err) return fail2(err);
          cost = amount;
        }
        const chance = clamp(0.18 + (method === "\u8CA2\u7269" ? Math.min(0.55, cost / 3e4) : 0) + intel / 400 + virtue / 500 + state.factions[state.playerFaction].reputation / 500, 0.1, 0.92);
        if (rng(state) < chance) {
          state.factions[state.playerFaction].alliances.push(faction);
          state.factions[faction].alliances.push(state.playerFaction);
          msg = `${officer.name} \u51FA\u4F7F ${faction}\uFF0C\u540C\u76DF\u6210\u7ACB\uFF01\uFF08${method}\uFF09`;
          tone2 = "diplomacy";
        } else {
          state.factions[state.playerFaction].reputation = Math.max(0, state.factions[state.playerFaction].reputation - 3);
          msg = `${officer.name} \u51FA\u4F7F ${faction} \u5931\u6557\uFF0C\u5C0D\u65B9\u5A49\u62D2\u540C\u76DF\u3002`;
          tone2 = "bad";
        }
        break;
      }
      case "scheme": {
        const kind = req.option || "\u96E2\u9593";
        if (kind === "\u706B\u8A08") {
          const target2 = req.targetCity ? state.cities[req.targetCity] : null;
          if (!target2 || !target2.faction || target2.faction === state.playerFaction) return fail2("\u8ACB\u9078\u64C7\u6575\u65B9\u57CE\u6C60\u3002");
          const chance = clamp(0.2 + intel / 300 - target2.defense / 400, 0.08, 0.85);
          if (rng(state) < chance) {
            const rice = Math.round(target2.rice * 0.25);
            target2.rice = Math.max(0, target2.rice - rice);
            target2.gold = Math.round(target2.gold * 0.8);
            target2.production = Math.max(1, target2.production - 3);
            target2.morale = Math.max(10, target2.morale - 5);
            msg = `\u706B\u8A08\u6210\u529F\uFF01${target2.name} \u7C73\u7CE7\u640D\u5931 ${rice}\uFF0C\u7522\u696D\u503C\u4E0B\u964D\u3002`;
            tone2 = "good";
          } else {
            state.factions[state.playerFaction].reputation = Math.max(0, state.factions[state.playerFaction].reputation - 2);
            msg = `\u706B\u8A08\u5931\u6557\uFF0C${officer.name} \u4E8B\u8DE1\u6557\u9732\uFF0C\u6211\u65B9\u5FB3\u671B\u53D7\u640D\u3002`;
            tone2 = "bad";
          }
          break;
        }
        const target = req.targetOfficer ? state.officers[req.targetOfficer] : null;
        if (!target || !target.faction || target.faction === state.playerFaction) return fail2("\u8ACB\u9078\u64C7\u6575\u65B9\u6B66\u5C07\u3002");
        if (kind === "\u96E2\u9593") {
          const chance = clamp(0.25 + intel / 260 - target.stats.intellect / 400, 0.1, 0.85);
          if (rng(state) < chance) {
            target.loyalty = Math.max(0, target.loyalty - (10 + Math.round(intel / 20)));
            if (target.loyalty < 30 && rng(state) < 0.4) {
              target.faction = null;
              target.city = null;
              msg = `\u96E2\u9593\u6210\u529F\uFF01${target.name} \u5FE0\u8AA0\u5D29\u89E3\uFF0C\u5DF2\u96E2\u958B ${target.faction || "\u539F\u4E3B"}\u3002`;
            } else {
              msg = `\u96E2\u9593\u6210\u529F\uFF0C${target.name} \u5FE0\u8AA0\u5EA6\u964D\u81F3 ${target.loyalty}\u3002`;
            }
            tone2 = "diplomacy";
          } else {
            msg = `\u96E2\u9593\u5931\u6557\uFF0C${target.name} \u4E0D\u70BA\u6240\u52D5\u3002`;
            tone2 = "bad";
          }
        } else {
          const method = req.method || "\u523A\u5BA2";
          const cost = method === "\u57CB\u4F0F\u4E4B\u6BD2" ? 800 : 1500;
          const err = spendGold(app, city.id, cost);
          if (err) return fail2(err);
          const chance = clamp(0.12 + intel / 500 - target.stats.might / 500, 0.03, 0.55);
          if (rng(state) < chance) {
            target.status = "dead";
            target.stamina = 0;
            target.faction = null;
            target.city = null;
            msg = `\u6697\u6BBA\u6210\u529F\uFF01\u6575\u5C07 ${target.name} \u8EAB\u4EA1\u3002\uFF08${method}\uFF09`;
            tone2 = "bad";
          } else {
            state.factions[state.playerFaction].reputation = Math.max(0, state.factions[state.playerFaction].reputation - 5);
            msg = `\u6697\u6BBA\u5931\u6557\uFF0C${target.name} \u9003\u904E\u4E00\u52AB\uFF0C\u6211\u65B9\u5FB3\u671B\u53D7\u640D\u3002`;
            tone2 = "bad";
          }
        }
        break;
      }
      case "borrow": {
        if (amount <= 0) return fail2("\u8ACB\u6C7A\u5B9A\u501F\u6B3E\u91D1\u984D\u3002");
        const allies = state.factions[state.playerFaction].alliances;
        const lender = allies[0];
        if (!lender) return fail2("\u9700\u5148\u8207\u4ED6\u570B\u7D50\u76DF\u65B9\u53EF\u501F\u6B3E\u3002");
        city.gold += amount;
        state.flags["loan"] = { faction: lender, amount: Math.round(Number(state.flags["loan"]?.amount || 0) + amount * 1.1) };
        msg = `\u5411\u540C\u76DF\u570B ${lender} \u501F\u6B3E ${amount} \u91D1\uFF0C\u6BCF\u6708\u8A08\u606F\u3002`;
        tone2 = "diplomacy";
        break;
      }
      case "repay": {
        const loan = state.flags["loan"];
        if (!loan || loan.amount <= 0) return fail2("\u76EE\u524D\u6C92\u6709\u501F\u6B3E\u3002");
        const pay = Math.min(amount || loan.amount, city.gold, loan.amount);
        if (pay <= 0) return fail2("\u91D1\u4E0D\u8DB3\uFF0C\u7121\u6CD5\u9084\u6B3E\u3002");
        city.gold -= pay;
        loan.amount -= pay;
        if (loan.amount <= 0) delete state.flags["loan"];
        msg = `\u511F\u9084 ${loan.faction} \u501F\u6B3E ${pay} \u91D1\u3002`;
        break;
      }
      case "recruit": {
        if (amount <= 0) return fail2("\u8ACB\u6C7A\u5B9A\u5FB5\u5175\u6578\uFF08100 \u4EBA\u70BA\u55AE\u4F4D\uFF09\u3002");
        const troops = Math.max(100, Math.round(amount / 100) * 100);
        const cost = troops / 100 * 300;
        if (city.gold < cost) return fail2(`\u91D1\u4E0D\u8DB3\uFF08\u9700 ${cost} \u91D1\uFF09\u3002`);
        if (city.population < troops * 2) return fail2("\u4EBA\u53E3\u4E0D\u8DB3\uFF0C\u7121\u6CD5\u5FB5\u96C6\u5982\u6B64\u5175\u529B\u3002");
        city.gold -= cost;
        city.population -= troops * 2;
        city.troops += troops;
        adjustOfficerTroops(state, city.id, officer.id, troops);
        officer.loyalty = Math.min(100, officer.loyalty + 1);
        msg = `${city.name} \u5FB5\u5175 ${troops} \u4EBA\uFF08\u8CBB\u7528 ${cost} \u91D1\uFF09\uFF0C${officer.name} \u9EBE\u4E0B\u5175\u589E\u81F3 ${officer.troops}\u3002`;
        break;
      }
      case "weapons": {
        const weapon = WEAPONS3.find((w) => w.name === req.option) || WEAPONS3[1];
        const err = spendGold(app, city.id, weapon.price);
        if (err) return fail2(err);
        officer.weapon = weapon.name;
        officer.loyalty = Math.min(100, officer.loyalty + 3);
        officer.militaryRank = Math.min(999, officer.militaryRank + 5);
        city.weapons += 1;
        msg = `\u70BA ${officer.name} \u8CFC\u5165 ${weapon.name}\uFF08${weapon.price} \u91D1\uFF09\uFF0C\u653B\u64CA\u529B\u63D0\u5347\u3002`;
        break;
      }
      case "talent": {
        const kind = req.option || "\u63A2\u7D22";
        if (kind === "\u63A2\u7D22") {
          const wilds = Object.values(state.officers).filter((o) => !o.faction && o.city === city.id && o.status === "active");
          const chance2 = clamp(0.25 + intel / 250 + virtue / 300, 0.2, 0.9);
          if (wilds.length && rng(state) < chance2) {
            const found = wilds[0];
            found.faction = state.playerFaction;
            found.city = city.id;
            found.loyalty = 60;
            city.officers = (city.officers || []).concat(found.id);
            msg = `${officer.name} \u65BC ${city.name} \u767C\u73FE\u4E86 ${found.name}\uFF0C\u5DF2\u52A0\u5165\u6211\u8ECD\uFF01`;
            tone2 = "good";
          } else {
            msg = `${officer.name} \u904D\u5C0B ${city.name}\uFF0C\u672A\u767C\u73FE\u53EF\u7528\u4E4B\u624D\u3002`;
            tone2 = "info";
          }
          break;
        }
        const target = req.targetOfficer ? state.officers[req.targetOfficer] : null;
        if (!target || !target.faction || target.faction === state.playerFaction) return fail2("\u8ACB\u9078\u64C7\u6575\u65B9\u6B66\u5C07\u3002");
        const method = req.method || "\u8AAC\u5F97";
        let cost = 0;
        if (method === "\u8CA2\u7269") {
          if (amount <= 0) return fail2("\u8ACB\u6C7A\u5B9A\u8CA2\u7269\u91D1\u984D\u3002");
          const err = spendGold(app, city.id, amount);
          if (err) return fail2(err);
          cost = amount;
        }
        const chance = clamp(0.1 + virtue / 400 + intel / 500 + (100 - target.loyalty) / 250 + (method === "\u8CA2\u7269" ? Math.min(0.3, cost / 4e4) : 0), 0.05, 0.8);
        if (rng(state) < chance) {
          const oldCity = target.city;
          const wasGovernor = oldCity != null && state.cities[oldCity]?.governor === target.id;
          target.faction = state.playerFaction;
          target.city = city.id;
          target.loyalty = 62;
          city.officers = (city.officers || []).concat(target.id);
          if (oldCity && state.cities[oldCity]) {
            state.cities[oldCity].officers = (state.cities[oldCity].officers || []).filter((id) => id !== target.id);
            if (wasGovernor) {
              state.cities[oldCity].faction = state.playerFaction;
              msg = `\u62C9\u650F\u6210\u529F\uFF01${target.name} \u7387 ${state.cities[oldCity].name} \u6B78\u9806\u6211\u8ECD\uFF01`;
              tone2 = "good";
              break;
            }
          }
          msg = `\u62C9\u650F\u6210\u529F\uFF01${target.name} \u6295\u5165\u6211\u8ECD\u9EBE\u4E0B\u3002`;
          tone2 = "good";
        } else {
          state.factions[state.playerFaction].reputation = Math.max(0, state.factions[state.playerFaction].reputation - 2);
          msg = `\u62C9\u650F ${target.name} \u5931\u6557\uFF0C\u6211\u65B9\u5FB3\u671B\u53D7\u640D\u3002`;
          tone2 = "bad";
        }
        break;
      }
      case "defend": {
        if (amount <= 0) return fail2("\u8ACB\u6C7A\u5B9A\u9632\u885B\u9810\u7B97\u3002");
        const err = spendGold(app, city.id, amount);
        if (err) return fail2(err);
        const gain = Math.max(1, Math.round(amount / 200 * (0.6 + intel / 120)));
        const before = city.defense;
        city.defense = Math.min(100, city.defense + gain);
        msg = `${officer.name} \u5F37\u5316 ${city.name} \u9632\u52D9\uFF0C\u9632\u79A6\u7387 ${before} \u2192 ${city.defense}\u3002`;
        break;
      }
      case "train": {
        const cost = Math.round(officer.troops * 0.1);
        if (city.gold < cost) return fail2(`\u91D1\u4E0D\u8DB3\uFF08\u8A13\u7DF4\u9700 ${cost} \u91D1\uFF09\u3002`);
        city.gold -= cost;
        const gain = 3 + (intel > 90 ? 1 : 0);
        officer.morale = Math.min(100, officer.morale + gain);
        city.morale = Math.min(100, Math.round((city.morale + officer.morale) / 2));
        msg = `${officer.name} \u8A13\u7DF4 ${officer.troops} \u5175\uFF08${cost} \u91D1\uFF09\uFF0C\u58EB\u6C23 +\u6062\u5FA9 ${gain}\uFF08\u73FE ${officer.morale}\uFF09\u3002`;
        break;
      }
      default:
        return fail2("\u672A\u77E5\u547D\u4EE4\uFF1A" + cmd);
    }
    if (!isIntel) markSpent(state, officer.id);
    const ev = logEvent(state, msg, tone2);
    events.push(ev);
    return { ok: true, message: msg, events, sound: cmd };
  }
  function advanceMonth2(app) {
    const state = app.store.state;
    const events = [];
    const oldMonth = state.month;
    state.month += 1;
    if (state.month > 12) {
      state.month = 1;
      state.year += 1;
    }
    state.turn += 1;
    state.spentOfficers = [];
    state.phase = state.month % 2 === 1 ? "domestic" : "march";
    state.domesticDone = false;
    state.marchDone = false;
    if (state.month === 4 || oldMonth === 4) {
      let income = 0;
      for (const c of Object.values(state.cities)) {
        if (c.faction === state.playerFaction) {
          const inc = Math.round(c.population / 1e3 * c.taxRate / 100 * (0.4 + c.production / 100) + c.gold * 0.01);
          c.gold += inc;
          income += inc;
        }
      }
      const t = `\u56DB\u6708\u5FB5\u7A05\uFF0C\u5404\u57CE\u5171\u5165\u5E33 ${income} \u91D1\u3002`;
      addLog2(state, t, "good");
      events.push({ type: "log", text: t, tone: "good" });
    }
    if (state.month === 10 || oldMonth === 10) {
      let harvest = 0;
      for (const c of Object.values(state.cities)) {
        if (c.faction === state.playerFaction) {
          const inc = Math.round(c.population / 1200 * (0.3 + c.production / 100));
          c.rice += inc;
          harvest += inc;
        }
      }
      const t = `\u5341\u6708\u79CB\u6536\uFF0C\u5404\u57CE\u5171\u7372\u7C73 ${harvest}\u3002`;
      addLog2(state, t, "good");
      events.push({ type: "log", text: t, tone: "good" });
    }
    for (const a of state.armies || []) {
      if (a.state === "marching") {
        a.supplyDays = Math.max(0, a.supplyDays - 30);
        if (a.supplyDays <= 0) {
          a.troops = Math.round(a.troops * 0.9);
          a.state = "retreating";
        }
      }
    }
    for (const o of Object.values(state.officers)) {
      if (o.status === "active" || o.status === "spent") {
        o.stamina = Math.min(o.maxStamina, o.stamina + 12);
        o.status = "active";
      }
    }
    state.unification = Math.round(Object.values(state.cities).filter((c) => c.faction === state.playerFaction).length / Object.keys(state.cities).length * 100);
    const label = `${state.year}\u5E74 ${state.month}\u6708\u3000${state.phase === "domestic" ? "\u8996\u5BDF\u60C5\u6CC1\u9762" : "\u884C\u8ECD\u9762"}\u958B\u59CB\u3002`;
    addLog2(state, label, "info");
    events.push({ type: "log", text: label, tone: "info" });
    return events;
  }
  function finishDomesticPhase2(app) {
    const state = app.store.state;
    if (hasEngine("finishDomesticPhase")) {
      try {
        const events = E.finishDomesticPhase(state);
        if (Array.isArray(events)) return events;
      } catch (err) {
        console.warn("[ui] finishDomesticPhase \u5C1A\u672A\u53EF\u7528", err);
      }
    }
    state.domesticDone = true;
    state.phase = "march";
    if (hasEngine("startMarchPhase")) {
      try {
        E.startMarchPhase(state);
      } catch {
      }
    }
    const t = `\u672C\u6708\u5167\u653F\u90E8\u7F72\u7D50\u675F\uFF0C\u9032\u5165\u884C\u8ECD\u9762\u3002\u8ACB\u6D3E\u51FA\u90E8\u968A\u3002`;
    addLog2(state, t, "info");
    return [{ type: "log", text: t }, { type: "phaseChange", text: "march" }];
  }
  function finishMarchPhase2(app) {
    const state = app.store.state;
    if (hasEngine("finishMarchPhase")) {
      try {
        const events2 = E.finishMarchPhase(state);
        if (Array.isArray(events2)) return events2;
      } catch (err) {
        console.warn("[ui] finishMarchPhase \u5C1A\u672A\u53EF\u7528", err);
      }
    }
    state.marchDone = true;
    const events = advanceMonth2(app);
    app.store.save("auto");
    return events;
  }
  function dispatchArmy2(app, req) {
    const state = app.store.state;
    if (!state) return { result: fail2("\u5C1A\u672A\u958B\u59CB\u904A\u6232\u3002"), fallback: false };
    if (hasEngine("dispatchArmy")) {
      try {
        const r = E.dispatchArmy(state, req);
        if (r && typeof r.ok === "boolean") return { result: r, fallback: false };
      } catch (err) {
        console.warn("[ui] dispatchArmy \u5C1A\u672A\u53EF\u7528", err);
      }
    }
    return { result: fallbackDispatchArmy(app, req), fallback: true };
  }
  function fallbackDispatchArmy(app, req) {
    const state = app.store.state;
    const city = state.cities[req.cityId];
    if (!city) return fail2("\u51FA\u9663\u57CE\u6C60\u4E0D\u5B58\u5728\u3002");
    const officers = req.officerIds.map((id) => state.officers[id]).filter(Boolean);
    if (!officers.length) return fail2("\u8ACB\u9078\u64C7\u51FA\u9663\u6B66\u5C07\u3002");
    if (req.cityId && city.faction !== state.playerFaction) return fail2("\u53EA\u80FD\u5F9E\u672C\u570B\u57CE\u6C60\u51FA\u9663\u3002");
    if (req.gold > city.gold) return fail2("\u8ECD\u8CC7\u91D1\u8D85\u904E\u57CE\u4E2D\u6301\u6709\u91D1\u3002");
    if (req.rice > city.rice) return fail2("\u5175\u7CE7\u8D85\u904E\u57CE\u4E2D\u5B58\u7C73\u3002");
    const activeArmies = (state.armies || []).filter((a) => a.state === "marching" || a.state === "battle").length;
    const limit = 3;
    if (activeArmies >= limit) return fail2(`\u672C\u6708\u51FA\u9663\u6B21\u6578\u5DF2\u9054\u4E0A\u9650\uFF08${limit} \u6B21\uFF09\u3002`);
    if (!req.troops || req.troops <= 0) return fail2("\u8ACB\u5206\u914D\u5175\u529B\u3002");
    if (req.troops > city.troops) return fail2("\u5175\u529B\u8D85\u904E\u57CE\u4E2D\u53EF\u6D3E\u4E4B\u5175\u3002");
    city.gold -= req.gold;
    city.rice -= req.rice;
    city.troops -= req.troops;
    city.officers = (city.officers || []).filter((id) => !req.officerIds.includes(id));
    for (const o of officers) {
      o.city = null;
      o.troops = Math.max(100, Math.round(req.troops / officers.length));
    }
    const cd = cityData(app, city.id);
    const start = { x: cd?.x ?? 0.5, y: cd?.y ?? 0.5 };
    const army = {
      id: "army_" + Date.now() + "_" + Math.floor(Math.random() * 1e3),
      faction: state.playerFaction,
      officerIds: req.officerIds,
      troops: req.troops,
      gold: req.gold,
      rice: req.rice,
      x: req.path[0]?.x ?? start.x,
      y: req.path[0]?.y ?? start.y,
      fromCity: req.cityId,
      targetCity: req.targetCity ?? null,
      path: req.path.length ? req.path.map((p) => ({ x: p.x, y: p.y })) : [{ x: start.x, y: start.y }],
      pathIndex: 0,
      movement: 10,
      state: "marching",
      supplyDays: Math.max(1, Math.round(req.rice / Math.max(1, Math.round(req.troops / 100 + officers.length))))
    };
    state.armies.push(army);
    const t = `${officers.map((o) => o.name).join("\u3001")} \u7387 ${req.troops} \u5175\u81EA ${city.name} \u51FA\u9663\uFF0C\u8ECD\u8CC7\u91D1 ${req.gold}\u3001\u5175\u7CE7 ${req.rice}\u3002`;
    addLog2(state, t, "battle");
    return { ok: true, message: t, events: [{ type: "log", text: t, tone: "battle" }] };
  }
  function armyOrder(app, armyId, kind, dest) {
    const state = app.store.state;
    if (!state) return { ok: false, message: "\u5C1A\u672A\u958B\u59CB\u904A\u6232\u3002" };
    if (state.phase !== "march") return { ok: false, message: "\u53EA\u6709\u884C\u8ECD\u6708\u53EF\u4EE5\u5C0D\u90E8\u968A\u4E0B\u4EE4" };
    const fn = kind === "hold" ? "holdArmy" : kind === "resume" ? "resumeArmy" : kind === "return" ? "orderArmyReturn" : "orderArmyMove";
    if (!hasEngine(fn)) return { ok: false, message: "\u5F15\u64CE\u5C1A\u672A\u652F\u63F4\u6B64\u6307\u4EE4" };
    try {
      const r = kind === "move" ? E.orderArmyMove(state, armyId, dest ?? {}) : E[fn](state, armyId, dest?.cityId ?? void 0, dest?.path);
      return { ok: !!r.ok, message: r.message || "" };
    } catch (err) {
      console.warn("[ui] armyOrder failed", err);
      return { ok: false, message: "\u6307\u4EE4\u57F7\u884C\u5931\u6557" };
    }
  }
  function armyById(app, armyId) {
    const state = app.store.state;
    if (!state) return null;
    return (state.armies || []).find((a) => a.id === armyId) || null;
  }
  function availableArmies2(app) {
    const state = app.store.state;
    if (hasEngine("availableArmies")) {
      try {
        return E.availableArmies(state);
      } catch {
      }
    }
    const active = (state.armies || []).filter((a) => a.state === "marching" || a.state === "battle").length;
    return Math.max(0, 3 - active);
  }
  function unificationScore2(app) {
    const state = app.store.state;
    if (hasEngine("unificationScore")) {
      try {
        return E.unificationScore(state);
      } catch {
      }
    }
    let score = 0;
    for (const c of Object.values(state.cities)) if (c.faction === state.playerFaction) score += c.publicOrder * 0.4 + c.production * 0.6;
    return Math.round(score);
  }
  function battleApi(app) {
    const api = {
      available: hasEngine("currentBattle") && hasEngine("battleRound"),
      current() {
        const st = app.store.state;
        if (!st) return null;
        try {
          return E.currentBattle(st);
        } catch {
          return null;
        }
      },
      round() {
        const st = app.store.state;
        const b = api.current();
        if (!st || !b) return [];
        try {
          return E.battleRound(st, b);
        } catch {
          return [];
        }
      },
      chooseFormation(side, formation) {
        const st = app.store.state;
        const b = api.current();
        if (!st || !b) return null;
        try {
          return E.chooseFormation(st, b, side, formation);
        } catch {
          return null;
        }
      },
      tactic(side, tactic) {
        const st = app.store.state;
        const b = api.current();
        if (!st || !b) return null;
        try {
          return E.battleTactic(st, b, side, tactic);
        } catch {
          return null;
        }
      },
      auto() {
        const st = app.store.state;
        const b = api.current();
        if (!st || !b) return null;
        try {
          return E.autoResolve(st, b);
        } catch {
          return null;
        }
      },
      retreat(side) {
        const st = app.store.state;
        const b = api.current();
        if (!st || !b) return null;
        try {
          return E.retreat(st, b, side);
        } catch {
          return null;
        }
      },
      settle() {
        const st = app.store.state;
        const b = api.current();
        if (!st || !b) return [];
        try {
          return E.settleBattle(st, b);
        } catch {
          return [];
        }
      },
      duelOffer(side = "attacker") {
        const st = app.store.state;
        if (!st) return null;
        try {
          return E.offerDuel(st, side);
        } catch {
          return null;
        }
      }
    };
    return api;
  }
  function duelApi(app) {
    const api = {
      available: hasEngine("currentDuel") && hasEngine("duelChoose"),
      current() {
        const st = app.store.state;
        if (!st) return null;
        try {
          return E.currentDuel(st);
        } catch {
          return null;
        }
      },
      choose(level) {
        const st = app.store.state;
        if (!st) return null;
        try {
          return E.duelChoose(st, level);
        } catch {
          return null;
        }
      },
      auto() {
        const st = app.store.state;
        if (!st) return null;
        try {
          return E.duelAuto(st);
        } catch {
          return null;
        }
      },
      settle() {
        const st = app.store.state;
        if (!st) return [];
        try {
          return E.settleDuel(st);
        } catch {
          return [];
        }
      }
    };
    return api;
  }
  function gameOverInfo(app) {
    const st = app.store.state;
    if (!st) return { over: false };
    if (hasEngine("gameOver")) {
      try {
        const r = E.gameOver(st);
        if (r && typeof r.over === "boolean") return r;
      } catch {
      }
    }
    const flags = st.flags;
    if (flags.gameOver === "victory") return { over: true, kind: "victory", tier: flags.endingTier ?? 2 };
    if (flags.gameOver === "defeat") return { over: true, kind: "defeat" };
    const own = Object.values(st.cities).filter((c) => c.faction === st.playerFaction).length;
    if (own === 0) return { over: true, kind: "defeat" };
    if (own >= Object.keys(st.cities).length) return { over: true, kind: "victory", tier: 3 };
    return { over: false };
  }
  function weaponOptions() {
    try {
      const raw = E.WEAPONS;
      if (raw && typeof raw === "object") {
        const list = Object.values(raw).map((w) => ({
          value: w.name || "",
          label: w.name || "",
          desc: `\u653B\u64CA +${w.attack ?? 0} \xB7 \u9632\u79A6 +${w.defense ?? 0} \xB7 \u50F9\u683C ${w.price ?? 0} \u91D1`,
          cost: w.price ?? 0
        }));
        if (list.length) return list;
      }
    } catch {
    }
    return WEAPONS3.map((w) => ({ value: w.name, label: w.name, desc: `${w.kind} \xB7 \u50F9\u683C ${w.price} \u91D1 \xB7 \u5F37\u5EA6 ${w.power}`, cost: w.price }));
  }
  function monthCategoryOf(app) {
    const st = app.store.state;
    if (!st) return null;
    if (hasEngine("monthCategory")) {
      try {
        return E.monthCategory(st);
      } catch {
      }
    }
    return st.flags.monthCategory ?? null;
  }
  function handleGameEvents(app, events) {
    if (!events || !events.length) return { navigated: false };
    const st = app.store.state;
    for (const ev of events) {
      if (!ev) continue;
      if (ev.type === "toast" && ev.text) app.store.toast(ev.text, ev.tone, 3200);
      if (ev.type === "log" && ev.text && st && !st.log.some((l) => l.text === ev.text)) {
        st.log.push({ id: (st.log[st.log.length - 1]?.id || 0) + 1, year: st.year, month: st.month, text: ev.text, tone: ev.tone || "info" });
      }
      if (ev.type === "battle") {
        const b = battleApi(app).current();
        if (b) {
          app.nav.battle = b;
          app.nav.returnTo = "main";
          app.go("battle", { returnTo: "main", battle: b });
          return { navigated: true };
        }
      }
      if (ev.type === "duel") {
        const d = duelApi(app).current();
        if (d) {
          app.nav.duel = d;
          app.nav.returnTo = "battle";
          app.go("duel", { returnTo: "battle", duel: d });
          return { navigated: true };
        }
      }
      if (ev.type === "victory" || ev.type === "gameOver") {
        const info = gameOverInfo(app);
        if (info.over) {
          app.go("ending", { ending: info.kind, score: unificationScore2(app), returnTo: "title" });
          return { navigated: true };
        }
      }
    }
    return { navigated: false };
  }
  function mockBattle(app, opts = {}) {
    const state = app.store.state;
    const player = state.playerFaction;
    const ownCities = Object.values(state.cities).filter((c) => c.faction === player);
    const attackerCity = state.cities[opts.attackerCity ?? ownCities[0]?.id ?? 1];
    const defenderCity = state.cities[opts.defenderCity ?? Object.values(state.cities).find((c) => c.faction && c.faction !== player)?.id ?? 2];
    const ownOfficers = Object.values(state.officers).filter((o) => o.faction === player);
    const enemyOfficers = Object.values(state.officers).filter((o) => o.faction && o.faction !== player);
    const atkOfficers = ownOfficers.slice(0, 5);
    const defOfficers = enemyOfficers.slice(0, 5);
    const attackerName = attackerCity?.faction || player;
    const defenderName = defenderCity?.faction || "\u6575\u8ECD";
    const atkTroops = atkOfficers.reduce((s, o) => s + o.troops, 0) || 8e3;
    const defTroops = defenderCity?.troops || defOfficers.reduce((s, o) => s + o.troops, 0) || 6e3;
    return {
      id: "mock_battle_1",
      attacker: { faction: attackerName, officers: atkOfficers.map((o) => o.id), troops: atkTroops, morale: attackerCity?.morale ?? 70, formation: "fishscale", isAttacker: true, cityId: attackerCity?.id },
      defender: { faction: defenderName, officers: defOfficers.map((o) => o.id), troops: defTroops, morale: defenderCity?.morale ?? 68, formation: "square", isAttacker: false, cityId: defenderCity?.id },
      round: 1,
      maxRounds: 8,
      terrain: opts.terrain || (opts.siege ? "city" : "plain"),
      log: [
        `${attackerName}\u8ECD \u8207 ${defenderName}\u8ECD \u5728 ${defenderCity?.name || "\u4E2D\u539F"} \u76F8\u9047\u3002`,
        "\u6211\u8ECD\u58EB\u6C23\u9AD8\u6602\uFF0C\u6575\u8ECD\u56B4\u9663\u4EE5\u5F85\u3002",
        "\u8ACB\u4E0B\u9054\u6230\u9B25\u6307\u4EE4\u3002"
      ],
      finished: false,
      duelOffered: false,
      cityId: defenderCity?.id
    };
  }
  function mockDuel(app) {
    const state = app.store.state;
    const own = Object.values(state.officers).filter((o) => o.faction === state.playerFaction && o.status === "active");
    const enemy = Object.values(state.officers).filter((o) => o.faction && o.faction !== state.playerFaction && o.status === "active");
    const a = own.sort((x, y) => y.stats.might - x.stats.might)[0] || Object.values(state.officers)[0];
    const b = enemy.sort((x, y) => y.stats.might - x.stats.might)[0] || Object.values(state.officers)[1] || a;
    return {
      attackerOfficer: a?.id ?? 1,
      defenderOfficer: b?.id ?? 2,
      attackerHp: a?.stamina ?? 90,
      defenderHp: b?.stamina ?? 90,
      round: 1,
      log: [`${b?.name || "\u6575\u5C07"} \u5927\u559D\uFF1A\u300C\u4E00\u9A0E\u8A0E\u3061\u306E\u7533\u3057\u5165\u308C\u3001\u304A\u53D7\u3051\u3044\u305F\u3059\uFF01\u300D`],
      finished: false,
      manual: true
    };
  }

  // app/src/ui/setup.ts
  var ANIM = [{ v: "on", label: "\u8981\u770B" }, { v: "off", label: "\u4E0D\u8981\u770B" }];
  var SPEED = [{ v: "slow", label: "\u6162" }, { v: "normal", label: "\u666E\u901A" }, { v: "fast", label: "\u5FEB" }];
  var LORD_LORE = {
    "\u5289\u5099": ["\u6F22\u5BA4\u5B97\u89AA\uFF0C\u4EC1\u5FB7\u5E03\u65BC\u56DB\u6D77\u3002", "\u6843\u5712\u7D50\u7FA9\uFF0C\u95DC\u5F35\u751F\u6B7B\u76F8\u96A8\u3002", "\u4EE5\u5FA9\u8208\u6F22\u5BA4\u70BA\u7562\u751F\u4E4B\u5FD7\u3002"],
    "\u66F9\u64CD": ["\u6CBB\u4E16\u4E4B\u80FD\u81E3\uFF0C\u4E82\u4E16\u4E4B\u689F\u96C4\u3002", "\u64DA\u5157\u5DDE\u800C\u7ABA\u5929\u4E0B\uFF0C\u6587\u6B66\u517C\u5099\u3002", "\u552F\u624D\u662F\u8209\uFF0C\u91CE\u5FC3\u6DF1\u4E0D\u53EF\u6E2C\u3002"],
    "\u8463\u5353": ["\u897F\u6DBC\u8C6A\u5F37\uFF0C\u633E\u5929\u5B50\u4EE5\u4EE4\u8AF8\u4FAF\u3002", "\u5175\u92D2\u6975\u76DB\uFF0C\u7136\u6B98\u66B4\u5931\u76E1\u4EBA\u5FC3\u3002", "\u56DB\u57CE\u4E4B\u5730\uFF0C\u7FA4\u96C4\u5074\u76EE\u800C\u8996\u3002"],
    "\u8881\u7D39": ["\u56DB\u4E16\u4E09\u516C\uFF0C\u9580\u751F\u6545\u540F\u904D\u5929\u4E0B\u3002", "\u6CB3\u5317\u540D\u9580\uFF0C\u5175\u591A\u7CE7\u8DB3\u3002", "\u597D\u8B00\u7121\u65B7\uFF0C\u6210\u6557\u5728\u65BC\u4E00\u5FF5\u3002"],
    "\u5B6B\u5805": ["\u6C5F\u6771\u4E4B\u864E\uFF0C\u52C7\u51A0\u4E09\u8ECD\u3002", "\u5B6B\u6C0F\u57FA\u696D\u7531\u6B64\u800C\u59CB\u3002", "\u4EE5\u9577\u6C99\u4E4B\u773E\uFF0C\u5716\u6C5F\u6771\u4E4B\u5730\u3002"],
    "\u5289\u8868": ["\u834A\u5DDE\u4E4B\u4E3B\uFF0C\u5750\u64C1\u6C83\u571F\u3002", "\u5B88\u6210\u6709\u9918\uFF0C\u9032\u53D6\u4E0D\u8DB3\u3002", "\u4E2D\u539F\u907F\u4E82\u4E4B\u58EB\u591A\u6B78\u65BC\u9EBE\u4E0B\u3002"],
    "\u99AC\u9A30": ["\u897F\u6DBC\u8C6A\u5091\uFF0C\u9435\u9A0E\u7CBE\u92B3\u3002", "\u64DA\u6DBC\u5DDE\u800C\u671B\u95DC\u4E2D\u3002", "\u5FE0\u70C8\u4E4B\u5F8C\uFF0C\u5A01\u9707\u897F\u9672\u3002"],
    "\u5B6B\u6B0A": ["\u627F\u7236\u5144\u4E4B\u696D\uFF0C\u64DA\u6C5F\u6771\u516D\u90E1\u3002", "\u7528\u4EBA\u4E0D\u7591\uFF0C\u8CE2\u624D\u8F29\u51FA\u3002", "\u5750\u65B7\u6771\u5357\uFF0C\u975C\u89C0\u5929\u4E0B\u4E4B\u8B8A\u3002"],
    "\u5289\u748B": ["\u76CA\u5DDE\u4E4B\u4E3B\uFF0C\u5730\u96AA\u6C11\u8C50\u3002", "\u5B88\u571F\u4E4B\u541B\uFF0C\u7121\u722D\u96C4\u4E4B\u5FD7\u3002", "\u5929\u5E9C\u4E4B\u570B\uFF0C\u6C83\u91CE\u5343\u91CC\u3002"]
  };
  function customLore(rec) {
    if (rec.desc) return [rec.desc, "\u8D77\u65BC\u5FAE\u672B\uFF0C\u80F8\u61F7\u5929\u4E0B\u3002", "\u4E82\u4E16\u4E4B\u4E2D\uFF0C\u81EA\u6709\u4E00\u756A\u4F5C\u70BA\u3002"];
    const lines = [];
    if (rec.stats.might >= 100) lines.push("\u52C7\u51A0\u4E09\u8ECD\uFF0C\u6B66\u85DD\u8D85\u7FA4\u3002");
    else if (rec.stats.might >= 70) lines.push("\u5F13\u99AC\u5AFB\u719F\uFF0C\u53EF\u582A\u4E00\u6230\u3002");
    else lines.push("\u4E0D\u4EE5\u6B66\u85DD\u898B\u9577\uFF0C\u800C\u91CD\u8B00\u7565\u3002");
    if (rec.stats.intellect >= 100) lines.push("\u667A\u8A08\u904E\u4EBA\uFF0C\u904B\u7C4C\u5E37\u5E44\u3002");
    else if (rec.stats.intellect >= 70) lines.push("\u901A\u66C9\u7D93\u53F2\uFF0C\u9577\u65BC\u653F\u52D9\u3002");
    else lines.push("\u6027\u60C5\u8CEA\u6A38\uFF0C\u5F85\u4EBA\u4EE5\u8AA0\u3002");
    lines.push("\u81EA\u8A02\u6B66\u5C07 \xB7 \u5C07\u65BC\u4E82\u4E16\u5BEB\u4E0B\u81EA\u5DF1\u7684\u5217\u50B3\u3002");
    return lines;
  }
  function stripRecord(rec) {
    return { key: rec.key, name: rec.name, stats: { ...rec.stats }, appearance: { ...rec.appearance }, desc: rec.desc, portraitPath: rec.portraitPath };
  }
  function createSetupScreen(app) {
    const el2 = document.createElement("section");
    el2.className = "ui-screen setup-screen setup-v2-screen";
    const { store } = app;
    let scenarioId = 1;
    let difficulty = 1;
    let animation = true;
    let speed = "normal";
    let startGold = 8e3;
    let startRice = 3e3;
    let faction = "\u5289\u5099";
    let customRecords = loadCustomRecords();
    let customRulerKey = null;
    let customCityId = null;
    let aiCfg = loadAiConfig();
    function scenarios() {
      return app.data.scenarios;
    }
    function lords() {
      return lordChoices(app.data, scenarioId);
    }
    function customRulers() {
      return customRecords.filter((r) => r.asRuler);
    }
    function currentRuler() {
      if (!customRulerKey) return null;
      return customRecords.find((r) => r.key === customRulerKey) || null;
    }
    function joinedSubs() {
      return customRecords.filter((r) => r.joinGame !== false && r.key !== customRulerKey).slice(0, 9);
    }
    function owners() {
      const sc = scenarios().find((s) => s.id === scenarioId);
      return sc?.owners || {};
    }
    function emptyCities() {
      const own = owners();
      return app.data.cities.filter((c) => !own[c.id] && !own[String(c.id)]).map((c) => c.id);
    }
    function ensureFaction() {
      const ls = lords();
      if (!currentRuler() && !ls.some((l) => l.name === faction)) faction = ls[0]?.name || "";
    }
    function ensureCustomCity() {
      if (!currentRuler()) {
        customCityId = null;
        return;
      }
      const empty = emptyCities();
      const pool = empty.length ? empty : app.data.cities.map((c) => c.id);
      if (customCityId == null || !pool.includes(customCityId)) customCityId = pool[0] ?? null;
    }
    function refreshRecords() {
      customRecords = loadCustomRecords();
      if (customRulerKey && !customRecords.some((r) => r.key === customRulerKey && r.asRuler)) customRulerKey = null;
      ensureFaction();
      ensureCustomCity();
    }
    function cityName(id) {
      return id != null ? app.data.cities.find((c) => c.id === id)?.name || "\u2014" : "\u2014";
    }
    function aiLabel() {
      return difficulty === 4 ? `\u81EA\u8A02\u96E3\u5EA6\uFF08${aiSummary(aiCfg)}\uFF09` : difficultyLabel(difficulty);
    }
    function render() {
      refreshRecords();
      const sc = scenarios().find((s) => s.id === scenarioId);
      const ls = lords();
      const cr = currentRuler();
      const cur = ls.find((l) => l.name === faction);
      const curColor = cr ? HUE_PALETTE[cr.appearance.robeHue % 12] : cur ? factionColor(app, cur.name) : "#d8b36a";
      const previewUrl = cr ? customPortraitImage2(cr) : portraitUrl(app, faction);
      const lore = cr ? customLore(cr) : LORD_LORE[faction] || (cur?.note ? [cur.note] : ["\u4E82\u4E16\u7FA4\u96C4\u4E4B\u4E00\u3002"]);
      const empty = emptyCities();
      const cityPool = empty.length ? empty : app.data.cities.map((c) => c.id);
      const subs = joinedSubs();
      const lordCount = ls.length + customRulers().length;
      el2.innerHTML = `
      <div class="setup-bg"></div>
      <div class="setup-vignette"></div>
      <header class="setup-head">
        <p class="setup-kicker serif">\u4E09\u570B\u5FD7\u5217\u50B3 \xB7 \u65B0\u904A\u6232</p>
        <h2 class="serif">\u8ACB\u8A2D\u5B9A\u904A\u6232\u5982\u4F55\u958B\u59CB</h2>
        <div class="setup-rule"><span></span><b>\u25C6</b><span></span></div>
      </header>

      <div class="setup-layout">
        <div class="setup-main-v2">
          <section class="sv-controls">
            <div class="sv-row">
              <span class="sv-label serif">\u65B9\u6848</span>
              <div class="seg-v2">${scenarios().map((s) => `<button class="segv ${s.id === scenarioId ? "active" : ""}" data-kind="scenario" data-value="${s.id}" type="button"><b>${s.year}<em>\u5E74</em></b><span>${esc(s.title)}</span></button>`).join("")}</div>
            </div>
            <div class="sv-row">
              <span class="sv-label serif">\u96E3\u5EA6</span>
              <div class="seg-v2">
                ${[1, 2, 3].map((d) => `<button class="segv ${difficulty === d ? "active" : ""}" data-kind="difficulty" data-value="${d}" type="button"><b>${difficultyLabel(d)}</b><span>${d === 1 ? "\u5F9E\u5BB9" : d === 2 ? "\u5747\u8861" : "\u56B4\u5CFB"}</span></button>`).join("")}
                <button class="segv segv-custom ${difficulty === 4 ? "active" : ""}" data-kind="difficulty" data-value="4" type="button"><b>\u81EA\u8A02</b><span>\u7D30\u90E8\u53C3\u6578</span></button>
              </div>
            </div>
            ${difficulty === 4 ? `<div class="sv-ai-row"><span class="serif">${esc(aiSummary(aiCfg))}</span><button class="mini-btn" data-act="ai-edit" type="button">\u8ABF\u6574\u96E3\u5EA6</button></div>` : ""}
            <div class="sv-row">
              <span class="sv-label serif">\u52D5\u756B\u7247</span>
              <div class="seg-v2">${ANIM.map((a) => `<button class="segv ${a.v === "on" === animation ? "active" : ""}" data-kind="animation" data-value="${a.v}" type="button"><b>${a.label}</b></button>`).join("")}</div>
            </div>
            <div class="sv-row">
              <span class="sv-label serif">\u8868\u793A\u901F\u5EA6</span>
              <div class="seg-v2">${SPEED.map((sp) => `<button class="segv ${sp.v === speed ? "active" : ""}" data-kind="speed" data-value="${sp.v}" type="button"><b>${sp.label}</b></button>`).join("")}</div>
            </div>
            <div class="sv-row">
              <span class="sv-label serif">\u521D\u59CB\u8CC7\u6E90</span>
              <div class="sv-res-inputs">
                <label>\u91D1 <input id="sv-start-gold" type="number" min="0" max="999999" step="500" value="${startGold}"/></label>
                <label>\u7C73 <input id="sv-start-rice" type="number" min="0" max="999999" step="500" value="${startRice}"/></label>
              </div>
            </div>
          </section>

          <section class="sv-lords">
            <div class="sv-lords-head">
              <span class="serif">\u9078\u64C7\u541B\u4E3B</span>
              <em>\u8A72\u5287\u672C\u53EF\u9078 ${lordCount} \u52E2\u529B</em>
              <button class="mini-btn sv-custom-btn" data-act="custom-manage" type="button">\uFF0B \u81EA\u8A02\u6B66\u5C07</button>
            </div>
            <div class="sv-lord-grid">
              ${ls.map((l) => `<button class="sv-lord ${!cr && l.name === faction ? "active" : ""}" data-kind="faction" data-value="${esc(l.name)}" type="button" style="--fc:${l.color}">
                ${portraitHtml(app, l.name, 54, "sv-lord-pt")}
                <span class="sv-lord-txt"><b class="serif">${esc(l.name)}</b><small>${l.cityCount} \u57CE \xB7 ${l.officerCount} \u5C07</small></span>
                ${!cr && l.name === faction ? '<i class="sv-lord-mark">\u25C6</i>' : ""}
              </button>`).join("")}
              ${customRulers().map((rec) => `<button class="sv-lord sv-lord-custom ${cr?.key === rec.key ? "active" : ""}" data-custom-ruler="${esc(rec.key)}" type="button" style="--fc:${HUE_PALETTE[rec.appearance.robeHue % 12]}">
                <span class="sv-lord-custom-pt"><img src="${customPortraitImage2(rec)}" alt="${esc(rec.name)}"/></span>
                <span class="sv-lord-txt"><b class="serif">${esc(rec.name)}</b><small>\u81EA\u8A02\u541B\u4E3B \xB7 ${empty.length ? "\u7A7A\u57CE\u8D77\u5BB6" : "\u596A\u57CE\u8D77\u5BB6"}</small></span>
                ${cr?.key === rec.key ? '<i class="sv-lord-mark">\u25C6</i>' : ""}
              </button>`).join("")}
            </div>
            ${cr ? `<div class="sv-custom-city">
              <div class="sv-custom-city-head"><span class="serif">\u8D77\u5BB6\u57CE\u6C60</span><em>${empty.length ? `\u672C\u5287\u672C\u7A7A\u57CE ${empty.length} \u5EA7` : "\u672C\u5287\u672C\u5DF2\u7121\u7A7A\u57CE \xB7 \u5C07\u4EE5\u596A\u57CE\u8D77\u5BB6"}</em></div>
              <select id="sv-city-select">
                ${cityPool.map((id) => `<option value="${id}" ${id === customCityId ? "selected" : ""}>${esc(cityName(id))}\uFF08${empty.includes(id) ? "\u7A7A\u57CE" : "\u6709\u4E3B"}\uFF09</option>`).join("")}
              </select>
              ${empty.length ? "" : '<p class="sv-warn serif">\u26A0 \u7121\u7A7A\u57CE\u53EF\u8D77\u5BB6\uFF0C\u5C07\u7531\u6B64\u57CE\u596A\u53D6\u57FA\u696D\u3002</p>'}
            </div>` : ""}
            ${subs.length ? `<div class="sv-subs"><span class="sv-subs-label serif">\u81EA\u8A02\u90E8\u4E0B</span>${subs.map((r) => `<span class="sv-sub-chip">${esc(r.name)}</span>`).join("")}<em>\u5171 ${subs.length} / 9 \u540D</em><button class="mini-btn" data-act="custom-manage" type="button">\u7BA1\u7406</button></div>` : '<div class="sv-subs sv-subs-empty"><span class="sv-subs-label serif">\u81EA\u8A02\u90E8\u4E0B</span><em>\u53EF\u65BC\u300C\uFF0B \u81EA\u8A02\u6B66\u5C07\u300D\u4E2D\u52FE\u9078\u300C\u52A0\u5165\u672C\u5C40\u300D</em></div>'}
          </section>
        </div>

        <aside class="sv-preview" style="--fc:${curColor}">
          <div class="sv-preview-img ${previewUrl ? "" : "fallback"}" ${previewUrl ? `style="background-image:url('${previewUrl}')"` : ""}>
            ${previewUrl ? "" : `<div class="sv-preview-seal serif">${esc((cr?.name || faction || "\uFF1F").slice(0, 1))}</div>`}
            <div class="sv-preview-shade"></div>
            <span class="sv-preview-flag">${cr ? '<i class="sv-custom-badge">\u81EA\u8A02</i>' : flagHtml(app, faction)}</span>
            <div class="sv-preview-name"><b class="serif">${esc(cr?.name || faction)}</b><span>${esc(cr ? "\u81EA\u8A02\u541B\u4E3B" : cur?.note || "")}</span></div>
          </div>
          <div class="sv-preview-body">
            <p class="sv-preview-line serif">${esc(lore[0] || "")}</p>
            <p class="sv-preview-line serif">${esc(lore[1] || "")}</p>
            <p class="sv-preview-line serif">${esc(lore[2] || "")}</p>
            <div class="sv-preview-stats">
              <div><span>\u9818\u5730</span><b class="serif">${cr ? "1 \u57CE" : (cur?.cityCount ?? 0) + " \u57CE"}</b></div>
              <div><span>\u521D\u671F\u6B66\u5C07</span><b class="serif">${cr ? 1 + subs.length + " \u540D" : (cur?.officerCount ?? 0) + " \u540D"}</b></div>
              <div><span>\u6839\u64DA\u5730</span><b class="serif">${esc(cr ? cityName(customCityId) : (cur?.cityIds || []).slice(0, 3).map((id) => app.data.cities.find((c) => c.id === id)?.name).filter(Boolean).join("\u3001") || "\u6D41\u6D6A")}</b></div>
              ${cr ? `<div><span>\u80FD\u529B</span><b class="serif">\u9AD4${cr.stats.stamina} \u6B66${cr.stats.might} \u77E5${cr.stats.intellect} \u5FB3${cr.stats.virtue}</b></div>` : ""}
            </div>
          </div>
        </aside>
      </div>

      <footer class="setup-foot-v2">
        <button class="btn ghost" data-setup="back" type="button">\u8FD4 \u56DE</button>
        <div class="setup-summary serif">
          <span>${sc.year}\u5E74 \xB7 ${esc(sc.title)}</span><i></i>
          <span>${difficulty === 4 ? "\u81EA\u8A02\u96E3\u5EA6" : difficultyLabel(difficulty)}</span><i></i>
          <span>\u52D5\u756B${animation ? "\u8981\u770B" : "\u4E0D\u8981\u770B"}</span><i></i>
          <span>${SPEED.find((sp) => sp.v === speed)?.label}</span><i></i>
          <span>\u91D1 ${startGold} / \u7C73 ${startRice}</span><i></i>
          <span style="color:${curColor}">${esc(cr?.name || faction || "\u2014")}\u8ECD${cr ? "\uFF08" + cityName(customCityId) + "\uFF09" : ""}</span>
        </div>
        <button class="btn primary setup-start" data-setup="start" type="button">\u958B \u59CB</button>
      </footer>
      <div class="setup-hint">\u65B9\u5411\u9375\u5207\u63DB \xB7 Enter \u78BA\u8A8D \xB7 Esc \u8FD4\u56DE</div>
    `;
      el2.querySelectorAll(".segv").forEach((b) => {
        b.addEventListener("click", () => {
          const kind = b.dataset.kind;
          const v = b.dataset.value;
          if (kind === "scenario") scenarioId = Number(v);
          else if (kind === "difficulty") {
            const d = Number(v);
            if (d === 4) {
              difficulty = 4;
              openAiConfigEditor(app, aiCfg, (cfg) => {
                aiCfg = cfg;
                render();
              });
              render();
              return;
            }
            difficulty = d;
          } else if (kind === "animation") animation = v === "on";
          else if (kind === "speed") speed = v;
          render();
        });
      });
      el2.querySelectorAll('.sv-lord[data-kind="faction"]').forEach((b) => {
        b.addEventListener("click", () => {
          customRulerKey = null;
          faction = b.dataset.value;
          ensureCustomCity();
          render();
        });
      });
      el2.querySelectorAll("[data-custom-ruler]").forEach((b) => {
        b.addEventListener("click", () => {
          customRulerKey = b.dataset.customRuler;
          ensureCustomCity();
          render();
        });
      });
      el2.querySelector("#sv-city-select")?.addEventListener("change", (ev) => {
        customCityId = Number(ev.target.value);
        render();
      });
      const goldInput = el2.querySelector("#sv-start-gold");
      if (goldInput) goldInput.addEventListener("change", () => {
        startGold = Math.max(0, Math.min(999999, Math.round(Number(goldInput.value) || 0)));
        goldInput.value = String(startGold);
      });
      const riceInput = el2.querySelector("#sv-start-rice");
      if (riceInput) riceInput.addEventListener("change", () => {
        startRice = Math.max(0, Math.min(999999, Math.round(Number(riceInput.value) || 0)));
        riceInput.value = String(startRice);
      });
      el2.querySelectorAll('[data-act="custom-manage"]').forEach((b) => b.addEventListener("click", () => {
        openCustomOfficerManager(app, { onChange: () => {
          refreshRecords();
          render();
        } });
      }));
      el2.querySelectorAll('[data-act="ai-edit"]').forEach((b) => b.addEventListener("click", () => {
        openAiConfigEditor(app, aiCfg, (cfg) => {
          aiCfg = cfg;
          render();
        });
      }));
      el2.querySelector('[data-setup="back"]').addEventListener("click", () => app.go("title"));
      el2.querySelector('[data-setup="start"]').addEventListener("click", confirmStart);
    }
    function customPortraitImage2(rec) {
      return rec.portraitPath || customPortraitDataURL(rec);
    }
    function confirmStart() {
      const sc = scenarios().find((s) => s.id === scenarioId);
      const cr = currentRuler();
      const subs = joinedSubs();
      app.modal.open({
        title: "\u9019\u6A23\u884C\u55CE\uFF1F",
        subtitle: "\u521D\u671F\u8A2D\u5B9A\u78BA\u8A8D",
        width: 540,
        body: `
        <div class="confirm-settings">
          <div class="cs-row"><span>\u65B9\u6848</span><b>${sc.year}\u5E74 \xB7 ${esc(sc.title)}</b></div>
          <div class="cs-row"><span>\u96E3\u5EA6</span><b>${difficulty === 4 ? "\u81EA\u8A02" : difficultyLabel(difficulty)}</b></div>
          ${difficulty === 4 ? `<div class="cs-row cs-row-wrap"><span>\u96E3\u5EA6\u53C3\u6578</span><b>${esc(aiSummary(aiCfg))}</b></div>` : ""}
          <div class="cs-row"><span>\u52D5\u756B\u7247</span><b>${animation ? "\u8981\u770B" : "\u4E0D\u8981\u770B"}</b></div>
          <div class="cs-row"><span>\u8868\u793A\u901F\u5EA6</span><b>${SPEED.find((sp) => sp.v === speed)?.label}</b></div>
          <div class="cs-row"><span>\u521D\u59CB\u8CC7\u6E90</span><b>\u91D1 ${startGold} / \u7C73 ${startRice}</b></div>
          <div class="cs-row"><span>\u541B\u4E3B</span><b style="color:${cr ? HUE_PALETTE[cr.appearance.robeHue % 12] : factionColor(app, faction)}">${esc(cr?.name || faction)}\u8ECD${cr ? "\uFF08\u81EA\u8A02\uFF09" : ""}</b></div>
          ${cr ? `<div class="cs-row"><span>\u8D77\u5BB6\u57CE\u6C60</span><b>${esc(cityName(customCityId))}\uFF08${emptyCities().includes(customCityId) ? "\u7A7A\u57CE" : "\u596A\u57CE"}\uFF09</b></div>` : ""}
          ${subs.length ? `<div class="cs-row cs-row-wrap"><span>\u81EA\u8A02\u90E8\u4E0B</span><b>${subs.map((r) => esc(r.name)).join("\u3001")}</b></div>` : ""}
        </div>
        <p class="confirm-hint serif">\u4E82\u4E16\u5C07\u8D77\uFF0C\u4E3B\u516C\u53EF\u8981\u4E09\u601D\u3002</p>`,
        actions: [
          { label: "\u91CD\u9078", cls: "ghost" },
          { label: "\u958B\u59CB\u904A\u6232", primary: true, onClick: startGame }
        ]
      });
    }
    async function startGame() {
      const cr = currentRuler();
      const subs = joinedSubs();
      const result = createNewGame2(app, {
        scenarioId,
        faction: cr ? cr.name : faction,
        difficulty: difficulty === 4 ? 2 : difficulty,
        animation,
        speed,
        customRuler: cr ? stripRecord(cr) : void 0,
        customCity: cr && customCityId != null ? customCityId : void 0,
        customOfficers: subs.map(stripRecord),
        aiConfig: difficulty === 4 ? aiCfg : void 0,
        startGold,
        startRice
      });
      await preloadCustomPortraits2(result.state);
      store.setState(result.state);
      app.renderer.setState();
      app.settings.animSpeed = speed === "fast" ? "fast" : speed === "slow" ? "slow" : "normal";
      app.saveSettings();
      app.go("main", { cityId: result.state.selectedCity ?? void 0 });
      if (result.source === "fallback") store.toast(result.note || "\u5F15\u64CE\u5C1A\u672A\u5B8C\u6210\uFF0C\u4F7F\u7528 UI \u793A\u7BC4\u8CC7\u6599", "info", 4200);
      else store.toast(`${result.state.year}\u5E74 ${result.state.month}\u6708 \xB7 ${cr ? cr.name : faction}\u8ECD \u958B\u59CB`, "good");
    }
    return {
      el: el2,
      show() {
        refreshRecords();
        render();
        el2.classList.add("is-active");
      },
      hide() {
        el2.classList.remove("is-active");
      },
      refresh() {
        if (el2.classList.contains("is-active")) render();
      }
    };
  }

  // app/src/ui/mapLayer.ts
  var FALLBACK_PAD = { left: 5, right: 5, top: 8, bottom: 9 };
  function chinaOutline() {
    return "M 30 40 C 150 18 300 8 470 14 C 600 18 730 8 850 42 C 900 62 922 140 905 210 C 892 262 930 306 946 352 C 962 400 930 448 890 476 C 862 496 866 540 840 566 C 806 602 790 648 748 678 C 708 708 666 748 610 770 C 556 790 512 830 456 844 C 404 858 352 838 310 860 C 268 880 214 862 178 826 C 142 790 132 740 104 700 C 76 660 46 618 34 566 C 22 512 8 456 12 392 C 16 328 22 264 24 200 C 26 140 18 96 30 40 Z";
  }
  function riverPaths() {
    return [
      "M 58 330 C 150 318 230 352 306 332 C 372 314 418 286 480 300 C 548 316 588 348 652 330 C 708 314 748 286 806 292",
      "M 92 520 C 180 548 244 512 320 536 C 386 558 428 596 500 590 C 566 584 618 546 690 552 C 748 558 790 528 842 520",
      "M 380 690 C 420 630 426 574 470 528 C 500 496 508 452 546 428"
    ];
  }
  function mountainGroup() {
    const pts = [
      [90, 150, 1.1],
      [150, 105, 0.8],
      [215, 170, 1],
      [300, 80, 0.7],
      [360, 140, 1.25],
      [430, 95, 0.9],
      [80, 240, 0.9],
      [130, 300, 1.15],
      [200, 250, 0.7],
      [260, 320, 1],
      [330, 260, 0.85],
      [390, 200, 1.1],
      [60, 400, 1],
      [120, 460, 0.8],
      [70, 540, 1.15],
      [140, 600, 0.9],
      [210, 560, 1],
      [180, 680, 1.1],
      [120, 760, 0.8],
      [250, 740, 1.05],
      [60, 820, 0.7],
      [300, 660, 0.85],
      [350, 760, 1.1],
      [600, 190, 0.8],
      [700, 150, 0.7],
      [760, 240, 0.9],
      [820, 300, 0.7],
      [650, 300, 0.75],
      [720, 360, 0.9],
      [780, 440, 0.8],
      [700, 500, 0.7],
      [760, 570, 0.85],
      [650, 620, 0.7],
      [360, 450, 0.7],
      [430, 460, 0.8],
      [300, 430, 0.65],
      [500, 380, 0.7],
      [230, 880, 0.8],
      [330, 900, 0.7],
      [420, 860, 0.8],
      [500, 900, 0.6],
      [620, 850, 0.7]
    ];
    return pts.map(([x, y, s], i) => {
      const w = 26 * s, h = 34 * s;
      return `<g class="mnt mnt-${i % 3}" transform="translate(${x} ${y}) scale(${s})">
      <path d="M 0 0 L ${-w * 0.5} ${h * 0.7} L ${w * 0.5} ${h * 0.7} Z"/>
      <path d="M ${w * 0.25} 0 L ${-w * 0.1} ${h * 0.85} L ${w * 0.55} ${h * 0.85} Z" class="mnt-2"/>
      <path d="M 0 0 L ${-w * 0.16} ${h * 0.3} L ${w * 0.16} ${h * 0.3} Z" class="snow"/>
    </g>`;
    }).join("");
  }
  function mapSvg(app) {
    const villages = app.data.map?.villages || app.data.villages || [];
    const villageDots = villages.map((v) => `<g class="village" transform="translate(${v.x * 1e3} ${v.y * 1e3})"><circle r="7"/><path d="M -11 4 L 0 -7 L 11 4"/><text y="26">\u6751</text></g>`).join("");
    return `<svg class="map-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <radialGradient id="landGrad" cx="42%" cy="40%" r="75%">
        <stop offset="0%" stop-color="#3a2f1f"/><stop offset="55%" stop-color="#2a2115"/><stop offset="100%" stop-color="#181209"/>
      </radialGradient>
      <linearGradient id="riverGrad" x1="0" x2="1"><stop offset="0%" stop-color="#4b6a72" stop-opacity=".12"/><stop offset="50%" stop-color="#6d99a2" stop-opacity=".55"/><stop offset="100%" stop-color="#4b6a72" stop-opacity=".18"/></linearGradient>
      <filter id="softBlur"><feGaussianBlur stdDeviation="2"/></filter>
    </defs>
    <rect width="1000" height="1000" fill="url(#landGrad)"/>
    <path class="sea-line" d="${chinaOutline()}" fill="rgba(8,7,5,.6)" transform="translate(14 18) scale(.986)"/>
    <path class="china-shape" d="${chinaOutline()}"/>
    <g class="province-lines">
      <path d="M 140 240 C 260 230 360 260 470 240"/>
      <path d="M 120 430 C 250 420 380 450 500 430 C 620 410 720 440 880 420"/>
      <path d="M 220 120 C 250 260 240 380 260 520 C 276 640 260 740 250 850"/>
      <path d="M 470 120 C 470 240 500 340 500 460 C 500 580 520 680 540 780"/>
      <path d="M 700 140 C 680 260 700 360 690 480"/>
    </g>
    <g class="rivers">${riverPaths().map((d) => `<path d="${d}"/>`).join("")}</g>
    <g class="mountains">${mountainGroup()}</g>
    <g class="villages">${villageDots}</g>
    <path class="map-border" d="${chinaOutline()}"/>
  </svg>`;
  }
  var MapLayer = class {
    constructor(app, onSelect, onOpen) {
      __publicField(this, "el");
      __publicField(this, "field");
      __publicField(this, "skin");
      __publicField(this, "pins", /* @__PURE__ */ new Map());
      __publicField(this, "villages");
      __publicField(this, "mode", "fallback");
      __publicField(this, "app");
      __publicField(this, "raf", 0);
      __publicField(this, "active", false);
      __publicField(this, "onSelect");
      __publicField(this, "onOpen");
      __publicField(this, "lastPos", /* @__PURE__ */ new Map());
      this.app = app;
      this.onSelect = onSelect;
      this.onOpen = onOpen;
      this.el = document.createElement("div");
      this.el.className = "map-layer";
      this.field = document.createElement("div");
      this.field.className = "map-field";
      this.skin = document.createElement("div");
      this.skin.className = "map-skin";
      this.skin.innerHTML = mapSvg(app) + '<div class="map-fog fog-a"></div><div class="map-fog fog-b"></div><div class="map-grid"></div><div class="map-compass serif"><span>\u5317</span><i></i></div>';
      this.field.appendChild(this.skin);
      this.el.appendChild(this.field);
      this.app.root.querySelector(".main-screen")?.appendChild(this.el);
      this.buildPins();
      this.detectMode();
    }
    detectMode() {
      try {
        const a = this.app.renderer.worldToScreen(0.3, 0.4);
        const b = this.app.renderer.worldToScreen(0.7, 0.6);
        if (!a || !b || !isFinite(a.x) || !isFinite(b.x)) {
          this.mode = "fallback";
        } else {
          const identity = Math.abs(a.x - 0.3) < 0.01 && Math.abs(a.y - 0.4) < 0.01 && Math.abs(b.x - 0.7) < 0.01 && Math.abs(b.y - 0.6) < 0.01;
          const zero = Math.abs(a.x) < 0.01 && Math.abs(a.y) < 0.01 && Math.abs(b.x) < 0.01 && Math.abs(b.y) < 0.01;
          this.mode = identity || zero ? "fallback" : "renderer";
        }
      } catch {
        this.mode = "fallback";
      }
      this.el.dataset.mode = this.mode;
      this.skin.style.display = this.mode === "fallback" ? "" : "none";
      this.el.classList.toggle("is-fallback", this.mode === "fallback");
      const main = this.app.root.querySelector(".main-screen");
      main?.classList.toggle("renderer-live", this.mode === "renderer");
      main?.classList.toggle("map-fallback", this.mode === "fallback");
    }
    buildPins() {
      const state = getState(this.app);
      if (!state) return;
      for (const idStr of Object.keys(state.cities)) {
        const id = Number(idStr);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "map-pin";
        btn.dataset.city = String(id);
        btn.innerHTML = `<span class="pin-body"><i class="pin-dot"></i><span class="pin-txt"><b class="pin-name"></b><em class="pin-sub"></em></span></span>`;
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          this.onSelect(id);
          if (window.innerWidth <= 900 || window.innerHeight <= 520) {
            const panel = this.app.root.querySelector(".city-panel");
            if (panel) panel.classList.add("open");
          }
        });
        btn.addEventListener("dblclick", (ev) => {
          ev.stopPropagation();
          this.onOpen(id);
        });
        this.pins.set(id, btn);
        this.field.appendChild(btn);
      }
      const villageWrap = document.createElement("div");
      villageWrap.className = "map-villages";
      this.villages = villageWrap;
      this.field.appendChild(villageWrap);
    }
    refresh() {
      const state = getState(this.app);
      if (!state) return;
      const selected = state.selectedCity;
      for (const [id, pin] of this.pins) {
        const city = state.cities[id];
        if (!city) continue;
        const color = factionColor(this.app, city.faction);
        pin.style.setProperty("--fc", color);
        pin.classList.toggle("selected", id === selected);
        pin.classList.toggle("own", !!city.faction && city.faction === state.playerFaction);
        pin.classList.toggle("empty", !city.faction);
        pin.classList.toggle("enemy", !!city.faction && city.faction !== state.playerFaction);
        pin.querySelector(".pin-name").textContent = city.name;
        const sub = pin.querySelector(".pin-sub");
        sub.textContent = city.faction ? city.faction === state.playerFaction ? "\u6211\u8ECD" : city.faction : "\u7A7A\u57CE";
        pin.title = `${city.name} \xB7 ${city.faction || "\u7A7A\u57CE"} \xB7 \u5175 ${city.troops}`;
      }
      this.updatePositions();
      this.updateVillages();
    }
    updateVillages() {
      const villages = this.app.data.map?.villages || this.app.data.villages || [];
      if (!this.villages || this.villages.childElementCount === villages.length) return;
      this.villages.innerHTML = villages.map((v, i) => `<span class="map-village" style="left:${FALLBACK_PAD.left + v.x * (100 - FALLBACK_PAD.left - FALLBACK_PAD.right)}%;top:${FALLBACK_PAD.top + v.y * (100 - FALLBACK_PAD.top - FALLBACK_PAD.bottom)}%"><i></i><b>\u6751</b></span>`).join("");
    }
    updatePositions() {
      const state = getState(this.app);
      if (!state) return;
      const rect = this.field.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      if (this.mode === "fallback") {
        for (const [id, pin] of this.pins) {
          const city = state.cities[id];
          if (!city) continue;
          const left = FALLBACK_PAD.left + city.x * (100 - FALLBACK_PAD.left - FALLBACK_PAD.right);
          const top = FALLBACK_PAD.top + city.y * (100 - FALLBACK_PAD.top - FALLBACK_PAD.bottom);
          const key = left.toFixed(2) + "," + top.toFixed(2);
          if (this.lastPos.get(id) !== key) {
            pin.style.left = left + "%";
            pin.style.top = top + "%";
            this.lastPos.set(id, key);
          }
        }
      } else {
        for (const [id, pin] of this.pins) {
          const city = state.cities[id];
          if (!city) continue;
          const sp = this.app.renderer.worldToScreen(city.x, city.y);
          if (!sp || !isFinite(sp.x) || !isFinite(sp.y)) continue;
          const left = sp.x - rect.left;
          const top = sp.y - rect.top;
          if (left < -80 || top < -80 || left > rect.width + 80 || top > rect.height + 80) {
            pin.style.display = "none";
            continue;
          }
          pin.style.display = "";
          const key = left.toFixed(1) + "," + top.toFixed(1);
          if (this.lastPos.get(id) !== key) {
            pin.style.left = left + "px";
            pin.style.top = top + "px";
            this.lastPos.set(id, key);
          }
        }
      }
    }
    setActive(active) {
      this.active = active;
      this.el.classList.toggle("is-active", active);
      if (active) {
        this.detectMode();
        this.refresh();
        if (this.mode === "fallback") this.startLoop();
      } else {
        this.stopLoop();
      }
    }
    startLoop() {
      if (this.raf) return;
      const tick = () => {
        if (!this.active) {
          this.raf = 0;
          return;
        }
        if (this.mode === "renderer") this.updatePositions();
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }
    stopLoop() {
      if (this.raf) cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
    setVisible(v) {
      this.el.style.display = v ? "" : "none";
    }
  };

  // app/src/ui/marchFx.ts
  var layer = null;
  var busy = false;
  function ensureLayer() {
    if (layer && document.body.contains(layer)) return layer;
    layer = document.createElement("div");
    layer.className = "march-fx-layer";
    layer.innerHTML = `<svg class="mfx-svg" width="100%" height="100%"><polyline class="mfx-shadow" points=""></polyline><polyline class="mfx-line" points=""></polyline><polygon class="mfx-arrow" points=""></polygon></svg>
    <div class="mfx-token"><i class="mfx-banner"></i><i class="mfx-pole"></i></div>`;
    document.body.appendChild(layer);
    return layer;
  }
  function project(app, p) {
    try {
      const s = app.renderer.worldToScreen(p.x, p.y);
      if (s && isFinite(s.x) && isFinite(s.y)) return s;
    } catch {
    }
    return { x: p.x * window.innerWidth, y: p.y * window.innerHeight };
  }
  function playMarch(app, points, opts = {}) {
    if (!points || points.length < 2) return Promise.resolve();
    if (busy) return Promise.resolve();
    const el2 = ensureLayer();
    const svg = el2.querySelector("svg");
    const shadow = el2.querySelector(".mfx-shadow");
    const line = el2.querySelector(".mfx-line");
    const arrow = el2.querySelector(".mfx-arrow");
    const token = el2.querySelector(".mfx-token");
    const banner = el2.querySelector(".mfx-banner");
    const fac = opts.faction && app.store.state?.factions?.[opts.faction];
    const color = fac?.color || "#c8a05a";
    const accent = fac?.accent || "#ffe6ae";
    token.style.setProperty("--mfx-color", color);
    token.style.setProperty("--mfx-accent", accent);
    let total = 0;
    const segs = [];
    for (let i = 1; i < points.length; i++) {
      const d = Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
      segs.push(d);
      total += d;
    }
    const duration = Math.max(700, Math.min(5e3, opts.duration ?? Math.round(total * 5200 + 700)));
    const projected = points.map((p) => project(app, p));
    const toPts = (pts) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    shadow.setAttribute("points", toPts(projected));
    line.setAttribute("points", toPts(projected));
    arrow.setAttribute("points", "0,0 0,0 0,0");
    el2.classList.add("show");
    busy = true;
    return new Promise((resolve) => {
      const t0 = performance.now();
      const step = (now) => {
        const raw = Math.min(1, (now - t0) / duration);
        const p = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        const proj = points.map((pt) => project(app, pt));
        const travelled = [proj[0]];
        const dist = total * p;
        let acc = 0;
        let cur = proj[0];
        let dir = { x: 1, y: 0 };
        for (let i = 1; i < points.length; i++) {
          const seg = segs[i - 1];
          if (seg <= 0) continue;
          if (dist <= acc + seg) {
            const k = (dist - acc) / seg;
            const a = proj[i - 1], b = proj[i];
            cur = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
            travelled.push(cur);
            const len2 = Math.hypot(b.x - a.x, b.y - a.y) || 1;
            dir = { x: (b.x - a.x) / len2, y: (b.y - a.y) / len2 };
            break;
          }
          acc += seg;
          travelled.push(proj[i]);
          cur = proj[i];
          const len = Math.hypot(proj[i].x - proj[i - 1].x, proj[i].y - proj[i - 1].y) || 1;
          dir = { x: (proj[i].x - proj[i - 1].x) / len, y: (proj[i].y - proj[i - 1].y) / len };
        }
        shadow.setAttribute("points", toPts(travelled));
        line.setAttribute("points", toPts(travelled));
        const ax = cur.x, ay = cur.y;
        const nx = -dir.y, ny = dir.x;
        const tip = { x: ax + dir.x * 22, y: ay + dir.y * 22 };
        const b1 = { x: ax + nx * 9, y: ay + ny * 9 };
        const b2 = { x: ax - nx * 9, y: ay - ny * 9 };
        arrow.setAttribute("points", `${tip.x.toFixed(1)},${tip.y.toFixed(1)} ${b1.x.toFixed(1)},${b1.y.toFixed(1)} ${b2.x.toFixed(1)},${b2.y.toFixed(1)}`);
        token.style.transform = `translate(${(cur.x - 16).toFixed(1)}px, ${(cur.y - 46).toFixed(1)}px)`;
        if (raw < 1) requestAnimationFrame(step);
        else {
          el2.classList.remove("show");
          busy = false;
          resolve();
        }
      };
      requestAnimationFrame(step);
    });
  }

  // app/src/ui/command.ts
  var CMD_ICONS = {
    develop: "\u58BE",
    transfer: "\u8ABF",
    intel: "\u5075",
    welfare: "\u6064",
    appoint: "\u547D",
    tax: "\u7A05",
    educate: "\u6559",
    transport: "\u904B",
    alliance: "\u76DF",
    scheme: "\u8A08",
    diplomacyIntel: "\u5075",
    borrow: "\u501F",
    repay: "\u9084",
    recruit: "\u5FB5",
    weapons: "\u5175",
    militaryIntel: "\u5075",
    talent: "\u6750",
    defend: "\u9632",
    train: "\u8A13"
  };
  var INTEL_CMDS = ["intel", "diplomacyIntel", "militaryIntel"];
  function openCommandFlow(app, category, cityId) {
    const state = getState(app);
    if (!state) return;
    const city = state.cities[cityId];
    if (!city) return;
    const specs = commandSpecs2().filter((c) => c.category === category);
    const draft = { commandId: null };
    let stepIndex = 0;
    let steps = [{ kind: "command" }];
    const before = snapshotCity(state, cityId);
    const modal = app.modal.open({
      title: CATEGORY_META[category].name + " \u547D \u4EE4",
      subtitle: city.name,
      width: 1e3,
      className: "cmd-modal",
      body: ""
    });
    function snapshotCity(s, id) {
      const c = s.cities[id];
      return c ? { gold: c.gold, rice: c.rice, population: c.population, production: c.production, publicOrder: c.publicOrder, taxRate: c.taxRate, defense: c.defense, troops: c.troops, weapons: c.weapons, morale: c.morale } : null;
    }
    function needsOfficer(cmd) {
      return !INTEL_CMDS.includes(cmd);
    }
    function optionSteps(d) {
      if (!d.commandId) return [];
      const list = [];
      if (d.commandId === "scheme") {
        list.push({ key: "schemeType", title: "\u9078\u64C7\u8A08\u7B56", choices: [
          { value: "\u96E2\u9593", label: "\u96E2\u9593", desc: "\u964D\u4F4E\u6575\u5C07\u5FE0\u8AA0\uFF0C\u751A\u81F3\u4F7F\u5176\u96E2\u53CD\u3002\u6210\u529F\u7387\u6700\u9AD8\u3002" },
          { value: "\u6697\u6BBA", label: "\u6697\u6BBA", desc: "\u596A\u53D6\u6575\u5C07\u6027\u547D\uFF0C\u5931\u6557\u5247\u5FB3\u671B\u53D7\u640D\u3002" },
          { value: "\u706B\u8A08", label: "\u706B\u8A08", desc: "\u711A\u71D2\u6575\u57CE\u7C73\u7CE7\u3001\u91D1\u8207\u7522\u696D\u3002" }
        ] });
      }
      if (d.commandId === "alliance") {
        list.push({ key: "allianceMethod", title: "\u540C\u76DF\u65B9\u6CD5", choices: [
          { value: "\u8CA2\u7269", label: "\u8CA2\u7269", desc: "\u8D08\u9001\u91D1\u9322\uFF0C\u91D1\u984D\u8D8A\u9AD8\u8D8A\u6613\u6210\u529F\u3002" },
          { value: "\u8AAC\u5F97", label: "\u8AAC\u5F97", desc: "\u4EE5\u77E5\u529B\u8207\u541B\u4E3B\u5FB3\u8AAC\u670D\u5C0D\u65B9\u3002" }
        ] });
      }
      if (d.commandId === "talent") {
        list.push({ key: "talentType", title: "\u4EBA\u6750\u547D\u4EE4", choices: [
          { value: "\u63A2\u7D22", label: "\u63A2\u7D22", desc: "\u672C\u57CE\u5728\u91CE\u6B66\u5C07" },
          { value: "\u62C9\u650F", label: "\u62C9\u650F", desc: "\u6575\u65B9\u6B66\u5C07\u5012\u6208" }
        ] });
      }
      if (d.commandId === "weapons") {
        list.push({ key: "weaponName", title: "\u9078\u8CFC\u6B66\u5668", choices: weaponOptions().map((w) => ({ value: w.value, label: w.label, desc: w.desc, cost: w.cost })) });
      }
      if (d.commandId === "transport") {
        list.push({ key: "transportKind", title: "\u8F38\u9001\u5167\u5BB9", choices: [
          { value: "\u91D1", label: "\u91D1\u4E00\u842C", desc: "\u904B\u9001\u91D1 10,000\u3002" },
          { value: "\u7C73", label: "\u7C73\u4E00\u842C", desc: "\u904B\u9001\u7C73 10,000\u3002" },
          { value: "\u91D1\u7C73", label: "\u91D1\u7C73\u5404\u842C", desc: "\u540C\u6642\u904B\u9001\u91D1\u8207\u7C73\u5404 10,000\uFF0C\u884C\u8ECD\u8DDD\u96E2\u7E2E\u77ED\u6700\u591A\u3002" }
        ] });
      }
      return list;
    }
    function targetKind(d) {
      if (!d.commandId) return null;
      switch (d.commandId) {
        case "transfer":
        case "transport":
          return "ownCity";
        case "appoint":
        case "educate":
        case "weapons":
          return "ownOfficer";
        case "recruit":
        case "train":
          return null;
        case "intel":
          return "city";
        case "diplomacyIntel":
        case "militaryIntel":
          return "enemyCity";
        case "alliance":
          return "enemyCity";
        case "scheme":
          return "enemyCity";
        case "talent":
          return d.talentType === "\u62C9\u650F" ? "enemyCity" : null;
        case "borrow":
        case "repay":
          return null;
        case "develop":
        case "welfare":
        case "defend":
        case "tax":
          return null;
        default:
          return null;
      }
    }
    function amountCfg(d) {
      const s = getState(app);
      const c = s.cities[cityId];
      switch (d.commandId) {
        case "develop":
        case "welfare":
        case "defend": {
          const max = Math.max(100, Math.min(c.gold, 3e4));
          return { label: "\u9810\u7B97", unit: "\u91D1", min: 100, max, step: 100, default: Math.min(1e3, max), presets: [500, 1e3, 2e3, 5e3], hint: `\u57CE\u4E2D\u53EF\u52D5\u7528\u91D1 ${fmt2(c.gold)}` };
        }
        case "educate": {
          const max = Math.max(10, Math.min(c.gold, 2e4));
          return { label: "\u6559\u80B2\u8CBB", unit: "\u91D1", min: 10, max, step: 10, default: Math.min(300, max), presets: [100, 300, 500, 1e3], hint: `\u5FE0\u8AA0\u5EA6\u63D0\u5347\u91CF\u53D7\u77E5\u529B\u8207\u8CBB\u7528\u5F71\u97FF\uFF1B\u57CE\u4E2D\u91D1 ${fmt2(c.gold)}` };
        }
        case "tax":
          return { label: "\u7A05\u7387", unit: "%", min: 0, max: 99, step: 1, default: c.taxRate, presets: [20, 40, 60, 80], hint: "\u7A05\u7387\u8D85\u904E 45 \u6642\uFF0C\u6536\u7A05\u6703\u964D\u4F4E\u7D71\u6CBB\u5EA6\u3002" };
        case "recruit": {
          const max = Math.max(300, Math.min(Math.floor(c.gold), 3e4));
          return { label: "\u5FB5\u5175\u9810\u7B97", unit: "\u91D1", min: 300, max, step: 100, default: Math.min(3e3, max), presets: [1e3, 3e3, 5e3, 1e4], hint: `\u6BCF 100 \u5175\u9700 300 \u91D1 \xB7 \u53EF\u52D5\u7528\u91D1 ${fmt2(c.gold)}` };
        }
        case "borrow": {
          const allies = s.factions[state.playerFaction].alliances;
          return { label: "\u501F\u6B3E\u91D1\u984D", unit: "\u91D1", min: 100, max: 3e4, step: 100, default: 1e3, presets: [1e3, 3e3, 5e3, 1e4], hint: allies.length ? `\u5411\u540C\u76DF\u570B ${esc(allies[0])} \u501F\u6B3E\uFF0C\u6BCF\u6708\u8A08\u606F` : "\u5C1A\u7121\u540C\u76DF\u570B\uFF0C\u7121\u6CD5\u501F\u6B3E" };
        }
        case "repay": {
          const loan = s.flags["loan"];
          const max = Math.max(100, Math.min(c.gold, Math.round(loan?.amount || 0)));
          return { label: "\u9084\u6B3E\u91D1\u984D", unit: "\u91D1", min: 0, max, step: 100, default: Math.min(max, Math.round(loan?.amount || 0)), presets: [1e3, 3e3, 5e3], hint: loan ? `\u6B20 ${loan.faction} ${fmt2(loan.amount)} \u91D1\uFF08\u542B\u606F\uFF09` : "\u76EE\u524D\u6C92\u6709\u501F\u6B3E" };
        }
        default:
          return null;
      }
    }
    function fixedCost(d) {
      const s = getState(app);
      const c = s.cities[cityId];
      switch (d.commandId) {
        case "transport":
          return { label: "\u8F38\u9001\u7269\u8CC7", value: 1e4 };
        case "weapons":
          return { label: "\u6B66\u5668\u50F9\u683C", value: WEAPONS3.find((w) => w.name === d.weaponName)?.price || 0 };
        case "scheme":
          return d.schemeType === "\u6697\u6BBA" ? { label: "\u6697\u6BBA\u8CBB\u7528", value: d.schemeMethod === "\u57CB\u4F0F\u4E4B\u6BD2" ? 800 : 1500 } : { label: "\u8A08\u7B56\u8CBB\u7528", value: 0 };
        case "train":
          return { label: "\u8A13\u7DF4\u8CBB\u7528", value: Math.round((s.officers[d.officerId]?.troops || 0) * 0.1) };
        default:
          return null;
      }
    }
    function computeSteps() {
      const out = [{ kind: "command" }];
      for (const opt of optionSteps(draft)) out.push({ kind: "option", key: opt.key });
      if (draft.commandId && needsOfficer(draft.commandId)) out.push({ kind: "officer" });
      if (draft.commandId && targetKind(draft)) out.push({ kind: "target" });
      if (draft.commandId && amountCfg(draft)) out.push({ kind: "amount" });
      out.push({ kind: "confirm" });
      return out;
    }
    function syncSteps() {
      const prev = steps[stepIndex];
      steps = computeSteps();
      if (stepIndex >= steps.length) stepIndex = steps.length - 1;
    }
    function render() {
      const s = getState(app);
      if (!s) {
        modal.close();
        return;
      }
      const c = s.cities[cityId];
      const step = steps[stepIndex];
      const groupOf = { command: 0, option: 1, target: 1, officer: 2, amount: 2, confirm: 3 };
      const activeGroup = groupOf[step.kind] ?? 0;
      const stepLabels = ["\u547D\u4EE4", "\u5C0D\u8C61", "\u57F7\u884C", "\u78BA\u8A8D"];
      let stepsHtml = "";
      stepLabels.forEach((label, i) => {
        stepsHtml += '<span class="cf-step ' + (i === activeGroup ? "active" : "") + (i < activeGroup ? " done" : "") + '"><i></i><b>' + label + "</b></span>";
      });
      const body = `
      <div class="cf-shell">
        <div class="cf-top">
          <div class="cf-city">${flagHtml(app, c.faction)}<b class="serif">${esc(c.name)}</b><span>${esc(c.region)}</span></div>
          <div class="cf-steps">${stepsHtml}</div>

          <div class="cf-resource"><span>\u91D1</span><b>${fmt2(c.gold)}</b><span>\u7C73</span><b>${fmt2(c.rice)}</b></div>
        </div>
        <div class="cf-body">${renderStep(step, s)}</div>
        <div class="cf-actions">
          <button class="btn ghost" data-cf="back" type="button">${stepIndex === 0 ? "\u53D6 \u6D88" : "\u25C0 \u4E0A\u4E00\u6B65"}</button>
          <div class="cf-action-mid">${hintText(step, s)}</div>
          ${step.kind === "command" ? "" : step.kind === "confirm" ? `<button class="btn primary modal-btn" data-cf="exec" type="button">\u57F7 \u884C</button>` : `<button class="btn primary modal-btn" data-cf="next" type="button" ${canNext(step) ? "" : "disabled"}>\u4E0B\u4E00\u6B65 \u25B6</button>`}
        </div>
      </div>`;
      modal.setBody(body);
      bindBody();
    }
    function renderStep(step, s) {
      if (step.kind === "command") return renderCommandList(s);
      if (step.kind === "option") return renderOption(step.key, s);
      if (step.kind === "officer") return renderOfficerPick(s);
      if (step.kind === "target") return renderTargetPick(s);
      if (step.kind === "amount") return renderAmount(s);
      return renderConfirm(s);
    }
    function renderCommandList(s) {
      const available = INTEL_CMDS.includes(draft.commandId || "") ? cityOfficers(s, cityId).length : availableOfficers(s, cityId).length;
      return `
      <div class="cf-cmd-wrap">
        <div class="cf-cmd-list">
          ${specs.map((sp) => `<button class="cf-cmd ${draft.commandId === sp.id ? "active" : ""}" data-cmd="${sp.id}" type="button">
            <span class="cf-cmd-ico serif">${esc(CMD_ICONS[sp.id] || sp.name.slice(0, 1))}</span>
            <span class="cf-cmd-name serif">${esc(sp.name)}</span>
            <span class="cf-cmd-cost">${esc(sp.costLabel || "")}</span>
          </button>`).join("")}
        </div>
        <div class="cf-cmd-detail">
          ${draft.commandId ? `
            <div class="cfd-head"><h3 class="serif">${esc(specs.find((x) => x.id === draft.commandId)?.name || "")}</h3>
              <span class="cfd-cost">${esc(specs.find((x) => x.id === draft.commandId)?.costLabel || "")}</span></div>
            <p class="cfd-desc">${esc(specs.find((x) => x.id === draft.commandId)?.description || "")}</p>
            ${specs.find((x) => x.id === draft.commandId)?.detail ? `<p class="cfd-detail">${esc(specs.find((x) => x.id === draft.commandId)?.detail || "")}</p>` : ""}
            <dl class="cfd-meta">
              <div><dt>\u76EE\u6A19</dt><dd>${targetLabel(draft.commandId)}</dd></div>
              <div><dt>\u53EF\u6D3E\u6B66\u5C07</dt><dd>${INTEL_CMDS.includes(draft.commandId) ? "\u60C5\u5831\u4E0D\u6D88\u8017\u884C\u52D5" : available + " \u540D"}</dd></div>
              <div><dt>\u672C\u6708\u5DF2\u884C\u52D5</dt><dd>${s.spentOfficers.length} \u540D</dd></div>
            </dl>
` : ""}
        </div>
      </div>`;
    }
    function targetLabel(cmd) {
      switch (cmd) {
        case "transfer":
        case "transport":
          return "\u672C\u570B\u57CE\u6C60";
        case "appoint":
        case "educate":
          return "\u672C\u57CE\u6B66\u5C07";
        case "weapons":
          return "\u672C\u57CE\u6B66\u5C07";
        case "intel":
          return "\u4EFB\u610F\u57CE\u6C60";
        case "diplomacyIntel":
        case "militaryIntel":
          return "\u4ED6\u570B\u57CE\u6C60";
        case "alliance":
          return "\u4ED6\u570B\u57CE\u6C60\uFF08\u5176\u541B\u4E3B\uFF09";
        case "scheme":
          return "\u6575\u65B9\u57CE\u6C60";
        case "talent":
          return draft.talentType === "\u62C9\u650F" ? "\u6575\u65B9\u57CE\u6C60" : "\u672C\u57CE\uFF08\u81EA\u52D5\u63A2\u7D22\uFF09";
        case "recruit":
        case "train":
          return "\u57F7\u884C\u6B66\u5C07\u672C\u4EBA";
        case "borrow":
        case "repay":
          return "\u540C\u76DF\u570B";
        default:
          return "\u672C\u57CE";
      }
    }
    function renderOption(key, s) {
      const opts = optionSteps(draft);
      const opt = opts.find((o) => o.key === key);
      if (!opt) return "";
      const cur = draft[key];
      return `
      <div class="cf-pick-head"><h3 class="serif">${esc(opt.title)}</h3></div>
      <div class="cf-options">
        ${opt.choices.map((ch) => `<button class="cf-option ${cur === ch.value ? "active" : ""}" data-opt="${key}" data-val="${esc(ch.value)}" type="button">
          <div class="co-head"><b class="serif">${esc(ch.label)}</b>${ch.cost ? `<span class="co-cost">${fmt2(ch.cost)} \u91D1</span>` : ""}</div>
          ${ch.desc ? `<p>${esc(ch.desc)}</p>` : ""}
          ${cur === ch.value ? '<span class="co-check">\u25C6 \u5DF2\u9078</span>' : ""}
        </button>`).join("")}
      </div>`;
    }
    function renderOfficerPick(s) {
      const list = draft.commandId && needsOfficer(draft.commandId) ? availableOfficers(s, cityId) : [];
      const all = cityOfficers(s, cityId);
      const cmd = draft.commandId || "";
      return `
      <div class="cf-pick-head"><h3 class="serif">\u9078\u64C7\u57F7\u884C\u6B66\u5C07</h3></div>
      ${list.length ? `<div class="cf-officers">${list.map((o) => {
        const rel = relevantStat(cmd, o);
        return `<button class="cf-officer ${draft.officerId === o.id ? "active" : ""}" data-officer="${o.id}" type="button">
          ${portraitHtml(app, o.name, 46)}
          <div class="cfo-id"><b class="serif">${esc(o.name)}</b><small>Lv${o.level}</small></div>
          <div class="cfo-stats">
            <span>\u9AD4\u529B <b>${Math.round(o.stamina)}/${o.maxStamina}</b></span>
            <span>${rel.label} <b>${rel.value}</b></span>
            <span>\u5FE0\u8AA0 <b>${o.loyalty}</b></span>
          </div>
          <div class="cfo-bar"><i style="width:${clamp(o.stamina / Math.max(1, o.maxStamina) * 100, 0, 100)}%"></i></div>
        </button>`;
      }).join("")}</div>` : `<div class="cf-empty-block serif">\u6B64\u57CE\u5DF2\u7121\u53EF\u57F7\u884C\u547D\u4EE4\u7684\u6B66\u5C07\u3002<p>\u6240\u6709\u6B66\u5C07\u672C\u6708\u7686\u5DF2\u884C\u52D5\uFF0C\u6216\u8ACB\u4F7F\u7528\u60C5\u5831\u547D\u4EE4\u3002</p></div>`}
`;
    }
    function relevantStat(cmd, o) {
      if (["develop", "welfare", "educate", "talent", "scheme", "alliance", "intel", "defend"].includes(cmd)) return { label: "\u77E5\u529B", value: o.stats.intellect };
      if (["recruit", "train", "weapons", "transfer"].includes(cmd)) return { label: "\u6B66\u529B", value: o.stats.might };
      return { label: "\u5FB3", value: o.stats.virtue };
    }
    function renderTargetPick(s) {
      const kind = targetKind(draft);
      if (!kind) return "";
      if (kind === "ownCity" || kind === "city" || kind === "enemyCity") {
        let cities = Object.values(s.cities);
        if (kind === "ownCity") cities = cities.filter((c) => c.faction === s.playerFaction && c.id !== cityId);
        if (kind === "enemyCity") cities = cities.filter((c) => c.faction && c.faction !== s.playerFaction);
        cities = cities.sort((a, b) => a.id - b.id);
        return `
        <div class="cf-pick-head"><h3 class="serif">${kind === "ownCity" ? "\u9078\u64C7\u76EE\u7684\u5730\u57CE\u6C60" : kind === "enemyCity" ? "\u9078\u64C7\u76EE\u6A19\u57CE\u6C60\uFF08\u6575\u570B\uFF09" : "\u9078\u64C7\u67E5\u770B\u57CE\u6C60"}</h3>
          <p>${kind === "ownCity" ? "\u50C5\u80FD\u8ABF\u5F80\u672C\u570B\u57CE\u6C60\u3002" : kind === "enemyCity" ? "\u9078\u64C7\u6575\u65B9\u57CE\u6C60\u4F5C\u70BA\u76EE\u6A19\u3002" : "\u60C5\u5831\u4E0D\u6D88\u8017\u6B66\u5C07\u884C\u52D5\uFF0C\u6B21\u6578\u4E0D\u9650\u3002"}</p></div>
        ${cities.length ? `<div class="cf-cities">${cities.map((c) => `
          <button class="cf-city ${draft.targetCity === c.id ? "active" : ""}" data-target-city="${c.id}" type="button">
            ${flagHtml(app, c.faction)}
            <span class="cfc-name serif">${String(c.id).padStart(2, "0")} ${esc(c.name)}</span>
            <span class="cfc-region">${esc(c.region)}</span>
            <span class="cfc-faction" style="color:${factionColor(app, c.faction)}">${esc(c.faction || "\u7A7A\u57CE")}</span>
            <span class="cfc-stats">\u5175 ${fmt2(c.troops)} \xB7 \u91D1 ${fmtWan(c.gold)} \xB7 \u7C73 ${fmtWan(c.rice)} \xB7 \u9632 ${c.defense}%</span>
          </button>`).join("")}</div>` : '<div class="cf-empty-block serif">\u6C92\u6709\u53EF\u9078\u64C7\u7684\u57CE\u6C60\u3002</div>'}`;
      }
      if (kind === "ownOfficer") {
        const officers = cityOfficers(s, cityId);
        return `
        <div class="cf-pick-head"><h3 class="serif">\u9078\u64C7\u5C0D\u8C61\u6B66\u5C07</h3><p>\u53EF\u9078\u64C7\u672C\u57CE\u4EFB\u4E00\u6B66\u5C07\uFF08\u5305\u542B\u672C\u6708\u5DF2\u884C\u52D5\u8005\uFF09\u3002</p></div>
        ${officers.length ? `<div class="cf-officers">${officers.map((o) => `
          <button class="cf-officer ${draft.targetOfficer === o.id ? "active" : ""}" data-target-officer="${o.id}" type="button">
            ${portraitHtml(app, o.name, 42)}
            <div class="cfo-id"><b class="serif">${esc(o.name)}</b><small>Lv${o.level} \xB7 ${o.faction ? "\u5FE0 " + o.loyalty : "\u5728\u91CE"}</small></div>
            <div class="cfo-stats"><span>\u77E5 <b>${o.stats.intellect}</b></span><span>\u5FB3 <b>${o.stats.virtue}</b></span><span>\u5175 <b>${fmt2(o.troops)}</b></span></div>
          </button>`).join("")}</div>` : '<div class="cf-empty-block serif">\u6B64\u57CE\u66AB\u7121\u6B66\u5C07\u3002</div>'}`;
      }
      const enemy = Object.values(s.officers).filter((o) => o.faction && o.faction !== s.playerFaction && o.status !== "dead");
      return `
      <div class="cf-pick-head"><h3 class="serif">\u9078\u64C7\u76EE\u6A19\u6575\u5C07</h3><p>\u4F9D\u6575\u5C07\u5FE0\u8AA0\u3001\u667A\u529B\u8207\u6B66\u529B\u5224\u5B9A\u6210\u6557\uFF1B\u667A\u529B 90 \u4EE5\u4E0A\u4E4B\u6575\u5C07\u96E3\u4EE5\u8A08\u53D6\u3002</p></div>
      ${enemy.length ? `<div class="cf-officers cf-enemy-officers">${enemy.map((o) => {
        const ec = o.city != null ? s.cities[o.city] : null;
        return `<button class="cf-officer ${draft.targetOfficer === o.id ? "active" : ""}" data-target-officer="${o.id}" type="button">
          ${portraitHtml(app, o.name, 40)}
          <div class="cfo-id"><b class="serif">${esc(o.name)}</b><small>${esc(o.faction)}\u8ECD${ec ? " \xB7 " + esc(ec.name) : ""} \xB7 \u5FE0 ${o.loyalty}</small></div>
          <div class="cfo-stats"><span>\u77E5 <b>${o.stats.intellect}</b></span><span>\u6B66 <b>${o.stats.might}</b></span><span>\u5175 <b>${fmt2(o.troops)}</b></span></div>
        </button>`;
      }).join("")}</div>` : '<div class="cf-empty-block serif">\u76EE\u524D\u6C92\u6709\u53EF\u4F5C\u70BA\u76EE\u6A19\u7684\u6575\u65B9\u6B66\u5C07\u3002</div>'}`;
    }
    function renderAmount(s) {
      const cfg = amountCfg(draft);
      if (draft.amount == null) draft.amount = cfg.default;
      const v = clamp(Math.round(draft.amount), cfg.min, cfg.max);
      draft.amount = v;
      const cost = fixedCost(draft);
      const goldCost = ["develop", "welfare", "defend", "educate", "alliance", "talent"].includes(draft.commandId || "") ? v : draft.commandId === "recruit" ? v : cost?.value || 0;
      return `
      <div class="cf-pick-head"><h3 class="serif">${esc(cfg.label)}</h3><p>${esc(cfg.hint || "")}</p></div>
      <div class="cf-amount">
        <button class="amt-btn" data-amt="-10" type="button">\u221210</button>
        <button class="amt-btn" data-amt="-1" type="button">\u2212</button>
        <div class="amt-display serif"><b>${fmt2(v)}</b><span>${esc(cfg.unit)}</span></div>
        <button class="amt-btn" data-amt="1" type="button">\uFF0B</button>
        <button class="amt-btn" data-amt="10" type="button">\uFF0B10</button>
      </div>
      <input class="amt-range" type="range" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${v}" data-amt-range />
      <div class="amt-presets">
        ${cfg.presets.filter((p) => p >= cfg.min && p <= cfg.max).map((p) => `<button class="amt-preset ${v === p ? "active" : ""}" data-amt-set="${p}" type="button">${fmt2(p)}</button>`).join("")}
        <button class="amt-preset" data-amt-set="${cfg.max}" type="button">\u6700\u5927 ${fmt2(cfg.max)}</button>
      </div>
      <div class="amt-summary">
        <div><span>\u6240\u9700\u91D1</span><b class="serif ${goldCost > s.cities[cityId].gold ? "bad" : ""}">${fmt2(goldCost)}</b></div>
        <div><span>\u57CE\u4E2D\u91D1</span><b class="serif">${fmt2(s.cities[cityId].gold)}</b></div>
        ${draft.commandId === "recruit" ? `<div><span>\u53EF\u5FB5\u5175\u6578</span><b class="serif">${fmt2(Math.floor(v / 3 / 100) * 100)}</b></div>` : ""}
        ${draft.commandId === "tax" ? `<div><span>\u6536\u5165\u5F71\u97FF</span><b class="serif">${v > 45 ? "\u7D71\u6CBB\u5EA6\u4E0B\u964D" : "\u5E73\u7A69"}</b></div>` : ""}
      </div>`;
    }
    function renderConfirm(s) {
      const sp = specs.find((x) => x.id === draft.commandId);
      const paperImg = assetUrl(app, "paper_texture");
      const paperStyle = paperImg ? `style="background-image:linear-gradient(180deg,rgba(10,8,6,.55),rgba(10,8,6,.72)),url('` + paperImg + `')"` : "";
      const officer = draft.officerId != null ? s.officers[draft.officerId] : null;
      const targetCity = draft.targetCity != null ? s.cities[draft.targetCity] : null;
      const targetOfficer = draft.targetOfficer != null ? s.officers[draft.targetOfficer] : null;
      const cfg = amountCfg(draft);
      const cost = fixedCost(draft);
      let costValue = 0;
      let costLabel = "\u8CBB\u7528";
      if (cfg) {
        costLabel = cfg.label;
        costValue = draft.amount || 0;
      }
      if (cost) {
        costLabel = cost.label;
        costValue = cost.value;
      }
      if (draft.commandId === "recruit") {
        costLabel = "\u5FB5\u5175\u9810\u7B97";
        costValue = draft.amount || 0;
      }
      const gold = s.cities[cityId].gold;
      const notEnough = costValue > gold;
      return `
      <div class="cf-confirm cf-paper" ${paperStyle}>
        <div class="cf-confirm-seal serif">\u547D</div>
        <h3 class="serif">\u78BA\u8A8D\u547D\u4EE4</h3>
        <div class="cf-summary">
          <div><span>\u547D\u4EE4</span><b class="serif">${esc(sp?.name || "")}${optionSummary() ? " \xB7 " + esc(optionSummary()) : ""}</b></div>
          <div><span>\u57CE\u6C60</span><b class="serif">${esc(s.cities[cityId].name)}</b></div>
          ${officer ? `<div><span>\u57F7\u884C\u6B66\u5C07</span><b class="serif">${esc(officer.name)} <em>Lv${officer.level} \xB7 \u9AD4\u529B ${Math.round(officer.stamina)}</em></b></div>` : ""}
          ${targetCity ? `<div><span>\u76EE\u6A19\u57CE\u6C60</span><b class="serif">${esc(targetCity.name)}\uFF08${esc(targetCity.faction || "\u7A7A\u57CE")}\uFF09</b></div>` : ""}
          ${targetOfficer ? `<div><span>\u76EE\u6A19\u6B66\u5C07</span><b class="serif">${esc(targetOfficer.name)}\uFF08${esc(targetOfficer.faction || "\u5728\u91CE")}\u8ECD\uFF09</b></div>` : ""}
          ${cfg ? `<div><span>${esc(cfg.label)}</span><b class="serif">${fmt2(draft.amount)} ${cfg.unit}</b></div>` : ""}
          ${(cost || draft.commandId === "recruit") && costValue ? `<div><span>${esc(costLabel)}</span><b class="serif ${notEnough ? "bad" : ""}">${fmt2(costValue)} \u91D1${notEnough ? "\uFF08\u4E0D\u8DB3\uFF09" : ""}</b></div>` : ""}
        </div>
        ${notEnough ? '<p class="cf-warn serif">\u57CE\u4E2D\u91D1\u4E0D\u8DB3</p>' : ""}
      </div>`;
    }
    function optionSummary() {
      if (draft.commandId === "scheme") return draft.schemeType + (draft.schemeMethod ? " \xB7 " + draft.schemeMethod : "");
      if (draft.commandId === "alliance") return draft.allianceMethod || "";
      if (draft.commandId === "talent") return draft.talentType + (draft.talentMethod ? " \xB7 " + draft.talentMethod : "");
      if (draft.commandId === "appoint") return draft.appointRole || "";
      if (draft.commandId === "weapons") return draft.weaponName || "";
      if (draft.commandId === "transport") return draft.transportKind || "";
      return "";
    }
    function hintText(step, s) {
      if (step.kind === "command") return "";
      if (step.kind === "option") return "\u8ACB\u9078\u64C7\u4E00\u9805";
      if (step.kind === "officer") return draft.officerId ? "\u5DF2\u9078\u64C7\u6B66\u5C07" : "\u8ACB\u9078\u64C7\u57F7\u884C\u6B66\u5C07";
      if (step.kind === "target") return draft.targetCity || draft.targetOfficer ? "\u5DF2\u9078\u64C7\u76EE\u6A19" : "\u8ACB\u9078\u64C7\u76EE\u6A19";
      if (step.kind === "amount") return "\u65B9\u5411\u9375\u53EF\u5FAE\u8ABF\u6578\u984D";
      return "\u78BA\u8A8D\u7121\u8AA4\u5F8C\u57F7\u884C";
    }
    function canNext(step) {
      if (step.kind === "option") return !!draft[step.key];
      if (step.kind === "officer") return draft.officerId != null;
      if (step.kind === "target") return draft.targetCity != null || draft.targetOfficer != null;
      if (step.kind === "amount") {
        const cfg = amountCfg(draft);
        if (!cfg) return true;
        return draft.amount != null && draft.amount >= cfg.min && draft.amount <= cfg.max;
      }
      return true;
    }
    function bindBody() {
      const root = modal.body;
      root.querySelectorAll("[data-cmd]").forEach((b) => {
        b.addEventListener("click", () => {
          draft.commandId = b.dataset.cmd;
          draft.schemeType = draft.schemeMethod = draft.allianceMethod = draft.talentType = draft.talentMethod = draft.appointRole = draft.weaponName = draft.transportKind = void 0;
          draft.officerId = draft.targetCity = draft.targetOfficer = void 0;
          draft.amount = void 0;
          steps = computeSteps();
          stepIndex = 1;
          if (steps.length === 1) stepIndex = 0;
          render();
        });
        b.addEventListener("mouseenter", () => {
          if (draft.commandId !== b.dataset.cmd) {
            draft.commandId = b.dataset.cmd;
            const list = root.querySelector(".cf-cmd-detail");
            if (list && stepIndex === 0) {
              list.outerHTML = renderCommandDetailOnly();
            }
          }
        });
      });
      root.querySelectorAll("[data-opt]").forEach((b) => {
        b.addEventListener("click", () => {
          const key = b.dataset.opt;
          draft[key] = b.dataset.val;
          if (key === "schemeType") {
            draft.schemeMethod = void 0;
            draft.targetOfficer = void 0;
            draft.targetCity = void 0;
          }
          if (key === "talentType") {
            draft.talentMethod = void 0;
            draft.targetOfficer = void 0;
          }
          if (key === "allianceMethod" || key === "talentMethod") draft.amount = void 0;
          steps = computeSteps();
          stepIndex = Math.min(stepIndex + 1, steps.length - 1);
          render();
        });
      });
      root.querySelectorAll("[data-officer]").forEach((b) => b.addEventListener("click", () => {
        draft.officerId = Number(b.dataset.officer);
        root.querySelectorAll("[data-officer]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        updateActionEnabled();
      }));
      root.querySelectorAll("[data-target-city]").forEach((b) => b.addEventListener("click", () => {
        draft.targetCity = Number(b.dataset.targetCity);
        draft.targetOfficer = void 0;
        root.querySelectorAll("[data-target-city]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        updateActionEnabled();
      }));
      root.querySelectorAll("[data-target-officer]").forEach((b) => b.addEventListener("click", () => {
        draft.targetOfficer = Number(b.dataset.targetOfficer);
        draft.targetCity = void 0;
        root.querySelectorAll("[data-target-officer]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        updateActionEnabled();
      }));
      root.querySelectorAll("[data-amt]").forEach((b) => b.addEventListener("click", () => {
        const cfg = amountCfg(draft);
        if (!cfg) return;
        const delta = Number(b.dataset.amt);
        draft.amount = clamp((draft.amount || cfg.default) + (delta >= 10 ? Math.round(cfg.step * 10) : cfg.step) * Math.sign(delta), cfg.min, cfg.max);
        render();
      }));
      root.querySelectorAll("[data-amt-set]").forEach((b) => b.addEventListener("click", () => {
        draft.amount = Number(b.dataset.amtSet);
        render();
      }));
      const range = root.querySelector("[data-amt-range]");
      range?.addEventListener("input", () => {
        draft.amount = Number(range.value);
        render();
      });
      root.querySelectorAll("[data-cf]").forEach((b) => b.addEventListener("click", () => {
        const act = b.dataset.cf;
        if (act === "back") {
          if (stepIndex === 0) modal.close();
          else {
            stepIndex--;
            syncSteps();
            render();
          }
        } else if (act === "next") {
          if (!canNext(steps[stepIndex])) return;
          stepIndex = Math.min(stepIndex + 1, steps.length - 1);
          render();
        } else if (act === "exec") {
          execute();
        }
      }));
      const actButtons = modal.body.querySelectorAll(".cf-actions .btn");
      modal.setFooter("");
    }
    function renderCommandDetailOnly() {
      const sp = specs.find((x) => x.id === draft.commandId);
      if (!sp) return '<div class="cf-cmd-detail"></div>';
      return `<div class="cf-cmd-detail">
      <div class="cfd-head"><h3 class="serif">${esc(sp.name)}</h3><span class="cfd-cost">${esc(sp.costLabel || "")}</span></div>
      <p class="cfd-desc">${esc(sp.description)}</p>
      ${sp.detail ? `<p class="cfd-detail">${esc(sp.detail)}</p>` : ""}
      <dl class="cfd-meta"><div><dt>\u76EE\u6A19</dt><dd>${targetLabel(sp.id)}</dd></div><div><dt>\u53EF\u6D3E\u6B66\u5C07</dt><dd>${INTEL_CMDS.includes(sp.id) ? "\u60C5\u5831\u4E0D\u6D88\u8017\u884C\u52D5" : availableOfficers(getState(app), cityId).length + " \u540D"}</dd></div></dl>
      <div class="cfd-hint">\u9EDE\u64CA\u547D\u4EE4\u5373\u9032\u5165\u4E0B\u4E00\u6B65\uFF1B\u60C5\u5831\u547D\u4EE4\u4E0D\u6D88\u8017\u6B66\u5C07\u884C\u52D5\u3002</div></div>`;
    }
    function updateActionEnabled() {
      const nextBtn = modal.body.querySelector('[data-cf="next"]');
      if (nextBtn) nextBtn.disabled = !canNext(steps[stepIndex]);
      const hint = modal.body.querySelector(".cf-action-mid");
      if (hint) hint.textContent = hintText(steps[stepIndex], getState(app));
    }
    function execute() {
      const s = getState(app);
      if (!s) return;
      const cmd = draft.commandId;
      const sp = specs.find((x) => x.id === cmd);
      const isIntel = INTEL_CMDS.includes(cmd);
      let officerId = draft.officerId;
      if (officerId == null) {
        const c = s.cities[cityId];
        officerId = c.governor ?? cityOfficers(s, cityId)[0]?.id ?? rulerFallback(s);
      }
      const req = {
        command: cmd,
        cityId,
        officerId,
        targetCity: draft.targetCity,
        targetOfficer: draft.targetOfficer,
        amount: draft.amount
      };
      if (draft.schemeType) {
        req.option = draft.schemeType;
        req.scheme = draft.schemeType;
      }
      if (draft.appointRole) req.option = draft.appointRole;
      if (draft.weaponName) req.option = draft.weaponName;
      if (draft.transportKind) req.option = draft.transportKind;
      if (draft.talentType) req.option = draft.talentType;
      if (draft.allianceMethod) req.option = draft.allianceMethod;
      if (cmd === "weapons") req.amount = weaponOptions().find((w) => w.value === draft.weaponName)?.cost || 500;
      if (cmd === "recruit" || cmd === "train") req.targetOfficer = officerId;
      const beforeCity = snapshotCity(s, cityId);
      const targetCityBefore = draft.targetCity ? snapshotCity(s, draft.targetCity) : null;
      const targetOfficerBefore = draft.targetOfficer ? JSON.parse(JSON.stringify(s.officers[draft.targetOfficer])) : null;
      const beforeOfficers = JSON.stringify(Object.fromEntries(Object.values(s.officers).map((o) => [o.id, { l: o.loyalty, s: o.stamina, t: o.troops, st: o.status, f: o.faction, c: o.city }])));
      const { result, fallback } = applyCommand2(app, req);
      app.store.setState(s);
      if (!result.ok) {
        renderResult({
          ok: false,
          message: result.message,
          cmdName: sp?.name || cmd,
          officerName: s.officers[officerId]?.name || "",
          officerId: result.officerId,
          beforeCity,
          afterCity: snapshotCity(s, cityId)
        });
        return;
      }
      for (const ev of result.events || []) {
        if (ev.type === "log" && ev.text) {
          if (!s.log.some((l) => l.text === ev.text)) {
            s.log.unshift({ id: (s.log[0]?.id || 0) + 1, year: s.year, month: s.month, text: ev.text, tone: ev.tone || "info" });
          }
        }
        if (ev.type === "toast" && ev.text) app.store.toast(ev.text, ev.tone);
      }
      app.store.setState(s);
      renderResult({
        ok: true,
        message: result.message,
        cmdName: sp?.name || cmd,
        officerName: s.officers[officerId]?.name || "",
        beforeCity,
        afterCity: snapshotCity(s, cityId),
        targetCityBefore,
        targetCityAfter: draft.targetCity ? snapshotCity(s, draft.targetCity) : null,
        targetOfficerBefore,
        targetOfficerAfter: draft.targetOfficer ? s.officers[draft.targetOfficer] : null,
        isIntel,
        fallback,
        officerId: result.officerId
      });
    }
    function rulerFallback(s) {
      return s.factions[s.playerFaction]?.rulerId ?? Object.keys(s.officers).map(Number)[0];
    }
    function renderResult(r) {
      const diffs = [];
      const pushDiff = (label, a, b, suffix = "", isPercent = false) => {
        if (a == null || b == null) return;
        const d = b - a;
        if (!d) return;
        diffs.push(`<div class="res-diff"><span>${label}</span><b class="${d > 0 ? "up" : "down"}">${d > 0 ? "+" : ""}${isPercent ? d.toFixed(0) : fmt2(d)}${suffix}</b></div>`);
      };
      if (r.beforeCity && r.afterCity) {
        pushDiff("\u91D1", r.beforeCity.gold, r.afterCity.gold);
        pushDiff("\u7C73", r.beforeCity.rice, r.afterCity.rice);
        pushDiff("\u6C11", r.beforeCity.population, r.afterCity.population);
        pushDiff("\u7522\u696D\u503C", r.beforeCity.production, r.afterCity.production);
        pushDiff("\u7D71\u6CBB\u5EA6", r.beforeCity.publicOrder, r.afterCity.publicOrder);
        pushDiff("\u9632\u79A6\u7387", r.beforeCity.defense, r.afterCity.defense);
        pushDiff("\u5175\u529B", r.beforeCity.troops, r.afterCity.troops);
        pushDiff("\u58EB\u6C23", r.beforeCity.morale, r.afterCity.morale);
        pushDiff("\u6B66\u5668", r.beforeCity.weapons, r.afterCity.weapons);
        pushDiff("\u7A05\u7387", r.beforeCity.taxRate, r.afterCity.taxRate, "%");
      }
      if (r.targetCityBefore && r.targetCityAfter) {
        pushDiff("\u76EE\u6A19\u91D1", r.targetCityBefore.gold, r.targetCityAfter.gold);
        pushDiff("\u76EE\u6A19\u7C73", r.targetCityBefore.rice, r.targetCityAfter.rice);
        pushDiff("\u76EE\u6A19\u7522\u696D", r.targetCityBefore.production, r.targetCityAfter.production);
        pushDiff("\u76EE\u6A19\u58EB\u6C23", r.targetCityBefore.morale, r.targetCityAfter.morale);
      }
      if (r.targetOfficerBefore && r.targetOfficerAfter) {
        pushDiff("\u76EE\u6A19\u5FE0\u8AA0", r.targetOfficerBefore.loyalty, r.targetOfficerAfter.loyalty);
        pushDiff("\u76EE\u6A19\u9AD4\u529B", r.targetOfficerBefore.stamina, r.targetOfficerAfter.stamina);
      }
      const intelCity = r.isIntel && draft.targetCity ? getState(app).cities[draft.targetCity] : null;
      const found = r.officerId ? getState(app).officers[r.officerId] : null;
      const foundFaction = found ? getState(app).factions[found.faction || ""]?.name || "\u5728\u91CE" : "";
      modal.setBody(`
      <div class="cf-result ${r.ok ? "ok" : "fail"}">
        <div class="result-seal serif ${r.ok ? "gold" : "red"}">${r.ok ? "\u6210" : "\u6557"}</div>
        <h3 class="serif">${r.cmdName}\u57F7\u884C${r.ok ? "\u6210\u529F" : "\u5931\u6557"}</h3>
        <p class="result-msg serif">${esc(r.message)}</p>
        ${found ? `<div class="res-officer">
          ${portraitHtml(app, found.name, 72)}
          <div class="res-officer-info">
            <b class="serif">${esc(found.name)}</b>
            <span>Lv${found.level} \xB7 ${esc(foundFaction)} \xB7 \u5FE0\u8AA0 ${found.loyalty}</span>
            <div class="res-officer-stats">
              <span>\u6B66 <b>${found.stats.might}</b></span>
              <span>\u77E5 <b>${found.stats.intellect}</b></span>
              <span>\u5FB3 <b>${found.stats.virtue}</b></span>
              <span>\u9AD4 <b>${found.stamina}</b></span>
            </div>
          </div>
        </div>` : ""}
        ${diffs.length ? `<div class="res-diffs">${diffs.join("")}</div>` : ""}
        ${intelCity ? `<div class="res-intel">
          <div class="ri-head">${flagHtml(app, intelCity.faction)}<b class="serif">${esc(intelCity.name)}</b><span>${esc(intelCity.region)} \xB7 ${esc(intelCity.faction || "\u7A7A\u57CE")}</span></div>
          <div class="ri-grid">
            <div><span>\u91D1</span><b>${fmt2(intelCity.gold)}</b></div><div><span>\u7C73</span><b>${fmt2(intelCity.rice)}</b></div>
            <div><span>\u6C11</span><b>${fmtWan(intelCity.population)}</b></div><div><span>\u7522\u696D\u503C</span><b>${fmt2(intelCity.production)}</b></div>
            <div><span>\u7D71\u6CBB\u5EA6</span><b>${fmt2(intelCity.publicOrder)}</b></div><div><span>\u7A05\u7387</span><b>${fmt2(intelCity.taxRate)}%</b></div>
            <div><span>\u9632\u79A6\u7387</span><b>${fmt2(intelCity.defense)}%</b></div><div><span>\u5175\u529B</span><b>${fmt2(intelCity.troops)}</b></div>
            <div><span>\u58EB\u6C23</span><b>${fmt2(intelCity.morale)}</b></div><div><span>\u6B66\u5C07</span><b>${cityOfficers(getState(app), intelCity.id).length} \u540D</b></div>
          </div>
          <div class="ri-officers">${cityOfficers(getState(app), intelCity.id).slice(0, 6).map((o) => `<span>${esc(o.name)} <em>Lv${o.level}</em></span>`).join("")}</div>
        </div>` : ""}
        <div class="result-actions">
          ${r.ok ? `<button class="btn ghost" data-res="done" type="button">\u5B8C\u6210</button>
          <button class="btn primary modal-btn" data-res="again" type="button">\u518D\u4E0B\u4E00\u4EE4</button>` : `<button class="btn primary modal-btn" data-res="back" type="button">\u8FD4\u56DE\u4FEE\u6539</button>`}
        </div>
        ${r.fallback ? '<p class="res-fallback">\uFF08\u5F15\u64CE\u5C1A\u672A\u63A5\u7DDA\uFF0C\u4EE5\u4E0A\u70BA UI \u793A\u7BC4\u7D50\u7B97\uFF09</p>' : ""}
      </div>`);
      modal.body.querySelectorAll("[data-res]").forEach((b) => b.addEventListener("click", () => {
        const act = b.dataset.res;
        if (act === "again") {
          draft.commandId = draft.schemeType = draft.schemeMethod = draft.allianceMethod = draft.talentType = draft.talentMethod = draft.appointRole = draft.weaponName = draft.transportKind = void 0;
          draft.officerId = draft.targetCity = draft.targetOfficer = void 0;
          draft.amount = void 0;
          steps = [{ kind: "command" }];
          stepIndex = 0;
          render();
        } else if (act === "back") {
          stepIndex = Math.max(0, steps.length - 2);
          render();
        } else modal.close();
      }));
    }
    steps = computeSteps();
    render();
  }
  function openCategoryChooser(app, cityId) {
    app.modal.open({
      title: "\u57FA\u672C\u547D\u4EE4",
      subtitle: "\u672C\u6708\u64C7\u4E00\u985E\u4E0B\u9054",
      width: 560,
      body: `<div class="demo-grid">
      <button class="demo-card" data-cat="domestic" type="button"><b class="serif">\u5167 \u653F</b><span>\u958B\u767C\u30FB\u798F\u5229\u30FB\u7A05\u7387\u30FB\u6559\u80B2</span></button>
      <button class="demo-card" data-cat="diplomacy" type="button"><b class="serif">\u5916 \u4EA4</b><span>\u540C\u76DF\u30FB\u8A08\u7B56\u30FB\u501F\u6B3E\u30FB\u9084\u6B3E</span></button>
      <button class="demo-card" data-cat="military" type="button"><b class="serif">\u8ECD \u4E8B</b><span>\u5FB5\u5175\u30FB\u6B66\u5668\u30FB\u9632\u885B\u30FB\u4EBA\u6750\u30FB\u8A13\u7DF4</span></button>
    </div>`
    });
    app.modal.layer.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => {
      const cat = b.dataset.cat;
      app.modal.closeAll();
      openCommandFlow(app, cat, cityId);
    }));
  }

  // app/src/ui/route.ts
  var GRID = 72;
  var CITY_R = 30;
  var DIAG = Math.SQRT2;
  function idx(gx, gy) {
    return gy * GRID + gx;
  }
  function planRoute(renderer, state, from, to, opts = {}) {
    const straight = [from, to];
    if (!renderer || typeof renderer.routeCost !== "function" || !state) return straight;
    const costAt = (x, y) => {
      const c = renderer.routeCost(x, y);
      return c;
    };
    const cityPenalty = new Float32Array(GRID * GRID);
    const cities = Object.values(state.cities);
    for (let gy = 0; gy < GRID; gy++) {
      for (let gx = 0; gx < GRID; gx++) {
        const wx = (gx + 0.5) / GRID * 1e3;
        const wy = (gy + 0.5) / GRID * 1e3;
        let pen = 0;
        for (const c of cities) {
          if (opts.fromCityId != null && c.id === opts.fromCityId) continue;
          if (opts.toCityId != null && c.id === opts.toCityId) continue;
          const d = Math.hypot(c.x - wx, c.y - wy);
          if (d < CITY_R) pen += 42 * Math.pow(1 - d / CITY_R, 1.6) + 2;
        }
        cityPenalty[idx(gx, gy)] = pen;
      }
    }
    const cellCost = (gx, gy) => {
      const wx = (gx + 0.5) / GRID * 1e3;
      const wy = (gy + 0.5) / GRID * 1e3;
      const base = costAt(wx, wy);
      if (!isFinite(base)) return Infinity;
      return base + cityPenalty[idx(gx, gy)];
    };
    const gx0 = Math.max(0, Math.min(GRID - 1, Math.floor(from.x / 1e3 * GRID)));
    const gy0 = Math.max(0, Math.min(GRID - 1, Math.floor(from.y / 1e3 * GRID)));
    const gx1 = Math.max(0, Math.min(GRID - 1, Math.floor(to.x / 1e3 * GRID)));
    const gy1 = Math.max(0, Math.min(GRID - 1, Math.floor(to.y / 1e3 * GRID)));
    const gScore = new Float32Array(GRID * GRID).fill(Infinity);
    const fScore = new Float32Array(GRID * GRID).fill(Infinity);
    const came = new Int32Array(GRID * GRID).fill(-1);
    const closed = new Uint8Array(GRID * GRID);
    const start = idx(gx0, gy0), goal = idx(gx1, gy1);
    gScore[start] = 0;
    const h = (gx, gy) => Math.hypot(gx - gx1, gy - gy1);
    fScore[start] = h(gx0, gy0);
    const open = [start];
    const neighbors = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1]
    ];
    let found = false;
    let guard = 0;
    while (open.length && guard++ < 2e4) {
      let bi = 0;
      for (let i2 = 1; i2 < open.length; i2++) if (fScore[open[i2]] < fScore[open[bi]]) bi = i2;
      const cur2 = open[bi];
      open.splice(bi, 1);
      if (cur2 === goal) {
        found = true;
        break;
      }
      closed[cur2] = 1;
      const cx = cur2 % GRID, cy = (cur2 - cx) / GRID;
      for (const [dx, dy] of neighbors) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= GRID || ny >= GRID) continue;
        const ni = idx(nx, ny);
        if (closed[ni]) continue;
        const base = cellCost(nx, ny);
        if (!isFinite(base)) continue;
        const step = base * (dx && dy ? DIAG : 1);
        const tentative = gScore[cur2] + step;
        if (tentative < gScore[ni]) {
          came[ni] = cur2;
          gScore[ni] = tentative;
          fScore[ni] = tentative + h(nx, ny) * 1.05;
          if (!open.includes(ni)) open.push(ni);
        }
      }
    }
    if (!found) return straight;
    const cells = [];
    let cur = goal;
    let safety = 0;
    while (cur !== -1 && safety++ < 5e3) {
      cells.push(cur);
      cur = came[cur];
    }
    cells.reverse();
    const raw = cells.map((i2) => {
      const gx = i2 % GRID, gy = (i2 - gx) / GRID;
      return { x: (gx + 0.5) / GRID * 1e3, y: (gy + 0.5) / GRID * 1e3 };
    });
    raw[0] = { x: from.x, y: from.y };
    raw[raw.length - 1] = { x: to.x, y: to.y };
    const clear = (a, b) => {
      const steps = Math.max(2, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 10));
      for (let i2 = 1; i2 < steps; i2++) {
        const t = i2 / steps;
        const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
        const gx = Math.max(0, Math.min(GRID - 1, Math.floor(x / 1e3 * GRID)));
        const gy = Math.max(0, Math.min(GRID - 1, Math.floor(y / 1e3 * GRID)));
        if (!isFinite(costAt(x, y))) return false;
        if (cityPenalty[idx(gx, gy)] > 6) return false;
      }
      return true;
    };
    const out = [raw[0]];
    let i = 0;
    while (i < raw.length - 1) {
      let j = raw.length - 1;
      for (; j > i + 1; j--) {
        if (clear(raw[i], raw[j])) break;
      }
      out.push(raw[j]);
      i = j;
    }
    const avoid = [out[0]];
    const SAFE = 26;
    for (let k = 1; k < out.length; k++) {
      const a = avoid[avoid.length - 1];
      const b = out[k];
      let worst = null;
      for (const c of cities) {
        if (opts.fromCityId != null && c.id === opts.fromCityId) continue;
        if (opts.toCityId != null && c.id === opts.toCityId) continue;
        const dx = b.x - a.x, dy = b.y - a.y;
        const len2 = dx * dx + dy * dy || 1;
        let t = ((c.x - a.x) * dx + (c.y - a.y) * dy) / len2;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const px = a.x + dx * t, py = a.y + dy * t;
        const d = Math.hypot(c.x - px, c.y - py);
        if (d < SAFE && (!worst || d < worst.d)) worst = { c, d, t };
      }
      if (worst) {
        const dx = b.x - a.x, dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len, ny = dx / len;
        const cx = a.x + dx * worst.t, cy = a.y + dy * worst.t;
        const side = (cx - worst.c.x) * nx + (cy - worst.c.y) * ny >= 0 ? 1 : -1;
        const push = SAFE + 6 - worst.d;
        avoid.push({ x: cx + nx * side * push, y: cy + ny * side * push });
      }
      avoid.push(b);
    }
    return avoid;
  }

  // app/src/ui/armyOrders.ts
  var pickArmyId = null;
  function armyPickTarget() {
    return pickArmyId;
  }
  function cancelArmyPick() {
    pickArmyId = null;
  }
  var STATE_LABEL = {
    marching: "\u884C\u8ECD\u4E2D",
    idle: "\u5F85\u547D",
    hold: "\u539F\u5730\u99D0\u7D2E",
    battle: "\u4EA4\u6230\u4E2D",
    siege: "\u653B\u57CE",
    retreating: "\u64A4\u9000",
    destroyed: "\u6F70\u6563"
  };
  function openArmyOrderPanel(app, armyId) {
    const state = app.store.state;
    if (!state) return;
    const army = armyById(app, armyId);
    if (!army) {
      app.store.toast("\u90E8\u968A\u5DF2\u4E0D\u5B58\u5728", "bad");
      return;
    }
    const isPlayer = army.faction === state.playerFaction;
    const officers = army.officerIds.map((id) => state.officers[id]).filter((o) => !!o);
    const lead = officers[0];
    const targetName = army.targetCity != null && state.cities[army.targetCity] ? state.cities[army.targetCity].name : "\u81EA\u7531\u884C\u8ECD";
    const fromName = state.cities[army.fromCity]?.name || "\u2014";
    const canOrder = isPlayer && state.phase === "march" && army.state !== "battle";
    app.modal.open({
      title: "\u90E8 \u968A",
      subtitle: `${esc(army.faction)}\u8ECD \xB7 ${lead ? esc(lead.name) : "\u7121\u4E3B\u5C07"}\u968A`,
      width: 600,
      body: `
      <div class="ap-order">
        <div class="apo-head">
          ${lead ? portraitHtml(app, lead.name, 72) : ""}
          <div class="apo-head-txt">
            <b class="serif">${officers.map((o) => o.name).join("\u3001") || "\u90E8\u968A"}</b>
            <span>\u72C0\u614B\uFF1A${STATE_LABEL[army.state] || army.state}${army.state === "hold" ? "\uFF08\u672C\u6708\u4E0D\u6703\u79FB\u52D5\uFF09" : ""}</span>
            <span>${state.year}\u5E74 ${monthLabel(state.month)} \xB7 \u81EA ${esc(fromName)} \u51FA\u9663</span>
          </div>
        </div>
        <div class="apo-grid">
          <div><span>\u5175\u529B</span><b>${fmt2(army.troops)}</b></div>
          <div><span>\u8ECD\u8CC7\u91D1</span><b>${fmt2(army.gold)}</b></div>
          <div><span>\u5175\u7CE7</span><b>${fmt2(army.rice)}</b></div>
          <div><span>\u76EE\u6A19</span><b>${esc(targetName)}</b></div>
          <div><span>\u76EE\u524D\u5EA7\u6A19</span><b>${Math.round(army.x)}, ${Math.round(army.y)}</b></div>
          <div><span>\u672C\u6708\u79FB\u52D5\u529B</span><b>${Math.round(army.movement)}</b></div>
        </div>
        ${officers.length > 1 ? `<div class="apo-roster">${officers.slice(1).map((o) => '<span class="apo-chip">' + esc(o.name) + " Lv" + o.level + "</span>").join("")}</div>` : ""}
        ${canOrder ? "" : '<p class="apo-warn">' + (!isPlayer ? "\u53EA\u80FD\u5C0D\u5DF1\u65B9\u90E8\u968A\u4E0B\u4EE4\u3002" : army.state === "battle" ? "\u4EA4\u6230\u4E2D\u7684\u90E8\u968A\u7121\u6CD5\u4E0B\u4EE4\u3002" : "\u53EA\u6709\u884C\u8ECD\u6708\u53EF\u4EE5\u5C0D\u5DF1\u65B9\u90E8\u968A\u4E0B\u4EE4\u3002") + "</p>"}
      </div>`,
      actions: canOrder ? [
        { label: "\u95DC\u9589", cls: "ghost" },
        { label: "\u539F\u5730\u5F85\u547D", onClick: () => applyOrder(app, armyId, "hold") },
        { label: "\u7E7C\u7E8C\u884C\u8ECD", onClick: () => applyOrder(app, armyId, "resume") },
        { label: "\u8FD4\u56DE\u57CE\u6C60", onClick: () => applyOrder(app, armyId, "return") },
        { label: "\u66F4\u6539\u76EE\u7684\u5730", primary: true, onClick: () => {
          app.modal.closeAll();
          startPick(app, armyId);
        } }
      ] : [{ label: "\u95DC\u9589", primary: true }]
    });
  }
  function applyOrder(app, armyId, kind) {
    const st = app.store.state;
    const army = armyById(app, armyId);
    let dest;
    if (kind === "return" && st && army) {
      const from = st.cities[army.fromCity];
      if (from && from.faction === st.playerFaction) {
        dest = { cityId: from.id, path: planRoute(app.renderer, st, { x: army.x, y: army.y }, { x: from.x, y: from.y }, { toCityId: from.id, fromCityId: army.fromCity }) };
      }
    }
    const r = armyOrder(app, armyId, kind, dest);
    app.modal.closeAll();
    app.store.toast(r.message || (r.ok ? "\u6307\u4EE4\u5DF2\u4E0B\u9054" : "\u6307\u4EE4\u5931\u6557"), r.ok ? "good" : "bad", 3e3);
    if (r.ok) {
      app.store.save("auto");
      app.refresh();
    }
  }
  function startPick(app, armyId) {
    pickArmyId = armyId;
    app.store.toast("\u8ACB\u5728\u5730\u5716\u4E0A\u9EDE\u64CA\u76EE\u6A19\u57CE\u6C60\uFF08Esc \u53D6\u6D88\uFF09", "info", 4200);
  }
  function handleArmyPick(app, cityId) {
    if (!pickArmyId) return false;
    const armyId = pickArmyId;
    pickArmyId = null;
    const st = app.store.state;
    const army = armyById(app, armyId);
    const city = st.cities[cityId];
    const path = army && city ? planRoute(app.renderer, st, { x: army.x, y: army.y }, { x: city.x, y: city.y }, { toCityId: cityId, fromCityId: army.fromCity }) : void 0;
    const r = armyOrder(app, armyId, "move", { cityId, path });
    app.store.toast(r.message || (r.ok ? "\u5DF2\u4E0B\u4EE4" : "\u6307\u4EE4\u5931\u6557"), r.ok ? "good" : "bad", 3200);
    if (r.ok) {
      app.store.save("auto");
      app.refresh();
    }
    return true;
  }

  // app/src/ui/hud.ts
  var CATEGORY_NAMES = { domestic: "\u5167\u653F", diplomacy: "\u5916\u4EA4", military: "\u8ECD\u4E8B" };
  function createMainScreen(app) {
    const el2 = document.createElement("section");
    el2.className = "ui-screen main-screen";
    el2.innerHTML = `
    <div class="map-backdrop"></div>
    <div class="hud-top" id="hud-top"></div>
    <div class="hud-left" id="hud-left"></div>
    <div class="hud-prompt" id="hud-prompt"></div>
    <aside class="city-panel" id="city-panel"></aside>
    <button class="cp-expand" data-act="expandCityPanel" type="button" aria-label="\u5C55\u958B\u57CE\u6C60\u9762\u677F"><span>\u57CE</span><i>\u6C60</i><em>\u25C2</em></button>
    <button class="city-drawer-toggle" data-act="toggleDrawer" type="button"><span>\u57CE</span><i>\u6C60</i></button>
    <div class="hud-bottom" id="hud-bottom"></div>
    <div class="hud-corner tl"></div><div class="hud-corner tr"></div><div class="hud-corner bl"></div><div class="hud-corner br"></div>
  `;
    const topEl = el2.querySelector("#hud-top");
    const leftEl = el2.querySelector("#hud-left");
    const promptEl = el2.querySelector("#hud-prompt");
    const panelEl = el2.querySelector("#city-panel");
    const bottomEl = el2.querySelector("#hud-bottom");
    const expandEl = el2.querySelector(".cp-expand");
    const CP_KEY = "rotk3hd2d.cityPanelCollapsed";
    let cityPanelCollapsed = false;
    try {
      cityPanelCollapsed = localStorage.getItem(CP_KEY) === "1";
    } catch {
    }
    function applyCityPanelState() {
      panelEl.classList.toggle("collapsed", cityPanelCollapsed);
      expandEl.classList.toggle("show", cityPanelCollapsed);
    }
    const state = () => getState(app);
    let mapLayer = null;
    let ended = false;
    const canvasEl = document.getElementById("world-canvas");
    const onCityClick = (ev) => {
      const id = ev.detail?.cityId;
      if (id == null) return;
      if (armyPickTarget() && handleArmyPick(app, Number(id))) return;
      selectCity(Number(id));
    };
    const onArmyClick = (ev) => {
      const armyId = ev.detail?.armyId;
      if (!armyId) return;
      try {
        app.renderer.setSelectedArmy(armyId);
      } catch {
      }
      app.store.toast("\u5DF2\u9078\u4E2D\u90E8\u968A\uFF1A\u91D1\u8272\u865B\u7DDA\u70BA\u5176\u884C\u8ECD\u8DEF\u7DDA", "info", 2400);
      openArmyOrderPanel(app, String(armyId));
    };
    const onCityDbl = (ev) => {
      const id = ev.detail?.cityId;
      if (id != null) openCity(Number(id));
    };
    window.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && armyPickTarget()) {
        ev.preventDefault();
        ev.stopPropagation();
        cancelArmyPick();
        app.store.toast("\u5DF2\u53D6\u6D88\u8B8A\u66F4\u76EE\u7684\u5730", "info");
      }
    }, true);
    if (canvasEl) {
      canvasEl.addEventListener("rotk:cityclick", onCityClick);
      canvasEl.addEventListener("rotk:citydblclick", onCityDbl);
      canvasEl.addEventListener("rotk:armyclick", onArmyClick);
    }
    setTimeout(() => {
      if (!state()) return;
      mapLayer = new MapLayer(app, selectCity, openCity);
      mapLayer.refresh();
    }, 0);
    function selectCity(id) {
      const s = state();
      if (!s) return;
      if (cityPanelCollapsed) {
        cityPanelCollapsed = false;
        try {
          localStorage.setItem(CP_KEY, "0");
        } catch {
        }
        applyCityPanelState();
      }
      try {
        app.renderer.setSelectedArmy(null);
      } catch {
      }
      if (s.selectedCity === id) return;
      s.selectedCity = id;
      app.store.setState(s);
    }
    function openCity(id) {
      const s = state();
      if (!s) return;
      s.selectedCity = id;
      app.store.setState(s);
      app.nav.returnTo = "main";
      app.go("city", { cityId: id, returnTo: "main" });
    }
    function currentCity() {
      const s = state();
      return s && s.selectedCity != null ? s.cities[s.selectedCity] : null;
    }
    function updateTop() {
      const s = state();
      if (!s) {
        topEl.innerHTML = "";
        return;
      }
      const f = s.factions[s.playerFaction];
      const cities = factionCities(s, s.playerFaction);
      const gold = cities.reduce((a, c) => a + c.gold, 0);
      const rice = cities.reduce((a, c) => a + c.rice, 0);
      const troops = cities.reduce((a, c) => a + c.troops, 0);
      const total = Object.keys(s.cities).length || 40;
      const p = clamp(cities.length / total * 100, 0, 100);
      const ruler = rulerOf2(s, s.playerFaction);
      topEl.innerHTML = `
      <div class="ht-left">
        <div class="ht-date"><b class="serif">${s.year}</b><span>\u5E74</span><b class="ht-month serif">${monthLabel(s.month)}</b></div>
        <div class="ht-vsep"></div>
        <div class="ht-faction" style="--fc:${f?.color || "#d8b36a"};--fa:${f?.accent || "#f0d79a"}">
          ${flagHtml(app, s.playerFaction, "ht-flag")}
          <div class="ht-faction-txt"><b class="serif">${esc(s.playerFaction)}\u8ECD</b><small>\u541B\u4E3B ${esc(ruler?.name || "\u2014")}</small></div>
        </div>
      </div>
      <div class="ht-res">
        <div class="ht-res-item"><i>\u91D1</i><b>${fmtWan(gold)}</b></div>
        <div class="ht-res-item"><i>\u7C73</i><b>${fmtWan(rice)}</b></div>
        <div class="ht-res-item"><i>\u5175</i><b>${fmtWan(troops)}</b></div>
        <div class="ht-res-item"><i>\u57CE</i><b>${cities.length}<em>/${total}</em></b></div>
      </div>
      <div class="ht-right">
        <div class="ht-unify">
          <span class="hu-label">\u7D71\u4E00\u9032\u5EA6</span>
          <div class="hu-bar"><i style="width:${p}%"></i></div>
          <b class="serif">${Math.round(p)}%</b>
        </div>
        <span class="ht-phase-chip ${s.phase === "domestic" ? "domestic" : "march"}"><i></i>${s.phase === "domestic" ? "\u8996\u5BDF\u60C5\u6CC1" : "\u884C\u8ECD"}</span>
        <button class="ht-sys" data-act="system" type="button" aria-label="\u7CFB\u7D71\u9078\u55AE"><span>\u2630</span></button>
      </div>
    `;
    }
    function updateLeft() {
      const s = state();
      if (!s) {
        leftEl.innerHTML = "";
        return;
      }
      const own = playerCities(app);
      const available = own.reduce((sum, c) => sum + availableOfficers(s, c.id).length, 0);
      const totalOfficers = own.reduce((sum, c) => sum + cityOfficers(s, c.id).length, 0);
      if (s.phase === "domestic") {
        const lockedCat = monthCategoryOf(app);
        const cats = [
          { id: "domestic", icon: "\u653F", name: "\u5167\u653F", sub: "\u958B\u767C \xB7 \u798F\u5229 \xB7 \u7A05\u7387" },
          { id: "diplomacy", icon: "\u4EA4", name: "\u5916\u4EA4", sub: "\u540C\u76DF \xB7 \u8A08\u7B56 \xB7 \u501F\u6B3E" },
          { id: "military", icon: "\u6B66", name: "\u8ECD\u4E8B", sub: "\u5FB5\u5175 \xB7 \u8A13\u7DF4 \xB7 \u4EBA\u6750" }
        ];
        leftEl.innerHTML = `
        <div class="hl-head"><span class="serif">\u57FA\u672C\u547D\u4EE4</span><em>\u6BCF\u6708\u64C7\u4E00\u985E</em></div>
        <div class="hl-cats">
          ${cats.map((c) => `<button class="cmd-cat ${lockedCat ? lockedCat === c.id ? "active" : "locked" : ""}" data-act="category" data-cat="${c.id}" type="button">
            <span class="cc-seal serif">${c.icon}</span>
            <span class="cc-body"><b class="serif">${c.name}</b><small>${c.sub}</small></span>
            <span class="cc-arrow">\u203A</span>
          </button>`).join("")}
        </div>
        ${lockedCat ? `<div class="hl-lock">\u672C\u6708\u5DF2\u5B9A\u300C${CATEGORY_NAMES[lockedCat] || lockedCat}\u300D</div>` : ""}
        <button class="cmd-end" data-act="endPhase" type="button"><b class="serif">\u7D50\u675F\u8996\u5BDF</b><span>\u9032\u5165\u884C\u8ECD\u9762</span><i>\u2192</i></button>
        <div class="hl-caption"><span>\u53EF\u6D3E\u6B66\u5C07</span><b>${available}</b><em>/ ${totalOfficers}</em></div>
      `;
      } else {
        leftEl.innerHTML = `
        <div class="hl-head"><span class="serif">\u884C\u8ECD\u547D\u4EE4</span><em>\u5076\u6578\u6708</em></div>
        <div class="hl-cats">
          <button class="cmd-cat march" data-act="goArmy" type="button">
            <span class="cc-seal serif">\u9663</span>
            <span class="cc-body"><b class="serif">\u51FA\u9663</b><small>\u7DE8\u6210\u90E8\u968A \xB7 \u6307\u5B9A\u8DEF\u7DDA</small></span>
            <span class="cc-arrow">\u203A</span>
          </button>
          <button class="cmd-cat march" data-act="armyList" type="button">
            <span class="cc-seal serif">\u8ECD</span>
            <span class="cc-body"><b class="serif">\u90E8\u968A</b><small>\u5DF2\u51FA\u9663\u90E8\u968A\u4E00\u89BD</small></span>
            <span class="cc-arrow">\u203A</span>
          </button>
        </div>
        <button class="cmd-end" data-act="endPhase" type="button"><b class="serif">\u7D50\u675F\u884C\u8ECD</b><span>\u6708\u672B\u7D50\u7B97</span><i>\u2192</i></button>
        <div class="hl-caption"><span>\u5269\u9918\u51FA\u9663</span><b>${availableArmies2(app)}</b><em>/ 4 \u6B21</em></div>
      `;
      }
    }
    function updatePrompt() {
      const s = state();
      if (!s) {
        promptEl.innerHTML = "";
        return;
      }
      const ruler = rulerOf2(s, s.playerFaction);
      const city = currentCity();
      const line = s.phase === "domestic" ? city ? `${esc(city.name)}\u5DF2\u9078\u3002\u672C\u6708\u8981\u4E0B\u4F55\u547D\u4EE4\uFF1F` : "\u4E3B\u516C\uFF0C\u672C\u6708\u8981\u4E0B\u4F55\u547D\u4EE4\uFF1F" : "\u4E3B\u516C\uFF0C\u8981\u6D3E\u8AB0\u51FA\u9663\uFF1F";
      promptEl.innerHTML = `
      <div class="hp-avatar">${portraitHtml(app, ruler?.name || s.playerFaction, 40)}</div>
      <div class="hp-bubble">
        <div class="hp-name serif">${esc(ruler?.name || s.playerFaction)}<span>\u8ECD\u5E2B\u9032\u8A00</span></div>
        <p class="serif">${line}</p>
      </div>
    `;
    }
    function updatePanel() {
      const s = state();
      if (!s) {
        panelEl.innerHTML = "";
        return;
      }
      const city = currentCity();
      if (!city) {
        panelEl.innerHTML = `
        <div class="cp-empty">
          <div class="cp-empty-mark serif">\u57CE</div>
          <h3 class="serif">\u672A\u9078\u64C7\u57CE\u6C60</h3>
          <p>\u9EDE\u64CA\u5730\u5716\u4E0A\u7684\u57CE\u6C60\u3002</p>
          <button class="btn small" data-act="cityRoster" type="button">\u57CE\u6C60\u4E00\u89BD</button>
        </div>`;
        return;
      }
      const isOwn = city.faction === s.playerFaction;
      const gov = city.governor != null ? s.officers[city.governor] : null;
      const officers = cityOfficers(s, city.id);
      const away = cityOfficersAway(s, city.id);
      const spent = officers.filter((o) => s.spentOfficers.includes(o.id)).length;
      const accent = factionColor(app, city.faction);
      const banner = bgStyle(app, cityBackgroundKey(city.region));
      panelEl.innerHTML = `
      <button class="cp-close" data-act="toggleDrawer" type="button" aria-label="\u95DC\u9589">\u2715</button>
      <button class="cp-collapse" data-act="collapseCityPanel" type="button" aria-label="\u6536\u5408\u57CE\u6C60\u9762\u677F">\u203A</button>
      <div class="cp-banner ${banner ? "" : "cp-banner-fallback"}" ${banner}>
        <div class="cp-banner-shade"></div>
        <div class="cp-banner-txt">
          <span class="cp-crumb serif">${String(city.id).padStart(2, "0")} \xB7 ${esc(city.region)}</span>
          <h2 class="serif">${esc(city.name)}</h2>
          <em style="--fc:${accent}">${esc(city.faction || "\u7A7A\u57CE")}${city.faction ? "\u8ECD" : ""} \xB7 \u592A\u5B88 ${esc(gov?.name || "\u2014")}</em>
        </div>
      </div>
      <div class="cp-res">
        <div class="cp-res-item"><span>\u91D1</span><b class="serif">${fmtWan(city.gold)}</b></div>
        <div class="cp-res-item"><span>\u7C73</span><b class="serif">${fmtWan(city.rice)}</b></div>
        <div class="cp-res-item"><span>\u5175</span><b class="serif">${fmtWan(city.troops)}</b></div>
      </div>
      <div class="cp-bars-v2">
        ${bar("\u7D71\u6CBB", city.publicOrder, 100, city.publicOrder < 50 ? "danger" : "good")}
        ${bar("\u58EB\u6C23", city.morale, 100, "gold")}
        ${bar("\u9632\u79A6", city.defense, 100, "azure")}
      </div>
      <div class="cp-officers-h">
        <div class="cph-head"><b class="serif">\u6B66\u5C07</b><span>\u5728\u57CE ${officers.length}${away.length ? ` \xB7 \u51FA\u9663 ${away.length}` : ""}${isOwn ? ` \xB7 \u53EF\u6D3E ${Math.max(0, officers.length - spent)}` : ""}</span><button class="mini-btn" data-act="officerRoster" data-scope="city" type="button">\u5168\u90E8</button></div>
        <div class="cph-scroll">
          ${officers.length ? officers.map((o) => {
        const acted = s.spentOfficers.includes(o.id);
        return `<button class="cph-card ${acted ? "acted" : ""}" data-act="officer" data-officer="${o.id}" data-city="${city.id}" type="button">
              ${portraitHtml(app, o.name, 52)}
              <b class="serif">${esc(o.name)}</b>
              <small>Lv${o.level}</small>
              <span class="cph-meta"><i>\u5FE0 ${o.faction ? o.loyalty : "\u2014"}</i><i>\u9AD4 ${Math.round(o.stamina)}</i></span>
              ${acted ? '<em class="cph-acted">\u5DF2\u884C\u52D5</em>' : ""}
            </button>`;
      }).join("") : ""}
          ${away.map((o) => '<button class="cph-card away" data-act="officer" data-officer="' + o.id + '" data-city="' + city.id + '" type="button">' + portraitHtml(app, o.name, 52) + '<b class="serif">' + esc(o.name) + "</b><small>Lv" + o.level + '</small><span class="cph-meta"><i>\u5FE0 ' + (o.faction ? o.loyalty : "\u2014") + "</i><i>\u9AD4 " + Math.round(o.stamina) + '</i></span><em class="cph-acted">\u51FA\u9663\u4E2D</em></button>').join("")}
          ${officers.length || away.length ? "" : '<div class="cpo-empty">' + (city.faction ? "\u6B64\u57CE\u66AB\u7121\u6B66\u5C07\u99D0\u5B88" : "\u7A7A\u57CE \xB7 \u7121\u5B88\u8ECD") + "</div>"}
        </div>
      </div>
      <footer class="cp-actions">
        <button class="btn small ghost" data-act="cityOpen" type="button">\u9032\u57CE</button>
        ${isOwn ? `<button class="btn small primary" data-act="cityCommand" type="button" ${s.phase === "domestic" ? "" : "disabled"}>\u547D\u4EE4</button>` : '<button class="btn small" data-act="intelCity" type="button">\u60C5\u5831</button>'}
        ${isOwn ? `<button class="btn small" data-act="cityArmy" type="button" ${s.phase === "march" ? "" : "disabled"}>\u51FA\u9663</button>` : ""}
      </footer>
    `;
    }
    function updateBottom() {
      bottomEl.innerHTML = `
      <div class="hb-group">
        <button class="hb-button" data-act="openListMenu" type="button"><b class="serif">\u4E00\u89BD</b><span>\u25BE</span></button>
      </div>
      <div class="hb-sep"></div>
      <div class="hb-group">
        <button class="hb-button" data-act="log" type="button"><b class="serif">\u65E5\u8A8C</b><span>\u8ECD\u5831</span></button>
        <button class="hb-button" data-act="battle" type="button"><b class="serif">\u6F14\u6B66</b><span>\u9810\u89BD</span></button>
      </div>
      <div class="hb-sep"></div>
      <div class="hb-group">
        <button class="hb-button" data-act="save" type="button"><b class="serif">\u5B58\u6A94</b></button>
        <button class="hb-button" data-act="settings" type="button"><b class="serif">\u8A2D\u5B9A</b></button>
        <button class="hb-button" data-act="help" type="button"><b class="serif">\u8AAA\u660E</b></button>
      </div>
      <div class="hb-hint-v2">Esc \u8FD4\u56DE \xB7 Enter \u78BA\u8A8D</div>
    `;
    }
    function openListMenu() {
      app.modal.open({
        title: "\u4E00 \u89BD",
        width: 440,
        body: `<div class="list-menu">
        <button data-list="officerRoster" type="button"><b class="serif">\u6B66\u5C07\u4E00\u89BD</b><span>\u6211\u8ECD\u6B66\u5C07 \xB7 \u7B49\u7D1A\u8207\u4E94\u7DAD</span></button>
        <button data-list="cityRoster" type="button"><b class="serif">\u57CE\u6C60\u4E00\u89BD</b><span>\u5929\u4E0B\u56DB\u5341\u57CE \xB7 \u6240\u5C6C\u8207\u5175\u529B</span></button>
        <button data-list="factions" type="button"><b class="serif">\u52E2\u529B\u4E00\u89BD</b><span>\u7FA4\u96C4\u95DC\u4FC2 \xB7 \u57CE\u6C60\u8207\u6B66\u5C07\u6578</span></button>
        <button data-list="battle" type="button"><b class="serif">\u6F14\u6B66\u5834</b><span>\u6230\u9B25\u8207\u4E00\u9A0E\u8A0E\u9810\u89BD</span></button>
      </div>`
      });
      app.modal.layer.querySelectorAll("[data-list]").forEach((b) => b.addEventListener("click", () => {
        const kind = b.dataset.list;
        app.modal.closeAll();
        if (kind === "officerRoster") openOfficerRoster(app, { scope: "own", title: "\u6211\u8ECD\u6B66\u5C07\u4E00\u89BD" });
        else if (kind === "cityRoster") openCityRoster(app);
        else if (kind === "factions") openFactionPanel(app);
        else if (kind === "battle") openBattleMenu();
      }));
    }
    function refreshAll() {
      updateTop();
      updateLeft();
      updatePrompt();
      updatePanel();
      updateBottom();
      mapLayer?.refresh();
      checkEnding();
    }
    function checkEnding() {
      const s = state();
      if (!s || ended) return;
      const info = gameOverInfo(app);
      if (info.over) {
        ended = true;
        app.go("ending", { ending: info.kind, score: info.tier, returnTo: "title" });
      }
    }
    function endPhase() {
      const s = state();
      if (!s) return;
      const isDomestic = s.phase === "domestic";
      app.modal.open({
        title: isDomestic ? "\u7D50\u675F\u8996\u5BDF" : "\u7D50\u675F\u884C\u8ECD",
        width: 480,
        body: `<div class="confirm-body"><div class="confirm-icon">\u25C6</div><p class="serif confirm-text">${isDomestic ? "\u7D50\u675F\u672C\u6708\u8996\u5BDF\u90E8\u7F72\uFF0C\u9032\u5165\u884C\u8ECD\u9762\uFF1F" : "\u7D50\u675F\u884C\u8ECD\u9762\uFF0C\u9032\u884C\u6708\u672B\u7D50\u7B97\uFF1F"}</p></div>`,
        actions: [
          { label: "\u518D\u60F3\u60F3", cls: "ghost" },
          { label: "\u78BA\u5B9A", primary: true, onClick: () => {
            const before = (s.armies || []).filter((a) => a.faction === s.playerFaction && a.state !== "destroyed").map((a) => ({ id: a.id, x: a.x, y: a.y }));
            const events = isDomestic ? finishDomesticPhase2(app) : finishMarchPhase2(app);
            app.store.setState(s);
            const moved = (s.armies || []).filter((a) => a.faction === s.playerFaction && a.state !== "destroyed").map((a) => {
              const b = before.find((x) => x.id === a.id);
              return b && (Math.abs(a.x - b.x) > 0.5 || Math.abs(a.y - b.y) > 0.5) ? { a, b } : null;
            }).filter(Boolean);
            const nav = handleGameEvents(app, events);
            app.store.toast(isDomestic ? "\u9032\u5165\u884C\u8ECD\u9762\uFF0C\u8ACB\u6D3E\u5175\u51FA\u9663" : "\u6708\u672B\u7D50\u7B97\u5B8C\u6210\uFF0C\u8FCE\u4F86\u65B0\u7684\u4E00\u6708", "good");
            app.store.save("auto");
            if (nav.navigated) return;
            refreshAll();
            if (moved.length) {
              let chained = Promise.resolve();
              for (const m of moved) {
                chained = chained.then(() => playMarch(app, [{ x: m.b.x, y: m.b.y }, { x: m.a.x, y: m.a.y }], { faction: s.playerFaction, duration: 1200 }).catch(() => void 0));
              }
              void chained;
            }
          } }
        ]
      });
    }
    function openBattleMenu() {
      app.modal.open({
        title: "\u6F14 \u6B66 \u5834",
        subtitle: "\u4EE5\u76EE\u524D\u6B66\u5C07\u8207\u57CE\u6C60\u8CC7\u6599\u6392\u6F14\u6230\u9B25\uFF08\u9810\u89BD\uFF09",
        width: 620,
        body: `<div class="demo-grid">
        <button class="demo-card" data-demo="field" type="button"><b class="serif">\u91CE \u6230</b><span>\u90E8\u968A\u6230 \xB7 \u4E94\u9663\u5F62 \xB7 \u8A08\u7565</span></button>
        <button class="demo-card" data-demo="siege" type="button"><b class="serif">\u653B \u57CE \u6230</b><span>\u653B\u57CE \xB7 \u65E5\u6578 \xB7 \u57CE\u9632</span></button>
        <button class="demo-card" data-demo="duel" type="button"><b class="serif">\u4E00 \u9A0E \u8A0E</b><span>\u4E0A\u4E2D\u4E0B\u6BB5 \xB7 \u81EA\u52D5/\u624B\u52D5</span></button>
      </div>
      <p class="demo-tip">\u6F14\u6B66\u4E0D\u5F71\u97FF\u6B63\u5F0F\u9032\u5EA6\uFF0C\u7528\u65BC\u6AA2\u8996\u6230\u9B25\u754C\u9762\u8207\u6F14\u51FA\u3002</p>`
      });
      app.modal.layer.querySelectorAll("[data-demo]").forEach((b) => b.addEventListener("click", () => {
        const kind = b.dataset.demo;
        app.modal.closeAll();
        if (kind === "duel") {
          app.nav.duel = mockDuel(app);
          app.go("duel", { returnTo: "main", duel: app.nav.duel });
        } else {
          const s = state();
          const own = playerCities(app)[0];
          const target = s ? Object.values(s.cities).find((c) => c.faction && c.faction !== s.playerFaction) : null;
          const battle = mockBattle(app, { terrain: kind === "siege" ? "city" : "plain", attackerCity: own?.id, defenderCity: target?.id, siege: kind === "siege" });
          app.nav.battle = battle;
          app.go("battle", { returnTo: "main", battle });
        }
      }));
    }
    function openArmyScreen() {
      const s = state();
      if (!s) return;
      if (s.phase !== "march") {
        app.store.toast("\u884C\u8ECD\u9762\uFF08\u5076\u6578\u6708\uFF09\u65B9\u53EF\u51FA\u9663", "info");
        return;
      }
      const city = currentCity();
      app.nav.returnTo = "main";
      app.go("army", { cityId: city?.id, returnTo: "main" });
    }
    function showArmyList() {
      const s = state();
      if (!s) return;
      if (!s.armies?.length) {
        app.store.toast("\u76EE\u524D\u6C92\u6709\u51FA\u9663\u90E8\u968A", "info");
        return;
      }
      app.modal.open({
        title: "\u51FA \u9663 \u90E8 \u968A",
        width: 720,
        body: `<div class="army-mini-list">${s.armies.map((a) => {
          const names = a.officerIds.map((id) => s.officers[id]?.name).filter(Boolean).join("\u3001");
          return `<div class="army-mini"><b class="serif">${esc(names || "\u90E8\u968A")}</b><span>\u5175 ${fmt2(a.troops)} \xB7 \u91D1 ${fmt2(a.gold)} \xB7 \u7C73 ${fmt2(a.rice)} \xB7 \u72C0\u614B ${a.state}</span><span>\u76EE\u6A19\uFF1A${a.targetCity ? esc(s.cities[a.targetCity]?.name || "") : "\u884C\u8ECD\u4E2D"}</span></div>`;
        }).join("")}</div>`,
        actions: [{ label: "\u95DC\u9589", primary: true }]
      });
    }
    el2.addEventListener("click", (ev) => {
      const target = ev.target;
      const btn = target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      const s = state();
      if (!s) return;
      switch (act) {
        case "category": {
          if (s.phase !== "domestic") {
            app.store.toast("\u76EE\u524D\u70BA\u884C\u8ECD\u9762", "info");
            return;
          }
          const lockedCat = monthCategoryOf(app);
          if (lockedCat && lockedCat !== btn.dataset.cat) {
            app.store.toast(`\u672C\u6708\u5DF2\u5B9A\u300C${CATEGORY_NAMES[lockedCat] || lockedCat}\u300D\uFF0C\u60C5\u5831\u9664\u5916`, "bad");
            return;
          }
          const city = currentCity();
          if (!city || city.faction !== s.playerFaction) {
            app.store.toast("\u8ACB\u5148\u9078\u64C7\u672C\u8ECD\u57CE\u6C60", "info");
            return;
          }
          openCommandFlow(app, btn.dataset.cat, city.id);
          break;
        }
        case "endPhase":
          endPhase();
          break;
        case "goArmy":
          openArmyScreen();
          break;
        case "armyList":
          showArmyList();
          break;
        case "toggleDrawer":
          panelEl.classList.toggle("open");
          break;
        case "collapseCityPanel":
          cityPanelCollapsed = true;
          try {
            localStorage.setItem(CP_KEY, "1");
          } catch {
          }
          applyCityPanelState();
          break;
        case "expandCityPanel":
          cityPanelCollapsed = false;
          try {
            localStorage.setItem(CP_KEY, "0");
          } catch {
          }
          applyCityPanelState();
          break;
        case "cityOpen":
          if (s.selectedCity != null) openCity(s.selectedCity);
          break;
        case "cityCommand": {
          const city = currentCity();
          if (!city) return;
          if (city.faction !== s.playerFaction) {
            app.store.toast("\u53EA\u80FD\u5C0D\u672C\u8ECD\u57CE\u6C60\u4E0B\u4EE4", "bad");
            return;
          }
          openCategoryChooser(app, city.id);
          break;
        }
        case "cityArmy":
          openArmyScreen();
          break;
        case "officer": {
          const ids = btn.dataset.city ? cityOfficers(s, Number(btn.dataset.city)).map((o) => o.id) : [];
          const oid = Number(btn.dataset.officer);
          app.nav.officerIds = ids.length ? ids : [oid];
          app.nav.officerIndex = Math.max(0, app.nav.officerIds.indexOf(oid));
          app.nav.officerTitle = s.cities[Number(btn.dataset.city)]?.name + " \xB7 \u6B66\u5C07";
          app.nav.returnTo = "main";
          app.go("officer");
          break;
        }
        case "officerRoster":
          openOfficerRoster(app, { scope: btn.dataset.scope || "own", cityId: s.selectedCity ?? void 0, title: btn.dataset.scope === "city" ? currentCity()?.name + " \u6B66\u5C07" : "\u6211\u8ECD\u6B66\u5C07\u4E00\u89BD" });
          break;
        case "cityRoster":
          openCityRoster(app);
          break;
        case "factions":
          openFactionPanel(app);
          break;
        case "log":
          openLogPanel(app);
          break;
        case "save":
          openSaveLoadPanel(app, { mode: "save" });
          break;
        case "settings":
          openSettingsPanel(app);
          break;
        case "help":
          openHelpPanel(app);
          break;
        case "system":
          openSystemMenu(app);
          break;
        case "battle":
          openBattleMenu();
          break;
        case "openListMenu":
          openListMenu();
          break;
        case "intelCity": {
          const city = currentCity();
          if (!city) return;
          app.store.toast(`${city.name}\uFF1A\u5175 ${fmt2(city.troops)}\u30FB\u9632\u79A6 ${city.defense}%\u30FB\u592A\u5B88 ${city.governor != null ? s.officers[city.governor]?.name : "\u2014"}`, "info", 3600);
          break;
        }
      }
    });
    return {
      el: el2,
      show() {
        if (!state()) {
          app.go("title");
          return;
        }
        if (mapLayer) mapLayer.setVisible(true);
        refreshAll();
        setTimeout(() => mapLayer?.setActive(true), 30);
      },
      hide() {
        app.modal.closeAll();
        mapLayer?.setActive(false);
        panelEl.classList.remove("open");
      },
      refresh() {
        if (!el2.classList.contains("is-active")) return;
        refreshAll();
      }
    };
  }

  // app/src/ui/city.ts
  function createCityScreen(app) {
    const el2 = document.createElement("section");
    el2.className = "ui-screen city-screen city-v2-screen";
    let cityId = null;
    let tab = "overview";
    function office2(o) {
      const lvl = Math.max(1, Math.min(5, Math.round((o.civilRank || 100) / 100) + 1));
      if ((o.militaryRank || 0) > (o.civilRank || 0)) return ["", "\u5927\u5C07\u8ECD", "\u8ECA\u9A0E\u5C07\u8ECD", "\u9A43\u9A0E\u5C07\u8ECD", "\u504F\u5C07\u8ECD", "\u6B66\u5B98"][lvl];
      return ["", "\u4E1E\u76F8", "\u5C1A\u66F8\u4EE4", "\u53F8\u5F92", "\u4F8D\u4E2D", "\u6587\u5B98"][lvl];
    }
    function render() {
      const s = getState(app);
      const id = app.nav.cityId ?? s?.selectedCity ?? null;
      const city = s && id != null ? s.cities[id] : null;
      if (!s || !city) {
        el2.innerHTML = '<div class="city-empty-msg serif">\u57CE\u6C60\u8CC7\u6599\u4E0D\u5B58\u5728\u3002</div>';
        return;
      }
      cityId = city.id;
      const isOwn = city.faction === s.playerFaction;
      const gov = city.governor != null ? s.officers[city.governor] : null;
      const strategistId = s.flags["strategist_" + city.id];
      const strategist = strategistId != null ? s.officers[strategistId] : null;
      const officers = cityOfficers(s, city.id);
      const spent = officers.filter((o) => s.spentOfficers.includes(o.id)).length;
      const accent = factionColor(app, city.faction);
      const banner = bgStyle(app, cityBackgroundKey(city.region));
      el2.innerHTML = `
      <div class="city-v2-bg"></div>
      <div class="city-hero ${banner ? "" : "hero-fallback"}" ${banner}>
        <div class="city-hero-shade"></div>
        <div class="city-hero-top">
          <button class="hero-back" data-act="back" type="button">\u2190 \u8FD4\u56DE</button>
          <span class="hero-date serif">${s.year}\u5E74 ${monthLabel(s.month)} \xB7 ${s.phase === "domestic" ? "\u8996\u5BDF\u60C5\u6CC1" : "\u884C\u8ECD"}</span>
        </div>
        <div class="city-hero-title">
          <span class="cht-no serif">${String(city.id).padStart(2, "0")}</span>
          <div>
            <h1 class="serif">${esc(city.name)}</h1>
            <p><span style="color:${accent}">${esc(city.faction || "\u7A7A\u57CE")}${city.faction ? "\u8ECD" : ""}</span><i></i>${esc(city.region)}<i></i>\u592A\u5B88 ${esc(gov?.name || "\u2014")}</p>
          </div>
        </div>
        <div class="city-hero-actions">
          ${isOwn ? `<button class="btn small primary" data-act="command" type="button" ${s.phase === "domestic" ? "" : "disabled"}>\u4E0B\u547D\u4EE4</button>` : `<button class="btn small" data-act="intel" type="button">\u60C5\u5831</button>`}
          ${isOwn && s.phase === "march" ? '<button class="btn small" data-act="army" type="button">\u51FA\u9663</button>' : ""}
        </div>
      </div>

      <nav class="city-tabs">
        <button class="city-tab ${tab === "overview" ? "active" : ""}" data-tab="overview" type="button">\u6982\u6CC1</button>
        <button class="city-tab ${tab === "officers" ? "active" : ""}" data-tab="officers" type="button">\u6B66\u5C07 <em>${officers.length}</em></button>
        <button class="city-tab ${tab === "log" ? "active" : ""}" data-tab="log" type="button">\u8ECD\u5831</button>
        <span class="city-tabs-line"></span>
      </nav>

      <div class="city-v2-body">
        ${tab === "overview" ? renderOverview(s, city, gov, strategist, officers, spent) : tab === "officers" ? renderOfficers(s, city, officers) : renderLog(s)}
      </div>

      <footer class="city-v2-foot">
        <button class="btn ghost" data-act="back" type="button">\u8FD4\u56DE\u5730\u5716</button>
        <span class="cv-foot-info serif">${esc(city.region)} \xB7 \u5175 ${fmt2(city.troops)} \xB7 \u9632\u79A6 ${city.defense}%</span>
        <button class="btn" data-act="roster" type="button">\u6B66\u5C07\u540D\u518A</button>
      </footer>
    `;
      bind();
    }
    function cityNote(city) {
      const lines = [];
      if (city.publicOrder >= 70) lines.push("\u6C11\u5FC3\u5B89\u5B9A\uFF0C\u5E02\u4E95\u7E41\u69AE\u3002");
      else if (city.publicOrder >= 50) lines.push("\u6C11\u5FC3\u5C1A\u53EF\uFF0C\u5B9C\u52E4\u52A0\u64AB\u6064\u3002");
      else lines.push("\u6C11\u6028\u6F38\u751F\uFF0C\u7576\u901F\u65BD\u4EC1\u653F\u3002");
      if (city.troops >= 8e3) lines.push("\u5175\u7532\u5145\u8DB3\uFF0C\u53EF\u582A\u4E00\u6230\u3002");
      else if (city.troops >= 3e3) lines.push("\u5175\u529B\u5C1A\u53EF\uFF0C\u5B9C\u589E\u9632\u52D9\u3002");
      else lines.push("\u57CE\u9632\u7A7A\u865B\uFF0C\u9700\u901F\u5FB5\u5175\u3002");
      if (city.gold >= 6e3 && city.rice >= 2e3) lines.push("\u5E9C\u5EAB\u5145\u76C8\uFF0C\u7CE7\u8349\u7121\u865E\u3002");
      else if (city.gold < 1500 || city.rice < 600) lines.push("\u5E9C\u5EAB\u898B\u5E95\uFF0C\u6050\u6709\u65B7\u708A\u4E4B\u6182\u3002");
      else lines.push("\u9322\u7CE7\u5C1A\u8DB3\uFF0C\u5B9C\u7A4D\u84C4\u4EE5\u5099\u6230\u3002");
      return lines.join("\u3000");
    }
    function renderOverview(s, city, gov, strategist, officers, spent) {
      return `
      <div class="cv2-overview">
        <section class="cv2-card cv2-numbers">
          <div class="cv2-card-head"><h3 class="serif">\u5E9C\u5EAB</h3><span>\u91D1\u7C73\u8207\u4EBA\u53E3</span></div>
          <div class="cv2-num-grid">
            <div><span>\u91D1</span><b class="serif">${fmt2(city.gold)}</b></div>
            <div><span>\u7C73</span><b class="serif">${fmt2(city.rice)}</b></div>
            <div><span>\u6C11</span><b class="serif">${fmtWan(city.population)}</b></div>
            <div><span>\u7522\u696D\u503C</span><b class="serif">${fmt2(city.production)}</b></div>
            <div><span>\u5175\u529B</span><b class="serif">${fmt2(city.troops)}</b></div>
            <div><span>\u6B66\u5668</span><b class="serif">${fmt2(city.weapons)}</b></div>
          </div>
        </section>
        <section class="cv2-card cv2-govern">
          <div class="cv2-card-head"><h3 class="serif">\u6CBB\u7406</h3><span>\u6C11\u5FC3\u8207\u57CE\u9632</span></div>
          <div class="cv2-bars">
            ${bar("\u7D71\u6CBB\u5EA6", city.publicOrder, 100, city.publicOrder < 50 ? "danger" : "good")}
            ${bar("\u58EB\u6C23", city.morale, 100, "gold")}
            ${bar("\u9632\u79A6\u7387", city.defense, 100, "azure")}
          </div>
          <div class="cv2-people">
            <div><span>\u592A\u5B88</span><b class="serif">${esc(gov?.name || "\u2014")}</b></div>
            <div><span>\u8ECD\u5E2B</span><b class="serif">${esc(strategist?.name || "\u2014")}</b></div>
            <div><span>\u7A05\u7387</span><b class="serif">${city.taxRate}%</b></div>
            <div><span>\u672C\u6708\u884C\u52D5</span><b class="serif">${spent} / ${officers.length}</b></div>
          </div>
        </section>
        <section class="cv2-card cv2-note-card">
          <div class="cv2-card-head"><h3 class="serif">\u8ECD\u5E2B\u8A55\u8A9E</h3><span>\u4F9D\u57CE\u4E2D\u60C5\u52E2</span></div>
          <p class="serif">${esc(cityNote(city))}</p>
        </section>
      </div>`;
    }
    function renderOfficers(s, city, officers) {
      return `<div class="cv2-officers">
      ${officers.length ? officers.map((o) => `
        <button class="cv2-officer" data-officer="${o.id}" type="button">
          ${portraitHtml(app, o.name, 64)}
          <div class="cv2-o-main"><b class="serif">${esc(o.name)}</b><small>Lv${o.level} \xB7 ${esc(office2(o))}</small>
            <div class="cv2-o-abilities">
              <span>\u6B66 <b>${o.stats.might}</b></span><span>\u77E5 <b>${o.stats.intellect}</b></span><span>\u5FB3 <b>${o.stats.virtue}</b></span><span>\u5FE0 <b>${o.faction ? o.loyalty : "\u2014"}</b></span>
            </div>
          </div>
          <div class="cv2-o-army"><span>\u5175 ${fmt2(o.troops)}</span><span>\u58EB\u6C23 ${fmt2(o.morale)}</span><span>\u9AD4\u529B ${Math.round(o.stamina)}/${o.maxStamina}</span></div>
        </button>`).join("") : '<p class="empty-tip">\u6B64\u57CE\u66AB\u7121\u6B66\u5C07\u99D0\u5B88\u3002</p>'}
    </div>`;
    }
    function renderLog(s) {
      return `<div class="cv2-log">
      ${s.log.slice(0, 30).map((l) => `<div class="cv2-log-row tone-${l.tone || "info"}"><span class="serif">${l.year}/${l.month}</span><p>${esc(l.text)}</p></div>`).join("") || '<p class="empty-tip">\u66AB\u7121\u8ECD\u5831\u3002</p>'}
    </div>`;
    }
    function bind() {
      el2.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => {
        tab = b.dataset.tab;
        render();
      }));
      el2.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => act(b.dataset.act)));
      el2.querySelectorAll("[data-officer]").forEach((b) => b.addEventListener("click", () => {
        const s = getState(app);
        if (!s || cityId == null) return;
        const ids = cityOfficers(s, cityId).map((o) => o.id);
        const oid = Number(b.dataset.officer);
        app.nav.officerIds = ids;
        app.nav.officerIndex = Math.max(0, ids.indexOf(oid));
        app.nav.officerTitle = s.cities[cityId]?.name + " \xB7 \u6B66\u5C07";
        app.nav.returnTo = "city";
        app.go("officer", { officerIds: ids, officerIndex: app.nav.officerIndex, returnTo: "city" });
      }));
    }
    function act(a) {
      const s = getState(app);
      const city = s && cityId != null ? s.cities[cityId] : null;
      if (!s || !city) return;
      switch (a) {
        case "back": {
          if (app.store.screen === "city" && tabsFromHome) {
            app.nav.returnTo = app.nav.returnTo || "main";
          }
          const to = app.nav.returnTo || "main";
          app.nav.returnTo = void 0;
          app.go(to, { cityId: city.id });
          break;
        }
        case "roster": {
          app.nav.officerIds = cityOfficers(s, city.id).map((o) => o.id);
          app.nav.officerIndex = 0;
          app.nav.officerTitle = city.name + " \xB7 \u6B66\u5C07";
          app.nav.returnTo = "city";
          app.go("officer", { officerIds: app.nav.officerIds, officerIndex: 0, returnTo: "city" });
          break;
        }
        case "command": {
          if (s.phase !== "domestic") {
            app.store.toast("\u884C\u8ECD\u9762\u7121\u6CD5\u4E0B\u5167\u653F\u547D\u4EE4", "info");
            return;
          }
          openCategoryChooser(app, city.id);
          break;
        }
        case "army":
          app.nav.returnTo = "main";
          app.go("army", { cityId: city.id, returnTo: "main" });
          break;
        case "intel":
          app.store.toast(`${city.name}\uFF1A\u5175 ${fmt2(city.troops)} \xB7 \u9632\u79A6 ${city.defense}% \xB7 \u592A\u5B88 ${city.governor != null ? s.officers[city.governor]?.name : "\u2014"}`, "info", 3200);
          break;
      }
    }
    let tabsFromHome = false;
    window.addEventListener("keydown", (ev) => {
      if (!el2.classList.contains("is-active") || app.modal.depth > 0) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        act("back");
      }
    });
    return {
      el: el2,
      show() {
        tab = "overview";
        render();
      },
      hide() {
        el2.classList.remove("is-active");
      },
      refresh() {
        if (el2.classList.contains("is-active")) render();
      }
    };
  }

  // app/src/ui/officer.ts
  function office(o) {
    const lvl = Math.max(1, Math.min(5, Math.round((o.civilRank || 100) / 100) + 1));
    if ((o.militaryRank || 0) > (o.civilRank || 0)) return OFFICE_MILITARY[lvl];
    return OFFICE_CIVIL[lvl];
  }
  function createOfficerScreen(app) {
    const el2 = document.createElement("section");
    el2.className = "ui-screen officer-screen officer-v2-screen";
    let ids = [];
    let index = 0;
    function current() {
      const s = getState(app);
      if (!s) return null;
      if (!ids.length) {
        ids = Object.values(s.officers).filter((o2) => o2.status !== "dead").map((o2) => o2.id);
        const want = app.nav.officerIndex ?? 0;
        if (app.nav.officerIds?.length) {
          ids = app.nav.officerIds;
        }
        index = clamp(want, 0, ids.length - 1);
      }
      const id = ids[index];
      const o = s.officers[id];
      if (!o) return null;
      return { s, o, id };
    }
    function render() {
      const cur = current();
      if (!cur) {
        el2.innerHTML = '<div class="city-empty-msg">\u6B66\u5C07\u8CC7\u6599\u4E0D\u5B58\u5728\u3002</div>';
        return;
      }
      const { s, o, id } = cur;
      const od = officerData(app, id);
      const city = o.city != null ? s.cities[o.city] : null;
      const faction = o.faction ? s.factions[o.faction] : null;
      const ruler = o.faction ? rulerOf2(s, o.faction) : null;
      const color = factionColor(app, o.faction);
      const isLord = faction?.rulerId === o.id || ruler?.id === o.id;
      const stamina = clamp(o.stamina / Math.max(1, o.maxStamina) * 100, 0, 100);
      const scenarioInfo = od?.scenarios?.[String(s.scenarioId)];
      const title = app.nav.officerTitle || "\u6B66\u5C07\u540D\u518A";
      el2.innerHTML = `
      <div class="officer-bg" style="--oc:${color}"></div>
      <div class="officer-vignette"></div>
      <header class="of-top">
        <button class="top-back" data-act="back" type="button">\u2190 \u8FD4\u56DE</button>
        <div class="of-breadcrumb serif">${esc(title)} <i>\xB7</i> \u7B2C ${index + 1} / ${ids.length} \u4EBA</div>
        <div class="of-date serif">${s.year}\u5E74 ${monthLabel(s.month)}</div>
      </header>

      <div class="of-panel">
        <aside class="of-left">
          <div class="of-portrait-wrap">
            <div class="of-portrait-ring"></div>
            ${portraitHtml(app, o.name, 236, "of-portrait pt-xl")}
            <span class="of-level serif">Lv <b>${o.level}</b></span>
            <span class="of-seal serif" style="--fc:${color}">${esc((o.name || "\uFF1F").slice(0, 1))}</span>
          </div>
          <div class="of-identity">
            <h1 class="serif">${esc(o.name)}</h1>
            
            <div class="of-affil">
              ${flagHtml(app, o.faction)}<em style="color:${color}">${esc(o.faction ? o.faction + "\u8ECD" : "\u5728\u91CE")}</em>
              ${city ? `<i>\xB7</i><span>${esc(city.name)}</span>` : ""}
            </div>
          </div>
          <div class="of-ranks">
            <div class="of-rank"><span>\u5B98\u4F4D</span><b class="serif">${esc(isLord ? "\u541B\u4E3B" : office(o))}</b></div>
            <div class="of-rank"><span>\u7B49\u7D1A</span><b class="serif">${o.level}</b></div>
            <div class="of-rank"><span>\u6587\u5B98\u7D1A</span><b class="serif">${fmt2(o.civilRank)}</b></div>
            <div class="of-rank"><span>\u6B66\u5B98\u7D1A</span><b class="serif">${fmt2(o.militaryRank)}</b></div>
          </div>
          <div class="of-equipped">
            <span>\u6B66\u5668</span><b class="serif">${esc(o.weapon)}</b>
            <span>\u72C0\u614B</span><b class="serif ${o.status === "spent" ? "warn" : ""}">${{ active: "\u5F85\u547D", spent: "\u5DF2\u884C\u52D5", dead: "\u9663\u4EA1", captured: "\u4FD8\u865C", wounded: "\u8CA0\u50B7" }[o.status] || "\u5F85\u547D"}</b>
          </div>
        </aside>

        <div class="of-right">
          <div class="of-section-head"><h3 class="serif">\u4E94 \u7DAD</h3><span>\u80FD\u529B\u503C</span><div class="of-sec-line"></div></div>
          <div class="of-abilities">
            <div class="of-ability of-stamina">
              <div class="oa-head"><span>\u9AD4\u529B</span><b class="serif">${Math.round(o.stamina)} <em>/ ${o.maxStamina}</em></b></div>
              <div class="oa-track"><i style="width:${stamina}%" class="${stamina < 40 ? "danger" : ""}"></i></div>
            </div>
            ${abilityRow("\u6B66\u529B", o.stats.might, 120, "crimson")}
            ${abilityRow("\u77E5\u529B", o.stats.intellect, 120, "azure")}
            ${abilityRow("\u5FB3", o.stats.virtue, 120, "jade")}
            ${isLord ? `<div class="of-ability"><div class="oa-head"><span>\u5FE0\u8AA0</span><b class="serif">\u2014<em>\uFF08\u541B\u4E3B\uFF09</em></b></div></div>` : abilityRow("\u5FE0\u8AA0", o.loyalty, 100, "gold")}
          </div>

          <div class="of-section-head"><h3 class="serif">\u8ECD \u7565</h3><span>\u7D71\u7387\u8207\u5175\u88DD</span><div class="of-sec-line"></div></div>
          <div class="of-combat">
            <div class="oc-cell"><span>\u7D71\u7387\u529B</span><b class="serif">${derivedCommand(o)}</b></div>
            <div class="oc-cell"><span>\u6A5F\u52D5\u529B</span><b class="serif">${derivedMobility(o)}</b></div>
            <div class="oc-cell"><span>\u653B\u64CA\u529B</span><b class="serif">${officerBattleAttack(o)}</b></div>
            <div class="oc-cell"><span>\u5175\u529B</span><b class="serif">${fmt2(o.troops)}</b></div>
            <div class="oc-cell"><span>\u58EB\u6C23</span><b class="serif">${fmt2(o.morale)}</b></div>
            <div class="oc-cell"><span>\u6B66\u5668</span><b class="serif small">${esc(o.weapon)}</b></div>
          </div>

          <div class="of-section-head"><h3 class="serif">\u6280 \u80FD</h3><span>\u53EF\u5B78\u7FD2\uFF0F\u5DF2\u7FD2\u5F97</span><div class="of-sec-line"></div></div>
          <div class="of-skills">
            ${o.skills && o.skills.length ? o.skills.map((k) => `<span class="skill-chip">${esc(k)}</span>`).join("") : '<span class="skill-chip dim">\u5C1A\u672A\u7FD2\u5F97</span>'}
            ${o.stats.intellect >= 80 && !o.skills?.includes("\u706B\u8A08") ? '<span class="skill-chip dim">\u706B\u8A08\uFF08\u53EF\u7FD2\u5F97\uFF09</span>' : ""}
            ${o.stats.might >= 90 ? '<span class="skill-chip">\u4E00\u9A0E\u8A0E\u5F37\u5316</span>' : ""}
          </div>

          <div class="of-section-head"><h3 class="serif">\u5217 \u50B3</h3><span>\u672C\u5287\u672C\u7D00\u9304</span><div class="of-sec-line"></div></div>
          <div class="of-bio serif">
            <p>${faction ? `\u6548\u529B\u65BC${esc(faction.name)}\u8ECD${city ? `\uFF0C\u73FE\u99D0${esc(city.name)}` : ""}\u3002` : "\u5728\u91CE\u4E4B\u8EAB\uFF0C\u7B49\u5F85\u660E\u4E3B\u3002"}</p>
            <p>${scenarioInfo && scenarioInfo.kind === "lord" ? "\u672C\u5287\u672C\u4E2D\u70BA\u4E00\u65B9\u541B\u4E3B\uFF0C\u80F8\u61F7\u5929\u4E0B\u3002" : scenarioInfo && scenarioInfo.kind === "wild" ? "\u672C\u5287\u672C\u4E2D\u87C4\u4F0F\u65BC\u91CE\uFF0C\u53EF\u7D93\u300C\u4EBA\u6750\u300D\u63A2\u7D22\u767B\u7528\u3002" : "\u8FFD\u96A8\u4E3B\u541B\u5F81\u6230\uFF0C\u975C\u5F85\u5EFA\u529F\u7ACB\u696D\u4E4B\u6A5F\u3002"}</p>
            <div class="of-bio-tags">
              <span>\u767B\u5834\u5287\u672C ${s.scenarioId}</span>
              <span>\u6587\u5B98\u7D1A ${fmt2(o.civilRank)}</span>
              <span>\u6B66\u5B98\u7D1A ${fmt2(o.militaryRank)}</span>
              ${city ? `<span>\u6240\u5728 ${esc(city.name)}</span>` : ""}
            </div>
          </div>
        </div>
      </div>

      <footer class="of-bottom">
        <button class="btn ghost" data-act="prev" type="button" ${index <= 0 ? "disabled" : ""}>\u25C0 \u4E0A\u4E00\u4EBA</button>
        <div class="of-page serif"><b>${index + 1}</b><i>/</i>${ids.length}</div>
        <button class="btn ghost" data-act="next" type="button" ${index >= ids.length - 1 ? "disabled" : ""}>\u4E0B\u4E00\u4EBA \u25B6</button>
        <span class="of-hint">\u2190 \u2192 \u5207\u63DB\u6B66\u5C07 \xB7 Esc \u8FD4\u56DE</span>
      </footer>
    `;
    }
    function abilityRow(label, value, max, tone2) {
      const p = clamp(value / max * 100, 0, 100);
      return `<div class="of-ability">
      <div class="oa-head"><span>${label}</span><b class="serif">${value}</b></div>
      <div class="oa-track"><i style="width:${p}%" class="tone-${tone2}"></i></div>
    </div>`;
    }
    function back() {
      const to = app.nav.returnTo || "main";
      app.nav.returnTo = void 0;
      app.go(to);
    }
    function step(delta) {
      const next = index + delta;
      if (next < 0 || next >= ids.length) return;
      index = next;
      app.nav.officerIndex = index;
      render();
    }
    el2.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      if (btn.dataset.act === "back") back();
      else if (btn.dataset.act === "prev") step(-1);
      else if (btn.dataset.act === "next") step(1);
    });
    const keyHandler = (ev) => {
      if (!el2.classList.contains("is-active") || app.modal.depth > 0) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        back();
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        step(-1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        step(1);
      }
    };
    window.addEventListener("keydown", keyHandler);
    return {
      el: el2,
      show() {
        ids = app.nav.officerIds?.slice() || [];
        index = app.nav.officerIndex ?? 0;
        render();
        el2.focus({ preventScroll: true });
      },
      hide() {
        el2.classList.remove("is-active");
      },
      refresh() {
        if (el2.classList.contains("is-active")) render();
      }
    };
  }

  // app/src/ui/army.ts
  var MAP_PAD = { left: 5, right: 5, top: 8, bottom: 9 };
  function createArmyScreen(app) {
    const el2 = document.createElement("section");
    el2.className = "ui-screen army-screen";
    let cityId = null;
    let selectedOfficerIds = [];
    let troops = 0;
    let gold = 0;
    let rice = 0;
    let targetCity = null;
    let path = [];
    let routeMode = false;
    let active = false;
    let rendererMode = false;
    let previewLine = null;
    function state() {
      return getState(app);
    }
    function city() {
      const s = state();
      return s && cityId != null ? s.cities[cityId] : null;
    }
    function init() {
      const s = state();
      if (!s) return;
      const own = playerCities(app);
      const preferred = app.nav.cityId ?? s.selectedCity ?? own[0]?.id ?? null;
      cityId = preferred != null && s.cities[preferred]?.faction === s.playerFaction ? preferred : own[0]?.id ?? null;
      selectedOfficerIds = [];
      targetCity = null;
      path = [];
      try {
        const probe = app.renderer.worldToScreen(500, 500);
        rendererMode = !!probe && isFinite(probe.x) && (Math.abs(probe.x - 500) > 1 || Math.abs(probe.y - 500) > 1);
      } catch {
        rendererMode = false;
      }
      const c = city();
      troops = c ? Math.min(c.troops, 6e3) : 0;
      gold = c ? Math.min(c.gold, 1e3) : 0;
      rice = c ? Math.min(c.rice, 2e3) : 0;
    }
    function totalOfficerTroops() {
      const s = state();
      if (!s) return 0;
      return selectedOfficerIds.reduce((a, id) => a + (s.officers[id]?.troops || 0), 0);
    }
    function selectedCapacity() {
      const s = state();
      if (!s) return 0;
      return selectedOfficerIds.reduce((acc, id) => acc + (s.officers[id] ? troopCapacity(s.officers[id]) : 0), 0);
    }
    function maxTroops() {
      const c = city();
      if (!c) return 0;
      const cap = selectedCapacity();
      return Math.max(0, Math.min(c.troops, cap || c.troops));
    }
    function marchBudget() {
      const s = state();
      if (!s || !selectedOfficerIds.length) return 0;
      return armyMovementBudget(s, { officerIds: selectedOfficerIds });
    }
    function armyStateLabel(st) {
      switch (st) {
        case "marching":
          return "\u884C\u8ECD\u4E2D";
        case "idle":
          return "\u539F\u5730\u5F85\u547D";
        case "battle":
          return "\u4EA4\u6230\u4E2D";
        case "destroyed":
          return "\u6F70\u6563";
        default:
          return st;
      }
    }
    function distanceTo(c) {
      const from = city();
      if (!from) return 0;
      return Math.round(Math.hypot(c.x - from.x, c.y - from.y));
    }
    function monthsTo(c) {
      const d = distanceTo(c);
      const b = marchBudget();
      if (!b || !d) return 1;
      return Math.max(1, Math.ceil(d / b));
    }
    function supplyDays() {
      const soldierCost = Math.max(1, Math.round(troops / 100 + Math.max(1, selectedOfficerIds.length)));
      return Math.floor(rice / soldierCost);
    }
    function render() {
      const s = state();
      const c = city();
      const own = playerCities(app);
      if (!s) return;
      const officers = cityId != null ? availableOfficers(s, cityId) : [];
      const max = maxTroops();
      troops = clamp(troops, 100, Math.max(100, max));
      gold = clamp(gold, 0, c?.gold ?? 0);
      rice = clamp(rice, 0, c?.rice ?? 0);
      const armies = s.armies || [];
      const target = targetCity != null ? s.cities[targetCity] : null;
      const ownArmies = armies.filter((a) => a.faction === s.playerFaction);
      el2.innerHTML = `
      <div class="army-bg"></div>
      <header class="army-top">
        <button class="top-back" data-act="back" type="button">\u2190 \u8FD4\u56DE</button>
        <div class="army-title"><b class="serif">\u884C \u8ECD \u9762</b><span>${s.year}\u5E74 ${monthLabel(s.month)} \xB7 \u51FA\u9663\u7DE8\u6210</span></div>
        <div class="army-sortie serif">\u53EF\u51FA\u9663 <b>${availableArmies2(app)}</b> \u652F<em>/ 4</em></div>
      </header>

      <aside class="army-panel gold-frame">
        <div class="ap-section">
          <div class="ap-head"><span class="serif">\u51FA\u9663\u57CE\u6C60</span><small>\u81EA\u672C\u8ECD\u57CE\u6C60\u6D3E\u5175</small></div>
          <div class="ap-cities">
            ${own.map((cc) => `<button class="ap-city ${cc.id === cityId ? "active" : ""}" data-city="${cc.id}" type="button">
              ${flagHtml(app, cc.faction)}<b class="serif">${esc(cc.name)}</b><em>\u5175 ${fmt2(cc.troops)}</em>
            </button>`).join("") || '<p class="ap-empty">\u76EE\u524D\u6C92\u6709\u53EF\u51FA\u9663\u7684\u57CE\u6C60</p>'}
          </div>
        </div>

        <div class="ap-section ap-officers-sec">
          <div class="ap-head"><span class="serif">\u51FA\u9663\u6B66\u5C07</span><small>\u53EF\u8907\u9078 \xB7 \u672C\u6708\u672A\u884C\u52D5\u8005</small></div>
          <div class="ap-officers">
            ${officers.length ? officers.map((o) => {
        const sel = selectedOfficerIds.includes(o.id);
        return `<button class="ap-off ${sel ? "active" : ""}" data-officer="${o.id}" type="button">
                <span class="ap-check">${sel ? "\u2713" : ""}</span>
                ${portraitHtml(app, o.name, 34)}
                <span class="ap-off-id"><b class="serif">${esc(o.name)}</b><small>Lv${o.level} \xB7 \u7D71\u7387 ${fmt2(troopCapacity(o))}</small></span>
                <span class="ap-off-moral">\u6B66 ${o.stats.might} \u77E5 ${o.stats.intellect}</span>
              </button>`;
      }).join("") : '<p class="ap-empty">\u6B64\u57CE\u6C92\u6709\u53EF\u51FA\u9663\u7684\u6B66\u5C07</p>'}
          </div>
        </div>

        <div class="ap-section">
          <div class="ap-head"><span class="serif">\u5175\u529B</span><small>\u57CE\u4E2D ${fmt2(c?.troops || 0)} \xB7 \u7D71\u7387\u4E0A\u9650 ${fmt2(selectedCapacity() || (c?.troops || 0))}</small></div>
          <div class="ap-slider-row">
            <input class="ap-range" type="range" min="0" max="${Math.max(100, max)}" step="100" value="${troops}" data-range="troops" />
            <b class="ap-value serif">${fmt2(troops)}</b>
          </div>
          <div class="ap-quick">
            ${[0.25, 0.5, 0.75, 1].map((f) => `<button class="quick" data-quick="troops" data-f="${f}" type="button">${Math.round(f * 100)}%</button>`).join("")}
          </div>
        </div>

        <div class="ap-section ap-three">
          <div class="ap-money">
            <div class="ap-head"><span class="serif">\u8ECD\u8CC7\u91D1</span></div>
            <div class="ap-slider-row"><input class="ap-range" type="range" min="0" max="${c?.gold || 0}" step="100" value="${gold}" data-range="gold" /><b class="ap-value serif">${fmt2(gold)}</b></div>
            <div class="ap-quick">${[0, 1e3, 3e3, 5e3].filter((v) => v <= (c?.gold || 0)).map((v) => `<button class="quick" data-set="gold" data-v="${v}" type="button">${v ? fmt2(v) : "0"}</button>`).join("")}</div>
          </div>
          <div class="ap-money">
            <div class="ap-head"><span class="serif">\u5175\u7CE7</span></div>
            <div class="ap-slider-row"><input class="ap-range" type="range" min="0" max="${c?.rice || 0}" step="50" value="${rice}" data-range="rice" /><b class="ap-value serif">${fmt2(rice)}</b></div>
            <div class="ap-quick">${[0, 500, 1e3, 2e3].filter((v) => v <= (c?.rice || 0)).map((v) => `<button class="quick" data-set="rice" data-v="${v}" type="button">${v ? fmt2(v) : "0"}</button>`).join("")}</div>
            <p class="ap-note">\u53EF\u652F\u6490\u7D04 <b>${supplyDays()}</b> \u65E5</p>
          </div>
        </div>

        <div class="ap-section ap-target-sec">
          <div class="ap-head"><span class="serif">\u76EE\u6A19\u57CE\u6C60</span><small>\u4F9D\u8DDD\u96E2\u6392\u5E8F \xB7 \u6309\u540D\u7A31\u4E0B\u65B9\u53EF\u770B\u60C5\u5831</small></div>
          <div class="ap-targets">
            <button class="ap-target ${targetCity == null ? "active" : ""}" data-target="none" type="button"><b class="apt-name">\u81EA\u7531\u884C\u8ECD</b><span class="apt-meta">\u4E0D\u6307\u5B9A\u76EE\u6A19</span></button>
            ${Object.values(s.cities).filter((cc) => cc.faction !== s.playerFaction).sort((a2, b2) => distanceTo(a2) - distanceTo(b2)).map((cc) => {
        const cnt = (cc.officers || []).filter((id) => s.officers[id]).length;
        const awayCnt = (s.armies || []).filter((ar) => ar.state !== "destroyed" && ar.fromCity === cc.id).reduce((n, ar) => n + ar.officerIds.length, 0);
        return `<button class="ap-target ${targetCity === cc.id ? "active" : ""}" data-target="${cc.id}" type="button">
                  <b class="apt-name">${flagHtml(app, cc.faction)}${esc(cc.name)}</b>
                  <span class="apt-meta">${cc.faction ? "\u5175 " + fmt2(cc.troops) : "\u7A7A\u57CE"} \xB7 \u5C07 ${cnt}${awayCnt ? `(\u51FA\u9663${awayCnt})` : ""} \xB7 ${distanceTo(cc)}\u91CC</span>
                </button>`;
      }).join("")}
          </div>
          ${target ? `<div class="ap-target-info">
            <div class="ati-row"><span>\u76EE\u6A19</span><b>${esc(target.name)}</b></div>
            <div class="ati-row"><span>\u52E2\u529B</span><b>${esc(target.faction || "\u7A7A\u57CE")}${target.faction ? "\u8ECD" : ""}</b></div>
            <div class="ati-row"><span>\u5B88\u8ECD</span><b>${target.faction ? fmt2(target.troops) + " \u5175" : "\u7121"}</b></div>
            <div class="ati-row"><span>\u5B88\u5C07</span><b>${(target.officers || []).filter((id) => s.officers[id]).length} \u540D</b></div>
            <div class="ati-row"><span>\u9632\u79A6</span><b>${target.defense} \xB7 \u58EB\u6C23 ${target.morale}</b></div>
            <div class="ati-row"><span>\u8DDD\u96E2</span><b>${distanceTo(target)} \u91CC \xB7 \u7D04 ${monthsTo(target)} \u500B\u6708</b></div>
          </div>` : ""}
        </div>

        <div class="ap-foot">
          <div class="ap-route-info">
            <span class="serif">\u884C\u8ECD\u8DEF\u7DDA</span>
            <b>${path.length ? path.length + " \u500B\u8DEF\u9EDE" : target ? "\u76F4\u53D6 " + target.name : "\u81EA\u7531\u884C\u8ECD"}</b>
            <em>${marchBudget() ? `\u672C\u6708\u53EF\u63A8\u9032 ${marchBudget()} \u91CC` : "\u9078\u64C7\u6B66\u5C07\u5F8C\u8A08\u7B97\u884C\u8ECD\u529B"}</em>
          </div>
          <div class="ap-actions">
            <button class="btn ghost small" data-act="clearPath" type="button">\u6E05\u9664\u8DEF\u7DDA</button>
            <button class="btn small ${routeMode ? "primary" : ""}" data-act="routeMode" type="button">${routeMode ? "\u7D50\u675F\u9078\u9EDE" : "\u5730\u5716\u9078\u9EDE"}</button>
            <button class="btn primary" data-act="dispatch" type="button">\u51FA \u9663</button>
          </div>
        </div>
      </aside>

      <div class="army-side">
        <div class="army-summary gold-frame">
          <div class="as-head"><b class="serif">\u51FA\u9663\u6982\u6CC1</b></div>
          <div class="as-rows">
            <div><span>\u51FA\u9663\u57CE\u6C60</span><b>${esc(c?.name || "\u2014")}</b></div>
            <div><span>\u6B66\u5C07</span><b>${selectedOfficerIds.length ? selectedOfficerIds.map((id) => s.officers[id]?.name).filter(Boolean).join("\u3001") : "\u5C1A\u672A\u9078\u64C7"}</b></div>
            <div><span>\u5175\u529B</span><b>${fmt2(troops)}</b></div>
            <div><span>\u8ECD\u8CC7\u91D1</span><b>${fmt2(gold)}</b></div>
            <div><span>\u5175\u7CE7</span><b>${fmt2(rice)}\uFF08${supplyDays()} \u65E5\uFF09</b></div>
            <div><span>\u76EE\u6A19</span><b>${esc(target?.name || "\u81EA\u7531\u884C\u8ECD")}${target ? `\uFF08${distanceTo(target)} \u91CC \xB7 \u7D04 ${monthsTo(target)} \u500B\u6708\uFF09` : ""}</b></div>
            <div><span>\u884C\u8ECD\u529B</span><b>${marchBudget() ? marchBudget() + " \u91CC\uFF0F\u6708" : "\u2014"}</b></div>
          </div>
          <div class="as-hint">${routeMode ? "\u5728\u5730\u5716\u7A7A\u767D\u8655\u9EDE\u64CA\u52A0\u5165\u8DEF\u9EDE\uFF0C\u96D9\u64CA\u6216\u6309\u300C\u7D50\u675F\u9078\u9EDE\u300D\u5B8C\u6210\u3002" : ""}</div>
        </div>
        <div class="army-list gold-frame">
          <div class="as-head"><b class="serif">\u5DF2\u51FA\u9663\u90E8\u968A</b><span>${ownArmies.length} \u652F</span></div>
          <div class="al-rows">
            ${ownArmies.length ? ownArmies.map((a) => `<div class="al-row" data-army="${a.id}" role="button" tabindex="0"><b class="serif">${a.officerIds.map((id) => s.officers[id]?.name).filter(Boolean).join("\u3001") || "\u90E8\u968A"}</b><span>\u5175 ${fmt2(a.troops)} \xB7 ${armyStateLabel(a.state)}${a.targetCity != null && s.cities[a.targetCity] ? " \xB7 \u76EE\u6A19 " + esc(s.cities[a.targetCity].name) : ""}</span></div>`).join("") : '<p class="al-empty">\u5C1A\u672A\u6D3E\u51FA\u90E8\u968A\u3002</p>'}
          </div>
        </div>
      </div>

      <div class="army-route-layer" id="army-route-layer"></div>
      <div class="army-tip">${routeMode ? "\u3010\u8DEF\u7DDA\u898F\u5283\u4E2D\u3011\u9EDE\u64CA\u5730\u5716\u52A0\u9EDE \xB7 \u96D9\u64CA\u7D50\u675F \xB7 Esc \u53D6\u6D88" : "\u51FA\u9663\u5F8C\u90E8\u968A\u7ACB\u523B\u6CBF\u8DEF\u7DDA\u63A8\u9032\uFF1B\u62B5\u9054\u57CE\u6C60\u6216\u906D\u9047\u6575\u8ECD\u7ACB\u5373\u7D50\u7B97\uFF0C\u5176\u9918\u8DEF\u7A0B\u65BC\u4E0B\u6708\u7E8C\u884C\u3002"}</div>
    `;
      bind();
      drawPath();
    }
    function bind() {
      const s = state();
      if (!s) return;
      el2.querySelectorAll("[data-city]").forEach((b) => b.addEventListener("click", () => {
        cityId = Number(b.dataset.city);
        const c = city();
        troops = Math.min(c?.troops || 0, 6e3);
        gold = Math.min(c?.gold || 0, 1e3);
        rice = Math.min(c?.rice || 0, 2e3);
        selectedOfficerIds = [];
        path = [];
        render();
      }));
      el2.querySelectorAll("[data-officer]").forEach((b) => b.addEventListener("click", () => {
        const id = Number(b.dataset.officer);
        if (selectedOfficerIds.includes(id)) selectedOfficerIds = selectedOfficerIds.filter((x) => x !== id);
        else {
          if (selectedOfficerIds.length >= 5) {
            app.store.toast("\u4E00\u6B21\u6700\u591A 5 \u540D\u6B66\u5C07\u51FA\u9663", "info");
            return;
          }
          selectedOfficerIds.push(id);
        }
        troops = Math.min(troops || maxTroops(), maxTroops());
        render();
      }));
      el2.querySelectorAll("[data-range]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const k = inp.dataset.range;
          const v = Number(inp.value);
          if (k === "troops") troops = v;
          else if (k === "gold") gold = v;
          else if (k === "rice") rice = v;
          render();
        });
      });
      el2.querySelectorAll("[data-quick]").forEach((b) => b.addEventListener("click", () => {
        const f = Number(b.dataset.f);
        troops = Math.max(100, Math.round(maxTroops() * f / 100) * 100);
        render();
      }));
      el2.querySelectorAll("[data-set]").forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.set;
        const v = Number(b.dataset.v);
        if (k === "gold") gold = v;
        else if (k === "rice") rice = v;
        render();
      }));
      el2.querySelectorAll("[data-army]").forEach((row) => row.addEventListener("click", () => {
        openArmyOrderPanel(app, row.dataset.army);
      }));
      el2.querySelectorAll("[data-target]").forEach((b) => b.addEventListener("click", () => {
        targetCity = b.dataset.target === "none" ? null : Number(b.dataset.target);
        render();
      }));
      el2.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
        const act = b.dataset.act;
        if (act === "back") leave();
        else if (act === "clearPath") {
          path = [];
          try {
            app.renderer.cancelPath();
          } catch {
          }
          render();
        } else if (act === "routeMode") {
          routeMode = !routeMode;
          if (routeMode) {
            app.renderer.beginPath();
            app.store.toast("\u5728\u5730\u5716\u4E0A\u9EDE\u64CA\u52A0\u5165\u8DEF\u7DDA \xB7 Enter \u5B8C\u6210 \xB7 Esc \u53D6\u6D88", "info", 3200);
          } else {
            try {
              const pts = app.renderer.endPath();
              if (Array.isArray(pts)) mergeRendererPath(pts);
            } catch {
            }
          }
          render();
        } else if (act === "dispatch") doDispatch();
      }));
    }
    function drawPath() {
      const layer2 = el2.querySelector("#army-route-layer");
      if (!layer2) return;
      layer2.style.display = rendererMode ? "none" : "";
      if (!path.length) {
        layer2.innerHTML = "";
        return;
      }
      const pts = path.map((p) => `${p.sx},${p.sy}`).join(" ");
      const cityPoint = cityScreenPoint();
      const start = cityPoint ? `${cityPoint.x},${cityPoint.y}` : "";
      layer2.innerHTML = `<svg class="army-route-svg" width="100%" height="100%">
      <polyline points="${cityPoint ? start + " " : ""}${pts}" class="route-line-shadow"/>
      <polyline points="${cityPoint ? start + " " : ""}${pts}" class="route-line"/>
      ${path.map((p, i) => `<g class="route-node" transform="translate(${p.sx} ${p.sy})"><circle r="10"/><text y="4">${i + 1}</text></g>`).join("")}
    </svg>`;
    }
    function cityScreenPoint() {
      const c = city();
      if (!c) return null;
      if (app.renderer) {
        const sp = app.renderer.worldToScreen(c.x, c.y);
        if (sp && isFinite(sp.x)) {
          const identity = Math.abs(sp.x - c.x) < 0.01 && Math.abs(sp.y - c.y) < 0.01;
          if (!identity) return sp;
        }
      }
      const W3 = window.innerWidth, H2 = window.innerHeight;
      return { x: (MAP_PAD.left / 100 + c.x * (1 - (MAP_PAD.left + MAP_PAD.right) / 100)) * W3, y: (MAP_PAD.top / 100 + c.y * (1 - (MAP_PAD.top + MAP_PAD.bottom) / 100)) * H2 };
    }
    function onCanvasClick(ev) {
      if (!active || !routeMode || rendererMode) return;
      const targetEl = ev.target;
      if (targetEl.tagName !== "CANVAS") return;
      const W3 = window.innerWidth, H2 = window.innerHeight;
      const sx = ev.clientX, sy = ev.clientY;
      let wx = 0, wy = 0;
      try {
        const w = app.renderer.screenToWorld(sx, sy);
        if (w && isFinite(w.x)) {
          wx = w.x;
          wy = w.y;
        }
      } catch {
      }
      const identity = Math.abs(wx - sx) < 1 && Math.abs(wy - sy) < 1;
      if (identity || !wx && !wy) {
        wx = (sx / W3 - MAP_PAD.left / 100) / (1 - (MAP_PAD.left + MAP_PAD.right) / 100);
        wy = (sy / H2 - MAP_PAD.top / 100) / (1 - (MAP_PAD.top + MAP_PAD.bottom) / 100);
      }
      path.push({ x: wx, y: wy, sx, sy });
      try {
        app.renderer.addPathPoint(wx, wy);
      } catch {
      }
      drawPath();
      updateRouteInfo();
    }
    function updateRouteInfo() {
      const info = el2.querySelector(".ap-route-info b");
      if (info) info.textContent = path.length ? path.length + " \u500B\u8DEF\u9EDE" : "\u76F4\u7DDA\u884C\u8ECD";
      const summary = el2.querySelector(".army-summary .as-rows div:last-child b");
      if (summary) summary.textContent = path.length ? path.length + " \u9EDE" : "\u76F4\u7DDA";
    }
    let dispatching = false;
    async function doDispatch() {
      const s = state();
      const c = city();
      if (!s || !c || dispatching) return;
      if (!selectedOfficerIds.length) {
        app.store.toast("\u8ACB\u9078\u64C7\u51FA\u9663\u6B66\u5C07", "bad");
        return;
      }
      if (!troops || troops < 100) {
        app.store.toast("\u8ACB\u5206\u914D\u5175\u529B", "bad");
        return;
      }
      if (troops > c.troops) {
        app.store.toast("\u5175\u529B\u8D85\u904E\u57CE\u4E2D\u53EF\u6D3E\u4E4B\u5175", "bad");
        return;
      }
      if (textOverflow(rice, c.rice)) {
        app.store.toast("\u5175\u7CE7\u4E0D\u8DB3", "bad");
        return;
      }
      const toWorld = (p) => ({ x: Math.abs(p.x) <= 1.5001 ? p.x * 1e3 : p.x, y: Math.abs(p.y) <= 1.5001 ? p.y * 1e3 : p.y });
      let finalPath = path.map(toWorld);
      if (routeMode) {
        try {
          const ended = app.renderer.endPath();
          if (Array.isArray(ended) && ended.length) finalPath = ended.map(toWorld);
        } catch {
        }
        routeMode = false;
      }
      if (!finalPath.length) {
        const t = targetCity != null ? s.cities[targetCity] : null;
        if (t) {
          const planned = planRoute(app.renderer, s, { x: c.x, y: c.y }, { x: t.x, y: t.y }, { toCityId: t.id, fromCityId: c.id });
          finalPath = planned.slice(1);
        }
      }
      const req = { cityId: c.id, officerIds: selectedOfficerIds, troops, gold, rice, path: finalPath, targetCity: targetCity ?? void 0 };
      const originX = c.x, originY = c.y;
      const faction = s.playerFaction;
      dispatching = true;
      const { result, fallback } = dispatchArmy2(app, req);
      app.store.setState(s);
      if (!result.ok) {
        dispatching = false;
        app.store.toast(result.message, "bad", 3600);
        return;
      }
      routeMode = false;
      selectedOfficerIds = [];
      const army = result.army;
      path = [];
      dispatching = false;
      app.store.toast(result.message || "\u90E8\u968A\u5DF2\u51FA\u9663", "good", 3600);
      app.store.save("auto");
      app.nav.returnTo = "main";
      app.go("main");
      if (!fallback) {
        const pts = [{ x: originX, y: originY }, ...finalPath];
        if (army && typeof army.x === "number" && typeof army.y === "number") pts.push({ x: army.x, y: army.y });
        try {
          await playMarch(app, pts, { faction });
        } catch {
        }
      }
      handleGameEvents(app, result.events);
    }
    function textOverflow(a, b) {
      return a > b;
    }
    function leave() {
      try {
        app.renderer.cancelPath();
      } catch {
      }
      app.nav.returnTo = "main";
      app.go("main");
    }
    function mergeRendererPath(pts) {
      const st = state();
      path = pts.map((p) => {
        let sx = p.x, sy = p.y;
        try {
          const s = app.renderer.worldToScreen(p.x, p.y);
          if (s && isFinite(s.x)) {
            sx = s.x;
            sy = s.y;
          }
        } catch {
        }
        return { x: p.x, y: p.y, sx, sy };
      });
      drawPath();
      updateRouteInfo();
    }
    const canvasEl = document.getElementById("world-canvas");
    const onPathPoint = (ev) => {
      if (!active) return;
      const pt = ev.detail?.point;
      if (!pt) return;
      let sx = pt.x, sy = pt.y;
      try {
        const s = app.renderer.worldToScreen(pt.x, pt.y);
        if (s && isFinite(s.x)) {
          sx = s.x;
          sy = s.y;
        }
      } catch {
      }
      path.push({ x: pt.x, y: pt.y, sx, sy });
      drawPath();
      updateRouteInfo();
    };
    const onPathEnd = (ev) => {
      if (!active) return;
      const pts = ev.detail?.points;
      if (Array.isArray(pts) && pts.length) mergeRendererPath(pts);
      routeMode = false;
    };
    const onPathCancel = () => {
      path = [];
      routeMode = false;
      drawPath();
      updateRouteInfo();
    };
    if (canvasEl) {
      canvasEl.addEventListener("rotk:pathpoint", onPathPoint);
      canvasEl.addEventListener("rotk:pathend", onPathEnd);
      canvasEl.addEventListener("rotk:pathcancel", onPathCancel);
    }
    window.addEventListener("keydown", (ev) => {
      if (!active || app.modal.depth > 0) return;
      if (ev.key === "Escape") {
        if (routeMode) {
          routeMode = false;
          render();
        } else leave();
      }
    });
    return {
      el: el2,
      show() {
        init();
        active = true;
        render();
        el2.classList.add("route-ready");
        if (!rendererMode) window.addEventListener("click", onCanvasClick);
      },
      hide() {
        active = false;
        routeMode = false;
        window.removeEventListener("click", onCanvasClick);
        try {
          app.renderer.cancelPath();
        } catch {
        }
      },
      refresh() {
        if (active && !routeMode) render();
      }
    };
  }

  // app/src/data/zh-hans.json
  var zh_hans_default = { \u4E26: "\u5E76", \u4E82: "\u4E71", \u4E9E: "\u4E9A", \u4F54: "\u5360", \u4F75: "\u5E76", \u4F86: "\u6765", \u4FC2: "\u7CFB", \u5009: "\u4ED3", \u500B: "\u4E2A", \u5074: "\u4FA7", \u5075: "\u4FA6", \u5091: "\u6770", \u5099: "\u5907", \u50B3: "\u4F20", \u50B5: "\u503A", \u50B7: "\u4F24", \u50BE: "\u503E", \u50C5: "\u4EC5", \u50C9: "\u4F65", \u50F9: "\u4EF7", \u5100: "\u4EEA", \u511F: "\u507F", \u512A: "\u4F18", \u5132: "\u50A8", \u5147: "\u51F6", \u5152: "\u513F", \u5157: "\u5156", \u5167: "\u5185", \u5169: "\u4E24", \u518A: "\u518C", \u5191: "\u80C4", \u51DC: "\u51DB", \u51F1: "\u51EF", \u5225: "\u522B", \u522A: "\u5220", \u5247: "\u5219", \u524E: "\u5239", \u525B: "\u521A", \u5283: "\u5212", \u5287: "\u5267", \u5289: "\u5218", \u528D: "\u5251", \u52D5: "\u52A8", \u52D9: "\u52A1", \u52DD: "\u80DC", \u52E2: "\u52BF", \u52F3: "\u52CB", \u52F8: "\u529D", \u5340: "\u533A", \u537B: "\u5374", \u53C3: "\u53C2", \u53E2: "\u4E1B", \u5433: "\u5434", \u5442: "\u5415", \u554F: "\u95EE", \u555F: "\u542F", \u55AC: "\u4E54", \u55AE: "\u5355", \u55CE: "\u5417", \u5617: "\u5C1D", \u56B4: "\u4E25", \u570B: "\u56FD", \u570D: "\u56F4", \u5712: "\u56ED", \u5713: "\u5706", \u5716: "\u56FE", \u5718: "\u56E2", \u57F7: "\u6267", \u5805: "\u575A", \u5831: "\u62A5", \u5834: "\u573A", \u584A: "\u5757", \u5875: "\u5C18", \u58BE: "\u57A6", \u58D3: "\u538B", \u58D8: "\u5792", \u58EF: "\u58EE", \u58FA: "\u58F6", \u58FD: "\u5BFF", \u5920: "\u591F", \u5922: "\u68A6", \u593E: "\u5939", \u5950: "\u5942", \u596A: "\u593A", \u599D: "\u5986", \u5AAF: "\u59AB", \u5AFB: "\u5A34", \u5B0C: "\u5A07", \u5B6B: "\u5B59", \u5B78: "\u5B66", \u5BAE: "\u5BAB", \u5BE6: "\u5B9E", \u5BE7: "\u5B81", \u5BE9: "\u5BA1", \u5BEB: "\u5199", \u5BEC: "\u5BBD", \u5BF5: "\u5BA0", \u5C07: "\u5C06", \u5C0B: "\u5BFB", \u5C0D: "\u5BF9", \u5C0E: "\u5BFC", \u5C5C: "\u5C49", \u5C64: "\u5C42", \u5C6C: "\u5C5E", \u5CF6: "\u5C9B", \u5DBA: "\u5CAD", \u5E25: "\u5E05", \u5E2B: "\u5E08", \u5E33: "\u5E10", \u5E36: "\u5E26", \u5E40: "\u5E27", \u5E58: "\u5E3B", \u5E5F: "\u5E1C", \u5E79: "\u5E72", \u5E7E: "\u51E0", \u5EAB: "\u5E93", \u5EE3: "\u5E7F", \u5EEC: "\u5E90", \u5F35: "\u5F20", \u5F37: "\u5F3A", \u5F48: "\u5F39", \u5F8C: "\u540E", \u5F91: "\u5F84", \u5F9E: "\u4ECE", \u5FA9: "\u590D", \u5FB5: "\u5F81", \u60E1: "\u6076", \u614B: "\u6001", \u616E: "\u8651", \u6182: "\u5FE7", \u61B2: "\u5BAA", \u61C9: "\u5E94", \u61F7: "\u6000", \u61F8: "\u60AC", \u6230: "\u6218", \u6232: "\u620F", \u633E: "\u631F", \u6372: "\u5377", \u63A1: "\u91C7", \u63DA: "\u626C", \u63DB: "\u6362", \u63EE: "\u6325", \u640D: "\u635F", \u6416: "\u6447", \u6436: "\u62A2", \u6490: "\u6491", \u64A5: "\u62E8", \u64AB: "\u629A", \u64C1: "\u62E5", \u64C7: "\u62E9", \u64CA: "\u51FB", \u64CB: "\u6321", \u64D4: "\u62C5", \u64DA: "\u636E", \u64E0: "\u6324", \u64EC: "\u62DF", \u64F4: "\u6269", \u64FE: "\u6270", \u650F: "\u62E2", \u652C: "\u63FD", \u6557: "\u8D25", \u6575: "\u654C", \u6578: "\u6570", \u6582: "\u655B", \u65B7: "\u65AD", \u65BC: "\u4E8E", \u6607: "\u5347", \u6642: "\u65F6", \u6649: "\u664B", \u6688: "\u6655", \u66AB: "\u6682", \u66C4: "\u6654", \u66C9: "\u6653", \u66F8: "\u4E66", \u6703: "\u4F1A", \u6771: "\u4E1C", \u687F: "\u6746", \u689D: "\u6761", \u689F: "\u67AD", \u68E7: "\u6808", \u694A: "\u6768", \u696D: "\u4E1A", \u6975: "\u6781", \u69AE: "\u8363", \u69CD: "\u67AA", \u6A02: "\u4E50", \u6A11: "\u6881", \u6A13: "\u697C", \u6A19: "\u6807", \u6A23: "\u6837", \u6A38: "\u6734", \u6A39: "\u6811", \u6A4B: "\u6865", \u6A5F: "\u673A", \u6A62: "\u692D", \u6A6B: "\u6A2A", \u6A94: "\u6863", \u6AA2: "\u68C0", \u6B04: "\u680F", \u6B0A: "\u6743", \u6B16: "\u6984", \u6B3D: "\u94A6", \u6B78: "\u5F52", \u6B98: "\u6B8B", \u6BBA: "\u6740", \u6BBC: "\u58F3", \u6C23: "\u6C14", \u6C7A: "\u51B3", \u6C92: "\u6CA1", \u6CC1: "\u51B5", \u6D87: "\u6CFE", \u6DBC: "\u51C9", \u6DE8: "\u51C0", \u6DF5: "\u6E0A", \u6DFA: "\u6D45", \u6E1B: "\u51CF", \u6E2C: "\u6D4B", \u6E96: "\u51C6", \u6EAB: "\u6E29", \u6EC5: "\u706D", \u6EFE: "\u6EDA", \u6EFF: "\u6EE1", \u6F22: "\u6C49", \u6F38: "\u6E10", \u6F3F: "\u6D46", \u6F64: "\u6DA6", \u6F70: "\u6E83", \u6FA4: "\u6CFD", \u6FC3: "\u6D53", \u6FD5: "\u6E7F", \u6FDF: "\u6D4E", \u700F: "\u6D4F", \u7058: "\u6EE9", \u70BA: "\u4E3A", \u7121: "\u65E0", \u7159: "\u70DF", \u7165: "\u7115", \u71D2: "\u70E7", \u71DF: "\u8425", \u71FC: "\u70EC", \u720D: "\u70C1", \u721B: "\u70C2", \u722D: "\u4E89", \u723A: "\u7237", \u7246: "\u5899", \u727D: "\u7275", \u72C0: "\u72B6", \u7336: "\u72B9", \u7368: "\u72EC", \u7372: "\u83B7", \u73FE: "\u73B0", \u749D: "\u{2AEFA}", \u74B0: "\u73AF", \u74CA: "\u743C", \u74DA: "\u74D2", \u7522: "\u4EA7", \u7562: "\u6BD5", \u756B: "\u753B", \u7570: "\u5F02", \u7576: "\u5F53", \u7587: "\u7574", \u758A: "\u53E0", \u7621: "\u75AE", \u767C: "\u53D1", \u76BA: "\u76B1", \u76DC: "\u76D7", \u76E1: "\u5C3D", \u76E4: "\u76D8", \u773E: "\u4F17", \u77EF: "\u77EB", \u78BA: "\u786E", \u78DA: "\u7816", \u790E: "\u7840", \u797F: "\u7984", \u7995: "\u794E", \u79A6: "\u5FA1", \u79AE: "\u793C", \u7A05: "\u7A0E", \u7A2E: "\u79CD", \u7A31: "\u79F0", \u7A4D: "\u79EF", \u7A69: "\u7A33", \u7ABA: "\u7AA5", \u7BC0: "\u8282", \u7BC4: "\u8303", \u7BC9: "\u7B51", \u7C1E: "\u7BAA", \u7C21: "\u7B80", \u7C4C: "\u7B79", \u7C64: "\u7B7E", \u7CE7: "\u7CAE", \u7D00: "\u7EAA", \u7D04: "\u7EA6", \u7D05: "\u7EA2", \u7D0B: "\u7EB9", \u7D14: "\u7EAF", \u7D17: "\u7EB1", \u7D18: "\u7EAE", \u7D19: "\u7EB8", \u7D1A: "\u7EA7", \u7D30: "\u7EC6", \u7D39: "\u7ECD", \u7D42: "\u7EC8", \u7D44: "\u7EC4", \u7D50: "\u7ED3", \u7D55: "\u7EDD", \u7D61: "\u7EDC", \u7D66: "\u7ED9", \u7D71: "\u7EDF", \u7D72: "\u4E1D", \u7D93: "\u7ECF", \u7D9C: "\u7EFC", \u7DA0: "\u7EFF", \u7DAD: "\u7EF4", \u7DB2: "\u7F51", \u7DB4: "\u7F00", \u7DB8: "\u7EB6", \u7DBB: "\u7EFD", \u7DDA: "\u7EBF", \u7DE0: "\u7F14", \u7DE3: "\u7F18", \u7DE8: "\u7F16", \u7DE9: "\u7F13", \u7DF4: "\u7EC3", \u7E23: "\u53BF", \u7E2B: "\u7F1D", \u7E2E: "\u7F29", \u7E31: "\u7EB5", \u7E37: "\u7F15", \u7E3D: "\u603B", \u7E3E: "\u7EE9", \u7E61: "\u7EE3", \u7E69: "\u7EF3", \u7E6A: "\u7ED8", \u7E6B: "\u7CFB", \u7E7C: "\u7EE7", \u7E8C: "\u7EED", \u7E93: "\u7F28", \u7F75: "\u9A82", \u7F85: "\u7F57", \u7FA9: "\u4E49", \u7FD2: "\u4E60", \u806F: "\u8054", \u8072: "\u58F0", \u8077: "\u804C", \u8085: "\u8083", \u8108: "\u8109", \u812B: "\u8131", \u8166: "\u8111", \u8173: "\u811A", \u819A: "\u80A4", \u81A0: "\u80F6", \u81C9: "\u8138", \u81E8: "\u4E34", \u8207: "\u4E0E", \u8208: "\u5174", \u8209: "\u4E3E", \u820A: "\u65E7", \u8332: "\u5179", \u834A: "\u8346", \u838A: "\u5E84", \u83EF: "\u534E", \u842C: "\u4E07", \u8449: "\u53F6", \u84CB: "\u76D6", \u8523: "\u848B", \u858A: "\u84DF", \u85CD: "\u84DD", \u85DD: "\u827A", \u8607: "\u82CF", \u862D: "\u5170", \u8655: "\u5904", \u865B: "\u865A", \u865C: "\u864F", \u865F: "\u53F7", \u866F: "\u866C", \u87A2: "\u8424", \u87C4: "\u86F0", \u87EC: "\u8749", \u883B: "\u86EE", \u8853: "\u672F", \u885B: "\u536B", \u885D: "\u51B2", \u88DC: "\u8865", \u88DD: "\u88C5", \u88FD: "\u5236", \u8907: "\u590D", \u896F: "\u886C", \u8972: "\u88AD", \u898B: "\u89C1", \u898F: "\u89C4", \u8996: "\u89C6", \u89AA: "\u4EB2", \u89BA: "\u89C9", \u89BD: "\u89C8", \u89C0: "\u89C2", \u89F8: "\u89E6", \u8A02: "\u8BA2", \u8A08: "\u8BA1", \u8A0A: "\u8BAF", \u8A0E: "\u8BA8", \u8A13: "\u8BAD", \u8A18: "\u8BB0", \u8A2D: "\u8BBE", \u8A31: "\u8BB8", \u8A3B: "\u6CE8", \u8A55: "\u8BC4", \u8A61: "\u8BE9", \u8A62: "\u8BE2", \u8A66: "\u8BD5", \u8A72: "\u8BE5", \u8A73: "\u8BE6", \u8A8C: "\u5FD7", \u8A8D: "\u8BA4", \u8A98: "\u8BF1", \u8A9E: "\u8BED", \u8AA0: "\u8BDA", \u8AA4: "\u8BEF", \u8AAA: "\u8BF4", \u8AAC: "\u8BF4", \u8AB0: "\u8C01", \u8ABF: "\u8C03", \u8ACB: "\u8BF7", \u8AEB: "\u8C0F", \u8AF6: "\u8C0C", \u8AF8: "\u8BF8", \u8B00: "\u8C0B", \u8B16: "\u8C21", \u8B19: "\u8C26", \u8B39: "\u8C28", \u8B49: "\u8BC1", \u8B58: "\u8BC6", \u8B5A: "\u8C2D", \u8B6F: "\u8BD1", \u8B70: "\u8BAE", \u8B77: "\u62A4", \u8B80: "\u8BFB", \u8B8A: "\u53D8", \u8B92: "\u8C17", \u8B93: "\u8BA9", \u8C4E: "\u7AD6", \u8C50: "\u4E30", \u8CA0: "\u8D1F", \u8CA2: "\u8D21", \u8CAA: "\u8D2A", \u8CB4: "\u8D35", \u8CB7: "\u4E70", \u8CB8: "\u8D37", \u8CBB: "\u8D39", \u8CBC: "\u8D34", \u8CC0: "\u8D3A", \u8CC1: "\u8D32", \u8CC4: "\u8D3F", \u8CC7: "\u8D44", \u8CC8: "\u8D3E", \u8CCA: "\u8D3C", \u8CD1: "\u8D48", \u8CE2: "\u8D24", \u8CEA: "\u8D28", \u8CF4: "\u8D56", \u8CFC: "\u8D2D", \u8D08: "\u8D60", \u8D0A: "\u8D5E", \u8D99: "\u8D75", \u8DE1: "\u8FF9", \u8E64: "\u8E2A", \u8EC0: "\u8EAF", \u8ECA: "\u8F66", \u8ECD: "\u519B", \u8EDF: "\u8F6F", \u8EEB: "\u8F78", \u8EF8: "\u8F74", \u8F03: "\u8F83", \u8F09: "\u8F7D", \u8F14: "\u8F85", \u8F15: "\u8F7B", \u8F29: "\u8F88", \u8F2A: "\u8F6E", \u8F2F: "\u8F91", \u8F38: "\u8F93", \u8F49: "\u8F6C", \u8FAD: "\u8F9E", \u8FAF: "\u8FA9", \u8FB2: "\u519C", \u9019: "\u8FD9", \u9023: "\u8FDE", \u9031: "\u5468", \u9032: "\u8FDB", \u904A: "\u6E38", \u904B: "\u8FD0", \u904E: "\u8FC7", \u9054: "\u8FBE", \u905C: "\u900A", \u9060: "\u8FDC", \u9069: "\u9002", \u9077: "\u8FC1", \u9078: "\u9009", \u907A: "\u9057", \u907C: "\u8FBD", \u9081: "\u8FC8", \u9084: "\u8FD8", \u908A: "\u8FB9", \u908F: "\u903B", \u9112: "\u90B9", \u9127: "\u9093", \u9130: "\u90BB", \u919C: "\u4E11", \u91D8: "\u9489", \u91DD: "\u9488", \u91F5: "\u9497", \u9215: "\u94AE", \u9257: "\u94B3", \u9280: "\u94F6", \u9285: "\u94DC", \u92B3: "\u9510", \u92D2: "\u950B", \u92EA: "\u94FA", \u9304: "\u5F55", \u9322: "\u94B1", \u9326: "\u9526", \u9328: "\u951A", \u932F: "\u9519", \u9375: "\u952E", \u937E: "\u949F", \u9396: "\u9501", \u939A: "\u9524", \u93A7: "\u94E0", \u93E1: "\u955C", \u9418: "\u949F", \u9419: "\u956B", \u9435: "\u94C1", \u9577: "\u957F", \u9580: "\u95E8", \u9583: "\u95EA", \u9589: "\u95ED", \u958B: "\u5F00", \u9593: "\u95F4", \u95A5: "\u9600", \u95BB: "\u960E", \u95CA: "\u9614", \u95DC: "\u5173", \u95DE: "\u961A", \u9663: "\u9635", \u9670: "\u9634", \u9673: "\u9648", \u9678: "\u9646", \u967D: "\u9633", \u968A: "\u961F", \u969B: "\u9645", \u96A8: "\u968F", \u96AA: "\u9669", \u96B1: "\u9690", \u96B4: "\u9647", \u96B8: "\u96B6", \u96D6: "\u867D", \u96D9: "\u53CC", \u96DC: "\u6742", \u96E2: "\u79BB", \u96E3: "\u96BE", \u96F2: "\u4E91", \u96FB: "\u7535", \u9727: "\u96FE", \u9748: "\u7075", \u975C: "\u9759", \u9766: "\u817C", \u97C1: "\u7F30", \u97CB: "\u97E6", \u97D3: "\u97E9", \u97D9: "\u97EA", \u97FF: "\u54CD", \u9801: "\u9875", \u9802: "\u9876", \u9805: "\u9879", \u9806: "\u987A", \u9808: "\u987B", \u980C: "\u9882", \u9810: "\u9884", \u9818: "\u9886", \u982D: "\u5934", \u9838: "\u9888", \u9846: "\u9897", \u984C: "\u9898", \u984D: "\u989D", \u984F: "\u989C", \u9858: "\u613F", \u985E: "\u7C7B", \u9867: "\u987E", \u986F: "\u663E", \u9874: "\u98A7", \u98A8: "\u98CE", \u98AF: "\u98D2", \u98C4: "\u98D8", \u98DB: "\u98DE", \u98FD: "\u9971", \u990A: "\u517B", \u9918: "\u4F59", \u99AC: "\u9A6C", \u99B4: "\u9A6F", \u99D0: "\u9A7B", \u99D5: "\u9A7E", \u99F1: "\u9A86", \u9A0E: "\u9A91", \u9A2D: "\u9A98", \u9A30: "\u817E", \u9A41: "\u9A9C", \u9A43: "\u9AA0", \u9A45: "\u9A71", \u9A4D: "\u9A81", \u9A55: "\u9A84", \u9A57: "\u9A8C", \u9AD4: "\u4F53", \u9AEE: "\u53D1", \u9B0D: "\u80E1", \u9B1A: "\u987B", \u9B22: "\u9B13", \u9B25: "\u6597", \u9B31: "\u90C1", \u9B5A: "\u9C7C", \u9B6F: "\u9C81", \u9B74: "\u9C82", \u9B91: "\u9C8D", \u9C57: "\u9CDE", \u9CF4: "\u9E23", \u9CF6: "\u9E22", \u9DB4: "\u9E64", \u9DD9: "\u9E37", \u9EC3: "\u9EC4", \u9EDE: "\u70B9", \u9F4A: "\u9F50", \u9F61: "\u9F84", \u9F8D: "\u9F99", \u9F90: "\u5E9E" };

  // app/src/data/zh-names.json
  var zh_names_default = { \u4E0D\u97CB: "\u4E0D\u97E6", \u4E14\u862D: "\u4E14\u5170", \u4EE3\u7E23: "\u4EE3\u53BF", \u4FAF\u9078: "\u4FAF\u9009", \u5085\u50C9: "\u5085\u4F65", \u516C\u5B6B\u74DA: "\u516C\u5B59\u74D2", \u516C\u5B6B\u8D8A: "\u516C\u5B59\u8D8A", \u5178\u97CB: "\u5178\u97E6", \u51CC\u7D71: "\u51CC\u7EDF", \u5289\u5099: "\u5218\u5907", \u5289\u5148: "\u5218\u5148", \u5289\u5C01: "\u5218\u5C01", \u5289\u5CB1: "\u5218\u5CB1", \u5289\u5DF4: "\u5218\u5DF4", \u5289\u5EA6: "\u5218\u5EA6", \u5289\u66C4: "\u5218\u6654", \u5289\u7109: "\u5218\u7109", \u5289\u7426: "\u5218\u7426", \u5289\u742E: "\u5218\u742E", \u5289\u7441: "\u5218\u7441", \u5289\u748B: "\u5218\u748B", \u5289\u749D: "\u5218\u{2AEFA}", \u5289\u7E47: "\u5218\u7E47", \u5289\u8868: "\u5218\u8868", \u53F8\u99AC\u61FF: "\u53F8\u9A6C\u61FF", \u5433\u61FF: "\u5434\u61FF", \u5433\u6566: "\u5434\u6566", \u5433\u666F: "\u5434\u666F", \u5433\u73ED: "\u5434\u73ED", \u5433\u862D: "\u5434\u5170", \u5442\u516C: "\u5415\u516C", \u5442\u51F1: "\u5415\u51EF", \u5442\u5CB1: "\u5415\u5CB1", \u5442\u5E03: "\u5415\u5E03", \u5442\u5EE3: "\u5415\u5E7F", \u5442\u7BC4: "\u5415\u8303", \u5442\u8499: "\u5415\u8499", \u5442\u8654: "\u5415\u8654", \u5468\u5009: "\u5468\u4ED3", \u5468\u9B74: "\u5468\u9C82", \u55AE\u7D93: "\u5355\u7ECF", \u56B4\u767D\u864E: "\u4E25\u767D\u864E", \u56B4\u7DB2: "\u4E25\u7F51", \u56B4\u984F: "\u4E25\u989C", \u58FD\u6625: "\u5BFF\u6625", \u590F\u4FAF\u6DF5: "\u590F\u4FAF\u6E0A", \u590F\u4FAF\u862D: "\u590F\u4FAF\u5170", \u5927\u55AC: "\u5927\u4E54", \u59DC\u7DAD: "\u59DC\u7EF4", \u5AAF\u89BD: "\u59AB\u89C8", \u5B5F\u9054: "\u5B5F\u8FBE", \u5B6B\u4E7E: "\u5B59\u4E7E", \u5B6B\u5321: "\u5B59\u5321", \u5B6B\u5805: "\u5B59\u575A", \u5B6B\u5950: "\u5B59\u5942", \u5B6B\u5C1A\u9999: "\u5B59\u5C1A\u9999", \u5B6B\u6853: "\u5B59\u6853", \u5B6B\u6B0A: "\u5B59\u6743", \u5B6B\u745C: "\u5B59\u745C", \u5B6B\u768E: "\u5B59\u768E", \u5B6B\u793C: "\u5B59\u793C", \u5B6B\u7B56: "\u5B59\u7B56", \u5B6B\u7FCA: "\u5B59\u7FCA", \u5B6B\u89C0: "\u5B59\u89C2", \u5B6B\u8CC1: "\u5B59\u8D32", \u5B6B\u8F14: "\u5B59\u8F85", \u5B6B\u975C: "\u5B59\u9759", \u5B6B\u97F6: "\u5B59\u97F6", \u5B8B\u61B2: "\u5B8B\u5BAA", \u5B97\u9810: "\u5B97\u9884", \u5B9B\u6EAB: "\u5B9B\u6E29", \u5BE9\u914D: "\u5BA1\u914D", \u5C0F\u55AC: "\u5C0F\u4E54", \u5C39\u79AE: "\u5C39\u793C", \u5E73\u967D: "\u5E73\u9633", \u5EFA\u696D: "\u5EFA\u4E1A", \u5F35\u4EFB: "\u5F20\u4EFB", \u5F35\u5141: "\u5F20\u5141", \u5F35\u52F3: "\u5F20\u52CB", \u5F35\u5DB7: "\u5F20\u5DB7", \u5F35\u662D: "\u5F20\u662D", \u5F35\u677E: "\u5F20\u677E", \u5F35\u694A: "\u5F20\u6768", \u5F35\u6A6B: "\u5F20\u6A2A", \u5F35\u6B66: "\u5F20\u6B66", \u5F35\u6E08: "\u5F20\u6E08", \u5F35\u6EAB: "\u5F20\u6E29", \u5F35\u71D5: "\u5F20\u71D5", \u5F35\u7D18: "\u5F20\u7EAE", \u5F35\u7E61: "\u5F20\u7EE3", \u5F35\u7FFC: "\u5F20\u7FFC", \u5F35\u82DE: "\u5F20\u82DE", \u5F35\u864E: "\u5F20\u864E", \u5F35\u885B: "\u5F20\u536B", \u5F35\u8D85: "\u5F20\u8D85", \u5F35\u907C: "\u5F20\u8FBD", \u5F35\u9088: "\u5F20\u9088", \u5F35\u90C3: "\u5F20\u90C3", \u5F35\u98DB: "\u5F20\u98DE", \u5F35\u9B6F: "\u5F20\u9C81", \u6587\u919C: "\u6587\u4E11", \u662F\u5100: "\u662F\u4EEA", \u6649\u967D: "\u664B\u9633", \u66F9\u7D14: "\u66F9\u7EAF", \u6731\u64DA: "\u6731\u636E", \u6731\u7570: "\u6731\u5F02", \u6731\u9748: "\u6731\u7075", \u674E\u56B4: "\u674E\u4E25", \u674E\u7570: "\u674E\u5F02", \u674E\u8085: "\u674E\u8083", \u6881\u8208: "\u6881\u5174", \u694A\u4EFB: "\u6768\u4EFB", \u694A\u4FEE: "\u6768\u4FEE", \u694A\u5100: "\u6768\u4EEA", \u694A\u5949: "\u6768\u5949", \u694A\u5F18: "\u6768\u5F18", \u694A\u61F7: "\u6768\u6000", \u694A\u6602: "\u6768\u6602", \u694A\u677E: "\u6768\u677E", \u694A\u79CB: "\u6768\u79CB", \u6A02\u9032: "\u4E50\u8FDB", \u6A4B\u7441: "\u6865\u7441", \u6B65\u9A2D: "\u6B65\u9A98", \u6B66\u5B89\u570B: "\u6B66\u5B89\u56FD", \u6B66\u967D: "\u6B66\u9633", \u6D1B\u967D: "\u6D1B\u9633", \u6DF3\u4E8E\u74CA: "\u6DF3\u4E8E\u743C", \u6EFF\u5BF5: "\u6EE1\u5BA0", \u6F22\u4E2D: "\u6C49\u4E2D", \u6FEE\u967D: "\u6FEE\u9633", \u7126\u89F8: "\u7126\u89E6", \u725B\u8F14: "\u725B\u8F85", \u727D\u62DB: "\u7275\u62DB", \u7518\u5BE7: "\u7518\u5B81", \u7530\u7587: "\u7530\u7574", \u7530\u8C50: "\u7530\u4E30", \u7559\u8D0A: "\u7559\u8D5E", \u7A0B\u9280: "\u7A0B\u94F6", \u7C21\u96CD: "\u7B80\u96CD", \u7D00\u9748: "\u7EAA\u7075", \u80E1\u7D9C: "\u80E1\u7EFC", \u80E1\u8ECA\u5152: "\u80E1\u8F66\u513F", \u80E1\u8EEB: "\u80E1\u8F78", \u81E8\u6649: "\u4E34\u664B", \u81E8\u6D87: "\u4E34\u6CFE", \u81E8\u6DC4: "\u4E34\u6DC4", \u81E8\u6E58: "\u4E34\u6E58", \u8340\u8AF6: "\u8340\u8C0C", \u83EF\u6B46: "\u534E\u6B46", \u83EF\u96C4: "\u534E\u96C4", \u8463\u8972: "\u8463\u88AD", \u8523\u6B3D: "\u848B\u94A6", \u8523\u742C: "\u848B\u742C", \u858A\u7E23: "\u84DF\u53BF", \u859B\u7D9C: "\u859B\u7EFC", \u8607\u98DB: "\u82CF\u98DE", \u885B\u8332: "\u536B\u5179", \u8881\u7D39: "\u8881\u7ECD", \u8881\u8853: "\u8881\u672F", \u8881\u8B5A: "\u8881\u8C2D", \u8944\u967D: "\u8944\u9633", \u8A31\u6538: "\u8BB8\u6538", \u8A31\u660C: "\u8BB8\u660C", \u8A31\u803D: "\u8BB8\u803D", \u8A31\u891A: "\u8BB8\u891A", \u8A31\u8CA2: "\u8BB8\u8D21", \u8AF8\u845B\u4EAE: "\u8BF8\u845B\u4EAE", \u8AF8\u845B\u606A: "\u8BF8\u845B\u606A", \u8AF8\u845B\u747E: "\u8BF8\u845B\u747E", \u8B5A\u96C4: "\u8C2D\u96C4", \u8C82\u87EC: "\u8C82\u8749", \u8CBB\u7995: "\u8D39\u794E", \u8CC0\u9F4A: "\u8D3A\u9F50", \u8CC8\u83EF: "\u8D3E\u534E", \u8CC8\u8A61: "\u8D3E\u8BE9", \u8CC8\u9035: "\u8D3E\u9035", \u8CC8\u9F8D: "\u8D3E\u9F99", \u8D99\u96F2: "\u8D75\u4E91", \u8D99\u97D9: "\u8D75\u97EA", \u8F9B\u8A55: "\u8F9B\u8BC4", \u9022\u7D00: "\u9022\u7EAA", \u90ED\u5716: "\u90ED\u56FE", \u9102\u7165: "\u9102\u7115", \u9127\u7FA9: "\u9093\u4E49", \u9127\u827E: "\u9093\u827E", \u9127\u829D: "\u9093\u829D", \u9127\u8CE2: "\u9093\u8D24", \u937E\u6703: "\u949F\u4F1A", \u937E\u7E47: "\u949F\u7E47", \u9577\u5B89: "\u957F\u5B89", \u95BB\u5703: "\u960E\u5703", \u95BB\u884C: "\u960E\u884C", \u95BB\u8C61: "\u960E\u8C61", \u95DC\u5E73: "\u5173\u5E73", \u95DC\u7FBD: "\u5173\u7FBD", \u95DC\u8208: "\u5173\u5174", \u95DC\u9756: "\u5173\u9756", \u95DE\u6FA4: "\u961A\u6CFD", \u9673\u5230: "\u9648\u5230", \u9673\u5B6B: "\u9648\u5B59", \u9673\u5BAE: "\u9648\u5BAB", \u9673\u5F0F: "\u9648\u5F0F", \u9673\u6B66: "\u9648\u6B66", \u9673\u7433: "\u9648\u7433", \u9673\u767B: "\u9648\u767B", \u9673\u862D: "\u9648\u5170", \u9673\u9707: "\u9648\u9707", \u9676\u8B19: "\u9676\u8C26", \u9678\u6297: "\u9646\u6297", \u9678\u7E3E: "\u9646\u7EE9", \u9678\u905C: "\u9646\u900A", \u96F2\u5357: "\u4E91\u5357", \u96F7\u9285: "\u96F7\u94DC", \u97D3\u5D69: "\u97E9\u5D69", \u97D3\u66B9: "\u97E9\u66B9", \u97D3\u7384: "\u97E9\u7384", \u97D3\u7576: "\u97E9\u5F53", \u97D3\u9042: "\u97E9\u9042", \u97D3\u99A5: "\u97E9\u99A5", \u984F\u826F: "\u989C\u826F", \u9867\u96CD: "\u987E\u96CD", \u99AC\u4F11: "\u9A6C\u4F11", \u99AC\u5CB1: "\u9A6C\u5CB1", \u99AC\u5FE0: "\u9A6C\u5FE0", \u99AC\u73A9: "\u9A6C\u73A9", \u99AC\u826F: "\u9A6C\u826F", \u99AC\u8B16: "\u9A6C\u8C21", \u99AC\u8D85: "\u9A6C\u8D85", \u99AC\u9075: "\u9A6C\u9075", \u99AC\u9435: "\u9A6C\u94C1", \u99AC\u9A30: "\u9A6C\u817E", \u99F1\u7D71: "\u9A86\u7EDF", \u9AD8\u5E79: "\u9AD8\u5E72", \u9AD8\u89BD: "\u9AD8\u89C8", \u9AD8\u9806: "\u9AD8\u987A", \u9B4F\u7E8C: "\u9B4F\u7EED", \u9B6F\u8085: "\u9C81\u8083", \u9B91\u4FE1: "\u9C8D\u4FE1", \u9EB4\u7FA9: "\u9EB4\u4E49", \u9EC3\u5FE0: "\u9EC4\u5FE0", \u9EC3\u6708\u82F1: "\u9EC4\u6708\u82F1", \u9EC3\u6B0A: "\u9EC4\u6743", \u9EC3\u7956: "\u9EC4\u7956", \u9EC3\u84CB: "\u9EC4\u76D6", \u9F8D\u7DE8: "\u9F99\u7F16", \u9F90\u5FB7: "\u5E9E\u5FB7", \u9F90\u7D71: "\u5E9E\u7EDF" };

  // app/src/i18n.ts
  var KEY = "rotk3hd2d.locale";
  var MAP = zh_hans_default;
  var NAME_PAIRS = zh_names_default;
  var NAME_INDEX = (() => {
    const out = {};
    for (const trad of Object.keys(NAME_PAIRS)) {
      const head = trad[0];
      (out[head] || (out[head] = [])).push(trad);
    }
    for (const k of Object.keys(out)) out[k].sort((a, b) => b.length - a.length);
    return out;
  })();
  function getLocale() {
    try {
      const q = new URLSearchParams(location.search);
      const forced = q.get("lang");
      if (forced === "zh-Hant" || forced === "zh-Hans") return forced;
      const v = localStorage.getItem(KEY);
      return v === "zh-Hant" ? "zh-Hant" : "zh-Hans";
    } catch {
      return "zh-Hans";
    }
  }
  function setLocale(loc) {
    try {
      localStorage.setItem(KEY, loc);
    } catch {
    }
    location.reload();
  }
  function toHans(text) {
    if (!text) return text;
    if (getLocale() !== "zh-Hans") return text;
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const bucket = NAME_INDEX[text[i]];
      let matched = null;
      if (bucket) {
        for (const trad of bucket) {
          if (text.startsWith(trad, i)) {
            matched = trad;
            break;
          }
        }
      }
      if (matched) {
        out += NAME_PAIRS[matched];
        i += matched.length - 1;
        continue;
      }
      const ch = text[i];
      out += MAP[ch] || ch;
    }
    return out;
  }
  var ATTRS = ["placeholder", "title", "aria-label", "alt"];
  function convertNode(node) {
    if (getLocale() !== "zh-Hans") return;
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (parent && /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(parent.tagName)) return;
      const src = node.nodeValue || "";
      const dst = toHans(src);
      if (dst !== src) node.nodeValue = dst;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el2 = node;
    for (const a of ATTRS) {
      const v = el2.getAttribute(a);
      if (v) {
        const dst = toHans(v);
        if (dst !== v) el2.setAttribute(a, dst);
      }
    }
    const walker = document.createTreeWalker(el2, NodeFilter.SHOW_TEXT);
    let t;
    while (t = walker.nextNode()) {
      const parent = t.parentElement;
      if (parent && /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(parent.tagName)) continue;
      const src = t.nodeValue || "";
      const dst = toHans(src);
      if (dst !== src) t.nodeValue = dst;
    }
  }
  function applyI18n(root = document.body) {
    if (getLocale() !== "zh-Hans") return;
    convertNode(root);
  }
  function initI18n() {
    if (getLocale() !== "zh-Hans") return;
    convertNode(document.body);
    const obs = new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === "characterData") convertNode(m.target);
        else m.addedNodes.forEach((n) => convertNode(n));
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // app/src/render/rand.ts
  function mulberry322(seed) {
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
  function clamp5(v, a, b) {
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
      if (zoom != null) this.tzoom = clamp5(zoom, this.minZoom, this.maxZoom);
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
      const nx = clamp5(this.tzoom * factor, this.minZoom, this.maxZoom);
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
      this.tx = clamp5(this.tx, b.minX, b.maxX);
      this.ty = clamp5(this.ty, b.minY, b.maxY);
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
        this.x = clamp5(this.x, b.minX, b.maxX);
        this.y = clamp5(this.y, b.minY, b.maxY);
      }
    }
  };

  // app/src/render/input.ts
  var PointerInput = class {
    constructor(el2, handlers) {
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
      this.el = el2;
      this.h = handlers;
      el2.style.touchAction = "none";
      el2.addEventListener("pointerdown", this.onDown);
      el2.addEventListener("pointermove", this.onMove);
      el2.addEventListener("pointerup", this.onUp);
      el2.addEventListener("pointercancel", this.onCancel);
      el2.addEventListener("pointerleave", this.onLeave);
      el2.addEventListener("wheel", this.onWheel, { passive: false });
      el2.addEventListener("contextmenu", this.onContext);
    }
    destroy() {
      if (this.disposed) return;
      this.disposed = true;
      const el2 = this.el;
      el2.removeEventListener("pointerdown", this.onDown);
      el2.removeEventListener("pointermove", this.onMove);
      el2.removeEventListener("pointerup", this.onUp);
      el2.removeEventListener("pointercancel", this.onCancel);
      el2.removeEventListener("pointerleave", this.onLeave);
      el2.removeEventListener("wheel", this.onWheel);
      el2.removeEventListener("contextmenu", this.onContext);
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
    const ctx3 = c.getContext("2d");
    ctx3.imageSmoothingEnabled = true;
    ctx3.imageSmoothingQuality = "high";
    return ctx3;
  }
  function buildCloudTexture(size = 1024, seed = 71) {
    const c = createCanvas(size, size);
    const ctx3 = ctx2d(c);
    const img = ctx3.createImageData(size, size);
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
    ctx3.putImageData(img, 0, 0);
    return c;
  }
  function buildFogTexture(size = 512, seed = 313) {
    const c = createCanvas(size, size);
    const ctx3 = ctx2d(c);
    const img = ctx3.createImageData(size, size);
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
    ctx3.putImageData(img, 0, 0);
    return c;
  }
  function buildSparkleTexture(size = 256, seed = 5) {
    const c = createCanvas(size, size);
    const ctx3 = ctx2d(c);
    ctx3.clearRect(0, 0, size, size);
    const rnd = mulberry322(seed);
    ctx3.globalCompositeOperation = "lighter";
    const wrapDraw = (fn) => {
      for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) fn(dx, dy);
    };
    for (let i = 0; i < 110; i++) {
      const x = rnd() * size, y = rnd() * size;
      const len = 1.5 + rnd() * 7, a = (rnd() - 0.5) * 0.6;
      const w = 0.5 + rnd() * 1;
      const alpha = 0.2 + rnd() * 0.5;
      wrapDraw((dx, dy) => {
        ctx3.save();
        ctx3.translate(x + dx, y + dy);
        ctx3.rotate(a);
        const g = ctx3.createLinearGradient(-len, 0, len, 0);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(0.5, "rgba(235,250,255," + alpha.toFixed(3) + ")");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx3.strokeStyle = g;
        ctx3.lineWidth = w;
        ctx3.beginPath();
        ctx3.moveTo(-len, 0);
        ctx3.lineTo(len, 0);
        ctx3.stroke();
        ctx3.restore();
      });
    }
    for (let i = 0; i < 46; i++) {
      const x = rnd() * size, y = rnd() * size, r = 0.5 + rnd() * 1.6;
      wrapDraw((dx, dy) => {
        const g = ctx3.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        g.addColorStop(0, "rgba(255,255,255,0.8)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx3.fillStyle = g;
        ctx3.beginPath();
        ctx3.arc(x + dx, y + dy, r, 0, Math.PI * 2);
        ctx3.fill();
      });
    }
    return c;
  }
  function buildGrainTexture(size = 256, seed = 99) {
    const c = createCanvas(size, size);
    const ctx3 = ctx2d(c);
    const img = ctx3.createImageData(size, size);
    const d = img.data;
    const rnd = mulberry322(seed);
    for (let i = 0; i < size * size; i++) {
      const v = Math.floor(128 + (rnd() - 0.5) * 210);
      d[i * 4] = v;
      d[i * 4 + 1] = v;
      d[i * 4 + 2] = v;
      d[i * 4 + 3] = 255;
    }
    ctx3.putImageData(img, 0, 0);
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
    constructor(canvas, gl, bright, blur, finalP, vao, sceneTex, b1a, b1b, b2a, b2b, f1a, f1b, f2a, f2b) {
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
      this.canvas = canvas;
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
      const canvas = probe;
      const sceneTex = makeTex(gl, 4, 4);
      const b1a = makeTex(gl, 2, 2), b1b = makeTex(gl, 2, 2);
      const b2a = makeTex(gl, 1, 1), b2b = makeTex(gl, 1, 1);
      const f1a = makeFbo(gl, b1a), f1b = makeFbo(gl, b1b);
      const f2a = makeFbo(gl, b2a), f2b = makeFbo(gl, b2b);
      return new _PostFX(canvas, gl, bright, blur, fin, vao, sceneTex, b1a, b1b, b2a, b2b, f1a, f1b, f2a, f2b);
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
      const W3 = this.canvas.width, H2 = this.canvas.height;
      if (scene.width !== W3 || scene.height !== H2) return false;
      try {
        this.uploadScene(scene);
        gl.bindVertexArray(this.vao);
        gl.viewport(0, 0, W3, H2);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.f1a);
        gl.viewport(0, 0, this.w2, this.h2);
        gl.useProgram(this.bright.program);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
        gl.uniform1i(this.bright.uniforms.u_tex, 0);
        gl.uniform2f(this.bright.uniforms.u_texel, 1 / W3, 1 / H2);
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
        gl.viewport(0, 0, W3, H2);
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
        gl.uniform2f(u.u_res, W3, H2);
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
    const ctx3 = ctx2d(c);
    const data = ctx3.getImageData(0, 0, low, low).data;
    const out = new Float32Array(low * low);
    for (let i = 0, j = 0; i < low * low; i++, j += 4) out[i] = data[j] / 255;
    return out;
  }
  function drawSeaShape(ctx3, size, blur, anchors) {
    ctx3.filter = blur > 0 ? "blur(" + blur + "px)" : "none";
    const p = new Path2D();
    const sm = smoothPolyline(COAST, 6);
    sm.forEach(([x, y], i) => {
      if (i === 0) p.moveTo(x * size, y * size);
      else p.lineTo(x * size, y * size);
    });
    p.closePath();
    ctx3.fillStyle = "#fff";
    ctx3.fill(p);
    for (const l of LAKES) {
      ctx3.beginPath();
      ctx3.ellipse(l.x * size, l.y * size, l.rx * size, l.ry * size, 0, 0, Math.PI * 2);
      ctx3.fill();
    }
    if (anchors && anchors.length) {
      ctx3.filter = blur > 0 ? "blur(" + Math.max(1, blur * 2) + "px)" : "none";
      for (const a of anchors) {
        const cx = a.x * size, cy = a.y * size;
        const r = size * 0.055;
        const g = ctx3.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(0.55, "rgba(0,0,0,0.95)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx3.fillStyle = g;
        ctx3.beginPath();
        ctx3.arc(cx, cy, r, 0, Math.PI * 2);
        ctx3.fill();
      }
    }
    ctx3.filter = "none";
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
        height[i] = clamp5(h, 0, 1);
        mtn[i] = clamp5(rangeW * (0.55 + 0.45 * ridge), 0, 1);
        moist[i] = clamp5(nMoist.fbm(u * 4.2 + 7, v * 4.2 - 3, 4) * 0.9 + rp * 0.28 + smoothstep(0.35, 0.85, v) * 0.15 - smoothstep(0.25, 0, u) * 0.05, 0, 1);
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
        shade3[i] = clamp5(0.52 + lambert * strength * 0.52, 0.12, 1.5);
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
    const ctx3 = ctx2d(c);
    const img = ctx3.createImageData(low, low);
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
          const depth = clamp5(distLand[i] / 62 + (n.fbm(u * 7, v * 7, 3) - 0.5) * 0.28, 0, 1);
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
        d[i4] = clamp5(r, 0, 255);
        d[i4 + 1] = clamp5(g, 0, 255);
        d[i4 + 2] = clamp5(b, 0, 255);
        d[i4 + 3] = 255;
      }
    }
    ctx3.putImageData(img, 0, 0);
    return c;
  }
  var TREE_COLORS = [
    [54, 74, 46],
    [64, 84, 50],
    [46, 66, 42],
    [72, 92, 56]
  ];
  function drawTree(ctx3, x, y, s, rnd, conifer) {
    const col = TREE_COLORS[Math.floor(rnd() * TREE_COLORS.length)];
    ctx3.beginPath();
    ctx3.ellipse(x + s * 0.55, y + s * 0.12, s * 1, s * 0.34, -0.2, 0, Math.PI * 2);
    ctx3.fillStyle = "rgba(14,18,10,0.20)";
    ctx3.fill();
    if (rnd() < conifer) {
      ctx3.beginPath();
      ctx3.moveTo(x, y - s * 2.5);
      ctx3.lineTo(x + s * 0.95, y + s * 0.2);
      ctx3.lineTo(x - s * 0.95, y + s * 0.2);
      ctx3.closePath();
      ctx3.fillStyle = "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")";
      ctx3.fill();
      ctx3.beginPath();
      ctx3.moveTo(x - s * 0.05, y - s * 2.2);
      ctx3.lineTo(x + s * 0.42, y - s * 0.1);
      ctx3.lineTo(x - s * 0.05, y - s * 0.1);
      ctx3.closePath();
      ctx3.fillStyle = "rgba(" + (col[0] + 22) + "," + (col[1] + 24) + "," + (col[2] + 14) + ",0.75)";
      ctx3.fill();
    } else {
      ctx3.beginPath();
      ctx3.ellipse(x, y - s * 0.95, s * 0.95, s * 1.05, 0, 0, Math.PI * 2);
      ctx3.fillStyle = "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")";
      ctx3.fill();
      ctx3.beginPath();
      ctx3.ellipse(x - s * 0.3, y - s * 1.3, s * 0.5, s * 0.55, -0.3, 0, Math.PI * 2);
      ctx3.fillStyle = "rgba(" + (col[0] + 30) + "," + (col[1] + 32) + "," + (col[2] + 18) + ",0.8)";
      ctx3.fill();
    }
    ctx3.fillStyle = "rgba(60,42,26,0.85)";
    ctx3.fillRect(x - s * 0.14, y - s * 0.2, s * 0.28, s * 0.42);
  }
  function mountainGlyph(ctx3, x, y, w, h, alpha, far, rnd) {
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
      ctx3.beginPath();
      ctx3.moveTo(px, py - ph);
      ctx3.lineTo(px + pw * 0.5, py + pw * 0.06);
      ctx3.lineTo(px - pw * 0.02, py + pw * 0.12);
      ctx3.closePath();
      const gs = ctx3.createLinearGradient(px, py - ph, px + pw * 0.4, py);
      gs.addColorStop(0, "rgba(" + (lit - 34) + "," + (lit - 44) + "," + (lit - 56) + "," + alpha * 0.85 + ")");
      gs.addColorStop(1, "rgba(" + dark + "," + (dark - 6) + "," + (dark - 14) + "," + alpha * 0.8 + ")");
      ctx3.fillStyle = gs;
      ctx3.fill();
      ctx3.beginPath();
      ctx3.moveTo(px, py - ph);
      ctx3.lineTo(px - pw * 0.5, py + pw * 0.06);
      ctx3.lineTo(px - pw * 0.02, py + pw * 0.12);
      ctx3.closePath();
      const gl = ctx3.createLinearGradient(px, py - ph, px - pw * 0.4, py);
      gl.addColorStop(0, "rgba(" + lit + "," + (lit - 8) + "," + (lit - 22) + "," + alpha * 0.95 + ")");
      gl.addColorStop(1, "rgba(" + mid + "," + (mid - 10) + "," + (mid - 20) + "," + alpha * 0.9 + ")");
      ctx3.fillStyle = gl;
      ctx3.fill();
      ctx3.beginPath();
      ctx3.moveTo(px, py - ph);
      ctx3.lineTo(px - pw * 0.02, py + pw * 0.1);
      ctx3.strokeStyle = "rgba(" + (dark - 10) + "," + (dark - 14) + "," + (dark - 20) + "," + alpha * 0.55 + ")";
      ctx3.lineWidth = Math.max(0.6, w * 0.012);
      ctx3.stroke();
      const fog = ctx3.createLinearGradient(px, py + pw * 0.02, px, py + pw * 0.34);
      fog.addColorStop(0, "rgba(196,178,132,0)");
      fog.addColorStop(1, "rgba(210,192,148," + alpha * 0.5 + ")");
      ctx3.fillStyle = fog;
      ctx3.beginPath();
      ctx3.ellipse(px, py + pw * 0.22, pw * 0.42, pw * 0.2, 0, 0, Math.PI * 2);
      ctx3.fill();
    }
  }
  function drawMountainRanges(ctx3, size, seed) {
    const rnd = mulberry322(seed + 321);
    for (const range of RANGES) {
      const sm = smoothPolyline(range.pts, 10);
      const steps = Math.max(10, Math.round(sm.length * range.density * 4));
      for (let i = 0; i < steps; i++) {
        const t = i / (steps - 1);
        const idx2 = Math.min(sm.length - 1, Math.round(t * (sm.length - 1)));
        const p = sm[idx2];
        const jitter = rnd() - 0.5;
        const u = clamp5(p[0] + jitter * range.width * 0.9, 0.01, 0.99);
        const v = clamp5(p[1] + (rnd() - 0.5) * range.width * 0.9, 0.01, 0.99);
        const far = clamp5(0.15 + rnd() * 0.75, 0, 1);
        const scale = (0.5 + rnd() * 0.95) * range.big * (0.65 + range.height * 0.5);
        const w = size * 0.02 * scale;
        const h = size * 0.022 * scale * (1.2 + rnd() * 0.55);
        mountainGlyph(ctx3, u * size, v * size, w, h, 0.62 + rnd() * 0.33, far, rnd);
      }
    }
  }
  function drawForestsFull(ctx3, size, seed) {
    const rnd = mulberry322(seed + 8181);
    for (const f of FORESTS) {
      const count = Math.round(f.rx * f.ry * 9200 * f.density);
      for (let i = 0; i < count; i++) {
        const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd());
        const u = clamp5(f.x + Math.cos(a) * f.rx * rr, 0.01, 0.99);
        const v = clamp5(f.y + Math.sin(a) * f.ry * rr, 0.01, 0.99);
        const s = size * (18e-4 + rnd() * 22e-4);
        drawTree(ctx3, u * size, v * size, s, rnd, f.conifer);
      }
    }
  }
  function drawFarmlands(ctx3, size, seed) {
    const rnd = mulberry322(seed + 6547);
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
        ctx3.save();
        ctx3.translate(u * size, v * size);
        ctx3.rotate(rot);
        const g = ctx3.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
        g.addColorStop(0, "rgba(150,150,86,0.30)");
        g.addColorStop(1, "rgba(108,116,64,0.26)");
        ctx3.fillStyle = g;
        ctx3.fillRect(-w / 2, -h / 2, w, h);
        ctx3.strokeStyle = "rgba(84,76,44,0.22)";
        ctx3.lineWidth = 0.7;
        ctx3.strokeRect(-w / 2, -h / 2, w, h);
        ctx3.restore();
      }
    }
  }
  function drawRiversFull(ctx3, size, seed) {
    const rnd = mulberry322(seed + 2222);
    ctx3.save();
    ctx3.lineCap = "round";
    ctx3.lineJoin = "round";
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
      ctx3.strokeStyle = "rgba(30,66,74,0.35)";
      ctx3.lineWidth = w * 2.1;
      ctx3.stroke(p);
      ctx3.strokeStyle = "rgba(38,94,102,0.92)";
      ctx3.lineWidth = w;
      ctx3.stroke(p);
      ctx3.strokeStyle = "rgba(164,214,210,0.45)";
      ctx3.lineWidth = Math.max(0.8, w * 0.22);
      ctx3.stroke(p);
    }
    for (const l of LAKES) {
      ctx3.beginPath();
      ctx3.ellipse(l.x * size, l.y * size, l.rx * size, l.ry * size, 0.4, 0, Math.PI * 2);
      ctx3.fillStyle = "rgba(38,94,102,0.92)";
      ctx3.fill();
      ctx3.strokeStyle = "rgba(164,214,210,0.4)";
      ctx3.lineWidth = 1.2;
      ctx3.stroke();
    }
    ctx3.restore();
  }
  function drawCoastFull(ctx3, size, anchors) {
    const sm = smoothPolyline(COAST, 8);
    const p = new Path2D();
    sm.forEach(([x, y], i) => {
      if (i === 0) p.moveTo(x * size, y * size);
      else p.lineTo(x * size, y * size);
    });
    ctx3.save();
    ctx3.lineCap = "round";
    ctx3.lineJoin = "round";
    ctx3.strokeStyle = "rgba(222,206,158,0.35)";
    ctx3.lineWidth = size * 8e-3;
    ctx3.stroke(p);
    ctx3.strokeStyle = "rgba(232,242,230,0.42)";
    ctx3.lineWidth = size * 28e-4;
    ctx3.stroke(p);
    ctx3.strokeStyle = "rgba(255,255,255,0.28)";
    ctx3.lineWidth = size * 12e-4;
    ctx3.stroke(p);
    ctx3.restore();
  }
  function drawParchment(ctx3, size, seed) {
    ctx3.save();
    const warm = ctx3.createLinearGradient(0, 0, size * 0.8, size);
    warm.addColorStop(0, "rgba(255,214,150,0.22)");
    warm.addColorStop(0.4, "rgba(255,232,186,0.05)");
    warm.addColorStop(0.75, "rgba(120,140,140,0.10)");
    warm.addColorStop(1, "rgba(30,54,62,0.20)");
    ctx3.globalCompositeOperation = "soft-light";
    ctx3.fillStyle = warm;
    ctx3.fillRect(0, 0, size, size);
    ctx3.restore();
    const grain = (() => {
      const c = createCanvas(256, 256);
      const gctx = ctx2d(c);
      const img = gctx.createImageData(256, 256);
      const d = img.data;
      const rnd = mulberry322(seed + 5);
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
    ctx3.save();
    ctx3.globalAlpha = 0.06;
    ctx3.globalCompositeOperation = "overlay";
    const pat = ctx3.createPattern(grain, "repeat");
    if (pat) {
      ctx3.fillStyle = pat;
      ctx3.fillRect(0, 0, size, size);
    }
    ctx3.restore();
    ctx3.save();
    const rad = ctx3.createRadialGradient(size * 0.5, size * 0.48, size * 0.34, size * 0.5, size * 0.5, size * 0.8);
    rad.addColorStop(0, "rgba(0,0,0,0)");
    rad.addColorStop(1, "rgba(30,20,10,0.38)");
    ctx3.fillStyle = rad;
    ctx3.fillRect(0, 0, size, size);
    ctx3.restore();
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
    const ctx3 = ctx2d(base);
    ctx3.imageSmoothingEnabled = true;
    ctx3.imageSmoothingQuality = "high";
    ctx3.drawImage(lowCanvas, 0, 0, size, size);
    drawFarmlands(ctx3, size, seed);
    drawForestsFull(ctx3, size, seed);
    drawRiversFull(ctx3, size, seed);
    drawMountainRanges(ctx3, size, seed);
    drawCoastFull(ctx3, size, landAnchors);
    drawParchment(ctx3, size, seed);
    const water = buildWaterMask(size, landAnchors);
    console.log("[render] procedural world generated in " + (Date.now() - t0) + "ms");
    return { base, water, size };
  }
  function buildWaterMask(size, landAnchors) {
    const c = createCanvas(size, size);
    const ctx3 = ctx2d(c);
    ctx3.fillStyle = "#000";
    ctx3.fillRect(0, 0, size, size);
    drawSeaShape(ctx3, size, 0, landAnchors);
    ctx3.save();
    ctx3.lineCap = "round";
    ctx3.lineJoin = "round";
    ctx3.strokeStyle = "#fff";
    for (const rv of RIVERS) {
      const sm = smoothPolyline(rv.pts, 12);
      const p = new Path2D();
      sm.forEach(([x, y], i) => {
        if (i === 0) p.moveTo(x * size, y * size);
        else p.lineTo(x * size, y * size);
      });
      ctx3.lineWidth = Math.max(3, size * rv.w * 1.3);
      ctx3.stroke(p);
    }
    ctx3.restore();
    return c;
  }
  function buildTerrainNav(low = 128, seed = 1337, landAnchors) {
    const maskCanvas = createCanvas(low, low);
    const mctx = ctx2d(maskCanvas);
    mctx.fillStyle = "#000";
    mctx.fillRect(0, 0, low, low);
    drawSeaShape(mctx, low, 1.2, landAnchors);
    const sea = readMask(maskCanvas, low);
    const fields = buildHeightFields(low, seed);
    const river = new Float32Array(low * low);
    for (let y = 0; y < low; y++) {
      for (let x = 0; x < low; x++) {
        const u = x / low, v = y / low;
        let rp = 0;
        for (const rv of RIVERS) {
          const d = polylineDist(u, v, rv.pts);
          rp = Math.max(rp, 1 - smoothstep(0, 0.05, d));
        }
        river[y * low + x] = rp;
      }
    }
    return { size: low, sea, mtn: fields.mtn, river };
  }

  // app/src/render/sprites.ts
  function grainOverlay(ctx3, w, h, alpha, seed) {
    const g = buildGrainTexture(128, seed);
    ctx3.save();
    ctx3.globalAlpha = alpha;
    ctx3.globalCompositeOperation = "source-atop";
    const pat = ctx3.createPattern(g, "repeat");
    if (pat) {
      ctx3.fillStyle = pat;
      ctx3.fillRect(0, 0, w, h);
    }
    ctx3.restore();
  }
  function stoneWall(ctx3, x, y, w, h, light, warm) {
    const g = ctx3.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, warm ? "rgb(" + 222 * light + "," + 200 * light + "," + 152 * light + ")" : "rgb(" + 180 * light + "," + 178 * light + "," + 166 * light + ")");
    g.addColorStop(0.55, warm ? "rgb(" + 186 * light + "," + 160 * light + "," + 116 * light + ")" : "rgb(" + 142 * light + "," + 140 * light + "," + 130 * light + ")");
    g.addColorStop(1, warm ? "rgb(" + 118 * light + "," + 94 * light + "," + 64 * light + ")" : "rgb(" + 90 * light + "," + 90 * light + "," + 86 * light + ")");
    ctx3.fillStyle = g;
    ctx3.fillRect(x, y, w, h);
    ctx3.save();
    ctx3.strokeStyle = "rgba(43,32,21," + 0.28 * light + ")";
    ctx3.lineWidth = Math.max(0.7, w * 4e-3);
    const rows = Math.max(3, Math.round(h / 13));
    for (let r = 1; r < rows; r++) {
      const yy = y + h / rows * r;
      ctx3.beginPath();
      ctx3.moveTo(x, yy);
      ctx3.lineTo(x + w, yy);
      ctx3.stroke();
      const off = r % 2 * 9;
      for (let xx = x + off; xx < x + w; xx += 20) {
        ctx3.beginPath();
        ctx3.moveTo(xx, yy);
        ctx3.lineTo(xx, yy + h / rows);
        ctx3.stroke();
      }
    }
    ctx3.restore();
    ctx3.fillStyle = "rgba(255,239,200," + 0.42 * light + ")";
    ctx3.fillRect(x, y, w, Math.max(1.2, h * 0.05));
    ctx3.fillStyle = "rgba(20,14,8,0.35)";
    ctx3.fillRect(x, y + h - Math.max(1, h * 0.05), w, Math.max(1, h * 0.05));
  }
  function crenels(ctx3, x, y, w, size, count, light) {
    const step = w / count;
    for (let i = 0; i < count; i++) {
      const bx = x + step * i + step * 0.18;
      const bw = step * 0.64;
      const g = ctx3.createLinearGradient(bx, y - size, bx + bw, y);
      g.addColorStop(0, "rgba(" + Math.round(226 * light) + "," + Math.round(206 * light) + "," + Math.round(164 * light) + ",1)");
      g.addColorStop(1, "rgba(" + Math.round(152 * light) + "," + Math.round(126 * light) + "," + Math.round(86 * light) + ",1)");
      ctx3.fillStyle = g;
      ctx3.fillRect(bx, y - size, bw, size);
      ctx3.fillStyle = "rgba(255,244,214," + 0.3 * light + ")";
      ctx3.fillRect(bx, y - size, bw, Math.max(1, size * 0.16));
    }
  }
  function pagodaRoof(ctx3, cx, baseY, w, h, tone2, light) {
    const half = w / 2;
    const tip = h * 0.62;
    const g = ctx3.createLinearGradient(cx - half, baseY - h, cx + half, baseY);
    if (tone2 === "dark") {
      g.addColorStop(0, "rgb(" + Math.round(96 * light) + "," + Math.round(104 * light) + "," + Math.round(106 * light) + ")");
      g.addColorStop(0.5, "rgb(" + Math.round(64 * light) + "," + Math.round(72 * light) + "," + Math.round(76 * light) + ")");
      g.addColorStop(1, "rgb(" + Math.round(34 * light) + "," + Math.round(40 * light) + "," + Math.round(44 * light) + ")");
    } else {
      g.addColorStop(0, "rgb(" + Math.round(92 * light) + "," + Math.round(110 * light) + "," + Math.round(126 * light) + ")");
      g.addColorStop(0.5, "rgb(" + Math.round(58 * light) + "," + Math.round(74 * light) + "," + Math.round(90 * light) + ")");
      g.addColorStop(1, "rgb(" + Math.round(30 * light) + "," + Math.round(42 * light) + "," + Math.round(54 * light) + ")");
    }
    ctx3.beginPath();
    ctx3.moveTo(cx - half, baseY);
    ctx3.quadraticCurveTo(cx - half * 0.62, baseY - h * 0.1, cx - half * 0.3, baseY - h);
    ctx3.lineTo(cx + half * 0.3, baseY - h);
    ctx3.quadraticCurveTo(cx + half * 0.62, baseY - h * 0.1, cx + half, baseY);
    ctx3.quadraticCurveTo(cx, baseY - tip * 0.18, cx - half, baseY);
    ctx3.closePath();
    ctx3.fillStyle = g;
    ctx3.fill();
    ctx3.strokeStyle = "rgba(226,212,170," + 0.5 * light + ")";
    ctx3.lineWidth = Math.max(1, w * 0.012);
    ctx3.beginPath();
    ctx3.moveTo(cx - half * 0.3, baseY - h);
    ctx3.lineTo(cx + half * 0.3, baseY - h);
    ctx3.stroke();
    ctx3.strokeStyle = "rgba(24,22,20," + 0.75 * light + ")";
    ctx3.lineWidth = Math.max(1.2, w * 0.02);
    for (const dir of [-1, 1]) {
      ctx3.beginPath();
      ctx3.moveTo(cx + dir * half * 0.3, baseY - h);
      ctx3.quadraticCurveTo(cx + dir * half * 0.72, baseY - h * 0.16, cx + dir * half * 1.06, baseY - h * 0.3);
      ctx3.stroke();
    }
    ctx3.save();
    ctx3.strokeStyle = "rgba(0,0,0,0.14)";
    ctx3.lineWidth = Math.max(0.6, w * 5e-3);
    for (let i = -4; i <= 4; i++) {
      const t = i / 4;
      ctx3.beginPath();
      ctx3.moveTo(cx + t * half * 0.32, baseY - h + 1);
      ctx3.quadraticCurveTo(cx + t * half * 0.7, baseY - h * 0.45, cx + t * half * 1, baseY - 1);
      ctx3.stroke();
    }
    ctx3.restore();
  }
  function woodBody(ctx3, x, y, w, h, light, windows) {
    const g = ctx3.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, "rgb(" + Math.round(113 * light) + "," + Math.round(80 * light) + "," + Math.round(50 * light) + ")");
    g.addColorStop(0.45, "rgb(" + Math.round(150 * light) + "," + Math.round(108 * light) + "," + Math.round(68 * light) + ")");
    g.addColorStop(1, "rgb(" + Math.round(88 * light) + "," + Math.round(60 * light) + "," + Math.round(38 * light) + ")");
    ctx3.fillStyle = g;
    ctx3.fillRect(x, y, w, h);
    ctx3.fillStyle = "rgba(58,36,20," + 0.65 * light + ")";
    for (let i = 0; i <= 3; i++) {
      ctx3.fillRect(x + w / 3 * i - Math.max(1, w * 0.015), y, Math.max(2, w * 0.03), h);
    }
    ctx3.fillStyle = "rgba(48,30,16," + 0.5 * light + ")";
    ctx3.fillRect(x, y + h * 0.06, w, Math.max(1.5, h * 0.09));
    if (windows) {
      const cols = 3, rows = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const wx = x + w * (0.12 + c * 0.31), wy = y + h * 0.34, ww = w * 0.2, wh = h * 0.4;
          ctx3.fillStyle = "rgba(28,22,14," + 0.8 * light + ")";
          ctx3.fillRect(wx, wy, ww, wh);
          ctx3.strokeStyle = "rgba(214,180,118," + 0.5 * light + ")";
          ctx3.lineWidth = Math.max(0.8, w * 6e-3);
          ctx3.strokeRect(wx + ww * 0.12, wy + wh * 0.1, ww * 0.76, wh * 0.8);
        }
      }
    }
    ctx3.fillStyle = "rgba(32,20,12,0.85)";
    ctx3.fillRect(x + w * 0.4, y + h * 0.28, w * 0.2, h * 0.72);
    ctx3.fillStyle = "rgba(216,178,104," + 0.35 * light + ")";
    ctx3.fillRect(x + w * 0.4, y + h * 0.28, w * 0.2, Math.max(1, h * 0.035));
  }
  function littleTree(ctx3, x, y, s, light) {
    ctx3.beginPath();
    ctx3.ellipse(x, y - s * 0.7, s * 0.7, s * 0.95, 0, 0, Math.PI * 2);
    ctx3.fillStyle = "rgba(50,72,44," + 0.9 * light + ")";
    ctx3.fill();
    ctx3.beginPath();
    ctx3.ellipse(x - s * 0.18, y - s * 1.05, s * 0.46, s * 0.62, -0.2, 0, Math.PI * 2);
    ctx3.fillStyle = "rgba(88,112,62," + 0.8 * light + ")";
    ctx3.fill();
    ctx3.fillStyle = "rgba(54,36,20,0.9)";
    ctx3.fillRect(x - s * 0.09, y - s * 0.35, s * 0.18, s * 0.35);
  }
  function pagodaTier(ctx3, cx, baseY, bodyW, bodyH, roofH, light, tone2) {
    woodBody(ctx3, cx - bodyW / 2, baseY - bodyH, bodyW, bodyH, light, true);
    pagodaRoof(ctx3, cx, baseY - bodyH + 2, bodyW * 1.55, roofH, tone2, light);
    return baseY - bodyH - roofH * 0.94;
  }
  function buildCitySprite(variant, seed = 11) {
    const S = 512;
    const c = createCanvas(S, S);
    const ctx3 = ctx2d(c);
    const rnd = mulberry322(seed * 131 + (variant === "a" ? 1 : variant === "b" ? 2 : 3) * 17);
    const light = variant === "a" ? 1 : variant === "b" ? 0.93 : 0.86;
    const groundY = 486;
    const grandeur = variant === "a" ? 1 : variant === "b" ? 0.86 : 0.66;
    const warm = true;
    ctx3.save();
    ctx3.globalAlpha = 0.55;
    for (let i = 0; i < 5; i++) {
      const hx = 150 + i * 62 + rnd() * 18;
      const hh = 34 + rnd() * 26;
      const hw = 54 + rnd() * 26;
      ctx3.fillStyle = "rgba(120,104,80,0.9)";
      ctx3.fillRect(hx, groundY - 104 - hh, hw, hh);
      pagodaRoof(ctx3, hx + hw / 2, groundY - 104 - hh + 4, hw * 1.3, 22, "dark", 0.8);
    }
    ctx3.restore();
    const keepW = 150 * grandeur + 70;
    const cx = S / 2;
    let y = groundY - 34;
    stoneWall(ctx3, cx - keepW * 0.82, y, keepW * 1.64, 40, light, warm);
    crenels(ctx3, cx - keepW * 0.82, y, keepW * 0.32, 10, 4, light);
    crenels(ctx3, cx + keepW * 0.5, y, keepW * 0.32, 10, 4, light);
    const tiers = variant === "a" ? 3 : variant === "b" ? 2 : 1;
    let baseY = y + 2;
    let bw = keepW * 0.98;
    for (let t = 0; t < tiers; t++) {
      const bh = (variant === "a" ? 54 : 46) * (1 - t * 0.08);
      const rh = (variant === "a" ? 40 : 34) * (1 - t * 0.06);
      baseY = pagodaTier(ctx3, cx, baseY, bw, bh, rh, light, t % 2 === 0 ? "blue" : "dark");
      bw *= 0.76;
    }
    const apex = baseY;
    ctx3.strokeStyle = "rgba(240,214,150," + 0.95 * light + ")";
    ctx3.lineWidth = 4;
    ctx3.beginPath();
    ctx3.moveTo(cx, apex + 6);
    ctx3.lineTo(cx, apex - 26);
    ctx3.stroke();
    for (let i = 0; i < 3; i++) {
      ctx3.beginPath();
      ctx3.arc(cx, apex - 2 - i * 8, 5 - i, 0, Math.PI * 2);
      ctx3.fillStyle = "rgba(246,214,142,0.95)";
      ctx3.fill();
    }
    ctx3.beginPath();
    ctx3.arc(cx, apex - 30, 6, 0, Math.PI * 2);
    ctx3.fillStyle = "rgba(255,226,150,1)";
    ctx3.fill();
    const towerY = groundY - 92;
    for (const dir of [-1, 1]) {
      const tx = cx + dir * keepW * 1.02;
      const tw = 72 * grandeur + 34;
      woodBody(ctx3, tx - tw / 2, towerY, tw, 92, light * 0.95, false);
      pagodaRoof(ctx3, tx, towerY + 2, tw * 1.65, 30, "dark", light);
      pagodaRoof(ctx3, tx, towerY - 30, tw * 1.15, 24, "blue", light * 1.02);
      crenels(ctx3, tx - tw / 2, towerY + 6, tw, 9, 3, light);
    }
    const wallW = 420;
    const wallH = 78;
    const wallY = groundY - wallH;
    stoneWall(ctx3, cx - wallW / 2, wallY, wallW, wallH, light, warm);
    crenels(ctx3, cx - wallW / 2, wallY, wallW, 12, 13, light);
    const gateW = 74, gateH = 58;
    ctx3.beginPath();
    ctx3.moveTo(cx - gateW / 2, groundY);
    ctx3.lineTo(cx - gateW / 2, groundY - gateH * 0.55);
    ctx3.quadraticCurveTo(cx, groundY - gateH * 1.25, cx + gateW / 2, groundY - gateH * 0.55);
    ctx3.lineTo(cx + gateW / 2, groundY);
    ctx3.closePath();
    const gateG = ctx3.createLinearGradient(cx, groundY - gateH, cx, groundY);
    gateG.addColorStop(0, "rgb(58,38,22)");
    gateG.addColorStop(1, "rgb(24,16,10)");
    ctx3.fillStyle = gateG;
    ctx3.fill();
    ctx3.strokeStyle = "rgba(226,188,120,0.55)";
    ctx3.lineWidth = 2.5;
    ctx3.stroke();
    woodBody(ctx3, cx - 58, wallY - 44, 116, 44, light, false);
    pagodaRoof(ctx3, cx, wallY - 42, 172, 34, "blue", light);
    ctx3.fillStyle = "rgba(226,188,120,0.5)";
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      ctx3.beginPath();
      ctx3.arc(cx - 18 + j * 36, groundY - 30 + i * 15, 1.8, 0, Math.PI * 2);
      ctx3.fill();
    }
    const treeN = variant === "a" ? 5 : 3;
    for (let i = 0; i < treeN; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const tx = cx + side * (wallW / 2 + 18 + rnd() * 26);
      const ty = groundY - 6 + rnd() * 6;
      littleTree(ctx3, tx, ty, 16 + rnd() * 12, light);
    }
    ctx3.save();
    ctx3.globalCompositeOperation = "source-atop";
    const lg = ctx3.createLinearGradient(0, 0, S, 0);
    lg.addColorStop(0, "rgba(255,214,150,0.30)");
    lg.addColorStop(0.45, "rgba(255,236,200,0.04)");
    lg.addColorStop(1, "rgba(20,30,44,0.26)");
    ctx3.fillStyle = lg;
    ctx3.fillRect(0, 0, S, S);
    ctx3.restore();
    ctx3.save();
    ctx3.globalCompositeOperation = "source-atop";
    const sh = ctx3.createLinearGradient(0, groundY - 14, 0, groundY + 8);
    sh.addColorStop(0, "rgba(20,14,8,0)");
    sh.addColorStop(1, "rgba(20,14,8,0.5)");
    ctx3.fillStyle = sh;
    ctx3.fillRect(0, groundY - 14, S, 24);
    ctx3.restore();
    grainOverlay(ctx3, S, S, 0.16, seed + 7);
    return c;
  }
  function buildArmyToken(seed = 21) {
    const S = 160;
    const c = createCanvas(S, S);
    const ctx3 = ctx2d(c);
    const rnd = mulberry322(seed);
    const groundY = 138;
    const soldiers = 5;
    for (let i = 0; i < soldiers; i++) {
      const x = 32 + i * 24 + (rnd() - 0.5) * 4;
      const bob = rnd() * 4;
      const y = groundY - 12 - bob;
      ctx3.strokeStyle = "rgba(44,34,24,0.9)";
      ctx3.lineWidth = 2.2;
      ctx3.beginPath();
      ctx3.moveTo(x + 6, y - 52);
      ctx3.lineTo(x + 2, y + 4);
      ctx3.stroke();
      ctx3.fillStyle = "rgba(206,186,146,0.95)";
      ctx3.beginPath();
      ctx3.moveTo(x + 6, y - 52);
      ctx3.lineTo(x + 3.4, y - 44);
      ctx3.lineTo(x + 8.6, y - 44);
      ctx3.closePath();
      ctx3.fill();
      ctx3.beginPath();
      ctx3.arc(x, y - 22, 5.2, 0, Math.PI * 2);
      ctx3.fillStyle = "rgba(54,48,40,0.95)";
      ctx3.fill();
      ctx3.beginPath();
      ctx3.moveTo(x - 5, y - 17);
      ctx3.lineTo(x + 5, y - 17);
      ctx3.lineTo(x + 6, y + 2);
      ctx3.lineTo(x - 6, y + 2);
      ctx3.closePath();
      ctx3.fillStyle = "rgba(74,62,48,0.92)";
      ctx3.fill();
      ctx3.beginPath();
      ctx3.ellipse(x + (i % 2 === 0 ? -7 : 7), y - 8, 5, 7, 0, 0, Math.PI * 2);
      ctx3.fillStyle = "rgba(120,98,66,0.95)";
      ctx3.fill();
      ctx3.strokeStyle = "rgba(214,178,110,0.5)";
      ctx3.lineWidth = 1;
      ctx3.stroke();
    }
    const gx = 122, gy = groundY - 2;
    ctx3.save();
    ctx3.translate(gx, gy);
    ctx3.fillStyle = "rgba(46,38,30,0.95)";
    ctx3.beginPath();
    ctx3.ellipse(0, -22, 17, 9, 0, 0, Math.PI * 2);
    ctx3.fill();
    ctx3.strokeStyle = "rgba(40,32,24,0.95)";
    ctx3.lineWidth = 3;
    for (const dx of [-11, -4, 7, 13]) {
      ctx3.beginPath();
      ctx3.moveTo(dx, -16);
      ctx3.lineTo(dx - 2, 0);
      ctx3.stroke();
    }
    ctx3.beginPath();
    ctx3.moveTo(-14, -26);
    ctx3.quadraticCurveTo(-24, -34, -22, -44);
    ctx3.lineTo(-15, -42);
    ctx3.quadraticCurveTo(-12, -34, -6, -28);
    ctx3.closePath();
    ctx3.fillStyle = "rgba(46,38,30,0.95)";
    ctx3.fill();
    ctx3.beginPath();
    ctx3.arc(1, -40, 6, 0, Math.PI * 2);
    ctx3.fillStyle = "rgba(58,48,38,1)";
    ctx3.fill();
    ctx3.beginPath();
    ctx3.moveTo(-5, -36);
    ctx3.lineTo(8, -36);
    ctx3.lineTo(10, -22);
    ctx3.lineTo(-6, -22);
    ctx3.closePath();
    ctx3.fillStyle = "rgba(86,66,44,1)";
    ctx3.fill();
    ctx3.beginPath();
    ctx3.moveTo(2, -36);
    ctx3.quadraticCurveTo(16, -26, 12, -12);
    ctx3.lineTo(4, -20);
    ctx3.closePath();
    ctx3.fillStyle = "rgba(120,30,26,0.9)";
    ctx3.fill();
    ctx3.restore();
    ctx3.save();
    ctx3.globalCompositeOperation = "source-atop";
    const lg = ctx3.createLinearGradient(0, 0, S, 0);
    lg.addColorStop(0, "rgba(255,214,150,0.28)");
    lg.addColorStop(1, "rgba(20,30,44,0.18)");
    ctx3.fillStyle = lg;
    ctx3.fillRect(0, 0, S, S);
    ctx3.restore();
    grainOverlay(ctx3, S, S, 0.12, seed + 3);
    return c;
  }
  function skyGradient(ctx3, w, h, top, mid, low, horizon) {
    const g = ctx3.createLinearGradient(0, 0, 0, horizon);
    g.addColorStop(0, top);
    g.addColorStop(0.55, mid);
    g.addColorStop(1, low);
    ctx3.fillStyle = g;
    ctx3.fillRect(0, 0, w, horizon + 2);
  }
  function softCloud(ctx3, x, y, rx, ry, color) {
    ctx3.save();
    ctx3.filter = "blur(" + Math.round(ry * 0.55) + "px)";
    ctx3.fillStyle = color;
    ctx3.beginPath();
    ctx3.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx3.fill();
    ctx3.beginPath();
    ctx3.ellipse(x + rx * 0.55, y + ry * 0.25, rx * 0.6, ry * 0.7, 0, 0, Math.PI * 2);
    ctx3.fill();
    ctx3.beginPath();
    ctx3.ellipse(x - rx * 0.6, y + ry * 0.2, rx * 0.5, ry * 0.6, 0, 0, Math.PI * 2);
    ctx3.fill();
    ctx3.restore();
  }
  function ridgeLine(ctx3, w, horizon, amp, base, seed, color, blur) {
    const n = new Noise2D(seed);
    ctx3.save();
    if (blur > 0) ctx3.filter = "blur(" + blur + "px)";
    ctx3.beginPath();
    ctx3.moveTo(-10, horizon + 10);
    for (let x = -10; x <= w + 10; x += 8) {
      const t = x / w;
      const y = horizon - base - (n.fbm(t * 3.4, 0.4, 4) - 0.35) * amp;
      ctx3.lineTo(x, y);
    }
    ctx3.lineTo(w + 10, horizon + 10);
    ctx3.closePath();
    ctx3.fillStyle = color;
    ctx3.fill();
    ctx3.restore();
  }
  function groundGradient(ctx3, w, h, horizon, top, bottom) {
    const g = ctx3.createLinearGradient(0, horizon, 0, h);
    g.addColorStop(0, top);
    g.addColorStop(1, bottom);
    ctx3.fillStyle = g;
    ctx3.fillRect(0, horizon, w, h - horizon);
  }
  function grassTufts(ctx3, w, h, horizon, n, seed, color) {
    const rnd = mulberry322(seed);
    ctx3.save();
    ctx3.strokeStyle = color;
    ctx3.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const t = rnd();
      const y = horizon + (h - horizon) * Math.pow(t, 0.55) * 1.05;
      const x = rnd() * w;
      const depth = (y - horizon) / (h - horizon);
      const s = 3 + depth * 26;
      const lean = (rnd() - 0.5) * s * 0.7;
      ctx3.lineWidth = 0.7 + depth * 2.2;
      ctx3.globalAlpha = 0.22 + depth * 0.5;
      ctx3.beginPath();
      ctx3.moveTo(x, y);
      ctx3.quadraticCurveTo(x + lean * 0.3, y - s * 0.6, x + lean, y - s);
      ctx3.stroke();
      if (rnd() > 0.55) {
        ctx3.beginPath();
        ctx3.moveTo(x, y);
        ctx3.quadraticCurveTo(x - lean * 0.4, y - s * 0.5, x - lean * 1.4, y - s * 0.8);
        ctx3.stroke();
      }
    }
    ctx3.restore();
  }
  function buildBattleBackground(terrain) {
    const W3 = 1600, H2 = 900;
    const c = createCanvas(W3, H2);
    const ctx3 = ctx2d(c);
    const horizon = 470;
    const dusk = terrain === "river";
    const dawn = terrain === "city" || terrain === "mountain";
    if (dusk) {
      skyGradient(ctx3, W3, H2, "#2a3d4c", "#7c6a5e", "#e0a86a", horizon);
    } else if (dawn) {
      skyGradient(ctx3, W3, H2, "#3f4b56", "#9a8570", "#e8b478", horizon);
    } else {
      skyGradient(ctx3, W3, H2, "#4a5a60", "#9fa387", "#ead090", horizon);
    }
    const sunX = dusk ? W3 * 0.72 : W3 * 0.3;
    const sunY = horizon - 120;
    const sunG = ctx3.createRadialGradient(sunX, sunY, 0, sunX, sunY, 330);
    sunG.addColorStop(0, dusk ? "rgba(255,224,170,0.95)" : "rgba(255,242,206,1)");
    sunG.addColorStop(0.16, dusk ? "rgba(255,190,120,0.65)" : "rgba(255,228,168,0.7)");
    sunG.addColorStop(1, "rgba(255,200,130,0)");
    ctx3.fillStyle = sunG;
    ctx3.fillRect(0, 0, W3, H2);
    const rnd = mulberry322(4747);
    for (let i = 0; i < 9; i++) {
      const y = 40 + rnd() * 260;
      const x = -100 + rnd() * (W3 + 200);
      softCloud(ctx3, x, y, 160 + rnd() * 220, 22 + rnd() * 30, "rgba(255,236,206," + (0.1 + rnd() * 0.13) + ")");
    }
    for (let i = 0; i < 5; i++) {
      softCloud(ctx3, rnd() * W3, 120 + rnd() * 200, 220 + rnd() * 260, 28 + rnd() * 34, "rgba(96,86,84,0.14)");
    }
    ridgeLine(ctx3, W3, horizon, 200, 150, 91, "rgba(120,122,116,0.55)", 3);
    ridgeLine(ctx3, W3, horizon, 160, 100, 92, "rgba(92,94,88,0.7)", 1.6);
    ridgeLine(ctx3, W3, horizon, 120, 55, 93, "rgba(70,72,64,0.85)", 0.6);
    if (terrain === "city") {
      ctx3.save();
      const wx = W3 * 0.62, wy = horizon - 110, ww = W3 * 0.46, wh = 120;
      ctx3.fillStyle = "rgba(74,64,54,0.92)";
      ctx3.fillRect(wx, wy, ww, wh);
      ctx3.fillStyle = "rgba(96,84,70,0.95)";
      for (let x = wx; x < wx + ww; x += 46) ctx3.fillRect(x, wy - 20, 28, 22);
      for (let i = 0; i < 5; i++) {
        const tx = wx + 60 + i * (ww / 5);
        ctx3.fillStyle = "rgba(60,52,44,1)";
        ctx3.fillRect(tx - 26, wy - 74, 52, 74);
        ctx3.beginPath();
        ctx3.moveTo(tx - 44, wy - 74);
        ctx3.quadraticCurveTo(tx, wy - 126, tx + 44, wy - 74);
        ctx3.closePath();
        ctx3.fillStyle = "rgba(38,42,48,1)";
        ctx3.fill();
      }
      ctx3.restore();
    }
    if (terrain === "forest") {
      const r2 = mulberry322(818);
      ctx3.save();
      for (let i = 0; i < 130; i++) {
        const x = r2() * W3;
        const y = horizon - 30 - r2() * 130;
        const s = 22 + r2() * 46;
        ctx3.beginPath();
        ctx3.moveTo(x, y - s * 2);
        ctx3.lineTo(x + s * 0.6, y);
        ctx3.lineTo(x - s * 0.6, y);
        ctx3.closePath();
        ctx3.fillStyle = "rgba(46,58,44," + (0.4 + r2() * 0.35) + ")";
        ctx3.fill();
      }
      ctx3.restore();
    }
    const groundTop = terrain === "river" ? "#5b6a5a" : terrain === "mountain" ? "#6d6550" : "#7d8253";
    const groundBot = terrain === "river" ? "#2c3a34" : terrain === "mountain" ? "#3d3628" : "#3a3f26";
    groundGradient(ctx3, W3, H2, horizon, groundTop, groundBot);
    ctx3.save();
    for (let i = 0; i < 26; i++) {
      const t = i / 26;
      const y = horizon + Math.pow(t, 1.6) * (H2 - horizon);
      ctx3.fillStyle = i % 2 === 0 ? "rgba(255,232,180,0.035)" : "rgba(20,24,14,0.05)";
      ctx3.fillRect(0, y, W3, 16 + t * 40);
    }
    ctx3.restore();
    if (terrain === "river") {
      ctx3.save();
      const rg = ctx3.createLinearGradient(0, horizon + 60, 0, H2);
      rg.addColorStop(0, "rgba(226,190,140,0.55)");
      rg.addColorStop(0.4, "rgba(86,122,130,0.8)");
      rg.addColorStop(1, "rgba(30,52,60,0.95)");
      ctx3.fillStyle = rg;
      ctx3.beginPath();
      ctx3.moveTo(W3 * 0.08, horizon + 40);
      ctx3.bezierCurveTo(W3 * 0.32, horizon + 160, W3 * 0.44, H2 * 0.82, W3 * 1.1, H2);
      ctx3.lineTo(W3 * 1.1, H2);
      ctx3.lineTo(W3 * 0.02, H2);
      ctx3.closePath();
      ctx3.fill();
      ctx3.restore();
    }
    grassTufts(ctx3, W3, H2, horizon, terrain === "mountain" ? 420 : 700, 5150, "rgba(212,206,150,0.85)");
    grassTufts(ctx3, W3, H2, horizon, 420, 6161, "rgba(54,62,36,0.9)");
    const r3 = mulberry322(333);
    for (let i = 0; i < 26; i++) {
      const x = r3() * W3;
      const t = 0.15 + r3() * 0.85;
      const y = horizon + t * (H2 - horizon);
      const s = 2 + t * 16;
      ctx3.beginPath();
      ctx3.ellipse(x, y, s * 1.5, s, 0, 0, Math.PI * 2);
      ctx3.fillStyle = "rgba(58,52,40," + (0.4 + t * 0.4) + ")";
      ctx3.fill();
      ctx3.beginPath();
      ctx3.ellipse(x - s * 0.3, y - s * 0.35, s * 1.1, s * 0.6, 0, 0, Math.PI * 2);
      ctx3.fillStyle = "rgba(150,142,114," + (0.18 + t * 0.2) + ")";
      ctx3.fill();
    }
    const haze = ctx3.createLinearGradient(0, horizon - 260, 0, horizon + 80);
    haze.addColorStop(0, "rgba(240,220,180,0)");
    haze.addColorStop(0.7, "rgba(240,214,168,0.22)");
    haze.addColorStop(1, "rgba(240,214,168,0)");
    ctx3.fillStyle = haze;
    ctx3.fillRect(0, horizon - 260, W3, 340);
    const vg = ctx3.createRadialGradient(W3 * 0.5, H2 * 0.45, H2 * 0.3, W3 * 0.5, H2 * 0.52, H2 * 0.9);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(10,8,6,0.62)");
    ctx3.fillStyle = vg;
    ctx3.fillRect(0, 0, W3, H2);
    grainOverlay(ctx3, W3, H2, 0.12, 1234);
    return c;
  }
  function buildDuelBackground() {
    const W3 = 1600, H2 = 900;
    const c = createCanvas(W3, H2);
    const ctx3 = ctx2d(c);
    const horizon = 520;
    skyGradient(ctx3, W3, H2, "#38424e", "#8f7466", "#f0b06c", horizon);
    const sx = W3 * 0.5, sy = horizon - 70;
    const sunG = ctx3.createRadialGradient(sx, sy, 0, sx, sy, 420);
    sunG.addColorStop(0, "rgba(255,240,205,1)");
    sunG.addColorStop(0.18, "rgba(255,205,140,0.8)");
    sunG.addColorStop(1, "rgba(255,170,110,0)");
    ctx3.fillStyle = sunG;
    ctx3.fillRect(0, 0, W3, H2);
    const rnd = mulberry322(999);
    for (let i = 0; i < 8; i++) {
      softCloud(ctx3, rnd() * W3, 60 + rnd() * 300, 180 + rnd() * 240, 20 + rnd() * 26, "rgba(255,224,190," + (0.1 + rnd() * 0.12) + ")");
    }
    ridgeLine(ctx3, W3, horizon, 190, 120, 31, "rgba(112,100,96,0.55)", 3);
    ridgeLine(ctx3, W3, horizon, 150, 66, 32, "rgba(80,70,64,0.72)", 1.4);
    ridgeLine(ctx3, W3, horizon, 100, 30, 33, "rgba(58,50,44,0.85)", 0.4);
    groundGradient(ctx3, W3, H2, horizon, "#7a6a4a", "#2e2618");
    const hg = ctx3.createLinearGradient(0, horizon - 18, 0, horizon + 130);
    hg.addColorStop(0, "rgba(255,214,150,0.55)");
    hg.addColorStop(1, "rgba(255,214,150,0)");
    ctx3.fillStyle = hg;
    ctx3.fillRect(0, horizon - 18, W3, 150);
    grassTufts(ctx3, W3, H2, horizon, 900, 771, "rgba(222,196,138,0.9)");
    grassTufts(ctx3, W3, H2, horizon, 500, 772, "rgba(58,52,30,0.9)");
    for (let i = 0; i < 14; i++) {
      const x = 60 + rnd() * (W3 - 120);
      const y = horizon - 10 + rnd() * 40;
      const s = 16 + rnd() * 16;
      ctx3.strokeStyle = "rgba(38,30,22,0.85)";
      ctx3.lineWidth = 2;
      ctx3.beginPath();
      ctx3.moveTo(x, y);
      ctx3.lineTo(x, y - s * 2.4);
      ctx3.stroke();
      ctx3.fillStyle = rnd() > 0.5 ? "rgba(126,34,30,0.75)" : "rgba(44,52,72,0.75)";
      ctx3.beginPath();
      ctx3.moveTo(x, y - s * 2.4);
      ctx3.lineTo(x + s * 1.3, y - s * 2.1);
      ctx3.lineTo(x, y - s * 1.6);
      ctx3.closePath();
      ctx3.fill();
    }
    const vg = ctx3.createRadialGradient(W3 * 0.5, H2 * 0.46, H2 * 0.28, W3 * 0.5, H2 * 0.5, H2 * 0.92);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(12,8,6,0.68)");
    ctx3.fillStyle = vg;
    ctx3.fillRect(0, 0, W3, H2);
    grainOverlay(ctx3, W3, H2, 0.14, 4242);
    return c;
  }
  function buildBoatToken(seed = 61) {
    const S = 160;
    const c = createCanvas(S, S);
    const ctx3 = ctx2d(c);
    const rnd = mulberry322(seed);
    const waterY = 120;
    ctx3.save();
    for (let i = 0; i < 3; i++) {
      ctx3.globalAlpha = 0.35 - i * 0.08;
      ctx3.strokeStyle = "rgba(180,214,240,0.9)";
      ctx3.lineWidth = 2;
      ctx3.beginPath();
      ctx3.ellipse(80, waterY + 16 + i * 7, 52 - i * 6, 8 - i * 1.5, 0, 0, Math.PI * 2);
      ctx3.stroke();
    }
    ctx3.restore();
    ctx3.fillStyle = "rgba(92,66,40,0.98)";
    ctx3.beginPath();
    ctx3.moveTo(26, waterY);
    ctx3.quadraticCurveTo(80, waterY + 22, 134, waterY);
    ctx3.quadraticCurveTo(80, waterY + 10, 26, waterY);
    ctx3.closePath();
    ctx3.fill();
    ctx3.strokeStyle = "rgba(196,158,96,0.75)";
    ctx3.lineWidth = 2;
    ctx3.stroke();
    ctx3.strokeStyle = "rgba(60,44,28,0.95)";
    ctx3.lineWidth = 3;
    ctx3.beginPath();
    ctx3.moveTo(80, waterY - 4);
    ctx3.lineTo(80, waterY - 68);
    ctx3.stroke();
    ctx3.fillStyle = "rgba(226,208,168,0.92)";
    ctx3.beginPath();
    ctx3.moveTo(82, waterY - 64);
    ctx3.quadraticCurveTo(118, waterY - 44, 96, waterY - 18);
    ctx3.lineTo(82, waterY - 20);
    ctx3.closePath();
    ctx3.fill();
    for (let i = 0; i < 4; i++) {
      const x = 44 + i * 20 + (rnd() - 0.5) * 3;
      const y = waterY - 6 - rnd() * 3;
      ctx3.beginPath();
      ctx3.arc(x, y - 14, 4.6, 0, Math.PI * 2);
      ctx3.fillStyle = "rgba(56,48,38,0.95)";
      ctx3.fill();
      ctx3.beginPath();
      ctx3.moveTo(x - 4.6, y - 10);
      ctx3.lineTo(x + 4.6, y - 10);
      ctx3.lineTo(x + 5.4, y + 2);
      ctx3.lineTo(x - 5.4, y + 2);
      ctx3.closePath();
      ctx3.fillStyle = "rgba(78,64,48,0.92)";
      ctx3.fill();
    }
    grainOverlay(ctx3, S, S, 0.1, seed + 3);
    return c;
  }

  // app/src/render/gfx.ts
  var warned = /* @__PURE__ */ new Set();
  function warnMissing(key) {
    if (warned.has(key)) return;
    warned.add(key);
    console.warn("[render] \u7F3A\u5C11 HD-2D \u8CC7\u7522\uFF1A" + key + "\uFF0C\u5DF2\u4F7F\u7528\u7A0B\u5E8F\u5316\u515C\u5E95\u756B\u9762");
  }
  function roundRectPath(ctx3, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx3.beginPath();
    ctx3.moveTo(x + rr, y);
    ctx3.lineTo(x + w - rr, y);
    ctx3.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx3.lineTo(x + w, y + h - rr);
    ctx3.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx3.lineTo(x + rr, y + h);
    ctx3.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx3.lineTo(x, y + rr);
    ctx3.quadraticCurveTo(x, y, x + rr, y);
    ctx3.closePath();
  }
  function makeGlowSprite(size = 128, inner = "rgba(255,236,186,0.95)", outer = "rgba(255,170,80,0)") {
    const c = createCanvas(size, size);
    const ctx3 = ctx2d(c);
    const g = ctx3.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, inner);
    g.addColorStop(0.35, inner.replace(/[\d.]+\)$/, "0.45)"));
    g.addColorStop(1, outer);
    ctx3.fillStyle = g;
    ctx3.fillRect(0, 0, size, size);
    return c;
  }
  function makeShadowSprite(size = 128) {
    const c = createCanvas(size, size);
    const ctx3 = ctx2d(c);
    const g = ctx3.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(8,6,4,0.62)");
    g.addColorStop(0.55, "rgba(8,6,4,0.34)");
    g.addColorStop(1, "rgba(8,6,4,0)");
    ctx3.fillStyle = g;
    ctx3.fillRect(0, 0, size, size);
    return c;
  }
  function drawNamePlaque(ctx3, cx, cy, text, opts) {
    const scale = opts.scale ?? 1;
    const fontPx = Math.round(13 * scale);
    const padX = Math.round(9 * scale);
    const padY = Math.round(4 * scale);
    const subPx = Math.round(9 * scale);
    ctx3.save();
    ctx3.font = "600 " + fontPx + 'px "Songti TC","Songti SC","Noto Serif TC","STSong",serif';
    const tw = ctx3.measureText(text).width;
    let subW = 0;
    if (opts.sub) {
      ctx3.font = "500 " + subPx + 'px "PingFang TC","PingFang SC",sans-serif';
      subW = ctx3.measureText(opts.sub).width;
    }
    const w = Math.max(Math.round(40 * scale), tw + subW + padX * 2 + (opts.sub ? 6 * scale : 0));
    const h = Math.round(21 * scale);
    const x = Math.round(cx - w / 2), y = Math.round(cy - h / 2);
    const rr = 3 * scale;
    const bg = ctx3.createLinearGradient(x, y, x, y + h);
    bg.addColorStop(0, opts.dim ? "rgba(44,42,38,0.92)" : "rgba(58,40,22,0.94)");
    bg.addColorStop(0.5, opts.dim ? "rgba(32,31,28,0.93)" : "rgba(42,28,15,0.95)");
    bg.addColorStop(1, opts.dim ? "rgba(22,22,20,0.94)" : "rgba(28,18,10,0.96)");
    roundRectPath(ctx3, x, y, w, h, rr);
    ctx3.fillStyle = bg;
    ctx3.fill();
    ctx3.strokeStyle = opts.dim ? "rgba(150,146,132,0.55)" : opts.color ?? "rgba(216,179,106,0.85)";
    ctx3.lineWidth = Math.max(1, 1.1 * scale);
    roundRectPath(ctx3, x + 0.5, y + 0.5, w - 1, h - 1, rr);
    ctx3.stroke();
    ctx3.strokeStyle = opts.dim ? "rgba(120,116,104,0.22)" : "rgba(240,215,154,0.25)";
    ctx3.lineWidth = 1;
    roundRectPath(ctx3, x + 2.5 * scale, y + 2.5 * scale, w - 5 * scale, h - 5 * scale, rr * 0.6);
    ctx3.stroke();
    ctx3.textAlign = "center";
    ctx3.textBaseline = "middle";
    ctx3.font = "600 " + fontPx + 'px "Songti TC","Songti SC","Noto Serif TC","STSong",serif';
    ctx3.shadowColor = "rgba(0,0,0,0.85)";
    ctx3.shadowBlur = 3 * scale;
    ctx3.shadowOffsetY = 1;
    ctx3.fillStyle = opts.dim ? "rgba(178,172,158,0.95)" : "#f4e3bc";
    const textX = opts.sub ? cx - subW / 2 - 3 * scale : cx;
    ctx3.fillText(text, textX, cy + 1);
    if (opts.sub) {
      ctx3.shadowBlur = 0;
      ctx3.font = "500 " + subPx + 'px "PingFang TC","PingFang SC",sans-serif';
      ctx3.fillStyle = opts.dim ? "rgba(150,146,132,0.8)" : opts.color ?? "rgba(226,196,138,0.85)";
      ctx3.fillText(opts.sub, textX + tw / 2 + subW / 2 + 6 * scale, cy + 1);
    }
    ctx3.restore();
    return { w, h };
  }
  function drawFlag(ctx3, x, y, size, color, accent, t, phase) {
    const sway = Math.sin(t * 3.4 + phase) * 0.22;
    const poleH = size * 1.9;
    ctx3.save();
    ctx3.translate(x, y);
    ctx3.strokeStyle = "rgba(40,28,16,0.9)";
    ctx3.lineWidth = Math.max(1.1, size * 0.055);
    ctx3.beginPath();
    ctx3.moveTo(0, 0);
    ctx3.lineTo(0, -poleH);
    ctx3.stroke();
    ctx3.fillStyle = "rgba(226,196,138,0.9)";
    ctx3.beginPath();
    ctx3.arc(0, -poleH - size * 0.06, size * 0.09, 0, Math.PI * 2);
    ctx3.fill();
    const w = size * 1.15, h = size * 0.72;
    const top = -poleH + size * 0.18;
    ctx3.beginPath();
    ctx3.moveTo(0, top);
    ctx3.quadraticCurveTo(w * 0.55, top - h * 0.1 + sway * size, w, top + h * 0.12 + sway * size * 0.6);
    ctx3.quadraticCurveTo(w * 0.62, top + h * 0.5 + sway * size * 0.9, w * 0.12, top + h * 0.96);
    ctx3.lineTo(0, top + h);
    ctx3.closePath();
    const g = ctx3.createLinearGradient(0, top, w, top + h);
    g.addColorStop(0, color);
    g.addColorStop(1, shade(color, -0.28));
    ctx3.fillStyle = g;
    ctx3.globalAlpha = 0.95;
    ctx3.fill();
    ctx3.globalAlpha = 1;
    ctx3.strokeStyle = accent;
    ctx3.lineWidth = Math.max(1, size * 0.05);
    ctx3.stroke();
    ctx3.fillStyle = accent;
    ctx3.globalAlpha = 0.75;
    ctx3.beginPath();
    ctx3.arc(w * 0.42, top + h * 0.46, size * 0.1, 0, Math.PI * 2);
    ctx3.fill();
    ctx3.restore();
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
    return "#" + (1 << 24 | clamp5(r, 0, 255) << 16 | clamp5(g, 0, 255) << 8 | clamp5(b, 0, 255)).toString(16).slice(1);
  }
  function rgba(hex, a) {
    if (typeof hex !== "string" || !hex) return "rgba(200,170,110," + a + ")";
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
  function drawFlowingPath(ctx3, screenPts, time, opts) {
    if (screenPts.length < 2) return;
    const color = opts.color ?? "#f0cf86";
    const width = opts.width ?? 2.4;
    const alpha = opts.alpha ?? 0.95;
    ctx3.save();
    ctx3.lineJoin = "round";
    ctx3.lineCap = "round";
    const path = new Path2D();
    path.moveTo(screenPts[0].x, screenPts[0].y);
    for (let i = 1; i < screenPts.length; i++) path.lineTo(screenPts[i].x, screenPts[i].y);
    ctx3.globalAlpha = alpha * 0.32;
    ctx3.strokeStyle = color;
    ctx3.lineWidth = width * 3.4;
    ctx3.filter = "blur(2px)";
    ctx3.stroke(path);
    ctx3.filter = "none";
    ctx3.globalAlpha = alpha * 0.5;
    ctx3.lineWidth = width * 1.5;
    ctx3.strokeStyle = "rgba(90,60,24,0.75)";
    ctx3.stroke(path);
    ctx3.globalAlpha = alpha;
    ctx3.setLineDash([opts.dash ?? 9, (opts.dash ?? 9) * 1.15]);
    ctx3.lineDashOffset = -time * 34;
    ctx3.lineWidth = width;
    ctx3.strokeStyle = color;
    ctx3.shadowColor = color;
    ctx3.shadowBlur = 6;
    ctx3.stroke(path);
    ctx3.setLineDash([]);
    ctx3.shadowBlur = 0;
    if (opts.flow !== false) {
      const total = pathLen(screenPts);
      const n = opts.dots ?? 5;
      for (let i = 0; i < n; i++) {
        const u = (time * 0.16 + i / n) % 1;
        const p = pointAtLen(screenPts, total * u);
        if (!p) continue;
        ctx3.beginPath();
        ctx3.globalAlpha = alpha * (0.55 + 0.45 * Math.sin(u * Math.PI));
        ctx3.fillStyle = "#fff6dc";
        ctx3.shadowColor = color;
        ctx3.shadowBlur = 8;
        ctx3.arc(p.x, p.y, width * 1.35, 0, Math.PI * 2);
        ctx3.fill();
      }
    }
    ctx3.restore();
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
  function drawOutlinedText(ctx3, text, x, y, font, fill, outline = "rgba(0,0,0,0.8)", outlineW = 2.5, align = "center", baseline = "middle") {
    ctx3.save();
    ctx3.font = font;
    ctx3.textAlign = align;
    ctx3.textBaseline = baseline;
    ctx3.lineJoin = "round";
    if (outlineW > 0) {
      ctx3.strokeStyle = outline;
      ctx3.lineWidth = outlineW;
      ctx3.strokeText(text, x, y);
    }
    ctx3.fillStyle = fill;
    ctx3.fillText(text, x, y);
    ctx3.restore();
  }
  function makeDustSprite(size = 32) {
    const c = createCanvas(size, size);
    const ctx3 = ctx2d(c);
    const g = ctx3.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,246,220,0.95)");
    g.addColorStop(0.35, "rgba(244,222,170,0.45)");
    g.addColorStop(1, "rgba(244,222,170,0)");
    ctx3.fillStyle = g;
    ctx3.fillRect(0, 0, size, size);
    return c;
  }
  function makeLeafSprite(seed = 3) {
    const c = createCanvas(32, 32);
    const ctx3 = ctx2d(c);
    const rnd = mulberry322(seed);
    ctx3.translate(16, 16);
    ctx3.rotate(rnd() * Math.PI);
    ctx3.beginPath();
    ctx3.ellipse(0, 0, 8, 3.4, 0, 0, Math.PI * 2);
    const g = ctx3.createLinearGradient(-8, 0, 8, 0);
    g.addColorStop(0, "rgba(196,142,60,0.95)");
    g.addColorStop(1, "rgba(132,74,32,0.9)");
    ctx3.fillStyle = g;
    ctx3.fill();
    ctx3.strokeStyle = "rgba(90,52,22,0.8)";
    ctx3.lineWidth = 0.8;
    ctx3.beginPath();
    ctx3.moveTo(-8, 0);
    ctx3.lineTo(8, 0);
    ctx3.stroke();
    return c;
  }

  // app/src/render/world.ts
  var W2 = 1e3;
  function normCoord(v) {
    if (v == null || !isFinite(v)) return 500;
    return Math.abs(v) <= 1.5001 ? v * 1e3 : v;
  }
  function toWorldUnits(v) {
    if (v == null || !isFinite(v)) return 500;
    return Math.abs(v) <= 1.5001 ? v * 1e3 : v;
  }
  var WorldRenderer = class {
    constructor(canvas, store) {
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
      __publicField(this, "boatSprites", []);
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
      __publicField(this, "nav", null);
      __publicField(this, "marchFx", null);
      __publicField(this, "importanceCacheKey", "");
      __publicField(this, "hoverCity", null);
      __publicField(this, "hoverArmy", null);
      __publicField(this, "selectedArmy", null);
      __publicField(this, "pathMode", false);
      __publicField(this, "pathPts", []);
      __publicField(this, "pathCursor", null);
      __publicField(this, "wasStateFocused", false);
      // 粒子
      __publicField(this, "dust", []);
      __publicField(this, "leaves", []);
      __publicField(this, "driftSeed", mulberry322(2024));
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
      this.canvas = canvas;
      this.store = store;
      const vctx = canvas.getContext("2d", { alpha: false });
      if (!vctx) throw new Error("Canvas2D unavailable");
      this.viewCtx = vctx;
      this.scene = createCanvas(2, 2);
      this.sceneCtx = ctx2d(this.scene);
      this.scratch = createCanvas(2, 2);
      this.scratchCtx = ctx2d(this.scratch);
      this.mapTex = this.asset("map_world");
      const navAnchors = store.data.cities.map((c) => ({
        x: Math.abs(c.x) <= 1.5 ? c.x : c.x / 1e3,
        y: Math.abs(c.y) <= 1.5 ? c.y : c.y / 1e3
      }));
      try {
        this.nav = buildTerrainNav(128, 1337, navAnchors);
      } catch (e) {
        console.warn("[render] nav build failed", e);
      }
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
      this.boatSprites = [buildBoatToken(61), buildBoatToken(97)];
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
      this.camera.focusInstant(W2 * 0.55, W2 * 0.48, 0.92);
      this.input = new PointerInput(canvas, {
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
          this.camera.zoomAt(x, y, clamp5(factor, 0.7, 1.35));
        },
        onPinch: (cx, cy, factor) => this.camera.pinch(cx, cy, factor),
        isEnabled: () => this.interactive && !this.destroyed
      });
      window.addEventListener("keydown", this.onKeyDown);
      window.addEventListener("resize", this.onResize);
      if (typeof ResizeObserver !== "undefined") {
        this.ro = new ResizeObserver(() => this.resize());
        this.ro.observe(canvas);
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
      const rnd = mulberry322(777);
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
      const rnd = mulberry322(515);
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
      this.camera.focus(W2 * 0.55, W2 * 0.48, 1.1);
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
          if (this.marchFx && this.marchFx.armyId === a.id) continue;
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
            targetCity: a.targetCity ?? null,
            fromCity: a.fromCity ?? null
          });
        }
      }
      this.modelArmies = armies;
      const seen = /* @__PURE__ */ new Set();
      for (const a of armies) {
        seen.add(a.id);
        let anim = this.armyAnim.get(a.id);
        if (!anim) {
          anim = { x: a.x, y: a.y, px: a.x, py: a.y, ready: false };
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
      if (this.marchFx && !this.marchFx.done && this.time - this.marchFx.start >= this.marchFx.dur / 1e3) {
        this.marchFx.done = true;
      }
      for (const a of this.modelArmies) {
        const anim = this.armyAnim.get(a.id);
        if (!anim) continue;
        const k = 1 - Math.exp(-dt * 3.4);
        anim.px = anim.x;
        anim.py = anim.y;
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
      const ctx3 = this.sceneCtx;
      const w = this.cssW, h = this.cssH, dpr = this.dpr;
      ctx3.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx3.globalCompositeOperation = "source-over";
      ctx3.globalAlpha = 1;
      ctx3.fillStyle = "#0a0f0e";
      ctx3.fillRect(0, 0, w, h);
      const cam = this.camera;
      const sc = cam.scale;
      const ox = w / 2 - cam.x * sc;
      const oy = h / 2 - cam.y * sc;
      const view = cam.viewRect(120);
      ctx3.save();
      ctx3.translate(ox, oy);
      ctx3.scale(sc, sc);
      this.drawMapCover(ctx3);
      this.drawRoads(ctx3, view);
      this.drawVillageGround(ctx3, view);
      this.drawCloudShadows(ctx3, view);
      ctx3.restore();
      this.drawWaterShimmer(ctx3, w, h, ox, oy, sc);
      this.drawFog(ctx3, w, h, ox, oy, sc);
      this.drawSunGlow(ctx3, w, h);
      this.drawSettlements(ctx3, w, h, ox, oy, sc, view);
      this.drawPathLayer(ctx3, w, h);
      this.drawNearFog(ctx3, w, h);
      this.drawParticles(ctx3, w, h);
      this.drawDepthShade(ctx3, w, h);
    }
    drawDepthShade(ctx3, w, h) {
      ctx3.save();
      ctx3.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      const top = ctx3.createLinearGradient(0, 0, 0, h * 0.12);
      top.addColorStop(0, "rgba(8,10,12,0.10)");
      top.addColorStop(1, "rgba(8,10,12,0)");
      ctx3.fillStyle = top;
      ctx3.fillRect(0, 0, w, h * 0.12);
      const bottom = ctx3.createLinearGradient(0, h * 0.66, 0, h);
      bottom.addColorStop(0, "rgba(6,6,5,0)");
      bottom.addColorStop(1, "rgba(6,6,5,0.52)");
      ctx3.fillStyle = bottom;
      ctx3.fillRect(0, h * 0.66, w, h * 0.34);
      ctx3.restore();
    }
    /** 底圖：以邊緣像素延伸（clamp-to-edge）鋪滿整個視口，任何縮放/平移都不露黑邊 */
    drawMapCover(ctx3) {
      const tex = this.mapTex;
      if (!tex) return;
      const tw = tex.naturalWidth || tex.width || 2048;
      const th = tex.naturalHeight || tex.height || 1536;
      ctx3.imageSmoothingEnabled = true;
      ctx3.drawImage(tex, 0, 0, W2, W2);
      const view = this.camera.viewRect(40);
      if (view.x0 >= 0 && view.y0 >= 0 && view.x1 <= W2 && view.y1 <= W2) return;
      const sw = Math.max(1, Math.round(tw * 8e-3));
      const sh = Math.max(1, Math.round(th * 8e-3));
      if (view.x0 < 0) ctx3.drawImage(tex, 0, 0, sw, th, view.x0 - 2, 0, -view.x0 + 2, W2);
      if (view.x1 > W2) ctx3.drawImage(tex, tw - sw, 0, sw, th, W2, 0, view.x1 - W2 + 2, W2);
      if (view.y0 < 0) ctx3.drawImage(tex, 0, 0, tw, sh, 0, view.y0 - 2, W2, -view.y0 + 2);
      if (view.y1 > W2) ctx3.drawImage(tex, 0, th - sh, tw, sh, 0, W2, W2, view.y1 - W2 + 2);
      if (view.x0 < 0 && view.y0 < 0) ctx3.drawImage(tex, 0, 0, 1, 1, view.x0 - 2, view.y0 - 2, -view.x0 + 2, -view.y0 + 2);
      if (view.x1 > W2 && view.y0 < 0) ctx3.drawImage(tex, tw - 1, 0, 1, 1, W2, view.y0 - 2, view.x1 - W2 + 2, -view.y0 + 2);
      if (view.x0 < 0 && view.y1 > W2) ctx3.drawImage(tex, 0, th - 1, 1, 1, view.x0 - 2, W2, -view.x0 + 2, view.y1 - W2 + 2);
      if (view.x1 > W2 && view.y1 > W2) ctx3.drawImage(tex, tw - 1, th - 1, 1, 1, W2, W2, view.x1 - W2 + 2, view.y1 - W2 + 2);
    }
    drawRoads(ctx3, view) {
      ctx3.save();
      ctx3.lineCap = "round";
      ctx3.lineJoin = "round";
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
        ctx3.beginPath();
        ctx3.moveTo(p[0].x, p[0].y);
        for (let i = 1; i < p.length; i++) ctx3.lineTo(p[i].x, p[i].y);
        ctx3.strokeStyle = "rgba(64,48,28,0.20)";
        ctx3.lineWidth = 3.4;
        ctx3.stroke();
        ctx3.strokeStyle = "rgba(232,206,156,0.12)";
        ctx3.lineWidth = 1.1;
        ctx3.stroke();
        ctx3.strokeStyle = "rgba(46,34,20,0.16)";
        ctx3.lineWidth = 0.6;
        ctx3.setLineDash([2.4, 5.2]);
        ctx3.stroke();
        ctx3.setLineDash([]);
      }
      ctx3.restore();
    }
    drawVillageGround(ctx3, view) {
      ctx3.save();
      for (const v of this.villages) {
        if (v.x < view.x0 - 20 || v.x > view.x1 + 20 || v.y < view.y0 - 20 || v.y > view.y1 + 20) continue;
        const s = 9 * v.s;
        const rnd = mulberry322(v.seed);
        ctx3.beginPath();
        ctx3.ellipse(v.x, v.y + 1.4, s * 1.5, s * 0.6, 0, 0, Math.PI * 2);
        ctx3.fillStyle = "rgba(20,14,8,0.25)";
        ctx3.fill();
        for (let i = 0; i < 3; i++) {
          const dx = (i - 1) * s * 1.05 + (rnd() - 0.5) * 2;
          const dy = (rnd() - 0.5) * s * 0.7;
          const hw = s * (0.72 + rnd() * 0.2);
          ctx3.fillStyle = "rgba(120,96,64,0.9)";
          ctx3.fillRect(v.x + dx - hw / 2, v.y + dy - hw * 0.4, hw, hw * 0.55);
          ctx3.beginPath();
          ctx3.moveTo(v.x + dx - hw * 0.72, v.y + dy - hw * 0.38);
          ctx3.lineTo(v.x + dx, v.y + dy - hw * 1.2);
          ctx3.lineTo(v.x + dx + hw * 0.72, v.y + dy - hw * 0.38);
          ctx3.closePath();
          ctx3.fillStyle = "rgba(84,64,42,0.95)";
          ctx3.fill();
          ctx3.fillStyle = "rgba(224,190,132,0.28)";
          ctx3.fillRect(v.x + dx - hw / 2, v.y + dy - hw * 0.4, hw, Math.max(0.5, hw * 0.09));
        }
      }
      ctx3.restore();
    }
    drawCloudShadows(ctx3, view) {
      if (!this.cloudTex) return;
      const tile = 1150;
      const ox = this.time * 7.5 % tile;
      const oy = this.time * 3.1 % tile;
      ctx3.save();
      ctx3.globalCompositeOperation = "multiply";
      ctx3.globalAlpha = this.isLowPower() ? 0.15 : 0.22;
      const startX = Math.floor((view.x0 - ox) / tile) * tile + ox;
      const startY = Math.floor((view.y0 - oy) / tile) * tile + oy;
      for (let x = startX; x < view.x1; x += tile) {
        for (let y = startY; y < view.y1; y += tile) {
          ctx3.drawImage(this.cloudTex, x, y, tile, tile);
        }
      }
      if (this.isLowPower()) {
        ctx3.restore();
        return;
      }
      ctx3.globalAlpha = 0.09;
      const tile2 = 2100;
      const ox2 = this.time * 3.6 % tile2;
      const oy2 = this.time * 1.4 % tile2;
      const sx2 = Math.floor((view.x0 - ox2) / tile2) * tile2 + ox2;
      const sy2 = Math.floor((view.y0 - oy2) / tile2) * tile2 + oy2;
      for (let x = sx2; x < view.x1; x += tile2) {
        for (let y = sy2; y < view.y1; y += tile2) {
          ctx3.drawImage(this.cloudTex, x, y, tile2, tile2);
        }
      }
      ctx3.restore();
    }
    drawWaterShimmer(ctx3, w, h, ox, oy, sc) {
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
      sctx.drawImage(this.waterMask, 0, 0, W2, W2);
      sctx.restore();
      ctx3.save();
      ctx3.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx3.globalCompositeOperation = "screen";
      ctx3.globalAlpha = 0.5;
      ctx3.drawImage(this.scratch, 0, 0, w, h);
      ctx3.restore();
    }
    drawFog(ctx3, w, h, ox, oy, sc) {
      if (!this.fogTex) return;
      ctx3.save();
      ctx3.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx3.globalCompositeOperation = "screen";
      const par = 0.22;
      const bx = -this.camera.x * par * 0.35 + this.time * 4.2;
      const by = -this.camera.y * par * 0.35 + this.time * 1.1;
      const size = Math.max(w, h) * 1.55;
      const aspect = texAspect(this.fogTex, 2);
      ctx3.globalAlpha = 0.09;
      drawTiled(ctx3, this.fogTex, bx, by, size, size / aspect, w, h);
      if (!this.isLowPower()) {
        ctx3.globalAlpha = 0.05;
        drawTiled(ctx3, this.fogTex, bx * 1.8 + size * 0.37, by * 1.6 + size * 0.21, size * 1.55, size * 1.55 / aspect, w, h);
      }
      ctx3.restore();
    }
    drawNearFog(ctx3, w, h) {
      if (!this.fogTex || this.isLowPower()) return;
      ctx3.save();
      ctx3.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx3.globalCompositeOperation = "screen";
      ctx3.globalAlpha = 0.018;
      const size = Math.max(w, h) * 2.2;
      drawTiled(ctx3, this.fogTex, this.time * 2.2, -h * 0.15 + this.time * 0.8, size, size * 0.7, w, h);
      ctx3.restore();
    }
    drawSunGlow(ctx3, w, h) {
      ctx3.save();
      ctx3.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx3.globalCompositeOperation = "screen";
      const cx = w * 0.72, cy = h * 0.06;
      const rad = Math.max(w, h) * 0.72;
      const g = ctx3.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, "rgba(255,226,168,0.19)");
      g.addColorStop(0.22, "rgba(255,206,132,0.095)");
      g.addColorStop(0.55, "rgba(255,184,104,0.032)");
      g.addColorStop(1, "rgba(255,170,90,0)");
      ctx3.fillStyle = g;
      ctx3.fillRect(0, 0, w, h);
      const beam = ctx3.createLinearGradient(w * 0.35, 0, w * 0.95, h * 0.6);
      beam.addColorStop(0, "rgba(255,232,186,0)");
      beam.addColorStop(0.5, "rgba(255,222,166,0.03)");
      beam.addColorStop(1, "rgba(255,222,166,0)");
      ctx3.fillStyle = beam;
      ctx3.fillRect(0, 0, w, h * 0.75);
      ctx3.restore();
    }
    drawSettlements(ctx3, w, h, ox, oy, sc, view) {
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
      ctx3.save();
      ctx3.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      for (const it of items) {
        if (it.kind === "city") this.drawCitySprite(ctx3, it.city, it.sx, it.sy, sc, w, h);
        else this.drawArmySprite(ctx3, it.army, it.sx, it.sy, sc);
      }
      this.drawMarchFx(ctx3, sc, ox, oy);
      ctx3.restore();
    }
    /** 行軍演出：沿路線畫虛線箭頭，並讓部隊旗幟由出發城推進到目的地。 */
    drawMarchFx(ctx3, sc, ox, oy) {
      const f = this.marchFx;
      if (!f || !f.pts.length) return;
      const p = Math.max(0, Math.min(1, (this.time - f.start) / (f.dur / 1e3)));
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const pts = f.pts;
      let total = 0;
      for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      const dist = total * eased;
      let acc = 0;
      let pos = { x: pts[0].x, y: pts[0].y };
      const traveled = [{ x: pts[0].x, y: pts[0].y }];
      for (let i = 1; i < pts.length; i++) {
        const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
        if (seg <= 0) continue;
        if (dist <= acc + seg) {
          const k = (dist - acc) / seg;
          pos = { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k };
          traveled.push(pos);
          break;
        }
        acc += seg;
        traveled.push({ x: pts[i].x, y: pts[i].y });
        pos = { x: pts[i].x, y: pts[i].y };
      }
      const linePts = traveled.map((pt) => ({ x: pt.x * sc + ox, y: pt.y * sc + oy }));
      if (linePts.length >= 2) {
        drawFlowingPath(ctx3, linePts, this.time, { color: f.accent, width: Math.max(2.4, 3.4 * sc * 0.6), dash: 10, flow: true, alpha: 0.98, dots: 7 });
      }
      const sx = pos.x * sc + ox, sy = pos.y * sc + oy;
      const prev = traveled.length > 1 ? traveled[traveled.length - 2] : null;
      if (prev) {
        const ang = Math.atan2(pos.y - prev.y, pos.x - prev.x);
        ctx3.save();
        ctx3.translate(sx, sy);
        ctx3.rotate(ang);
        ctx3.fillStyle = rgba(f.accent, 0.95);
        ctx3.beginPath();
        ctx3.moveTo(6, 0);
        ctx3.lineTo(-14, 7);
        ctx3.lineTo(-14, -7);
        ctx3.closePath();
        ctx3.fill();
        ctx3.restore();
      }
      const size = 34 * Math.max(0.7, sc * 0.9);
      ctx3.save();
      ctx3.globalAlpha = 0.5;
      ctx3.drawImage(this.shadowTex, sx - size * 0.4, sy - size * 0.1, size * 0.8, size * 0.18);
      ctx3.globalAlpha = 1;
      const bob = Math.sin(this.time * 8) * 2;
      drawFlag(ctx3, sx + size * 0.12, sy - size * 0.34 + bob, Math.max(3.2, size * 0.1), f.color, f.accent, this.time, 1.7);
      ctx3.fillStyle = rgba(f.color, 0.95);
      ctx3.fillRect(sx - size * 0.03, sy - size * 0.34 + bob, Math.max(1.6, size * 0.045), size * 0.34);
      for (let i = 0; i < 5; i++) {
        const ph = (this.time * 1.6 + i / 5) % 1;
        ctx3.globalAlpha = 0.28 * (1 - ph);
        const dx = sx - Math.cos(0.5) * ph * size * 0.7 + (i - 2) * 2;
        const dy = sy + ph * size * 0.18;
        ctx3.beginPath();
        ctx3.arc(dx, dy, size * (0.06 + ph * 0.1), 0, Math.PI * 2);
        ctx3.fillStyle = "rgba(200,186,156,1)";
        ctx3.fill();
      }
      ctx3.restore();
      if (f.done) {
        this.marchFx = null;
        f.resolve();
      }
    }
    drawCitySprite(ctx3, c, sx, sy, sc, w, h) {
      const spH = c.spriteH * sc;
      const spW = spH;
      const anchor = c.anchor;
      const isAsset = anchor < 0.7;
      const dx = sx - spW / 2;
      const dy = sy - spH * anchor;
      const shY = sy + (isAsset ? spH * 0.12 : -spH * 0.02);
      const shW = spW * (isAsset ? 0.64 : 0.92);
      const shH = spH * (isAsset ? 0.19 : 0.17);
      ctx3.globalAlpha = c.empty ? 0.3 : 0.4;
      ctx3.drawImage(this.shadowTex, sx - shW / 2, shY - shH / 2, shW, shH);
      ctx3.globalAlpha = 1;
      const selPulse = 0.5 + 0.5 * Math.sin(this.time * 2.6);
      if (c.selected || this.hoverCity === c.id) {
        ctx3.save();
        ctx3.globalCompositeOperation = "lighter";
        const glowSize = spW * 1.7;
        ctx3.globalAlpha = (c.selected ? 0.3 : 0.18) * (0.72 + selPulse * 0.45);
        ctx3.drawImage(this.glowTex, sx - glowSize / 2, shY - glowSize * 0.34, glowSize, glowSize * 0.68);
        ctx3.restore();
        ctx3.save();
        ctx3.globalAlpha = c.selected ? 0.9 : 0.55;
        ctx3.strokeStyle = c.selected ? "rgba(255,220,142," + (0.55 + selPulse * 0.4) + ")" : "rgba(255,232,190,0.55)";
        ctx3.lineWidth = Math.max(1.4, 2 * sc * 0.55);
        ctx3.beginPath();
        ctx3.ellipse(sx, shY, spW * (isAsset ? 0.3 : 0.34) + selPulse * spW * 0.03, spH * (isAsset ? 0.09 : 0.105), 0, 0, Math.PI * 2);
        ctx3.stroke();
        ctx3.restore();
      }
      if (c.isPlayer && !c.selected) {
        ctx3.save();
        ctx3.globalCompositeOperation = "lighter";
        ctx3.globalAlpha = 0.09 + 0.03 * Math.sin(this.time * 1.7);
        const gs = spW * 1.2;
        ctx3.drawImage(this.glowTex, sx - gs / 2, shY - gs * 0.22, gs, gs * 0.44);
        ctx3.restore();
      }
      const variantList = c.empty ? this.cityGray[c.variant] : this.citySprites[c.variant];
      const tex = variantList && variantList.length ? variantList[c.id % variantList.length] : null;
      if (tex) {
        ctx3.save();
        if (c.empty) ctx3.globalAlpha = 0.86;
        ctx3.drawImage(tex, dx, dy, spW, spH);
        ctx3.restore();
      } else {
        ctx3.fillStyle = "rgba(120,100,70,0.9)";
        ctx3.fillRect(sx - spW * 0.2, sy - spH * 0.25, spW * 0.4, spH * 0.25);
      }
      const showFlag = c.selected || this.hoverCity === c.id || c.isPlayer || c.importance > 0.62;
      if (showFlag && !c.empty) {
        const fs = Math.max(3.4, spH * (isAsset ? 0.07 : 0.082));
        const fy = isAsset ? sy + spH * 0.2 : sy - spH * 5e-3;
        drawFlag(ctx3, sx + spW * (isAsset ? 0.3 : 0.24), fy, fs, c.color, c.accent, this.time, c.id * 1.7);
        if (c.importance > 0.8) {
          drawFlag(ctx3, sx - spW * (isAsset ? 0.32 : 0.28), fy - (isAsset ? spH * 0.03 : 0), fs * 0.85, c.color, c.accent, this.time, c.id * 2.3 + 1.2);
        }
      }
      if (c.empty) {
        ctx3.save();
        ctx3.globalAlpha = 0.5;
        ctx3.strokeStyle = "rgba(180,172,150,0.8)";
        ctx3.lineWidth = Math.max(1, spH * 0.012);
        const baseY = isAsset ? sy + spH * 0.1 : sy - spH * 0.02;
        ctx3.beginPath();
        ctx3.moveTo(sx, baseY);
        ctx3.lineTo(sx, baseY - spH * 0.32);
        ctx3.stroke();
        ctx3.fillStyle = "rgba(150,144,126,0.65)";
        ctx3.beginPath();
        ctx3.moveTo(sx, baseY - spH * 0.32);
        ctx3.lineTo(sx + spH * 0.11, baseY - spH * 0.28);
        ctx3.lineTo(sx, baseY - spH * 0.24);
        ctx3.closePath();
        ctx3.fill();
        ctx3.restore();
      }
    }
    drawArmySprite(ctx3, a, sx, sy, sc) {
      const anim = this.armyAnim.get(a.id);
      const running = a.state === "marching" || anim && Math.hypot(anim.x - a.x, anim.y - a.y) > 0.4;
      const wx = anim ? anim.x : a.x;
      const wy = anim ? anim.y : a.y;
      const terr = this.terrainAt(wx, wy);
      const size = 40 * sc;
      const anchor = 0.86;
      const walkFrame = running ? Math.floor(this.time * 6.5) % 2 : 0;
      const stepPhase = Math.sin(this.time * 9.2);
      const bob = running ? Math.abs(stepPhase) * 2.6 * sc : Math.sin(this.time * 2.1 + a.id.length) * 0.5 * sc;
      const dirX = anim ? anim.x - anim.px : 0;
      const tilt = running ? Math.max(-0.1, Math.min(0.1, dirX * 4)) : 0;
      const tex = terr.river ? this.boatSprites[Math.min(walkFrame, this.boatSprites.length - 1)] : this.armySprites[Math.min(terr.mountain ? 1 : walkFrame, this.armySprites.length - 1)];
      if (terr.river) {
        ctx3.save();
        ctx3.globalAlpha = 0.5 + 0.18 * Math.sin(this.time * 3.2);
        ctx3.strokeStyle = "rgba(176,214,255,0.85)";
        ctx3.lineWidth = Math.max(1.2, size * 0.035);
        ctx3.beginPath();
        ctx3.ellipse(sx, sy + size * 0.02, size * 0.46, size * 0.14, 0, 0, Math.PI * 2);
        ctx3.stroke();
        ctx3.globalAlpha = 0.28;
        ctx3.fillStyle = "rgba(120,180,240,0.6)";
        ctx3.beginPath();
        ctx3.ellipse(sx, sy + size * 0.02, size * 0.42, size * 0.11, 0, 0, Math.PI * 2);
        ctx3.fill();
        ctx3.restore();
      }
      ctx3.globalAlpha = 0.55;
      ctx3.drawImage(this.shadowTex, sx - size * 0.42, sy - size * 0.12, size * 0.84, size * 0.2);
      ctx3.globalAlpha = 1;
      ctx3.save();
      ctx3.globalAlpha = 0.75;
      ctx3.strokeStyle = rgba(a.color, 0.85);
      ctx3.lineWidth = Math.max(1.2, size * 0.028);
      ctx3.beginPath();
      ctx3.ellipse(sx, sy, size * 0.3, size * 0.095, 0, 0, Math.PI * 2);
      ctx3.stroke();
      ctx3.globalAlpha = 0.25;
      ctx3.fillStyle = a.color;
      ctx3.beginPath();
      ctx3.ellipse(sx, sy, size * 0.3, size * 0.095, 0, 0, Math.PI * 2);
      ctx3.fill();
      ctx3.restore();
      if (this.selectedArmy === a.id || this.hoverArmy === a.id) {
        const pulse = 0.5 + 0.5 * Math.sin(this.time * 3.4);
        ctx3.save();
        ctx3.globalCompositeOperation = "lighter";
        ctx3.globalAlpha = this.selectedArmy === a.id ? 0.55 + pulse * 0.25 : 0.3;
        ctx3.strokeStyle = this.selectedArmy === a.id ? "rgba(255,226,150,0.95)" : "rgba(255,240,200,0.7)";
        ctx3.lineWidth = Math.max(1.6, size * 0.045);
        ctx3.beginPath();
        ctx3.ellipse(sx, sy, size * (0.36 + pulse * 0.04), size * 0.13, 0, 0, Math.PI * 2);
        ctx3.stroke();
        ctx3.restore();
      }
      ctx3.save();
      ctx3.translate(sx, sy - bob);
      ctx3.rotate(tilt);
      if (tex) ctx3.drawImage(tex, -size / 2, -size * anchor, size, size);
      drawFlag(ctx3, size * 0.2, -size * 0.02, size * 0.1, a.color, a.accent, this.time, a.id.length * 2.1);
      ctx3.restore();
      if (running && !this.isLowPower()) {
        ctx3.save();
        ctx3.globalCompositeOperation = "lighter";
        const puffs = terr.mountain ? 4 : terr.river ? 1 : 3;
        for (let i = 0; i < puffs; i++) {
          const ph = (this.time * 1.7 + i * 0.33) % 1;
          const rr = size * (0.1 + ph * 0.28);
          ctx3.globalAlpha = (1 - ph) * 0.2;
          ctx3.drawImage(this.dustTex, sx - rr + Math.sin(i * 2.3 + this.time) * size * 0.12, sy - rr * 0.7, rr * 2, rr * 1.6);
        }
        ctx3.restore();
      }
    }
    drawPathLayer(ctx3, w, h) {
      ctx3.save();
      ctx3.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      for (const a of this.modelArmies) {
        if (!a.path || a.path.length < 2) continue;
        const anim = this.armyAnim.get(a.id) ?? { x: a.x, y: a.y };
        const pts = [{ x: anim.x, y: anim.y }, ...a.path.map((p) => ({ x: p.x, y: p.y }))];
        const sm = smoothPathPts(pts, 8).map((p) => this.camera.worldToScreen(p.x, p.y));
        ctx3.globalAlpha = 0.35;
        drawFlowingPath(ctx3, sm, this.time + 3, { color: a.accent, width: 1.5, dash: 6, flow: true, dots: 3 });
        ctx3.globalAlpha = 1;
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
            alpha: ctx3.globalAlpha,
            t: this.time
          };
          drawFlowingPath(ctx3, sm, this.time, { color: "#3b2408", width: 7, dash: 12, flow: false, alpha: 0.78 });
          ctx3.save();
          ctx3.globalCompositeOperation = "lighter";
          drawFlowingPath(ctx3, sm, this.time, { color: "#c8862a", width: 4.6, dash: 12, flow: false, alpha: 0.5 });
          ctx3.restore();
          drawFlowingPath(ctx3, sm, this.time, { color: "#ffd36e", width: 2.9, dash: 12, flow: true, dots: 7 });
        }
        for (let i = 0; i < this.pathPts.length; i++) {
          const p = this.pathPts[i];
          const s = this.camera.worldToScreen(p.x, p.y);
          ctx3.save();
          ctx3.translate(s.x, s.y);
          ctx3.rotate(Math.PI / 4);
          const sz = i === 0 ? 7 : 5;
          ctx3.fillStyle = i === 0 ? "rgba(255,236,180,0.95)" : "rgba(246,212,138,0.9)";
          ctx3.strokeStyle = "rgba(60,38,12,0.9)";
          ctx3.lineWidth = 1.2;
          ctx3.fillRect(-sz / 2, -sz / 2, sz, sz);
          ctx3.strokeRect(-sz / 2, -sz / 2, sz, sz);
          ctx3.restore();
        }
        if (this.pathPts.length > 0) {
          const start = this.pathPts[0];
          const s = this.camera.worldToScreen(start.x, start.y);
          const pulse = 0.5 + 0.5 * Math.sin(this.time * 4);
          ctx3.globalCompositeOperation = "lighter";
          ctx3.globalAlpha = 0.3 + pulse * 0.25;
          const gs = 90 * (0.9 + pulse * 0.18);
          ctx3.drawImage(this.glowTex, s.x - gs / 2, s.y - gs * 0.34, gs, gs * 0.68);
          ctx3.globalCompositeOperation = "source-over";
          ctx3.globalAlpha = 1;
        }
        if (this.pathCursor) {
          const s = this.camera.worldToScreen(this.pathCursor.x, this.pathCursor.y);
          ctx3.save();
          ctx3.globalAlpha = 0.9;
          ctx3.strokeStyle = this.pathCursor.cityId != null ? "rgba(255,226,150,0.9)" : "rgba(244,214,148,0.7)";
          ctx3.lineWidth = 1.6;
          ctx3.beginPath();
          ctx3.arc(s.x, s.y, this.pathCursor.cityId != null ? 16 : 9, 0, Math.PI * 2);
          ctx3.stroke();
          ctx3.beginPath();
          ctx3.arc(s.x, s.y, 2, 0, Math.PI * 2);
          ctx3.fillStyle = "rgba(255,240,200,0.95)";
          ctx3.fill();
          ctx3.restore();
        }
      }
      ctx3.restore();
    }
    drawParticles(ctx3, w, h) {
      ctx3.save();
      ctx3.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx3.globalCompositeOperation = "lighter";
      for (const d of this.dust) {
        const tw = 0.55 + 0.45 * Math.sin(this.time * 1.8 + d.ph);
        ctx3.globalAlpha = d.a * tw * 0.5;
        const r = d.r * 7;
        ctx3.drawImage(this.dustTex, d.x * w - r, d.y * h - r, r * 2, r * 2);
      }
      ctx3.globalCompositeOperation = "source-over";
      for (const l of this.leaves) {
        const wob = Math.sin(this.time * 1.6 + l.ph) * 14;
        const rot = this.time * 1.3 + l.ph;
        ctx3.save();
        ctx3.globalAlpha = l.a * 0.65;
        ctx3.translate(l.x * w + wob, l.y * h);
        ctx3.rotate(rot);
        ctx3.drawImage(this.leafTex, -l.r, -l.r, l.r * 2, l.r * 2);
        ctx3.restore();
      }
      ctx3.restore();
    }
    // ---------------------------------------------------------------- 合成 + 後期
    present() {
      const ctx3 = this.viewCtx;
      const w = this.cssW, h = this.cssH, dpr = this.dpr;
      ctx3.setTransform(1, 0, 0, 1, 0, 0);
      ctx3.globalCompositeOperation = "source-over";
      ctx3.globalAlpha = 1;
      ctx3.fillStyle = "#0a0f0e";
      ctx3.fillRect(0, 0, this.canvas.width, this.canvas.height);
      let usedGl = false;
      if (this.post) {
        usedGl = this.post.render(this.scene, this.time, this.postSettings);
      }
      ctx3.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (usedGl && this.post) {
        ctx3.drawImage(this.post.canvas, 0, 0, w, h);
      } else {
        ctx3.drawImage(this.scene, 0, 0, w, h);
        this.drawFallbackGrade(ctx3, w, h);
      }
      this.drawLabels(ctx3, w, h);
    }
    drawFallbackGrade(ctx3, w, h) {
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
      ctx3.save();
      ctx3.globalCompositeOperation = "screen";
      ctx3.globalAlpha = 0.28;
      ctx3.drawImage(this.fbCanvas, 0, 0, w, h);
      ctx3.globalCompositeOperation = "soft-light";
      ctx3.globalAlpha = 0.5;
      const g = ctx3.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "rgba(255,198,120,0.42)");
      g.addColorStop(0.5, "rgba(255,226,180,0.10)");
      g.addColorStop(1, "rgba(20,54,64,0.34)");
      ctx3.fillStyle = g;
      ctx3.fillRect(0, 0, w, h);
      ctx3.globalCompositeOperation = "source-over";
      ctx3.globalAlpha = 1;
      const v = ctx3.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(6,8,8,0.62)");
      ctx3.fillStyle = v;
      ctx3.fillRect(0, 0, w, h);
      ctx3.globalAlpha = 0.05;
      ctx3.globalCompositeOperation = "overlay";
      const pat = ctx3.createPattern(this.grainTex, "repeat");
      if (pat) {
        ctx3.translate(this.time * 37 % 256, this.time * 61 % 256);
        ctx3.fillStyle = pat;
        ctx3.fillRect(-256, -256, w + 512, h + 512);
        ctx3.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      }
      ctx3.globalAlpha = 1;
      ctx3.globalCompositeOperation = "source-over";
      ctx3.restore();
    }
    // ---------------------------------------------------------------- 銳利疊層（文字）
    drawLabels(ctx3, w, h) {
      ctx3.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx3.globalCompositeOperation = "source-over";
      ctx3.globalAlpha = 1;
      const cam = this.camera;
      const sc = cam.scale;
      const zoomT = clamp5((cam.zoom - cam.minZoom) / (cam.maxZoom - cam.minZoom), 0, 1);
      const labelScale = clamp5(0.72 + zoomT * 0.55, 0.72, 1.2);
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
        ctx3.font = "600 " + Math.round(19 * scale) + 'px "Songti TC","Songti SC","Noto Serif TC",serif';
        const displayName = toHans(c.name);
        const tw = ctx3.measureText(displayName).width;
        const sub = c.empty ? toHans("\u7A7A\u57CE") : "";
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
          ctx3.save();
          ctx3.globalAlpha = 0.9;
          ctx3.fillStyle = c.color;
          ctx3.fillRect(s.x - bw / 2 + 2 * scale, labelY + bh / 2 - 1.6 * scale, bw - 4 * scale, Math.max(1.4, 1.8 * scale));
          ctx3.restore();
        }
        drawNamePlaque(ctx3, s.x, labelY, displayName, {
          scale,
          dim: c.empty,
          color: c.selected ? "rgba(255,224,158,1)" : rgba(c.accent, 0.9),
          sub
        });
        if (c.selected) {
          ctx3.save();
          ctx3.globalCompositeOperation = "lighter";
          for (let i = 0; i < 5; i++) {
            const ph = (this.time * 0.55 + i / 5) % 1;
            const ang = i * 1.256 + this.time * 0.8;
            const rr = spH * (0.34 + 0.12 * Math.sin(this.time * 2 + i));
            const px = s.x + Math.cos(ang) * rr;
            const py = s.y - spH * 0.4 + Math.sin(ang) * rr * 0.32 - ph * 8;
            ctx3.globalAlpha = 0.5 * (1 - ph);
            ctx3.drawImage(this.glowTex, px - 7, py - 7, 14, 14);
          }
          ctx3.restore();
        }
      }
      if (this.selectedArmy) {
        const sel = this.modelArmies.find((a) => a.id === this.selectedArmy);
        if (sel && sel.path && sel.path.length >= 2) {
          const focus = this.store.state?.selectedCity != null ? this.modelCities.find((c) => c.id === this.store.state.selectedCity) : null;
          const sm = sel.path.map((p) => this.camera.worldToScreen(p.x, p.y));
          drawFlowingPath(ctx3, sm, this.time, { color: sel.accent, width: Math.max(2.2, 3.4 * sc * 0.6), dash: 11, flow: true, alpha: 0.9, dots: 7 });
          const startPt = sm[0];
          const fromName = sel.fromCity != null ? this.modelCities.find((c) => c.id === sel.fromCity)?.name || "" : "";
          ctx3.save();
          ctx3.globalAlpha = 0.95;
          ctx3.fillStyle = "rgba(170,205,255,0.95)";
          ctx3.beginPath();
          ctx3.arc(startPt.x, startPt.y, 5, 0, Math.PI * 2);
          ctx3.fill();
          ctx3.strokeStyle = "rgba(120,160,220,0.9)";
          ctx3.lineWidth = 1.4;
          ctx3.beginPath();
          ctx3.arc(startPt.x, startPt.y, 9, 0, Math.PI * 2);
          ctx3.stroke();
          const sTag = "\u8D77" + (fromName ? " \xB7 " + fromName : "");
          const sFont = "600 " + Math.round(13.5 * Math.max(0.85, sc * 0.7)) + 'px "Songti TC","Songti SC",serif';
          ctx3.font = sFont;
          const stw = ctx3.measureText(sTag).width;
          const sbw = stw + 16, sbh = 22;
          const sbx = startPt.x - sbw / 2, sby = startPt.y + 14;
          ctx3.globalAlpha = 0.9;
          ctx3.fillStyle = "rgba(16,22,34,0.82)";
          ctx3.strokeStyle = "rgba(140,175,225,0.8)";
          ctx3.lineWidth = 1;
          ctx3.beginPath();
          ctx3.rect(sbx, sby, sbw, sbh);
          ctx3.fill();
          ctx3.stroke();
          ctx3.globalAlpha = 1;
          ctx3.fillStyle = "rgba(200,222,255,0.98)";
          ctx3.textAlign = "center";
          ctx3.textBaseline = "middle";
          ctx3.fillText(sTag, startPt.x, sby + sbh / 2 + 1);
          ctx3.restore();
          const mid = sm[Math.max(1, Math.floor(sm.length * 0.55))];
          const prev = sm[Math.max(0, Math.floor(sm.length * 0.55) - 1)];
          const ang = Math.atan2(mid.y - prev.y, mid.x - prev.x);
          ctx3.save();
          ctx3.translate(mid.x, mid.y);
          ctx3.rotate(ang);
          ctx3.fillStyle = "rgba(255,238,196,0.95)";
          ctx3.beginPath();
          ctx3.moveTo(9, 0);
          ctx3.lineTo(-9, 6.5);
          ctx3.lineTo(-9, -6.5);
          ctx3.closePath();
          ctx3.fill();
          ctx3.restore();
          const lastP = sel.path[sel.path.length - 1];
          const endPt = this.camera.worldToScreen(lastP.x, lastP.y);
          const pulse = 0.5 + 0.5 * Math.sin(this.time * 3);
          ctx3.save();
          ctx3.globalCompositeOperation = "lighter";
          ctx3.globalAlpha = 0.45 + pulse * 0.3;
          ctx3.strokeStyle = "rgba(255,232,170,0.95)";
          ctx3.lineWidth = 2.4;
          ctx3.beginPath();
          ctx3.arc(endPt.x, endPt.y, 22 + pulse * 7, 0, Math.PI * 2);
          ctx3.stroke();
          ctx3.restore();
          const target = sel.targetCity != null ? this.modelCities.find((c) => c.id === sel.targetCity) : null;
          const label = target ? "\u2192 " + target.name : "\u2192 \u6307\u5B9A\u5730\u9EDE";
          const font = "600 " + Math.round(15 * Math.max(0.85, sc * 0.7)) + 'px "Songti TC","Songti SC",serif';
          ctx3.save();
          ctx3.font = font;
          const tw = ctx3.measureText(label).width;
          const bw = tw + 22, bh = 26;
          const bx = endPt.x - bw / 2, by = endPt.y + 26;
          ctx3.globalAlpha = 0.92;
          ctx3.fillStyle = "rgba(18,12,7,0.82)";
          ctx3.strokeStyle = rgba(sel.accent, 0.85);
          ctx3.lineWidth = 1.2;
          ctx3.beginPath();
          const rr = 5;
          ctx3.moveTo(bx + rr, by);
          ctx3.lineTo(bx + bw - rr, by);
          ctx3.quadraticCurveTo(bx + bw, by, bx + bw, by + rr);
          ctx3.lineTo(bx + bw, by + bh - rr);
          ctx3.quadraticCurveTo(bx + bw, by + bh, bx + bw - rr, by + bh);
          ctx3.lineTo(bx + rr, by + bh);
          ctx3.quadraticCurveTo(bx, by + bh, bx, by + bh - rr);
          ctx3.lineTo(bx, by + rr);
          ctx3.quadraticCurveTo(bx, by, bx + rr, by);
          ctx3.closePath();
          ctx3.fill();
          ctx3.stroke();
          ctx3.globalAlpha = 1;
          ctx3.fillStyle = "rgba(255,240,205,0.98)";
          ctx3.textAlign = "center";
          ctx3.textBaseline = "middle";
          ctx3.fillText(label, endPt.x, by + bh / 2 + 1);
          ctx3.restore();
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
            drawOutlinedText(ctx3, txt, s.x, y, "600 " + Math.round(13 * labelScale) + 'px "PingFang TC","PingFang SC",sans-serif', "#f4e6c4", "rgba(20,12,6,0.9)", 3);
            ctx3.save();
            ctx3.fillStyle = a.color;
            ctx3.beginPath();
            ctx3.arc(s.x - ctx3.measureText(txt).width / 2 - 8 * labelScale, y, 3 * labelScale, 0, Math.PI * 2);
            ctx3.fill();
            ctx3.restore();
          }
          if (a.state === "marching" && cam.zoom > 1.2) {
            drawOutlinedText(ctx3, "\u884C\u8ECD", s.x, y - 15 * labelScale, "500 " + Math.round(9 * labelScale) + 'px "PingFang TC",sans-serif', rgba(a.accent, 0.9), "rgba(20,12,6,0.85)", 2);
          }
        }
      }
      if (this.pathMode) {
        const txt = "\u79FB\u52D5\u8DEF\u7DDA\uFF1A\u9EDE\u64CA\u5730\u5716\u6DFB\u52A0\u8DEF\u5F91 \xB7 Enter \u5B8C\u6210 \xB7 Esc \u53D6\u6D88";
        const font = "500 " + Math.round(13 * labelScale) + 'px "PingFang TC","PingFang SC",sans-serif';
        ctx2.save();
        ctx2.font = font;
        const tw = ctx2.measureText(txt).width;
        const bw = tw + 34, bh = 30;
        const bx = w / 2 - bw / 2, by = h - 54;
        ctx2.globalAlpha = 0.92;
        ctx2.fillStyle = "rgba(20,14,9,0.82)";
        ctx2.strokeStyle = "rgba(216,179,106,0.7)";
        ctx2.lineWidth = 1;
        ctx2.beginPath();
        const r = 4;
        ctx2.moveTo(bx + r, by);
        ctx2.lineTo(bx + bw - r, by);
        ctx2.quadraticCurveTo(bx + bw, by, bx + bw, by + r);
        ctx2.lineTo(bx + bw, by + bh - r);
        ctx2.quadraticCurveTo(bx + bw, by + bh, bx + bw - r, by + bh);
        ctx2.lineTo(bx + r, by + bh);
        ctx2.quadraticCurveTo(bx, by + bh, bx, by + bh - r);
        ctx2.lineTo(bx, by + r);
        ctx2.quadraticCurveTo(bx, by, bx + r, by);
        ctx2.closePath();
        ctx2.fill();
        ctx2.stroke();
        ctx2.fillStyle = "#f0dfb4";
        ctx2.textAlign = "center";
        ctx2.textBaseline = "middle";
        ctx2.fillText(txt, w / 2, by + bh / 2 + 0.5);
        ctx2.restore();
      }
    }
    // ---------------------------------------------------------------- 互動
    onHover(px, py) {
      this.hoverArmy = this.hitTestArmy(px, py);
      this.hoverCity = this.hoverArmy ? null : this.hitTestCity(px, py);
      if (this.pathMode) {
        const wp = this.camera.screenToWorld(px, py);
        this.pathCursor = this.snapWorld(wp.x, wp.y);
      }
      this.canvas.style.cursor = this.hoverCity != null || this.hoverArmy != null || this.pathMode ? "pointer" : "grab";
    }
    onClick(px, py) {
      if (this.pathMode) {
        const wp = this.camera.screenToWorld(px, py);
        const p = this.snapWorld(wp.x, wp.y);
        this.addPathPoint(p.x, p.y);
        return;
      }
      const armyId = this.hitTestArmy(px, py);
      if (armyId != null) {
        this.selectedArmy = armyId;
        this.dispatch("rotk:armyclick", { armyId });
        return;
      }
      const id = this.hitTestCity(px, py);
      if (id != null) {
        this.selectedArmy = null;
        this.dispatch("rotk:cityclick", { cityId: id });
        return;
      }
      this.selectedArmy = null;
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
    /** 地形採樣（x,y 為 0..1000 世界座標）：供水／山／河判斷與行軍尋路使用 */
    terrainAt(x, y) {
      const n = this.nav;
      if (!n) return { water: false, mountain: false, river: false, seaT: 0, mtnT: 0, riverT: 0 };
      const N = n.size;
      const gx = Math.max(0, Math.min(N - 1, Math.floor(x / 1e3 * N)));
      const gy = Math.max(0, Math.min(N - 1, Math.floor(y / 1e3 * N)));
      const i = gy * N + gx;
      const seaT = n.sea[i], mtnT = n.mtn[i], riverT = n.river[i];
      return { water: seaT > 0.5, mountain: mtnT > 0.45, river: riverT > 0.35, seaT, mtnT, riverT };
    }
    /** 行軍尋路成本：海不可通行，山／河提高成本 */
    routeCost(x, y) {
      const t = this.terrainAt(x, y);
      if (t.water) return Infinity;
      return 1 + t.mtnT * 1.45 + t.riverT * 0.95;
    }
    /** 命中部隊棋子（以平滑追蹤中的位置判定） */
    hitTestArmy(px, py) {
      const cam = this.camera;
      const sc = cam.scale;
      const size = 40 * sc;
      let best = null;
      let bestDepth = -Infinity;
      for (const a of this.modelArmies) {
        if (a.state === "destroyed") continue;
        const anim = this.armyAnim.get(a.id) ?? { x: a.x, y: a.y };
        const s = cam.worldToScreen(anim.x, anim.y);
        const cx = s.x;
        const cy = s.y - size * 0.5;
        const half = Math.max(16, size * 0.55);
        if (Math.abs(px - cx) <= half && Math.abs(py - cy) <= half) {
          const depth = cy;
          if (depth > bestDepth) {
            bestDepth = depth;
            best = a.id;
          }
        }
      }
      return best;
    }
    setSelectedArmy(id) {
      this.selectedArmy = id ?? null;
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
    /** 行軍演出：points 為 0..1 歸一化世界座標（起點城 → 目的地）。 */
    playMarch(points, opts) {
      const norm = (points || []).map((p) => ({ x: toWorldUnits(p.x), y: toWorldUnits(p.y) }));
      if (norm.length < 2) return Promise.resolve();
      let len = 0;
      for (let i = 1; i < norm.length; i++) len += Math.hypot(norm[i].x - norm[i - 1].x, norm[i].y - norm[i - 1].y);
      const fc = opts && opts.faction ? this.factionColor(opts.faction) : null;
      const dcolor = fc && fc.color || "#c8a05a";
      const daccent = fc && fc.accent || "#ffe1a8";
      const dur = Math.max(700, Math.min(4200, opts && opts.duration || Math.round(len * 5.2 + 650)));
      return new Promise((resolve) => {
        this.marchFx = { pts: norm, start: this.time, dur, color: dcolor, accent: daccent, armyId: opts && opts.armyId || null, resolve, done: false };
      });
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
    const ctx22 = ctx2d(c);
    ctx22.drawImage(img, 0, 0, w, h);
    try {
      const data = ctx22.getImageData(0, 0, w, h);
      const d = data.data;
      for (let i = 0; i < d.length; i += 4) {
        const lum = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
        d[i] = 26;
        d[i + 1] = 24;
        d[i + 2] = 20;
        d[i + 3] = Math.round(255 * Math.pow(lum, 1.35) * 0.92);
      }
      ctx22.putImageData(data, 0, 0);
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
  function drawTiled(ctx22, tex, x, y, tw, th, w, h) {
    const startX = x % tw;
    const startY = y % th;
    const sx = startX > 0 ? startX - tw : startX;
    const sy = startY > 0 ? startY - th : startY;
    ctx22.save();
    ctx22.beginPath();
    ctx22.rect(0, 0, w, h);
    ctx22.clip();
    for (let px = sx; px < w + tw; px += tw) {
      for (let py = sy; py < h + th; py += th) {
        ctx22.drawImage(tex, px, py, tw, th);
      }
    }
    ctx22.restore();
  }
  function curveBetween(x1, y1, x2, y2, seed) {
    const rnd = mulberry322(seed);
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
    const ctx22 = ctx2d(c);
    try {
      ctx22.filter = "grayscale(0.88) brightness(0.76) contrast(0.92) saturate(0.55)";
    } catch {
    }
    ctx22.drawImage(tex, 0, 0, w, h);
    ctx22.filter = "none";
    return c;
  }
  function buildWaterMaskFromImage(img, store) {
    const sw = 384, sh = Math.max(2, Math.round(384 * (img.naturalHeight ? img.naturalHeight / img.naturalWidth : 0.75)));
    const c = createCanvas(sw, sh);
    const ctx22 = ctx2d(c);
    try {
      ctx22.drawImage(img, 0, 0, sw, sh);
      const data = ctx22.getImageData(0, 0, sw, sh);
      const d = data.data;
      const out = ctx22.createImageData(sw, sh);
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
      ctx22.putImageData(out, 0, 0);
    } catch {
      ctx22.fillStyle = "#000";
      ctx22.fillRect(0, 0, sw, sh);
      store?.toast?.("\u6C34\u9762\u9AD8\u5149\u4E0D\u53EF\u7528", "info", 1200);
    }
    return c;
  }
  function createWorldRenderer(canvas, store) {
    return new WorldRenderer(canvas, store);
  }

  // app/src/render/horseman.ts
  function drawHorseman(ctx3, x, y, o) {
    const s = o.s;
    const t = o.t;
    const g = clamp5(o.gallop, 0, 1);
    const dark = o.dark ?? "#17120e";
    const bodyDark = mixHex(dark, o.color, 0.1);
    const farDark = mixHex(dark, "#000000", 0.38);
    const legCol = mixHex(dark, o.color, 0.05);
    ctx3.save();
    ctx3.globalAlpha *= o.alpha ?? 1;
    ctx3.translate(x, y);
    ctx3.scale(o.facing, 1);
    const shadow = ctx3.createRadialGradient(0, 0, 0, 0, 0, s * 0.82);
    shadow.addColorStop(0, "rgba(6,5,3,0.65)");
    shadow.addColorStop(1, "rgba(6,5,3,0)");
    ctx3.fillStyle = shadow;
    ctx3.beginPath();
    ctx3.ellipse(-s * 0.05, 2, s * 0.8, s * 0.13, 0, 0, Math.PI * 2);
    ctx3.fill();
    const bob = Math.sin(t * (3 + g * 13)) * s * (4e-3 + g * 0.012);
    ctx3.translate(0, bob);
    const swing = g > 0.05 ? Math.sin(t * (3 + g * 13)) : 0.05;
    const swing2 = g > 0.05 ? Math.sin(t * (3 + g * 13) + 2.1) : -0.05;
    const leg = (x0, y0, kneeX, kneeY, hoofX, hoofY, w, col) => {
      ctx3.strokeStyle = col;
      ctx3.lineWidth = w;
      ctx3.lineCap = "round";
      ctx3.lineJoin = "round";
      ctx3.beginPath();
      ctx3.moveTo(x0, y0);
      ctx3.quadraticCurveTo(kneeX, kneeY, hoofX, hoofY);
      ctx3.stroke();
      ctx3.fillStyle = col;
      ctx3.beginPath();
      ctx3.ellipse(hoofX, hoofY - w * 0.1, w * 0.72, w * 0.46, 0, 0, Math.PI * 2);
      ctx3.fill();
    };
    const legW = s * 0.04;
    leg(-s * 0.3, -s * 0.6, -s * (0.4 + swing2 * 0.08), -s * 0.3, -s * (0.36 + swing2 * 0.24), -s * 0.01, legW, farDark);
    leg(s * 0.2, -s * 0.6, s * (0.28 + swing * 0.08), -s * 0.3, s * (0.26 + swing * 0.24) + s * 0.06, -s * 0.01, legW, farDark);
    const tailSway = Math.sin(t * 5.2) * s * 0.04;
    for (let i = 0; i < 5; i++) {
      ctx3.strokeStyle = mixHex(dark, o.color, 0.2 + i * 0.02);
      ctx3.lineWidth = s * (0.028 - i * 45e-4);
      ctx3.lineCap = "round";
      ctx3.beginPath();
      ctx3.moveTo(-s * 0.47, -s * 0.78);
      ctx3.quadraticCurveTo(-s * (0.64 + i * 0.02), -s * (0.76 - i * 0.03) + tailSway, -s * (0.78 + i * 0.05), -s * (0.48 - i * 0.1) + tailSway * 1.6);
      ctx3.stroke();
    }
    const bodyGrad = ctx3.createLinearGradient(0, -s * 0.98, 0, -s * 0.4);
    bodyGrad.addColorStop(0, mixHex(dark, o.color, 0.18));
    bodyGrad.addColorStop(0.5, bodyDark);
    bodyGrad.addColorStop(1, mixHex(dark, "#000000", 0.32));
    ctx3.beginPath();
    ctx3.moveTo(-s * 0.5, -s * 0.62);
    ctx3.bezierCurveTo(-s * 0.55, -s * 0.8, -s * 0.46, -s * 0.92, -s * 0.3, -s * 0.94);
    ctx3.bezierCurveTo(-s * 0.1, -s * 0.97, s * 0.1, -s * 0.95, s * 0.24, -s * 0.88);
    ctx3.bezierCurveTo(s * 0.33, -s * 0.83, s * 0.37, -s * 0.72, s * 0.34, -s * 0.6);
    ctx3.bezierCurveTo(s * 0.29, -s * 0.47, s * 0.1, -s * 0.43, -s * 0.06, -s * 0.45);
    ctx3.bezierCurveTo(-s * 0.26, -s * 0.47, -s * 0.44, -s * 0.51, -s * 0.5, -s * 0.62);
    ctx3.closePath();
    ctx3.fillStyle = bodyGrad;
    ctx3.fill();
    ctx3.beginPath();
    ctx3.moveTo(s * 0.14, -s * 0.84);
    ctx3.bezierCurveTo(s * 0.3, -s * 0.98, s * 0.4, -s * 1.15, s * 0.47, -s * 1.3);
    ctx3.lineTo(s * 0.6, -s * 1.27);
    ctx3.bezierCurveTo(s * 0.56, -s * 1.09, s * 0.46, -s * 0.9, s * 0.33, -s * 0.73);
    ctx3.lineTo(s * 0.24, -s * 0.7);
    ctx3.closePath();
    ctx3.fillStyle = mixHex(dark, o.color, 0.08);
    ctx3.fill();
    ctx3.beginPath();
    ctx3.moveTo(s * 0.46, -s * 1.32);
    ctx3.bezierCurveTo(s * 0.56, -s * 1.36, s * 0.7, -s * 1.3, s * 0.79, -s * 1.17);
    ctx3.lineTo(s * 0.75, -s * 1.09);
    ctx3.bezierCurveTo(s * 0.67, -s * 1.09, s * 0.58, -s * 1.14, s * 0.52, -s * 1.19);
    ctx3.lineTo(s * 0.44, -s * 1.24);
    ctx3.closePath();
    ctx3.fillStyle = mixHex(dark, o.color, 0.06);
    ctx3.fill();
    ctx3.beginPath();
    ctx3.moveTo(s * 0.46, -s * 1.32);
    ctx3.lineTo(s * 0.45, -s * 1.43);
    ctx3.lineTo(s * 0.53, -s * 1.32);
    ctx3.closePath();
    ctx3.fillStyle = mixHex(dark, o.color, 0.12);
    ctx3.fill();
    ctx3.fillStyle = "rgba(255, 204, 126, 0.55)";
    ctx3.beginPath();
    ctx3.arc(s * 0.605, -s * 1.245, s * 0.014, 0, Math.PI * 2);
    ctx3.fill();
    for (let i = 0; i < 7; i++) {
      const k = i / 6;
      const bx = s * (0.17 + k * 0.32);
      const by = -s * (0.88 + k * 0.4);
      ctx3.strokeStyle = mixHex(dark, o.color, 0.24 + i % 2 * 0.06);
      ctx3.lineWidth = s * 0.017;
      ctx3.lineCap = "round";
      ctx3.beginPath();
      ctx3.moveTo(bx, by);
      ctx3.quadraticCurveTo(bx - s * 0.055, by - s * 0.035 + Math.sin(t * 8 + i) * s * 0.01, bx - s * 0.1, by + s * 0.045);
      ctx3.stroke();
    }
    leg(-s * 0.34, -s * 0.6, -s * (0.44 + swing * 0.08), -s * 0.3, -s * (0.4 + swing * 0.26), -s * 0.01, legW * 1.15, legCol);
    leg(s * 0.24, -s * 0.6, s * (0.32 + swing2 * 0.08), -s * 0.3, s * (0.3 + swing2 * 0.26) + s * 0.05, -s * 0.01, legW * 1.15, legCol);
    ctx3.beginPath();
    ctx3.moveTo(s * 0.1, -s * 0.93);
    ctx3.quadraticCurveTo(-s * 0.1, -s * 0.98, -s * 0.3, -s * 0.92);
    ctx3.lineTo(-s * 0.29, -s * 0.63);
    ctx3.quadraticCurveTo(-s * 0.06, -s * 0.58, s * 0.12, -s * 0.64);
    ctx3.closePath();
    const saddle = ctx3.createLinearGradient(0, -s * 0.96, 0, -s * 0.6);
    saddle.addColorStop(0, rgba(o.color, 0.88));
    saddle.addColorStop(1, rgba(o.color, 0.38));
    ctx3.fillStyle = saddle;
    ctx3.fill();
    ctx3.strokeStyle = rgba(o.accent, 0.5);
    ctx3.lineWidth = s * 7e-3;
    ctx3.stroke();
    const lean = 0.08 + g * 0.26;
    ctx3.save();
    ctx3.translate(-s * 0.02, -s * 0.9);
    ctx3.rotate(-lean);
    ctx3.strokeStyle = mixHex(dark, "#000", 0.2);
    ctx3.lineWidth = s * 0.042;
    ctx3.lineCap = "round";
    ctx3.beginPath();
    ctx3.moveTo(-s * 0.01, 0);
    ctx3.quadraticCurveTo(s * 0.1, -s * 0.06, s * 0.14, s * 0.2);
    ctx3.stroke();
    ctx3.strokeStyle = dark;
    ctx3.lineWidth = s * 0.052;
    ctx3.beginPath();
    ctx3.moveTo(s * 0, s * 0.01);
    ctx3.quadraticCurveTo(s * 0.14, -s * 0.06, s * 0.19, s * 0.2);
    ctx3.stroke();
    ctx3.fillStyle = mixHex(dark, o.color, 0.3);
    ctx3.beginPath();
    ctx3.ellipse(s * 0.21, s * 0.21, s * 0.033, s * 0.022, 0.3, 0, Math.PI * 2);
    ctx3.fill();
    ctx3.beginPath();
    ctx3.moveTo(-s * 0.1, s * 0.01);
    ctx3.lineTo(s * 0.09, s * 0.01);
    ctx3.lineTo(s * 0.12, -s * 0.34);
    ctx3.lineTo(-s * 0.03, -s * 0.38);
    ctx3.closePath();
    ctx3.fillStyle = mixHex(dark, o.color, 0.12);
    ctx3.fill();
    ctx3.strokeStyle = rgba(o.accent, 0.42);
    ctx3.lineWidth = s * 0.012;
    ctx3.beginPath();
    ctx3.moveTo(s * 0.08, -s * 0.32);
    ctx3.lineTo(s * 0.05, -s * 0.08);
    ctx3.stroke();
    ctx3.beginPath();
    ctx3.arc(s * 0.035, -s * 0.45, s * 0.062, 0, Math.PI * 2);
    ctx3.fillStyle = dark;
    ctx3.fill();
    ctx3.beginPath();
    ctx3.ellipse(s * 0.035, -s * 0.49, s * 0.082, s * 0.052, 0, Math.PI, Math.PI * 2);
    ctx3.fillStyle = mixHex(dark, o.color, 0.3);
    ctx3.fill();
    ctx3.beginPath();
    ctx3.moveTo(s * 0.035, -s * 0.55);
    ctx3.lineTo(s * 0.02, -s * 0.62);
    ctx3.lineTo(s * 0.05, -s * 0.55);
    ctx3.closePath();
    ctx3.fillStyle = rgba(o.accent, 0.85);
    ctx3.fill();
    ctx3.strokeStyle = rgba(o.accent, 0.92);
    ctx3.lineWidth = s * 0.015;
    ctx3.beginPath();
    ctx3.moveTo(s * 0.02, -s * 0.53);
    ctx3.quadraticCurveTo(-s * 0.06, -s * 0.6, -s * (0.15 + g * 0.08), -s * (0.6 + Math.sin(t * 9) * 0.02));
    ctx3.stroke();
    ctx3.strokeStyle = dark;
    ctx3.lineWidth = s * 0.03;
    ctx3.beginPath();
    ctx3.moveTo(s * 0.1, -s * 0.28);
    ctx3.lineTo(s * 0.22, -s * 0.34);
    ctx3.stroke();
    ctx3.strokeStyle = "rgba(28,20,14,0.8)";
    ctx3.lineWidth = s * 6e-3;
    ctx3.beginPath();
    ctx3.moveTo(s * 0.22, -s * 0.34);
    ctx3.quadraticCurveTo(s * 0.4, -s * 0.46, s * 0.5, -s * 0.4);
    ctx3.stroke();
    const flap = Math.sin(t * 7) * 0.08 + 0.16 + g * 0.36;
    ctx3.beginPath();
    ctx3.moveTo(-s * 0.04, -s * 0.36);
    ctx3.quadraticCurveTo(-s * (0.18 + flap * 0.06), -s * 0.32, -s * (0.3 + flap * 0.16), -s * (0.02 - g * 0.06));
    ctx3.quadraticCurveTo(-s * 0.18, s * 0.05, -s * 0.04, s * 0.01);
    ctx3.closePath();
    const cape = ctx3.createLinearGradient(-s * 0.3, -s * 0.3, 0, 0);
    cape.addColorStop(0, mixHex(dark, o.color, 0.38));
    cape.addColorStop(1, mixHex(dark, o.color, 0.68));
    ctx3.fillStyle = cape;
    ctx3.fill();
    ctx3.strokeStyle = rgba(o.accent, 0.26);
    ctx3.lineWidth = s * 8e-3;
    ctx3.stroke();
    const weapon = o.weapon ?? "spear";
    ctx3.save();
    ctx3.translate(s * 0.2, -s * 0.36);
    ctx3.rotate(-(0.62 + g * 0.42));
    ctx3.strokeStyle = "rgba(30,22,15,0.96)";
    ctx3.lineWidth = s * 0.02;
    ctx3.lineCap = "round";
    ctx3.beginPath();
    ctx3.moveTo(-s * 0.05, s * 0.22);
    ctx3.lineTo(s * 0.02, -s * 1.05);
    ctx3.stroke();
    if (weapon === "glaive") {
      ctx3.beginPath();
      ctx3.moveTo(s * 0.02, -s * 1.03);
      ctx3.quadraticCurveTo(s * 0.16, -s * 1.1, s * 0.12, -s * 1.32);
      ctx3.quadraticCurveTo(s * 0.05, -s * 1.18, -s * 0.02, -s * 1.14);
      ctx3.closePath();
      ctx3.fillStyle = "rgba(212,206,188,0.92)";
      ctx3.fill();
    } else {
      ctx3.beginPath();
      ctx3.moveTo(s * 0.02, -s * 1.07);
      ctx3.lineTo(s * 0.065, -s * 1.24);
      ctx3.lineTo(s * 0.015, -s * 0.97);
      ctx3.lineTo(-s * 0.025, -s * 1.19);
      ctx3.closePath();
      ctx3.fillStyle = "rgba(218,212,194,0.92)";
      ctx3.fill();
      ctx3.strokeStyle = rgba(o.accent, 0.9);
      ctx3.lineWidth = s * 0.013;
      ctx3.beginPath();
      ctx3.moveTo(0, -s * 1.06);
      ctx3.quadraticCurveTo(s * 0.05, -s * 1, s * 0.085, -s * 0.94);
      ctx3.stroke();
    }
    ctx3.restore();
    ctx3.restore();
    const rim = o.rim ?? 0.8;
    if (rim > 0.01) {
      ctx3.save();
      ctx3.globalCompositeOperation = "lighter";
      ctx3.lineCap = "round";
      ctx3.strokeStyle = rgba("#ffd9a4", 0.28 * rim);
      ctx3.lineWidth = s * 0.01;
      ctx3.beginPath();
      ctx3.moveTo(-s * 0.48, -s * 0.72);
      ctx3.bezierCurveTo(-s * 0.46, -s * 0.9, -s * 0.3, -s * 0.945, -s * 0.05, -s * 0.955);
      ctx3.bezierCurveTo(s * 0.12, -s * 0.95, s * 0.22, -s * 0.92, s * 0.28, -s * 0.88);
      ctx3.stroke();
      ctx3.beginPath();
      ctx3.moveTo(s * 0.2, -s * 0.86);
      ctx3.bezierCurveTo(s * 0.32, -s * 1, s * 0.4, -s * 1.16, s * 0.47, -s * 1.31);
      ctx3.bezierCurveTo(s * 0.56, -s * 1.35, s * 0.67, -s * 1.31, s * 0.77, -s * 1.19);
      ctx3.stroke();
      ctx3.beginPath();
      ctx3.moveTo(-s * 0.02, -s * 1.24);
      ctx3.quadraticCurveTo(s * 0.06, -s * 1.36, s * 0.1, -s * 1.4);
      ctx3.stroke();
      ctx3.restore();
    }
    ctx3.restore();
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
      const ctx3 = ctx2d(c);
      ctx3.imageSmoothingEnabled = true;
      ctx3.imageSmoothingQuality = "high";
      ctx3.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
      if (tintAlpha > 0.01 && /^#[0-9a-fA-F]{6}$/.test(color)) {
        ctx3.globalCompositeOperation = "source-atop";
        ctx3.globalAlpha = tintAlpha;
        ctx3.fillStyle = color;
        ctx3.fillRect(0, 0, w, h);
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
      const ctx3 = ctx2d(c);
      ctx3.imageSmoothingEnabled = true;
      ctx3.imageSmoothingQuality = "high";
      ctx3.fillStyle = color;
      ctx3.fillRect(0, 0, w, h);
      ctx3.globalCompositeOperation = "multiply";
      ctx3.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
      ctx3.globalCompositeOperation = "destination-in";
      ctx3.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
      ctx3.globalCompositeOperation = "source-atop";
      ctx3.globalAlpha = Math.max(0.06, 0.3 - dye * 0.22);
      ctx3.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
      ctx3.globalAlpha = 1;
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
    const ctx3 = ctx2d(tex);
    try {
      ctx3.drawImage(img, 0, 0, PREP, PREP);
      const data = ctx3.getImageData(0, 0, PREP, PREP);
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
      ctx3.putImageData(data, 0, 0);
      return { tex, bx: minX, by: minY, bw: maxX - minX + 1, bh: maxY - minY + 1, footX };
    } catch (e) {
      console.warn("[render] \u5175\u7A2E\u7CBE\u9748\u9810\u8655\u7406\u5931\u6557\uFF1A", e);
      return null;
    }
  }

  // app/src/render/battleview.ts
  var BattleViewImpl = class {
    constructor(canvas, store) {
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
      __publicField(this, "rnd", mulberry322(4711));
      __publicField(this, "onResize", () => this.resize());
      this.canvas = canvas;
      this.store = store;
      const ctx3 = canvas.getContext("2d", { alpha: false });
      if (!ctx3) throw new Error("Canvas2D unavailable");
      this.ctx = ctx3;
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
        this.ro.observe(canvas);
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
        const playerFaction2 = this.store.state?.playerFaction ?? "";
        const win = winner !== "" && winner === playerFaction2;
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
      const ctx3 = this.ctx;
      const w = this.cssW, h = this.cssH, dpr = this.dpr;
      ctx3.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx3.globalCompositeOperation = "source-over";
      ctx3.globalAlpha = 1;
      ctx3.fillStyle = "#0b0a08";
      ctx3.fillRect(0, 0, w, h);
      const shakeX = this.shake > 0 ? (this.rnd() - 0.5) * this.shake : 0;
      const shakeY = this.shake > 0 ? (this.rnd() - 0.5) * this.shake : 0;
      const punch = 1 + this.zoomPunch * 0.025;
      ctx3.save();
      ctx3.translate(w / 2 + shakeX, h / 2 + shakeY);
      ctx3.scale(punch, punch);
      ctx3.translate(-w / 2, -h / 2);
      this.drawBackground(ctx3, w, h);
      this.drawArmies(ctx3, w, h);
      this.drawSmokeAndDust(ctx3, w, h);
      this.drawArrows(ctx3);
      this.drawFire(ctx3);
      this.drawForeground(ctx3, w, h);
      this.drawTexts(ctx3);
      ctx3.restore();
      this.drawOverlays(ctx3, w, h);
      if (this.result) this.drawResult(ctx3, w, h);
    }
    drawBackground(ctx3, w, h) {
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
      ctx3.drawImage(tex, dx, dy, dw, dh);
      ctx3.save();
      ctx3.globalCompositeOperation = "screen";
      const g = ctx3.createRadialGradient(w * 0.68, h * 0.1, 0, w * 0.68, h * 0.1, Math.max(w, h) * 0.75);
      g.addColorStop(0, "rgba(255,222,166,0.18)");
      g.addColorStop(0.4, "rgba(255,190,120,0.06)");
      g.addColorStop(1, "rgba(255,170,100,0)");
      ctx3.fillStyle = g;
      ctx3.fillRect(0, 0, w, h);
      ctx3.restore();
      const bg = ctx3.createLinearGradient(0, h * 0.55, 0, h);
      bg.addColorStop(0, "rgba(6,6,5,0)");
      bg.addColorStop(1, "rgba(6,6,5,0.55)");
      ctx3.fillStyle = bg;
      ctx3.fillRect(0, h * 0.55, w, h * 0.45);
    }
    drawArmies(ctx3, w, h) {
      const groundY = h * 0.805;
      const siege = this.terrain === "city";
      const rows = siege ? 2 : 3;
      const atkX = siege ? w * 0.285 : w * 0.245;
      const defX = siege ? w * 0.715 : w * 0.755;
      this.drawFormation(ctx3, atkX, groundY, 1, this.atk, rows, w, h);
      this.drawFormation(ctx3, defX, groundY, -1, this.def, rows, w, h);
    }
    drawFormation(ctx3, cx, groundY, facing, side, rows, w, h) {
      const unitH = Math.max(36, Math.min(h * 0.092, w * 0.064));
      const colGap = unitH * 0.56;
      const rowGap = unitH * 0.72;
      const formation = String(side.formation || "fishscale");
      let frontCols = this.terrain === "city" ? 13 : 15;
      if (formation === "square") frontCols += 1;
      else if (formation === "longsnake") frontCols -= 3;
      else if (formation === "crane") frontCols += 0;
      const formationW = (frontCols - 1) * colGap;
      const rnd = mulberry322(facing > 0 ? 61 : 137);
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
      ctx3.save();
      const bandW = Math.max(formationW * 1.1, unitH * 6);
      const dust = ctx3.createRadialGradient(cx, groundY + unitH * 0.02, 0, cx, groundY + unitH * 0.02, bandW * 0.52);
      dust.addColorStop(0, "rgba(214,196,156,0.16)");
      dust.addColorStop(0.55, "rgba(206,186,146,0.09)");
      dust.addColorStop(1, "rgba(200,180,140,0)");
      ctx3.fillStyle = dust;
      ctx3.beginPath();
      ctx3.ellipse(cx, groundY + unitH * 0.03, bandW * 0.52, unitH * 0.2, 0, 0, Math.PI * 2);
      ctx3.fill();
      ctx3.restore();
      for (const p of list) {
        const shW = p.h * 0.7;
        const shH = p.h * 0.22;
        ctx3.globalAlpha = 0.35;
        ctx3.drawImage(this.shadowTex, p.x - shW / 2, p.y - shH * 0.48, shW, shH);
      }
      ctx3.globalAlpha = 1;
      this.drawPennant(ctx3, cx - facing * formationW * 0.5, groundY - rowGap * 0.15, unitH * 1, side, facing, 0);
      this.drawPennant(ctx3, cx + facing * formationW * 0.5, groundY - rowGap * 0.15, unitH * 1, side, facing, 1);
      list.sort((a, b) => a.y - b.y);
      for (const p of list) {
        if (p.kind === "unit_general_a") continue;
        const depth = rows > 1 ? p.row / (rows - 1) : 1;
        ctx3.globalAlpha = 0.86 + depth * 0.14;
        if (p.kind === "unit_cavalry_a" && !this.units.has("unit_cavalry_a")) {
          drawHorseman(ctx3, p.x, p.y, {
            facing,
            s: p.h * 0.78,
            t: this.time + p.phase,
            gallop: 0,
            color: side.color,
            accent: side.accent,
            rim: 0.9
          });
          ctx3.globalAlpha = 1;
          continue;
        }
        this.drawUnitSprite(ctx3, p.x, p.y, p.h, p.kind, side, facing, p.phase, p.tint);
        ctx3.globalAlpha = 1;
      }
      this.drawGeneral(ctx3, gx, gy, unitH, side, facing);
    }
    /** 程序繪製軍旗：深棕旗杆 + 勢力色飄動旗面 + 8% 暗金斜紋 + 1px 暗紅邊 + 主將姓氏 */
    drawWarBanner(ctx3, x, y, hgt, side, facing, label, seed) {
      const w = hgt * 0.55;
      const top = y - hgt + hgt * 0.05;
      const clothH = hgt * 0.64;
      const sway = Math.sin(this.time * 1.9 + seed * 2.4) * hgt * 0.02;
      ctx3.save();
      ctx3.strokeStyle = "rgba(46,31,19,0.96)";
      ctx3.lineWidth = Math.max(2, hgt * 0.012);
      ctx3.beginPath();
      ctx3.moveTo(x, y);
      ctx3.lineTo(x, y - hgt);
      ctx3.stroke();
      ctx3.fillStyle = "rgba(226,196,128,0.95)";
      ctx3.beginPath();
      ctx3.moveTo(x, y - hgt - hgt * 0.07);
      ctx3.lineTo(x + hgt * 0.018, y - hgt + hgt * 5e-3);
      ctx3.lineTo(x - hgt * 0.018, y - hgt + hgt * 5e-3);
      ctx3.closePath();
      ctx3.fill();
      const cloth = new Path2D();
      cloth.moveTo(x, top);
      cloth.quadraticCurveTo(x + facing * w * 0.55, top + hgt * 0.015 + sway, x + facing * w, top + hgt * 0.075 + sway * 1.2);
      cloth.lineTo(x + facing * w, top + clothH - hgt * 0.045 + sway * 0.8);
      cloth.quadraticCurveTo(x + facing * w * 0.55, top + clothH - hgt * 0.01 + sway * 0.4, x, top + clothH + sway * 0.2);
      cloth.closePath();
      const g = ctx3.createLinearGradient(x, top, x + facing * w, top + clothH);
      g.addColorStop(0, shade(side.color, 0.16));
      g.addColorStop(0.55, side.color);
      g.addColorStop(1, shade(side.color, -0.28));
      ctx3.fillStyle = g;
      ctx3.fill(cloth);
      ctx3.save();
      ctx3.clip(cloth);
      ctx3.globalAlpha = 0.08;
      ctx3.strokeStyle = "#3a2a0c";
      ctx3.lineWidth = Math.max(1, hgt * 0.012);
      for (let i = -6; i < 12; i++) {
        const sx = x - w * 0.2 + i * (w * 0.16);
        ctx3.beginPath();
        ctx3.moveTo(sx, top + clothH);
        ctx3.lineTo(sx + clothH * 0.5, top);
        ctx3.stroke();
      }
      ctx3.restore();
      ctx3.strokeStyle = "rgba(128,36,28,0.88)";
      ctx3.lineWidth = 1.2;
      ctx3.stroke(cloth);
      const fontPx = Math.min(44, Math.max(30, Math.round(hgt * 0.3)));
      ctx3.font = "700 " + fontPx + 'px "Songti TC","Songti SC","Noto Serif TC","STSong",serif';
      ctx3.textAlign = "center";
      ctx3.textBaseline = "middle";
      ctx3.shadowColor = "rgba(0,0,0,0.55)";
      ctx3.shadowBlur = 3;
      ctx3.fillStyle = "rgba(252,244,220,0.94)";
      ctx3.fillText(label, x + facing * w * 0.5, top + clothH * 0.44);
      ctx3.restore();
    }
    /** 程序繪製三角牙旗（陣列兩端的小旗） */
    drawPennant(ctx3, x, y, hgt, side, facing, seed) {
      const sway = Math.sin(this.time * 2.2 + seed * 1.7) * hgt * 0.05;
      ctx3.save();
      ctx3.strokeStyle = "rgba(46,31,19,0.9)";
      ctx3.lineWidth = 2;
      ctx3.beginPath();
      ctx3.moveTo(x, y);
      ctx3.lineTo(x, y - hgt);
      ctx3.stroke();
      ctx3.beginPath();
      ctx3.moveTo(x, y - hgt);
      ctx3.quadraticCurveTo(x + facing * hgt * 0.36, y - hgt * 0.94 + sway, x + facing * hgt * 0.62, y - hgt * 0.72 + sway);
      ctx3.lineTo(x, y - hgt * 0.42);
      ctx3.closePath();
      const g = ctx3.createLinearGradient(x, y - hgt, x + facing * hgt * 0.6, y - hgt * 0.45);
      g.addColorStop(0, shade(side.color, 0.12));
      g.addColorStop(1, shade(side.color, -0.25));
      ctx3.fillStyle = g;
      ctx3.fill();
      ctx3.strokeStyle = "rgba(128,36,28,0.7)";
      ctx3.lineWidth = 1;
      ctx3.stroke();
      ctx3.restore();
    }
    drawUnitSprite(ctx3, x, y, hgt, kind, side, facing, phase, tint) {
      const tex = this.units.get(kind, side.color, hgt, tint);
      const bob = Math.sin(this.time * 2.2 + phase) * 1.7;
      const sway = Math.sin(this.time * 1.55 + phase * 1.3) * 1.1;
      if (tex) {
        ctx3.save();
        ctx3.translate(x + sway, y + bob);
        if (facing < 0) ctx3.scale(-1, 1);
        ctx3.drawImage(tex.c, -tex.foot, -tex.h, tex.w, tex.h);
        ctx3.restore();
        return;
      }
      this.drawSoldierFallback(ctx3, x + sway, y + bob, hgt, side, facing, kind === "unit_archer_a");
    }
    drawSoldierFallback(ctx3, x, y, s, side, facing, archer) {
      const dark = mixHex("#18130f", side.color, 0.12);
      const mid = mixHex("#241b13", side.color, 0.26);
      const rim = rgba("#ffd9a2", 0.38);
      ctx3.save();
      if (archer) {
        ctx3.strokeStyle = "rgba(78,52,30,0.95)";
        ctx3.lineWidth = Math.max(1, s * 0.045);
        ctx3.beginPath();
        ctx3.moveTo(x - facing * s * 0.02, y - s * 1.02);
        ctx3.quadraticCurveTo(x + facing * s * 0.26, y - s * 0.72, x - facing * s * 0.02, y - s * 0.34);
        ctx3.stroke();
        ctx3.strokeStyle = rgba(side.accent, 0.55);
        ctx3.lineWidth = Math.max(0.7, s * 0.016);
        ctx3.beginPath();
        ctx3.moveTo(x - facing * s * 0.02, y - s * 1.02);
        ctx3.lineTo(x - facing * s * 0.02, y - s * 0.34);
        ctx3.stroke();
      } else {
        ctx3.strokeStyle = "rgba(46,34,22,0.95)";
        ctx3.lineWidth = Math.max(1.1, s * 0.038);
        ctx3.lineCap = "round";
        ctx3.beginPath();
        ctx3.moveTo(x + facing * s * 0.2, y - s * 1.3);
        ctx3.lineTo(x - facing * s * 0.1, y - s * 0.02);
        ctx3.stroke();
        ctx3.fillStyle = "rgba(214,210,192,0.92)";
        ctx3.beginPath();
        ctx3.moveTo(x + facing * s * 0.2, y - s * 1.33);
        ctx3.lineTo(x + facing * s * 0.27, y - s * 1.19);
        ctx3.lineTo(x + facing * s * 0.15, y - s * 1.18);
        ctx3.closePath();
        ctx3.fill();
        ctx3.strokeStyle = rgba(side.accent, 0.85);
        ctx3.lineWidth = Math.max(0.8, s * 0.024);
        ctx3.beginPath();
        ctx3.moveTo(x + facing * s * 0.19, y - s * 1.3);
        ctx3.quadraticCurveTo(x + facing * s * 0.1, y - s * 1.24, x + facing * s * 0.02, y - s * 1.18);
        ctx3.stroke();
      }
      ctx3.strokeStyle = dark;
      ctx3.lineWidth = Math.max(1.2, s * 0.075);
      ctx3.lineCap = "round";
      ctx3.beginPath();
      ctx3.moveTo(x - s * 0.06, y - s * 0.34);
      ctx3.lineTo(x - s * 0.1, y - s * 0.02);
      ctx3.moveTo(x + s * 0.06, y - s * 0.34);
      ctx3.lineTo(x + s * 0.11, y - s * 0.02);
      ctx3.stroke();
      ctx3.fillStyle = "rgba(30,22,14,0.95)";
      ctx3.beginPath();
      ctx3.ellipse(x - s * 0.1, y - s * 0.015, s * 0.06, s * 0.028, 0, 0, Math.PI * 2);
      ctx3.ellipse(x + s * 0.11, y - s * 0.015, s * 0.06, s * 0.028, 0, 0, Math.PI * 2);
      ctx3.fill();
      ctx3.beginPath();
      ctx3.moveTo(x - s * 0.155, y - s * 0.32);
      ctx3.lineTo(x + s * 0.155, y - s * 0.32);
      ctx3.lineTo(x + s * 0.115, y - s * 0.74);
      ctx3.lineTo(x - s * 0.115, y - s * 0.76);
      ctx3.closePath();
      ctx3.fillStyle = mid;
      ctx3.fill();
      ctx3.strokeStyle = "rgba(20,14,9,0.55)";
      ctx3.lineWidth = Math.max(0.6, s * 0.012);
      for (let i = 0; i < 3; i++) {
        const yy = y - s * (0.4 + i * 0.11);
        ctx3.beginPath();
        ctx3.moveTo(x - s * 0.14, yy);
        ctx3.lineTo(x + s * 0.14, yy);
        ctx3.stroke();
      }
      ctx3.beginPath();
      ctx3.ellipse(x - s * 0.15, y - s * 0.7, s * 0.06, s * 0.045, -0.5, 0, Math.PI * 2);
      ctx3.ellipse(x + s * 0.15, y - s * 0.7, s * 0.06, s * 0.045, 0.5, 0, Math.PI * 2);
      ctx3.fillStyle = rgba(side.color, 0.72);
      ctx3.fill();
      ctx3.strokeStyle = dark;
      ctx3.lineWidth = Math.max(1, s * 0.05);
      ctx3.beginPath();
      ctx3.moveTo(x + facing * s * 0.13, y - s * 0.66);
      ctx3.lineTo(x + facing * s * 0.2, y - s * 0.46);
      ctx3.stroke();
      ctx3.beginPath();
      ctx3.arc(x, y - s * 0.83, s * 0.085, 0, Math.PI * 2);
      ctx3.fillStyle = "rgba(36,26,18,0.98)";
      ctx3.fill();
      ctx3.beginPath();
      ctx3.ellipse(x, y - s * 0.875, s * 0.105, s * 0.06, 0, Math.PI, Math.PI * 2);
      ctx3.fillStyle = mixHex(dark, side.color, 0.42);
      ctx3.fill();
      ctx3.beginPath();
      ctx3.ellipse(x, y - s * 0.86, s * 0.118, s * 0.03, 0, Math.PI, Math.PI * 2);
      ctx3.fillStyle = "rgba(24,18,12,0.9)";
      ctx3.fill();
      ctx3.strokeStyle = rgba(side.accent, 0.9);
      ctx3.lineWidth = Math.max(1, s * 0.022);
      ctx3.beginPath();
      ctx3.moveTo(x, y - s * 0.94);
      ctx3.quadraticCurveTo(x - facing * s * 0.06, y - s * 1.02, x - facing * s * 0.14, y - s * 1.05);
      ctx3.stroke();
      ctx3.beginPath();
      ctx3.ellipse(x - facing * s * 0.15, y - s * 0.55, s * 0.055, s * 0.12, facing * 0.2, 0, Math.PI * 2);
      ctx3.fillStyle = mixHex(dark, side.color, 0.35);
      ctx3.fill();
      ctx3.strokeStyle = rgba(side.accent, 0.5);
      ctx3.lineWidth = Math.max(0.6, s * 0.014);
      ctx3.stroke();
      ctx3.strokeStyle = rim;
      ctx3.lineWidth = Math.max(0.7, s * 0.018);
      ctx3.beginPath();
      ctx3.moveTo(x - facing * s * 0.115, y - s * 0.76);
      ctx3.lineTo(x - facing * s * 0.15, y - s * 0.34);
      ctx3.stroke();
      ctx3.restore();
    }
    drawGeneral(ctx3, x, y, unitH, side, facing) {
      const hgt = unitH * 2.6;
      ctx3.save();
      ctx3.globalCompositeOperation = "lighter";
      const pulse = 0.55 + 0.45 * Math.sin(this.time * 2.1);
      const aura = ctx3.createRadialGradient(x, y - hgt * 0.34, 0, x, y - hgt * 0.34, hgt * 0.62);
      aura.addColorStop(0, rgba(side.color, 0.2 + pulse * 0.1));
      aura.addColorStop(0.55, rgba(side.color, 0.08 + pulse * 0.04));
      aura.addColorStop(1, rgba(side.color, 0));
      ctx3.globalAlpha = 1;
      ctx3.fillStyle = aura;
      ctx3.fillRect(x - hgt * 0.7, y - hgt * 1.1, hgt * 1.4, hgt * 1.4);
      ctx3.globalAlpha = 0.1 + pulse * 0.06;
      ctx3.drawImage(this.glowTex, x - hgt * 0.45, y - hgt * 0.55, hgt * 0.9, hgt * 0.8);
      ctx3.restore();
      const label = this.generalSurname(side);
      const flagH = Math.min(150, Math.max(110, unitH * 1.75));
      const flagX = this.cssW * (facing > 0 ? 0.18 : 0.82);
      const flagY = y - unitH * 0.18;
      this.drawWarBanner(ctx3, flagX, flagY, flagH, side, -facing, label, 0);
      const tex = this.units.get("unit_general_a", side.color, hgt, 0.22);
      const bob = Math.sin(this.time * 1.7) * 1.8;
      if (tex) {
        ctx3.save();
        ctx3.translate(x, y + bob);
        if (facing < 0) ctx3.scale(-1, 1);
        ctx3.drawImage(tex.c, -tex.foot, -tex.h, tex.w, tex.h);
        ctx3.restore();
      } else {
        drawHorseman(ctx3, x, y + bob, {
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
      drawNamePlaque(ctx3, x, y - hgt * 0.98 - 10, name, {
        scale: clamp5(unitH / 76, 0.9, 1.3),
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
    drawSmokeAndDust(ctx3, w, h) {
      ctx3.save();
      for (const s of this.smoke) {
        const lf = s.life / s.max;
        const a = s.a * (1 - Math.abs(lf - 0.35) * 1.2);
        if (a <= 0) continue;
        ctx3.globalAlpha = clamp5(a, 0, 1);
        const tone2 = s.tone > 0.5 ? "120,104,86" : "150,132,106";
        const g = ctx3.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        g.addColorStop(0, "rgba(" + tone2 + ",0.55)");
        g.addColorStop(0.6, "rgba(" + tone2 + ",0.22)");
        g.addColorStop(1, "rgba(" + tone2 + ",0)");
        ctx3.fillStyle = g;
        ctx3.beginPath();
        ctx3.ellipse(s.x, s.y, s.r, s.r * 0.62, 0, 0, Math.PI * 2);
        ctx3.fill();
      }
      ctx3.globalCompositeOperation = "lighter";
      for (const d of this.dust) {
        const tw = 0.55 + 0.45 * Math.sin(this.time * 2.1 + d.ph);
        ctx3.globalAlpha = d.a * tw * 0.55;
        const r = d.r * 8;
        ctx3.drawImage(this.dustTex, d.x * w - r, d.y * h - r, r * 2, r * 2);
      }
      ctx3.globalCompositeOperation = "source-over";
      for (const e of this.embers) {
        const lf = 1 - e.life / e.max;
        ctx3.globalAlpha = lf * 0.9;
        ctx3.globalCompositeOperation = "lighter";
        ctx3.fillStyle = "rgba(255," + Math.round(120 + 100 * lf) + ",60," + 0.8 * lf + ")";
        ctx3.beginPath();
        ctx3.arc(e.x, e.y, e.r * (0.6 + lf * 0.9), 0, Math.PI * 2);
        ctx3.fill();
      }
      ctx3.globalCompositeOperation = "source-over";
      ctx3.restore();
    }
    drawArrows(ctx3) {
      ctx3.save();
      for (const a of this.arrows) {
        if (a.t < 0) continue;
        const t = clamp5(a.t / a.dur, 0, 1);
        const x = lerp(a.x0, a.x1, t);
        const y = lerp(a.y0, a.y1, t) - Math.sin(t * Math.PI) * a.h;
        const dx = (a.x1 - a.x0) * 0.012;
        const dy = (a.y1 - a.y0) * 0.012 - Math.cos(t * Math.PI) * a.h * 0.03;
        const ang = Math.atan2(dy, dx);
        ctx3.save();
        ctx3.translate(x, y);
        ctx3.rotate(ang);
        ctx3.globalAlpha = 0.85;
        ctx3.strokeStyle = "rgba(44,34,22,0.9)";
        ctx3.lineWidth = 1.3;
        ctx3.beginPath();
        ctx3.moveTo(-14, 0);
        ctx3.lineTo(6, 0);
        ctx3.stroke();
        ctx3.fillStyle = "rgba(214,208,184,0.9)";
        ctx3.beginPath();
        ctx3.moveTo(8, 0);
        ctx3.lineTo(2, -2.4);
        ctx3.lineTo(2, 2.4);
        ctx3.closePath();
        ctx3.fill();
        ctx3.strokeStyle = "rgba(220,200,160,0.6)";
        ctx3.lineWidth = 1;
        ctx3.beginPath();
        ctx3.moveTo(-14, 0);
        ctx3.lineTo(-19, -2);
        ctx3.moveTo(-14, 0);
        ctx3.lineTo(-19, 2);
        ctx3.stroke();
        ctx3.restore();
      }
      ctx3.restore();
    }
    drawFire(ctx3) {
      ctx3.save();
      ctx3.globalCompositeOperation = "lighter";
      for (const f of this.flames) {
        const lf = 1 - f.life / f.max;
        const flick = 0.72 + 0.28 * Math.sin(this.time * 22 + f.seed);
        const r = f.r * (1.1 - lf * 0.3) * flick;
        const g = ctx3.createRadialGradient(f.x, f.y - r * 0.3, 0, f.x, f.y - r * 0.3, r);
        g.addColorStop(0, "rgba(255,238,180," + 0.55 * lf + ")");
        g.addColorStop(0.35, "rgba(255,160,64," + 0.42 * lf + ")");
        g.addColorStop(0.7, "rgba(200,64,24," + 0.2 * lf + ")");
        g.addColorStop(1, "rgba(120,20,8,0)");
        ctx3.fillStyle = g;
        ctx3.beginPath();
        ctx3.ellipse(f.x, f.y - r * 0.2, r * 0.7, r, 0, 0, Math.PI * 2);
        ctx3.fill();
      }
      ctx3.restore();
      if (this.flames.length > 0) {
        const maxA = Math.min(0.22, this.flames.length * 0.03);
        const g2 = this.ctx.createRadialGradient(this.cssW * 0.55, this.cssH * 0.7, 0, this.cssW * 0.55, this.cssH * 0.7, Math.max(this.cssW, this.cssH) * 0.6);
        g2.addColorStop(0, "rgba(255,140,60," + maxA + ")");
        g2.addColorStop(1, "rgba(255,120,40,0)");
        ctx3.save();
        ctx3.globalCompositeOperation = "screen";
        ctx3.fillStyle = g2;
        ctx3.fillRect(0, 0, this.cssW, this.cssH);
        ctx3.restore();
      }
    }
    drawForeground(ctx3, w, h) {
      ctx3.save();
      ctx3.globalAlpha = 0.55;
      const rnd = mulberry322(9182);
      for (let i = 0; i < 60; i++) {
        const x = rnd() * w;
        const y = h * (0.86 + rnd() * 0.16);
        const s = 8 + rnd() * 26;
        ctx3.strokeStyle = "rgba(18,16,10,0.9)";
        ctx3.lineWidth = 1 + rnd() * 2.2;
        ctx3.beginPath();
        ctx3.moveTo(x, y);
        ctx3.quadraticCurveTo(x + (rnd() - 0.5) * s * 0.4, y - s * 0.5, x + (rnd() - 0.5) * s, y - s * 1.3);
        ctx3.stroke();
      }
      ctx3.restore();
    }
    drawTexts(ctx3) {
      for (const t of this.texts) {
        const lf = t.t / t.max;
        const a = lf < 0.15 ? lf / 0.15 : 1 - (lf - 0.15) / 0.85;
        const scale = 1 + Math.sin(Math.min(1, lf * 2.2) * Math.PI) * 0.22;
        ctx3.save();
        ctx3.globalAlpha = clamp5(a, 0, 1);
        const font = "700 " + Math.round(t.size * scale * this.dpr) / this.dpr + 'px "Songti TC","Songti SC","Noto Serif TC",serif';
        drawOutlinedText(ctx3, t.text, t.x, t.y, font, t.color, "rgba(24,10,4,0.92)", 5);
        ctx3.restore();
      }
    }
    drawOverlays(ctx3, w, h) {
      const dpr = this.dpr;
      ctx3.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (this.flash > 0) {
        ctx3.save();
        ctx3.globalCompositeOperation = "screen";
        ctx3.fillStyle = this.flashColor + (this.flash * 0.55).toFixed(3) + ")";
        ctx3.fillRect(0, 0, w, h);
        ctx3.restore();
      }
      ctx3.save();
      ctx3.globalCompositeOperation = "soft-light";
      ctx3.globalAlpha = 0.55;
      const g = ctx3.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "rgba(255,196,120,0.38)");
      g.addColorStop(0.5, "rgba(255,226,180,0.06)");
      g.addColorStop(1, "rgba(18,50,60,0.30)");
      ctx3.fillStyle = g;
      ctx3.fillRect(0, 0, w, h);
      ctx3.restore();
      ctx3.save();
      ctx3.globalCompositeOperation = "source-over";
      const v = ctx3.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.26, w * 0.5, h * 0.5, Math.max(w, h) * 0.74);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(4,5,5,0.66)");
      ctx3.fillStyle = v;
      ctx3.fillRect(0, 0, w, h);
      ctx3.restore();
      ctx3.save();
      ctx3.globalAlpha = 0.045;
      ctx3.globalCompositeOperation = "overlay";
      const pat = ctx3.createPattern(this.grainTex, "repeat");
      if (pat) {
        const ox = this.time * 41 % 256, oy = this.time * 67 % 256;
        ctx3.translate(ox, oy);
        ctx3.fillStyle = pat;
        ctx3.fillRect(-256, -256, w + 512, h + 512);
      }
      ctx3.restore();
    }
    drawResult(ctx3, w, h) {
      const t = this.result;
      const a = clamp5(t.t / 0.8, 0, 1);
      ctx3.save();
      ctx3.globalAlpha = a * 0.55;
      ctx3.fillStyle = "rgba(6,5,4,0.9)";
      ctx3.fillRect(0, 0, w, h);
      ctx3.globalAlpha = a;
      const cy = h * 0.42;
      const bw = Math.min(w * 0.62, 560), bh = h * 0.22;
      const g = ctx3.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2);
      g.addColorStop(0, "rgba(38,26,14,0.94)");
      g.addColorStop(1, "rgba(20,13,8,0.96)");
      ctx3.fillStyle = g;
      ctx3.fillRect(w / 2 - bw / 2, cy - bh / 2, bw, bh);
      ctx3.strokeStyle = t.tone === "win" ? "rgba(240,206,128,0.95)" : "rgba(150,168,186,0.9)";
      ctx3.lineWidth = 2;
      ctx3.strokeRect(w / 2 - bw / 2 + 5, cy - bh / 2 + 5, bw - 10, bh - 10);
      const font = "700 " + Math.round(Math.min(64, h * 0.085)) + 'px "Songti TC","Songti SC","Noto Serif TC",serif';
      drawOutlinedText(ctx3, t.text, w / 2, cy, font, t.tone === "win" ? "#f6e2ae" : "#c8d6e2", "rgba(0,0,0,0.85)", 6);
      ctx3.restore();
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
    const ctx3 = ctx2d(c);
    const img = ctx3.createImageData(size, size);
    const d = img.data;
    const rnd = mulberry322(31337);
    for (let i = 0; i < size * size; i++) {
      const v = Math.floor(128 + (rnd() - 0.5) * 220);
      d[i * 4] = v;
      d[i * 4 + 1] = v;
      d[i * 4 + 2] = v;
      d[i * 4 + 3] = 255;
    }
    ctx3.putImageData(img, 0, 0);
    return c;
  }
  function makeSmokeSprite(size) {
    const c = createCanvas(size, size);
    const ctx3 = ctx2d(c);
    const g = ctx3.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(180,160,130,0.55)");
    g.addColorStop(0.55, "rgba(150,132,106,0.25)");
    g.addColorStop(1, "rgba(150,132,106,0)");
    ctx3.fillStyle = g;
    ctx3.fillRect(0, 0, size, size);
    return c;
  }
  function makeGlowSprite2(size) {
    const c = createCanvas(size, size);
    const ctx3 = ctx2d(c);
    const g = ctx3.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,244,214,0.95)");
    g.addColorStop(0.4, "rgba(255,220,150,0.35)");
    g.addColorStop(1, "rgba(255,190,110,0)");
    ctx3.fillStyle = g;
    ctx3.fillRect(0, 0, size, size);
    return c;
  }
  function createBattleView(canvas, store) {
    return new BattleViewImpl(canvas, store);
  }

  // app/src/render/duelview.ts
  var DuelViewImpl = class {
    constructor(canvas, store) {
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
      __publicField(this, "rnd", mulberry322(8123));
      __publicField(this, "puffs", []);
      __publicField(this, "sparks", []);
      __publicField(this, "lines", []);
      __publicField(this, "onResize", () => this.resize());
      this.canvas = canvas;
      this.store = store;
      const ctx3 = canvas.getContext("2d", { alpha: false });
      if (!ctx3) throw new Error("Canvas2D unavailable");
      this.ctx = ctx3;
      this.units = new UnitBank(store);
      this.grainTex = buildGrain2(256);
      this.dustSprite = makeGlowSprite(48);
      this.resize();
      window.addEventListener("resize", this.onResize);
      if (typeof ResizeObserver !== "undefined") {
        this.ro = new ResizeObserver(() => this.resize());
        this.ro.observe(canvas);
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
        const t = clamp5(this.introT / 1.15, 0, 1);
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
        const t = clamp5(this.phaseT / 0.62, 0, 1);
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
        const t = clamp5(this.phaseT / 0.28, 0, 1);
        this.atk.x = lerp(0.335, 0.322, t);
        this.def.x = lerp(0.665, 0.678, t);
        if (t >= 1) {
          this.phase = "recover";
          this.phaseT = 0;
        }
      } else if (this.phase === "recover") {
        const t = clamp5(this.phaseT / 0.75, 0, 1);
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
      const ctx3 = this.ctx;
      const w = this.cssW, h = this.cssH, dpr = this.dpr;
      ctx3.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx3.globalCompositeOperation = "source-over";
      ctx3.globalAlpha = 1;
      ctx3.fillStyle = "#0a0806";
      ctx3.fillRect(0, 0, w, h);
      const sx = this.shake > 0 ? (this.rnd() - 0.5) * this.shake : 0;
      const sy = this.shake > 0 ? (this.rnd() - 0.5) * this.shake * 0.6 : 0;
      ctx3.save();
      ctx3.translate(w / 2 + sx, h / 2 + sy);
      ctx3.scale(this.zoom, this.zoom);
      ctx3.translate(-w / 2, -h / 2);
      this.drawBackground(ctx3, w, h);
      this.drawSpeedLines(ctx3, w, h);
      this.drawPuffs(ctx3);
      this.drawRider(ctx3, this.atk, w, h, 1);
      this.drawRider(ctx3, this.def, w, h, -1);
      this.drawSparks(ctx3);
      this.drawAtmosphere(ctx3, w, h);
      ctx3.restore();
      this.drawOverlays(ctx3, w, h);
    }
    getBg() {
      if (this.bg) return this.bg;
      const key = "duel_plain";
      const img = this.store.assets?.get?.(key);
      if (!img) console.warn("[render] \u7F3A\u5C11 HD-2D \u8CC7\u7522\uFF1Aduel_plain\uFF0C\u4E00\u9A0E\u8A0E\u80CC\u666F\u4F7F\u7528\u7A0B\u5E8F\u5316\u515C\u5E95");
      this.bg = img ?? buildDuelBackground();
      return this.bg;
    }
    drawBackground(ctx3, w, h) {
      const tex = this.getBg();
      const iw = tex.naturalWidth || tex.width || 1600;
      const ih = tex.naturalHeight || tex.height || 900;
      const zoom = 1.05 + 0.03 * Math.sin(this.time * 0.05);
      const scale = Math.max(w / iw, h / ih) * zoom;
      const dw = iw * scale, dh = ih * scale;
      const panX = Math.sin(this.time * 0.03) * w * 8e-3;
      ctx3.drawImage(tex, (w - dw) / 2 + panX, (h - dh) / 2, dw, dh);
      ctx3.save();
      ctx3.globalCompositeOperation = "screen";
      const g = ctx3.createRadialGradient(w * 0.5, h * 0.42, 0, w * 0.5, h * 0.42, Math.max(w, h) * 0.7);
      g.addColorStop(0, "rgba(255,210,150,0.20)");
      g.addColorStop(0.4, "rgba(255,180,110,0.07)");
      g.addColorStop(1, "rgba(255,160,90,0)");
      ctx3.fillStyle = g;
      ctx3.fillRect(0, 0, w, h);
      ctx3.restore();
    }
    drawSpeedLines(ctx3, w, h) {
      if (this.lines.length === 0) return;
      ctx3.save();
      ctx3.globalCompositeOperation = "screen";
      ctx3.strokeStyle = "rgba(255,240,210,0.5)";
      ctx3.lineCap = "round";
      for (const l of this.lines) {
        ctx3.globalAlpha = l.a * 0.5;
        ctx3.lineWidth = 1.2;
        ctx3.beginPath();
        ctx3.moveTo(l.x, l.y);
        ctx3.lineTo(l.x + l.len, l.y - l.len * 0.06);
        ctx3.stroke();
      }
      ctx3.restore();
    }
    drawPuffs(ctx3) {
      ctx3.save();
      ctx3.globalCompositeOperation = "source-over";
      for (const p of this.puffs) {
        const lf = p.life / p.max;
        ctx3.globalAlpha = p.a * (1 - lf) * 0.9;
        const g = ctx3.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, "rgba(214,190,148,0.7)");
        g.addColorStop(1, "rgba(190,166,124,0)");
        ctx3.fillStyle = g;
        ctx3.beginPath();
        ctx3.ellipse(p.x, p.y, p.r, p.r * 0.66, 0, 0, Math.PI * 2);
        ctx3.fill();
      }
      ctx3.restore();
    }
    drawRider(ctx3, rider, w, h, dirSign) {
      const groundY = h * 0.86;
      const targetH = Math.min(h * 0.31, w * 0.36);
      const x = rider.x * w;
      const charging = this.phase === "charge" || this.phase === "impact";
      const gallop = this.phase === "charge" ? 1 : this.phase === "impact" ? 0.75 : this.phase === "recover" ? 0.45 : 0.06;
      const bob = Math.sin(this.time * 2 + dirSign * 2.3) * 1.8 - (charging ? 2.5 : 0);
      const shW = targetH * 0.62;
      ctx3.save();
      ctx3.globalAlpha = 0.5;
      const sg = ctx3.createRadialGradient(x, groundY, 0, x, groundY, shW * 0.55);
      sg.addColorStop(0, "rgba(10,7,5,0.8)");
      sg.addColorStop(1, "rgba(10,7,5,0)");
      ctx3.fillStyle = sg;
      ctx3.beginPath();
      ctx3.ellipse(x, groundY + 2, shW * 0.55, targetH * 0.055, 0, 0, Math.PI * 2);
      ctx3.fill();
      ctx3.restore();
      if (charging) {
        ctx3.save();
        ctx3.globalCompositeOperation = "screen";
        ctx3.strokeStyle = "rgba(255,238,208,0.32)";
        ctx3.lineCap = "round";
        for (let i = 0; i < 5; i++) {
          const yy = groundY - targetH * (0.1 + i * 0.16);
          const len = targetH * (0.22 + this.rnd() * 0.28) * (1 - i * 0.1);
          ctx3.lineWidth = Math.max(0.8, targetH * 4e-3);
          ctx3.beginPath();
          ctx3.moveTo(x - rider.facing * targetH * (0.18 + i * 0.08), yy);
          ctx3.lineTo(x - rider.facing * (targetH * 0.18 + len), yy);
          ctx3.stroke();
        }
        ctx3.restore();
      }
      const tex = this.units.get("duel_rider_a", rider.color, targetH, 0.07);
      if (tex) {
        const lean = (charging ? 0.035 : 0) * rider.facing;
        ctx3.save();
        ctx3.translate(x, groundY + bob);
        if (rider.facing < 0) ctx3.scale(-1, 1);
        ctx3.rotate(lean);
        ctx3.drawImage(tex.c, -tex.foot, -tex.h, tex.w, tex.h);
        ctx3.restore();
        if (charging) {
          ctx3.save();
          ctx3.globalCompositeOperation = "lighter";
          for (let i = 0; i < 2; i++) {
            const ph = (this.time * 1.9 + i * 0.5) % 1;
            ctx3.globalAlpha = (1 - ph) * 0.28;
            const rr = targetH * (0.06 + ph * 0.14);
            ctx3.drawImage(this.dustSprite, x - rider.facing * targetH * 0.18 - rr, groundY - rr * 0.7, rr * 2, rr * 1.4);
          }
          ctx3.restore();
        }
        return;
      }
      drawHorseman(ctx3, x, groundY + bob, {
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
    drawSparks(ctx3) {
      if (this.sparks.length === 0) return;
      ctx3.save();
      ctx3.globalCompositeOperation = "lighter";
      for (const s of this.sparks) {
        const lf = 1 - s.life / s.max;
        ctx3.globalAlpha = lf;
        ctx3.fillStyle = "rgba(255," + Math.round(180 + 70 * lf) + "," + Math.round(90 + 60 * lf) + ",0.95)";
        ctx3.beginPath();
        ctx3.arc(s.x, s.y, s.r * (0.5 + lf), 0, Math.PI * 2);
        ctx3.fill();
      }
      if (this.flash > 0.05) {
        const g = ctx3.createRadialGradient(this.cssW * 0.5, this.cssH * 0.52, 0, this.cssW * 0.5, this.cssH * 0.52, Math.min(this.cssW, this.cssH) * 0.22);
        g.addColorStop(0, "rgba(255,250,225," + this.flash * 0.9 + ")");
        g.addColorStop(0.3, "rgba(255,220,150," + this.flash * 0.35 + ")");
        g.addColorStop(1, "rgba(255,200,120,0)");
        ctx3.fillStyle = g;
        ctx3.fillRect(0, 0, this.cssW, this.cssH);
      }
      ctx3.restore();
    }
    drawAtmosphere(ctx3, w, h) {
      ctx3.save();
      ctx3.globalCompositeOperation = "lighter";
      for (let i = 0; i < 16; i++) {
        const t = (this.time * 0.06 + i / 16) % 1;
        const x = i * 137.5 % w + Math.sin(this.time * 0.8 + i) * 22;
        const y = h * (0.75 - t * 0.55);
        ctx3.globalAlpha = (1 - t) * 0.35;
        ctx3.fillStyle = "rgba(255,220,160,0.8)";
        ctx3.beginPath();
        ctx3.arc(x, y, 1.2 + i % 3 * 0.6, 0, Math.PI * 2);
        ctx3.fill();
      }
      ctx3.restore();
    }
    drawOverlays(ctx3, w, h) {
      const dpr = this.dpr;
      ctx3.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx3.save();
      ctx3.globalCompositeOperation = "soft-light";
      ctx3.globalAlpha = 0.55;
      const g = ctx3.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "rgba(255,190,110,0.40)");
      g.addColorStop(0.5, "rgba(255,226,180,0.06)");
      g.addColorStop(1, "rgba(18,48,58,0.32)");
      ctx3.fillStyle = g;
      ctx3.fillRect(0, 0, w, h);
      ctx3.restore();
      const v = ctx3.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(5,4,4,0.68)");
      ctx3.fillStyle = v;
      ctx3.fillRect(0, 0, w, h);
      ctx3.save();
      ctx3.globalAlpha = 0.045;
      ctx3.globalCompositeOperation = "overlay";
      const pat = ctx3.createPattern(this.grainTex, "repeat");
      if (pat) {
        ctx3.translate(this.time * 39 % 256, this.time * 63 % 256);
        ctx3.fillStyle = pat;
        ctx3.fillRect(-256, -256, w + 512, h + 512);
      }
      ctx3.restore();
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
    const ctx3 = ctx2d(c);
    const img = ctx3.createImageData(size, size);
    const d = img.data;
    const rnd = mulberry322(2718);
    for (let i = 0; i < size * size; i++) {
      const v = Math.floor(128 + (rnd() - 0.5) * 220);
      d[i * 4] = v;
      d[i * 4 + 1] = v;
      d[i * 4 + 2] = v;
      d[i * 4 + 3] = 255;
    }
    ctx3.putImageData(img, 0, 0);
    return c;
  }
  function createDuelView(canvas, store) {
    return new DuelViewImpl(canvas, store);
  }

  // app/src/ui/battle.ts
  var FORMATIONS2 = [
    { id: "fishscale", name: "\u9B5A\u9C57", desc: "\u524D\u92B3\u5F8C\u5F35\uFF0C\u9A0E\u5175\u7A81\u64CA\u7834\u6575\u4E4B\u9663\u3002\u653B +15% / \u5B88 -5%", atk: 0.15, def: -0.05 },
    { id: "crane", name: "\u9DB4\u7FFC", desc: "\u5DE6\u53F3\u5C55\u958B\uFF0C\u9069\u5408\u5305\u570D\u8207\u9000\u537B\u3002\u653B -5% / \u5B88 +10%", atk: -0.05, def: 0.1 },
    { id: "square", name: "\u65B9\u5713", desc: "\u6700\u5B89\u5B9A\u4E4B\u9663\uFF0C\u5B8C\u5168\u8B77\u885B\u672C\u9663\u3002\u653B -10% / \u5B88 +20%", atk: -0.1, def: 0.2 },
    { id: "crescent", name: "\u5043\u6708", desc: "\u6A6B\u5411\u5C55\u958B\uFF0C\u514B\u5236\u6575\u8ECD\u6B63\u9762\u7A81\u64CA\u3002\u653B +5% / \u5B88 +10%", atk: 0.05, def: 0.1 },
    { id: "longsnake", name: "\u9577\u86C7", desc: "\u7E31\u6DF1\u914D\u7F6E\uFF0C\u5169\u7FFC\u8584\u5F31\u4F46\u6A5F\u52D5\u9748\u6D3B\u3002\u653B +8% / \u5B88 -8%", atk: 0.08, def: -0.08 }
  ];
  var TACTICS2 = [
    { id: "fire", name: "\u706B\u8A08", desc: "\u711A\u71D2\u6575\u9663\uFF0C\u964D\u4F4E\u6575\u5175\u529B\u8207\u58EB\u6C23\u3002", terrains: ["mountain", "forest", "river"] },
    { id: "rockslide", name: "\u843D\u77F3", desc: "\u81EA\u5C71\u5D16\u843D\u77F3\uFF0C\u6575\u9AD4\u529B\u5927\u6E1B\u3002", terrains: ["mountain"] },
    { id: "stonewall", name: "\u6B62\u77F3", desc: "\u5C01\u9396\u6575\u8ECD\u79FB\u52D5\uFF0C\u4F7F\u5176\u7121\u6CD5\u884C\u52D5\u3002", terrains: ["mountain", "forest"] },
    { id: "provoke", name: "\u6311\u767C", desc: "\u6FC0\u6012\u6575\u5C07\uFF0C\u4F7F\u5176\u547D\u4EE4\u4E0D\u53EF\u3002", terrains: ["plain", "mountain", "river", "forest", "city"] },
    { id: "persuade", name: "\u8AAC\u5F97", desc: "\u904A\u8AAC\u6575\u5C07\u5012\u6208\uFF0C\u5FE0\u8AA0\u8D8A\u4F4E\u8D8A\u6613\u6210\u529F\u3002", terrains: ["plain", "mountain", "river", "forest", "city"] },
    { id: "chain", name: "\u9023\u74B0", desc: "\u4EE5\u9435\u9396\u9023\u821F\uFF0C\u5C01\u9396\u6575\u8ECD\u884C\u52D5\u3002", terrains: ["river"] },
    { id: "siege", name: "\u653B\u57CE", desc: "\u653B\u6253\u57CE\u7246\uFF0C\u964D\u4F4E\u6575\u57CE\u9632\u79A6\u7387\u3002", terrains: ["city"] }
  ];
  function createBattleScreen(app) {
    const el2 = document.createElement("section");
    el2.className = "ui-screen battle-screen";
    let battle = null;
    let initialAtk = 1;
    let initialDef = 1;
    let logs = [];
    let autoTimer = null;
    let active = false;
    let finished = false;
    let engineMode = false;
    let battleView = null;
    let viewCanvas = null;
    function getBattle() {
      return battle || app.nav.battle || null;
    }
    function commander(side) {
      const s = getState(app);
      const b = getBattle();
      if (!s || !b) return { name: "\u2014", officer: null, faction: "", color: "#d8b36a" };
      const sideData = b[side];
      const id = sideData.officers[0];
      const o = id != null ? s.officers[id] : null;
      return { name: o?.name || "\u4E3B\u5C07", officer: o, faction: sideData.faction, color: factionColor(app, sideData.faction) };
    }
    function setup() {
      const s = getState(app);
      if (!s) return;
      const api = battleApi(app);
      const live = api.current();
      engineMode = !!live;
      battle = live || app.nav.battle || null;
      if (!battle) return;
      initialAtk = Math.max(1, battle.attacker.troops);
      initialDef = Math.max(1, battle.defender.troops);
      logs = (battle.log || []).map((t) => ({ text: t, tone: "info" }));
      finished = !!battle.finished;
      render();
    }
    function render() {
      const s = getState(app);
      const b = getBattle();
      if (!s || !b) {
        el2.innerHTML = '<div class="battle-empty serif">\u6230\u9B25\u8CC7\u6599\u4E0D\u5B58\u5728\u3002</div>';
        return;
      }
      const atkC = commander("attacker");
      const defC = commander("defender");
      const terrainLabel = { plain: "\u5E73\u5730", mountain: "\u5C71\u5730", river: "\u6CB3\u5DDD", forest: "\u68EE\u6797", city: "\u57CE\u6C60" }[b.terrain] || "\u5E73\u5730";
      const siege = b.terrain === "city";
      const defCity = b.cityId != null ? s.cities[b.cityId] : null;
      el2.innerHTML = `
      <div class="battle-bg ${siege ? "siege" : "field"}"></div>
      <div class="battle-shade"></div>
      <div class="battle-sky"><div class="bs-moon"></div><div class="bs-cloud c1"></div><div class="bs-cloud c2"></div></div>
      <div class="battle-scenery">
        <div class="bs-mountain m1"></div><div class="bs-mountain m2"></div><div class="bs-mountain m3"></div>
        <div class="bs-ground"></div>
        ${siege ? '<div class="bs-castle"><div class="castle-wall"></div><div class="castle-gate"></div><div class="castle-tower l"></div><div class="castle-tower r"></div><div class="castle-flag"></div></div>' : '<div class="bs-trees"><i></i><i></i><i></i><i></i></div>'}
      </div>

      <header class="battle-top">
        <div class="bt-mode"><span class="serif">${siege ? "\u653B\u57CE\u6230" : "\u91CE \u6230"}</span><em>${terrainLabel} \xB7 ${esc(defCity?.name || "")}</em></div>
        <div class="bt-turn"><span>\u7B2C</span><b class="serif">${b.round}</b><span>/ ${b.maxRounds}</span><i></i><em>\u65E5\u6578 ${b.round}</em></div>
        <div class="bt-weather">\u5929\u5019 \xB7 \u6674 <span>\u98A8\u5411 \xB7 \u6771</span></div>
      </header>

      <div class="battle-cmders">
        <div class="bc-card attacker" style="--fc:${atkC.color}">
          <div class="bc-flag">${flagHtml(app, b.attacker.faction)}<b class="serif">${esc(b.attacker.faction)}\u8ECD</b><em>\u653B\u65B9</em></div>
          <div class="bc-main">
            ${portraitHtml(app, atkC.name, 72)}
            <div class="bc-id"><b class="serif">${esc(atkC.name)}</b><small>\u7E3D\u5927\u5C07 \xB7 ${esc(FORMATIONS2.find((f) => f.id === b.attacker.formation)?.name || "")}\u4E4B\u9663</small></div>
          </div>
          <div class="bc-bars">
            <div class="bc-bar"><span>\u5175\u529B</span><div class="bc-track"><i class="atk-troop" style="width:${clamp(b.attacker.troops / initialAtk * 100, 0, 100)}%"></i></div><b class="atk-troops">${fmt2(b.attacker.troops)}</b></div>
            <div class="bc-bar"><span>\u58EB\u6C23</span><div class="bc-track morale"><i class="atk-morale" style="width:${clamp(b.attacker.morale, 0, 100)}%"></i></div><b class="atk-morale-v">${Math.round(b.attacker.morale)}</b></div>
          </div>
        </div>
        <div class="bc-vs serif">\u6230</div>
        <div class="bc-card defender" style="--fc:${defC.color}">
          <div class="bc-flag">${flagHtml(app, b.defender.faction)}<b class="serif">${esc(b.defender.faction)}\u8ECD</b><em>\u5B88\u65B9</em></div>
          <div class="bc-main">
            ${portraitHtml(app, defC.name, 72)}
            <div class="bc-id"><b class="serif">${esc(defC.name)}</b><small>\u7E3D\u5927\u5C07 \xB7 ${esc(FORMATIONS2.find((f) => f.id === b.defender.formation)?.name || "")}\u4E4B\u9663</small></div>
          </div>
          <div class="bc-bars">
            <div class="bc-bar"><span>\u5175\u529B</span><div class="bc-track"><i class="def-troop" style="width:${clamp(b.defender.troops / initialDef * 100, 0, 100)}%"></i></div><b class="def-troops">${fmt2(b.defender.troops)}</b></div>
            <div class="bc-bar"><span>\u58EB\u6C23</span><div class="bc-track morale"><i class="def-morale" style="width:${clamp(b.defender.morale, 0, 100)}%"></i></div><b class="def-morale-v">${Math.round(b.defender.morale)}</b></div>
          </div>
        </div>
      </div>

      <div class="battlefield" id="battlefield"><canvas class="battle-canvas" id="battle-canvas"></canvas>
        <div class="bf-line bf-own-line"></div>
        <div class="bf-line bf-enemy-line"></div>
        <div class="bf-army own" data-side="attacker">
          ${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<span class="unit own-unit u${i}" style="--i:${i}"><i class="unit-flag"></i><i class="unit-body"></i></span>`).join("")}
          <span class="bf-commander own-cmd"><i></i><b class="serif">${esc(atkC.name)}</b></span>
        </div>
        <div class="bf-army enemy" data-side="defender">
          ${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<span class="unit enemy-unit u${i}" style="--i:${i}"><i class="unit-flag"></i><i class="unit-body"></i></span>`).join("")}
          <span class="bf-commander enemy-cmd"><i></i><b class="serif">${esc(defC.name)}</b></span>
        </div>
        <div class="bf-effect" id="bf-effect"></div>
        <div class="bf-caption">${siege ? "\u653B\u57CE\u90E8\u968A\u96F2\u96C6\u57CE\u4E0B\uFF0C\u6230\u9F13\u9707\u5929\u3002" : "\u5169\u8ECD\u5217\u9663\u5C0D\u5CD9\uFF0C\u5875\u571F\u98DB\u63DA\u3002"}</div>
      </div>

      <button class="battle-log-toggle" data-b="log" type="button"><i></i>\u6230 \u5831</button>
      <aside class="battle-log">
        <div class="blog-head"><b class="serif">\u6230 \u5831</b><span>\u5373\u6642</span></div>
        <div class="blog-list" id="battle-log-list">
          ${logs.slice(-16).map((l) => `<div class="blog-row tone-${l.tone || "info"}"><i></i><p>${esc(l.text)}</p></div>`).join("")}
        </div>
      </aside>

      <footer class="battle-commands">
        <button class="bcmd primary" data-b="attack" type="button" ${finished ? "disabled" : ""}><b class="serif">\u7A81 \u64CA</b><span>\u5168\u8ECD\u653B\u64CA</span></button>
        <button class="bcmd" data-b="hold" type="button" ${finished ? "disabled" : ""}><b class="serif">\u56FA \u5B88</b><span>\u539F\u5730\u8FCE\u64CA</span></button>
        <button class="bcmd" data-b="tactics" type="button" ${finished ? "disabled" : ""}><b class="serif">\u8A08 \u7565</b><span>\u4F9D\u5730\u5F62\u65BD\u8A08</span></button>
        <button class="bcmd" data-b="formation" type="button" ${finished ? "disabled" : ""}><b class="serif">\u9663 \u5F62</b><span>${esc(FORMATIONS2.find((f) => f.id === b.attacker.formation)?.name || "")}</span></button>
        <button class="bcmd" data-b="duel" type="button" ${finished ? "disabled" : ""}><b class="serif">\u4E00\u9A0E\u8A0E</b><span>\u4E3B\u5C07\u55AE\u6311</span></button>
        <button class="bcmd" data-b="auto" type="button" ${finished ? "disabled" : ""}><b class="serif">\u81EA\u52D5\u6230\u9B25</b><span>\u4EA4\u7531\u8ECD\u5E2B</span></button>
        <button class="bcmd danger" data-b="retreat" type="button" ${finished ? "disabled" : ""}><b class="serif">\u64A4 \u9000</b><span>\u812B\u96E2\u6230\u5834</span></button>
        <button class="bcmd ghost" data-b="back" type="button">\u8FD4\u56DE</button>
      </footer>

      <div class="battle-result" id="battle-result"></div>
    `;
      bind();
      updateHud();
      ensureBattleView();
      if (finished) showResult();
    }
    function ensureBattleView() {
      const canvas = el2.querySelector("#battle-canvas");
      if (!canvas) return;
      if (viewCanvas === canvas && battleView) {
        battleView.setBattle(battle);
        return;
      }
      battleView?.destroy();
      battleView = null;
      viewCanvas = canvas;
      try {
        battleView = createBattleView(canvas, app.store);
        battleView.setBattle(battle);
      } catch (err) {
        console.warn("[ui] BattleView init failed", err);
        battleView = null;
      }
    }
    function bind() {
      el2.querySelectorAll("[data-b]").forEach((b) => b.addEventListener("click", () => {
        const act = b.dataset.b;
        if (act === "attack") doRound("attack");
        else if (act === "hold") doRound("hold");
        else if (act === "tactics") openTactics();
        else if (act === "formation") openFormation();
        else if (act === "duel") doDuel();
        else if (act === "auto") autoBattle();
        else if (act === "retreat") retreat2();
        else if (act === "log") el2.classList.toggle("log-open");
        else if (act === "back") leave();
      }));
    }
    function addLog3(text, tone2 = "info") {
      logs.push({ text, tone: tone2 });
      const list = el2.querySelector("#battle-log-list");
      if (list) {
        const node = document.createElement("div");
        node.className = "blog-row tone-" + tone2;
        node.innerHTML = `<i></i><p>${esc(text)}</p>`;
        list.appendChild(node);
        list.scrollTop = list.scrollHeight;
        while (list.childElementCount > 24) list.firstElementChild?.remove();
      }
    }
    function updateHud() {
      const b = getBattle();
      if (!b) return;
      const set = (sel, v) => {
        const n = el2.querySelector(sel);
        if (n) n.style.width = clamp(v, 0, 100) + "%";
      };
      set(".atk-troop", b.attacker.troops / initialAtk * 100);
      set(".atk-morale", b.attacker.morale);
      set(".def-troop", b.defender.troops / initialDef * 100);
      set(".def-morale", b.defender.morale);
      const at = el2.querySelector(".atk-troops");
      if (at) at.textContent = fmt2(b.attacker.troops);
      const dt = el2.querySelector(".def-troops");
      if (dt) dt.textContent = fmt2(b.defender.troops);
      const am = el2.querySelector(".atk-morale-v");
      if (am) am.textContent = String(Math.round(b.attacker.morale));
      const dm = el2.querySelector(".def-morale-v");
      if (dm) dm.textContent = String(Math.round(b.defender.morale));
    }
    function floatDamage(side, value) {
      const host = el2.querySelector("#bf-effect");
      if (!host) return;
      const node = document.createElement("div");
      node.className = "dmg-float " + (side === "defender" ? "on-enemy" : "on-own");
      node.textContent = "-" + fmt2(value);
      node.style.left = (side === "defender" ? 58 + Math.random() * 26 : 16 + Math.random() * 26) + "%";
      node.style.top = 34 + Math.random() * 30 + "%";
      host.appendChild(node);
      setTimeout(() => node.remove(), 1200);
    }
    function shake(side) {
      const army = el2.querySelector(".bf-army." + (side === "defender" ? "enemy" : "own"));
      if (!army) return;
      army.classList.add("hit");
      setTimeout(() => army.classList.remove("hit"), 380);
    }
    function doRound(mode) {
      const b = getBattle();
      const s = getState(app);
      if (!b || !s || finished) return;
      if (engineMode) {
        const api = battleApi(app);
        const prevLog = b.log.length;
        const atkBefore = b.defender.troops, defBefore = b.attacker.troops;
        try {
          api.round();
        } catch (err) {
          console.warn(err);
        }
        for (let i = prevLog; i < b.log.length; i++) addLog3(b.log[i], "battle");
        const dmgDef = Math.max(0, atkBefore - b.defender.troops);
        const dmgAtk = Math.max(0, defBefore - b.attacker.troops);
        if (dmgDef) {
          playView({ type: "damage", data: { side: "defender", amount: dmgDef } });
          shake("defender");
        }
        if (dmgAtk) {
          playView({ type: "damage", data: { side: "attacker", amount: dmgAtk } });
          shake("attacker");
        }
        playView({ type: "clash" });
        updateHud();
        const roundEl2 = el2.querySelector(".bt-turn b");
        if (roundEl2) roundEl2.textContent = String(b.round);
        if (b.finished) {
          finishBattle2(b.winner === b.attacker.faction ? "attacker" : "defender");
        }
        return;
      }
      const atkPow = b.attacker.troops * (0.9 + b.attacker.morale / 200) * (1 + (b.attacker.formation === "fishscale" ? 0.15 : b.attacker.formation === "square" ? -0.1 : 0));
      const defPow = b.defender.troops * (0.9 + b.defender.morale / 200) * (1 + (b.defender.formation === "square" ? 0.2 : 0)) * (b.terrain === "city" ? 1.25 : 1);
      const atkDamage = Math.max(40, Math.round(defPow * (mode === "hold" ? 0.04 : 0.065) * (0.6 + Math.random() * 0.7)));
      const defDamage = Math.max(30, Math.round(atkPow * (mode === "hold" ? 0.03 : 0.05) * (0.5 + Math.random() * 0.7)));
      b.defender.troops = Math.max(0, b.defender.troops - atkDamage);
      b.attacker.troops = Math.max(0, b.attacker.troops - defDamage);
      b.attacker.morale = clamp(b.attacker.morale + (mode === "attack" ? 2 : 1), 0, 100);
      b.defender.morale = clamp(b.defender.morale - 3, 0, 100);
      b.round += 1;
      b.log = logs.map((l) => l.text);
      const atkC = commander("attacker"), defC = commander("defender");
      if (mode === "attack") {
        addLog3(`${atkC.name}\u8ECD \u7A81\u64CA\uFF01${defC.name}\u8ECD \u640D\u5931 ${fmt2(atkDamage)} \u5175\u3002`, "battle");
      } else {
        addLog3(`${atkC.name}\u8ECD \u56FA\u5B88\u9663\u5730\uFF0C\u6575\u8ECD\u5F37\u653B\u3002`, "info");
      }
      if (Math.random() < 0.75) addLog3(`${defC.name}\u8ECD \u53CD\u64CA\uFF0C\u6211\u8ECD\u640D\u5931 ${fmt2(defDamage)} \u5175\u3002`, "bad");
      floatDamage("defender", atkDamage);
      floatDamage("attacker", defDamage);
      shake("defender");
      setTimeout(() => shake("attacker"), 120);
      updateHud();
      const roundEl = el2.querySelector(".bt-turn b");
      if (roundEl) roundEl.textContent = String(b.round);
      checkFinish();
    }
    function checkFinish() {
      const b = getBattle();
      if (!b || finished) return;
      const atkRatio = b.attacker.troops / initialAtk;
      const defRatio = b.defender.troops / initialDef;
      if (b.defender.troops <= 0 || defRatio < 0.18 && b.round >= 2) {
        finishBattle2("attacker");
      } else if (b.attacker.troops <= 0 || atkRatio < 0.18 && b.round >= 2) {
        finishBattle2("defender");
      } else if (b.round > b.maxRounds) {
        finishBattle2(atkRatio >= defRatio ? "attacker" : "defender");
      }
    }
    function autoBattle() {
      if (finished) return;
      if (engineMode) {
        addLog3("\u8ECD\u5E2B\u63A5\u638C\u6307\u63EE\uFF0C\u81EA\u52D5\u6230\u9B25\u958B\u59CB\u3002", "info");
        const b = getBattle();
        if (autoTimer) {
          clearInterval(autoTimer);
          autoTimer = null;
          el2.querySelector('[data-b="auto"]')?.classList.remove("running");
          addLog3("\u81EA\u52D5\u6230\u9B25\u505C\u6B62\uFF0C\u6539\u7531\u4E3B\u516C\u6307\u63EE\u3002");
          return;
        }
        const api = battleApi(app);
        const prev = b ? b.log.length : 0;
        try {
          api.auto();
        } catch (err) {
          console.warn(err);
        }
        if (b) for (let i = prev; i < b.log.length; i++) addLog3(b.log[i], "battle");
        playView({ type: "clash" });
        updateHud();
        if (b) {
          if (!b.finished) {
            b.finished = true;
            b.winner = b.attacker.troops >= b.defender.troops ? b.attacker.faction : b.defender.faction;
          }
          finishBattle2(b.winner === b.attacker.faction ? "attacker" : "defender");
        }
        return;
      }
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
        el2.querySelector('[data-b="auto"]')?.classList.remove("running");
        addLog3("\u81EA\u52D5\u6230\u9B25\u505C\u6B62\uFF0C\u6539\u7531\u4E3B\u516C\u6307\u63EE\u3002");
        return;
      }
      addLog3("\u8ECD\u5E2B\u63A5\u638C\u6307\u63EE\uFF0C\u81EA\u52D5\u6230\u9B25\u958B\u59CB\u3002", "info");
      el2.querySelector('[data-b="auto"]')?.classList.add("running");
      autoTimer = window.setInterval(() => {
        if (finished) {
          if (autoTimer) clearInterval(autoTimer);
          autoTimer = null;
          return;
        }
        doRound(Math.random() < 0.7 ? "attack" : "hold");
      }, 900);
    }
    function openFormation() {
      const b = getBattle();
      if (!b) return;
      app.modal.open({
        title: "\u9663 \u5F62 \u9078 \u64C7",
        subtitle: "\u9663\u5F62\u5F71\u97FF\u653B\u64CA\u3001\u9632\u79A6\u8207\u7279\u6B8A\u6548\u679C",
        width: 720,
        body: `<div class="formation-grid">${FORMATIONS2.map((f) => `<button class="formation-card ${b.attacker.formation === f.id ? "active" : ""}" data-form="${f.id}" type="button">
        <span class="fc-mark serif">${esc(f.name.slice(0, 1))}</span>
        <b class="serif">${esc(f.name)}</b>
        <p>${esc(f.desc)}</p>
      </button>`).join("")}</div>`
      });
      app.modal.layer.querySelectorAll("[data-form]").forEach((btn) => btn.addEventListener("click", () => {
        const fid = btn.dataset.form;
        if (engineMode) {
          const msg = battleApi(app).chooseFormation("attacker", fid);
          if (msg) addLog3(msg, "good");
          b.attacker.formation = fid;
        } else {
          b.attacker.formation = fid;
          addLog3(`\u6211\u8ECD\u8B8A\u9663\u70BA\u300C${FORMATIONS2.find((f) => f.id === fid)?.name}\u300D\u3002`, "good");
        }
        app.modal.closeAll();
        render();
      }));
    }
    function openTactics() {
      const b = getBattle();
      if (!b) return;
      const s = getState(app);
      const own = Object.values(s.officers).filter((o) => o.faction === s.playerFaction);
      const strategist = own.find((o) => o.stats.intellect >= 90) || own[0];
      app.modal.open({
        title: "\u8A08 \u7565",
        subtitle: `\u8ECD\u5E2B\uFF1A${esc(strategist?.name || "\u7121")} \xB7 \u5730\u5F62\uFF1A${{ plain: "\u5E73\u5730", mountain: "\u5C71\u5730", river: "\u6CB3\u5DDD", forest: "\u68EE\u6797", city: "\u57CE\u6C60" }[b.terrain]}`,
        width: 760,
        body: `<div class="tactic-grid">${TACTICS2.map((t) => {
          const ok = t.terrains.includes(b.terrain);
          return `<button class="tactic-card ${ok ? "" : "disabled"}" data-tactic="${t.id}" type="button">
          <b class="serif">${esc(t.name)}</b>
          <p>${esc(t.desc)}</p>
          ${ok ? '<span class="tactic-ok">\u53EF\u7528</span>' : '<span class="tactic-no">\u5730\u5F62\u4E0D\u5408</span>'}
        </button>`;
        }).join("")}</div>`
      });
      app.modal.layer.querySelectorAll("[data-tactic]").forEach((btn) => btn.addEventListener("click", () => {
        if (btn.classList.contains("disabled")) return;
        const t = TACTICS2.find((x) => x.id === btn.dataset.tactic);
        if (engineMode) {
          const logs2 = battleApi(app).tactic("attacker", t.id) || [];
          logs2.forEach((l) => addLog3(l, /失敗/.test(l) ? "bad" : "good"));
          playView({ type: "tactic", data: { tactic: t.id, name: t.name } });
          app.modal.closeAll();
          updateHud();
          const bb = getBattle();
          if (bb?.finished) finishBattle2(bb.winner === bb.attacker.faction ? "attacker" : "defender");
          return;
        }
        const power = strategist ? strategist.stats.intellect : 70;
        const success = Math.random() < clamp(power / 160 + (b.terrain === "city" && t.id === "siege" ? 0.2 : 0), 0.2, 0.9);
        if (success) {
          if (t.id === "fire") {
            const d = Math.round(b.defender.troops * 0.12);
            b.defender.troops -= d;
            b.defender.morale = clamp(b.defender.morale - 12, 0, 100);
            addLog3(`\u706B\u8A08\u6210\u529F\uFF01\u6575\u8ECD\u640D\u5931 ${fmt2(d)} \u5175\uFF0C\u58EB\u6C23\u5927\u8DCC\u3002`, "good");
            floatDamage("defender", d);
          } else if (t.id === "rockslide") {
            const d = Math.round(b.defender.troops * 0.1);
            b.defender.troops -= d;
            addLog3(`\u843D\u77F3\u6210\u529F\uFF01\u6575\u8ECD\u6B7B\u50B7 ${fmt2(d)}\u3002`, "good");
            floatDamage("defender", d);
          } else if (t.id === "persuade") {
            addLog3("\u8AAC\u5F97\u6210\u529F\uFF01\u6575\u8ECD\u4E00\u90E8\u5012\u6208\uFF0C\u6575\u8ECD\u58EB\u6C23\u74E6\u89E3\u3002", "good");
            b.defender.morale = clamp(b.defender.morale - 20, 0, 100);
            b.defender.troops = Math.round(b.defender.troops * 0.9);
          } else if (t.id === "siege") {
            addLog3("\u653B\u57CE\u6210\u529F\uFF01\u57CE\u7246\u5D29\u843D\uFF0C\u6575\u8ECD\u9632\u79A6\u5927\u6E1B\u3002", "good");
            b.terrain = "city";
          } else if (t.id === "chain") {
            addLog3("\u9023\u74B0\u6210\u529F\uFF01\u6575\u8ECD\u884C\u52D5\u88AB\u5C01\u9396\u3002", "good");
            b.defender.morale = clamp(b.defender.morale - 10, 0, 100);
          } else if (t.id === "provoke") {
            addLog3("\u6311\u767C\u6210\u529F\uFF01\u6575\u5C07\u6012\u800C\u51FA\u6230\uFF0C\u9663\u5F62\u6563\u4E82\u3002", "good");
            b.defender.morale = clamp(b.defender.morale - 8, 0, 100);
          } else {
            addLog3("\u6B62\u77F3\u6210\u529F\uFF01\u6575\u8ECD\u5BF8\u6B65\u96E3\u884C\u3002", "good");
            b.defender.morale = clamp(b.defender.morale - 6, 0, 100);
          }
        } else {
          addLog3(`${t.name}\u5931\u6557\uFF0C\u6211\u8ECD\u58EB\u6C23\u53D7\u632B\u3002`, "bad");
          b.attacker.morale = clamp(b.attacker.morale - 8, 0, 100);
        }
        app.modal.closeAll();
        updateHud();
        checkFinish();
      }));
    }
    function doDuel() {
      const b = getBattle();
      if (!b) return;
      addLog3("\u6575\u6211\u4E3B\u5C07\u9663\u524D\u55AE\u6311\uFF01");
      if (engineMode) {
        const d = battleApi(app).duelOffer("attacker");
        if (d) {
          app.nav.duel = d;
          app.nav.returnTo = "battle";
          app.go("duel", { returnTo: "battle", duel: d });
          return;
        }
      }
      app.nav.duel = mockDuel(app);
      app.nav.returnTo = "battle";
      app.go("duel", { returnTo: "battle", duel: app.nav.duel });
    }
    function retreat2() {
      confirmDialog2(app, {
        title: "\u64A4 \u9000",
        text: "\u78BA\u5B9A\u812B\u96E2\u6230\u5834\uFF1F\u6211\u8ECD\u5C07\u9000\u56DE\u672C\u570B\u57CE\u6C60\u3002",
        yes: "\u64A4\u9000",
        no: "\u518D\u6230",
        onYes: () => {
          if (engineMode) {
            const msg = battleApi(app).retreat("attacker");
            if (msg) addLog3(msg, "bad");
            const bb = getBattle();
            if (bb) {
              bb.finished = true;
              bb.winner = bb.defender.faction;
            }
            finishBattle2("defender", true);
            return;
          }
          finishBattle2("defender", true);
        }
      });
    }
    function playView(evt) {
      try {
        battleView?.playEvent(evt);
      } catch {
      }
    }
    function finishBattle2(winner, retreated = false) {
      const b = getBattle();
      if (!b || finished) return;
      finished = true;
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
      if (engineMode) {
        try {
          handleGameEvents(app, battleApi(app).settle());
        } catch (err) {
          console.warn(err);
        }
      } else {
        b.finished = true;
        b.winner = winner === "attacker" ? b.attacker.faction : b.defender.faction;
      }
      if (winner === "attacker") addLog3("\u6575\u8ECD\u6F70\u6557\uFF0C\u6211\u8ECD\u5927\u7372\u5168\u52DD\uFF01", "good");
      else addLog3(retreated ? "\u6211\u8ECD\u9CF4\u91D1\u6536\u5175\uFF0C\u812B\u96E2\u6230\u5834\u3002" : "\u6211\u8ECD\u6557\u9000\uFF0C\u6230\u5834\u6B78\u65BC\u6575\u624B\u3002", "bad");
      playView({ type: "result", data: { winner: b.winner } });
      updateHud();
      showResult();
    }
    function showResult() {
      const b = getBattle();
      const s = getState(app);
      if (!b || !s) return;
      const host = el2.querySelector("#battle-result");
      if (!host) return;
      const win = b.winner === b.attacker.faction;
      const atkLoss = Math.max(0, initialAtk - b.attacker.troops);
      const defLoss = Math.max(0, initialDef - b.defender.troops);
      const captured = win ? Object.values(s.officers).filter((o) => o.faction && o.faction !== s.playerFaction && b.defender.officers.includes(o.id)).slice(0, 3) : [];
      const city = b.cityId != null ? s.cities[b.cityId] : null;
      host.innerHTML = `
      <div class="result-panel gold-frame ${win ? "win" : "lose"}">
        <div class="rp-seal serif">${win ? "\u52DD" : "\u6557"}</div>
        <h2 class="serif">${win ? "\u5927 \u7372 \u5168 \u52DD" : "\u6557 \u8D70"}</h2>
        <p class="rp-sub">${win ? "\u6575\u8ECD\u6F70\u6563\uFF0C\u6211\u8ECD\u5A01\u9707\u56DB\u65B9\u3002" : "\u6211\u8ECD\u529B\u6230\u4E0D\u6575\uFF0C\u66AB\u4E14\u9000\u56DE\u3002"}</p>
        <div class="rp-stats">
          <div><span>\u6211\u8ECD\u640D\u5931</span><b class="serif">${fmt2(atkLoss)}</b></div>
          <div><span>\u6575\u8ECD\u640D\u5931</span><b class="serif">${fmt2(defLoss)}</b></div>
          <div><span>\u6B98\u5B58\u5175\u529B</span><b class="serif">${fmt2(b.attacker.troops)}</b></div>
          ${win && city ? `<div><span>\u596A\u53D6\u57CE\u6C60</span><b class="serif">${esc(city.name)}</b></div>` : ""}
          ${win && captured.length ? `<div><span>\u4FD8\u865C\u6B66\u5C07</span><b class="serif">${captured.map((o) => esc(o.name)).join("\u3001")}</b></div>` : ""}
        </div>
        <div class="rp-actions">
          <button class="btn primary" data-rp="back" type="button">\u8FD4\u56DE\u5730\u5716</button>
        </div>
      </div>`;
      host.classList.add("show");
      host.querySelector('[data-rp="back"]')?.addEventListener("click", leave);
    }
    function leave() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
      app.nav.returnTo = "main";
      app.nav.battle = void 0;
      app.go("main");
    }
    window.addEventListener("keydown", (ev) => {
      if (!active || app.modal.depth > 0) return;
      if (ev.key === "Escape") {
        if (!finished) retreat2();
        else leave();
      }
    });
    return {
      el: el2,
      show() {
        active = true;
        finished = false;
        setup();
      },
      hide() {
        active = false;
        if (autoTimer) {
          clearInterval(autoTimer);
          autoTimer = null;
        }
        try {
          battleView?.destroy();
        } catch {
        }
        battleView = null;
        viewCanvas = null;
      },
      refresh() {
        const st = getState(app);
        if (active && st) {
        }
      }
    };
  }

  // app/src/ui/duel.ts
  var STRIKE_LABEL = { high: "\u4E0A\u6BB5", mid: "\u4E2D\u6BB5", low: "\u4E0B\u6BB5" };
  function createDuelScreen(app) {
    const el2 = document.createElement("section");
    el2.className = "ui-screen duel-screen";
    let duel = null;
    let maxA = 100, maxD = 100;
    let log = [];
    let finished = false;
    let manual = true;
    let active = false;
    let busy2 = false;
    let engineMode = false;
    let duelView = null;
    let viewCanvas = null;
    function getDuel() {
      return app.nav.duel || duel;
    }
    function s() {
      return getState(app);
    }
    function officerOf(id) {
      return s().officers[id];
    }
    function setup() {
      const api = duelApi(app);
      const live = api.current();
      engineMode = !!live;
      const cur = live || app.nav.duel;
      duel = cur ? live || JSON.parse(JSON.stringify(cur)) : null;
      if (!duel) return;
      maxA = Math.max(1, duel.attackerHp);
      maxD = Math.max(1, duel.defenderHp);
      log = (duel.log || []).slice();
      finished = !!duel.finished;
      manual = duel.manual !== false;
      render();
    }
    function render() {
      const d = getDuel();
      const st = s();
      if (!d || !st) {
        el2.innerHTML = '<div class="battle-empty serif">\u4E00\u9A0E\u8A0E\u8CC7\u6599\u4E0D\u5B58\u5728\u3002</div>';
        return;
      }
      const a = st.officers[d.attackerOfficer];
      const b = st.officers[d.defenderOfficer];
      if (!a || !b) {
        el2.innerHTML = '<div class="battle-empty serif">\u6B66\u5C07\u8CC7\u6599\u4E0D\u5B58\u5728\u3002</div>';
        return;
      }
      const bg = bgStyle(app, "duel_plain");
      el2.innerHTML = `
      <canvas class="duel-canvas" id="duel-canvas"></canvas>
      <div class="duel-bg ${bg ? "" : "duel-bg-fallback"}" ${bg}></div>
      <div class="duel-sun"></div>
      <div class="duel-mountain m1"></div><div class="duel-mountain m2"></div>
      <div class="duel-dust"></div>
      <header class="duel-top">
        <div class="duel-mode"><span class="serif">\u4E00 \u9A0E \u8A0E</span><em>${manual ? "\u624B\u52D5" : "\u81EA\u52D5"}\u6A21\u5F0F</em></div>
        <div class="duel-round serif">\u7B2C <b>${d.round}</b> \u5408</div>
        <button class="duel-mode-toggle" data-act="toggleMode" type="button">\u5207\u63DB\u70BA${manual ? "\u81EA\u52D5" : "\u624B\u52D5"}</button>
      </header>

      <div class="duel-arena">
        <div class="duel-side left" style="--fc:${factionColor(app, a.faction)}">
          <div class="ds-hp">
            <div class="ds-name">${flagHtml(app, a.faction)}<b class="serif">${esc(a.name)}</b><small>\u6B66\u529B ${a.stats.might} \xB7 ${esc(a.weapon)}</small></div>
            <div class="ds-bar"><i class="ds-fill a-fill" style="width:${clamp(d.attackerHp / maxA * 100, 0, 100)}%"></i><span class="a-hp">${Math.round(d.attackerHp)}</span></div>
          </div>
          <div class="duel-fighter left-fighter" id="fighter-a">
            <div class="fighter-glow"></div>
            ${portraitHtml(app, a.name, 230, "duel-portrait pt-xl")}
            <div class="fighter-base"></div>
            <div class="fighter-weapon left-weapon"></div>
          </div>
          <div class="ds-info"><span>\u9AD4\u529B</span><b class="serif">${Math.round(d.attackerHp)} / ${maxA}</b></div>
        </div>

        <div class="duel-center">
          <div class="duel-vs serif">VS</div>
          <div class="duel-lines"></div>
          <div class="duel-msgbox"><p class="serif" id="duel-msg">${esc(log[log.length - 1] || "\u5169\u5C07\u7B56\u99AC\u5C0D\u5CD9\uFF0C\u6BBA\u6C23\u9A30\u9A30\u3002")}</p></div>
        </div>

        <div class="duel-side right" style="--fc:${factionColor(app, b.faction)}">
          <div class="ds-hp">
            <div class="ds-name">${flagHtml(app, b.faction)}<b class="serif">${esc(b.name)}</b><small>\u6B66\u529B ${b.stats.might} \xB7 ${esc(b.weapon)}</small></div>
            <div class="ds-bar"><i class="ds-fill d-fill" style="width:${clamp(d.defenderHp / maxD * 100, 0, 100)}%"></i><span class="d-hp">${Math.round(d.defenderHp)}</span></div>
          </div>
          <div class="duel-fighter right-fighter" id="fighter-b">
            <div class="fighter-glow"></div>
            ${portraitHtml(app, b.name, 230, "duel-portrait pt-xl")}
            <div class="fighter-base"></div>
            <div class="fighter-weapon right-weapon"></div>
          </div>
          <div class="ds-info"><span>\u9AD4\u529B</span><b class="serif">${Math.round(d.defenderHp)} / ${maxD}</b></div>
        </div>
      </div>

      <div class="duel-battlefield"><div class="duel-ground"></div><div class="duel-sparks" id="duel-sparks"></div></div>

      <footer class="duel-controls">
        <div class="duel-attacks">
          <button class="dbtn high" data-strike="high" type="button" ${finished ? "disabled" : ""}><b class="serif">\u4E0A \u6BB5</b><span>\u653B\u64CA\u4E0A\u90E8</span></button>
          <button class="dbtn mid" data-strike="mid" type="button" ${finished ? "disabled" : ""}><b class="serif">\u4E2D \u6BB5</b><span>\u653B\u64CA\u4E2D\u90E8</span></button>
          <button class="dbtn low" data-strike="low" type="button" ${finished ? "disabled" : ""}><b class="serif">\u4E0B \u6BB5</b><span>\u653B\u64CA\u4E0B\u90E8</span></button>
        </div>
        <div class="duel-commands">
          <button class="dbtn ghost" data-dcmd="guard" type="button" ${finished ? "disabled" : ""}><b>\u9632 \u79A6</b></button>
          <button class="dbtn ghost" data-dcmd="persuade" type="button" ${finished ? "disabled" : ""}><b>\u8AAC \u5F97</b></button>
          <button class="dbtn ghost" data-dcmd="taunt" type="button" ${finished ? "disabled" : ""}><b>\u7F75 \u8072</b></button>
          <button class="dbtn ghost" data-dcmd="surrender" type="button" ${finished ? "disabled" : ""}><b>\u6295 \u964D</b></button>
          <button class="dbtn danger" data-dcmd="retreat" type="button" ${finished ? "disabled" : ""}><b>\u9000 \u537B</b></button>
          <button class="dbtn auto" data-dcmd="auto" type="button" ${finished ? "disabled" : ""}><b>\u81EA\u52D5\u5C0D\u6C7A</b></button>
        </div>
        <div class="duel-log">
          ${log.slice(-4).map((l) => `<p>${esc(l)}</p>`).join("")}
        </div>
      </footer>

      <div class="duel-result" id="duel-result"></div>
    `;
      bind();
      ensureDuelView();
      if (finished) showResult();
    }
    function ensureDuelView() {
      const canvas = el2.querySelector("#duel-canvas");
      if (!canvas) return;
      if (viewCanvas === canvas && duelView) {
        duelView.setDuel(duel);
        return;
      }
      duelView?.destroy();
      duelView = null;
      viewCanvas = canvas;
      try {
        duelView = createDuelView(canvas, app.store);
        duelView.setDuel(duel);
      } catch (err) {
        console.warn("[ui] DuelView init failed", err);
        duelView = null;
      }
    }
    function playView(evt) {
      try {
        duelView?.playEvent?.(evt);
      } catch {
      }
    }
    function bind() {
      el2.querySelectorAll("[data-strike]").forEach((b) => b.addEventListener("click", () => strike(b.dataset.strike)));
      el2.querySelectorAll("[data-dcmd]").forEach((b) => b.addEventListener("click", () => {
        const cmd = b.dataset.dcmd;
        if (cmd === "guard") guard();
        else if (cmd === "auto") autoDuel();
        else if (cmd === "retreat") retreat2();
        else if (cmd === "surrender") surrender();
        else if (cmd === "persuade") persuade();
        else if (cmd === "taunt") taunt();
      }));
      el2.querySelectorAll('[data-act="toggleMode"]').forEach((b) => b.addEventListener("click", () => {
        manual = !manual;
        const d = getDuel();
        if (d) d.manual = manual;
        addLog3(manual ? "\u6539\u70BA\u624B\u52D5\u5C0D\u6C7A\uFF1A\u8ACB\u9078\u64C7\u4E0A\u3001\u4E2D\u3001\u4E0B\u6BB5\u653B\u64CA\u3002" : "\u6539\u70BA\u81EA\u52D5\u5C0D\u6C7A\uFF1A\u5169\u5C07\u4EE5\u80FD\u529B\u503C\u4E00\u6C7A\u52DD\u8CA0\u3002");
        render();
      }));
    }
    function addLog3(text) {
      log.push(text);
      const msg = el2.querySelector("#duel-msg");
      if (msg) msg.textContent = text;
      const logEl = el2.querySelector(".duel-log");
      if (logEl) {
        logEl.innerHTML = log.slice(-4).map((l) => `<p>${esc(l)}</p>`).join("");
      }
    }
    function animate(cls, side) {
      const fighter = el2.querySelector("#fighter-" + (side === "left" ? "a" : "b"));
      if (!fighter) return;
      fighter.classList.add(cls);
      setTimeout(() => fighter.classList.remove(cls), 500);
    }
    function sparks() {
      const host = el2.querySelector("#duel-sparks");
      if (!host) return;
      host.innerHTML = "";
      for (let i = 0; i < 10; i++) {
        const p = document.createElement("i");
        p.style.left = 40 + Math.random() * 20 + "%";
        p.style.top = 30 + Math.random() * 30 + "%";
        p.style.animationDelay = Math.random() * 0.18 + "s";
        host.appendChild(p);
      }
      setTimeout(() => {
        host.innerHTML = "";
      }, 700);
    }
    function hpUpdate() {
      const d = getDuel();
      if (!d) return;
      const af = el2.querySelector(".a-fill");
      if (af) af.style.width = clamp(d.attackerHp / maxA * 100, 0, 100) + "%";
      const df = el2.querySelector(".d-fill");
      if (df) df.style.width = clamp(d.defenderHp / maxD * 100, 0, 100) + "%";
      const ah = el2.querySelector(".a-hp");
      if (ah) ah.textContent = String(Math.round(d.attackerHp));
      const dh = el2.querySelector(".d-hp");
      if (dh) dh.textContent = String(Math.round(d.defenderHp));
    }
    function strike(kind) {
      const d = getDuel();
      const st = s();
      if (!d || !st || finished || busy2) return;
      busy2 = true;
      const a = st.officers[d.attackerOfficer], b = st.officers[d.defenderOfficer];
      if (engineMode) {
        const level = kind === "high" ? 0 : kind === "low" ? 2 : 1;
        animate("lunge", "left");
        playView({ type: "clash" });
        setTimeout(() => {
          const res = duelApi(app).choose(level);
          if (res) {
            res.log.forEach((l) => addLog3(l));
            if (/命中|受傷|-d/.test(res.log.join(""))) {
              playView({ type: "damage" });
              sparks();
              animate("hurt", "right");
            }
          }
          const dd = getDuel();
          if (dd) {
            dd.round += 1;
            hpUpdate();
            const roundEl = el2.querySelector(".duel-round b");
            if (roundEl) roundEl.textContent = String(dd.round);
            if (dd.finished || res?.finished) {
              const winner = dd.winner === dd.attackerOfficer ? "attacker" : "defender";
              finish(winner, "ko");
            }
          }
          busy2 = false;
        }, 300);
        return;
      }
      const dmgBase = 8 + a.stats.might * 0.12 + Math.random() * 10;
      const defRoll = Math.random();
      const defHigh = b.stats.might / 160;
      animate("lunge", "left");
      setTimeout(() => {
        if (defRoll < defHigh * 0.55) {
          addLog3(`${b.name} \u64CB\u4E0B\u4E86${STRIKE_LABEL[kind]}\u653B\u64CA\uFF01`);
          animate("guard-hit", "right");
        } else {
          const dmg = Math.round(dmgBase * (kind === "high" ? 1.15 : kind === "low" ? 0.9 : 1));
          d.defenderHp = Math.max(0, d.defenderHp - dmg);
          addLog3(`${a.name} \u7684${STRIKE_LABEL[kind]}\u653B\u64CA\u547D\u4E2D\uFF01${b.name} \u9AD4\u529B -${dmg}\u3002`);
          animate("hurt", "right");
          sparks();
          const host = el2.querySelector("#duel-sparks");
          const num = document.createElement("b");
          num.className = "duel-dmg";
          num.textContent = "-" + dmg;
          num.style.left = "72%";
          num.style.top = "36%";
          host?.appendChild(num);
        }
        hpUpdate();
        d.round += 1;
        const roundEl = el2.querySelector(".duel-round b");
        if (roundEl) roundEl.textContent = String(d.round);
        setTimeout(() => {
          if (d.defenderHp <= 0) {
            finish("attacker");
            busy2 = false;
            return;
          }
          const counter = Math.random() < clamp(b.stats.might / 220, 0.15, 0.7);
          if (counter) {
            const dmg = Math.round(6 + b.stats.might * 0.09 + Math.random() * 8);
            d.attackerHp = Math.max(0, d.attackerHp - dmg);
            addLog3(`${b.name} \u53CD\u64CA\uFF01${a.name} \u9AD4\u529B -${dmg}\u3002`);
            animate("hurt", "left");
            hpUpdate();
            if (d.attackerHp <= 0) {
              finish("defender");
              busy2 = false;
              return;
            }
          }
          if (d.round > 12) {
            finish(d.attackerHp >= d.defenderHp ? "attacker" : "defender");
          }
          busy2 = false;
        }, 320);
      }, 260);
    }
    function guard() {
      const d = getDuel();
      if (!d || finished) return;
      addLog3("\u6211\u5C07\u63A1\u53D6\u5B88\u52E2\uFF0C\u975C\u5F85\u6575\u5C07\u9732\u51FA\u7834\u7DBB\u3002");
      animate("guard", "left");
      d.round += 1;
      const heal = 2 + Math.round(Math.random() * 4);
      d.attackerHp = Math.min(maxA, d.attackerHp + heal);
      hpUpdate();
    }
    function autoDuel() {
      const d = getDuel();
      if (!d || finished) return;
      if (engineMode) {
        addLog3("\u81EA\u52D5\u5C0D\u6C7A\u958B\u59CB\u3002");
        playView({ type: "clash" });
        setTimeout(() => {
          try {
            duelApi(app).auto();
          } catch (err) {
            console.warn(err);
          }
          const dd = getDuel();
          if (!dd) return;
          (dd.log || []).slice(-8).forEach((l) => {
            if (log[log.length - 1] !== l) addLog3(l);
          });
          dd.round += 1;
          hpUpdate();
          const winner = dd.winner === dd.attackerOfficer ? "attacker" : "defender";
          if (!dd.finished) {
            dd.finished = true;
            dd.winner = dd.attackerHp >= dd.defenderHp ? dd.attackerOfficer : dd.defenderOfficer;
          }
          finish(winner, "ko");
        }, 350);
        return;
      }
      let guardCount = 0;
      const tick = () => {
        if (finished) return;
        if (guardCount++ > 20) {
          finish(d.attackerHp >= d.defenderHp ? "attacker" : "defender");
          return;
        }
        const a = s().officers[d.attackerOfficer], b = s().officers[d.defenderOfficer];
        const roll = a.stats.might + a.stamina * 0.3 + Math.random() * 30 - (b.stats.might + b.stamina * 0.3 + Math.random() * 30);
        const dmg = Math.max(3, Math.round(Math.abs(roll) * 0.45));
        if (roll > 0) {
          d.defenderHp = Math.max(0, d.defenderHp - dmg);
          addLog3(`${a.name} \u6293\u4F4F\u7834\u7DBB\uFF0C${b.name} \u9AD4\u529B -${dmg}\u3002`);
          animate("lunge", "left");
          animate("hurt", "right");
        } else {
          d.attackerHp = Math.max(0, d.attackerHp - dmg);
          addLog3(`${b.name} \u53CD\u5B88\u70BA\u653B\uFF0C${a.name} \u9AD4\u529B -${dmg}\u3002`);
          animate("lunge", "right");
          animate("hurt", "left");
        }
        d.round += 1;
        hpUpdate();
        if (d.defenderHp <= 0) {
          finish("attacker");
          return;
        }
        if (d.attackerHp <= 0) {
          finish("defender");
          return;
        }
        if (d.round > 10) {
          finish(d.attackerHp >= d.defenderHp ? "attacker" : "defender");
          return;
        }
        setTimeout(tick, 620);
      };
      addLog3("\u81EA\u52D5\u5C0D\u6C7A\u958B\u59CB\u3002");
      setTimeout(tick, 400);
    }
    function persuade() {
      const d = getDuel();
      const st = s();
      if (!d || !st || finished) return;
      const a = st.officers[d.attackerOfficer], b = st.officers[d.defenderOfficer];
      const success = Math.random() < clamp(a.stats.intellect / 260 + a.stats.virtue / 400, 0.05, 0.5);
      if (success) {
        addLog3(`${a.name} \u4EE5\u8A00\u8A9E\u52D5\u4E4B\uFF0C${b.name} \u5FC3\u795E\u52D5\u6416\uFF0C\u9858\u964D\uFF01`);
        d.defenderHp = 0;
        finish("attacker", "capture");
      } else {
        addLog3(`${b.name} \u5927\u559D\uFF1A\u300C\u4F11\u60F3\uFF01\u300D\u8AAC\u5F97\u5931\u6557\u3002`);
        d.attackerHp = Math.max(0, d.attackerHp - 4);
        hpUpdate();
      }
    }
    function taunt() {
      const d = getDuel();
      const st = s();
      if (!d || !st || finished) return;
      const b = st.officers[d.defenderOfficer];
      addLog3(`${b.name} \u88AB\u6FC0\u6012\uFF0C\u653B\u52E2\u66F4\u6025\uFF01`);
      animate("rage", "right");
    }
    function surrender() {
      confirmDialog(app, { title: "\u6295\u964D", text: "\u78BA\u5B9A\u5411\u6575\u5C07\u6295\u964D\uFF1F\u6211\u5C07\u6210\u70BA\u4FD8\u865C\u3002", yes: "\u6295\u964D", onYes: () => finish("defender", "capture") });
    }
    function retreat2() {
      confirmDialog(app, { title: "\u9000\u537B", text: "\u812B\u96E2\u4E00\u9A0E\u8A0E\uFF0C\u8FD4\u56DE\u90E8\u968A\u6230\uFF1F\uFF08\u58EB\u6C23\u5C07\u4E0B\u964D\uFF09", yes: "\u9000\u537B", onYes: () => {
        addLog3("\u6211\u5C07\u64A5\u99AC\u56DE\u9663\uFF0C\u9000\u51FA\u55AE\u6311\u3002");
        app.nav.returnTo = app.nav.returnTo === "battle" ? "battle" : "main";
        app.go(app.nav.returnTo || "main");
      } });
    }
    function finish(winner, mode = "ko") {
      const d = getDuel();
      const st = s();
      if (!d || !st) return;
      finished = true;
      d.finished = true;
      if (engineMode) {
        try {
          duelApi(app).settle();
        } catch (err) {
          console.warn(err);
        }
      }
      if (!d.winner) d.winner = winner === "attacker" ? d.attackerOfficer : d.defenderOfficer;
      const win = d.winner === d.attackerOfficer || winner === "attacker";
      playView({ type: "result", data: { winner: d.winner } });
      const a = st.officers[d.attackerOfficer], b = st.officers[d.defenderOfficer];
      addLog3(win ? `${a.name} \u4E00\u64CA\u5B9A\u52DD\u8CA0\uFF0C${b.name} \u843D\u6557\uFF01` : `${a.name} \u529B\u7AED\u6557\u5317\u2026\u2026`);
      showResult(win, mode, a, b);
    }
    function showResult(win, mode, a, b) {
      const host = el2.querySelector("#duel-result");
      if (!host) return;
      host.innerHTML = `
      <div class="duel-result-panel gold-frame ${win ? "win" : "lose"}">
        <div class="dr-seal serif">${win ? "\u52DD" : "\u6557"}</div>
        <h2 class="serif">${win ? "\u55AE \u6311 \u52DD \u5229" : "\u55AE \u6311 \u6557 \u5317"}</h2>
        <p class="dr-msg serif">${win ? mode === "capture" ? `${esc(b.name)} \u9858\u964D\uFF0C\u6210\u70BA\u6211\u8ECD\u4FD8\u865C\u3002` : `${esc(a.name)} \u529B\u632B ${esc(b.name)}\uFF0C\u6575\u8ECD\u58EB\u6C23\u5927\u632B\u3002` : `${esc(a.name)} \u70BA ${esc(b.name)} \u6240\u6557\uFF0C\u6211\u8ECD\u58EB\u6C23\u4F4E\u843D\u3002`}</p>
        <div class="dr-stats">
          <div><span>\u6211\u65B9</span><b class="serif">${esc(a.name)} \u9AD4\u529B ${Math.round(getDuel().attackerHp)}</b></div>
          <div><span>\u6575\u65B9</span><b class="serif">${esc(b.name)} \u9AD4\u529B ${Math.round(getDuel().defenderHp)}</b></div>
          <div><span>\u7D50\u679C</span><b class="serif">${win ? mode === "capture" ? "\u4FD8\u865C\u6575\u5C07" : "\u6575\u5C07\u8CA0\u50B7" : "\u6211\u65B9\u8CA0\u50B7"}</b></div>
        </div>
        <div class="dr-actions"><button class="btn primary" data-dr="back" type="button">\u8FD4\u56DE</button></div>
      </div>`;
      host.classList.add("show");
      host.querySelector('[data-dr="back"]')?.addEventListener("click", () => {
        app.nav.duel = void 0;
        app.go(app.nav.returnTo === "battle" ? "battle" : "main");
      });
    }
    window.addEventListener("keydown", (ev) => {
      if (!active || app.modal.depth > 0) return;
      if (ev.key === "Escape") {
        app.go(app.nav.returnTo === "battle" ? "battle" : "main");
      } else if (!manual || finished) return;
      else if (ev.key === "ArrowUp") strike("high");
      else if (ev.key === "ArrowDown") strike("low");
      else if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") strike("mid");
    });
    return {
      el: el2,
      show() {
        active = true;
        finished = false;
        setup();
      },
      hide() {
        active = false;
        try {
          duelView?.destroy();
        } catch {
        }
        duelView = null;
        viewCanvas = null;
      }
    };
  }

  // app/src/audio.ts
  var MUSIC_GAIN = 1;
  var MASTER_GAIN = 1;
  var MUSIC = {
    title: { file: "assets/audio/bgm/01.mp3", loop: true, volume: 0.55 },
    // Introduction
    map: { file: "assets/audio/bgm/02.mp3", loop: true, volume: 0.6 },
    // Map View
    select: { file: "assets/audio/bgm/03.mp3", loop: true, volume: 0.55 },
    // Choosing a Faction
    defeat: { file: "assets/audio/bgm/04.mp3", loop: false, volume: 0.6 },
    victory: { file: "assets/audio/bgm/05.mp3", loop: false, volume: 0.65 },
    battle: { file: "assets/audio/bgm/10.mp3", loop: true, volume: 0.55 },
    duel: { file: "assets/audio/bgm/07.mp3", loop: true, volume: 0.55 },
    gameover: { file: "assets/audio/bgm/08.mp3", loop: false, volume: 0.6 },
    unified: { file: "assets/audio/bgm/11.mp3", loop: true, volume: 0.6 }
  };
  var STINGERS = {
    march: { file: "assets/audio/bgm/06.mp3", volume: 0.5 },
    battlefield: { file: "assets/audio/bgm/10.mp3", volume: 0.5 },
    sabotage: { file: "assets/audio/bgm/12.mp3", volume: 0.55 },
    promotion: { file: "assets/audio/bgm/13.mp3", volume: 0.55 },
    hiring: { file: "assets/audio/bgm/14.mp3", volume: 0.55 },
    badnews: { file: "assets/audio/bgm/15.mp3", volume: 0.55 },
    caravan: { file: "assets/audio/bgm/16.mp3", volume: 0.5 },
    diplomacy: { file: "assets/audio/bgm/17.mp3", volume: 0.55 },
    study: { file: "assets/audio/bgm/18.mp3", volume: 0.5 },
    doubt: { file: "assets/audio/bgm/19.mp3", volume: 0.5 },
    fortify: { file: "assets/audio/bgm/20.mp3", volume: 0.5 },
    unknown1: { file: "assets/audio/bgm/21.mp3", volume: 0.45 }
  };
  var ctx = null;
  var master = null;
  var sfxGain = null;
  var FORCED_MUTE = (() => {
    try {
      const q = new URLSearchParams(location.search);
      return q.get("mute") === "1" || q.get("audio") === "0" || window.__ROTK_MUTE__ === true;
    } catch {
      return false;
    }
  })();
  var enabled = !FORCED_MUTE;
  var initialized = false;
  var currentTheme = null;
  var currentAudio = null;
  var fadeTimer = null;
  var cache2 = /* @__PURE__ */ new Map();
  var missing = /* @__PURE__ */ new Set();
  function makeAudio(file) {
    if (missing.has(file)) return null;
    let a = cache2.get(file);
    if (a) return a;
    try {
      a = new Audio(file);
      a.preload = "auto";
      cache2.set(file, a);
      a.addEventListener("error", () => {
        missing.add(file);
      }, { once: true });
      return a;
    } catch {
      missing.add(file);
      return null;
    }
  }
  function ensureCtx() {
    if (FORCED_MUTE) return false;
    if (ctx) return true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = MASTER_GAIN;
      master.connect(ctx.destination);
      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.9;
      sfxGain.connect(master);
      return true;
    } catch {
      return false;
    }
  }
  function initAudio() {
    if (FORCED_MUTE) return;
    if (initialized) return;
    initialized = true;
    ensureCtx();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {
    });
    [...Object.values(MUSIC), ...Object.values(STINGERS)].forEach((t) => makeAudio(t.file));
  }
  function setTheme(theme) {
    if (FORCED_MUTE) return;
    if (!initialized) initAudio();
    if (theme === currentTheme) return;
    currentTheme = theme;
    if (fadeTimer) {
      window.clearInterval(fadeTimer);
      fadeTimer = null;
    }
    const old = currentAudio;
    if (old) {
      fadeOutAndStop(old);
      currentAudio = null;
    }
    if (!theme) return;
    const def = MUSIC[theme];
    const a = makeAudio(def.file);
    if (!a) return;
    try {
      a.currentTime = 0;
      a.loop = def.loop;
      a.volume = 0;
      currentAudio = a;
      const p = a.play();
      if (p && typeof p.catch === "function") p.catch(() => {
      });
      fadeTo(a, enabled ? def.volume * MUSIC_GAIN : 0, 900);
    } catch {
    }
  }
  function fadeTo(a, target, ms) {
    const start = a.volume, t0 = performance.now();
    const tick = () => {
      const t = Math.min(1, (performance.now() - t0) / ms);
      try {
        a.volume = Math.max(0, Math.min(1, start + (target - start) * t));
      } catch {
      }
      if (t >= 1 && fadeTimer) {
        window.clearInterval(fadeTimer);
        fadeTimer = null;
      }
    };
    if (fadeTimer) window.clearInterval(fadeTimer);
    fadeTimer = window.setInterval(tick, 40);
    tick();
  }
  function fadeOutAndStop(a) {
    const start = a.volume, t0 = performance.now();
    const timer = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - t0) / 500);
      try {
        a.volume = start * (1 - t);
      } catch {
      }
      if (t >= 1) {
        window.clearInterval(timer);
        try {
          a.pause();
          a.currentTime = 0;
        } catch {
        }
      }
    }, 40);
  }
  function setEnabled(v) {
    if (FORCED_MUTE) {
      enabled = false;
      return;
    }
    enabled = v;
    if (currentAudio) fadeTo(currentAudio, v ? 0.6 * MUSIC_GAIN : 0, 300);
  }
  function isEnabled() {
    return enabled && !FORCED_MUTE;
  }
  function musicVolume() {
    return currentAudio ? currentAudio.volume : 0;
  }
  function masterVolume() {
    return ctx && master ? master.gain.value : 0;
  }
  function setMusicGain(v) {
    if (currentAudio && enabled) fadeTo(currentAudio, Math.max(0, Math.min(1, v)), 400);
  }
  function tone(freq, dur, type, vol, delay = 0) {
    if (!ensureCtx() || !ctx || !sfxGain) return;
    const when = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(vol, when + 8e-3);
    g.gain.exponentialRampToValueAtTime(1e-4, when + dur);
    o.connect(g);
    g.connect(sfxGain);
    o.start(when);
    o.stop(when + dur + 0.02);
  }
  function noiseBurst(dur, vol, freq = 1200, q = 0.8) {
    if (!ensureCtx() || !ctx || !sfxGain) return;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(f);
    f.connect(g);
    g.connect(sfxGain);
    src.start();
  }
  function playSfx(name) {
    if (!enabled) return;
    const st = STINGERS[name];
    if (st) {
      const a = makeAudio(st.file);
      if (a) {
        try {
          const clone = a.cloneNode();
          clone.volume = st.volume * MUSIC_GAIN;
          void clone.play().catch(() => {
          });
        } catch {
        }
        return;
      }
    }
    switch (name) {
      case "click":
        tone(880, 0.06, "triangle", 0.05);
        break;
      case "confirm":
        tone(660, 0.1, "triangle", 0.09);
        tone(990, 0.14, "triangle", 0.07, 0.07);
        break;
      case "cancel":
        tone(330, 0.12, "sine", 0.07);
        break;
      case "page":
        noiseBurst(0.12, 0.05, 2400, 1.2);
        break;
      case "coin":
        tone(1320, 0.08, "square", 0.04);
        tone(1760, 0.12, "square", 0.03, 0.05);
        break;
      case "drum":
        tone(86, 0.3, "sine", 0.2);
        break;
      case "hit":
        noiseBurst(0.1, 0.16, 700, 0.7);
        tone(140, 0.12, "sawtooth", 0.07);
        break;
      case "clash":
        noiseBurst(0.16, 0.2, 3e3, 1.5);
        tone(1500, 0.1, "square", 0.05);
        tone(900, 0.08, "square", 0.04, 0.05);
        break;
      case "arrow":
        noiseBurst(0.14, 0.07, 5200, 2);
        break;
      case "capture":
        [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, "triangle", 0.08, i * 0.09));
        break;
      case "victory":
        setTheme("victory");
        break;
      case "defeat":
        setTheme("defeat");
        break;
      case "gameover":
        setTheme("gameover");
        break;
      case "unified":
        setTheme("unified");
        break;
      case "march":
      case "battlefield":
        break;
    }
  }
  var audio = { initAudio, setTheme, setEnabled, isEnabled, playSfx, musicVolume, masterVolume, setMusicGain };

  // app/src/ui/ending.ts
  var VICTORY_TIERS = {
    1: {
      title: "\u592A\u5E73\u76DB\u4E16",
      sub: "\u4EC1\u5FB7\u5E03\u65BC\u56DB\u6D77\uFF0C\u842C\u6C11\u6B78\u5FC3",
      lines: ["\u4E3B\u516C\u4EE5\u5FB3\u670D\u4EBA\uFF0C\u6240\u5230\u4E4B\u8655\u767E\u59D3\u7C1E\u98DF\u58FA\u6F3F\u3002", "\u5929\u4E0B\u6B78\u4E00\uFF0C\u56DB\u6D77\u6607\u5E73\uFF0C\u5F8C\u4E16\u50B3\u980C\u60A8\u7684\u4EC1\u653F\u3002", "\u4E09\u570B\u5FD7\u5217\u50B3 \xB7 \u6700\u9AD8\u8A55\u50F9"]
    },
    2: {
      title: "\u9738\u696D\u521D\u6210",
      sub: "\u6B66\u529F\u8D6B\u8D6B\uFF0C\u56DB\u6D77\u9707\u670D",
      lines: ["\u4E3B\u516C\u4EE5\u6B66\u529B\u5E73\u5B9A\u4E82\u4E16\uFF0C\u7FA4\u96C4\u4FEF\u9996\u3002", "\u96D6\u5DF2\u7D71\u4E00\u5929\u4E0B\uFF0C\u4ECD\u9700\u4EE5\u5FB3\u6CBB\u6C11\uFF0C\u65B9\u80FD\u9577\u4E45\u3002", "\u4E09\u570B\u5FD7\u5217\u50B3 \xB7 \u826F\u8A55\u50F9"]
    },
    3: {
      title: "\u4E82\u4E16\u7D42\u7109",
      sub: "\u5929\u4E0B\u96D6\u5B9A\uFF0C\u7621\u75CD\u672A\u5FA9",
      lines: ["\u5F81\u6230\u7D93\u5E74\uFF0C\u5929\u4E0B\u7D42\u65BC\u6B78\u65BC\u4E00\u7D71\u3002", "\u57CE\u6C60\u6B98\u7834\u3001\u6C11\u529B\u75B2\u655D\uFF0C\u5FA9\u8208\u4E4B\u8DEF\u4ECD\u9577\u3002", "\u4E09\u570B\u5FD7\u5217\u50B3 \xB7 \u666E\u901A\u8A55\u50F9"]
    }
  };
  function createEndingScreen(app) {
    const el2 = document.createElement("section");
    el2.className = "ui-screen ending-screen";
    let active = false;
    function render() {
      const s = getState(app);
      if (!s) {
        el2.innerHTML = '<div class="battle-empty serif">\u5C1A\u672A\u958B\u59CB\u904A\u6232\u3002</div>';
        return;
      }
      const defeat = app.nav.ending === "defeat";
      const tier = defeat ? 0 : Math.max(1, Math.min(3, Number(s.flags.endingTier ?? 2)));
      const info = VICTORY_TIERS[tier] || VICTORY_TIERS[3];
      const score = Number(app.nav.score ?? (app.store.state ? 0 : 0));
      const cities = Object.values(s.cities).filter((c) => c.faction === s.playerFaction);
      const officers = factionOfficers(s, s.playerFaction);
      const ruler = rulerOf2(s, s.playerFaction);
      const unifyScore = Math.round(cities.reduce((a, c) => a + c.publicOrder * 0.4 + c.production * 0.6, 0));
      const bg = bgStyle(app, defeat ? "defeat_bg" : "victory_bg");
      const totalPop = cities.reduce((a, c) => a + c.population, 0);
      const totalTroops = cities.reduce((a, c) => a + c.troops, 0);
      el2.innerHTML = `
      <div class="ending-bg ${defeat ? "defeat" : "victory"}" ${bg}></div>
      <div class="ending-rays"></div>
      <div class="ending-vignette"></div>
      <div class="ending-particles">${Array.from({ length: 24 }).map((_, i) => `<i style="--i:${i};--x:${Math.random() * 100};--d:${3 + Math.random() * 6}s;--s:${1 + Math.random() * 2}"></i>`).join("")}</div>

      <div class="ending-wrap">
        <div class="ending-seal serif">${defeat ? "\u7D42" : "\u7D71\u4E00"}</div>
        <p class="ending-kicker serif">${defeat ? "\u52E2\u529B\u6EC5\u4EA1" : "\u5929\u4E0B\u7D71\u4E00"}</p>
        <h1 class="ending-title serif">${defeat ? "\u5927 \u52E2 \u5DF2 \u53BB" : esc(info.title)}</h1>
        <p class="ending-sub serif">${defeat ? "\u7FA4\u96C4\u9010\u9E7F\uFF0C\u7D42\u7A76\u672A\u80FD\u554F\u9F0E\u4E2D\u539F\u3002" : esc(info.sub)}</p>
        <div class="ending-rule"><span></span><b>\u25C6</b><span></span></div>

        ${defeat ? `
          <div class="ending-lines serif">
            <p>${esc(s.playerFaction)}\u8ECD\u7684\u65D7\u5E5F\u81EA\u57CE\u982D\u843D\u4E0B\uFF0C\u5C07\u58EB\u661F\u6563\u3002</p>
            <p>\u4E82\u4E16\u4ECD\u672A\u7D50\u675F\uFF0C\u5929\u4E0B\u7B49\u5F85\u4E0B\u4E00\u4F4D\u82F1\u96C4\u3002</p>
          </div>` : `
          <div class="ending-lines serif">
            ${info.lines.map((l) => `<p>${esc(l)}</p>`).join("")}
          </div>
          <div class="ending-stats">
            <div><span>\u7D71\u4E00\u5929\u4E0B</span><b class="serif">40 / 40 \u57CE</b></div>
            <div><span>\u7D71\u4E00\u5EA6</span><b class="serif">${fmt2(unifyScore)}</b></div>
            <div><span>\u9EBE\u4E0B\u6B66\u5C07</span><b class="serif">${officers.length} \u540D</b></div>
            <div><span>\u5168\u570B\u4EBA\u53E3</span><b class="serif">${fmtWan(totalPop)}</b></div>
            <div><span>\u7E3D\u5175\u529B</span><b class="serif">${fmtWan(totalTroops)}</b></div>
            <div><span>\u8A55\u50F9</span><b class="serif tier-${tier}">${["", "S", "A", "B"][tier]}</b></div>
          </div>
          <div class="ending-ruler">${portraitHtml(app, ruler?.name || s.playerFaction, 64)}
            <div><span>\u541B\u4E3B</span><b class="serif">${esc(ruler?.name || s.playerFaction)}</b></div>
            <div><span>\u4EBA\u5FB7</span><b class="serif">${s.factions[s.playerFaction]?.reputation ?? "\u2014"}</b></div>
            <div><span>\u5728\u4F4D</span><b class="serif">${Math.max(1, s.year - s.startYear + 1)} \u5E74</b></div>
          </div>
        `}

        <div class="ending-actions">
          <button class="btn ghost" data-end="title" type="button">\u56DE\u5230\u6A19\u984C</button>
          ${defeat ? '<button class="btn primary" data-end="restart" type="button">\u91CD\u65B0\u958B\u59CB</button>' : '<button class="btn primary" data-end="title" type="button">\u7D50\u675F\u89C0\u89BD</button>'}
        </div>
        <p class="ending-copy">\u4E09\u570B\u5FD7\u5217\u50B3 \xB7 \u4E82\u4E16\u7FA4\u82F1 HD-2D \u91CD\u88FD \xB7 \u540C\u4EBA\u4F5C\u54C1</p>
      </div>
    `;
      el2.querySelectorAll("[data-end]").forEach((b) => b.addEventListener("click", () => {
        if (b.dataset.end === "restart") {
          app.modal.closeAll();
          app.go("scenario");
        } else app.go("title");
      }));
      try {
        setTheme(defeat ? "defeat" : "victory");
      } catch {
      }
      try {
        if (active) setTimeout(() => playSfx(defeat ? "defeat" : "unified"), 300);
      } catch {
      }
    }
    return {
      el: el2,
      show() {
        active = true;
        render();
        requestAnimationFrame(() => el2.classList.add("is-active"));
      },
      hide() {
        active = false;
      }
    };
  }

  // app/src/ui/index.ts
  var SETTINGS_KEY = "rotk3hd2d.ui.settings.v1";
  function loadSettings() {
    const defaults = { sound: false, animSpeed: "normal", fontScale: 1, mapPins: true, originalCompat: false };
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return defaults;
      return { ...defaults, ...JSON.parse(raw) };
    } catch {
      return defaults;
    }
  }
  function createStubScreen(label, app) {
    const el2 = document.createElement("section");
    el2.className = "ui-screen stub-screen";
    el2.innerHTML = `<div class="stub-inner gold-frame"><h2 class="serif">${esc(label)}</h2><p>\u6B64\u754C\u9762\u6B63\u5728\u65BD\u5DE5\u4E2D\u2026\u2026</p><button class="btn" type="button">\u8FD4\u56DE</button></div>`;
    el2.querySelector("button").addEventListener("click", () => app().back());
    return { el: el2, show() {
      el2.classList.add("is-active");
    }, hide() {
      el2.classList.remove("is-active");
    } };
  }
  function mountUi(store, renderer) {
    let portraitRefreshQueued = false;
    window.addEventListener("rotk:portraits", () => {
      if (portraitRefreshQueued) return;
      portraitRefreshQueued = true;
      requestAnimationFrame(() => {
        portraitRefreshQueued = false;
        try {
          refresh();
        } catch {
        }
      });
    });
    const root = document.getElementById("ui-root");
    if (!root) return;
    root.innerHTML = "";
    const settings = loadSettings();
    const screens = {};
    let current = null;
    let initializedOnce = false;
    const app = {
      store,
      renderer,
      data: store.data,
      root,
      nav: {},
      modal: new ModalLayer(root),
      settings,
      go(id, nav) {
        if (nav) app.nav = { ...app.nav, ...nav };
        store.setScreen(id);
      },
      back() {
        const to = app.nav.returnTo || "main";
        app.nav.returnTo = void 0;
        store.setScreen(to);
      },
      refresh() {
        if (store.state) store.setState(store.state);
      },
      saveSettings() {
        try {
          localStorage.setItem(SETTINGS_KEY, JSON.stringify(app.settings));
        } catch {
        }
      }
    };
    initGamepad(app);
    window.addEventListener("contextmenu", (ev) => {
      ev.preventDefault();
      try {
        if (app.modal.depth > 0) {
          app.modal.closeTop();
          return;
        }
        const screen = store.screen;
        if (screen === "title" || screen === "ending") return;
        if (screen === "setup") {
          app.go("title");
          return;
        }
        if (screen === "battle" || screen === "duel") {
          window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
          return;
        }
        app.back();
      } catch {
      }
    });
    screens.title = createTitleScreen(app);
    screens.scenario = createSetupScreen(app);
    screens.main = createMainScreen(app);
    screens.city = createCityScreen(app);
    screens.officer = createOfficerScreen(app);
    screens.army = createArmyScreen(app);
    screens.battle = createBattleScreen(app);
    screens.duel = createDuelScreen(app);
    screens.ending = createEndingScreen(app);
    screens.help = createStubScreen("\u64CD\u4F5C\u8AAA\u660E", () => app);
    for (const key of Object.keys(screens)) {
      const view = screens[key];
      view.el.dataset.screen = key;
      root.appendChild(view.el);
    }
    root.appendChild(app.modal.layer);
    const ink = document.createElement("div");
    ink.className = "ink-transition";
    root.appendChild(ink);
    function inkFlash() {
      const img = store.assets.get("ink_splash");
      if (img && img.src) ink.style.backgroundImage = "url('" + img.src + "')";
      ink.classList.remove("flash");
      void ink.offsetWidth;
      ink.classList.add("flash");
    }
    const toastLayer = document.createElement("div");
    toastLayer.className = "toast-layer";
    root.appendChild(toastLayer);
    store.on("toast", (t) => {
      const node = document.createElement("div");
      node.className = "toast tone-" + (t.tone || "info");
      node.innerHTML = `<i class="toast-mark"></i><span>${esc(t.text)}</span>`;
      toastLayer.appendChild(node);
      requestAnimationFrame(() => node.classList.add("in"));
      const ttl = t.ttl || 2600;
      setTimeout(() => {
        node.classList.remove("in");
        node.classList.add("out");
        setTimeout(() => node.remove(), 320);
      }, ttl);
    });
    function activate(id) {
      if (current === id) {
        screens[id]?.refresh?.();
        return;
      }
      if (initializedOnce) inkFlash();
      if (current && screens[current]) {
        screens[current].el.classList.remove("is-active");
        screens[current].hide();
      }
      current = id;
      initializedOnce = true;
      const view = screens[id];
      if (view) {
        view.el.classList.add("is-active");
        view.show();
        view.el.setAttribute("tabindex", "-1");
      }
      root.dataset.activeScreen = id;
    }
    store.on("screen", (id) => activate(id));
    store.on("state", () => {
      if (current) screens[current]?.refresh?.();
    });
    window.addEventListener("keydown", (ev) => {
      const modalOpen = app.modal.depth > 0;
      if (ev.key === "Escape") {
        if (modalOpen) {
          ev.preventDefault();
          app.modal.closeTop();
          return;
        }
        if (current === "title") return;
        if (current === "setup") {
          ev.preventDefault();
          app.go("title");
          return;
        }
        if (current === "city" || current === "officer" || current === "army") {
          ev.preventDefault();
          app.back();
          return;
        }
        if (current === "main") {
          ev.preventDefault();
          app.modal.closeAll();
          app.store.toast("\u6309\u4E0B\u65B9\u300C\u7CFB\u7D71\u300D\u53EF\u5B58\u6A94\u6216\u56DE\u6A19\u984C");
          return;
        }
        return;
      }
      if (ev.key === "Enter" && modalOpen) {
        const btn = app.modal.layer.querySelector(".modal-backdrop.open .modal-panel .modal-btn.primary");
        const activeEl = document.activeElement;
        if (btn && activeEl && activeEl.tagName !== "BUTTON") {
          ev.preventDefault();
          btn.click();
        }
      }
    });
    document.addEventListener("pointerup", (ev) => {
      const t = ev.target;
      if (!t) return;
      const btn = t.closest("button, [data-act], [data-cmd], [data-opt]");
      if (!btn) return;
      try {
        if (btn.classList.contains("primary") || btn.classList.contains("modal-btn")) playSfx("confirm");
        else playSfx("click");
      } catch {
      }
    }, { passive: true });
    applySettings(app);
    const initial = store.screen || "title";
    activate(initial);
    window.__ROTK_UI = app;
    window.__ROTK_SCREENS = screens;
  }

  // app/src/main.ts
  async function boot() {
    initI18n();
    const bootScreen = document.getElementById("boot-screen");
    const bar2 = bootScreen?.querySelector(".boot-bar i");
    const tip = document.getElementById("boot-tip");
    const setTip = (t) => {
      if (tip) tip.textContent = t;
    };
    try {
      setTip("\u6B63\u5728\u88DD\u8F09\u5929\u4E0B\u5927\u52E2\u2026");
      setGameDataRef(GAME_DATA);
      const assets = await loadAssets((p) => {
        if (bar2) bar2.style.width = Math.round(p * 100) + "%";
      });
      setTip("\u6B63\u5728\u7E6A\u88FD\u5C71\u6CB3\u2026");
      const store = new Store(GAME_DATA, assets);
      const canvas = document.getElementById("world-canvas");
      const renderer = createWorldRenderer(canvas, store);
      window.__ROTK = { store, renderer, GAME_DATA, audio, engine: engine_exports, locale: getLocale(), setLocale };
      const kickoff = () => {
        initAudio();
        setTheme(store.screen === "title" ? "title" : store.screen === "scenario" ? "select" : "map");
        window.removeEventListener("pointerdown", kickoff);
        window.removeEventListener("keydown", kickoff);
      };
      const screenTheme = (screen) => {
        if (screen === "title") setTheme("title");
        else if (screen === "scenario") setTheme("select");
        else if (screen === "battle") setTheme("battle");
        else if (screen === "duel") setTheme("duel");
        else if (screen === "ending") setTheme("victory");
        else setTheme("map");
      };
      store.on("screen", screenTheme);
      store.on("event", (ev) => {
        if (!ev) return;
        if (ev.type === "monthChange") playSfx("march");
        else if (ev.type === "cityCapture") playSfx("capture");
        else if (ev.type === "officerDeath") playSfx("badnews");
        else if (ev.type === "officerJoin") playSfx("hiring");
      });
      window.addEventListener("pointerdown", kickoff, { once: true });
      window.addEventListener("keydown", kickoff, { once: true });
      mountUi(store, renderer);
      applyI18n();
      store.on("screen", () => setTimeout(applyI18n, 0));
      bootScreen?.classList.add("hide");
    } catch (err) {
      console.error(err);
      setTip("\u8F09\u5165\u5931\u6557\uFF1A" + err.message);
    }
  }
  boot();
})();
