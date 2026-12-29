// Metro 1858 · resolveAssetSource
module.exports = function(H) {
  // F1859
  function make1859(env) {
    return H.capture(function module1858(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r6 = H.scope(env);
      r10 = metroRequire;
      r6[0] = r10;
      r4 = exports;
      r9 = dependencies;
      r6[1] = r9;
      r3 = globalThis;
      r11 = H.globalValue("Object");
      r8 = r11.defineProperty;
      r7 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r11, [r4, r7, r5]);
      r1 = void 0;
      r4.default = r1;
      r5 = r9[0];
      r8 = Reflect.apply(r10, r1, [r5]);
      r7 = r8.default;
      r5 = r9[1];
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = Reflect.apply(r7, r8, [r5]);
      r7 = r9[2];
      r11 = Reflect.apply(r10, r1, [r7]);
      r8 = r11.default;
      r7 = r9[3];
      r7 = Reflect.apply(r10, r1, [r7]);
      r7 = Reflect.apply(r8, r11, [r7]);
      r6[2] = r7;
      r8 = r9[4];
      r8 = Reflect.apply(r10, r1, [r8]);
      r6[3] = r8;
      r8 = r9[0];
      r12 = Reflect.apply(r10, r1, [r8]);
      r11 = r12.default;
      r8 = r9[5];
      r8 = Reflect.apply(r10, r1, [r8]);
      r8 = Reflect.apply(r11, r12, [r8]);
      r11 = r9[0];
      r13 = Reflect.apply(r10, r1, [r11]);
      r12 = r13.default;
      r11 = r9[6];
      r11 = Reflect.apply(r10, r1, [r11]);
      r11 = Reflect.apply(r12, r13, [r11]);
      r12 = r9[0];
      r14 = Reflect.apply(r10, r1, [r12]);
      r13 = r14.default;
      r12 = r9[7];
      r12 = Reflect.apply(r10, r1, [r12]);
      r12 = Reflect.apply(r13, r14, [r12]);
      r6[4] = r12;
      r12 = r9[2];
      r14 = Reflect.apply(r10, r1, [r12]);
      r13 = r14.default;
      r12 = r9[8];
      r12 = Reflect.apply(r10, r1, [r12]);
      r12 = Reflect.apply(r13, r14, [r12]);
      r6[5] = r12;
      r12 = r9[0];
      r14 = Reflect.apply(r10, r1, [r12]);
      r13 = r14.default;
      r12 = r9[9];
      r12 = Reflect.apply(r10, r1, [r12]);
      r12 = Reflect.apply(r13, r14, [r12]);
      r6[6] = r12;
      r12 = r9[0];
      r14 = Reflect.apply(r10, r1, [r12]);
      r13 = r14.default;
      r12 = r9[10];
      r12 = Reflect.apply(r10, r1, [r12]);
      r12 = Reflect.apply(r13, r14, [r12]);
      r6[7] = r12;
      r12 = r9[11];
      r12 = Reflect.apply(r10, r1, [r12]);
      r6[8] = r12;
      r12 = make12965(r6);
      r6[9] = r12;
      r11 = r11.default;
      r12 = void 0;
      r18 = r12;
      r11 = Reflect.construct(r11, []);
      r11 = H.isObject(r11) ? r11 : r12;
      r6[10] = r11;
      r9 = r9[12];
      r9 = Reflect.apply(r10, r1, [r9]);
      r10 = r9.registerCallableModule;
      r2 = null;
      if (!(!(r10 == r2))) {
        r9 = r8.default;
        r11 = r9.registerCallableModule;
        r9 = r11.bind;
        r8 = r8.default;
        r10 = Reflect.apply(r9, r11, [r8]);
      }
      r9 = {onShouldStartLoadWithRequest: null, onMessage: null};
      r8 = make12966(r6);
      r9.onShouldStartLoadWithRequest = r8;
      r8 = make12967(r6);
      r9.onMessage = r8;
      r8 = "RNCWebViewMessagingModule";
      r8 = Reflect.apply(r10, r1, [r8, r9]);
      r0 = 0;
      r6[11] = r0;
      r7 = r7.forwardRef;
      r6 = make12968(r6);
      r7 = Reflect.apply(r7, r1, [r6]);
      r8 = H.scope(env);
      r8[0] = r1;
      r6 = r5.default;
      r5 = make24093(r1);
      r5 = Reflect.apply(r6, r1, [r5]);
      r8[0] = r5;
      r6 = H.globalValue("Object");
      r5 = r6.assign;
      r3 = {isFileUploadSupported: null};
      r8 = make24094(r8);
      r3.isFileUploadSupported = r8;
      r3 = Reflect.apply(r5, r6, [r7, r3]);
      r4.default = r3;
      return r1;
    }, env);
  }

  // F12965 · resolveAssetSource
  function make12965(env) {
    return H.capture(function resolveAssetSource(arg1) {
    }, env);
  }

  // F12966 · onShouldStartLoadWithRequest
  function make12966(env) {
    return H.capture(function onShouldStartLoadWithRequest(arg1) {
      const value = env[10];
      const get_emit = value.emit;
      Reflect.apply(get_emit, value, ["onShouldStartLoadWithRequest", arg1]);
      return void 0;
    }, env);
  }

  // F12967 · onMessage
  function make12967(env) {
    return H.capture(function onMessage(arg1) {
      const value = env[10];
      const get_emit = value.emit;
      Reflect.apply(get_emit, value, ["onMessage", arg1]);
      return void 0;
    }, env);
  }

  // F12968
  function make12968(env) {
    return H.capture(function fn12968(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arg1;
            r26 = r11.overScrollMode;
            r1 = void 0;
            if (!(r26 === r1)) { block = 21; continue; }
            r26 = "always";
          case 21:
            r25 = r11.javaScriptEnabled;
            if (!(r25 === r1)) { block = 33; continue; }
            r25 = true;
          case 33:
            r24 = r11.thirdPartyCookiesEnabled;
            if (!(r24 === r1)) { block = 45; continue; }
            r24 = true;
          case 45:
            r23 = r11.scalesPageToFit;
            if (!(r23 === r1)) { block = 57; continue; }
            r23 = true;
          case 57:
            r22 = r11.allowsFullscreenVideo;
            if (!(r22 === r1)) { block = 69; continue; }
            r22 = false;
          case 69:
            r21 = r11.allowFileAccess;
            if (!(r21 === r1)) { block = 81; continue; }
            r21 = false;
          case 81:
            r20 = r11.saveFormDataDisabled;
            if (!(r20 === r1)) { block = 93; continue; }
            r20 = false;
          case 93:
            r19 = r11.cacheEnabled;
            if (!(r19 === r1)) { block = 105; continue; }
            r19 = true;
          case 105:
            r18 = r11.androidLayerType;
            if (!(r18 === r1)) { block = 119; continue; }
            r18 = "none";
          case 119:
            r5 = env;
            r35 = r11.originWhitelist;
            if (!(r35 === r1)) { block = 155; continue; }
            r6 = r5[0];
            r4 = r5[1];
            r4 = r4[13];
            r4 = Reflect.apply(r6, r1, [r4]);
            r35 = r4.defaultOriginWhitelist;
          case 155:
            r17 = r11.setSupportMultipleWindows;
            if (!(r17 === r1)) { block = 167; continue; }
            r17 = true;
          case 167:
            r16 = r11.setBuiltInZoomControls;
            if (!(r16 === r1)) { block = 179; continue; }
            r16 = true;
          case 179:
            r15 = r11.setDisplayZoomControls;
            if (!(r15 === r1)) { block = 191; continue; }
            r15 = false;
          case 191:
            r13 = r11.nestedScrollEnabled;
            if (!(r13 === r1)) { block = 203; continue; }
            r13 = false;
          case 203:
            r8 = H.scope(env);
            r36 = r11.startInLoadingState;
            r49 = r11.onNavigationStateChange;
            r38 = r11.onLoadStart;
            r47 = r11.onError;
            r48 = r11.onLoad;
            r40 = r11.onLoadEnd;
            r41 = r11.onLoadSubResourceError;
            r39 = r11.onLoadProgress;
            r45 = r11.onHttpError;
            r37 = r11.onRenderProcessGone;
            r44 = r11.onMessage;
            r32 = r11.onOpenWindow;
            r7 = r11.renderLoading;
            r46 = r11.renderError;
            r9 = r11.style;
            r4 = r11.containerStyle;
            r28 = r11.source;
            r12 = r11.nativeConfig;
            r34 = r11.onShouldStartLoadWithRequest;
            r14 = r11.injectedJavaScriptObject;
            r53 = {};
            r3 = null;
            r51 = Object.setPrototypeOf({overScrollMode: 0, javaScriptEnabled: 0, thirdPartyCookiesEnabled: 0, scalesPageToFit: 0, allowsFullscreenVideo: 0, allowFileAccess: 0, saveFormDataDisabled: 0, cacheEnabled: 0, androidLayerType: 0, originWhitelist: 0, setSupportMultipleWindows: 0, setBuiltInZoomControls: 0, setDisplayZoomControls: 0, nestedScrollEnabled: 0, startInLoadingState: 0, onNavigationStateChange: 0, onLoadStart: 0, onError: 0, onLoad: 0, onLoadEnd: 0, onLoadSubResourceError: 0, onLoadProgress: 0, onHttpError: 0, onRenderProcessGone: 0, onMessage: 0, onOpenWindow: 0, renderLoading: 0, renderError: 0, style: 0, containerStyle: 0, source: 0, nativeConfig: 0, onShouldStartLoadWithRequest: 0, injectedJavaScriptObject: 0}, r3);
            r52 = r11;
            r42 = H.spread(r53, r52, r51);
            r8[0] = r1;
            r8[1] = r1;
            r8[2] = r1;
            r8[3] = r1;
            r8[4] = r1;
            r29 = r5[2];
            r11 = r29.useRef;
            r2 = r5[11];
            r0 = 1;
            r0 = r2 + r0;
            r5[11] = r0;
            r6 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r27 = r10.concat;
            r10 = "WebViewMessageHandler";
            r10 = Reflect.apply(r27, r10, [r0]);
            r10 = Reflect.apply(r11, r1, [r10]);
            r43 = r10.current;
            r8[0] = r43;
            r10 = r29.useRef;
            r30 = Reflect.apply(r10, r1, [r3]);
            r8[1] = r30;
            r27 = r29.useCallback;
            r11 = [];
            r10 = make24089(r8);
            r33 = Reflect.apply(r27, r1, [r10, r11]);
            r11 = r5[0];
            r10 = r5[1];
            r27 = r10[13];
            r27 = Reflect.apply(r11, r1, [r27]);
            r31 = r27.useWebViewLogic;
            r27 = {onNavigationStateChange: null, onLoad: null, onError: null, onHttpErrorProp: null, onLoadSubResourceError: null, onLoadEnd: null, onLoadProgress: null, onLoadStart: null, onRenderProcessGoneProp: null, onMessageProp: null, onOpenWindowProp: null, startInLoadingState: null, originWhitelist: null, onShouldStartLoadWithRequestProp: null, onShouldStartLoadWithRequestCallback: null};
            r27.onNavigationStateChange = r49;
            r27.onLoad = r48;
            r27.onError = r47;
            r27.onHttpErrorProp = r45;
            r27.onLoadSubResourceError = r41;
            r27.onLoadEnd = r40;
            r27.onLoadProgress = r39;
            r27.onLoadStart = r38;
            r27.onRenderProcessGoneProp = r37;
            r27.onMessageProp = r44;
            r27.onOpenWindowProp = r32;
            r27.startInLoadingState = r36;
            r27.originWhitelist = r35;
            r27.onShouldStartLoadWithRequestProp = r34;
            r27.onShouldStartLoadWithRequestCallback = r33;
            r35 = Reflect.apply(r31, r1, [r27]);
            r37 = r35.onLoadingStart;
            r31 = r35.onShouldStartLoadWithRequest;
            r8[2] = r31;
            r34 = r35.onMessage;
            r8[3] = r34;
            r45 = r35.viewState;
            r47 = r35.setViewState;
            r8[4] = r47;
            r27 = r35.lastErrorEvent;
            r36 = r35.onHttpError;
            r41 = r35.onLoadingError;
            r40 = r35.onLoadingSubResourceError;
            r39 = r35.onLoadingFinish;
            r38 = r35.onLoadingProgress;
            r33 = r35.onOpenWindow;
            r35 = r35.onRenderProcessGone;
            r50 = r29.useImperativeHandle;
            r49 = [];
            r49[0] = r47;
            r49[1] = r30;
            r48 = make24090(r8);
            r47 = arg2;
            r47 = Reflect.apply(r50, r1, [r47, r48, r49]);
            r47 = r29.useEffect;
            r29 = [];
            r29[0] = r43;
            r29[1] = r34;
            r29[2] = r31;
            r8 = make24091(r8);
            r8 = Reflect.apply(r47, r1, [r8, r29]);
            r8 = "LOADING";
            if (r45 === r8) { block = 806; continue; }
            r29 = "ERROR";
            r8 = void 0;
            if (!(r45 === r29)) { block = 828; continue; }
            r29 = r5[4];
            r45 = r29.default;
            r2 = r27 != r3;
            r29 = "lastErrorEvent expected to be non-null";
            r29 = Reflect.apply(r45, r1, [r2, r29]);
            r8 = void 0;
            if (!r27) { block = 828; continue; }
            if (r46) { block = 781; continue; }
            r29 = r10[13];
            r29 = Reflect.apply(r11, r1, [r29]);
            r46 = r29.defaultRenderError;
          case 781:
            r45 = r27.domain;
            r29 = r27.code;
            r27 = r27.description;
            r8 = Reflect.apply(r46, r1, [r45, r29, r27]);
            block = 828; continue;
          case 806:
            if (r7) { block = 824; continue; }
            r10 = r10[13];
            r10 = Reflect.apply(r11, r1, [r10]);
            r7 = r10.defaultRenderLoading;
          case 824:
            r8 = Reflect.apply(r7, r1, []);
          case 828:
            r7 = r5[7];
            r10 = r7.default;
            r10 = r10.container;
            r27 = [];
            r27[0] = r10;
            r10 = r7.default;
            r10 = r10.webView;
            r27[1] = r10;
            r27[2] = r9;
            r7 = r7.default;
            r9 = r7.container;
            r7 = [];
            r7[0] = r9;
            r7[1] = r4;
            if (typeof r28 === "number") { block = 958; continue; }
            if (!r28) { block = 958; continue; }
            r4 = "method";
            r2 = r4 in r28;
            if (!r2) { block = 958; continue; }
            r9 = r28.method;
            r4 = "POST";
            if (!(r9 === r4)) { block = 938; continue; }
            r4 = r28.headers;
            if (r4) { block = 958; continue; }
          case 938:
            r9 = r28.method;
            r4 = "GET";
            if (!(r9 === r4)) { block = 958; continue; }
            r4 = r28.body;
          case 958:
            r2 = r12 == r3;
            r11 = void 0;
            if (r2) { block = 973; continue; }
            r11 = r12.component;
          case 973:
            if (r11) { block = 985; continue; }
            r4 = r5[5];
            r11 = r4.default;
          case 985:
            r4 = r5[9];
            if (typeof r4 === "function") { block = 1007; continue; }
            r53 = "Trying to call a non-function";
            r4 = H.invalid(r53);
          case 1007:
            r4 = r5[3];
            r10 = r4.Image;
            r9 = r10.resolveAssetSource;
            r29 = Reflect.apply(r9, r10, [r28]);
            r28 = r29;
            if (!(typeof r28 === "object")) { block = 1074; continue; }
            r10 = H.globalValue("Object");
            r9 = r10.entries;
            r46 = Reflect.apply(r9, r10, [r29]);
            r45 = r46.reduce;
            r10 = {};
            r9 = make24092(r1);
            r28 = Reflect.apply(r45, r46, [r9, r10]);
          case 1074:
            r5 = r5[8];
            r10 = r5.jsx;
            r9 = {};
            r53 = r9;
            r52 = r42;
            r45 = H.spread(r53, r52);
            r2 = typeof r44 === "function";
            H.own(r9, "messagingEnabled", r2);
            H.own(r9, "messagingModuleName", r43);
            r42 = r42.onScroll;
            r2 = !r42;
            r2 = !r2;
            H.own(r9, "hasOnScroll", r2);
            H.own(r9, "onLoadingError", r41);
            H.own(r9, "onLoadingSubResourceError", r40);
            H.own(r9, "onLoadingFinish", r39);
            H.own(r9, "onLoadingProgress", r38);
            H.own(r9, "onLoadingStart", r37);
            H.own(r9, "onHttpError", r36);
            H.own(r9, "onRenderProcessGone", r35);
            H.own(r9, "onMessage", r34);
            H.own(r9, "onOpenWindow", r33);
            r2 = r32 !== r1;
            H.own(r9, "hasOnOpenWindowEvent", r2);
            H.own(r9, "onShouldStartLoadWithRequest", r31);
            H.own(r9, "ref", r30);
            H.own(r9, "source", r29);
            H.own(r9, "newSource", r28);
            H.own(r9, "style", r27);
            H.own(r9, "overScrollMode", r26);
            H.own(r9, "javaScriptEnabled", r25);
            H.own(r9, "thirdPartyCookiesEnabled", r24);
            H.own(r9, "scalesPageToFit", r23);
            H.own(r9, "allowsFullscreenVideo", r22);
            H.own(r9, "allowFileAccess", r21);
            H.own(r9, "saveFormDataDisabled", r20);
            H.own(r9, "cacheEnabled", r19);
            H.own(r9, "androidLayerType", r18);
            H.own(r9, "setSupportMultipleWindows", r17);
            H.own(r9, "setBuiltInZoomControls", r16);
            H.own(r9, "setDisplayZoomControls", r15);
            H.own(r9, "nestedScrollEnabled", r13);
            r13 = H.globalValue("JSON");
            r6 = r13.stringify;
            r6 = Reflect.apply(r6, r13, [r14]);
            H.own(r9, "injectedJavaScriptObject", r6);
            r3 = r12 == r3;
            r6 = void 0;
            if (r3) { block = 1338; continue; }
            r6 = r12.props;
          case 1338:
            r53 = r9;
            r52 = r6;
            r6 = H.spread(r53, r52);
            r6 = "webViewKey";
            r9 = Reflect.apply(r10, r1, [r11, r9, r6]);
            r6 = r5.jsxs;
            r5 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r7;
            r7 = [];
            r7[0] = r9;
            r7[1] = r8;
            r4.children = r7;
            r4 = Reflect.apply(r6, r1, [r5, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F24089
  function make24089(env) {
    return H.capture(function fn24089(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = arg3;
            if (r3) { block = 62; continue; }
            if (!r4) { block = 88; continue; }
            r1 = env;
            r1 = r1[1];
            r2 = r1.current;
            if (!r2) { block = 88; continue; }
            r6 = arg2;
            r2 = env.p;
            r2 = r2[5];
            r5 = r2.Commands;
            r2 = r5.loadUrl;
            r1 = r1.current;
            r1 = Reflect.apply(r2, r5, [r1, r6]);
            block = 88; continue;
          case 62:
            r1 = env.p;
            r1 = r1[6];
            r2 = r1.default;
            r1 = r2.shouldStartLoadWithLockIdentifier;
            r1 = Reflect.apply(r1, r2, [r4, r3]);
          case 88:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F24090
  function make24090(env) {
    return H.capture(function fn24090() {
      const value = {goForward: null, goBack: null, reload: null, stopLoading: null, postMessage: null, injectJavaScript: null, requestFocus: null, clearFormData: null, clearCache: null, zoomIn: null, zoomOut: null, clearHistory: null};
      value.goForward = make32517(env);
      value.goBack = make32518(env);
      value.reload = make32519(env);
      value.stopLoading = make32520(env);
      value.postMessage = make32521(env);
      value.injectJavaScript = make32522(env);
      value.requestFocus = make32523(env);
      value.clearFormData = make32524(env);
      value.clearCache = make32525(env);
      value.zoomIn = make32526(env);
      value.zoomOut = make32527(env);
      value.clearHistory = make32528(env);
      return value;
    }, env);
  }

  // F24091
  function make24091(env) {
    return H.capture(function fn24091() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[10];
      const get_addListener = value.addListener;
      const value2 = make32529(env);
      const value3 = Reflect.apply(get_addListener, value, ["onShouldStartLoadWithRequest", value2]);
      scope[0] = value3;
      const get_addListener2 = value.addListener;
      const value4 = make32530(env);
      const value5 = Reflect.apply(get_addListener2, value, ["onMessage", value4]);
      scope[1] = value5;
      return make32531(scope);
    }, env);
  }

  // F24092
  function make24092(env) {
    return H.capture(function fn24092(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = arg2;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r6;
      }
      r8 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r9 = arg1;
      r3 = {};
      r10 = r3;
      r4 = H.spread(r10, r9);
      r6 = "headers";
      r4 = r8;
      if (!(!(r5 === r6))) {
        r4 = r8;
        if (r8) {
          r4 = r8;
          if (!(!(typeof r4 === "object"))) {
            r6 = globalThis;
            r7 = H.globalValue("Object");
            r6 = r7.entries;
            r8 = Reflect.apply(r6, r7, [r8]);
            r7 = r8.map;
            r6 = make32532(r1);
            r4 = Reflect.apply(r7, r8, [r6]);
          }
        }
      }
      H.own(r3, r5, r4, true);
      return r3;
    }, env);
  }

  // F24093
  function make24093(env) {
    return H.capture(function fn24093() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make32533(scope));
    }, env);
  }

  // F24094 · isFileUploadSupported
  function make24094(env) {
    return H.capture(function isFileUploadSupported() {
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

  // F32517 · goForward
  function make32517(env) {
    return H.capture(function goForward() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.goForward;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32518 · goBack
  function make32518(env) {
    return H.capture(function goBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.goBack;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32519 · reload
  function make32519(env) {
    return H.capture(function reload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[4];
      r2 = "LOADING";
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r1 = r1[1];
      r2 = r1.current;
      if (r2) {
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.reload;
        r1 = r1.current;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32520 · stopLoading
  function make32520(env) {
    return H.capture(function stopLoading() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.stopLoading;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32521 · postMessage
  function make32521(env) {
    return H.capture(function postMessage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r4 = arg1;
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.postMessage;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1, r4]);
      }
      return r0;
    }, env);
  }

  // F32522 · injectJavaScript
  function make32522(env) {
    return H.capture(function injectJavaScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r4 = arg1;
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.injectJavaScript;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1, r4]);
      }
      return r0;
    }, env);
  }

  // F32523 · requestFocus
  function make32523(env) {
    return H.capture(function requestFocus() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.requestFocus;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32524 · clearFormData
  function make32524(env) {
    return H.capture(function clearFormData() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.clearFormData;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32525 · clearCache
  function make32525(env) {
    return H.capture(function clearCache(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r4 = arg1;
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.clearCache;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1, r4]);
      }
      return r0;
    }, env);
  }

  // F32526 · zoomIn
  function make32526(env) {
    return H.capture(function zoomIn() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.zoomIn;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32527 · zoomOut
  function make32527(env) {
    return H.capture(function zoomOut() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.zoomOut;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32528 · clearHistory
  function make32528(env) {
    return H.capture(function clearHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r1 = r0[1];
      r0 = r1.current;
      if (r0) {
        r2 = env.p;
        r2 = r2[5];
        r3 = r2.Commands;
        r2 = r3.clearHistory;
        r1 = r1.current;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32529
  function make32529(env) {
    return H.capture(function fn32529(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r3 = r4.messagingModuleName;
      r2 = r1[0];
      if (!(!(r3 === r2))) {
        r2 = r4.messagingModuleName;
        r7 = {};
        r0 = null;
        r5 = Object.setPrototypeOf({messagingModuleName: 0}, r0);
        r6 = r4;
        r2 = H.spread(r7, r6, r5);
        r1 = r1[2];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32530
  function make32530(env) {
    return H.capture(function fn32530(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r3 = r4.messagingModuleName;
      r2 = r1[0];
      if (!(!(r3 === r2))) {
        r2 = r4.messagingModuleName;
        r7 = {};
        r0 = null;
        r5 = Object.setPrototypeOf({messagingModuleName: 0}, r0);
        r6 = r4;
        r2 = H.spread(r7, r6, r5);
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32531
  function make32531(env) {
    return H.capture(function fn32531() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      const value2 = env[1];
      const get_remove2 = value2.remove;
      Reflect.apply(get_remove2, value2, []);
      return void 0;
    }, env);
  }

  // F32532
  function make32532(env) {
    return H.capture(function fn32532(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {name: null, value: null};
      r3.name = r5;
      r3.value = r4;
      return r3;
    }, env);
  }

  // F32533 · ?anon_0_
  function make32533(env) {
    return H.capture(function fn32533() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 145; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 108; continue; }
              handler = 97;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 88; continue; }
              if (r3 === r4) { block = 69; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 69:
              handler = 97;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 88:
              handler = 97;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 97:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 108:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 131; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 131:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 143:
              handler = -1;
              throw r0;
            case 145:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1859(void 0);
};
