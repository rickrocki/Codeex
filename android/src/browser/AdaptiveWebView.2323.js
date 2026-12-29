// Metro 2323 · AdaptiveWebView
module.exports = function(H) {
  // F2324
  function make2324(env) {
    return H.capture(function module2323(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AdaptiveWebView = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      metroRequire(value5);
      const value6 = dependencies[3];
      const imported3 = metroRequire(value6);
      scope[3] = imported3;
      const value7 = dependencies[4];
      const imported4 = metroRequire(value7);
      const get_runtimePlatform = imported4.runtimePlatform;
      const value8 = get_runtimePlatform("android");
      const value9 = value8 === "harmony";
      scope[4] = value9;
      const get_forwardRef = value4.forwardRef;
      const fn_AdaptiveWebView = make16254(scope);
      const value10 = get_forwardRef(fn_AdaptiveWebView);
      exports.AdaptiveWebView = value10;
      return void 0;
    }, env);
  }

  // F16254 · AdaptiveWebView
  function make16254(env) {
    return H.capture(function AdaptiveWebView(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      r10 = arg1;
      r19 = r10.enabled;
      r1 = void 0;
      if (!(!(r19 === r1))) {
        r19 = true;
      }
      r12 = r10.previewSource;
      r18 = r10.shim;
      if (!(!(r18 === r1))) {
        r18 = true;
      }
      r6 = env;
      r7 = H.scope(env);
      r8 = r10.onShouldStartLoadWithRequest;
      r7[0] = r8;
      r17 = r10.onMessage;
      r7[1] = r17;
      r21 = r10.injectedJavaScriptBeforeContentLoaded;
      r7[2] = r21;
      r9 = r10.injectedJavaScript;
      r7[3] = r9;
      r27 = r10.onLoadStart;
      r7[4] = r27;
      r26 = r10.onLoadEnd;
      r7[5] = r26;
      r25 = r10.onLoad;
      r7[6] = r25;
      r24 = r10.onError;
      r7[7] = r24;
      r23 = r10.onLoadProgress;
      r7[8] = r23;
      r22 = r10.onHttpError;
      r7[9] = r22;
      r20 = r10.onOpenWindow;
      r7[10] = r20;
      r32 = {};
      r2 = null;
      r30 = Object.setPrototypeOf({enabled: 0, previewSource: 0, shim: 0, onShouldStartLoadWithRequest: 0, onMessage: 0, injectedJavaScriptBeforeContentLoaded: 0, injectedJavaScript: 0, onLoadStart: 0, onLoadEnd: 0, onLoad: 0, onError: 0, onLoadProgress: 0, onHttpError: 0, onOpenWindow: 0}, r2);
      r31 = r10;
      r14 = H.spread(r32, r31, r30);
      r11 = arg2;
      r7[11] = r11;
      r7[12] = r1;
      r7[13] = r1;
      r7[14] = r1;
      r7[15] = r1;
      r7[16] = r1;
      r7[17] = r1;
      r7[18] = r1;
      r7[19] = r1;
      r7[20] = r1;
      r7[21] = r1;
      r5 = r6[0];
      r4 = r6[1];
      r10 = r4[5];
      r10 = Reflect.apply(r5, r1, [r10]);
      r10 = r10.useT;
      r28 = Reflect.apply(r10, r1, []);
      r10 = r4[6];
      r10 = Reflect.apply(r5, r1, [r10]);
      r10 = r10.useTextScale;
      r10 = Reflect.apply(r10, r1, []);
      r7[12] = r10;
      r15 = r6[2];
      r16 = r15.useMemo;
      r13 = [];
      r13[0] = r10;
      r10 = make26726(r7);
      r16 = Reflect.apply(r16, r1, [r10, r13]);
      r7[13] = r16;
      r13 = r15.useRef;
      r10 = r12;
      if (!(!(r12 == r2))) {
        r29 = r4[8];
        r29 = Reflect.apply(r5, r1, [r29]);
        r29 = r29.getPreviewSource;
        r10 = Reflect.apply(r29, r1, []);
      }
      r10 = Reflect.apply(r13, r1, [r10]);
      r7[14] = r10;
      if (!(!(r12 == r2))) {
        r13 = r4[8];
        r13 = Reflect.apply(r5, r1, [r13]);
        r13 = r13.getPreviewSource;
        r12 = Reflect.apply(r13, r1, []);
      }
      r10.current = r12;
      r12 = r15.useRef;
      r12 = Reflect.apply(r12, r1, [r2]);
      r7[15] = r12;
      r12 = r15.useRef;
      r12 = Reflect.apply(r12, r1, [r19]);
      r7[16] = r12;
      r12.current = r19;
      r12 = r15.useRef;
      r12 = Reflect.apply(r12, r1, [r18]);
      r7[17] = r12;
      r12.current = r18;
      r29 = r15.useRef;
      r12 = "hostWeb.failed";
      r13 = Reflect.apply(r28, r1, [r12]);
      r13 = Reflect.apply(r29, r1, [r13]);
      r7[18] = r13;
      r12 = Reflect.apply(r28, r1, [r12]);
      r13.current = r12;
      r12 = r15.useRef;
      r0 = 0;
      r12 = Reflect.apply(r12, r1, [r0]);
      r7[19] = r12;
      r3 = r6[4];
      r12 = null;
      if (r3) {
        r13 = {onLoadingStart: null, onLoadingFinish: null, onLoadingError: null, onLoadingProgress: null, onHttpError: null, onOpenWindow: null};
        r28 = make26727(r7);
        r13.onLoadingStart = r28;
        r28 = make26728(r7);
        r13.onLoadingFinish = r28;
        r28 = make26729(r7);
        r13.onLoadingError = r28;
        r28 = make26730(r7);
        r13.onLoadingProgress = r28;
        r28 = make26731(r7);
        r13.onHttpError = r28;
        r28 = make26732(r7);
        r13.onOpenWindow = r28;
        r12 = r13;
      }
      r13 = {onLoadStart: null, onLoadEnd: null, onLoad: null, onError: null, onLoadProgress: null, onHttpError: null, onOpenWindow: null};
      r13.onLoadStart = r27;
      r13.onLoadEnd = r26;
      r13.onLoad = r25;
      r13.onError = r24;
      r13.onLoadProgress = r23;
      r13.onHttpError = r22;
      r13.onOpenWindow = r20;
      r22 = r15.useCallback;
      r20 = [];
      r20[0] = r11;
      r11 = make26733(r7);
      r11 = Reflect.apply(r22, r1, [r11, r20]);
      r20 = r19;
      if (r20) {
        r20 = r18;
      }
      if (r20) {
        r18 = r4[8];
        r18 = Reflect.apply(r5, r1, [r18]);
        r18 = r18.isPreviewForSource;
        r10 = r10.current;
        r20 = Reflect.apply(r18, r1, [r10]);
      }
      r7[20] = r20;
      r10 = "";
      if (r20) {
        r18 = r4[9];
        r18 = Reflect.apply(r5, r1, [r18]);
        r18 = r18.localPageShimKey;
        r10 = Reflect.apply(r18, r1, []);
      }
      r7[21] = r10;
      r22 = r15.useEffect;
      r19 = [];
      r19[0] = r20;
      r19[1] = r10;
      r18 = make26734(r7);
      r18 = Reflect.apply(r22, r1, [r18, r19]);
      r19 = r15.useMemo;
      r18 = [];
      r18[0] = r21;
      r18[1] = r20;
      r18[2] = r10;
      r18[3] = r16;
      r10 = make26735(r7);
      r10 = Reflect.apply(r19, r1, [r10, r18]);
      r19 = r15.useMemo;
      r18 = [];
      r18[0] = r9;
      r18[1] = r16;
      r9 = make26736(r7);
      r9 = Reflect.apply(r19, r1, [r9, r18]);
      r19 = r15.useEffect;
      r18 = [];
      r18[0] = r16;
      r16 = make26737(r7);
      r16 = Reflect.apply(r19, r1, [r16, r18]);
      r18 = r15.useCallback;
      r16 = [];
      r16[0] = r8;
      r8 = make26738(r7);
      r8 = Reflect.apply(r18, r1, [r8, r16]);
      r16 = r15.useCallback;
      r15 = [];
      r15[0] = r17;
      r7 = make26739(r7);
      r7 = Reflect.apply(r16, r1, [r7, r15]);
      r6 = r6[3];
      r6 = r6.jsx;
      r4 = r4[11];
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.WebView;
      r4 = {showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false};
      r32 = r4;
      r31 = r14;
      r14 = H.spread(r32, r31);
      if (!(!(r12 == r2))) {
        r12 = r13;
      }
      r32 = r4;
      r31 = r12;
      r12 = H.spread(r32, r31);
      H.own(r4, "ref", r11);
      H.own(r4, "injectedJavaScriptBeforeContentLoaded", r10);
      H.own(r4, "injectedJavaScript", r9);
      H.own(r4, "onShouldStartLoadWithRequest", r8);
      H.own(r4, "onMessage", r7);
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F26726
  function make26726(env) {
    return H.capture(function fn26726() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_webFontScaleScript = value4.webFontScaleScript;
      const value5 = value2[7];
      const value6 = value(value5);
      const get_webFontScalePercent = value6.webFontScalePercent;
      const value7 = env[12];
      const value8 = get_webFontScalePercent(value7);
      return get_webFontScaleScript(value8);
    }, env);
  }

  // F26727 · onLoadingStart
  function make26727(env) {
    return H.capture(function onLoadingStart(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[4];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = arg1;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F26728 · onLoadingFinish
  function make26728(env) {
    return H.capture(function onLoadingFinish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[6];
      r0 = null;
      if (!(r4 == r0)) {
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r3]);
      }
      r2 = r2[5];
      if (!(r2 == r0)) {
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26729 · onLoadingError
  function make26729(env) {
    return H.capture(function onLoadingError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[7];
      r0 = null;
      if (!(r4 == r0)) {
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r3]);
      }
      r2 = r2[5];
      if (!(r2 == r0)) {
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26730 · onLoadingProgress
  function make26730(env) {
    return H.capture(function onLoadingProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[8];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = arg1;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F26731 · onHttpError
  function make26731(env) {
    return H.capture(function onHttpError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[9];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = arg1;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F26732 · onOpenWindow
  function make26732(env) {
    return H.capture(function onOpenWindow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[10];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = arg1;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F26733
  function make26733(env) {
    return H.capture(function fn26733(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = arg1;
            r3 = r1[15];
            r3.current = r2;
            r1 = r1[11];
            if (typeof r1 === "function") { block = 39; continue; }
            if (!r1) { block = 46; continue; }
            r1.current = r2;
            block = 46; continue;
          case 39:
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
          case 46:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F26734
  function make26734(env) {
    return H.capture(function fn26734() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[20];
            if (!r2) { block = 17; continue; }
            r2 = r1[21];
            if (r2) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r1 = r1[15];
            r3 = r1.current;
            r0 = null;
            if (r3 == r0) { block = 79; continue; }
            r2 = r3.injectJavaScript;
            r1 = env.p;
            r4 = r1[0];
            r1 = r1[1];
            r1 = r1[9];
            r0 = void 0;
            r1 = Reflect.apply(r4, r0, [r1]);
            r1 = r1.localPageShimScript;
            r1 = Reflect.apply(r1, r0, []);
            r1 = Reflect.apply(r2, r3, [r1]);
          case 79:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F26735
  function make26735(env) {
    return H.capture(function fn26735() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[2];
      r3 = [];
      r3[0] = r2;
      r4 = r1[20];
      r2 = "";
      if (r4) {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[9];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.localPageShimScript;
        r2 = Reflect.apply(r4, r0, []);
      }
      r3[1] = r2;
      r1 = r1[13];
      r3[2] = r1;
      r2 = r3.filter;
      r0 = void 0;
      r1 = make33866(r0);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.join;
      r1 = "\n";
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = void 0;
      }
      return r1;
    }, env);
  }

  // F26736
  function make26736(env) {
    return H.capture(function fn26736() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[3];
      r3 = [];
      r3[0] = r2;
      r1 = r1[13];
      r3[1] = r1;
      r2 = r3.filter;
      r0 = void 0;
      r1 = make33867(r0);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.join;
      r1 = "\n";
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = void 0;
      }
      return r1;
    }, env);
  }

  // F26737
  function make26737(env) {
    return H.capture(function fn26737() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[15];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.injectJavaScript;
        r1 = r1[13];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26738
  function make26738(env) {
    return H.capture(function fn26738(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r4 = H.scope(env);
      r5 = arg1;
      r7 = r3[19];
      r6 = r7.current;
      r6 = H.inc(r6);
      r7.current = r6;
      r4[0] = r6;
      r6 = r3[16];
      r6 = r6.current;
      if (!(r6)) {
        r7 = r3[0];
        r1 = null;
        r2 = r7 == r1;
        r0 = void 0;
        r6 = void 0;
        if (!(r2)) {
          r6 = Reflect.apply(r7, r0, [r5]);
        }
        if (!(!(r6 == r1))) {
          r6 = true;
        }
        return r6;
      }
      r6 = r3[14];
      r9 = r6.current;
      r4[1] = r9;
      r6 = env.p;
      r7 = r6[0];
      r6 = r6[1];
      r8 = r6[9];
      r0 = void 0;
      r8 = Reflect.apply(r7, r0, [r8]);
      r10 = r8.pageNavigationPlan;
      r8 = r5.url;
      r8 = Reflect.apply(r10, r0, [r8, r0, r9]);
      r11 = r8.kind;
      r10 = "allow";
      if (!(r11 === r10)) {
        r6 = r6[9];
        r6 = Reflect.apply(r7, r0, [r6]);
        r7 = r6.resolveDeferredNavigation;
        r12 = make33868(r4);
        r16 = void 0;
        r15 = r8;
        r14 = void 0;
        r13 = r9;
        r7 = Reflect.apply(r7, r16, [r15, r14, r13, r12]);
        r6 = r7.then;
        r4 = make33869(r4);
        r4 = Reflect.apply(r6, r7, [r4]);
        r1 = false;
        return r1;
      }
      r4 = r3[0];
      r1 = null;
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = Reflect.apply(r4, r0, [r5]);
      }
      if (!(!(r3 == r1))) {
        r3 = true;
      }
      return r3;
    }, env);
  }

  // F26739
  function make26739(env) {
    return H.capture(function fn26739(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = arg1;
      r4 = r2[17];
      r4 = r4.current;
      if (r4) {
        r4 = r2[16];
        r4 = r4.current;
        if (r4) {
          r4 = env.p;
          r6 = r4[0];
          r5 = r4[1];
          r4 = r5[9];
          r0 = void 0;
          r4 = Reflect.apply(r6, r0, [r4]);
          r7 = r4.shimMountPortOf;
          r4 = r3.nativeEvent;
          r4 = r4.data;
          r7 = Reflect.apply(r7, r0, [r4]);
          r1 = null;
          if (!(r7 === r1)) {
            r4 = H.scope(env);
            r8 = r2[19];
            r8 = r8.current;
            r4[0] = r8;
            r5 = r5[9];
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.mountShimPort;
            r5 = r2[14];
            r5 = r5.current;
            r6 = Reflect.apply(r6, r0, [r7, r5]);
            r5 = r6.then;
            r4 = make33870(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
          }
        }
      }
      r2 = r2[1];
      r0 = null;
      if (!(r2 == r0)) {
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33866
  function make33866(env) {
    return H.capture(function fn33866(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F33867
  function make33867(env) {
    return H.capture(function fn33867(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F33868
  function make33868(env) {
    return H.capture(function fn33868() {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r4 = r3[0];
      r2 = env.p;
      r1 = r2[19];
      r1 = r1.current;
      r1 = r4 === r1;
      if (r1) {
        r4 = r2[16];
        r1 = r4.current;
      }
      if (r1) {
        r3 = r3[1];
        r2 = r2[14];
        r2 = r2.current;
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F33869
  function make33869(env) {
    return H.capture(function fn33869(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = r2[0];
      r1 = env.p;
      r3 = r1[19];
      r3 = r3.current;
      if (!(!(r4 === r3))) {
        r3 = r1[16];
        r3 = r3.current;
        if (r3) {
          r3 = r2[1];
          r2 = r1[14];
          r2 = r2.current;
          if (!(!(r3 === r2))) {
            r4 = arg1;
            r3 = r4.kind;
            r2 = "go";
            if (!(r3 === r2)) {
              r2 = env.p.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[10];
              r0 = void 0;
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = r2.showToast;
              r2 = {text: null, tone: "warn"};
              r5 = r1[18];
              r5 = r5.current;
              r2.text = r5;
              r2 = Reflect.apply(r3, r0, [r2]);
            } else {
              r1 = r1[15];
              r3 = r1.current;
              r0 = null;
              if (!(r3 == r0)) {
                r2 = r3.injectJavaScript;
                r1 = globalThis;
                r6 = H.globalValue("JSON");
                r5 = r6.stringify;
                r4 = r4.url;
                r6 = Reflect.apply(r5, r6, [r4]);
                r1 = H.globalValue("HermesInternal");
                r5 = r1.concat;
                r4 = "); true;";
                r1 = "window.location.assign(";
                r1 = Reflect.apply(r5, r1, [r6, r4]);
                r1 = Reflect.apply(r2, r3, [r1]);
              }
            }
            r0 = void 0;
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33870
  function make33870(env) {
    return H.capture(function fn33870(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (r1) {
        r1 = env.p;
        r2 = r1[16];
        r2 = r2.current;
        if (r2) {
          r2 = r1[17];
          r2 = r2.current;
          if (r2) {
            r2 = env;
            r3 = r2[0];
            r2 = r1[19];
            r2 = r2.current;
            if (!(!(r3 === r2))) {
              r1 = r1[15];
              r3 = r1.current;
              r0 = null;
              if (!(r3 == r0)) {
                r2 = r3.injectJavaScript;
                r1 = env.p.p;
                r4 = r1[0];
                r1 = r1[1];
                r1 = r1[9];
                r0 = void 0;
                r1 = Reflect.apply(r4, r0, [r1]);
                r1 = r1.localPageShimScript;
                r1 = Reflect.apply(r1, r0, []);
                r1 = Reflect.apply(r2, r3, [r1]);
              }
              r0 = void 0;
              return r0;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2324(void 0);
};
