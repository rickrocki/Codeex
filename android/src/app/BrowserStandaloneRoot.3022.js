// Metro 3022 · BrowserStandaloneRoot
module.exports = function(H) {
  // F3023
  function make3023(env) {
    return H.capture(function module3022(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make19215(scope);
      scope[9] = make19216(scope);
      scope[10] = make19218(scope);
      scope[11] = make19219(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make19217(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const value13 = {flex: 1};
      scope[7] = value13;
      return void 0;
    }, env);
  }

  // F19215 · initialWindowActive
  function make19215(env) {
    return H.capture(function initialWindowActive() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r5 = r3.DSHBrowser;
      r0 = null;
      r2 = r5 == r0;
      r4 = void 0;
      if (!(r2)) {
        r3 = r5.isWindowFocused;
        r0 = r3 == r0;
        r4 = void 0;
        if (!(r0)) {
          r4 = Reflect.apply(r3, r5, []);
        }
      }
      r3 = true;
      if (!(!(typeof r4 === "boolean"))) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F19216 · closeStandalone
  function make19216(env) {
    return H.capture(function closeStandalone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r2 = r3[0];
              r1 = r3[1];
              r4 = r1[7];
              r0 = void 0;
              r4 = Reflect.apply(r2, r0, [r4]);
              r4 = r4.hostKind;
              r5 = Reflect.apply(r4, r0, []);
              r4 = "standalone";
              if (r5 === r4) { block = 81; continue; }
              r3 = r3[3];
              r3 = r3.NativeModules;
              r4 = r3.DSHBrowser;
              handler = 77;
              r5 = null;
              if (r4 == r5) { block = 75; continue; }
              r3 = r4.close;
              if (r3 == r5) { block = 75; continue; }
              r3 = Reflect.apply(r3, r4, []);
            case 75:
              handler = 77;
              block = 79; continue;
            case 77:
              handler = -1;
              r3 = caught;
            case 79:
              handler = -1;
              return r0;
            case 81:
              handler = -1;
              r1 = r1[7];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.requestCloseHost;
              r1 = Reflect.apply(r1, r0, []);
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

  // F19217 · StandaloneRoot
  function make19217(env) {
    return H.capture(function StandaloneRoot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r5 = arg1;
            r20 = r10[0];
            r19 = r10[1];
            r4 = r19[8];
            r1 = void 0;
            r4 = Reflect.apply(r20, r1, [r4]);
            r4 = r4.c;
            r0 = 13;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r5.url;
            r5 = r5.initialUrl;
            r2 = null;
            r8 = null;
            if (r4 === r1) { block = 60; continue; }
            r8 = r4;
          case 60:
            r4 = null;
            if (r5 === r1) { block = 69; continue; }
            r4 = r5;
          case 69:
            if (!(r8 == r2)) { block = 76; continue; }
            r8 = r4;
          case 76:
            if (!(r8 == r2)) { block = 82; continue; }
            r8 = null;
          case 82:
            r7 = H.scope(env);
            r7[0] = r8;
            r5 = r10[2];
            r9 = r5.useState;
            r4 = r10[8];
            r9 = Reflect.apply(r9, r1, [r4]);
            r12 = r9;
            r4 = H.begin(r12);
            r9 = r12;
            step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
            r11 = r4;
            r2 = r11 === r1;
            r11 = void 0;
            if (r2) { block = 135; continue; }
            r11 = r9;
          case 135:
            r9 = void 0;
            if (r2) { block = 165; continue; }
            step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
            r13 = r4;
            r3 = r13 === r1;
            r9 = void 0;
            r2 = r3;
            if (r3) { block = 165; continue; }
            r9 = r12;
            r2 = r3;
          case 165:
            r7[1] = r9;
            if (r2) { block = 175; continue; }
            H.close(r4, false);
          case 175:
            r13 = r6[0];
            r4 = globalThis;
            r14 = H.globalValue("Symbol");
            r12 = r14.for;
            r9 = "react.memo_cache_sentinel";
            r12 = Reflect.apply(r12, r14, [r9]);
            if (r13 === r12) { block = 215; continue; }
            r14 = r6[0];
            r13 = r6[1];
            block = 243; continue;
          case 215:
            r12 = make30407(r7);
            r15 = [];
            r0 = 0;
            r6[r0] = r12;
            r0 = 1;
            r6[r0] = r15;
            r13 = r15;
            r14 = r12;
          case 243:
            r12 = r5.useEffect;
            r12 = Reflect.apply(r12, r1, [r14, r13]);
            r12 = r6[2];
            if (!(r12 === r8)) { block = 272; continue; }
            r13 = r6[3];
            r12 = r6[4];
            block = 312; continue;
          case 272:
            r7 = make30408(r7);
            r14 = [];
            r14[0] = r8;
            r0 = 2;
            r6[r0] = r8;
            r0 = 3;
            r6[r0] = r7;
            r0 = 4;
            r6[r0] = r14;
            r12 = r14;
            r13 = r7;
          case 312:
            r7 = r5.useEffect;
            r7 = Reflect.apply(r7, r1, [r13, r12]);
            r12 = r6[5];
            r13 = H.globalValue("Symbol");
            r7 = r13.for;
            r7 = Reflect.apply(r7, r13, [r9]);
            if (r12 === r7) { block = 353; continue; }
            r12 = r6[5];
            block = 367; continue;
          case 353:
            r7 = [];
            r0 = 5;
            r6[r0] = r7;
            r12 = r7;
          case 367:
            r7 = r5.useEffect;
            r5 = r10[10];
            r5 = Reflect.apply(r7, r1, [r5, r12]);
            r5 = r6[6];
            if (!(r5 === r11)) { block = 404; continue; }
            r5 = r6[7];
            if (!(r5 === r8)) { block = 404; continue; }
            r7 = r6[8];
            block = 522; continue;
          case 404:
            r14 = r10[6];
            r13 = r14.jsx;
            r5 = r19[10];
            r5 = Reflect.apply(r20, r1, [r5]);
            r12 = r5.RegionBoundary;
            r5 = {variant: "cover", onLeave: null, children: null};
            r17 = r10[9];
            r5.onLeave = r17;
            r16 = r14.jsx;
            r14 = r10[5];
            r15 = r14.default;
            r14 = {initialUrl: null, onClose: null, active: null};
            r14.initialUrl = r8;
            r14.onClose = r17;
            r14.active = r11;
            r14 = Reflect.apply(r16, r1, [r15, r14]);
            r5.children = r14;
            r5 = Reflect.apply(r13, r1, [r12, r5]);
            r0 = 6;
            r6[r0] = r11;
            r0 = 7;
            r6[r0] = r8;
            r0 = 8;
            r6[r0] = r5;
            r7 = r5;
          case 522:
            r5 = r6[9];
            r8 = H.globalValue("Symbol");
            r4 = r8.for;
            r4 = Reflect.apply(r4, r8, [r9]);
            if (r5 === r4) { block = 556; continue; }
            r23 = r6[9];
            r24 = r6[10];
            block = 630; continue;
          case 556:
            r4 = r10[6];
            r9 = r4.jsx;
            r5 = r19[11];
            r5 = Reflect.apply(r20, r1, [r5]);
            r8 = r5.ToastStack;
            r5 = {};
            r5 = Reflect.apply(r9, r1, [r8, r5]);
            r9 = r4.jsx;
            r4 = r10[4];
            r8 = r4.default;
            r4 = {};
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 9;
            r6[r0] = r4;
            r0 = 10;
            r6[r0] = r5;
            r24 = r5;
            r23 = r4;
          case 630:
            r4 = r6[11];
            if (!(r4 === r7)) { block = 647; continue; }
            r4 = r6[12];
            block = 872; continue;
          case 647:
            r21 = r10[6];
            r9 = r21.jsx;
            r5 = r19[12];
            r5 = Reflect.apply(r20, r1, [r5]);
            r8 = r5.GestureHandlerRootView;
            r5 = {style: null, children: null};
            r10 = r10[7];
            r5.style = r10;
            r12 = r21.jsx;
            r10 = r19[13];
            r10 = Reflect.apply(r20, r1, [r10]);
            r11 = r10.SafeAreaProvider;
            r10 = {children: null};
            r15 = r21.jsx;
            r13 = r19[14];
            r13 = Reflect.apply(r20, r1, [r13]);
            r14 = r13.ThemeProvider;
            r13 = {children: null};
            r18 = r21.jsx;
            r16 = r19[15];
            r16 = Reflect.apply(r20, r1, [r16]);
            r17 = r16.FontScaleProvider;
            r16 = {children: null};
            r21 = r21.jsxs;
            r19 = r19[16];
            r19 = Reflect.apply(r20, r1, [r19]);
            r20 = r19.DialogProvider;
            r19 = {children: null};
            r22 = [];
            r22[0] = r7;
            r22[1] = r24;
            r22[2] = r23;
            r19.children = r22;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r16.children = r19;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r10.children = r13;
            r10 = Reflect.apply(r12, r1, [r11, r10]);
            r5.children = r10;
            r5 = Reflect.apply(r9, r1, [r8, r5]);
            r0 = 11;
            r6[r0] = r7;
            r0 = 12;
            r6[r0] = r5;
            r4 = r5;
          case 872:
            return r4;
        }
      }
    }, env);
  }

  // F19218 · _temp2
  function make19218(env) {
    return H.capture(function _temp2() {
      const scope = H.scope(null);
      const value = env[3];
      const get_DeviceEventEmitter = value.DeviceEventEmitter;
      const get_addListener = get_DeviceEventEmitter.addListener;
      const value2 = env[11];
      const value3 = Reflect.apply(get_addListener, get_DeviceEventEmitter, ["dsh.browser.intent", value2]);
      scope[0] = value3;
      return make30409(scope);
    }, env);
  }

  // F19219 · _temp
  function make19219(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r4 = r3;
      if (!(typeof r4 === "string")) {
        r6 = "";
        r2 = r6;
        if (r3) {
          r2 = r6;
          if (!(!(typeof r3 === "object"))) {
            r5 = r3.url;
            r2 = r6;
            if (!(!(typeof r5 === "string"))) {
              r2 = r3.url;
            }
          }
        }
        r4 = r2;
      }
      r2 = r4.trim;
      r3 = Reflect.apply(r2, r4, []);
      r2 = "";
      r5 = r4;
      if (!(r3 === r2)) {
        r2 = env;
        r4 = r2[0];
        r2 = r2[1];
        r3 = r2[9];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.resolveAddressInput;
        r3 = Reflect.apply(r3, r0, [r5]);
        r1 = null;
        if (!(r3 === r1)) {
          r2 = r2[7];
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.openBrowserTab;
          r2 = Reflect.apply(r2, r0, [r3]);
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30407 · t3
  function make30407(env) {
    return H.capture(function t3() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[3];
      const get_DeviceEventEmitter = value.DeviceEventEmitter;
      const get_addListener = get_DeviceEventEmitter.addListener;
      const value2 = make35887(env);
      const value3 = Reflect.apply(get_addListener, get_DeviceEventEmitter, ["dsh.browser.windowFocus", value2]);
      scope[0] = value3;
      return make35888(scope);
    }, env);
  }

  // F30408 · t5
  function make30408(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r6 = r2[0];
      r1 = null;
      if (!(r6 === r1)) {
        r2 = r6.trim;
        r3 = Reflect.apply(r2, r6, []);
        r2 = "";
        if (!(r3 === r2)) {
          r3 = env.p;
          r2 = H.scope(r3);
          r4 = r3[0];
          r3 = r3[1];
          r5 = r3[9];
          r0 = void 0;
          r5 = Reflect.apply(r4, r0, [r5]);
          r5 = r5.resolveAddressInput;
          r5 = Reflect.apply(r5, r0, [r6]);
          r2[0] = r5;
          if (!(r5 === r1)) {
            r3 = r3[7];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.restoreBrowser;
            r4 = Reflect.apply(r3, r0, []);
            r3 = r4.then;
            r2 = make35889(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
          }
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30409
  function make30409(env) {
    return H.capture(function fn30409() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F35887
  function make35887(env) {
    return H.capture(function fn35887(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      if (!(!(typeof r2 === "boolean"))) {
        r1 = env;
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35888
  function make35888(env) {
    return H.capture(function fn35888() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F35889
  function make35889(env) {
    return H.capture(function fn35889() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_openBrowserTab = value4.openBrowserTab;
      const value5 = env[0];
      get_openBrowserTab(value5);
      return void 0;
    }, env);
  }

  return make3023(void 0);
};
