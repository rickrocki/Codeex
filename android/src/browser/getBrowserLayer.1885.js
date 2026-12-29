// Metro 1885 · getBrowserLayer
module.exports = function(H) {
  // F1886
  function make1886(env) {
    return H.capture(function module1885(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make13250(scope);
      scope[9] = make13252(scope);
      scope[10] = make13253(scope);
      scope[11] = make13257(scope);
      scope[12] = make13258(scope);
      scope[13] = make13259(scope);
      scope[14] = make13260(scope);
      scope[15] = make13261(scope);
      scope[16] = make13262(scope);
      scope[17] = make13263(scope);
      scope[18] = make13264(scope);
      scope[19] = make13265(scope);
      scope[20] = make13266(scope);
      scope[21] = make13268(scope);
      scope[22] = make13270(scope);
      scope[23] = make13272(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getBrowserLayer = make13248(scope);
      exports.hideBrowserLayer = make13254(scope);
      exports.isBrowserRailManaged = make13251(scope);
      exports.openBrowserAddress = make13267(scope);
      exports.openBrowserAddressInPlace = make13271(scope);
      exports.openBrowserUrl = make13269(scope);
      exports.showBrowserLayer = make13255(scope);
      exports.standaloneIsActive = make13256(scope);
      exports.subscribeBrowserLayer = make13249(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const value6 = {visible: false, initialUrl: null, everOpened: false};
      scope[3] = value6;
      scope[4] = false;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[5] = value8;
      scope[6] = 0;
      scope[7] = null;
      const get_DeviceEventEmitter = imported3.DeviceEventEmitter;
      const get_addListener = get_DeviceEventEmitter.addListener;
      const value9 = make13273(scope);
      Reflect.apply(get_addListener, get_DeviceEventEmitter, ["dsh.browser.taskRemoved", value9]);
      return void 0;
    }, env);
  }

  // F13248 · getBrowserLayer
  function make13248(env) {
    return H.capture(function getBrowserLayer() {
      return env[3];
    }, env);
  }

  // F13249 · subscribeBrowserLayer
  function make13249(env) {
    return H.capture(function subscribeBrowserLayer(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24307(scope);
    }, env);
  }

  // F13250 · ensureBrowserRail
  function make13250(env) {
    return H.capture(function ensureBrowserRail() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = r2[7];
      r0 = null;
      if (!(!(r1 === r0))) {
        r3 = r2[0];
        r1 = r2[1];
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r4 = r1.registerEdgeRailEntry;
        r3 = {labelKey: "misc.rail.browser", restore: null, minimize: null};
        r1 = make24308(r2);
        r3.restore = r1;
        r1 = make24309(r2);
        r3.minimize = r1;
        r1 = "browser";
        r1 = Reflect.apply(r4, r0, [r1, r3]);
        r2[7] = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13251 · isBrowserRailManaged
  function make13251(env) {
    return H.capture(function isBrowserRailManaged() {
      const value = env[7];
      return value !== null;
    }, env);
  }

  // F13252 · syncBrowserRailHighlight
  function make13252(env) {
    return H.capture(function syncBrowserRailHighlight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[4];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = arg1;
      if (!(r2)) {
        r3 = r1.restoreFromStack;
        r2 = "browser";
        r2 = Reflect.apply(r3, r0, [r2]);
      } else {
        r2 = r1.minimizeToStack;
        r1 = {key: "browser", labelKey: "misc.rail.browser"};
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F13253 · publishLayer
  function make13253(env) {
    return H.capture(function publishLayer(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r2 = arg2;
              r0 = r1[3];
              r0 = r0.visible;
              if (!(r0 === r3)) { block = 36; continue; }
              r0 = r1[3];
              r0 = r0.initialUrl;
              if (r0 === r2) { block = 141; continue; }
            case 36:
              handler = -1;
              r0 = {visible: null, initialUrl: null, everOpened: null};
              r0.visible = r3;
              r0.initialUrl = r2;
              r2 = r1[3];
              r2 = r2.everOpened;
              if (r2) { block = 70; continue; }
              r2 = r3;
            case 70:
              handler = -1;
              r0.everOpened = r2;
              r1[3] = r0;
              if (!r3) { block = 91; continue; }
              r2 = r1[8];
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, []);
            case 91:
              handler = -1;
              r2 = r1[9];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, [r3]);
              r3 = r1[5];
              r1 = r3;
              r2 = H.begin(r1);
            case 112:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 139; continue; }
              handler = 132;
              r3 = Reflect.apply(r3, r0, []);
              block = 112; continue;
            case 132:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 139:
              handler = -1;
              return r0;
            case 141:
              handler = -1;
              r0 = void 0;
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

  // F13254 · hideBrowserLayer
  function make13254(env) {
    return H.capture(function hideBrowserLayer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[3];
      r4 = r4.visible;
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[5];
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.flushBrowser;
      r4 = Reflect.apply(r4, r0, []);
      r3 = r3[10];
      r2 = null;
      r1 = false;
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r0;
    }, env);
  }

  // F13255 · showBrowserLayer
  function make13255(env) {
    return H.capture(function showBrowserLayer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[3];
      r3 = r3.visible;
      if (!(r3)) {
        r3 = r2[7];
        r0 = null;
        if (!(!(r3 === r0))) {
          r4 = r2[0];
          r3 = r2[1];
          r3 = r3[3];
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
          r5 = r3.registerEdgeRailEntry;
          r4 = {labelKey: "misc.rail.browser", restore: null, minimize: null};
          r3 = make24308(r2);
          r4.restore = r3;
          r3 = make24309(r2);
          r4.minimize = r3;
          r3 = "browser";
          r3 = Reflect.apply(r5, r0, [r3, r4]);
          r2[7] = r3;
        }
        r3 = r2[10];
        r2 = r2[3];
        r2 = r2.initialUrl;
        r1 = true;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1, r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13256 · standaloneIsActive
  function make13256(env) {
    return H.capture(function standaloneIsActive() {
      return env[4];
    }, env);
  }

  // F13257 · launchStandalone
  function make13257(env) {
    return H.capture(function launchStandalone(arg1, arg2) {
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

  // F13258 · _launchStandalone
  function make13258(env) {
    return H.capture(function _launchStandalone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24310(r4);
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

  // F13259 · waitForPreviewReady
  function make13259(env) {
    return H.capture(function waitForPreviewReady() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = 15000;
      }
      r3 = env;
      r2 = H.scope(env);
      r2[0] = r4;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[6];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.getPreviewSnapshot;
      r3 = Reflect.apply(r3, r1, []);
      r5 = r3.phase;
      r4 = "ready";
      if (!(r5 === r4)) {
        r5 = r3.phase;
        r4 = "error";
        if (!(r5 === r4)) {
          r4 = r3.phase;
          r3 = "closed";
          if (!(r4 === r3)) {
            r3 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = void 0;
            r6 = make24311(r2);
            r7 = r3;
            r2 = Reflect.construct(r4, [r6]);
            r2 = H.isObject(r2) ? r2 : r3;
            return r2;
          }
        }
        r2 = globalThis;
        r3 = H.globalValue("Promise");
        r2 = r3.resolve;
        r1 = false;
        r2 = Reflect.apply(r2, r3, [r1]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r1 = true;
      r2 = Reflect.apply(r2, r3, [r1]);
      return r2;
    }, env);
  }

  // F13260 · showLayer
  function make13260(env) {
    return H.capture(function showLayer(arg1) {
      env[4] = false;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_hidePreview = value4.hidePreview;
      get_hidePreview();
      const value5 = env[10];
      value5(true, arg1);
      return void 0;
    }, env);
  }

  // F13261 · openHome
  function make13261(env) {
    return H.capture(function openHome(arg1) {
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

  // F13262 · _openHome
  function make13262(env) {
    return H.capture(function _openHome() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24312(r4);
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

  // F13263 · openDirect
  function make13263(env) {
    return H.capture(function openDirect(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F13264 · _openDirect
  function make13264(env) {
    return H.capture(function _openDirect() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24313(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F13265 · openLocal
  function make13265(env) {
    return H.capture(function openLocal(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F13266 · _openLocal
  function make13266(env) {
    return H.capture(function _openLocal() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24314(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F13267 · openBrowserAddress
  function make13267(env) {
    return H.capture(function openBrowserAddress(arg1) {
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

  // F13268 · _openBrowserAddress
  function make13268(env) {
    return H.capture(function _openBrowserAddress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24315(r4);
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

  // F13269 · openBrowserUrl
  function make13269(env) {
    return H.capture(function openBrowserUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F13270 · _openBrowserUrl
  function make13270(env) {
    return H.capture(function _openBrowserUrl() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24316(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F13271 · openBrowserAddressInPlace
  function make13271(env) {
    return H.capture(function openBrowserAddressInPlace(arg1) {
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

  // F13272 · _openBrowserAddressInPlace
  function make13272(env) {
    return H.capture(function _openBrowserAddressInPlace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24317(r4);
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

  // F13273
  function make13273(env) {
    return H.capture(function fn13273() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = false;
              r1[4] = r0;
              r3 = r1[0];
              r2 = r1[1];
              r4 = r2[5];
              r0 = void 0;
              r4 = Reflect.apply(r3, r0, [r4]);
              r4 = r4.flushBrowser;
              r4 = Reflect.apply(r4, r0, []);
              r5 = r1[7];
              r4 = null;
              if (r5 === r4) { block = 56; continue; }
              r5 = Reflect.apply(r5, r0, []);
              r1[7] = r4;
            case 56:
              handler = -1;
              r2 = r2[4];
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = r2.removeFromStack;
              r2 = "browser";
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = {visible: null, initialUrl: null, everOpened: false};
              r3 = r1[3];
              r3 = r3.visible;
              r2.visible = r3;
              r1[3] = r2;
              r3 = r1[5];
              r1 = r3;
              r2 = H.begin(r1);
            case 119:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 146; continue; }
              handler = 139;
              r3 = Reflect.apply(r3, r0, []);
              block = 119; continue;
            case 139:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 146:
              handler = -1;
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

  // F24307
  function make24307(env) {
    return H.capture(function fn24307() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F24308 · restore
  function make24308(env) {
    return H.capture(function restore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[3];
      r3 = r3.visible;
      if (!(r3)) {
        r3 = r2[7];
        r0 = null;
        if (!(!(r3 === r0))) {
          r4 = r2[0];
          r3 = r2[1];
          r3 = r3[3];
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
          r5 = r3.registerEdgeRailEntry;
          r4 = {labelKey: "misc.rail.browser", restore: null, minimize: null};
          r3 = make24308(r2);
          r4.restore = r3;
          r3 = make24309(r2);
          r4.minimize = r3;
          r3 = "browser";
          r3 = Reflect.apply(r5, r0, [r3, r4]);
          r2[7] = r3;
        }
        r3 = r2[10];
        r2 = r2[3];
        r2 = r2.initialUrl;
        r1 = true;
        r0 = void 0;
        r0 = Reflect.apply(r3, r0, [r1, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24309 · minimize
  function make24309(env) {
    return H.capture(function minimize() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[3];
      r4 = r4.visible;
      if (r4) {
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[5];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.flushBrowser;
        r4 = Reflect.apply(r4, r0, []);
        r3 = r3[10];
        r2 = null;
        r1 = false;
        r1 = Reflect.apply(r3, r0, [r1, r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24310
  function make24310(env) {
    return H.capture(function fn24310(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32677(scope));
    }, env);
  }

  // F24311
  function make24311(env) {
    return H.capture(function fn24311(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      scope[1] = false;
      scope[2] = null;
      scope[3] = make32678(void 0);
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[0];
      const value2 = make32679(scope);
      const value3 = global_setTimeout(value2, value);
      scope[2] = value3;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[6];
      const value7 = value4(value6);
      const get_subscribePreview = value7.subscribePreview;
      const value8 = make32680(scope);
      const value9 = get_subscribePreview(value8);
      scope[3] = value9;
      return void 0;
    }, env);
  }

  // F24312
  function make24312(env) {
    return H.capture(function fn24312(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32681(scope));
    }, env);
  }

  // F24313
  function make24313(env) {
    return H.capture(function fn24313(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make32682(scope));
    }, env);
  }

  // F24314
  function make24314(env) {
    return H.capture(function fn24314(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make32683(scope));
    }, env);
  }

  // F24315
  function make24315(env) {
    return H.capture(function fn24315(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32684(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24316
  function make24316(env) {
    return H.capture(function fn24316(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32685(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24317
  function make24317(env) {
    return H.capture(function fn24317(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32686(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F32677 · ?anon_0_
  function make32677(env) {
    return H.capture(function fn32677(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 490; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 453; continue; }
              handler = 442;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 258; continue; }
              r5 = 1;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r5 = r1[2];
              r5[1] = r0;
              r7 = r5[0];
              r9 = void 0;
              if (r7 === r9) { block = 110; continue; }
              r7 = r1[3];
              r8 = r5[0];
              r7 = r7[6];
              if (!(r8 === r7)) { block = 211; continue; }
            case 110:
              handler = 442;
              r5 = r5[1];
              if (!r5) { block = 184; continue; }
              r5 = r1[3];
              r7 = true;
              r5[4] = r7;
              r8 = r5[0];
              r7 = r5[1];
              r7 = r7[6];
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r7.hidePreview;
              r7 = Reflect.apply(r7, r9, []);
              r5 = r5[3];
              r5 = r5.visible;
              if (!r5) { block = 184; continue; }
              r5 = r1[3];
              r8 = r5[10];
              r7 = null;
              r5 = false;
              r5 = Reflect.apply(r8, r9, [r5, r7]);
            case 184:
              handler = 442;
              r5 = r1[2];
              r7 = r5[1];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 211:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 230:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 258:
              handler = 442;
              r5 = 1;
              if (r3 === r5) { block = 433; continue; }
              if (r3 === r4) { block = 414; continue; }
              r7 = env.p;
              r1[3] = r7;
              r10 = H.scope(null);
              r1[2] = r10;
              r9 = r1[0];
              r8 = r1[1];
              r10[0] = r8;
              r8 = void 0;
              r10[1] = r8;
              r11 = r7[0];
              r10 = r7[1];
              r10 = r10[5];
              r10 = Reflect.apply(r11, r8, [r10]);
              r10 = r10.standaloneCapable;
              r10 = Reflect.apply(r10, r8, []);
              if (r10) { block = 359; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: false, done: true};
              return r10;
            case 359:
              handler = 442;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.launchStandaloneBrowser;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 414:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 433:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 442:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 453:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 488; continue; }
              if (r3 === r4) { block = 476; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 476:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 488:
              handler = -1;
              throw r0;
            case 490:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32678 · unsubscribe
  function make32678(env) {
    return H.capture(function unsubscribe() {
      return void 0;
    }, env);
  }

  // F32679
  function make32679(env) {
    return H.capture(function fn32679() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[6];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.getPreviewSnapshot;
      r3 = Reflect.apply(r3, r0, []);
      r4 = r3.phase;
      r1 = r2[1];
      if (!(r1)) {
        r1 = true;
        r2[1] = r1;
        r5 = r2[2];
        r1 = null;
        if (!(r5 === r1)) {
          r3 = globalThis;
          r3 = H.globalValue("clearTimeout");
          r3 = Reflect.apply(r3, r0, [r5]);
        }
        r3 = "ready";
        r1 = r4 === r3;
        r3 = r2[3];
        r3 = Reflect.apply(r3, r0, []);
        r2 = r2[0];
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F32680
  function make32680(env) {
    return H.capture(function fn32680(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r5 = r3.phase;
            r4 = "ready";
            if (r5 === r4) { block = 106; continue; }
            r5 = r3.phase;
            r4 = "error";
            if (r5 === r4) { block = 45; continue; }
            r4 = r3.phase;
            r3 = "closed";
            if (!(r4 === r3)) { block = 163; continue; }
          case 45:
            r0 = r2[1];
            if (r0) { block = 163; continue; }
            r0 = true;
            r2[1] = r0;
            r4 = r2[2];
            r0 = null;
            if (r4 === r0) { block = 83; continue; }
            r3 = globalThis;
            r3 = H.globalValue("clearTimeout");
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r4]);
          case 83:
            r3 = r2[3];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, []);
            r3 = r2[0];
            r0 = false;
            r3 = Reflect.apply(r3, r1, [r0]);
            block = 163; continue;
          case 106:
            r0 = r2[1];
            if (r0) { block = 163; continue; }
            r1 = true;
            r2[1] = r1;
            r4 = r2[2];
            r0 = null;
            if (r4 === r0) { block = 144; continue; }
            r3 = globalThis;
            r3 = H.globalValue("clearTimeout");
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r4]);
          case 144:
            r3 = r2[3];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, []);
            r2 = r2[0];
            r2 = Reflect.apply(r2, r0, [r1]);
          case 163:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F32681 · ?anon_0_
  function make32681(env) {
    return H.capture(function fn32681(arg1) {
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
              if (r0 === r4) { block = 372; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 335; continue; }
              handler = 324;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 221; continue; }
              r5 = 1;
              if (r3 === r5) { block = 212; continue; }
              if (r3 === r4) { block = 193; continue; }
              if (r0) { block = 174; continue; }
              r7 = r1[1];
              r5 = r1[2];
              r8 = r7[0];
              r7 = r5[6];
              if (!(r8 === r7)) { block = 155; continue; }
              r9 = r5[0];
              r7 = r5[1];
              r7 = r7[5];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.showBrowserHome;
              r7 = Reflect.apply(r7, r8, []);
              r7 = r5[14];
              r5 = null;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 155:
              handler = 324;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 174:
              handler = 324;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 193:
              handler = 324;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 212:
              handler = 324;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 221:
              handler = 324;
              r5 = 1;
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 296; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r8 = r7[11];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r7, r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 296:
              handler = 324;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 315:
              handler = 324;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 324:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 335:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 370; continue; }
              if (r3 === r4) { block = 358; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 358:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 370:
              handler = -1;
              throw r0;
            case 372:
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

  // F32682 · ?anon_0_
  function make32682(env) {
    return H.capture(function fn32682(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 563; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 526; continue; }
              handler = 515;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 375; continue; }
              r5 = 1;
              if (r5 === r7) { block = 253; continue; }
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              if (r0) { block = 206; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r10 = r7[2];
              r9 = r8[6];
              if (!(r10 === r9)) { block = 187; continue; }
              r11 = r8[0];
              r9 = r8[1];
              r10 = r9[5];
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r12 = r10.openBrowserTab;
              r11 = r7[0];
              r10 = {origin: null};
              r13 = r7[1];
              r10.origin = r13;
              r10 = Reflect.apply(r12, r9, [r11, r10]);
              r8 = r8[14];
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 187:
              handler = 515;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 206:
              handler = 515;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 225:
              handler = 515;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 244:
              handler = 515;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 253:
              handler = 515;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 347; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r10 = r7[2];
              r9 = r8[6];
              if (!(r10 === r9)) { block = 328; continue; }
              r10 = r8[11];
              r9 = r7[0];
              r8 = r7[2];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 328:
              handler = 515;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 347:
              handler = 515;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 366:
              handler = 515;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 375:
              handler = 515;
              r5 = 1;
              if (r3 === r5) { block = 506; continue; }
              if (r3 === r4) { block = 487; continue; }
              r7 = env.p;
              r1[4] = r7;
              r10 = H.scope(null);
              r1[3] = r10;
              r9 = r1[0];
              r10[0] = r9;
              r8 = r1[1];
              r10[1] = r8;
              r8 = r1[2];
              r10[2] = r8;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[7];
              r8 = void 0;
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.ensureLocalNetworkForUrl;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 487:
              handler = 515;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 506:
              handler = 515;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 515:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 526:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 561; continue; }
              if (r3 === r4) { block = 549; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 549:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 561:
              handler = -1;
              throw r0;
            case 563:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32683 · ?anon_0_
  function make32683(env) {
    return H.capture(function fn32683(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1057; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = null;
              r10 = "misc.preview.startFailedGeneric";
              r9 = 4;
              r8 = "ready";
              if (r6 === r7) { block = 1023; continue; }
            case 62:
              handler = 995;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r14 === r6) { block = 802; continue; }
              if (r5 === r6) { block = 724; continue; }
              if (r4 === r6) { block = 678; continue; }
              if (r7 === r6) { block = 296; continue; }
              if (r3 === r5) { block = 287; continue; }
              if (r3 === r4) { block = 268; continue; }
              if (r0) { block = 249; continue; }
              r6 = r1[4];
              r15 = r1[5];
              r17 = r6[1];
              r16 = r15[6];
              if (!(r17 === r16)) { block = 230; continue; }
              r17 = r15[0];
              r16 = r15[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r12, [r16]);
              r18 = r16.openBrowserTab;
              r16 = r6[3];
              r17 = r16.url;
              r16 = {origin: null};
              r19 = r6[0];
              r16.origin = r19;
              r16 = Reflect.apply(r18, r12, [r17, r16]);
              r15 = r15[14];
              r6 = r6[3];
              r6 = r6.url;
              r6 = Reflect.apply(r15, r12, [r6]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 230:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 249:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 268:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 287:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 296:
              handler = 995;
              if (r3 === r5) { block = 669; continue; }
              if (r3 === r4) { block = 650; continue; }
              r6 = r1[4];
              r15 = r1[5];
              r6[2] = r0;
              r17 = r6[1];
              r16 = r15[6];
              if (!(r17 === r16)) { block = 631; continue; }
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[6];
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = r15.getPreviewSnapshot;
              r15 = Reflect.apply(r15, r12, []);
              r6[3] = r15;
              r6 = r6[2];
              if (!r6) { block = 467; continue; }
              r6 = r1[4];
              r6 = r6[3];
              r6 = r6.phase;
              if (!(r6 === r8)) { block = 467; continue; }
              r6 = r1[4];
              r6 = r6[3];
              r6 = r6.url;
              if (r6 === r11) { block = 467; continue; }
              r6 = r1[4];
              r15 = r1[5];
              r16 = r15[11];
              r15 = r6[3];
              r15 = r15.url;
              r6 = r6[1];
              r15 = Reflect.apply(r16, r12, [r15, r6]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 467:
              handler = 995;
              r6 = r1[4];
              r15 = r1[5];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[9];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.showToast;
              r6 = r6[3];
              r6 = r6.message;
              r1[3] = r6;
              if (!(r6 == r11)) { block = 549; continue; }
              r6 = r1[5];
              r15 = r6[0];
              r6 = r6[1];
              r6 = r6[8];
              r6 = Reflect.apply(r15, r12, [r6]);
              r6 = r6.t;
              r6 = Reflect.apply(r6, r12, [r10]);
              r1[3] = r6;
            case 549:
              handler = 995;
              r15 = {text: null, tone: "warn"};
              r6 = r1[5];
              r17 = r1[3];
              r15.text = r17;
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r6[0];
              r15 = r6[1];
              r15 = r15[5];
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = r15.showBrowserHome;
              r15 = Reflect.apply(r15, r12, []);
              r6 = r6[14];
              r6 = Reflect.apply(r6, r12, [r11]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 631:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 650:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 669:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 678:
              handler = 995;
              if (r3 === r5) { block = 715; continue; }
              if (r3 === r4) { block = 692; continue; }
              r1[6] = r14;
              block = 728; continue;
            case 692:
              handler = 995;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 715:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 724:
              handler = 995;
              r1[6] = r14;
            case 728:
              handler = 995;
              r15 = r1[4];
              r6 = r1[5];
              r16 = r15[1];
              r15 = r6[6];
              if (!(r16 === r15)) { block = 783; continue; }
              r6 = r6[13];
              r15 = Reflect.apply(r6, r12, []);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 783:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 802:
              handler = 995;
              if (r3 === r5) { block = 986; continue; }
              if (r3 === r4) { block = 967; continue; }
              r1[5] = r13;
              r6 = H.scope(null);
              r1[4] = r6;
              r16 = r1[0];
              r15 = r1[1];
              r6[0] = r15;
              r15 = r1[2];
              r6[1] = r15;
              r6[2] = r12;
              r6[3] = r12;
              r1[6] = r5;
              r15 = r13[0];
              r6 = r13[1];
              r6 = r6[6];
              r6 = Reflect.apply(r15, r12, [r6]);
              r15 = r6.openPreview;
              r17 = r13[0];
              r6 = r13[1];
              r6 = r6[8];
              r6 = Reflect.apply(r17, r12, [r6]);
              r6 = r6.t;
              r15 = Reflect.apply(r15, r12, [r16, r6]);
              r16 = r13[0];
              r6 = r13[1];
              r6 = r6[6];
              r6 = Reflect.apply(r16, r12, [r6]);
              r6 = r6.hidePreview;
              r6 = Reflect.apply(r6, r12, []);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 967:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 986:
              handler = 995;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 995:
              handler = -1;
              r6 = caught;
              r15 = r1[6];
              if (r14 === r15) { block = 1014; continue; }
              r1[7] = r5;
              block = 62; continue;
            case 1014:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1023:
              handler = -1;
              if (r3 === r5) { block = 1055; continue; }
              if (r3 === r4) { block = 1043; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1043:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1055:
              handler = -1;
              throw r0;
            case 1057:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32684 · ?anon_0_
  function make32684(env) {
    return H.capture(function fn32684(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 968; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 931; continue; }
              handler = 920;
              r2 = r4;
              r1[5] = r4;
              r8 = r1[4];
              r5 = 0;
              if (r5 === r8) { block = 799; continue; }
              r5 = 1;
              if (r5 === r8) { block = 307; continue; }
              if (r4 === r8) { block = 252; continue; }
              if (r6 === r8) { block = 197; continue; }
              r7 = 4;
              if (r7 === r8) { block = 142; continue; }
              if (r3 === r5) { block = 133; continue; }
              if (r3 === r4) { block = 114; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 114:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 133:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 142:
              handler = 920;
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 169; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 169:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 188:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 197:
              handler = 920;
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 224; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 224:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 243:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 252:
              handler = 920;
              if (r3 === r5) { block = 298; continue; }
              if (r3 === r4) { block = 279; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 279:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 298:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 307:
              handler = 920;
              if (r3 === r5) { block = 790; continue; }
              if (r3 === r4) { block = 771; continue; }
              r7 = r1[2];
              r9 = r1[3];
              r8 = r9[6];
              r8 = H.inc(r8);
              r9[6] = r8;
              r7[2] = r8;
              r10 = r7[0];
              r9 = "";
              r8 = r9;
              if (!(typeof r10 === "string")) { block = 376; continue; }
              r10 = r7[0];
              r7 = r10.trim;
              r8 = Reflect.apply(r7, r10, []);
            case 376:
              handler = 920;
              r7 = r1[2];
              r7[3] = r8;
              r8 = r7[3];
              if (r8 === r9) { block = 725; continue; }
              r8 = r1[3];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.parseBrowserAddress;
              r8 = r7[3];
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[4] = r8;
              r9 = r7[4];
              r8 = null;
              if (r9 === r8) { block = 605; continue; }
              r8 = r1[2];
              r8 = r8[4];
              r9 = r8.kind;
              r8 = "external";
              if (r9 === r8) { block = 539; continue; }
              r8 = r1[2];
              r9 = r1[3];
              r12 = r9[19];
              r9 = r8[4];
              r11 = r9.target;
              r9 = r8[1];
              r8 = r8[2];
              r9 = Reflect.apply(r12, r10, [r11, r9, r8]);
              r8 = 5;
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 539:
              handler = 920;
              r8 = r1[2];
              r9 = r1[3];
              r12 = r9[17];
              r9 = r8[4];
              r11 = r9.url;
              r9 = r8[1];
              r8 = r8[2];
              r9 = Reflect.apply(r12, r10, [r11, r9, r8]);
              r8 = 4;
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 605:
              handler = 920;
              r8 = r1[2];
              r9 = r1[3];
              r12 = r9[0];
              r11 = r9[1];
              r11 = r11[9];
              r11 = Reflect.apply(r12, r10, [r11]);
              r12 = r11.showToast;
              r11 = {text: null, tone: "warn"};
              r14 = r9[0];
              r13 = r9[1];
              r13 = r13[8];
              r13 = Reflect.apply(r14, r10, [r13]);
              r14 = r13.t;
              r13 = "misc.preview.addressInvalid";
              r13 = Reflect.apply(r14, r10, [r13]);
              r11.text = r13;
              r11 = Reflect.apply(r12, r10, [r11]);
              r9 = r9[15];
              r8 = r8[2];
              r9 = Reflect.apply(r9, r10, [r8]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 725:
              handler = 920;
              r8 = r1[3];
              r9 = r8[15];
              r8 = r7[2];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 771:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 790:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 799:
              handler = 920;
              r5 = 1;
              if (r3 === r5) { block = 911; continue; }
              if (r3 === r4) { block = 892; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 853; continue; }
              r9 = "rail";
            case 853:
              handler = 920;
              r8[1] = r9;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 892:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 911:
              handler = 920;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 920:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 931:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 966; continue; }
              if (r3 === r4) { block = 954; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 954:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 966:
              handler = -1;
              throw r0;
            case 968:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32685 · ?anon_0_
  function make32685(env) {
    return H.capture(function fn32685(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 395; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 358; continue; }
              handler = 347;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 232; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 347;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 347;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 347;
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 204; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[6];
              r9 = H.inc(r9);
              r8[6] = r9;
              r7[2] = r9;
              r11 = r8[17];
              r10 = r7[0];
              r9 = r7[1];
              r8 = r7[2];
              r7 = void 0;
              r7 = Reflect.apply(r11, r7, [r10, r9, r8]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 204:
              handler = 347;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 223:
              handler = 347;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 232:
              handler = 347;
              r5 = 1;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 319; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 288; continue; }
              r9 = "external";
            case 288:
              handler = 347;
              r8[1] = r9;
              r8[2] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 319:
              handler = 347;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 338:
              handler = 347;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 347:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 358:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 393; continue; }
              if (r3 === r4) { block = 381; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 381:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 393:
              handler = -1;
              throw r0;
            case 395:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32686 · ?anon_0_
  function make32686(env) {
    return H.capture(function fn32686(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 1597; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r19 = 0;
              r18 = void 0;
              r5 = 1;
              r17 = env.p;
              r16 = "misc.preview.addressInvalid";
              r15 = 4;
              r14 = "external";
              r13 = true;
              r12 = null;
              r11 = "";
              r10 = 5;
              r9 = "misc.preview.startFailedGeneric";
              r8 = "ready";
              if (r6 === r7) { block = 1563; continue; }
            case 81:
              handler = 1535;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r19 === r6) { block = 1412; continue; }
              if (r5 === r6) { block = 832; continue; }
              if (r4 === r6) { block = 679; continue; }
              if (r7 === r6) { block = 574; continue; }
              if (r15 === r6) { block = 528; continue; }
              if (r3 === r5) { block = 519; continue; }
              if (r3 === r4) { block = 500; continue; }
              r6 = r1[3];
              r20 = r1[4];
              r6[6] = r0;
              r22 = r6[5];
              r21 = r20[6];
              if (!(r22 === r21)) { block = 481; continue; }
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r18, [r20]);
              r20 = r20.getPreviewSnapshot;
              r20 = Reflect.apply(r20, r18, []);
              r6[7] = r20;
              r6 = r6[6];
              if (!r6) { block = 243; continue; }
              r6 = r1[3];
              r6 = r6[7];
              r6 = r6.phase;
              if (!(r6 === r8)) { block = 243; continue; }
              r6 = r1[3];
              r6 = r6[7];
              r6 = r6.url;
              if (!(r6 === r12)) { block = 398; continue; }
            case 243:
              handler = 1535;
              r6 = r1[3];
              r20 = r1[4];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[9];
              r20 = Reflect.apply(r21, r18, [r20]);
              r21 = r20.showToast;
              r6 = r6[7];
              r6 = r6.message;
              r1[2] = r6;
              if (!(r6 == r12)) { block = 325; continue; }
              r6 = r1[4];
              r20 = r6[0];
              r6 = r6[1];
              r6 = r6[8];
              r6 = Reflect.apply(r20, r18, [r6]);
              r6 = r6.t;
              r6 = Reflect.apply(r6, r18, [r9]);
              r1[2] = r6;
            case 325:
              handler = 1535;
              r20 = {text: null, tone: "warn"};
              r6 = r1[4];
              r22 = r1[2];
              r20.text = r22;
              r20 = Reflect.apply(r21, r18, [r20]);
              r20 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r20, r18, [r6]);
              r6 = r6.showBrowserHome;
              r6 = Reflect.apply(r6, r18, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 398:
              handler = 1535;
              r22 = r1[3];
              r6 = r1[4];
              r20 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r20, r18, [r6]);
              r21 = r6.openBrowserTab;
              r6 = r22[7];
              r20 = r6.url;
              r6 = {origin: "external", incognito: null};
              r22 = r22[3];
              r6.incognito = r22;
              r6 = Reflect.apply(r21, r18, [r20, r6]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 481:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 500:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 519:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 528:
              handler = 1535;
              if (r3 === r5) { block = 565; continue; }
              if (r3 === r4) { block = 542; continue; }
              r1[5] = r19;
              block = 578; continue;
            case 542:
              handler = 1535;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 565:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 574:
              handler = 1535;
              r1[5] = r19;
            case 578:
              handler = 1535;
              r20 = r1[3];
              r6 = r1[4];
              r21 = r20[5];
              r20 = r6[6];
              if (!(r21 === r20)) { block = 660; continue; }
              r21 = r6[0];
              r20 = r6[1];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r18, [r20]);
              r20 = r20.hidePreview;
              r20 = Reflect.apply(r20, r18, []);
              r6 = r6[13];
              r20 = Reflect.apply(r6, r18, []);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 660:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 679:
              handler = 1535;
              if (r3 === r5) { block = 823; continue; }
              if (r3 === r4) { block = 804; continue; }
              r22 = r1[3];
              r6 = r1[4];
              r21 = r22[5];
              r20 = r6[6];
              if (!(r21 === r20)) { block = 785; continue; }
              r20 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r20, r18, [r6]);
              r21 = r6.openBrowserTab;
              r6 = r22[4];
              r20 = r6.url;
              r6 = {origin: "external", incognito: null};
              r22 = r22[3];
              r6.incognito = r22;
              r6 = Reflect.apply(r21, r18, [r20, r6]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 785:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 804:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 823:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 832:
              handler = 1535;
              if (r3 === r5) { block = 1403; continue; }
              if (r3 === r4) { block = 1384; continue; }
              r6 = r1[3];
              r21 = r6[0];
              r20 = r21.trim;
              r20 = Reflect.apply(r20, r21, []);
              r6[2] = r20;
              r6 = r6[2];
              if (r6 === r11) { block = 1365; continue; }
              r6 = r1[3];
              r20 = r1[4];
              r21 = r6[1];
              r21 = r21.incognito;
              r21 = r21 === r13;
              r6[3] = r21;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r18, [r20]);
              r21 = r20.parseBrowserAddress;
              r20 = r6[2];
              r20 = Reflect.apply(r21, r18, [r20]);
              r6[4] = r20;
              r6 = r6[4];
              if (r6 === r12) { block = 1274; continue; }
              r6 = r1[3];
              r21 = r1[4];
              r20 = r21[6];
              r20 = H.inc(r20);
              r21[6] = r20;
              r6[5] = r20;
              r6 = r6[4];
              r6 = r6.kind;
              if (r6 === r14) { block = 1202; continue; }
              r6 = r1[3];
              r20 = r1[4];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r18, [r20]);
              r20 = r20.previewPortOfUrl;
              r6 = r6[2];
              r20 = Reflect.apply(r20, r18, [r6]);
              r22 = r1[3];
              r6 = r1[4];
              if (r20) { block = 1132; continue; }
              r1[5] = r5;
              r21 = r6[0];
              r20 = r6[1];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r18, [r20]);
              r23 = r20.openPreview;
              r20 = r22[4];
              r21 = r20.target;
              r24 = r6[0];
              r20 = r6[1];
              r20 = r20[8];
              r20 = Reflect.apply(r24, r18, [r20]);
              r20 = r20.t;
              r21 = Reflect.apply(r23, r18, [r21, r20]);
              r1[6] = r15;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1132:
              handler = 1535;
              r20 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r20, r18, [r6]);
              r21 = r6.openBrowserTab;
              r20 = r22[2];
              r6 = {origin: "external", incognito: null};
              r22 = r22[3];
              r6.incognito = r22;
              r6 = Reflect.apply(r21, r18, [r20, r6]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 1202:
              handler = 1535;
              r6 = r1[3];
              r20 = r1[4];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[7];
              r20 = Reflect.apply(r21, r18, [r20]);
              r20 = r20.ensureLocalNetworkForUrl;
              r6 = r6[4];
              r6 = r6.url;
              r20 = Reflect.apply(r20, r18, [r6]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 1274:
              handler = 1535;
              r21 = r1[4];
              r20 = r21[0];
              r6 = r21[1];
              r6 = r6[9];
              r6 = Reflect.apply(r20, r18, [r6]);
              r20 = r6.showToast;
              r6 = {text: null, tone: "warn"};
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[8];
              r21 = Reflect.apply(r22, r18, [r21]);
              r21 = r21.t;
              r21 = Reflect.apply(r21, r18, [r16]);
              r6.text = r21;
              r6 = Reflect.apply(r20, r18, [r6]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 1365:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 1384:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1403:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1412:
              handler = 1535;
              if (r3 === r5) { block = 1526; continue; }
              if (r3 === r4) { block = 1507; continue; }
              r1[4] = r17;
              r6 = H.scope(null);
              r1[3] = r6;
              r6[1] = r18;
              r20 = r1[0];
              r6[0] = r20;
              r20 = r1[1];
              if (!(r20 === r18)) { block = 1456; continue; }
              r20 = {};
            case 1456:
              handler = 1535;
              r6[1] = r20;
              r6[2] = r18;
              r6[3] = r18;
              r6[4] = r18;
              r6[5] = r18;
              r6[6] = r18;
              r6[7] = r18;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 1507:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1526:
              handler = 1535;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1535:
              handler = -1;
              r6 = caught;
              r20 = r1[5];
              if (r19 === r20) { block = 1554; continue; }
              r1[6] = r7;
              block = 81; continue;
            case 1554:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1563:
              handler = -1;
              if (r3 === r5) { block = 1595; continue; }
              if (r3 === r4) { block = 1583; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1583:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1595:
              handler = -1;
              throw r0;
            case 1597:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1886(void 0);
};
