// Metro 1550 · isLocalNetworkHost
module.exports = function(H) {
  // F1551
  function make1551(env) {
    return H.capture(function module1550(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make11292(void 0);
      const fn_isLocalNetworkHost = make11293(scope);
      scope[6] = fn_isLocalNetworkHost;
      scope[8] = make11295(scope);
      scope[9] = make11296(scope);
      const fn_ensureLocalNetworkForHost = make11297(scope);
      scope[10] = fn_ensureLocalNetworkForHost;
      scope[11] = make11298(scope);
      scope[12] = make11300(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ensureLocalNetworkForHost = fn_ensureLocalNetworkForHost;
      exports.ensureLocalNetworkForUrl = make11299(scope);
      exports.isLocalNetworkHost = fn_isLocalNetworkHost;
      exports.isLocalNetworkUrl = make11294(scope);
      exports.resetLocalNetworkAccessForTest = make11301(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = [".local", ".lan", ".internal", ".home.arpa", ".test"];
      scope[3] = value5;
      const value6 = ["local", "lan", "internal", "home.arpa", "test"];
      scope[4] = value6;
      scope[7] = false;
      return void 0;
    }, env);
  }

  // F11292 · hostOf
  function make11292(env) {
    return H.capture(function hostOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.trim;
            r4 = Reflect.apply(r2, r3, []);
            if (r4) { block = 19; continue; }
            r1 = null;
            return r1;
          case 19:
            r3 = r4.replace;
            r5 = "";
            r2 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/", "i");
            r4 = Reflect.apply(r3, r4, [r2, r5]);
            r3 = r4.split;
            r2 = new RegExp("[/?#]", "");
            r2 = Reflect.apply(r3, r4, [r2]);
            r4 = r2[0];
            r1 = null;
            if (!(r4 == r1)) { block = 85; continue; }
            r4 = r5;
          case 85:
            if (r4) { block = 90; continue; }
            return r1;
          case 90:
            r3 = r4.startsWith;
            r2 = "[";
            r2 = Reflect.apply(r3, r4, [r2]);
            if (!r2) { block = 129; continue; }
            r3 = r4.indexOf;
            r2 = "]";
            r3 = Reflect.apply(r3, r4, [r2]);
            r0 = 0;
            if (r3 > r0) { block = 220; continue; }
          case 129:
            r6 = r4.replace;
            r2 = new RegExp(":\\d+$", "");
            r6 = Reflect.apply(r6, r4, [r2, r5]);
            r2 = r6.toLowerCase;
            r7 = Reflect.apply(r2, r6, []);
            r6 = r7.replace;
            r2 = new RegExp("^\\[|\\]$", "g");
            r7 = Reflect.apply(r6, r7, [r2, r5]);
            r6 = r7.replace;
            r2 = new RegExp("\\.$", "");
            r2 = Reflect.apply(r6, r7, [r2, r5]);
            if (r2) { block = 218; continue; }
            r2 = null;
          case 218:
            return r2;
          case 220:
            r2 = r4.slice;
            r0 = 1;
            r3 = Reflect.apply(r2, r4, [r0, r3]);
            r2 = r3.toLowerCase;
            r4 = Reflect.apply(r2, r3, []);
            r3 = r4.replace;
            r2 = new RegExp("\\.$", "");
            r2 = Reflect.apply(r3, r4, [r2, r5]);
            return r2;
        }
      }
    }, env);
  }

  // F11293 · isLocalNetworkHost
  function make11293(env) {
    return H.capture(function isLocalNetworkHost(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(null);
            r8 = arg1;
            r6 = r8.trim;
            r8 = Reflect.apply(r6, r8, []);
            r6 = r8.toLowerCase;
            r9 = Reflect.apply(r6, r8, []);
            r8 = r9.replace;
            r10 = "";
            r6 = new RegExp("^\\[|\\]$", "g");
            r9 = Reflect.apply(r8, r9, [r6, r10]);
            r8 = r9.replace;
            r6 = new RegExp("\\.$", "");
            r10 = Reflect.apply(r8, r9, [r6, r10]);
            r7[0] = r10;
            if (r10) { block = 92; continue; }
            r2 = false;
            return r2;
          case 92:
            r6 = "localhost";
            if (r10 === r6) { block = 616; continue; }
            r8 = r10.endsWith;
            r6 = ".localhost";
            r6 = Reflect.apply(r8, r10, [r6]);
            if (r6) { block = 616; continue; }
            r6 = "::1";
            if (r10 === r6) { block = 612; continue; }
            r6 = "::";
            if (r10 === r6) { block = 612; continue; }
            r6 = "0.0.0.0";
            if (r10 === r6) { block = 612; continue; }
            r8 = new RegExp("^127\\.", "");
            r6 = r8.test;
            r6 = Reflect.apply(r6, r8, [r10]);
            if (r6) { block = 608; continue; }
            r8 = r10.split;
            r6 = ".";
            r9 = Reflect.apply(r8, r10, [r6]);
            r6 = r9.length;
            r0 = 4;
            r2 = false;
            if (!(r6 === r0)) { block = 414; continue; }
            r8 = r9.map;
            r3 = void 0;
            r6 = make23093(r3);
            r6 = Reflect.apply(r8, r9, [r6]);
            r9 = r6.some;
            r8 = make23094(r3);
            r8 = Reflect.apply(r9, r6, [r8]);
            r2 = false;
            if (r8) { block = 414; continue; }
            r8 = r6[0];
            r0 = 10;
            r2 = true;
            if (r8 === r0) { block = 414; continue; }
            r8 = r6[0];
            r0 = 172;
            if (!(r8 === r0)) { block = 324; continue; }
            r8 = r6[1];
            r0 = 16;
            if (!(r8 >= r0)) { block = 324; continue; }
            r8 = r6[1];
            r0 = 31;
            r3 = r8 <= r0;
            r2 = true;
            if (r3) { block = 414; continue; }
          case 324:
            r8 = r6[0];
            r0 = 192;
            if (!(r8 === r0)) { block = 348; continue; }
            r8 = r6[1];
            r0 = 168;
            r2 = true;
            if (r8 === r0) { block = 414; continue; }
          case 348:
            r8 = r6[0];
            r0 = 100;
            if (!(r8 === r0)) { block = 386; continue; }
            r8 = r6[1];
            r0 = 64;
            if (!(r8 >= r0)) { block = 386; continue; }
            r8 = r6[1];
            r0 = 127;
            r3 = r8 <= r0;
            r2 = true;
            if (r3) { block = 414; continue; }
          case 386:
            r8 = r6[0];
            r0 = 169;
            r3 = r8 === r0;
            if (!r3) { block = 411; continue; }
            r6 = r6[1];
            r0 = 254;
            r3 = r6 === r0;
          case 411:
            r2 = r3;
          case 414:
            if (r2) { block = 604; continue; }
            r6 = r10.includes;
            r8 = ":";
            r6 = Reflect.apply(r6, r10, [r8]);
            r2 = false;
            if (!r6) { block = 556; continue; }
            r6 = r10.split;
            r6 = Reflect.apply(r6, r10, [r8]);
            r8 = r6[0];
            r6 = r8.toLowerCase;
            r9 = Reflect.apply(r6, r8, []);
            r8 = new RegExp("^[0-9a-f]{1,4}$", "");
            r6 = r8.test;
            r6 = Reflect.apply(r6, r8, [r9]);
            r2 = false;
            if (!r6) { block = 556; continue; }
            r6 = globalThis;
            r8 = H.globalValue("Number");
            r6 = r8.parseInt;
            r0 = 16;
            r6 = Reflect.apply(r6, r8, [r9, r0]);
            r0 = 65024;
            r1 = r6 & r0;
            r0 = 64512;
            r2 = true;
            if (r1 === r0) { block = 556; continue; }
            r0 = 65472;
            r1 = r6 & r0;
            r0 = 65152;
            r2 = r1 === r0;
          case 556:
            if (r2) { block = 600; continue; }
            r8 = env;
            r9 = r8[4];
            r6 = r9.includes;
            r6 = Reflect.apply(r6, r9, [r10]);
            if (r6) { block = 598; continue; }
            r9 = r8[3];
            r8 = r9.some;
            r7 = make23095(r7);
            r6 = Reflect.apply(r8, r9, [r7]);
          case 598:
            return r6;
          case 600:
            r2 = true;
            return r2;
          case 604:
            r2 = true;
            return r2;
          case 608:
            r2 = false;
            return r2;
          case 612:
            r2 = false;
            return r2;
          case 616:
            r2 = false;
            return r2;
        }
      }
    }, env);
  }

  // F11294 · isLocalNetworkUrl
  function make11294(env) {
    return H.capture(function isLocalNetworkUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.trim;
            r5 = Reflect.apply(r2, r3, []);
            r1 = null;
            r4 = null;
            if (!r5) { block = 275; continue; }
            r3 = r5.replace;
            r6 = "";
            r2 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/", "i");
            r5 = Reflect.apply(r3, r5, [r2, r6]);
            r3 = r5.split;
            r2 = new RegExp("[/?#]", "");
            r2 = Reflect.apply(r3, r5, [r2]);
            r5 = r2[0];
            if (!(r5 == r1)) { block = 86; continue; }
            r5 = r6;
          case 86:
            r4 = null;
            if (!r5) { block = 275; continue; }
            r3 = r5.startsWith;
            r2 = "[";
            r2 = Reflect.apply(r3, r5, [r2]);
            if (!r2) { block = 133; continue; }
            r3 = r5.indexOf;
            r2 = "]";
            r3 = Reflect.apply(r3, r5, [r2]);
            r0 = 0;
            if (r3 > r0) { block = 227; continue; }
          case 133:
            r7 = r5.replace;
            r2 = new RegExp(":\\d+$", "");
            r7 = Reflect.apply(r7, r5, [r2, r6]);
            r2 = r7.toLowerCase;
            r8 = Reflect.apply(r2, r7, []);
            r7 = r8.replace;
            r2 = new RegExp("^\\[|\\]$", "g");
            r8 = Reflect.apply(r7, r8, [r2, r6]);
            r7 = r8.replace;
            r2 = new RegExp("\\.$", "");
            r2 = Reflect.apply(r7, r8, [r2, r6]);
            if (r2) { block = 222; continue; }
            r2 = null;
          case 222:
            r4 = r2;
            block = 275; continue;
          case 227:
            r2 = r5.slice;
            r0 = 1;
            r3 = Reflect.apply(r2, r5, [r0, r3]);
            r2 = r3.toLowerCase;
            r5 = Reflect.apply(r2, r3, []);
            r3 = r5.replace;
            r2 = new RegExp("\\.$", "");
            r4 = Reflect.apply(r3, r5, [r2, r6]);
          case 275:
            r2 = r4 !== r1;
            if (!r2) { block = 296; continue; }
            r3 = env;
            r3 = r3[6];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r4]);
          case 296:
            return r2;
        }
      }
    }, env);
  }

  // F11295 · showOpenSettingsPrompt
  function make11295(env) {
    return H.capture(function showOpenSettingsPrompt() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F11296 · _showOpenSettingsPrompt
  function make11296(env) {
    return H.capture(function _showOpenSettingsPrompt() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23096(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F11297 · ensureLocalNetworkForHost
  function make11297(env) {
    return H.capture(function ensureLocalNetworkForHost(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F11298 · _ensureLocalNetworkForHost
  function make11298(env) {
    return H.capture(function _ensureLocalNetworkForHost() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23097(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F11299 · ensureLocalNetworkForUrl
  function make11299(env) {
    return H.capture(function ensureLocalNetworkForUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F11300 · _ensureLocalNetworkForUrl
  function make11300(env) {
    return H.capture(function _ensureLocalNetworkForUrl() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23098(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F11301 · resetLocalNetworkAccessForTest
  function make11301(env) {
    return H.capture(function resetLocalNetworkAccessForTest() {
      env[7] = false;
      return void 0;
    }, env);
  }

  // F23093
  function make23093(env) {
    return H.capture(function fn23093(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = new RegExp("^\\d{1,3}$", "");
      r1 = r2.test;
      r2 = Reflect.apply(r1, r2, [r3]);
      r1 = -1;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("Number");
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F23094
  function make23094(env) {
    return H.capture(function fn23094(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = 0;
      r1 = r3 < r0;
      if (!(r1)) {
        r0 = 255;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F23095
  function make23095(env) {
    return H.capture(function fn23095(arg1) {
      const value = env[0];
      const get_endsWith = value.endsWith;
      return Reflect.apply(get_endsWith, value, [arg1]);
    }, env);
  }

  // F23096
  function make23096(env) {
    return H.capture(function fn23096() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31984(scope));
    }, env);
  }

  // F23097
  function make23097(env) {
    return H.capture(function fn23097(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31985(scope));
    }, env);
  }

  // F23098
  function make23098(env) {
    return H.capture(function fn23098(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make31986(scope));
    }, env);
  }

  // F31984 · ?anon_0_
  function make31984(env) {
    return H.capture(function fn31984() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 461; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 424; continue; }
              handler = 413;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 244; continue; }
              r5 = 1;
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 216; continue; }
              r9 = r1[0];
              r5 = r1[1];
              r7 = r0.t;
              r9[0] = r7;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[4];
              r8 = void 0;
              r5 = Reflect.apply(r7, r8, [r5]);
              r7 = r5.showToast;
              r5 = {text: null, tone: "warn", holdMs: 8000, actions: null};
              r11 = r9[0];
              r10 = "devices.network.lanNeedPermission";
              r10 = Reflect.apply(r11, r8, [r10]);
              r5.text = r10;
              r10 = {label: null, onPress: null};
              r12 = r9[0];
              r11 = "chat.notice.openSettings";
              r11 = Reflect.apply(r12, r8, [r11]);
              r10.label = r11;
              r9 = r9.p;
              r9 = make36691(r9);
              r10.onPress = r9;
              r9 = [];
              r9[0] = r10;
              r5.actions = r9;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 216:
              handler = 413;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 235:
              handler = 413;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 244:
              handler = 413;
              r5 = 1;
              if (r3 === r5) { block = 404; continue; }
              if (r3 === r4) { block = 385; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(r7);
              r1[0] = r8;
              r10 = void 0;
              r8[0] = r10;
              r8 = r7[7];
              if (r8) { block = 366; continue; }
              r8 = true;
              r7[7] = r8;
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[3];
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r7[1];
              r8 = r8[2];
              r7 = r7[1];
              r7 = r7.paths;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 366:
              handler = 413;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 385:
              handler = 413;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 404:
              handler = 413;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 413:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 424:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 459; continue; }
              if (r3 === r4) { block = 447; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 447:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 459:
              handler = -1;
              throw r0;
            case 461:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31985 · ?anon_0_
  function make31985(env) {
    return H.capture(function fn31985(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 456; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 419; continue; }
              handler = 408;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 258; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: false, done: true};
              return r7;
            case 93:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 408;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r7 = r1[1];
              r7[0] = r0;
              r9 = r7[0];
              r8 = "granted";
              if (r9 === r8) { block = 205; continue; }
              r8 = r7[0];
              r7 = "unsupported";
              if (r8 === r7) { block = 205; continue; }
              r7 = r1[2];
              r8 = r7[8];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 205:
              handler = 408;
              r7 = r1[2];
              r5 = false;
              r7[7] = r5;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 230:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 258:
              handler = 408;
              r5 = 1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 380; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r10 = r1[0];
              r8 = void 0;
              r9[0] = r8;
              r9 = r7[6];
              r9 = Reflect.apply(r9, r8, [r10]);
              if (r9) { block = 326; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {value: true, done: true};
              return r9;
            case 326:
              handler = 408;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.ensureLocalNetworkPermission;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 380:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 399:
              handler = 408;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 408:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 419:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 442; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 442:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 454:
              handler = -1;
              throw r0;
            case 456:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31986 · ?anon_0_
  function make31986(env) {
    return H.capture(function fn31986(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 200; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 163; continue; }
              handler = 152;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 124; continue; }
              r5 = env.p;
              r9 = r1[0];
              r7 = r5[5];
              r8 = void 0;
              r7 = Reflect.apply(r7, r8, [r9]);
              r9 = null;
              if (r7 === r9) { block = 109; continue; }
              r5 = r5[10];
              r7 = Reflect.apply(r5, r8, [r7]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 109:
              handler = 152;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 124:
              handler = 152;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 143:
              handler = 152;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 152:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 163:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 186; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 186:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 198:
              handler = -1;
              throw r0;
            case 200:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36691 · onPress
  function make36691(env) {
    return H.capture(function onPress() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const value5 = value2[5];
      const get_paths = value2.paths;
      const value6 = value4(value5, get_paths);
      const get_then = value6.then;
      const value7 = make38304(void 0);
      Reflect.apply(get_then, value6, [value7]);
      return void 0;
    }, env);
  }

  // F38304
  function make38304(env) {
    return H.capture(function fn38304(arg1) {
      const get_openPermissionSettings = arg1.openPermissionSettings;
      return Reflect.apply(get_openPermissionSettings, arg1, ["app-details"]);
    }, env);
  }

  return make1551(void 0);
};
