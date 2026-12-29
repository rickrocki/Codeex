// Metro 2215 · isValidLiveHex
module.exports = function(H) {
  // F2216
  function make2216(env) {
    return H.capture(function module2215(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LIVE_ACCENT_COLORS = void 0;
      exports.LIVE_STYLE = void 0;
      exports.LIVE_TINT_COLORS = void 0;
      exports.isValidLiveHex = make15662(scope);
      exports.nativeLiveStyle = make15664(scope);
      exports.resolveAccentColors = make15663(scope);
      exports.serializeLiveStyle = make15665(scope);
      const value2 = {card: null, island: null, glyph: null, accent: "status", custom: null, tint: "glass", density: "comfortable", android: null};
      const value3 = {primary: "overview", left: "brand", right: "none", statusStyle: "chip", third: "none", timer: true, timerPlace: "second", brandName: true, leading: "glyph", align: "left", logo: null};
      const value4 = {show: true, place: "brand", shape: "rounded", radius: "md", size: "sm", x: 0.84, y: 0.24};
      value3.logo = value4;
      value2.card = value3;
      const value5 = {primary: "overview", timer: true, compactCount: true, brandLogo: true, brandName: true, status: true};
      value2.island = value5;
      const value6 = {shape: "dot", size: "md"};
      value2.glyph = value6;
      const value7 = {};
      const value8 = {running: "#34C759", pending: "#FF9500"};
      H.spread(value7, value8);
      value2.custom = value7;
      const value9 = {title: "app", titleText: "", text: "overview", textCustom: "", lines: "multi", chip: "status", chipText: "", subText: "off", actions: false, privacy: true};
      value2.android = value9;
      exports.LIVE_STYLE = value2;
      scope[0] = value2;
      const value10 = {status: null, ocean: null, violet: null, amber: null, mono: null};
      const value11 = {running: "#34C759", pending: "#FF9500"};
      value10.status = value11;
      const value12 = {running: "#32D1C6", pending: "#3E8BFF"};
      value10.ocean = value12;
      const value13 = {running: "#B18CFF", pending: "#FF6FA8"};
      value10.violet = value13;
      const value14 = {running: "#FFD23F", pending: "#FF7A3F"};
      value10.amber = value14;
      const value15 = {running: "#FFFFFF", pending: "#FFFFFF"};
      value10.mono = value15;
      exports.LIVE_ACCENT_COLORS = value10;
      scope[1] = value10;
      const value16 = {glass: "#0000009E", solid: "#000000C7", clear: "#00000080"};
      exports.LIVE_TINT_COLORS = value16;
      scope[2] = value16;
      const value17 = new RegExp("^#[0-9A-Fa-f]{6}$", "u");
      scope[3] = value17;
      return void 0;
    }, env);
  }

  // F15662 · isValidLiveHex
  function make15662(env) {
    return H.capture(function isValidLiveHex(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r1[3];
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F15663 · resolveAccentColors
  function make15663(env) {
    return H.capture(function resolveAccentColors(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r0 = arg1;
      r3 = r0.accent;
      r2 = "custom";
      if (!(!(r3 === r2))) {
        r2 = r0.custom;
        r5 = r2.running;
        r2 = typeof r5 === "string";
        if (!(!(typeof r5 === "string"))) {
          r4 = r1[3];
          r3 = r4.test;
          r2 = Reflect.apply(r3, r4, [r5]);
        }
        if (!(r2)) {
          r2 = r1[1];
          r2 = r2.status;
          r3 = r2.running;
        } else {
          r2 = r0.custom;
          r3 = r2.running;
        }
        r2 = {running: null, pending: null};
        r2.running = r3;
        r3 = r0.custom;
        r6 = r3.pending;
        r3 = typeof r6 === "string";
        if (!(!(typeof r6 === "string"))) {
          r5 = r1[3];
          r4 = r5.test;
          r3 = Reflect.apply(r4, r5, [r6]);
        }
        if (!(r3)) {
          r3 = r1[1];
          r3 = r3.status;
          r3 = r3.pending;
        } else {
          r4 = r0.custom;
          r3 = r4.pending;
        }
        r2.pending = r3;
        return r2;
      }
      r1 = r1[1];
      r0 = r0.accent;
      r0 = r1[r0];
      return r0;
    }, env);
  }

  // F15664 · nativeLiveStyle
  function make15664(env) {
    return H.capture(function nativeLiveStyle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r3[0];
      }
      r4 = r2.accent;
      r1 = "custom";
      if (!(!(r4 === r1))) {
        r1 = r2.custom;
        r6 = r1.running;
        r1 = typeof r6 === "string";
        if (!(!(typeof r6 === "string"))) {
          r5 = r3[3];
          r4 = r5.test;
          r1 = Reflect.apply(r4, r5, [r6]);
        }
        if (!(r1)) {
          r1 = r3[1];
          r1 = r1.status;
          r1 = r1.running;
        } else {
          r4 = r2.custom;
          r1 = r4.running;
        }
        r4 = {running: null, pending: null};
        r4.running = r1;
        r1 = r2.custom;
        r7 = r1.pending;
        r1 = typeof r7 === "string";
        if (!(!(typeof r7 === "string"))) {
          r6 = r3[3];
          r5 = r6.test;
          r1 = Reflect.apply(r5, r6, [r7]);
        }
        if (!(r1)) {
          r1 = r3[1];
          r1 = r1.status;
          r1 = r1.pending;
        } else {
          r5 = r2.custom;
          r1 = r5.pending;
        }
        r4.pending = r1;
      } else {
        r5 = r3[1];
        r1 = r2.accent;
        r4 = r5[r1];
      }
      r5 = {primary: null, left: null, right: null, statusStyle: null, third: null, timer: null, timerPlace: null, brandLogo: null, brandName: null, leading: null, align: null, logo: null};
      r1 = r2.card;
      r1 = r1.primary;
      r5.primary = r1;
      r1 = r2.card;
      r1 = r1.left;
      r5.left = r1;
      r1 = r2.card;
      r1 = r1.right;
      r5.right = r1;
      r1 = r2.card;
      r1 = r1.statusStyle;
      r5.statusStyle = r1;
      r1 = r2.card;
      r1 = r1.third;
      r5.third = r1;
      r1 = r2.card;
      r1 = r1.timer;
      r5.timer = r1;
      r1 = r2.card;
      r1 = r1.timerPlace;
      r5.timerPlace = r1;
      r1 = r2.card;
      r1 = r1.logo;
      r6 = r1.show;
      if (r6) {
        r1 = r2.card;
        r1 = r1.logo;
        r7 = r1.place;
        r1 = "brand";
        r6 = r7 === r1;
      }
      r1 = {card: null, island: null, glyph: null, density: null, runningHex: null, pendingHex: null, tintHex: null};
      r5.brandLogo = r6;
      r6 = r2.card;
      r6 = r6.brandName;
      r5.brandName = r6;
      r6 = r2.card;
      r6 = r6.leading;
      r5.leading = r6;
      r6 = r2.card;
      r6 = r6.align;
      r5.align = r6;
      r6 = {};
      r7 = r2.card;
      r8 = r7.logo;
      r9 = r6;
      r7 = H.spread(r9, r8);
      r5.logo = r6;
      r1.card = r5;
      r5 = {};
      r8 = r2.island;
      r9 = r5;
      r6 = H.spread(r9, r8);
      r1.island = r5;
      r5 = {};
      r8 = r2.glyph;
      r9 = r5;
      r6 = H.spread(r9, r8);
      r1.glyph = r5;
      r5 = r2.density;
      r1.density = r5;
      r5 = r4.running;
      r1.runningHex = r5;
      r4 = r4.pending;
      r1.pendingHex = r4;
      r3 = r3[2];
      r2 = r2.tint;
      r2 = r3[r2];
      r1.tintHex = r2;
      return r1;
    }, env);
  }

  // F15665 · serializeLiveStyle
  function make15665(env) {
    return H.capture(function serializeLiveStyle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arguments[0];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = env;
        r3 = r1[0];
      }
      r1 = globalThis;
      r2 = H.globalValue("JSON");
      r1 = r2.stringify;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  return make2216(void 0);
};
