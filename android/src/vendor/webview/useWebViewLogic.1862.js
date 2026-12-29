// Metro 1862 · useWebViewLogic
module.exports = function(H) {
  // F1863
  function make1863(env) {
    return H.capture(function module1862(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createOnShouldStartLoadWithRequest = void 0;
      exports.defaultOriginWhitelist = void 0;
      exports.defaultRenderError = void 0;
      exports.defaultRenderLoading = void 0;
      exports.useWebViewLogic = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[3] = imported7;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[4] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[5] = imported10;
      const value16 = ["http://*", "https://*"];
      exports.defaultOriginWhitelist = value16;
      scope[6] = make12983(void 0);
      scope[7] = make12984(scope);
      scope[8] = make12985(scope);
      scope[9] = make12986(scope);
      const fn_createOnShouldStartLoadWithRequest = make12987(scope);
      scope[10] = fn_createOnShouldStartLoadWithRequest;
      exports.createOnShouldStartLoadWithRequest = fn_createOnShouldStartLoadWithRequest;
      exports.defaultRenderLoading = make12988(scope);
      exports.defaultRenderError = make12989(scope);
      exports.useWebViewLogic = make12990(scope);
      return void 0;
    }, env);
  }

  // F12983 · extractOrigin
  function make12983(env) {
    return H.capture(function extractOrigin(arg1) {
    }, env);
  }

  // F12984 · originWhitelistToRegex
  function make12984(env) {
    return H.capture(function originWhitelistToRegex(arg1) {
      const value = env[1];
      const get_default = value.default;
      const value2 = get_default(arg1);
      const get_replace = value2.replace;
      const value3 = new RegExp("\\\\\\*", "g");
      const value4 = Reflect.apply(get_replace, value2, [value3, ".*"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "^", [value4]);
    }, env);
  }

  // F12985 · passesWhitelist
  function make12985(env) {
    return H.capture(function passesWhitelist(arg1, arg2) {
    }, env);
  }

  // F12986 · compileWhitelist
  function make12986(env) {
    return H.capture(function compileWhitelist(arg1) {
    }, env);
  }

  // F12987 · createOnShouldStartLoadWithRequest
  function make12987(env) {
    return H.capture(function createOnShouldStartLoadWithRequest(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      return make24096(scope);
    }, env);
  }

  // F12988 · defaultRenderLoading
  function make12988(env) {
    return H.capture(function defaultRenderLoading() {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = env[4];
      const get_default = value4.default;
      const get_loadingOrErrorView = get_default.loadingOrErrorView;
      value3.style = get_loadingOrErrorView;
      const get_jsx2 = value.jsx;
      const get_ActivityIndicator = value2.ActivityIndicator;
      const value5 = {};
      const value6 = get_jsx2(get_ActivityIndicator, value5);
      value3.children = value6;
      return get_jsx(get_View, value3);
    }, env);
  }

  // F12989 · defaultRenderError
  function make12989(env) {
    return H.capture(function defaultRenderError(arg1, arg2, arg3) {
      const value = env[5];
      const get_jsxs = value.jsxs;
      const value2 = env[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = env[4];
      const get_default = value4.default;
      const get_loadingOrErrorView = get_default.loadingOrErrorView;
      value3.style = get_loadingOrErrorView;
      const get_jsx = value.jsx;
      const get_Text = value2.Text;
      const value5 = {style: null, children: "Error loading page"};
      const get_default2 = value4.default;
      const get_errorTextTitle = get_default2.errorTextTitle;
      value5.style = get_errorTextTitle;
      const value6 = get_jsx(get_Text, value5);
      const value7 = [];
      value7[0] = value6;
      const get_jsx2 = value.jsx;
      const get_Text2 = value2.Text;
      const value8 = {style: null, children: null};
      const get_default3 = value4.default;
      const get_errorText = get_default3.errorText;
      value8.style = get_errorText;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "Domain: ", [arg1]);
      value8.children = value9;
      const value10 = get_jsx2(get_Text2, value8);
      value7[1] = value10;
      const get_jsx3 = value.jsx;
      const get_Text3 = value2.Text;
      const value11 = {style: null, children: null};
      const get_default4 = value4.default;
      const get_errorText2 = get_default4.errorText;
      value11.style = get_errorText2;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value12 = Reflect.apply(get_concat2, "Error Code: ", [arg2]);
      value11.children = value12;
      const value13 = get_jsx3(get_Text3, value11);
      value7[2] = value13;
      const get_jsx4 = value.jsx;
      const get_Text4 = value2.Text;
      const value14 = {style: null, children: null};
      const get_default5 = value4.default;
      const get_errorText3 = get_default5.errorText;
      value14.style = get_errorText3;
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value15 = Reflect.apply(get_concat3, "Description: ", [arg3]);
      value14.children = value15;
      const value16 = get_jsx4(get_Text4, value14);
      value7[3] = value16;
      value3.children = value7;
      return get_jsxs(get_View, value3);
    }, env);
  }

  // F12990 · useWebViewLogic
  function make12990(env) {
    return H.capture(function useWebViewLogic(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
      r4 = H.scope(env);
      r5 = arg1;
      r7 = r5.startInLoadingState;
      r13 = r5.onNavigationStateChange;
      r4[0] = r13;
      r17 = r5.onLoadStart;
      r4[1] = r17;
      r25 = r5.onLoad;
      r4[2] = r25;
      r16 = r5.onLoadProgress;
      r4[3] = r16;
      r24 = r5.onLoadEnd;
      r4[4] = r24;
      r15 = r5.onError;
      r4[5] = r15;
      r14 = r5.onLoadSubResourceError;
      r4[6] = r14;
      r12 = r5.onHttpErrorProp;
      r4[7] = r12;
      r9 = r5.onMessageProp;
      r4[8] = r9;
      r20 = r5.onOpenWindowProp;
      r4[9] = r20;
      r11 = r5.onRenderProcessGoneProp;
      r4[10] = r11;
      r10 = r5.onContentProcessDidTerminateProp;
      r4[11] = r10;
      r23 = r5.originWhitelist;
      r4[12] = r23;
      r22 = r5.onShouldStartLoadWithRequestProp;
      r4[13] = r22;
      r18 = r5.onShouldStartLoadWithRequestCallback;
      r4[14] = r18;
      r0 = void 0;
      r4[15] = r0;
      r4[16] = r0;
      r4[17] = r0;
      r4[18] = r0;
      r5 = env;
      r8 = r5[2];
      r6 = r8.useState;
      r5 = "IDLE";
      if (r7) {
        r5 = "LOADING";
      }
      r6 = Reflect.apply(r6, r0, [r5]);
      r19 = r6;
      r5 = H.begin(r19);
      r6 = r19;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r7 = r5;
      r2 = r7 === r0;
      r7 = void 0;
      if (!(r2)) {
        r7 = r6;
      }
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r19 = step.value; } else { r5 = r19 = void 0; };
        r21 = r5;
        r1 = r21 === r0;
        r6 = void 0;
        r2 = r1;
        if (!(r1)) {
          r6 = r19;
          r2 = r1;
        }
      }
      r4[15] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r8.useState;
      r2 = null;
      r5 = Reflect.apply(r5, r0, [r2]);
      r26 = r5;
      r19 = H.begin(r26);
      r5 = r26;
      step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
      r5 = r19;
      r1 = r5 === r0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r21;
      }
      r21 = void 0;
      if (!(r1)) {
        step = H.next(r19); if (step) { r26 = step.value; } else { r19 = r26 = void 0; };
        r27 = r19;
        r3 = r27 === r0;
        r21 = void 0;
        r1 = r3;
        if (!(r3)) {
          r21 = r26;
          r1 = r3;
        }
      }
      r4[16] = r21;
      if (!(r1)) {
        H.close(r19, false);
      }
      r19 = r8.useRef;
      r19 = Reflect.apply(r19, r0, [r2]);
      r4[17] = r19;
      r21 = r8.useCallback;
      r19 = [];
      r19[0] = r13;
      r13 = make24097(r4);
      r13 = Reflect.apply(r21, r0, [r13, r19]);
      r4[18] = r13;
      r21 = r8.useCallback;
      r19 = [];
      r19[0] = r17;
      r19[1] = r13;
      r17 = make24098(r4);
      r17 = Reflect.apply(r21, r0, [r17, r19]);
      r21 = r8.useCallback;
      r19 = [];
      r19[0] = r15;
      r19[1] = r24;
      r15 = make24099(r4);
      r15 = Reflect.apply(r21, r0, [r15, r19]);
      r21 = r8.useCallback;
      r19 = [];
      r19[0] = r14;
      r14 = make24100(r4);
      r14 = Reflect.apply(r21, r0, [r14, r19]);
      r21 = r8.useCallback;
      r19 = [];
      r19[0] = r12;
      r12 = make24101(r4);
      r12 = Reflect.apply(r21, r0, [r12, r19]);
      r21 = r8.useCallback;
      r19 = [];
      r19[0] = r11;
      r11 = make24102(r4);
      r11 = Reflect.apply(r21, r0, [r11, r19]);
      r21 = r8.useCallback;
      r19 = [];
      r19[0] = r10;
      r10 = make24103(r4);
      r10 = Reflect.apply(r21, r0, [r10, r19]);
      r21 = r8.useCallback;
      r19 = [];
      r19[0] = r25;
      r19[1] = r24;
      r19[2] = r13;
      r13 = make24104(r4);
      r13 = Reflect.apply(r21, r0, [r13, r19]);
      r21 = r8.useCallback;
      r19 = [];
      r19[0] = r9;
      r9 = make24105(r4);
      r9 = Reflect.apply(r21, r0, [r9, r19]);
      r21 = r8.useCallback;
      r19 = [];
      r19[0] = r16;
      r16 = make24106(r4);
      r16 = Reflect.apply(r21, r0, [r16, r19]);
      r21 = r8.useMemo;
      r19 = [];
      r19[0] = r23;
      r19[1] = r22;
      r19[2] = r18;
      r18 = make24107(r4);
      r18 = Reflect.apply(r21, r0, [r18, r19]);
      r19 = r8.useCallback;
      r8 = [];
      r8[0] = r20;
      r4 = make24108(r4);
      r8 = Reflect.apply(r19, r0, [r4, r8]);
      r4 = {onShouldStartLoadWithRequest: null, onLoadingStart: null, onLoadingProgress: null, onLoadingError: null, onLoadingSubResourceError: null, onLoadingFinish: null, onHttpError: null, onRenderProcessGone: null, onContentProcessDidTerminate: null, onMessage: null, onOpenWindow: null, viewState: null, setViewState: null, lastErrorEvent: null};
      r4.onShouldStartLoadWithRequest = r18;
      r4.onLoadingStart = r17;
      r4.onLoadingProgress = r16;
      r4.onLoadingError = r15;
      r4.onLoadingSubResourceError = r14;
      r4.onLoadingFinish = r13;
      r4.onHttpError = r12;
      r4.onRenderProcessGone = r11;
      r4.onContentProcessDidTerminate = r10;
      r4.onMessage = r9;
      r4.onOpenWindow = r8;
      r4.viewState = r7;
      r4.setViewState = r6;
      r4.lastErrorEvent = r5;
      return r4;
    }, env);
  }

  // F24095
  function make24095(env) {
    return H.capture(function fn24095(arg1) {
      const global_RegExp = H.globalValue("RegExp");
      const value = Reflect.construct(global_RegExp, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_test = value2.test;
      const value3 = env[0];
      return Reflect.apply(get_test, value2, [value3]);
    }, env);
  }

  // F24096
  function make24096(env) {
    return H.capture(function fn24096(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r10 = env.p;
      r4 = H.scope(r10);
      r5 = arg1;
      r8 = r5.nativeEvent;
      r1 = void 0;
      r4[0] = r1;
      r6 = r8.url;
      r4[0] = r6;
      r5 = r8.lockIdentifier;
      r7 = r10[8];
      r11 = r10[9];
      r9 = r3[1];
      if (!(typeof r11 === "function")) {
        r15 = "Trying to call a non-function";
        r11 = H.invalid(r15);
      }
      if (!(r9)) {
        r9 = [];
      }
      r12 = ["about:blank"];
      r13 = 1;
      r15 = r12;
      r14 = r9;
      r0 = H.append(r15, r14, r13);
      r11 = r12.map;
      r9 = r10[7];
      r11 = Reflect.apply(r11, r12, [r9]);
      if (!(typeof r7 === "function")) {
        r15 = "Trying to call a non-function";
        r7 = H.invalid(r15);
      }
      r7 = r10[6];
      if (!(typeof r7 === "function")) {
        r15 = "Trying to call a non-function";
        r7 = H.invalid(r15);
      }
      r9 = new RegExp("^[A-Za-z][A-Za-z0-9+\\-.]+:(\\/\\/)?[^/]*", "");
      r7 = r9.exec;
      r7 = Reflect.apply(r7, r9, [r6]);
      r9 = "";
      r2 = null;
      if (!(r7 === r2)) {
        r9 = r7[0];
      }
      r7 = H.scope(null);
      r7[0] = r9;
      r9 = r11.some;
      r7 = make24095(r7);
      r7 = Reflect.apply(r9, r11, [r7]);
      if (!(r7)) {
        r7 = r10[3];
        r9 = r7.Linking;
        r7 = r9.canOpenURL;
        r9 = Reflect.apply(r7, r9, [r6]);
        r7 = r9.then;
        r4 = H.scope(r4);
        r4[0] = r1;
        r10 = r10[0];
        r11 = r10.default;
        r10 = make36904(r4);
        r10 = Reflect.apply(r11, r1, [r10]);
        r4[0] = r10;
        r4 = make36905(r4);
        r9 = Reflect.apply(r7, r9, [r4]);
        r7 = r9.catch;
        r4 = make32534(r1);
        r4 = Reflect.apply(r7, r9, [r4]);
        r4 = false;
      } else {
        r7 = r3[2];
        r4 = true;
        if (r7) {
          r4 = Reflect.apply(r7, r1, [r8]);
        }
      }
      r3 = r3[0];
      r3 = Reflect.apply(r3, r1, [r4, r6, r5]);
      return r1;
    }, env);
  }

  // F24097
  function make24097(env) {
    return H.capture(function fn24097(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = r1.nativeEvent;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24098
  function make24098(env) {
    return H.capture(function fn24098(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r4 = r1[17];
      r3 = r2.nativeEvent;
      r3 = r3.url;
      r4.current = r3;
      r3 = r1[1];
      r0 = null;
      if (!(r3 == r0)) {
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r2]);
      }
      r1 = r1[18];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F24099
  function make24099(env) {
    return H.capture(function fn24099(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = arg1;
      r3 = r1.persist;
      r3 = Reflect.apply(r3, r1, []);
      r3 = r2[5];
      if (r3) {
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
      }
      r3 = r2[4];
      r0 = null;
      if (!(r3 == r0)) {
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
      }
      r3 = r1.isDefaultPrevented;
      r3 = Reflect.apply(r3, r1, []);
      r0 = void 0;
      if (!(r3)) {
        r4 = r2[15];
        r3 = "ERROR";
        r3 = Reflect.apply(r4, r0, [r3]);
        r2 = r2[16];
        r1 = r1.nativeEvent;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F24100
  function make24100(env) {
    return H.capture(function fn24100(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[6];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24101
  function make24101(env) {
    return H.capture(function fn24101(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[7];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24102
  function make24102(env) {
    return H.capture(function fn24102(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[10];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24103
  function make24103(env) {
    return H.capture(function fn24103(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[11];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24104
  function make24104(env) {
    return H.capture(function fn24104(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r2[2];
      r0 = null;
      if (!(r4 == r0)) {
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r3]);
      }
      r4 = r2[4];
      if (!(r4 == r0)) {
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r3]);
      }
      r4 = r3.nativeEvent;
      r5 = r4.url;
      r4 = r2[17];
      r4 = r4.current;
      if (!(!(r5 === r4))) {
        r5 = r2[15];
        r4 = "IDLE";
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
      }
      r2 = r2[18];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r3]);
      return r0;
    }, env);
  }

  // F24105
  function make24105(env) {
    return H.capture(function fn24105(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[8];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24106
  function make24106(env) {
    return H.capture(function fn24106(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.nativeEvent;
      r4 = r4.progress;
      r0 = 1;
      if (!(!(r4 === r0))) {
        r5 = r2[15];
        r1 = void 0;
        r4 = make32535(r1);
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r2 = r2[3];
      r1 = null;
      if (!(r2 == r1)) {
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24107
  function make24107(env) {
    return H.capture(function fn24107() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = env.p;
      r4 = r0[10];
      r3 = r1[14];
      r2 = r1[12];
      r1 = r1[13];
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r0 = H.scope(r0);
      r0[0] = r3;
      r0[1] = r2;
      r0[2] = r1;
      r0 = make24096(r0);
      return r0;
    }, env);
  }

  // F24108
  function make24108(env) {
    return H.capture(function fn24108(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[9];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32534
  function make32534(env) {
    return H.capture(function fn32534(arg1) {
      return void 0;
    }, env);
  }

  // F32535
  function make32535(env) {
    return H.capture(function fn32535(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = "IDLE";
      r2 = "LOADING";
      if (!(r1 === r2)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F36904
  function make36904(env) {
    return H.capture(function fn36904(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make38396(scope));
    }, env);
  }

  // F36905
  function make36905(env) {
    return H.capture(function fn36905(arg1) {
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

  // F38396 · ?anon_0_
  function make38396(env) {
    return H.capture(function fn38396(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 214; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 177; continue; }
              handler = 166;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 157; continue; }
              if (r3 === r4) { block = 138; continue; }
              r5 = r1[0];
              if (r5) { block = 83; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 83:
              handler = 166;
              r5 = env.p;
              r7 = r5.p.p;
              r7 = r7[3];
              r8 = r7.Linking;
              r7 = r8.openURL;
              r5 = r5.p;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 138:
              handler = 166;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 157:
              handler = 166;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 166:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 177:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 212; continue; }
              if (r3 === r4) { block = 200; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 200:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 212:
              handler = -1;
              throw r0;
            case 214:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1863(void 0);
};
