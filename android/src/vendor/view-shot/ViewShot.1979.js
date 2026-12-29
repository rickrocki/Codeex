// Metro 1979 · ViewShot
module.exports = function(H) {
  // F1980
  function make1980(env) {
    return H.capture(function module1979(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[9] = make13869(scope);
      scope[10] = make13870(scope);
      const fn_captureRef = make13871(scope);
      const fn_releaseCapture = make13872(scope);
      scope[11] = fn_releaseCapture;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make13874(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "MaskView", value2]);
      exports.captureRef = fn_captureRef;
      exports.captureScreen = make13873(scope);
      exports.default = void 0;
      exports.releaseCapture = fn_releaseCapture;
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[1];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value5;
      const value6 = dependencies[2];
      const imported3 = metroRequire(value6);
      scope[1] = imported3;
      const value7 = dependencies[3];
      const imported4 = metroRequire(value7);
      const get_default2 = imported4.default;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      const value9 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[2] = value9;
      const value10 = dependencies[5];
      const imported6 = metroRequire(value10);
      scope[3] = imported6;
      const value11 = dependencies[3];
      const imported7 = metroRequire(value11);
      const get_default3 = imported7.default;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default3, imported7, [imported8]);
      scope[4] = value13;
      const global_Promise = H.globalValue("Promise");
      const value14 = make13875(void 0);
      const value15 = Reflect.construct(global_Promise, [value14]);
      const value16 = H.isObject(value15) ? value15 : void 0;
      scope[5] = value16;
      const value17 = ["png", "jpg"];
      const get_concat = value17.concat;
      const value18 = ["webp", "webm", "raw"];
      const value19 = Reflect.apply(get_concat, value17, [value18]);
      scope[6] = value19;
      const value20 = ["tmpfile", "base64", "data-uri"];
      const get_concat2 = value20.concat;
      const value21 = ["zip-base64"];
      const value22 = Reflect.apply(get_concat2, value20, [value21]);
      scope[7] = value22;
      const value23 = {format: "png", quality: 1, result: "tmpfile", snapshotContentContainer: false, handleGLSurfaceViewOnAndroid: false};
      scope[8] = value23;
      const get_forwardRef = value5.forwardRef;
      const fn_ViewShot = make13876(scope);
      const value24 = get_forwardRef(fn_ViewShot);
      value24.captureRef = fn_captureRef;
      value24.releaseCapture = fn_releaseCapture;
      exports.default = value24;
      return void 0;
    }, env);
  }

  // F13869 · validateOptions
  function make13869(env) {
    return H.capture(function validateOptions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = {};
            r5 = r2[8];
            r13 = r4;
            r12 = r5;
            r3 = H.spread(r13, r12);
            r12 = arg1;
            r13 = r4;
            r3 = H.spread(r13, r12);
            r3 = [];
            r6 = "width";
            r1 = r6 in r4;
            if (!r1) { block = 115; continue; }
            r7 = r4.width;
            if (!(typeof r7 === "number")) { block = 94; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r7 = r4.width;
            r7 = Reflect.apply(r8, r9, [r7]);
            if (!r7) { block = 94; continue; }
            r7 = r4.width;
            r0 = 0;
            if (!(r7 <= r0)) { block = 115; continue; }
          case 94:
            r8 = r3.push;
            r7 = "option width should be a positive number";
            r7 = Reflect.apply(r8, r3, [r7]);
            r1 = delete r4[r6];
          case 115:
            r6 = "height";
            r1 = r6 in r4;
            if (!r1) { block = 197; continue; }
            r7 = r4.height;
            if (!(typeof r7 === "number")) { block = 176; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r7 = r4.height;
            r7 = Reflect.apply(r8, r9, [r7]);
            if (!r7) { block = 176; continue; }
            r7 = r4.height;
            r0 = 0;
            if (!(r7 <= r0)) { block = 197; continue; }
          case 176:
            r8 = r3.push;
            r7 = "option height should be a positive number";
            r7 = Reflect.apply(r8, r3, [r7]);
            r1 = delete r4[r6];
          case 197:
            r6 = r4.quality;
            if (!(typeof r6 === "number")) { block = 263; continue; }
            r6 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r6 = r4.quality;
            r6 = Reflect.apply(r7, r8, [r6]);
            if (!r6) { block = 263; continue; }
            r6 = r4.quality;
            r0 = 0;
            if (r6 < r0) { block = 263; continue; }
            r6 = r4.quality;
            r0 = 1;
            if (!(r6 > r0)) { block = 291; continue; }
          case 263:
            r7 = r3.push;
            r6 = "option quality should be a number between 0.0 and 1.0";
            r6 = Reflect.apply(r7, r3, [r6]);
            r6 = r5.quality;
            r4.quality = r6;
          case 291:
            r6 = r4.snapshotContentContainer;
            if (typeof r6 === "boolean") { block = 333; continue; }
            r7 = r3.push;
            r6 = "option snapshotContentContainer should be a boolean";
            r6 = Reflect.apply(r7, r3, [r6]);
            r6 = r5.snapshotContentContainer;
            r4.snapshotContentContainer = r6;
          case 333:
            r6 = r4.handleGLSurfaceViewOnAndroid;
            if (typeof r6 === "boolean") { block = 375; continue; }
            r7 = r3.push;
            r6 = "option handleGLSurfaceViewOnAndroid should be a boolean";
            r6 = Reflect.apply(r7, r3, [r6]);
            r6 = r5.handleGLSurfaceViewOnAndroid;
            r4.handleGLSurfaceViewOnAndroid = r6;
          case 375:
            r10 = r2[6];
            r7 = r10.indexOf;
            r6 = r4.format;
            if (r6) { block = 397; continue; }
            r6 = "";
          case 397:
            r6 = Reflect.apply(r7, r10, [r6]);
            r0 = -1;
            if (r6 === r0) { block = 444; continue; }
            r7 = r4.format;
            r6 = "webm";
            if (!(r7 === r6)) { block = 512; continue; }
            r7 = r3.push;
            r6 = "option format 'webm' is deprecated and will be removed in a future version. Use 'webp' instead (the encoded data has always been WEBP, only the extension was misnamed).";
            r6 = Reflect.apply(r7, r3, [r6]);
            block = 512; continue;
          case 444:
            r8 = r4.format;
            r6 = r5.format;
            r4.format = r6;
            r7 = r3.push;
            r6 = "option format '";
            r9 = r6 + r8;
            r8 = r10.join;
            r6 = " | ";
            r8 = Reflect.apply(r8, r10, [r6]);
            r6 = "' is not in valid formats: ";
            r6 = r9 + r6;
            r6 = r6 + r8;
            r6 = Reflect.apply(r7, r3, [r6]);
          case 512:
            r9 = r2[7];
            r7 = r9.indexOf;
            r6 = r4.result;
            if (r6) { block = 534; continue; }
            r6 = "";
          case 534:
            r6 = Reflect.apply(r7, r9, [r6]);
            if (!(r6 === r0)) { block = 611; continue; }
            r7 = r4.result;
            r5 = r5.result;
            r4.result = r5;
            r6 = r3.push;
            r5 = "option result '";
            r8 = r5 + r7;
            r7 = r9.join;
            r5 = " | ";
            r7 = Reflect.apply(r7, r9, [r5]);
            r5 = "' is not a valid result: ";
            r5 = r8 + r5;
            r5 = r5 + r7;
            r5 = Reflect.apply(r6, r3, [r5]);
          case 611:
            r5 = r4.fileName;
            if (!(typeof r5 === "string")) { block = 726; continue; }
            r8 = r4.fileName;
            r7 = r8.replace;
            r6 = "_";
            r5 = new RegExp("[^A-Za-z0-9._-]", "g");
            r5 = Reflect.apply(r7, r8, [r5, r6]);
            r6 = r4.fileName;
            if (r5 === r6) { block = 726; continue; }
            r7 = r3.push;
            r8 = r4.fileName;
            r6 = "option fileName '";
            r8 = r6 + r8;
            r6 = "' contains characters other than letters, digits, '.', '_' and '-'; using '";
            r6 = r8 + r6;
            r8 = r6 + r5;
            r6 = "' instead";
            r6 = r8 + r6;
            r6 = Reflect.apply(r7, r3, [r6]);
            r4.fileName = r5;
          case 726:
            r6 = "sizeUnit";
            r1 = r6 in r4;
            if (!r1) { block = 819; continue; }
            r5 = r4.sizeUnit;
            r1 = delete r4[r6];
            r6 = "dp";
            if (r5 === r6) { block = 806; continue; }
            r6 = "px";
            if (r5 === r6) { block = 806; continue; }
            r1 = void 0;
            if (r5 === r1) { block = 819; continue; }
            r7 = r3.push;
            r6 = "option sizeUnit '";
            r8 = r6 + r5;
            r6 = "' is not a valid unit: dp | px";
            r6 = r8 + r6;
            r6 = Reflect.apply(r7, r3, [r6]);
            block = 819; continue;
          case 806:
            r2 = r2[10];
            r1 = void 0;
            r1 = Reflect.apply(r2, r1, [r4, r5, r3]);
          case 819:
            r2 = {options: null, errors: null};
            r2.options = r4;
            r2.errors = r3;
            return r2;
        }
      }
    }, env);
  }

  // F13870 · applySizeUnit
  function make13870(env) {
    return H.capture(function applySizeUnit(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = arg1;
              r11 = arg2;
              r10 = arg3;
              r0 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r1 = env;
              r1 = r1[1];
              r2 = r1.PixelRatio;
              r1 = r2.get;
              r9 = Reflect.apply(r1, r2, []);
              r8 = ["width", "height"];
              r2 = H.begin(r8);
              r7 = "option ";
              r6 = " is below 1 pixel with sizeUnit '";
              r5 = "'";
              r4 = 1;
              r3 = globalThis;
              r1 = "dp";
            case 81:
              handler = -1;
              r16 = r8;
              step = H.next(r2); if (step) { r16 = step.value; } else { r2 = r16 = void 0; };
              r17 = r2;
              if (r17 === r0) { block = 205; continue; }
              handler = 198;
              r15 = r16;
              r16 = r12[r16];
              r14 = r16;
              if (r16 === r0) { block = 196; continue; }
              r18 = H.globalValue("Math");
              r17 = r18.round;
              if (r11 === r1) { block = 129; continue; }
              r16 = r14;
              block = 136; continue;
            case 129:
              handler = 198;
              r19 = r14;
              r16 = r19 * r9;
            case 136:
              handler = 198;
              r16 = Reflect.apply(r17, r18, [r16]);
              r13 = r16;
              if (r16 < r4) { block = 160; continue; }
              r17 = r15;
              r16 = r13;
              r12[r17] = r16;
              block = 81; continue;
            case 160:
              handler = 198;
              r18 = r10.push;
              r16 = r15;
              r17 = r7 + r16;
              r17 = r17 + r6;
              r17 = r17 + r11;
              r17 = r17 + r5;
              r17 = Reflect.apply(r18, r10, [r17]);
              r16 = delete r12[r16];
              block = 81; continue;
            case 196:
              handler = 198;
              block = 81; continue;
            case 198:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 205:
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

  // F13871 · captureRef
  function make13871(env) {
    return H.capture(function captureRef(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r2 = r3[2];
      r4 = r2.default;
      if (!(r4)) {
        r4 = globalThis;
        r6 = H.globalValue("Error");
        r5 = void 0;
        r11 = "react-native-view-shot: NativeModules.RNViewShot is undefined. Make sure the library is linked on the native side.";
        r12 = r5;
        r4 = Reflect.construct(r6, [r11]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r8 = arg1;
      r6 = r8;
      if (!(typeof r6 === "number")) {
        r4 = r8;
        if (r8) {
          r4 = r8;
          if (!(!(typeof r8 === "object"))) {
            r5 = "current";
            r1 = r5 in r8;
            r4 = r8;
            if (r1) {
              r4 = r8.current;
            }
          }
        }
        r6 = r4;
      }
      r5 = r6;
      if (!(typeof r5 === "number")) {
        r4 = r3[1];
        r4 = r4.findNodeHandle;
        r1 = void 0;
        r5 = Reflect.apply(r4, r1, [r6]);
        if (!(r5)) {
          r4 = globalThis;
          r7 = H.globalValue("Promise");
          r6 = r7.reject;
          r9 = H.globalValue("Error");
          r4 = H.globalValue("String");
          r8 = Reflect.apply(r4, r1, [r8]);
          r4 = "findNodeHandle failed to resolve view=";
          r11 = r4 + r8;
          r8 = void 0;
          r12 = r8;
          r4 = Reflect.construct(r9, [r11]);
          r4 = H.isObject(r4) ? r4 : r8;
          r4 = Reflect.apply(r6, r7, [r4]);
          return r4;
        }
      }
      r4 = arg2;
      r3 = r3[9];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r4]);
      r4 = r3.options;
      r3 = r3.errors;
      r3 = r3.length;
      r0 = 0;
      r1 = r3 > r0;
      r3 = r2.default;
      r2 = r3.captureRef;
      r2 = Reflect.apply(r2, r3, [r5, r4]);
      return r2;
    }, env);
  }

  // F13872 · releaseCapture
  function make13872(env) {
    return H.capture(function releaseCapture(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r1 = r1[2];
        r2 = r1.default;
        r1 = r2.releaseCapture;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13873 · captureScreen
  function make13873(env) {
    return H.capture(function captureScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[2];
      r4 = r2.default;
      if (!(r4)) {
        r4 = globalThis;
        r6 = H.globalValue("Error");
        r5 = void 0;
        r7 = "react-native-view-shot: NativeModules.RNViewShot is undefined. Make sure the library is linked on the native side.";
        r8 = r5;
        r4 = Reflect.construct(r6, [r7]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r4 = arg1;
      r3 = r3[9];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r4]);
      r4 = r3.options;
      r3 = r3.errors;
      r3 = r3.length;
      r0 = 0;
      r1 = r3 > r0;
      r3 = r2.default;
      r2 = r3.captureScreen;
      r2 = Reflect.apply(r2, r3, [r4]);
      return r2;
    }, env);
  }

  // F13874 · get
  function make13874(env) {
    return H.capture(function get() {
      const value = env[4];
      return value.default;
    }, env);
  }

  // F13875
  function make13875(env) {
    return H.capture(function fn13875() {
      return void 0;
    }, env);
  }

  // F13876 · ViewShot
  function make13876(env) {
    return H.capture(function ViewShot(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_children = arg1.children;
      const get_options = arg1.options;
      const get_captureMode = arg1.captureMode;
      scope[1] = get_captureMode;
      const get_onCapture = arg1.onCapture;
      const get_onCaptureFailure = arg1.onCaptureFailure;
      const get_onLayout = arg1.onLayout;
      scope[2] = get_onLayout;
      const get_style = arg1.style;
      const value = env[0];
      const get_useRef = value.useRef;
      const value2 = get_useRef(null);
      scope[3] = value2;
      const get_useRef2 = value.useRef;
      const value3 = get_useRef2(null);
      scope[4] = value3;
      const get_useRef3 = value.useRef;
      const value4 = get_useRef3(null);
      scope[5] = value4;
      const get_useRef4 = value.useRef;
      const value5 = get_useRef4(null);
      scope[6] = value5;
      const get_useMemo = value.useMemo;
      const value6 = [];
      const value7 = make24664(scope);
      const value8 = get_useMemo(value7, value6);
      scope[7] = value8;
      const get_useRef5 = value.useRef;
      const value9 = get_useRef5(get_onCapture);
      scope[8] = value9;
      value9.current = get_onCapture;
      const get_useRef6 = value.useRef;
      const value10 = get_useRef6(get_onCaptureFailure);
      scope[9] = value10;
      value10.current = get_onCaptureFailure;
      const get_useRef7 = value.useRef;
      const value11 = get_useRef7(get_options);
      scope[10] = value11;
      value11.current = get_options;
      const get_useCallback = value.useCallback;
      const value12 = [];
      value12[0] = value8;
      const value13 = make24665(scope);
      const value14 = get_useCallback(value13, value12);
      scope[11] = value14;
      const get_useCallback2 = value.useCallback;
      const value15 = [];
      value15[0] = value14;
      value15[1] = arg2;
      const value16 = make24666(scope);
      const value17 = get_useCallback2(value16, value15);
      const get_useCallback3 = value.useCallback;
      const value18 = [];
      value18[0] = value14;
      const value19 = make24667(scope);
      const value20 = get_useCallback3(value19, value18);
      scope[12] = value20;
      const get_useEffect = value.useEffect;
      const value21 = [];
      const value22 = make24668(scope);
      get_useEffect(value22, value21);
      const get_useEffect2 = value.useEffect;
      const value23 = [];
      value23[0] = get_captureMode;
      value23[1] = value20;
      const value24 = make24669(scope);
      get_useEffect2(value24, value23);
      const get_useRef8 = value.useRef;
      const value25 = get_useRef8(true);
      scope[13] = value25;
      const get_useEffect3 = value.useEffect;
      const value26 = make24670(scope);
      get_useEffect3(value26);
      const get_useCallback4 = value.useCallback;
      const value27 = [];
      value27[0] = get_onLayout;
      const value28 = make24671(scope);
      const value29 = get_useCallback4(value28, value27);
      const value30 = env[3];
      const get_jsx = value30.jsx;
      const value31 = env[1];
      const get_View = value31.View;
      const value32 = {ref: null, collapsable: false, onLayout: null, style: null, children: null};
      value32.ref = value17;
      value32.onLayout = value29;
      value32.style = get_style;
      value32.children = get_children;
      return get_jsx(get_View, value32);
    }, env);
  }

  // F24664
  function make24664(env) {
    return H.capture(function fn24664() {
      const global_Promise = H.globalValue("Promise");
      const value = make32856(env);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F24665
  function make24665(env) {
    return H.capture(function fn24665() {
      const value = env[7];
      const get_then = value.then;
      const value2 = make32857(env);
      const value3 = Reflect.apply(get_then, value, [value2]);
      const get_then2 = value3.then;
      const value4 = make32859(env);
      const value5 = make32858(env);
      return Reflect.apply(get_then2, value3, [value5, value4]);
    }, env);
  }

  // F24666
  function make24666(env) {
    return H.capture(function fn24666(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = arg1;
            r3 = r1[3];
            r3.current = r2;
            if (!r2) { block = 29; continue; }
            r3 = r1[11];
            r2.capture = r3;
          case 29:
            r1 = r1[0];
            if (typeof r1 === "function") { block = 52; continue; }
            if (!r1) { block = 59; continue; }
            r1.current = r2;
            block = 59; continue;
          case 52:
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
          case 59:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F24667
  function make24667(env) {
    return H.capture(function fn24667(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = globalThis;
      r4 = H.globalValue("cancelAnimationFrame");
      r2 = env;
      r2 = r2[4];
      r3 = r2.current;
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = "continuous";
      r3 = arg1;
      if (!(!(r3 === r4))) {
        r4 = H.scope(env);
        r3 = "-";
        r4[0] = r3;
        r3 = make32860(r4);
        r4[1] = r3;
        r1 = H.globalValue("requestAnimationFrame");
        r1 = Reflect.apply(r1, r0, [r3]);
        r2.current = r1;
      }
      return r0;
    }, env);
  }

  // F24668
  function make24668(env) {
    return H.capture(function fn24668() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[1];
      r2 = "mount";
      if (!(!(r3 === r2))) {
        r1 = r1[11];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24669
  function make24669(env) {
    return H.capture(function fn24669() {
      const value = env[12];
      const value2 = env[1];
      value(value2);
      return make32861(env);
    }, env);
  }

  // F24670
  function make24670(env) {
    return H.capture(function fn24670() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[13];
      r3 = r1.current;
      if (!(r3)) {
        r4 = r2[1];
        r3 = "update";
        if (!(!(r4 === r3))) {
          r2 = r2[11];
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24671
  function make24671(env) {
    return H.capture(function fn24671(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = arg1;
      r3 = r1[6];
      r4 = r3.current;
      if (r4) {
        r5 = r3.current;
        r4 = r2.nativeEvent;
        r4 = r4.layout;
        r4 = Reflect.apply(r5, r3, [r4]);
        r0 = null;
        r3.current = r0;
      }
      r1 = r1[2];
      if (r1) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32856
  function make32856(env) {
    return H.capture(function fn32856(arg1) {
      const value = env[6];
      value.current = arg1;
      return void 0;
    }, env);
  }

  // F32857
  function make32857(env) {
    return H.capture(function fn32857() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[3];
            r5 = r3.current;
            r4 = env.p;
            if (r5) { block = 24; continue; }
            r5 = r4[5];
            return r5;
          case 24:
            r9 = r3.current;
            r2 = r2[10];
            r5 = r2.current;
            r3 = r4[2];
            r2 = r3.default;
            if (r2) { block = 81; continue; }
            r2 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r12 = "react-native-view-shot: NativeModules.RNViewShot is undefined. Make sure the library is linked on the native side.";
            r13 = r6;
            r2 = Reflect.construct(r7, [r12]);
            r2 = H.isObject(r2) ? r2 : r6;
            throw r2;
          case 81:
            r7 = r9;
            if (typeof r7 === "number") { block = 131; continue; }
            r2 = r9;
            if (!r9) { block = 128; continue; }
            r2 = r9;
            if (!(typeof r9 === "object")) { block = 128; continue; }
            r6 = "current";
            r1 = r6 in r9;
            r2 = r9;
            if (!r1) { block = 128; continue; }
            r2 = r9.current;
          case 128:
            r7 = r2;
          case 131:
            r6 = r7;
            if (typeof r6 === "number") { block = 225; continue; }
            r2 = r4[1];
            r2 = r2.findNodeHandle;
            r1 = void 0;
            r6 = Reflect.apply(r2, r1, [r7]);
            if (r6) { block = 225; continue; }
            r2 = globalThis;
            r8 = H.globalValue("Promise");
            r7 = r8.reject;
            r10 = H.globalValue("Error");
            r2 = H.globalValue("String");
            r9 = Reflect.apply(r2, r1, [r9]);
            r2 = "findNodeHandle failed to resolve view=";
            r12 = r2 + r9;
            r9 = void 0;
            r13 = r9;
            r2 = Reflect.construct(r10, [r12]);
            r2 = H.isObject(r2) ? r2 : r9;
            r2 = Reflect.apply(r7, r8, [r2]);
            block = 276; continue;
          case 225:
            r4 = r4[9];
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r5]);
            r5 = r4.options;
            r4 = r4.errors;
            r4 = r4.length;
            r0 = 0;
            r1 = r4 > r0;
            r4 = r3.default;
            r3 = r4.captureRef;
            r2 = Reflect.apply(r3, r4, [r6, r5]);
          case 276:
            return r2;
        }
      }
    }, env);
  }

  // F32858
  function make32858(env) {
    return H.capture(function fn32858(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r2 = arg1;
      r4 = r3[3];
      r4 = r4.current;
      if (!(r4)) {
        return r2;
      }
      r4 = r3[5];
      r5 = r4.current;
      if (r5) {
        r5 = globalThis;
        r7 = H.globalValue("setTimeout");
        r5 = env.p;
        r6 = r5[11];
        r5 = r4.current;
        r0 = 500;
        r1 = void 0;
        r5 = Reflect.apply(r7, r1, [r6, r0, r5]);
      }
      r4.current = r2;
      r4 = r3[8];
      r3 = r4.current;
      if (r3) {
        r3 = r4.current;
        r3 = Reflect.apply(r3, r4, [r2]);
      }
      return r2;
    }, env);
  }

  // F32859
  function make32859(env) {
    return H.capture(function fn32859(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = arg1;
      r2 = r1[3];
      r2 = r2.current;
      if (!(r2)) {
        throw r0;
      }
      r2 = r1[9];
      r1 = r2.current;
      if (r1) {
        r1 = r2.current;
        r1 = Reflect.apply(r1, r2, [r0]);
      }
      throw r0;
    }, env);
  }

  // F32860 · loop
  function make32860(env) {
    return H.capture(function loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = env.p;
      r4 = r1[4];
      r2 = globalThis;
      r5 = H.globalValue("requestAnimationFrame");
      r2 = r3[1];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r4.current = r2;
      r5 = r3[0];
      r2 = r1[5];
      r4 = r2.current;
      if (!(r5 === r4)) {
        r2 = r2.current;
        r3[0] = r2;
        r1 = r1[11];
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F32861
  function make32861(env) {
    return H.capture(function fn32861() {
      const value = env[12];
      return value(null);
    }, env);
  }

  return make1980(void 0);
};
