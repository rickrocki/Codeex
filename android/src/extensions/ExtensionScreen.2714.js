// Metro 2714 · ExtensionScreen
module.exports = function(H) {
  // F2715
  function make2715(env) {
    return H.capture(function module2714(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make18044(void 0);
      scope[12] = make18045(scope);
      scope[15] = make18046(scope);
      scope[16] = make18047(scope);
      scope[19] = make18048(void 0);
      scope[20] = make18049(scope);
      scope[21] = make18050(scope);
      scope[22] = make18051(scope);
      scope[23] = make18052(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ExtensionScreen = make18043(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[2];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[0];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[9];
      const imported14 = metroRequire(value21);
      scope[9] = imported14;
      scope[10] = 12000;
      scope[13] = 8388608;
      scope[14] = 48;
      scope[17] = "dsh-extension-share";
      const value22 = {light: "tick", medium: "send", success: "approve", warning: "reject"};
      scope[18] = value22;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value23 = {body: null, iconButton: null, edgeZone: null, web: null, overlay: null, overlayText: null};
      const value24 = {flex: 1};
      value23.body = value24;
      const value25 = {width: 34, height: 34, alignItems: "center", justifyContent: "center"};
      value23.iconButton = value25;
      const value26 = {position: "absolute", left: 0, bottom: 0, width: 28};
      value23.edgeZone = value26;
      const value27 = {flex: 1};
      value23.web = value27;
      const value28 = {position: "absolute", top: 0, right: 0, bottom: 0, left: 0, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, gap: 10};
      value23.overlay = value28;
      const value29 = {fontSize: 13, textAlign: "center", lineHeight: 20};
      value23.overlayText = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value23]);
      scope[24] = value30;
      return void 0;
    }, env);
  }

  // F18043 · ExtensionScreen
  function make18043(env) {
    return H.capture(function ExtensionScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59;
      r0 = null;
      return r0;
    }, env);
  }

  // F18044 · clip
  function make18044(env) {
    return H.capture(function clip(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = arg2;
      r2 = r4.length;
      r1 = r4;
      if (!(!(r2 > r3))) {
        r2 = r4.slice;
        r0 = 0;
        r5 = Reflect.apply(r2, r4, [r0, r3]);
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r3 = "…";
        r2 = "";
        r1 = Reflect.apply(r4, r2, [r5, r3]);
      }
      return r1;
    }, env);
  }

  // F18045 · summarise
  function make18045(env) {
    return H.capture(function summarise(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              handler = 52;
              r0 = env;
              r4 = r0[11];
              r3 = r2;
              if (typeof r3 === "string") { block = 39; continue; }
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.stringify;
              r3 = Reflect.apply(r0, r1, [r2]);
            case 39:
              handler = 52;
              r1 = 120;
              r0 = void 0;
              r0 = Reflect.apply(r4, r0, [r3, r1]);
              handler = -1;
              return r0;
            case 52:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r1 = H.globalValue("String");
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r2]);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F18046 · readPickedBytes
  function make18046(env) {
    return H.capture(function readPickedBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F18047 · _readPickedBytes
  function make18047(env) {
    return H.capture(function _readPickedBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28646(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18048 · safeShareName
  function make18048(env) {
    return H.capture(function safeShareName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r4 = r5.split;
      r3 = new RegExp("[\\\\/]", "");
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r4.pop;
      r6 = Reflect.apply(r3, r4, []);
      r2 = null;
      if (!(!(r6 == r2))) {
        r6 = "";
      }
      r5 = r6.replace;
      r4 = "_";
      r3 = new RegExp("[^A-Za-z0-9._ -]", "g");
      r4 = Reflect.apply(r5, r6, [r3, r4]);
      r3 = r4.trim;
      r4 = Reflect.apply(r3, r4, []);
      r3 = "";
      if (!(r4 === r3)) {
        r3 = ".";
        if (!(r4 === r3)) {
          r3 = "..";
          if (!(r4 === r3)) {
            r3 = r4.slice;
            r0 = 120;
            r1 = 0;
            r3 = Reflect.apply(r3, r4, [r1, r0]);
            return r3;
          }
        }
      }
      r3 = "shared-file";
      return r3;
    }, env);
  }

  // F18049 · writeExtensionShareFile
  function make18049(env) {
    return H.capture(function writeExtensionShareFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F18050 · _writeExtensionShareFile
  function make18050(env) {
    return H.capture(function _writeExtensionShareFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28647(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F18051 · proxyFetchOut
  function make18051(env) {
    return H.capture(function proxyFetchOut(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F18052 · _proxyFetchOut
  function make18052(env) {
    return H.capture(function _proxyFetchOut() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28648(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F28605
  function make28605(env) {
    return H.capture(function fn28605() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[1];
      if (r2) {
        r2 = r1[0];
        r3 = r2.sessionId;
        if (r3) {
          r3 = env.p;
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[10];
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r3.refreshExtensionCards;
          r3 = r2.sessionId;
          r2 = make34881(r1);
          r2 = Reflect.apply(r4, r0, [r3, r2]);
        }
      }
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F28606
  function make28606(env) {
    return H.capture(function fn28606() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[14];
      r3 = r2.kind;
      r1 = "ready";
      if (!(r3 === r1)) {
        r1 = [];
      } else {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.toolbarOfRecord;
        r2 = r2.record;
        r2 = r2.toolbar;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F28607
  function make28607(env) {
    return H.capture(function fn28607() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[18];
      const value4 = value(value3);
      const get_menuStyles = value4.menuStyles;
      const value5 = env[8];
      return get_menuStyles(value5);
    }, env);
  }

  // F28608
  function make28608(env) {
    return H.capture(function fn28608(arg1) {
      const value = env[22];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[20];
      const value5 = value2(value4);
      const get_feedbackScene = value5.feedbackScene;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value6 = Reflect.apply(get_now, global_Date, []);
      const value7 = env[10];
      const value8 = value7("extensions.page.loadFailed");
      const value9 = {stage: null, capability: "webview"};
      value9.stage = arg1;
      const value10 = get_feedbackScene("extension.load", value6, value8, value9);
      value(value10);
      return void 0;
    }, env);
  }

  // F28609
  function make28609(env) {
    return H.capture(function fn28609(arg1, arg2) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[31];
      const value2 = make34882(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F28610
  function make28610(env) {
    return H.capture(function fn28610() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[5];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r4 = r2[33];
      r3 = r4.current;
      r3 = H.inc(r3);
      r4.current = r3;
      r1[0] = r3;
      r0 = false;
      r1[1] = r0;
      r3 = make34883(r1);
      r1[2] = r3;
      r3 = r2[15];
      r0 = void 0;
      r2 = {kind: "checking"};
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = env.p;
      r2 = r2[2];
      r3 = r2.default;
      r2 = make34884(r1);
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r2, r0, []);
      r1 = make34885(r1);
      return r1;
    }, env);
  }

  // F28611
  function make28611(env) {
    return H.capture(function fn28611() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[34];
      r4 = r2.current;
      if (!(r4)) {
        r5 = r3[17];
        r4 = "loading";
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r3 = r3[21];
        r1 = null;
        r3 = Reflect.apply(r3, r0, [r1]);
        return r0;
      }
      r0 = false;
      r2.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28612
  function make28612(env) {
    return H.capture(function fn28612() {
      const value = env[35];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      value.current = value2;
      return void 0;
    }, env);
  }

  // F28613
  function make28613(env) {
    return H.capture(function fn28613() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r5 = r4[16];
      r3 = "loading";
      if (!(!(r5 === r3))) {
        r3 = r4[14];
        r5 = r3.kind;
        r3 = "ready";
        if (!(!(r5 === r3))) {
          r3 = H.scope(env);
          r5 = globalThis;
          r7 = H.globalValue("Math");
          r6 = r7.max;
          r8 = env.p;
          r2 = r8[10];
          r9 = H.globalValue("Date");
          r8 = r9.now;
          r9 = Reflect.apply(r8, r9, []);
          r8 = r4[35];
          r8 = r8.current;
          r8 = r9 - r8;
          r0 = r2 - r8;
          r1 = 0;
          r6 = Reflect.apply(r6, r7, [r1, r0]);
          r5 = H.globalValue("setTimeout");
          r2 = void 0;
          r4 = make34886(r4);
          r4 = Reflect.apply(r5, r2, [r4, r6]);
          r3[0] = r4;
          r3 = make34887(r3);
          return r3;
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F28614
  function make28614(env) {
    return H.capture(function fn28614() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r6 = r2[14];
      r4 = r6.kind;
      r3 = "ready";
      if (!(!(r4 === r3))) {
        r4 = r2[31];
        r1 = void 0;
        r3 = [];
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r2[32];
        r5 = r2[10];
        r3 = {origin: null, version: null, capabilities: null};
        r7 = r6.origin;
        r3.origin = r7;
        r2 = r2[0];
        r2 = r2.versionName;
        r3.version = r2;
        r2 = r6.capabilities;
        r2 = r2.length;
        r0 = 0;
        if (!(r2 > r0)) {
          r2 = "extensions.debug.none";
          r2 = Reflect.apply(r5, r1, [r2]);
        } else {
          r8 = r6.capabilities;
          r7 = r8.join;
          r6 = ", ";
          r2 = Reflect.apply(r7, r8, [r6]);
        }
        r3.capabilities = r2;
        r2 = "extensions.debug.injected";
        r3 = Reflect.apply(r5, r1, [r2, r3]);
        r2 = "info";
        r2 = Reflect.apply(r4, r1, [r2, r3]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28615
  function make28615(env) {
    return H.capture(function fn28615() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[26];
      const value4 = value(value3);
      const get_shellThemeOf = value4.shellThemeOf;
      const value5 = env[9];
      const value6 = env[8];
      return get_shellThemeOf(value5, value6);
    }, env);
  }

  // F28616
  function make28616(env) {
    return H.capture(function fn28616() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[37];
      r1 = null;
      if (!(r3 === r1)) {
        r3 = H.scope(env);
        r0 = false;
        r3[0] = r0;
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[27];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.loadDevices;
        r6 = Reflect.apply(r4, r0, []);
        r5 = r6.then;
        r4 = make34888(r3);
        r6 = Reflect.apply(r5, r6, [r4]);
        r5 = r6.catch;
        r4 = make34889(r3);
        r4 = Reflect.apply(r5, r6, [r4]);
        r3 = make34890(r3);
        return r3;
      }
      r2 = r2[39];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F28617
  function make28617(env) {
    return H.capture(function fn28617() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[16];
      r2 = "ready";
      if (!(!(r3 === r2))) {
        r4 = r1[38];
        r0 = null;
        if (!(r4 === r0)) {
          r1 = r1[27];
          r3 = r1.current;
          if (!(r3 == r0)) {
            r2 = r3.injectJavaScript;
            r1 = env.p;
            r5 = r1[0];
            r1 = r1[1];
            r1 = r1[29];
            r0 = void 0;
            r1 = Reflect.apply(r5, r0, [r1]);
            r1 = r1.deviceNameScript;
            r1 = Reflect.apply(r1, r0, [r4]);
            r1 = Reflect.apply(r2, r3, [r1]);
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28618
  function make28618(env) {
    return H.capture(function fn28618() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r6 = r7[14];
      r5 = r6.kind;
      r3 = "true;";
      r4 = "ready";
      if (!(!(r5 === r4))) {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[29];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r4.bootstrapScript;
        r4 = {slug: null, versionName: null, capabilities: null, content: null, device: null, hostData: null, env: null, theme: null, topInset: null};
        r9 = r7[0];
        r8 = r9.slug;
        r4.slug = r8;
        r8 = r9.versionName;
        r4.versionName = r8;
        r8 = r6.capabilities;
        r4.capabilities = r8;
        r11 = r6.capabilities;
        r10 = r11.includes;
        r8 = "content.read";
        r10 = Reflect.apply(r10, r11, [r8]);
        r0 = null;
        r8 = null;
        if (r10) {
          r10 = {title: null, detail: null};
          r11 = r9.title;
          r10.title = r11;
          r11 = r9.detail;
          if (!(!(r11 == r0))) {
            r11 = null;
          }
          r10.detail = r11;
          r8 = r10;
        }
        r4.content = r8;
        r11 = r7[37];
        r8 = null;
        if (!(r11 === r0)) {
          r10 = {deviceId: null, name: null};
          r10.deviceId = r11;
          r11 = r7[38];
          r10.name = r11;
          r8 = r10;
        }
        r4.device = r8;
        r8 = r6.record;
        r8 = r8.hostData;
        if (!(!(r8 == r0))) {
          r8 = null;
        }
        r4.hostData = r8;
        r8 = {hasDevice: null, conversationId: null, deviceId: null};
        r10 = r7[1];
        r2 = r10 !== r0;
        r8.hasDevice = r2;
        r10 = r9.sessionId;
        if (!(!(r10 == r0))) {
          r10 = null;
        }
        r8.conversationId = r10;
        r9 = r9.deviceId;
        if (!(!(r9 == r0))) {
          r9 = null;
        }
        r8.deviceId = r9;
        r4.env = r8;
        r8 = r7[36];
        r4.theme = r8;
        r9 = r6.chrome;
        r8 = "bare";
        r6 = 0;
        if (!(!(r9 === r8))) {
          r7 = r7[13];
          r6 = r7.top;
        }
        r4.topInset = r6;
        r4 = Reflect.apply(r5, r1, [r4]);
        r6 = [];
        r6[0] = r4;
        r5 = r6.join;
        r4 = "\n";
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      return r3;
    }, env);
  }

  // F28619
  function make28619(env) {
    return H.capture(function fn28619() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[26];
      const value4 = value(value3);
      const get_shellThemeScript = value4.shellThemeScript;
      const value5 = env[36];
      return get_shellThemeScript(value5);
    }, env);
  }

  // F28620
  function make28620(env) {
    return H.capture(function fn28620() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[16];
      r2 = "ready";
      if (!(!(r3 === r2))) {
        r2 = r1[27];
        r3 = r2.current;
        r0 = null;
        if (!(r3 == r0)) {
          r2 = r3.injectJavaScript;
          r1 = r1[40];
          r1 = Reflect.apply(r2, r3, [r1]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28621
  function make28621(env) {
    return H.capture(function fn28621() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r2 = r4[12];
      if (r2) {
        r2 = r4[2];
        if (r2) {
          r2 = r4[1];
          if (r2) {
            r3 = r4[14];
            r5 = r3.kind;
            r2 = "ready";
            if (!(!(r5 === r2))) {
              r5 = r3.origin;
              r2 = "dev";
              if (!(!(r5 === r2))) {
                r2 = H.scope(env);
                r5 = r4[0];
                r5 = r5.slug;
                r2[0] = r5;
                r5 = r4[42];
                r3 = r3.record;
                r3 = r3.files;
                r5.current = r3;
                r0 = false;
                r2[1] = r0;
                r2[2] = r0;
                r1 = null;
                r2[3] = r1;
                r5 = H.scope(r2);
                r0 = void 0;
                r5[0] = r0;
                r3 = env.p;
                r6 = r3[2];
                r7 = r6.default;
                r6 = make37774(r5);
                r6 = Reflect.apply(r7, r0, [r6]);
                r5[0] = r6;
                r7 = make37775(r5);
                r2[4] = r7;
                r5 = make34891(r2);
                r2[5] = r5;
                r6 = make34892(r2);
                r2[6] = r6;
                r4 = r4[45];
                if (r4) {
                  r5 = r3[0];
                  r4 = r3[1];
                  r8 = r4[32];
                  r8 = Reflect.apply(r5, r0, [r8]);
                  r8 = r8.isAppActive;
                  r8 = Reflect.apply(r8, r0, []);
                  if (r8) {
                    r7 = Reflect.apply(r7, r0, []);
                    r7 = r2[3];
                    if (!(!(r7 === r1))) {
                      r7 = globalThis;
                      r7 = H.globalValue("setInterval");
                      r4 = r4[25];
                      r4 = Reflect.apply(r5, r0, [r4]);
                      r5 = r4.DEV_WATCH_INTERVAL_MS;
                      r4 = make37776(r2);
                      r4 = Reflect.apply(r7, r0, [r4, r5]);
                      r2[3] = r4;
                    }
                  }
                }
                r4 = r3[0];
                r3 = r3[1];
                r5 = r3[32];
                r5 = Reflect.apply(r4, r0, [r5]);
                r5 = r5.onAppLeave;
                r5 = Reflect.apply(r5, r0, [r6]);
                r2[7] = r5;
                r3 = r3[32];
                r3 = Reflect.apply(r4, r0, [r3]);
                r4 = r3.onAppResume;
                r3 = make34893(r2);
                r3 = Reflect.apply(r4, r0, [r3]);
                r2[8] = r3;
                r2 = make34894(r2);
                return r2;
              }
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28622
  function make28622(env) {
    return H.capture(function fn28622(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r2 = arg2;
            r5 = arg3;
            r4 = r3[27];
            r8 = r4.current;
            r1 = null;
            if (r8 == r1) { block = 73; continue; }
            r6 = r8.injectJavaScript;
            r4 = env.p;
            r9 = r4[0];
            r4 = r4[1];
            r4 = r4[29];
            r0 = void 0;
            r4 = Reflect.apply(r9, r0, [r4]);
            r4 = r4.replyScript;
            r4 = Reflect.apply(r4, r0, [r7, r2, r5]);
            r4 = Reflect.apply(r6, r8, [r4]);
          case 73:
            r0 = void 0;
            if (r5 === r0) { block = 159; continue; }
            if (r5 === r1) { block = 159; continue; }
            r6 = r3[32];
            r10 = "fail";
            if (!r2) { block = 98; continue; }
            r10 = "ok";
          case 98:
            r4 = env.p;
            r4 = r4[12];
            r11 = Reflect.apply(r4, r0, [r5]);
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r5 = " · ";
            r16 = "";
            r15 = r10;
            r14 = r5;
            r13 = r7;
            r12 = r5;
            r5 = Reflect.apply(r8, r16, [r15, r14, r13, r12, r11]);
            r4 = "app";
            r4 = Reflect.apply(r6, r0, [r4, r5]);
            block = 212; continue;
          case 159:
            r4 = r3[32];
            r6 = "fail";
            if (!r2) { block = 174; continue; }
            r6 = "ok";
          case 174:
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r5 = r2.concat;
            r3 = " · ";
            r2 = "";
            r3 = Reflect.apply(r5, r2, [r6, r3, r7]);
            r2 = "app";
            r2 = Reflect.apply(r4, r0, [r2, r3]);
          case 212:
            return r0;
        }
      }
    }, env);
  }

  // F28623
  function make28623(env) {
    return H.capture(function fn28623(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r10 = arg1;
              r2 = arg2;
              r1 = arg3;
              r0 = void 0;
              r7 = void 0;
              r4 = env.p;
              r5 = r4[0];
              r4 = r4[1];
              r4 = r4[29];
              r4 = Reflect.apply(r5, r0, [r4]);
              r4 = r4.dataReplyScripts;
              r4 = Reflect.apply(r4, r0, [r10, r2, r1]);
              r6 = r4;
              r5 = H.begin(r6);
              r4 = null;
            case 57:
              handler = -1;
              r8 = r6;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 110; continue; }
              handler = 103;
              r7 = r8;
              r8 = r3[27];
              r11 = r8.current;
              if (r11 == r4) { block = 101; continue; }
              r9 = r11.injectJavaScript;
              r8 = r7;
              r8 = Reflect.apply(r9, r11, [r8]);
            case 101:
              handler = 103;
              block = 57; continue;
            case 103:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 110:
              handler = -1;
              r3 = r3[32];
              r9 = "fail";
              if (!r2) { block = 125; continue; }
              r9 = "ok";
            case 125:
              handler = -1;
              r15 = r1.status;
              r1 = r1.body;
              r13 = r1.length;
              r1 = globalThis;
              r1 = H.globalValue("HermesInternal");
              r6 = r1.concat;
              r12 = "B";
              r4 = " · ";
              r18 = " · data · ";
              r20 = "";
              r19 = r9;
              r17 = r10;
              r16 = r4;
              r14 = r4;
              r2 = Reflect.apply(r6, r20, [r19, r18, r17, r16, r15, r14, r13, r12]);
              r1 = "app";
              r1 = Reflect.apply(r3, r0, [r1, r2]);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28624
  function make28624(env) {
    return H.capture(function fn28624(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r10 = arg1;
              r2 = arg2;
              r1 = arg3;
              r0 = void 0;
              r7 = void 0;
              r4 = env.p;
              r5 = r4[0];
              r4 = r4[1];
              r4 = r4[29];
              r4 = Reflect.apply(r5, r0, [r4]);
              r4 = r4.netReplyScripts;
              r4 = Reflect.apply(r4, r0, [r10, r2, r1]);
              r6 = r4;
              r5 = H.begin(r6);
              r4 = null;
            case 57:
              handler = -1;
              r8 = r6;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 110; continue; }
              handler = 103;
              r7 = r8;
              r8 = r3[27];
              r11 = r8.current;
              if (r11 == r4) { block = 101; continue; }
              r9 = r11.injectJavaScript;
              r8 = r7;
              r8 = Reflect.apply(r9, r11, [r8]);
            case 101:
              handler = 103;
              block = 57; continue;
            case 103:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 110:
              handler = -1;
              r3 = r3[32];
              r9 = "fail";
              if (!r2) { block = 125; continue; }
              r9 = "ok";
            case 125:
              handler = -1;
              r15 = r1.status;
              r1 = r1.body;
              r13 = r1.length;
              r1 = globalThis;
              r1 = H.globalValue("HermesInternal");
              r6 = r1.concat;
              r12 = "B";
              r4 = " · ";
              r18 = " · net · ";
              r20 = "";
              r19 = r9;
              r17 = r10;
              r16 = r4;
              r14 = r4;
              r2 = Reflect.apply(r6, r20, [r19, r18, r17, r16, r15, r14, r13, r12]);
              r1 = "app";
              r1 = Reflect.apply(r3, r0, [r1, r2]);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28625
  function make28625(env) {
    return H.capture(function fn28625(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r2.kind;
            r4 = "fetch";
            if (r5 === r4) { block = 161; continue; }
            r5 = r2.kind;
            r4 = "netFetch";
            if (r5 === r4) { block = 123; continue; }
            r5 = r2.kind;
            r4 = "action";
            if (r5 === r4) { block = 78; continue; }
            r5 = r2.kind;
            r4 = "card";
            if (r5 === r4) { block = 78; continue; }
            r5 = r2.kind;
            r4 = "account";
            if (!(r5 === r4)) { block = 197; continue; }
          case 78:
            r6 = r3[46];
            r4 = r2.kind;
            r5 = "card";
            if (r4 === r5) { block = 100; continue; }
            r5 = r2.id;
          case 100:
            r1 = false;
            r0 = void 0;
            r4 = {code: "no-device"};
            r4 = Reflect.apply(r6, r0, [r5, r1, r4]);
            block = 197; continue;
          case 123:
            r6 = r3[48];
            r5 = r2.id;
            r4 = {status: 0, headers: null, body: "no-device"};
            r7 = {};
            r4.headers = r7;
            r1 = false;
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r5, r1, r4]);
            block = 197; continue;
          case 161:
            r4 = r3[47];
            r3 = r2.id;
            r2 = {status: 0, headers: null, body: ""};
            r5 = {};
            r2.headers = r5;
            r1 = false;
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r3, r1, r2]);
          case 197:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F28626
  function make28626(env) {
    return H.capture(function fn28626(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r3 = arg1;
            r5[0] = r3;
            r4 = r3.kind;
            r7 = "page";
            if (r4 === r7) { block = 1611; continue; }
            r4 = env;
            r8 = r3.kind;
            r6 = "url";
            if (r8 === r6) { block = 1593; continue; }
            r6 = r4[14];
            r8 = r6.kind;
            r6 = "ready";
            if (!(r8 === r6)) { block = 1589; continue; }
            r8 = r3.kind;
            if (r8 === r6) { block = 1565; continue; }
            r9 = r3.kind;
            r8 = "error";
            if (r9 === r8) { block = 1518; continue; }
            r10 = r3.kind;
            r9 = "close";
            if (r10 === r9) { block = 1506; continue; }
            r12 = r4[1];
            if (r12) { block = 185; continue; }
            r10 = r3.kind;
            r9 = "fetch";
            if (r10 === r9) { block = 172; continue; }
            r10 = r3.kind;
            r9 = "netFetch";
            if (r10 === r9) { block = 172; continue; }
            r10 = r3.kind;
            r9 = "card";
            if (r10 === r9) { block = 172; continue; }
            r10 = r3.kind;
            r9 = "account";
            if (!(r10 === r9)) { block = 185; continue; }
          case 172:
            r9 = r4[49];
            r0 = void 0;
            r9 = Reflect.apply(r9, r0, [r3]);
            return r0;
          case 185:
            r10 = r3.kind;
            r9 = "request";
            if (r10 === r9) { block = 1448; continue; }
            r9 = r3.kind;
            r10 = "card";
            if (r9 === r10) { block = 1257; continue; }
            r11 = r3.kind;
            r9 = "fetch";
            if (r11 === r9) { block = 1148; continue; }
            r11 = r3.kind;
            r9 = "account";
            if (r11 === r9) { block = 1070; continue; }
            r11 = r3.kind;
            r9 = "pickFile";
            if (r11 === r9) { block = 1040; continue; }
            r11 = r3.kind;
            r9 = "saveFile";
            if (r11 === r9) { block = 1010; continue; }
            r11 = r3.kind;
            r9 = "clipboardWrite";
            if (r11 === r9) { block = 980; continue; }
            r11 = r3.kind;
            r9 = "shareFile";
            if (r11 === r9) { block = 950; continue; }
            r11 = r3.kind;
            r9 = "hapticTap";
            if (r11 === r9) { block = 859; continue; }
            r11 = r3.kind;
            r9 = "netFetch";
            if (r11 === r9) { block = 829; continue; }
            r11 = r3.kind;
            r9 = "store";
            if (r11 === r9) { block = 657; continue; }
            r11 = r3.kind;
            r9 = "action";
            if (!(r11 === r9)) { block = 653; continue; }
            r17 = env.p;
            r11 = r17[0];
            r9 = r17[1];
            r9 = r9[38];
            r0 = void 0;
            r9 = Reflect.apply(r11, r0, [r9]);
            r15 = r9.runLocalAction;
            r14 = r3.action;
            r11 = r3.params;
            r9 = {sessionId: null, deviceId: null};
            r13 = r4[0];
            r16 = r13.sessionId;
            r9.sessionId = r16;
            r1 = null;
            r2 = r12 == r1;
            r18 = void 0;
            if (r2) { block = 461; continue; }
            r18 = r12.session;
          case 461:
            r16 = "";
            if (!r18) { block = 501; continue; }
            r18 = r17[0];
            r17 = r17[1];
            r17 = r17[27];
            r17 = Reflect.apply(r18, r0, [r17]);
            r18 = r17.sessionDeviceId;
            r17 = r12.session;
            r16 = Reflect.apply(r18, r0, [r17]);
          case 501:
            r9.deviceId = r16;
            r14 = Reflect.apply(r15, r0, [r14, r11, r9]);
            if (!(r14 === r1)) { block = 630; continue; }
            if (r12) { block = 549; continue; }
            r15 = r4[46];
            r11 = r3.id;
            r1 = false;
            r9 = {code: "no-device"};
            r9 = Reflect.apply(r15, r0, [r11, r1, r9]);
            return r0;
          case 549:
            r11 = r12.extensionAction;
            r9 = {extension: null, action: null, params: null};
            r13 = r13.slug;
            r9.extension = r13;
            r13 = r3.action;
            r9.action = r13;
            r13 = r3.params;
            r9.params = r13;
            r13 = Reflect.apply(r11, r12, [r9]);
            r11 = r13.then;
            r9 = make34907(r5);
            r13 = Reflect.apply(r11, r13, [r9]);
            r11 = r13.catch;
            r9 = make34908(r5);
            r9 = Reflect.apply(r11, r13, [r9]);
            return r0;
          case 630:
            r13 = r4[46];
            r11 = r3.id;
            r9 = r14.ok;
            r9 = Reflect.apply(r13, r0, [r11, r9, r14]);
            return r0;
          case 653:
            r0 = void 0;
            return r0;
          case 657:
            r11 = r3.key;
            r1 = null;
            r0 = void 0;
            r9 = null;
            if (r11 === r0) { block = 708; continue; }
            r11 = env.p;
            r13 = r11[0];
            r11 = r11[1];
            r11 = r11[37];
            r11 = Reflect.apply(r13, r0, [r11]);
            r13 = r11.normalizeStoreKey;
            r11 = r3.key;
            r9 = Reflect.apply(r13, r0, [r11]);
          case 708:
            r5[1] = r9;
            r13 = r3.op;
            r11 = "get";
            if (r13 === r11) { block = 754; continue; }
            r13 = r3.op;
            r11 = "set";
            if (r13 === r11) { block = 754; continue; }
            r13 = r3.op;
            r11 = "remove";
            if (!(r13 === r11)) { block = 758; continue; }
          case 754:
            if (r9 === r1) { block = 799; continue; }
          case 758:
            r9 = r4[0];
            r9 = r9.slug;
            r5[2] = r9;
            r9 = env.p;
            r9 = r9[2];
            r11 = r9.default;
            r9 = make34906(r5);
            r9 = Reflect.apply(r11, r0, [r9]);
            r9 = Reflect.apply(r9, r0, []);
            return r0;
          case 799:
            r13 = r4[46];
            r11 = r3.id;
            r1 = false;
            r9 = {code: "store-bad-key"};
            r9 = Reflect.apply(r13, r0, [r11, r1, r9]);
            return r0;
          case 829:
            r9 = env.p;
            r9 = r9[2];
            r11 = r9.default;
            r0 = void 0;
            r9 = make34905(r5);
            r9 = Reflect.apply(r11, r0, [r9]);
            r9 = Reflect.apply(r9, r0, []);
            return r0;
          case 859:
            r9 = env.p;
            r13 = r9[18];
            r11 = r3.style;
            r0 = null;
            if (!(r11 == r0)) { block = 881; continue; }
            r11 = "light";
          case 881:
            r11 = r13[r11];
            r0 = void 0;
            if (r11 === r0) { block = 919; continue; }
            r13 = r9[0];
            r9 = r9[1];
            r9 = r9[36];
            r9 = Reflect.apply(r13, r0, [r9]);
            r9 = r9.playHaptic;
            r9 = Reflect.apply(r9, r0, [r11]);
          case 919:
            r9 = r3.id;
            if (r9 === r0) { block = 948; continue; }
            r13 = r4[46];
            r11 = r3.id;
            r1 = true;
            r9 = {};
            r9 = Reflect.apply(r13, r0, [r11, r1, r9]);
          case 948:
            return r0;
          case 950:
            r9 = env.p;
            r9 = r9[2];
            r11 = r9.default;
            r0 = void 0;
            r9 = make34904(r5);
            r9 = Reflect.apply(r11, r0, [r9]);
            r9 = Reflect.apply(r9, r0, []);
            return r0;
          case 980:
            r9 = env.p;
            r9 = r9[2];
            r11 = r9.default;
            r0 = void 0;
            r9 = make34903(r5);
            r9 = Reflect.apply(r11, r0, [r9]);
            r9 = Reflect.apply(r9, r0, []);
            return r0;
          case 1010:
            r9 = env.p;
            r9 = r9[2];
            r11 = r9.default;
            r0 = void 0;
            r9 = make34902(r5);
            r9 = Reflect.apply(r11, r0, [r9]);
            r9 = Reflect.apply(r9, r0, []);
            return r0;
          case 1040:
            r9 = env.p;
            r9 = r9[2];
            r11 = r9.default;
            r0 = void 0;
            r9 = make34901(r5);
            r9 = Reflect.apply(r11, r0, [r9]);
            r9 = Reflect.apply(r9, r0, []);
            return r0;
          case 1070:
            if (r12) { block = 1077; continue; }
            r0 = void 0;
            return r0;
          case 1077:
            r11 = r12.deepSeekAccount;
            r9 = {locale: null, timezoneOffsetSeconds: null};
            r13 = r3.locale;
            r9.locale = r13;
            r13 = r3.timezoneOffsetSeconds;
            r9.timezoneOffsetSeconds = r13;
            r13 = Reflect.apply(r11, r12, [r9]);
            r11 = r13.then;
            r9 = make34899(r5);
            r13 = Reflect.apply(r11, r13, [r9]);
            r11 = r13.catch;
            r9 = make34900(r5);
            r9 = Reflect.apply(r11, r13, [r9]);
            r0 = void 0;
            return r0;
          case 1148:
            if (r12) { block = 1155; continue; }
            r0 = void 0;
            return r0;
          case 1155:
            r11 = r12.extensionData;
            r9 = {service: null, path: null, method: null, body: null, contentType: null};
            r13 = r3.service;
            r9.service = r13;
            r13 = r3.path;
            r9.path = r13;
            r13 = r3.method;
            r9.method = r13;
            r13 = r3.body;
            r9.body = r13;
            r13 = r3.contentType;
            r9.contentType = r13;
            r13 = Reflect.apply(r11, r12, [r9]);
            r11 = r13.then;
            r9 = make34897(r5);
            r13 = Reflect.apply(r11, r13, [r9]);
            r11 = r13.catch;
            r9 = make34898(r5);
            r9 = Reflect.apply(r11, r13, [r9]);
            r0 = void 0;
            return r0;
          case 1257:
            r0 = void 0;
            if (r12) { block = 1264; continue; }
            return r0;
          case 1264:
            r14 = r4[0];
            r9 = r14.cardId;
            if (r9 === r0) { block = 1423; continue; }
            r9 = r14.sessionId;
            if (r9 === r0) { block = 1423; continue; }
            r11 = r12.extensionCardState;
            r9 = env.p;
            r13 = r9[0];
            r9 = r9[1];
            r9 = r9[29];
            r9 = Reflect.apply(r13, r0, [r9]);
            r13 = r9.cardStateBody;
            r9 = {sessionId: null, cardId: null, extension: null, title: null, detail: null};
            r15 = r14.sessionId;
            r9.sessionId = r15;
            r15 = r14.cardId;
            r9.cardId = r15;
            r14 = r14.slug;
            r9.extension = r14;
            r14 = r3.title;
            r9.title = r14;
            r14 = r3.detail;
            r9.detail = r14;
            r9 = Reflect.apply(r13, r0, [r9]);
            r11 = Reflect.apply(r11, r12, [r9]);
            r9 = r11.then;
            r5 = make34895(r5);
            r11 = Reflect.apply(r9, r11, [r5]);
            r9 = r11.catch;
            r5 = make34896(r4);
            r5 = Reflect.apply(r9, r11, [r5]);
            return r0;
          case 1423:
            r9 = r4[46];
            r1 = false;
            r5 = {code: "card-not-attached"};
            r5 = Reflect.apply(r9, r0, [r10, r1, r5]);
            return r0;
          case 1448:
            r10 = r4[46];
            r9 = r3.id;
            r5 = {title: null, detail: null};
            r11 = r4[0];
            r12 = r11.title;
            r5.title = r12;
            r11 = r11.detail;
            r0 = null;
            if (!(r11 == r0)) { block = 1489; continue; }
            r11 = null;
          case 1489:
            r5.detail = r11;
            r1 = true;
            r0 = void 0;
            r5 = Reflect.apply(r10, r0, [r9, r1, r5]);
            return r0;
          case 1506:
            r5 = r4[6];
            r0 = void 0;
            r5 = Reflect.apply(r5, r0, []);
            return r0;
          case 1518:
            r5 = r4[17];
            r0 = void 0;
            r5 = Reflect.apply(r5, r0, [r8]);
            r5 = r4[24];
            r1 = false;
            r5 = Reflect.apply(r5, r0, [r1]);
            r5 = r4[25];
            r5 = Reflect.apply(r5, r0, [r7]);
            r7 = r4[21];
            r5 = r3.message;
            r5 = Reflect.apply(r7, r0, [r5]);
            return r0;
          case 1565:
            r5 = r4[17];
            r0 = void 0;
            r5 = Reflect.apply(r5, r0, [r6]);
            r5 = r4[24];
            r1 = true;
            r5 = Reflect.apply(r5, r0, [r1]);
            return r0;
          case 1589:
            r0 = void 0;
            return r0;
          case 1593:
            r4 = r4[20];
            r3 = r3.url;
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            return r0;
          case 1611:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F28627
  function make28627(env) {
    return H.capture(function fn28627() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = H.scope(env);
      r0 = true;
      r3[0] = r0;
      r7 = r2[51];
      r1 = null;
      if (!(r7 === r1)) {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[39];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r6 = r4.resolveLocalAddress;
        r5 = make34910(r3);
        r4 = make34909(r2);
        r6 = Reflect.apply(r6, r0, [r7, r4, r5]);
        r5 = r6.then;
        r4 = make34911(r3);
        r4 = Reflect.apply(r5, r6, [r4]);
        r3 = make34912(r3);
        return r3;
      }
      r2 = r2[52];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F28628
  function make28628(env) {
    return H.capture(function fn28628() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r2 = r3[55];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r0 = r3[56];
        r1 = Reflect.apply(r1, r2, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28629
  function make28629(env) {
    return H.capture(function fn28629() {
      const value = env[20];
      value(null);
      const value2 = env[28];
      value2.current = false;
      const value3 = env[29];
      value3(false);
      return void 0;
    }, env);
  }

  // F28630
  function make28630(env) {
    return H.capture(function fn28630() {
      return make34913(env);
    }, env);
  }

  // F28631
  function make28631(env) {
    return H.capture(function fn28631() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[27];
            r2 = r2.current;
            r3 = r1[28];
            r3 = r3.current;
            if (!r3) { block = 27; continue; }
            if (r2) { block = 44; continue; }
          case 27:
            r3 = r1[7];
            r1 = r3.current;
            r1 = Reflect.apply(r1, r3, []);
            r0 = void 0;
            return r0;
          case 44:
            r1 = r2.goBack;
            r1 = Reflect.apply(r1, r2, []);
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F28632
  function make28632(env) {
    return H.capture(function fn28632() {
      const value = env[18];
      value(false);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[16];
      const value5 = value2(value4);
      const get_openExtensionWindow = value5.openExtensionWindow;
      const value6 = env[0];
      get_openExtensionWindow(value6);
      return void 0;
    }, env);
  }

  // F28633
  function make28633(env) {
    return H.capture(function fn28633(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r1 = arg1;
            r5[0] = r1;
            r6 = env.p;
            r7 = r6[9];
            r4 = r7.jsx;
            r2 = r6[8];
            r3 = r2.default;
            r2 = {hitSlop: 8, style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r8 = r6[24];
            r8 = r8.iconButton;
            r2.style = r8;
            r8 = r1.label;
            r2.accessibilityLabel = r8;
            r5 = make34914(r5);
            r2.onPress = r5;
            r8 = r1.icon;
            r5 = env;
            r5 = r5[8];
            r9 = r5.text;
            r5 = "refresh";
            if (r5 === r8) { block = 476; continue; }
            r5 = "settings";
            if (r5 === r8) { block = 424; continue; }
            r5 = "share";
            if (r5 === r8) { block = 372; continue; }
            r5 = "plus";
            if (r5 === r8) { block = 317; continue; }
            r5 = "check";
            if (r5 === r8) { block = 262; continue; }
            r5 = "edit";
            if (r5 === r8) { block = 207; continue; }
            r10 = r7.jsx;
            r8 = r6[0];
            r5 = r6[1];
            r5 = r5[44];
            r0 = void 0;
            r5 = Reflect.apply(r8, r0, [r5]);
            r8 = r5.IconEllipsisOutline16;
            r5 = {size: 18, color: null};
            r5.color = r9;
            r5 = Reflect.apply(r10, r0, [r8, r5]);
            block = 526; continue;
          case 207:
            r11 = r7.jsx;
            r10 = r6[0];
            r8 = r6[1];
            r8 = r8[44];
            r0 = void 0;
            r8 = Reflect.apply(r10, r0, [r8]);
            r10 = r8.IconEditOutline16;
            r8 = {size: 18, color: null};
            r8.color = r9;
            r5 = Reflect.apply(r11, r0, [r10, r8]);
            block = 526; continue;
          case 262:
            r11 = r7.jsx;
            r10 = r6[0];
            r8 = r6[1];
            r8 = r8[44];
            r0 = void 0;
            r8 = Reflect.apply(r10, r0, [r8]);
            r10 = r8.IconCheckOutline16;
            r8 = {size: 18, color: null};
            r8.color = r9;
            r5 = Reflect.apply(r11, r0, [r10, r8]);
            block = 526; continue;
          case 317:
            r11 = r7.jsx;
            r10 = r6[0];
            r8 = r6[1];
            r8 = r8[44];
            r0 = void 0;
            r8 = Reflect.apply(r10, r0, [r8]);
            r10 = r8.IconPlusOutline16;
            r8 = {size: 18, color: null};
            r8.color = r9;
            r5 = Reflect.apply(r11, r0, [r10, r8]);
            block = 526; continue;
          case 372:
            r11 = r7.jsx;
            r10 = r6[0];
            r8 = r6[1];
            r8 = r8[44];
            r0 = void 0;
            r8 = Reflect.apply(r10, r0, [r8]);
            r10 = r8.IconShareOutline16;
            r8 = {size: 18, color: null};
            r8.color = r9;
            r5 = Reflect.apply(r11, r0, [r10, r8]);
            block = 526; continue;
          case 424:
            r11 = r7.jsx;
            r10 = r6[0];
            r8 = r6[1];
            r8 = r8[44];
            r0 = void 0;
            r8 = Reflect.apply(r10, r0, [r8]);
            r10 = r8.IconSettingsOutline16;
            r8 = {size: 18, color: null};
            r8.color = r9;
            r5 = Reflect.apply(r11, r0, [r10, r8]);
            block = 526; continue;
          case 476:
            r8 = r7.jsx;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[44];
            r0 = void 0;
            r6 = Reflect.apply(r7, r0, [r6]);
            r7 = r6.IconReloadOutline16;
            r6 = {size: 18, color: null};
            r6.color = r9;
            r5 = Reflect.apply(r8, r0, [r7, r6]);
          case 526:
            r2.children = r5;
            r6 = r1.id;
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r5 = r1.concat;
            r1 = "toolbar-";
            r1 = Reflect.apply(r5, r1, [r6]);
            r0 = void 0;
            r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  // F28634 · onPress
  function make28634(env) {
    return H.capture(function onPress() {
      const value = env[18];
      return value(true);
    }, env);
  }

  // F28635 · onShouldStartLoadWithRequest
  function make28635(env) {
    return H.capture(function onShouldStartLoadWithRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r2 = arg1;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r6 = r3[29];
      r0 = void 0;
      r6 = Reflect.apply(r4, r0, [r6]);
      r8 = r6.staysInsidePage;
      r7 = r2.url;
      r10 = r5[53];
      r1 = null;
      if (!(!(r10 === r1))) {
        r11 = r5[54];
        if (!(!(r11 === r1))) {
          r6 = {kind: "file"};
        } else {
          r9 = {kind: "origin", origin: null};
          r9.origin = r11;
          r6 = r9;
        }
      } else {
        r9 = {kind: "devServer", origin: null};
        r9.origin = r10;
        r6 = r9;
      }
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      if (!(r6)) {
        r6 = r3[39];
        r6 = Reflect.apply(r4, r0, [r6]);
        r7 = r6.classifyAddress;
        r6 = r2.url;
        r7 = Reflect.apply(r7, r0, [r6]);
        r6 = "public";
        if (!(r7 === r6)) {
          r6 = r3[47];
          r6 = Reflect.apply(r4, r0, [r6]);
          r7 = r6.openAddress;
          r6 = r2.url;
          r5 = make34915(r5);
          r5 = Reflect.apply(r7, r0, [r6, r5]);
        } else {
          r3 = r3[46];
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = r3.openInSystemBrowser;
          r2 = r2.url;
          r2 = Reflect.apply(r3, r0, [r2]);
        }
        r0 = false;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F28636 · onMessage
  function make28636(env) {
    return H.capture(function onMessage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r12 = void 0;
              r1 = arg1;
              r1 = r1.nativeEvent;
              r6 = r1.data;
              r7 = env.p;
              r5 = r7[0];
              r4 = r7[1];
              r1 = r4[21];
              r1 = Reflect.apply(r5, r0, [r1]);
              r1 = r1.parseDebugLine;
              r1 = Reflect.apply(r1, r0, [r6]);
              r3 = null;
              if (!(r1 === r3)) { block = 365; continue; }
              r8 = r4[29];
              r8 = Reflect.apply(r5, r0, [r8]);
              r8 = r8.explainPageMessage;
              r8 = Reflect.apply(r8, r0, [r6]);
              r10 = r8.ok;
              r9 = r2[32];
              if (r10) { block = 269; continue; }
              r11 = r7[11];
              r10 = 80;
              r15 = Reflect.apply(r11, r0, [r6, r10]);
              r11 = r2[10];
              r10 = r4[21];
              r10 = Reflect.apply(r5, r0, [r10]);
              r13 = r10.dropReasonKey;
              r10 = r8.reason;
              r10 = Reflect.apply(r13, r0, [r10]);
              r14 = Reflect.apply(r11, r0, [r10]);
              r10 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r13 = r10.concat;
              r11 = " → ";
              r10 = "";
              r11 = Reflect.apply(r13, r10, [r15, r11, r14]);
              r10 = "drop";
              r10 = Reflect.apply(r9, r0, [r10, r11]);
              r10 = r4[29];
              r10 = Reflect.apply(r5, r0, [r10]);
              r11 = r10.dropReplyScripts;
              r10 = r8.reason;
              r13 = Reflect.apply(r11, r0, [r6, r10]);
              r10 = r13;
              r11 = H.begin(r10);
            case 214:
              handler = -1;
              r13 = r10;
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r14 = r11;
              if (r14 === r0) { block = 267; continue; }
              handler = 260;
              r12 = r13;
              r13 = r2[27];
              r15 = r13.current;
              if (r15 == r3) { block = 258; continue; }
              r14 = r15.injectJavaScript;
              r13 = r12;
              r13 = Reflect.apply(r14, r15, [r13]);
            case 258:
              handler = 260;
              block = 214; continue;
            case 260:
              handler = -1;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 267:
              handler = -1;
              return r0;
            case 269:
              handler = -1;
              r12 = r8.kind;
              r8 = r7[11];
              r7 = 120;
              r11 = Reflect.apply(r8, r0, [r6, r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r10 = r7.concat;
              r8 = " · ";
              r7 = "";
              r8 = Reflect.apply(r10, r7, [r12, r8, r11]);
              r7 = "page";
              r7 = Reflect.apply(r9, r0, [r7, r8]);
              r4 = r4[29];
              r4 = Reflect.apply(r5, r0, [r4]);
              r5 = r4.parsePageMessage;
              r4 = r2[10];
              r4 = Reflect.apply(r5, r0, [r6, r4]);
              if (r4 === r3) { block = 363; continue; }
              r3 = r2[50];
              r3 = Reflect.apply(r3, r0, [r4]);
            case 363:
              handler = -1;
              return r0;
            case 365:
              handler = -1;
              r3 = r2[32];
              r5 = r1.level;
              r2 = "console";
              r4 = "error";
              if (!(r5 === r4)) { block = 390; continue; }
              r2 = r4;
            case 390:
              handler = -1;
              r1 = r1.text;
              r1 = Reflect.apply(r3, r0, [r2, r1]);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F28637 · onError
  function make28637(env) {
    return H.capture(function onError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r2 = r4[51];
      r0 = null;
      if (!(r2 === r0)) {
        r2 = r4[44];
        r3 = r2.current;
        if (!(r3)) {
          r0 = true;
          r2.current = r0;
          r5 = r4[32];
          r3 = r4[10];
          r2 = "extensions.debug.devServerFallback";
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r2]);
          r2 = "info";
          r2 = Reflect.apply(r5, r0, [r2, r3]);
          r3 = r4[26];
          r2 = make34916(r0);
          r2 = Reflect.apply(r3, r0, [r2]);
          return r0;
        }
      }
      r2 = arg1;
      r5 = r4[17];
      r3 = "error";
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r4[24];
      r1 = false;
      r3 = Reflect.apply(r3, r0, [r1]);
      r5 = r4[25];
      r3 = "load";
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r4[21];
      r2 = r2.nativeEvent;
      r2 = r2.description;
      if (!(r2)) {
        r5 = r4[10];
        r4 = "extensions.page.loadFailed";
        r2 = Reflect.apply(r5, r0, [r4]);
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F28638 · onRenderProcessGone
  function make28638(env) {
    return H.capture(function onRenderProcessGone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[30];
      r5 = r4.current;
      r0 = 1;
      r5 = r5 + r0;
      r4.current = r5;
      r4 = r4.current;
      r0 = 2;
      if (!(r4 <= r0)) {
        r5 = r3[17];
        r4 = "error";
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = r3[24];
        r2 = false;
        r4 = Reflect.apply(r4, r1, [r2]);
        r5 = r3[25];
        r4 = "render";
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r3[21];
        r6 = r3[10];
        r4 = "extensions.page.loadFailed";
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = Reflect.apply(r5, r1, [r4]);
        return r1;
      }
      r4 = r3[26];
      r1 = void 0;
      r3 = make34917(r1);
      r3 = Reflect.apply(r4, r1, [r3]);
      return r1;
    }, env);
  }

  // F28639 · onContentProcessDidTerminate
  function make28639(env) {
    return H.capture(function onContentProcessDidTerminate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[30];
      r5 = r4.current;
      r0 = 1;
      r5 = r5 + r0;
      r4.current = r5;
      r4 = r4.current;
      r0 = 2;
      if (!(r4 <= r0)) {
        r5 = r3[17];
        r4 = "error";
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = r3[24];
        r2 = false;
        r4 = Reflect.apply(r4, r1, [r2]);
        r5 = r3[25];
        r4 = "render";
        r4 = Reflect.apply(r5, r1, [r4]);
        r5 = r3[21];
        r6 = r3[10];
        r4 = "extensions.page.loadFailed";
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = Reflect.apply(r5, r1, [r4]);
        return r1;
      }
      r4 = r3[26];
      r1 = void 0;
      r3 = make34918(r1);
      r3 = Reflect.apply(r4, r1, [r3]);
      return r1;
    }, env);
  }

  // F28640 · onLoadEnd
  function make28640(env) {
    return H.capture(function onLoadEnd(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r6 = arg1;
      r7 = r4[17];
      r1 = void 0;
      r5 = make34919(r1);
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = r4[30];
      r0 = 0;
      r5.current = r0;
      r2 = null;
      r3 = r6 == r2;
      r5 = void 0;
      if (!(r3)) {
        r6 = r6.nativeEvent;
        r2 = r6 == r2;
        r5 = void 0;
        if (!(r2)) {
          r5 = r6.url;
        }
      }
      if (!(!(typeof r5 === "string"))) {
        r6 = "";
        if (!(r5 === r6)) {
          r4 = r4[20];
          r4 = Reflect.apply(r4, r1, [r5]);
        }
      }
      return r1;
    }, env);
  }

  // F28641 · onNavigationStateChange
  function make28641(env) {
    return H.capture(function onNavigationStateChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = arg1;
      r4 = r3[28];
      r5 = r2.canGoBack;
      r0 = true;
      r1 = r5 === r0;
      r4.current = r1;
      r4 = r3[29];
      r5 = r2.canGoBack;
      r1 = void 0;
      r0 = r5 === r0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r4 = r2.url;
      if (!(!(typeof r4 === "string"))) {
        r5 = r2.url;
        r4 = "";
        if (!(r5 === r4)) {
          r3 = r3[20];
          r2 = r2.url;
          r2 = Reflect.apply(r3, r1, [r2]);
        }
      }
      return r1;
    }, env);
  }

  // F28642 · onPress
  function make28642(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[4];
      r0 = void 0;
      if (!(r1)) {
        r2 = r2[6];
        r2 = Reflect.apply(r2, r0, []);
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[49];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.openSettingsExtensions;
        r2 = Reflect.apply(r2, r0, []);
      } else {
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F28643 · onPress
  function make28643(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[23];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      if (r3) {
        r4 = r2[17];
        r3 = "loading";
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r2[21];
        r1 = null;
        r3 = Reflect.apply(r3, r0, [r1]);
        r3 = r2[26];
        r2 = make34920(r0);
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F28644 · onCancel
  function make28644(env) {
    return H.capture(function onCancel() {
      const value = env[18];
      return value(false);
    }, env);
  }

  // F28645 · style
  function make28645(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = r3[19];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[8];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28646
  function make28646(env) {
    return H.capture(function fn28646(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make34921(scope));
    }, env);
  }

  // F28647
  function make28647(env) {
    return H.capture(function fn28647(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make34922(scope));
    }, env);
  }

  // F28648
  function make28648(env) {
    return H.capture(function fn28648(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make34923(scope));
    }, env);
  }

  // F34881
  function make34881(env) {
    return H.capture(function fn34881(arg1) {
      const value = env[1];
      const get_extensionCards = value.extensionCards;
      return Reflect.apply(get_extensionCards, value, [arg1]);
    }, env);
  }

  // F34882
  function make34882(env) {
    return H.capture(function fn34882(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_appendDebugEvent = value4.appendDebugEvent;
      const value5 = {at: null, level: null, text: null};
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value6 = Reflect.apply(get_now, global_Date, []);
      value5.at = value6;
      const value7 = env[0];
      value5.level = value7;
      const value8 = env[1];
      value5.text = value8;
      return get_appendDebugEvent(arg1, value5);
    }, env);
  }

  // F34883 · obsolete
  function make34883(env) {
    return H.capture(function obsolete() {
      var r0, r1, r2, r3;
      r2 = env;
      r0 = r2[1];
      if (!(r0)) {
        r3 = r2[0];
        r2 = env.p;
        r2 = r2[33];
        r2 = r2.current;
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F34884
  function make34884(env) {
    return H.capture(function fn34884() {
      const scope = H.scope(env);
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make37771(scope));
    }, env);
  }

  // F34885
  function make34885(env) {
    return H.capture(function fn34885() {
      env[1] = true;
      return void 0;
    }, env);
  }

  // F34886
  function make34886(env) {
    return H.capture(function fn34886() {
      const value = env[17];
      const value2 = make37772(void 0);
      return value(value2);
    }, env);
  }

  // F34887
  function make34887(env) {
    return H.capture(function fn34887() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F34888
  function make34888(env) {
    return H.capture(function fn34888(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r4 = arg1;
        r3 = r4.find;
        r1 = env.p;
        r2 = make37773(r1);
        r4 = Reflect.apply(r3, r4, [r2]);
        r2 = r1[39];
        r1 = null;
        if (r4) {
          r3 = env.p.p;
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[28];
          r0 = void 0;
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.deviceDisplayName;
          r1 = Reflect.apply(r3, r0, [r4]);
        }
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34889
  function make34889(env) {
    return H.capture(function fn34889() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r2 = env.p;
        r2 = r2[39];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34890
  function make34890(env) {
    return H.capture(function fn34890() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F34891 · start
  function make34891(env) {
    return H.capture(function start() {
    }, env);
  }

  // F34892 · stop
  function make34892(env) {
    return H.capture(function stop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[3];
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2[3];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2[3] = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34893
  function make34893(env) {
    return H.capture(function fn34893() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p;
      r2 = r2[45];
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r3 = env;
      r2 = r3[4];
      r2 = Reflect.apply(r2, r0, []);
      r2 = r3[5];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r2 = r3[3];
      r1 = null;
      if (!(!(r2 === r1))) {
        r2 = globalThis;
        r5 = H.globalValue("setInterval");
        r2 = env.p.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[25];
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r2.DEV_WATCH_INTERVAL_MS;
        r2 = make37776(r3);
        r2 = Reflect.apply(r5, r0, [r2, r4]);
        r3[3] = r2;
      }
      return r0;
    }, env);
  }

  // F34894
  function make34894(env) {
    return H.capture(function fn34894() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = true;
      r2[1] = r0;
      r3 = r2[6];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r3 = r2[3];
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2[3];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r2[3] = r0;
      r3 = r2[7];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[8];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F34895
  function make34895(env) {
    return H.capture(function fn34895() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[10];
      const value5 = value2(value4);
      const get_noteCardOverride = value5.noteCardOverride;
      const get_p = env.p;
      const value6 = get_p[0];
      const get_sessionId = value6.sessionId;
      const get_cardId = value6.cardId;
      const value7 = {title: null, detail: null};
      const value8 = env[0];
      const get_title = value8.title;
      value7.title = get_title;
      const get_detail = value8.detail;
      value7.detail = get_detail;
      get_noteCardOverride(get_sessionId, get_cardId, value7);
      const value9 = get_p[46];
      value9("card", true, null);
      return void 0;
    }, env);
  }

  // F34896
  function make34896(env) {
    return H.capture(function fn34896(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r2 = env;
      r4 = r2[46];
      r2 = globalThis;
      r5 = H.globalValue("String");
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.message;
      }
      if (!(r2)) {
        r2 = r3;
      }
      r3 = {code: "card-write-failed", message: null};
      r2 = Reflect.apply(r5, r0, [r2]);
      r3.message = r2;
      r1 = false;
      r2 = "card";
      r2 = Reflect.apply(r4, r0, [r2, r1, r3]);
      return r0;
    }, env);
  }

  // F34897
  function make34897(env) {
    return H.capture(function fn34897(arg1) {
      const get_p = env.p;
      const value = get_p[47];
      const value2 = env[0];
      const get_id = value2.id;
      const get_ok = arg1.ok;
      value(get_id, get_ok, arg1);
      return void 0;
    }, env);
  }

  // F34898
  function make34898(env) {
    return H.capture(function fn34898(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arg1;
      r2 = env.p;
      r4 = r2[47];
      r2 = env;
      r2 = r2[0];
      r3 = r2.id;
      r2 = {status: 0, headers: null, body: null};
      r6 = {};
      r2.headers = r6;
      r8 = globalThis;
      r7 = H.globalValue("JSON");
      r6 = r7.stringify;
      r9 = H.globalValue("String");
      r0 = null;
      r1 = r5 == r0;
      r0 = void 0;
      r8 = void 0;
      if (!(r1)) {
        r8 = r5.message;
      }
      if (!(r8)) {
        r8 = r5;
      }
      r5 = {code: "data-failed", message: null};
      r8 = Reflect.apply(r9, r0, [r8]);
      r5.message = r8;
      r5 = Reflect.apply(r6, r7, [r5]);
      r2.body = r5;
      r1 = false;
      r2 = Reflect.apply(r4, r0, [r3, r1, r2]);
      return r0;
    }, env);
  }

  // F34899
  function make34899(env) {
    return H.capture(function fn34899(arg1) {
      const get_p = env.p;
      const value = get_p[46];
      const value2 = env[0];
      const get_id = value2.id;
      const value3 = env.p.p;
      const value4 = value3[0];
      const value5 = value3[1];
      const value6 = value5[33];
      const value7 = value4(value6);
      const get_accountPayloadOf = value7.accountPayloadOf;
      const value8 = get_accountPayloadOf(arg1);
      value(get_id, true, value8);
      return void 0;
    }, env);
  }

  // F34900
  function make34900(env) {
    return H.capture(function fn34900(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r3 = env.p;
      r4 = r3[46];
      r3 = env;
      r3 = r3[0];
      r3 = r3.id;
      r5 = globalThis;
      r6 = H.globalValue("String");
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r2.message;
      }
      if (!(r5)) {
        r5 = r2;
      }
      r2 = {code: "account-read-failed", message: null};
      r5 = Reflect.apply(r6, r0, [r5]);
      r2.message = r5;
      r1 = false;
      r2 = Reflect.apply(r4, r0, [r3, r1, r2]);
      return r0;
    }, env);
  }

  // F34901
  function make34901(env) {
    return H.capture(function fn34901() {
      const scope = H.scope(env);
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make37777(scope));
    }, env);
  }

  // F34902
  function make34902(env) {
    return H.capture(function fn34902() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37778(scope));
    }, env);
  }

  // F34903
  function make34903(env) {
    return H.capture(function fn34903() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37779(scope));
    }, env);
  }

  // F34904
  function make34904(env) {
    return H.capture(function fn34904() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37780(scope));
    }, env);
  }

  // F34905
  function make34905(env) {
    return H.capture(function fn34905() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37781(scope));
    }, env);
  }

  // F34906
  function make34906(env) {
    return H.capture(function fn34906() {
      const scope = H.scope(env);
      scope[11] = 0;
      scope[12] = 0;
      scope[9] = 0;
      return H.generator(make37782(scope));
    }, env);
  }

  // F34907
  function make34907(env) {
    return H.capture(function fn34907(arg1) {
      const get_p = env.p;
      const value = get_p[46];
      const value2 = env[0];
      const get_id = value2.id;
      const get_ok = arg1.ok;
      return value(get_id, get_ok, arg1);
    }, env);
  }

  // F34908
  function make34908(env) {
    return H.capture(function fn34908(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r3 = env.p;
      r4 = r3[46];
      r3 = env;
      r3 = r3[0];
      r3 = r3.id;
      r5 = globalThis;
      r6 = H.globalValue("String");
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r2.message;
      }
      if (!(r5)) {
        r5 = r2;
      }
      r2 = {code: "action-failed", message: null};
      r5 = Reflect.apply(r6, r0, [r5]);
      r2.message = r5;
      r1 = false;
      r2 = Reflect.apply(r4, r0, [r3, r1, r2]);
      return r0;
    }, env);
  }

  // F34909
  function make34909(env) {
    return H.capture(function fn34909() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[1];
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.session;
      }
      if (!(!(r2 == r0))) {
        r2 = null;
      }
      return r2;
    }, env);
  }

  // F34910
  function make34910(env) {
    return H.capture(function fn34910() {
      return env[0];
    }, env);
  }

  // F34911
  function make34911(env) {
    return H.capture(function fn34911(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r0 = r1[0];
            if (r0) { block = 14; continue; }
            r0 = void 0;
            return r0;
          case 14:
            r4 = arg1;
            r3 = env.p;
            r2 = r3[52];
            r1 = {api: null, origin: null, url: null};
            r5 = r3[1];
            r1.api = r5;
            r3 = r3[51];
            r1.origin = r3;
            r6 = r4.kind;
            r5 = "direct";
            if (r6 === r5) { block = 78; continue; }
            r6 = r4.kind;
            r5 = "tunnel";
            if (r6 === r5) { block = 78; continue; }
            block = 83; continue;
          case 78:
            r3 = r4.url;
          case 83:
            r1.url = r3;
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r0;
        }
      }
    }, env);
  }

  // F34912
  function make34912(env) {
    return H.capture(function fn34912() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F34913
  function make34913(env) {
    return H.capture(function fn34913() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[55];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r0 = true;
        r1 = Reflect.apply(r1, r2, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34914 · onPress
  function make34914(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env.p;
      r1 = r1[27];
      r4 = r1.current;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = env;
        r3 = r4.injectJavaScript;
        r2 = r2[0];
        r7 = r2.id;
        r2 = globalThis;
        r6 = H.globalValue("JSON");
        r5 = r6.stringify;
        r7 = Reflect.apply(r5, r6, [r7]);
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = ";try{if(typeof window.__dshToolbar==='function'){window.__dshToolbar(id);return;}window.dispatchEvent(new CustomEvent('dsh-toolbar-action',{detail:{id:id}}));}catch(e){}})();";
        r2 = "(function(){var id=";
        r2 = Reflect.apply(r6, r2, [r7, r5]);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F34915
  function make34915(env) {
    return H.capture(function fn34915() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[1];
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.session;
      }
      if (!(!(r2 == r0))) {
        r2 = null;
      }
      return r2;
    }, env);
  }

  // F34916
  function make34916(env) {
    return H.capture(function fn34916(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F34917
  function make34917(env) {
    return H.capture(function fn34917(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F34918
  function make34918(env) {
    return H.capture(function fn34918(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F34919
  function make34919(env) {
    return H.capture(function fn34919(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = "ready";
      r2 = "loading";
      if (!(r1 === r2)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F34920
  function make34920(env) {
    return H.capture(function fn34920(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F34921 · ?anon_0_
  function make34921(env) {
    return H.capture(function fn34921(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 244; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 207; continue; }
              handler = 196;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 187; continue; }
              if (r3 === r4) { block = 168; continue; }
              r8 = r1[0];
              r7 = r8.startsWith;
              r5 = "file://";
              r7 = Reflect.apply(r7, r8, [r5]);
              r10 = r8;
              if (!r7) { block = 101; continue; }
              r7 = r8.slice;
              r5 = r5.length;
              r10 = Reflect.apply(r7, r8, [r5]);
            case 101:
              handler = 196;
              r5 = env.p;
              r5 = r5[5];
              r5 = r5.default;
              r9 = r5.fs;
              r8 = r9.readFile;
              r5 = globalThis;
              r7 = H.globalValue("decodeURIComponent");
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r10]);
              r5 = "base64";
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 168:
              handler = 196;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 187:
              handler = 196;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 196:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 207:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 242; continue; }
              if (r3 === r4) { block = 230; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 230:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 242:
              handler = -1;
              throw r0;
            case 244:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34922 · ?anon_0_
  function make34922(env) {
    return H.capture(function fn34922(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 625; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 588; continue; }
              handler = 577;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 360; continue; }
              r5 = 1;
              if (r5 === r7) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 101; continue; }
              r7 = r1[2];
              r8 = r7[3];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 101:
              handler = 577;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 120:
              handler = 577;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 129:
              handler = 577;
              if (r3 === r5) { block = 351; continue; }
              if (r3 === r4) { block = 332; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r16 = r7[2];
              r9 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r21 = Reflect.apply(r10, r11, []);
              r11 = H.globalValue("Math");
              r10 = r11.random;
              r12 = Reflect.apply(r10, r11, []);
              r11 = r12.toString;
              r10 = 36;
              r11 = Reflect.apply(r11, r12, [r10]);
              r10 = r11.slice;
              r19 = Reflect.apply(r10, r11, [r4]);
              r12 = r8[19];
              r11 = r7[0];
              r10 = void 0;
              r17 = Reflect.apply(r12, r10, [r11]);
              r9 = H.globalValue("HermesInternal");
              r12 = r9.concat;
              r11 = "-";
              r22 = "/";
              r24 = "";
              r23 = r16;
              r20 = r11;
              r18 = r11;
              r9 = Reflect.apply(r12, r24, [r23, r22, r21, r20, r19, r18, r17]);
              r7[3] = r9;
              r8 = r8[5];
              r8 = r8.default;
              r11 = r8.fs;
              r10 = r11.writeFile;
              r9 = r7[3];
              r8 = r7[1];
              r7 = "base64";
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 332:
              handler = 577;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 351:
              handler = 577;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 360:
              handler = 577;
              r5 = 1;
              if (r3 === r5) { block = 568; continue; }
              if (r3 === r4) { block = 549; continue; }
              r8 = env.p;
              r1[3] = r8;
              r9 = H.scope(null);
              r1[2] = r9;
              r7 = r1[0];
              r9[0] = r7;
              r7 = r1[1];
              r9[1] = r7;
              r7 = void 0;
              r9[2] = r7;
              r9[3] = r7;
              r10 = r8[5];
              r10 = r10.default;
              r10 = r10.fs;
              r10 = r10.dirs;
              r14 = r10.CacheDir;
              r13 = r8[17];
              r10 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r12 = r10.concat;
              r11 = "/";
              r10 = "";
              r10 = Reflect.apply(r12, r10, [r14, r11, r13]);
              r9[2] = r10;
              r8 = r8[5];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.mkdir;
              r9 = Reflect.apply(r8, r9, [r10]);
              r8 = r9.catch;
              r7 = make37783(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 549:
              handler = 577;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 568:
              handler = 577;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 577:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 588:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 623; continue; }
              if (r3 === r4) { block = 611; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 611:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 623:
              handler = -1;
              throw r0;
            case 625:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34923 · ?anon_0_
  function make34923(env) {
    return H.capture(function fn34923(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 584; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 547; continue; }
              handler = 536;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 285; continue; }
              r5 = 1;
              if (r5 === r7) { block = 201; continue; }
              if (r3 === r5) { block = 192; continue; }
              if (r3 === r4) { block = 173; continue; }
              r7 = r1[2];
              r7[1] = r0;
              r8 = {};
              r7[2] = r8;
              r8 = r7[0];
              r10 = r8.headers;
              r9 = r10.forEach;
              r8 = make37784(r7);
              r8 = Reflect.apply(r9, r10, [r8]);
              r8 = {status: null, headers: null, body: null};
              r9 = r7[0];
              r9 = r9.status;
              r8.status = r9;
              r9 = r7[2];
              r8.headers = r9;
              r7 = r7[1];
              r8.body = r7;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 173:
              handler = 536;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 192:
              handler = 536;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 201:
              handler = 536;
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 257; continue; }
              r7 = r1[2];
              r7[0] = r0;
              r8 = r7[0];
              r7 = r8.text;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 257:
              handler = 536;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 276:
              handler = 536;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 285:
              handler = 536;
              r5 = 1;
              if (r3 === r5) { block = 527; continue; }
              if (r3 === r4) { block = 508; continue; }
              r7 = H.scope(null);
              r1[2] = r7;
              r12 = r1[0];
              r10 = void 0;
              r7[0] = r10;
              r7[1] = r10;
              r7[2] = r10;
              r8 = r12.headers;
              r1[1] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 351; continue; }
              r7 = {};
              r1[1] = r7;
            case 351:
              handler = 536;
              r11 = {};
              r14 = r1[1];
              r15 = r11;
              r7 = H.spread(r15, r14);
              r7 = r12.contentType;
              if (!r7) { block = 405; continue; }
              r7 = r11["Content-Type"];
              if (!(r7 === r10)) { block = 405; continue; }
              r7 = r11["content-type"];
              if (!(r7 === r10)) { block = 405; continue; }
              r7 = r12.contentType;
              r11["Content-Type"] = r7;
            case 405:
              handler = 536;
              r7 = globalThis;
              r9 = H.globalValue("fetch");
              r8 = r12.url;
              r7 = {method: null, headers: null};
              r13 = r12.method;
              r7.method = r13;
              r7.headers = r11;
              r11 = r12.body;
              if (r11 === r10) { block = 463; continue; }
              r11 = {body: null};
              r12 = r12.body;
              r11.body = r12;
              block = 465; continue;
            case 463:
              handler = 536;
              r11 = {};
            case 465:
              handler = 536;
              r15 = r7;
              r14 = r11;
              r11 = H.spread(r15, r14);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 508:
              handler = 536;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 527:
              handler = 536;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 536:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 547:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 582; continue; }
              if (r3 === r4) { block = 570; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 570:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 582:
              handler = -1;
              throw r0;
            case 584:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37771 · ?anon_0_
  function make37771(env) {
    return H.capture(function fn37771() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1860; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r24 = 4;
              r23 = 6;
              r5 = 1;
              r22 = 0;
              r21 = env.p;
              r20 = r21.p;
              r19 = void 0;
              r18 = r21.p.p;
              r17 = 5;
              r16 = "utf8";
              r15 = 7;
              r14 = globalThis;
              r13 = "file://";
              r12 = null;
              r11 = "on";
              r10 = "frame";
              r9 = "plugin";
              r8 = "ready";
              if (r6 === r7) { block = 1826; continue; }
            case 101:
              handler = 1772;
              r2 = r4;
              r1[10] = r4;
              r6 = r1[9];
              if (r22 === r6) { block = 1614; continue; }
              if (r5 === r6) { block = 444; continue; }
              if (r4 === r6) { block = 435; continue; }
              if (r7 === r6) { block = 389; continue; }
              if (r24 === r6) { block = 380; continue; }
              if (r17 === r6) { block = 261; continue; }
              if (r23 === r6) { block = 240; continue; }
              if (r3 === r5) { block = 231; continue; }
              if (r3 === r4) { block = 208; continue; }
              r25 = r1[6];
              r25[9] = r0;
              r6 = r25[0];
              r6 = r6.record;
              r6 = r6.pageOrigin;
              r25[7] = r6;
              r6 = r25[9];
              r25[8] = r6;
              r1[8] = r22;
              block = 956; continue;
            case 208:
              handler = 1772;
              r1[8] = r22;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 231:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 240:
              handler = 1772;
              r6 = r1[6];
              r1[8] = r22;
              r6[7] = r12;
              r6[8] = r12;
              block = 956; continue;
            case 261:
              handler = 1772;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 348; continue; }
              r6 = r1[6];
              r26 = r0.find;
              r25 = r6.p;
              r25 = make38693(r25);
              r25 = Reflect.apply(r26, r0, [r25]);
              r6[5] = r25;
              r25 = r6[5];
              r26 = r25 == r12;
              r6 = void 0;
              if (r26) { block = 315; continue; }
              r6 = r25.devServer;
            case 315:
              handler = 1772;
              r1[2] = r6;
              if (!(r6 == r12)) { block = 327; continue; }
              r1[2] = r12;
            case 327:
              handler = 1772;
              r25 = r1[6];
              r6 = r1[2];
              r25[3] = r6;
              r1[8] = r22;
              block = 786; continue;
            case 348:
              handler = 1772;
              r1[8] = r22;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 371:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 380:
              handler = 1772;
              r1[8] = r22;
              block = 786; continue;
            case 389:
              handler = 1772;
              if (r3 === r5) { block = 426; continue; }
              r27 = r0;
              if (!(r3 === r4)) { block = 650; continue; }
              r1[8] = r22;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 426:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 435:
              handler = 1772;
              r1[8] = r22;
              block = 730; continue;
            case 444:
              handler = 1772;
              if (r3 === r5) { block = 1605; continue; }
              if (r3 === r4) { block = 1586; continue; }
              r6 = r1[6];
              r25 = r1[7];
              r6[0] = r0;
              r25 = r25[1];
              if (r25) { block = 1567; continue; }
              r6 = r6[0];
              r6 = r6.kind;
              if (r6 === r8) { block = 538; continue; }
              r26 = r1[6];
              r6 = r1[7];
              r6 = r6.p;
              r25 = r6[15];
              r6 = {kind: null};
              r26 = r26[0];
              r26 = r26.kind;
              r6.kind = r26;
              r6 = Reflect.apply(r25, r19, [r6]);
              block = 1209; continue;
            case 538:
              handler = 1772;
              r6 = r1[6];
              r6 = r6[0];
              r6 = r6.record;
              r6 = r6.capabilities;
              r1[0] = r6;
              if (!(r6 == r12)) { block = 574; continue; }
              r6 = [];
              r1[0] = r6;
            case 574:
              handler = 1772;
              r6 = r1[6];
              r25 = r1[7];
              r26 = r1[0];
              r6[1] = r26;
              r26 = r25[1];
              if (r26) { block = 1548; continue; }
              r6[2] = r12;
              r6[3] = r12;
              r1[8] = r5;
              r6 = r25.p;
              r26 = r6[12];
              if (!r26) { block = 633; continue; }
              r26 = r6[1];
              if (r26) { block = 1485; continue; }
            case 633:
              handler = 1772;
              r26 = {packages: null};
              r28 = [];
              r26.packages = r28;
              r27 = r26;
            case 650:
              handler = 1772;
              r26 = r1[6];
              r27 = r27.packages;
              r26[4] = r27;
              r28 = r26[4];
              r27 = r28.find;
              r26 = r26.p;
              r26 = make38692(r26);
              r27 = Reflect.apply(r27, r28, [r26]);
              r28 = r27 == r12;
              r26 = void 0;
              if (r28) { block = 702; continue; }
              r26 = r27.devServer;
            case 702:
              handler = 1772;
              r1[1] = r26;
              if (!(r26 == r12)) { block = 714; continue; }
              r1[1] = r12;
            case 714:
              handler = 1772;
              r27 = r1[6];
              r26 = r1[1];
              r27[2] = r26;
              r1[8] = r22;
            case 730:
              handler = 1772;
              r26 = r1[7];
              r26 = r26.p;
              r27 = r26[12];
              if (!r27) { block = 786; continue; }
              r27 = r26[11];
              if (!r27) { block = 786; continue; }
              r26 = r26[1];
              if (!r26) { block = 786; continue; }
              r26 = r1[6];
              r26 = r26[0];
              r26 = r26.record;
              r26 = r26.origin;
              if (r26 === r9) { block = 1410; continue; }
            case 786:
              handler = 1772;
              r28 = r1[6];
              r26 = r1[7];
              r27 = r26.p.p;
              r29 = r27[0];
              r27 = r27[1];
              r27 = r27[25];
              r27 = Reflect.apply(r29, r19, [r27]);
              r29 = r27.resolveDevServer;
              r27 = {origin: null, devMode: null, fromDevCatalog: null, fromPluginManifest: null};
              r28 = r28[0];
              r28 = r28.record;
              r28 = r28.origin;
              r27.origin = r28;
              r26 = r26.p;
              r30 = r26[12];
              if (!r30) { block = 874; continue; }
              r26 = r1[7];
              r26 = r26.p;
              r30 = r26[11];
            case 874:
              handler = 1772;
              r28 = r1[6];
              r26 = r1[7];
              r27.devMode = r30;
              r30 = r28[2];
              r27.fromDevCatalog = r30;
              r30 = r28[3];
              r27.fromPluginManifest = r30;
              r27 = Reflect.apply(r29, r19, [r27]);
              r28[6] = r27;
              r26 = r26[1];
              if (r26) { block = 1391; continue; }
              r26 = r1[6];
              r26[7] = r12;
              r26[8] = r12;
              r26 = r26[0];
              r26 = r26.record;
              r26 = r26.pageOrigin;
              if (!(r26 === r12)) { block = 1247; continue; }
            case 956:
              handler = 1772;
              r26 = r1[7];
              r26 = r26[2];
              r26 = Reflect.apply(r26, r19, []);
              if (r26) { block = 1228; continue; }
              r28 = r1[6];
              r26 = r1[7];
              r26 = r26.p;
              r27 = r26[15];
              r26 = {kind: "ready", entry: null, capabilities: null, origin: null, pageOrigin: null, pageHtml: null, chrome: null, swipe: null, swipeWhen: null, record: null, devServer: null};
              r29 = r28[0];
              r29 = r29.entry;
              r26.entry = r29;
              r29 = r28[1];
              r26.capabilities = r29;
              r29 = r28[0];
              r29 = r29.record;
              r29 = r29.origin;
              r26.origin = r29;
              r29 = r28[7];
              r26.pageOrigin = r29;
              r29 = r28[8];
              r26.pageHtml = r29;
              r28 = r28[0];
              r28 = r28.record;
              r28 = r28.chrome;
              r1[3] = r28;
              if (!(r28 == r12)) { block = 1086; continue; }
              r1[3] = r10;
            case 1086:
              handler = 1772;
              r28 = r1[6];
              r29 = r1[3];
              r26.chrome = r29;
              r28 = r28[0];
              r28 = r28.record;
              r28 = r28.swipe;
              r1[4] = r28;
              if (!(r28 == r12)) { block = 1126; continue; }
              r1[4] = r11;
            case 1126:
              handler = 1772;
              r28 = r1[6];
              r29 = r1[4];
              r26.swipe = r29;
              r28 = r28[0];
              r28 = r28.record;
              r28 = r28.swipeWhen;
              r1[5] = r28;
              if (!(r28 == r12)) { block = 1170; continue; }
              r28 = [];
              r1[5] = r28;
            case 1170:
              handler = 1772;
              r28 = r1[6];
              r29 = r1[5];
              r26.swipeWhen = r29;
              r29 = r28[0];
              r29 = r29.record;
              r26.record = r29;
              r28 = r28[6];
              r26.devServer = r28;
              r26 = Reflect.apply(r27, r19, [r26]);
            case 1209:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 1228:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 1247:
              handler = 1772;
              r26 = r1[6];
              r27 = r1[7];
              r1[8] = r7;
              r27 = r27.p.p;
              r27 = r27[5];
              r27 = r27.default;
              r28 = r27.fs;
              r27 = r28.readFile;
              r26 = r26[0];
              r29 = r26.entry;
              r26 = r29.startsWith;
              r26 = Reflect.apply(r26, r29, [r13]);
              r29 = r1[6];
              if (r26) { block = 1322; continue; }
              r26 = r29[0];
              r26 = r26.entry;
              block = 1358; continue;
            case 1322:
              handler = 1772;
              r30 = H.globalValue("decodeURIComponent");
              r29 = r29[0];
              r32 = r29.entry;
              r31 = r32.slice;
              r29 = r13.length;
              r29 = Reflect.apply(r31, r32, [r29]);
              r26 = Reflect.apply(r30, r19, [r29]);
            case 1358:
              handler = 1772;
              r27 = Reflect.apply(r27, r28, [r26, r16]);
              r1[9] = r15;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1391:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 1410:
              handler = 1772;
              r26 = r1[7];
              r1[8] = r4;
              r27 = r26.p.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[24];
              r27 = Reflect.apply(r28, r19, [r27]);
              r27 = r27.requestPluginCatalog;
              r26 = r26.p;
              r26 = r26[1];
              r27 = Reflect.apply(r27, r19, [r26]);
              r1[9] = r17;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1485:
              handler = 1772;
              r25 = r25.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[23];
              r25 = Reflect.apply(r26, r19, [r25]);
              r25 = r25.requestDevPackages;
              r6 = r6[1];
              r25 = Reflect.apply(r25, r19, [r6]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r25;
              return r6;
            case 1548:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 1567:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 1586:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1605:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1614:
              handler = 1772;
              if (r3 === r5) { block = 1763; continue; }
              if (r3 === r4) { block = 1744; continue; }
              r1[7] = r21;
              r6 = H.scope(r20);
              r1[6] = r6;
              r6[0] = r19;
              r6[1] = r19;
              r6[2] = r19;
              r6[3] = r19;
              r6[4] = r19;
              r6[5] = r19;
              r6[6] = r19;
              r6[7] = r19;
              r6[8] = r19;
              r6[9] = r19;
              r25 = r18[0];
              r6 = r18[1];
              r6 = r6[22];
              r6 = Reflect.apply(r25, r19, [r6]);
              r25 = r6.resolveInstalled;
              r6 = r20[0];
              r6 = r6.slug;
              r25 = Reflect.apply(r25, r19, [r6]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r25;
              return r6;
            case 1744:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1763:
              handler = 1772;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1772:
              handler = -1;
              r6 = caught;
              r25 = r1[8];
              if (r22 === r25) { block = 1817; continue; }
              if (r5 === r25) { block = 1808; continue; }
              if (r4 === r25) { block = 1799; continue; }
              r1[9] = r23;
              block = 101; continue;
            case 1799:
              handler = -1;
              r1[9] = r24;
              block = 101; continue;
            case 1808:
              handler = -1;
              r1[9] = r4;
              block = 101; continue;
            case 1817:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1826:
              handler = -1;
              if (r3 === r5) { block = 1858; continue; }
              if (r3 === r4) { block = 1846; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1846:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1858:
              handler = -1;
              throw r0;
            case 1860:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37772
  function make37772(env) {
    return H.capture(function fn37772(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = "ready";
      r2 = "loading";
      if (!(r1 === r2)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37773
  function make37773(env) {
    return H.capture(function fn37773(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[37];
      return get_deviceId === value;
    }, env);
  }

  // F37774
  function make37774(env) {
    return H.capture(function fn37774() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38694(scope));
    }, env);
  }

  // F37775 · tick
  function make37775(env) {
    return H.capture(function tick() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F37776
  function make37776(env) {
    return H.capture(function fn37776() {
      const value = env[4];
      value();
      return void 0;
    }, env);
  }

  // F37777 · ?anon_0_
  function make37777(env) {
    return H.capture(function fn37777() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1279; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 4;
              r21 = 6;
              r20 = 0;
              r19 = env.p;
              r18 = void 0;
              r17 = r19.p.p;
              r16 = globalThis;
              r15 = "fail · pick · ";
              r14 = "app";
              r13 = "pick-failed";
              r12 = null;
              r11 = " files";
              r10 = " · ";
              r9 = "ok · pick · ";
              r8 = 5;
              if (r23 === r7) { block = 1245; continue; }
            case 98:
              handler = 1171;
              r2 = r4;
              r1[10] = r4;
              r23 = r1[9];
              if (r20 === r23) { block = 1043; continue; }
              if (r5 === r23) { block = 839; continue; }
              if (r4 === r23) { block = 385; continue; }
              if (r7 === r23) { block = 365; continue; }
              if (r22 === r23) { block = 355; continue; }
              if (r8 === r23) { block = 168; continue; }
              r23 = r1[7];
              r6 = r23;
              r1[8] = r5;
              r24 = r1[2];
              H.close(r24, true);
              throw r23;
            case 168:
              handler = 1171;
              if (r3 === r5) { block = 346; continue; }
              if (r3 === r4) { block = 312; continue; }
              r26 = r1[5];
              r26[3] = r0;
              r25 = r26[1];
              r24 = r25.push;
              r23 = {name: null, size: null, base64: null};
              r27 = r26[2];
              r27 = r27.name;
              r23.name = r27;
              r26 = r26[2];
              r26 = r26.size;
              r1[4] = r26;
              if (!(r26 == r12)) { block = 281; continue; }
              r26 = r1[5];
              r28 = H.globalValue("Math");
              r27 = r28.ceil;
              r26 = r26[3];
              r26 = r26.length;
              r26 = r26 * r7;
              r26 = r26 / r22;
              r26 = Reflect.apply(r27, r28, [r26]);
              r1[4] = r26;
            case 281:
              handler = 1171;
              r26 = r1[5];
              r27 = r1[4];
              r23.size = r27;
              r26 = r26[3];
              r23.base64 = r26;
              r23 = Reflect.apply(r24, r25, [r23]);
              r1[8] = r4;
              block = 359; continue;
            case 312:
              handler = 1171;
              r1[8] = r5;
              r23 = r1[0];
              H.close(r23, false);
              r1[8] = r20;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 346:
              handler = 1171;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 355:
              handler = 1171;
              r1[8] = r4;
            case 359:
              handler = 1171;
              r1[8] = r5;
              block = 437; continue;
            case 365:
              handler = 1171;
              r23 = r1[7];
              r6 = r23;
              r1[8] = r5;
              r24 = r1[0];
              H.close(r24, true);
              throw r23;
            case 385:
              handler = 1171;
              if (r3 === r5) { block = 830; continue; }
              if (r3 === r4) { block = 807; continue; }
              r23 = r1[5];
              r23[0] = r0;
              r24 = [];
              r23[1] = r24;
              r23 = r23[0];
              r1[1] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[1] = r24;
              r1[0] = r23;
            case 437:
              handler = 1171;
              r24 = r1[1];
              r23 = r1[0];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[0] = r23;
              if (r23 === r18) { block = 584; continue; }
              r23 = r1[5];
              r1[8] = r4;
              r23[2] = r24;
              r23 = r23[2];
              r23 = r23.size;
              if (r23 === r18) { block = 514; continue; }
              r24 = r1[5];
              r23 = r1[6];
              r24 = r24[2];
              r24 = r24.size;
              r23 = r23.p.p;
              r23 = r23[13];
              if (r24 > r23) { block = 575; continue; }
            case 514:
              handler = 1171;
              r23 = r1[5];
              r24 = r1[6];
              r1[8] = r7;
              r24 = r24.p.p;
              r24 = r24[15];
              r23 = r23[2];
              r23 = r23.uri;
              r24 = Reflect.apply(r24, r18, [r23]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 575:
              handler = 1171;
              r1[8] = r5;
              block = 437; continue;
            case 584:
              handler = 1171;
              r23 = r1[5];
              r24 = r1[6];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[29];
              r25 = Reflect.apply(r26, r18, [r25]);
              r25 = r25.pickReplyScripts;
              r24 = r24[0];
              r24 = r24.id;
              r23 = r23[1];
              r23 = Reflect.apply(r25, r18, [r24, r23]);
              r1[3] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[3] = r24;
              r1[2] = r23;
            case 656:
              handler = 1171;
              r24 = r1[3];
              r23 = r1[2];
              step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
              r1[2] = r23;
              if (r23 === r18) { block = 734; continue; }
              r24 = r1[5];
              r23 = r1[6];
              r1[8] = r22;
              r24[4] = r25;
              r23 = r23.p;
              r23 = r23[27];
              r25 = r23.current;
              if (r25 == r12) { block = 728; continue; }
              r23 = r1[5];
              r24 = r25.injectJavaScript;
              r23 = r23[4];
              r23 = Reflect.apply(r24, r25, [r23]);
            case 728:
              handler = 1171;
              r1[8] = r5;
              block = 656; continue;
            case 734:
              handler = 1171;
              r23 = r1[5];
              r25 = r1[6];
              r24 = r25.p;
              r24 = r24[32];
              r25 = r25[0];
              r34 = r25.id;
              r23 = r23[1];
              r32 = r23.length;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r35 = r9;
              r33 = r10;
              r31 = r11;
              r23 = Reflect.apply(r23, r35, [r34, r33, r32, r31]);
              r23 = Reflect.apply(r24, r18, [r14, r23]);
              r1[8] = r20;
              block = 1024; continue;
            case 807:
              handler = 1171;
              r1[8] = r20;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 830:
              handler = 1171;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 839:
              handler = 1171;
              r25 = r1[5];
              r23 = r1[6];
              r24 = r1[7];
              r6 = r24;
              r1[8] = r20;
              r25[5] = r24;
              r23 = r23.p;
              r23 = r23[27];
              r25 = r23.current;
              if (r25 == r12) { block = 981; continue; }
              r23 = r1[5];
              r26 = r1[6];
              r24 = r25.injectJavaScript;
              r27 = r26.p.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[29];
              r27 = Reflect.apply(r28, r18, [r27]);
              r27 = r27.pickFailScript;
              r26 = r26[0];
              r26 = r26.id;
              r28 = H.globalValue("String");
              r29 = r23[5];
              r30 = r29 == r12;
              r23 = void 0;
              if (r30) { block = 953; continue; }
              r23 = r29.message;
            case 953:
              handler = 1171;
              if (r23) { block = 964; continue; }
              r29 = r1[5];
              r23 = r29[5];
            case 964:
              handler = 1171;
              r23 = Reflect.apply(r28, r18, [r23]);
              r23 = Reflect.apply(r27, r18, [r26, r13, r23]);
              r23 = Reflect.apply(r24, r25, [r23]);
            case 981:
              handler = 1171;
              r23 = r1[6];
              r24 = r23.p;
              r24 = r24[32];
              r23 = r23[0];
              r25 = r23.id;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r15, [r25]);
              r23 = Reflect.apply(r24, r18, [r14, r23]);
            case 1024:
              handler = 1171;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1043:
              handler = 1171;
              if (r3 === r5) { block = 1162; continue; }
              if (r3 === r4) { block = 1143; continue; }
              r1[6] = r19;
              r23 = H.scope(null);
              r1[5] = r23;
              r23[0] = r18;
              r23[1] = r18;
              r23[2] = r18;
              r23[3] = r18;
              r23[4] = r18;
              r1[8] = r5;
              r24 = r17[0];
              r23 = r17[1];
              r23 = r23[34];
              r23 = Reflect.apply(r24, r18, [r23]);
              r23 = r23.pickLocalFiles;
              r24 = Reflect.apply(r23, r18, []);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1143:
              handler = 1171;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1162:
              handler = 1171;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1171:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[7] = r23;
              r23 = r1[8];
              if (r20 === r23) { block = 1236; continue; }
              if (r5 === r23) { block = 1227; continue; }
              if (r4 === r23) { block = 1218; continue; }
              if (r7 === r23) { block = 1209; continue; }
              r1[9] = r21;
              block = 98; continue;
            case 1209:
              handler = -1;
              r1[9] = r22;
              block = 98; continue;
            case 1218:
              handler = -1;
              r1[9] = r7;
              block = 98; continue;
            case 1227:
              handler = -1;
              r1[9] = r5;
              block = 98; continue;
            case 1236:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1245:
              handler = -1;
              if (r3 === r5) { block = 1277; continue; }
              if (r3 === r4) { block = 1265; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1265:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1277:
              handler = -1;
              throw r0;
            case 1279:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37778 · ?anon_0_
  function make37778(env) {
    return H.capture(function fn37778() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 508; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = r14.p.p;
              r11 = false;
              r10 = globalThis;
              r9 = null;
              r8 = true;
              if (r16 === r7) { block = 474; continue; }
            case 61:
              handler = 439;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 306; continue; }
              if (r5 === r16) { block = 186; continue; }
              if (r3 === r5) { block = 177; continue; }
              if (r3 === r4) { block = 154; continue; }
              r19 = r1[0];
              r16 = r1[1];
              r19[0] = r0;
              r17 = r16.p;
              r18 = r17[46];
              r16 = r16[0];
              r17 = r16.id;
              r16 = {saved: null};
              r19 = r19[0];
              r19 = r19 === r8;
              r16.saved = r19;
              r16 = Reflect.apply(r18, r13, [r17, r8, r16]);
              r1[3] = r15;
              block = 287; continue;
            case 154:
              handler = 439;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 177:
              handler = 439;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 186:
              handler = 439;
              r16 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r15;
              r16[1] = r18;
              r18 = r17.p;
              r18 = r18[46];
              r17 = r17[0];
              r17 = r17.id;
              r20 = H.globalValue("String");
              r16 = r16[1];
              r21 = r16 == r9;
              r19 = void 0;
              if (r21) { block = 250; continue; }
              r19 = r16.message;
            case 250:
              handler = 439;
              if (r19) { block = 261; continue; }
              r16 = r1[0];
              r19 = r16[1];
            case 261:
              handler = 439;
              r16 = {code: "save-failed", message: null};
              r19 = Reflect.apply(r20, r13, [r19]);
              r16.message = r19;
              r16 = Reflect.apply(r18, r13, [r17, r11, r16]);
            case 287:
              handler = 439;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 306:
              handler = 439;
              if (r3 === r5) { block = 430; continue; }
              if (r3 === r4) { block = 411; continue; }
              r1[1] = r14;
              r16 = H.scope(null);
              r1[0] = r16;
              r16[0] = r13;
              r1[3] = r5;
              r17 = r12[0];
              r16 = r12[1];
              r16 = r16[34];
              r16 = Reflect.apply(r17, r13, [r16]);
              r18 = r16.saveLocalFile;
              r16 = r14[0];
              r17 = r16.name;
              r16 = r14[0];
              r16 = r16.base64;
              r17 = Reflect.apply(r18, r13, [r17, r16]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 411:
              handler = 439;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 430:
              handler = 439;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 439:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 465; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 465:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 474:
              handler = -1;
              if (r3 === r5) { block = 506; continue; }
              if (r3 === r4) { block = 494; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 494:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 506:
              handler = -1;
              throw r0;
            case 508:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37779 · ?anon_0_
  function make37779(env) {
    return H.capture(function fn37779() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 462; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = r14.p.p;
              r12 = void 0;
              r11 = false;
              r10 = globalThis;
              r9 = null;
              r8 = true;
              if (r16 === r7) { block = 428; continue; }
            case 61:
              handler = 393;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 282; continue; }
              if (r5 === r16) { block = 162; continue; }
              if (r3 === r5) { block = 153; continue; }
              if (r3 === r4) { block = 130; continue; }
              r16 = r1[1];
              r17 = r16.p;
              r18 = r17[46];
              r16 = r16[0];
              r17 = r16.id;
              r16 = {};
              r16 = Reflect.apply(r18, r12, [r17, r8, r16]);
              r1[3] = r15;
              block = 263; continue;
            case 130:
              handler = 393;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 153:
              handler = 393;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 162:
              handler = 393;
              r16 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r15;
              r16[0] = r18;
              r18 = r17.p;
              r18 = r18[46];
              r17 = r17[0];
              r17 = r17.id;
              r20 = H.globalValue("String");
              r16 = r16[0];
              r21 = r16 == r9;
              r19 = void 0;
              if (r21) { block = 226; continue; }
              r19 = r16.message;
            case 226:
              handler = 393;
              if (r19) { block = 237; continue; }
              r16 = r1[0];
              r19 = r16[0];
            case 237:
              handler = 393;
              r16 = {code: "clipboard-write-failed", message: null};
              r19 = Reflect.apply(r20, r12, [r19]);
              r16.message = r19;
              r16 = Reflect.apply(r18, r12, [r17, r11, r16]);
            case 263:
              handler = 393;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 282:
              handler = 393;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 365; continue; }
              r1[1] = r14;
              r16 = H.scope(null);
              r1[0] = r16;
              r1[3] = r5;
              r16 = r13[4];
              r18 = r16.Clipboard;
              r17 = r18.setString;
              r16 = r14[0];
              r16 = r16.text;
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 365:
              handler = 393;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 384:
              handler = 393;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 393:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 419; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 419:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 428:
              handler = -1;
              if (r3 === r5) { block = 460; continue; }
              if (r3 === r4) { block = 448; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 448:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 460:
              handler = -1;
              throw r0;
            case 462:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37780 · ?anon_0_
  function make37780(env) {
    return H.capture(function fn37780() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 609; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = r14.p.p;
              r11 = false;
              r10 = globalThis;
              r9 = null;
              r8 = true;
              if (r16 === r7) { block = 575; continue; }
            case 61:
              handler = 540;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 426; continue; }
              if (r5 === r16) { block = 306; continue; }
              if (r4 === r16) { block = 169; continue; }
              if (r3 === r5) { block = 160; continue; }
              if (r3 === r4) { block = 137; continue; }
              r16 = r1[1];
              r17 = r16.p;
              r18 = r17[46];
              r16 = r16[0];
              r17 = r16.id;
              r16 = {};
              r16 = Reflect.apply(r18, r13, [r17, r8, r16]);
              r1[3] = r15;
              block = 407; continue;
            case 137:
              handler = 540;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 160:
              handler = 540;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 169:
              handler = 540;
              if (r3 === r5) { block = 297; continue; }
              if (r3 === r4) { block = 274; continue; }
              r17 = r1[0];
              r16 = r1[1];
              r17[0] = r0;
              r19 = r16.p.p;
              r20 = r19[0];
              r18 = r19[1];
              r18 = r18[35];
              r18 = Reflect.apply(r20, r13, [r18]);
              r18 = r18.shareFileToOtherApp;
              r17 = r17[0];
              r19 = r19[19];
              r16 = r16[0];
              r16 = r16.name;
              r16 = Reflect.apply(r19, r13, [r16]);
              r17 = Reflect.apply(r18, r13, [r17, r16]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 274:
              handler = 540;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 297:
              handler = 540;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 306:
              handler = 540;
              r16 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r15;
              r16[1] = r18;
              r18 = r17.p;
              r18 = r18[46];
              r17 = r17[0];
              r17 = r17.id;
              r20 = H.globalValue("String");
              r16 = r16[1];
              r21 = r16 == r9;
              r19 = void 0;
              if (r21) { block = 370; continue; }
              r19 = r16.message;
            case 370:
              handler = 540;
              if (r19) { block = 381; continue; }
              r16 = r1[0];
              r19 = r16[1];
            case 381:
              handler = 540;
              r16 = {code: "share-failed", message: null};
              r19 = Reflect.apply(r20, r13, [r19]);
              r16.message = r19;
              r16 = Reflect.apply(r18, r13, [r17, r11, r16]);
            case 407:
              handler = 540;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 426:
              handler = 540;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 512; continue; }
              r1[1] = r14;
              r16 = H.scope(null);
              r1[0] = r16;
              r16[0] = r13;
              r1[3] = r5;
              r18 = r12[20];
              r16 = r14[0];
              r17 = r16.name;
              r16 = r14[0];
              r16 = r16.base64;
              r17 = Reflect.apply(r18, r13, [r17, r16]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 512:
              handler = 540;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 531:
              handler = 540;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 540:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 566; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 566:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 575:
              handler = -1;
              if (r3 === r5) { block = 607; continue; }
              if (r3 === r4) { block = 595; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 595:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 607:
              handler = -1;
              throw r0;
            case 609:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37781 · ?anon_0_
  function make37781(env) {
    return H.capture(function fn37781() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 465; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = r14.p.p;
              r11 = false;
              r10 = globalThis;
              r9 = null;
              r8 = true;
              if (r16 === r7) { block = 431; continue; }
            case 61:
              handler = 396;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 298; continue; }
              if (r5 === r16) { block = 172; continue; }
              if (r3 === r5) { block = 163; continue; }
              if (r3 === r4) { block = 140; continue; }
              r16 = r1[0];
              r17 = r1[1];
              r16[0] = r0;
              r18 = r17.p;
              r18 = r18[48];
              r17 = r17[0];
              r17 = r17.id;
              r16 = r16[0];
              r16 = Reflect.apply(r18, r13, [r17, r8, r16]);
              r1[3] = r15;
              block = 279; continue;
            case 140:
              handler = 396;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 163:
              handler = 396;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 172:
              handler = 396;
              r19 = r1[0];
              r16 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r15;
              r19[1] = r17;
              r17 = r16.p;
              r18 = r17[48];
              r16 = r16[0];
              r17 = r16.id;
              r16 = {status: 0, headers: null, body: null};
              r20 = {};
              r16.headers = r20;
              r20 = H.globalValue("String");
              r21 = r19[1];
              r22 = r21 == r9;
              r19 = void 0;
              if (r22) { block = 252; continue; }
              r19 = r21.message;
            case 252:
              handler = 396;
              if (r19) { block = 263; continue; }
              r21 = r1[0];
              r19 = r21[1];
            case 263:
              handler = 396;
              r19 = Reflect.apply(r20, r13, [r19]);
              r16.body = r19;
              r16 = Reflect.apply(r18, r13, [r17, r11, r16]);
            case 279:
              handler = 396;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 298:
              handler = 396;
              if (r3 === r5) { block = 387; continue; }
              if (r3 === r4) { block = 368; continue; }
              r1[1] = r14;
              r16 = H.scope(null);
              r1[0] = r16;
              r16[0] = r13;
              r1[3] = r5;
              r17 = r12[22];
              r16 = r14[0];
              r17 = Reflect.apply(r17, r13, [r16]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 368:
              handler = 396;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 387:
              handler = 396;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 396:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 422; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 422:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 431:
              handler = -1;
              if (r3 === r5) { block = 463; continue; }
              if (r3 === r4) { block = 451; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 451:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 463:
              handler = -1;
              throw r0;
            case 465:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37782 · ?anon_0_
  function make37782(env) {
    return H.capture(function fn37782() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1444; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = void 0;
              r20 = "";
              r19 = null;
              r18 = 4;
              r17 = 5;
              r16 = 6;
              r15 = "keys";
              r14 = "remove";
              r13 = "set";
              r12 = env.p;
              r11 = "get";
              r10 = false;
              r9 = globalThis;
              r8 = true;
              if (r23 === r7) { block = 1410; continue; }
            case 86:
              handler = 1375;
              r2 = r4;
              r1[12] = r4;
              r23 = r1[11];
              if (r22 === r23) { block = 824; continue; }
              if (r5 === r23) { block = 704; continue; }
              if (r4 === r23) { block = 575; continue; }
              if (r7 === r23) { block = 389; continue; }
              if (r18 === r23) { block = 301; continue; }
              if (r17 === r23) { block = 213; continue; }
              if (r3 === r5) { block = 204; continue; }
              if (r3 === r4) { block = 181; continue; }
              r23 = r1[5];
              r24 = r23.p;
              r24 = r24[46];
              r23 = r23[0];
              r23 = r23.id;
              r23 = Reflect.apply(r24, r21, [r23, r8, r19]);
              r1[9] = r22;
              block = 805; continue;
            case 181:
              handler = 1375;
              r1[9] = r22;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 204:
              handler = 1375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 213:
              handler = 1375;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 269; continue; }
              r25 = r1[1];
              r24 = r1[2];
              r23 = r1[3];
              H.own(r25, "keys", r0);
              r23 = Reflect.apply(r23, r21, [r24, r8, r25]);
              r1[9] = r22;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 269:
              handler = 1375;
              r1[9] = r22;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 292:
              handler = 1375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 301:
              handler = 1375;
              if (r3 === r5) { block = 380; continue; }
              if (r3 === r4) { block = 357; continue; }
              r25 = r1[4];
              r24 = r1[8];
              r23 = r1[7];
              H.own(r25, "removed", r0);
              r23 = Reflect.apply(r23, r21, [r24, r8, r25]);
              r1[9] = r22;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 357:
              handler = 1375;
              r1[9] = r22;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 380:
              handler = 1375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 389:
              handler = 1375;
              if (r3 === r5) { block = 566; continue; }
              if (r3 === r4) { block = 543; continue; }
              r23 = r1[6];
              r24 = r1[5];
              r23[1] = r0;
              r25 = r24.p;
              r26 = r25[46];
              r24 = r24[0];
              r25 = r24.id;
              r24 = r23[1];
              r24 = r24.ok;
              r23 = r23[1];
              r23 = r23.ok;
              r28 = r1[6];
              if (r23) { block = 491; continue; }
              r23 = {code: null, message: null};
              r27 = r28[1];
              r27 = r27.code;
              r23.code = r27;
              r27 = r28[1];
              r27 = r27.message;
              r23.message = r27;
              block = 513; continue;
            case 491:
              handler = 1375;
              r27 = {bytes: null};
              r28 = r28[1];
              r28 = r28.bytes;
              r27.bytes = r28;
              r23 = r27;
            case 513:
              handler = 1375;
              r23 = Reflect.apply(r26, r21, [r25, r24, r23]);
              r1[9] = r22;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 543:
              handler = 1375;
              r1[9] = r22;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 566:
              handler = 1375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 575:
              handler = 1375;
              if (r3 === r5) { block = 695; continue; }
              if (r3 === r4) { block = 672; continue; }
              r23 = r1[6];
              r24 = r1[5];
              r23[0] = r0;
              r25 = r24.p;
              r25 = r25[46];
              r24 = r24[0];
              r24 = r24.id;
              r23 = r23[0];
              if (r23 === r19) { block = 640; continue; }
              r26 = r1[6];
              r23 = {value: null};
              r26 = r26[0];
              r23.value = r26;
              block = 642; continue;
            case 640:
              handler = 1375;
              r23 = {};
            case 642:
              handler = 1375;
              r23 = Reflect.apply(r25, r21, [r24, r8, r23]);
              r1[9] = r22;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 672:
              handler = 1375;
              r1[9] = r22;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 695:
              handler = 1375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 704:
              handler = 1375;
              r23 = r1[6];
              r24 = r1[5];
              r25 = r1[10];
              r6 = r25;
              r1[9] = r22;
              r23[2] = r25;
              r25 = r24.p;
              r25 = r25[46];
              r24 = r24[0];
              r24 = r24.id;
              r27 = H.globalValue("String");
              r23 = r23[2];
              r28 = r23 == r19;
              r26 = void 0;
              if (r28) { block = 768; continue; }
              r26 = r23.message;
            case 768:
              handler = 1375;
              if (r26) { block = 779; continue; }
              r23 = r1[6];
              r26 = r23[2];
            case 779:
              handler = 1375;
              r23 = {code: "store-failed", message: null};
              r26 = Reflect.apply(r27, r21, [r26]);
              r23.message = r26;
              r23 = Reflect.apply(r25, r21, [r24, r10, r23]);
            case 805:
              handler = 1375;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 824:
              handler = 1375;
              if (r3 === r5) { block = 1366; continue; }
              if (r3 === r4) { block = 1347; continue; }
              r1[5] = r12;
              r23 = H.scope(null);
              r1[6] = r23;
              r23[0] = r21;
              r23[1] = r21;
              r1[9] = r5;
              r23 = r12[0];
              r23 = r23.op;
              if (r23 === r11) { block = 1279; continue; }
              r23 = r12[0];
              r23 = r23.op;
              if (r23 === r13) { block = 1185; continue; }
              r23 = r12[0];
              r23 = r23.op;
              if (r23 === r14) { block = 1086; continue; }
              r23 = r12[0];
              r23 = r23.op;
              if (r23 === r15) { block = 992; continue; }
              r23 = r12.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[37];
              r23 = Reflect.apply(r24, r21, [r23]);
              r24 = r23.clearStore;
              r23 = r12[2];
              r24 = Reflect.apply(r24, r21, [r23]);
              r1[11] = r16;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 992:
              handler = 1375;
              r23 = r12.p;
              r23 = r23[46];
              r1[3] = r23;
              r23 = r12[0];
              r23 = r23.id;
              r1[2] = r23;
              r23 = {};
              r1[1] = r23;
              r23 = r12.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[37];
              r23 = Reflect.apply(r24, r21, [r23]);
              r24 = r23.listStoreKeys;
              r23 = r12[2];
              r24 = Reflect.apply(r24, r21, [r23]);
              r1[11] = r17;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1086:
              handler = 1375;
              r23 = r12.p;
              r23 = r23[46];
              r1[7] = r23;
              r23 = r12[0];
              r23 = r23.id;
              r1[8] = r23;
              r23 = {};
              r1[4] = r23;
              r23 = r12.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[37];
              r23 = Reflect.apply(r24, r21, [r23]);
              r25 = r23.removeStoreValue;
              r24 = r12[2];
              r23 = r12[1];
              r24 = Reflect.apply(r25, r21, [r24, r23]);
              r1[11] = r18;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1185:
              handler = 1375;
              r23 = r12.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[37];
              r23 = Reflect.apply(r24, r21, [r23]);
              r26 = r23.writeStoreValue;
              r25 = r12[2];
              r24 = r12[1];
              r23 = r12[0];
              r23 = r23.value;
              r1[0] = r23;
              if (!(r23 == r19)) { block = 1241; continue; }
              r1[0] = r20;
            case 1241:
              handler = 1375;
              r23 = r1[0];
              r24 = Reflect.apply(r26, r21, [r25, r24, r23]);
              r1[11] = r7;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1279:
              handler = 1375;
              r23 = r12.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[37];
              r23 = Reflect.apply(r24, r21, [r23]);
              r25 = r23.readStoreValue;
              r24 = r12[2];
              r23 = r12[1];
              r24 = Reflect.apply(r25, r21, [r24, r23]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1347:
              handler = 1375;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1366:
              handler = 1375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1375:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[10] = r23;
              r23 = r1[9];
              if (r22 === r23) { block = 1401; continue; }
              r1[11] = r5;
              block = 86; continue;
            case 1401:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1410:
              handler = -1;
              if (r3 === r5) { block = 1442; continue; }
              if (r3 === r4) { block = 1430; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1430:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1442:
              handler = -1;
              throw r0;
            case 1444:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37783
  function make37783(env) {
    return H.capture(function fn37783() {
      return void 0;
    }, env);
  }

  // F37784
  function make37784(env) {
    return H.capture(function fn37784(arg1, arg2) {
      const value = env[2];
      const get_toLowerCase = arg2.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, arg2, []);
      value[value2] = arg1;
      return void 0;
    }, env);
  }

  // F38692
  function make38692(env) {
    return H.capture(function fn38692(arg1) {
      const get_slug = arg1.slug;
      const value = env[0];
      const get_slug2 = value.slug;
      return get_slug === get_slug2;
    }, env);
  }

  // F38693
  function make38693(env) {
    return H.capture(function fn38693(arg1) {
      const get_slug = arg1.slug;
      const value = env[0];
      const get_slug2 = value.slug;
      return get_slug === get_slug2;
    }, env);
  }

  // F38694 · ?anon_0_
  function make38694(env) {
    return H.capture(function fn38694() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1770; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r22 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 5;
              r20 = 0;
              r19 = true;
              r18 = void 0;
              r17 = env.p;
              r16 = r17.p;
              r15 = false;
              r14 = globalThis;
              r13 = "extensions.debug.reloading";
              r12 = "info";
              r11 = 4;
              r10 = null;
              r9 = 6;
              r8 = "ready";
              if (r22 === r7) { block = 1736; continue; }
            case 82:
              handler = 1675;
              r2 = r4;
              r1[7] = r4;
              r22 = r1[6];
              if (r20 === r22) { block = 1490; continue; }
              if (r5 === r22) { block = 1465; continue; }
              if (r4 === r22) { block = 1403; continue; }
              if (r7 === r22) { block = 672; continue; }
              if (r11 === r22) { block = 335; continue; }
              if (r21 === r22) { block = 252; continue; }
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 208; continue; }
              r22 = r1[2];
              r23 = r1[3];
              r22[4] = r0;
              r23 = r23.p;
              r23 = r23[1];
              if (r23) { block = 202; continue; }
              r22 = r22[4];
              r22 = r22.kind;
              if (!(r22 === r8)) { block = 202; continue; }
              r22 = r1[2];
              r23 = r1[3];
              r23 = r23.p.p;
              r23 = r23[15];
              r22 = make39123(r22);
              r22 = Reflect.apply(r23, r18, [r22]);
            case 202:
              handler = 1675;
              r1[5] = r4;
              block = 256; continue;
            case 208:
              handler = 1675;
              r1[5] = r20;
              r22 = r1[3];
              r22 = r22.p;
              r22[2] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 243:
              handler = 1675;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 252:
              handler = 1675;
              r1[5] = r4;
            case 256:
              handler = 1675;
              r23 = r1[3];
              r22 = r23.p;
              r24 = r22[1];
              if (r24) { block = 308; continue; }
              r23 = r23.p.p;
              r24 = r23[34];
              r24.current = r19;
              r24 = r23[26];
              r23 = make39124(r18);
              r23 = Reflect.apply(r24, r18, [r23]);
              r1[5] = r5;
              block = 1430; continue;
            case 308:
              handler = 1675;
              r1[5] = r20;
              r22[2] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 335:
              handler = 1675;
              if (r3 === r5) { block = 663; continue; }
              if (r3 === r4) { block = 628; continue; }
              r23 = r1[2];
              r22 = r1[3];
              r23[3] = r0;
              r24 = r22.p.p;
              r25 = r24[42];
              r24 = r23[3];
              r24 = r24.files;
              r25.current = r24;
              r25 = r23[2];
              r24 = r22.p.p.p;
              r26 = r24[0];
              r24 = r24[1];
              r24 = r24[25];
              r24 = Reflect.apply(r26, r18, [r24]);
              r26 = r24.packageSignature;
              r24 = r23[1];
              r24 = r24.files;
              r24 = Reflect.apply(r26, r18, [r24]);
              r25.lastInstalledSignature = r24;
              r25 = r23[2];
              r24 = r25.reloads;
              r24 = r24 + r5;
              r25.reloads = r24;
              r23 = r23[2];
              r23.lastFailed = r15;
              r22 = r22.p;
              r22 = r22[1];
              if (r22) { block = 593; continue; }
              r22 = r1[3];
              r22 = r22.p.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[31];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.notifyExtensionsChanged;
              r22 = Reflect.apply(r22, r18, []);
              r22 = r1[3];
              r1[5] = r7;
              r23 = r22.p.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[22];
              r23 = Reflect.apply(r24, r18, [r23]);
              r23 = r23.resolveInstalled;
              r22 = r22.p.p;
              r22 = r22[0];
              r22 = r22.slug;
              r23 = Reflect.apply(r23, r18, [r22]);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 593:
              handler = 1675;
              r1[5] = r20;
              r22 = r1[3];
              r22 = r22.p;
              r22[2] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 628:
              handler = 1675;
              r1[5] = r20;
              r22 = r1[3];
              r22 = r22.p;
              r22[2] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 663:
              handler = 1675;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 672:
              handler = 1675;
              if (r3 === r5) { block = 1394; continue; }
              if (r3 === r4) { block = 1359; continue; }
              r24 = r1[2];
              r22 = r1[3];
              r23 = r0.packages;
              r24[0] = r23;
              r22 = r22.p;
              r22 = r22[1];
              if (r22) { block = 1324; continue; }
              r22 = r1[2];
              r25 = r22[0];
              r24 = r25.find;
              r23 = r22.p;
              r23 = make39119(r23);
              r23 = Reflect.apply(r24, r25, [r23]);
              r22[1] = r23;
              r22 = r22[1];
              if (r22) { block = 791; continue; }
              r1[5] = r20;
              r22 = r1[3];
              r22 = r22.p;
              r22[2] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 791:
              handler = 1675;
              r22 = r1[2];
              r22 = r22[1];
              r22 = r22.devServer;
              r1[0] = r22;
              if (!(r22 == r10)) { block = 817; continue; }
              r1[0] = r10;
            case 817:
              handler = 1675;
              r22 = r1[3];
              r23 = r1[0];
              r22 = r22.p.p;
              r22 = r22[43];
              r22 = r22.current;
              if (r23 === r22) { block = 976; continue; }
              r22 = r1[2];
              r23 = r1[3];
              r23 = r23.p.p;
              r24 = r23[43];
              r22 = r22[1];
              r22 = r22.devServer;
              r1[1] = r22;
              if (!(r22 == r10)) { block = 883; continue; }
              r1[1] = r10;
            case 883:
              handler = 1675;
              r22 = r1[3];
              r23 = r1[1];
              r24.current = r23;
              r22 = r22.p;
              r22 = r22[1];
              if (r22) { block = 934; continue; }
              r22 = r1[2];
              r23 = r1[3];
              r23 = r23.p.p;
              r23 = r23[15];
              r22 = make39120(r22);
              r22 = Reflect.apply(r23, r18, [r22]);
            case 934:
              handler = 1675;
              r22 = r1[3];
              r22 = r22.p.p;
              r23 = r22[44];
              r23.current = r15;
              r23 = r22[34];
              r23.current = r19;
              r23 = r22[26];
              r22 = make39121(r18);
              r22 = Reflect.apply(r23, r18, [r22]);
            case 976:
              handler = 1675;
              r24 = r1[2];
              r22 = r1[3];
              r25 = r22.p.p;
              r23 = r25[41];
              r23 = r23.current;
              r24[2] = r23;
              r22 = r22.p.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[25];
              r22 = Reflect.apply(r23, r18, [r22]);
              r23 = r22.shouldReloadDev;
              r22 = {installed: null, remote: null, now: null, lastAttemptAt: null, lastFailed: null, lastInstalledSignature: null, reloads: null};
              r25 = r25[42];
              r25 = r25.current;
              r22.installed = r25;
              r25 = r24[1];
              r25 = r25.files;
              r22.remote = r25;
              r26 = H.globalValue("Date");
              r25 = r26.now;
              r25 = Reflect.apply(r25, r26, []);
              r22.now = r25;
              r25 = r24[2];
              r25 = r25.lastAttemptAt;
              r22.lastAttemptAt = r25;
              r25 = r24[2];
              r25 = r25.lastFailed;
              r22.lastFailed = r25;
              r25 = r24[2];
              r25 = r25.lastInstalledSignature;
              r22.lastInstalledSignature = r25;
              r24 = r24[2];
              r24 = r24.reloads;
              r22.reloads = r24;
              r22 = Reflect.apply(r23, r18, [r22]);
              if (r22) { block = 1183; continue; }
              r1[5] = r20;
              r22 = r1[3];
              r22 = r22.p;
              r22[2] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1183:
              handler = 1675;
              r22 = r1[2];
              r24 = r1[3];
              r25 = r22[2];
              r26 = H.globalValue("Date");
              r23 = r26.now;
              r23 = Reflect.apply(r23, r26, []);
              r25.lastAttemptAt = r23;
              r23 = r24.p.p;
              r26 = r23[32];
              r25 = r23[10];
              r25 = Reflect.apply(r25, r18, [r13]);
              r25 = Reflect.apply(r26, r18, [r12, r25]);
              r24 = r24.p.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[23];
              r24 = Reflect.apply(r25, r18, [r24]);
              r25 = r24.installDevPackage;
              r31 = r23[1];
              r30 = r22[1];
              r22 = r22.p.p.p;
              r22 = make39122(r22);
              r27 = Reflect.apply(r22, r18, []);
              r32 = void 0;
              r29 = void 0;
              r28 = void 0;
              r23 = Reflect.apply(r25, r32, [r31, r30, r29, r28, r27]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1324:
              handler = 1675;
              r1[5] = r20;
              r22 = r1[3];
              r22 = r22.p;
              r22[2] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1359:
              handler = 1675;
              r1[5] = r20;
              r22 = r1[3];
              r22 = r22.p;
              r22[2] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1394:
              handler = 1675;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1403:
              handler = 1675;
              r22 = r1[3];
              r1[5] = r5;
              r22 = r22.p.p;
              r22 = r22[41];
              r22 = r22.current;
              r22.lastFailed = r19;
            case 1430:
              handler = 1675;
              r1[5] = r20;
              r22 = r1[3];
              r22 = r22.p;
              r22[2] = r15;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1465:
              handler = 1675;
              r23 = r1[3];
              r22 = r1[4];
              r6 = r22;
              r1[5] = r20;
              r23 = r23.p;
              r23[2] = r15;
              throw r22;
            case 1490:
              handler = 1675;
              if (r3 === r5) { block = 1666; continue; }
              if (r3 === r4) { block = 1647; continue; }
              r1[3] = r17;
              r22 = H.scope(r16);
              r1[2] = r22;
              r22[0] = r18;
              r22[1] = r18;
              r22[2] = r18;
              r22[3] = r18;
              r22[4] = r18;
              r22 = r16[1];
              if (r22) { block = 1628; continue; }
              r22 = r16[2];
              if (r22) { block = 1628; continue; }
              r16[2] = r19;
              r1[5] = r4;
              r22 = r17.p.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[23];
              r22 = Reflect.apply(r23, r18, [r22]);
              r23 = r22.requestDevPackages;
              r22 = r17.p.p;
              r22 = r22[1];
              r23 = Reflect.apply(r23, r18, [r22]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1628:
              handler = 1675;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1647:
              handler = 1675;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1666:
              handler = 1675;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1675:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[4] = r22;
              r22 = r1[5];
              if (r20 === r22) { block = 1727; continue; }
              if (r5 === r22) { block = 1718; continue; }
              if (r4 === r22) { block = 1709; continue; }
              r1[6] = r21;
              block = 82; continue;
            case 1709:
              handler = -1;
              r1[6] = r4;
              block = 82; continue;
            case 1718:
              handler = -1;
              r1[6] = r5;
              block = 82; continue;
            case 1727:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1736:
              handler = -1;
              if (r3 === r5) { block = 1768; continue; }
              if (r3 === r4) { block = 1756; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1756:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1768:
              handler = -1;
              throw r0;
            case 1770:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39119
  function make39119(env) {
    return H.capture(function fn39119(arg1) {
      const get_slug = arg1.slug;
      const value = env[0];
      return get_slug === value;
    }, env);
  }

  // F39120
  function make39120(env) {
    return H.capture(function fn39120(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r3 = r4.kind;
      r2 = "ready";
      r1 = r4;
      if (!(!(r3 === r2))) {
        r3 = env;
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        r3 = r3[1];
        r3 = r3.devServer;
        r0 = null;
        if (!(!(r3 == r0))) {
          r3 = null;
        }
        H.own(r2, "devServer", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F39121
  function make39121(env) {
    return H.capture(function fn39121(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F39122
  function make39122(env) {
    return H.capture(function fn39122() {
      const scope = H.scope(null);
      const value = env[2];
      const get_default = value.default;
      const value2 = make39260(void 0);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make39261(scope);
    }, env);
  }

  // F39123
  function make39123(env) {
    return H.capture(function fn39123(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r3 = r5.kind;
      r2 = "ready";
      r1 = r5;
      if (!(!(r3 === r2))) {
        r3 = env;
        r2 = {};
        r8 = r2;
        r7 = r5;
        r4 = H.spread(r8, r7);
        r4 = r3[4];
        r4 = r4.record;
        r4 = r4.capabilities;
        r0 = null;
        if (!(!(r4 == r0))) {
          r4 = r5.capabilities;
        }
        H.own(r2, "capabilities", r4);
        r4 = r3[4];
        r4 = r4.record;
        r4 = r4.chrome;
        if (!(!(r4 == r0))) {
          r4 = "frame";
        }
        H.own(r2, "chrome", r4);
        r4 = r3[4];
        r4 = r4.record;
        r4 = r4.swipe;
        if (!(!(r4 == r0))) {
          r4 = "on";
        }
        H.own(r2, "swipe", r4);
        r4 = r3[4];
        r4 = r4.record;
        r4 = r4.swipeWhen;
        if (!(!(r4 == r0))) {
          r4 = r5.swipeWhen;
        }
        H.own(r2, "swipeWhen", r4);
        r3 = r3[4];
        r3 = r3.record;
        H.own(r2, "record", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F39124
  function make39124(env) {
    return H.capture(function fn39124(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F39260
  function make39260(env) {
    return H.capture(function fn39260(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make39312(scope));
    }, env);
  }

  // F39261
  function make39261(env) {
    return H.capture(function fn39261(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F39312 · ?anon_0_
  function make39312(env) {
    return H.capture(function fn39312(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 153; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 116; continue; }
              handler = 105;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 96; continue; }
              if (r3 === r4) { block = 77; continue; }
              r7 = r1[0];
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 77:
              handler = 105;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 96:
              handler = 105;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 105:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 116:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 139; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 139:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 151:
              handler = -1;
              throw r0;
            case 153:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2715(void 0);
};
