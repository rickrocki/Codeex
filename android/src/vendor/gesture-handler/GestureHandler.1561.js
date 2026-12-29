// Metro 1561 · GestureHandler
module.exports = function(H) {
  // F1562
  function make1562(env) {
    return H.capture(function module1561(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = exports;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const value2 = {LegacyBaseButton: true, LegacyBorderlessButton: true, LegacyRawButton: true, LegacyRectButton: true, LegacyDrawerLayoutAndroid: true, LegacyFlatList: true, LegacyRefreshControl: true, LegacyScrollView: true, LegacySwitch: true, LegacyTextInput: true, GestureHandlerRootView: true, LegacyPressable: true, LegacyText: true, TouchableHighlight: true, TouchableNativeFeedback: true, TouchableOpacity: true, TouchableWithoutFeedback: true, Directions: true, legacy_createNativeWrapper: true, FlingGestureHandler: true, ForceTouchGestureHandler: true, MouseButton: true, Gesture: true, LongPressGestureHandler: true, NativeViewGestureHandler: true, PanGestureHandler: true, PinchGestureHandler: true, RotationGestureHandler: true, TapGestureHandler: true, HoverEffect: true, PointerType: true, State: true};
      scope[3] = value2;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11351(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "Directions", value3]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make11352(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "FlingGestureHandler", value4]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make11353(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "ForceTouchGestureHandler", value5]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make11354(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "Gesture", value6]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make11355(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "GestureHandlerRootView", value7]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make11356(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "HoverEffect", value8]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make11357(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "LegacyBaseButton", value9]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make11358(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "LegacyBorderlessButton", value10]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make11359(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "LegacyDrawerLayoutAndroid", value11]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make11360(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "LegacyFlatList", value12]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make11361(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "LegacyPressable", value13]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make11362(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "LegacyRawButton", value14]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make11363(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "LegacyRectButton", value15]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value16 = {enumerable: true, get: null};
      value16.get = make11364(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "LegacyRefreshControl", value16]);
      const global_Object16 = H.globalValue("Object");
      const get_defineProperty16 = global_Object16.defineProperty;
      const value17 = {enumerable: true, get: null};
      value17.get = make11365(scope);
      Reflect.apply(get_defineProperty16, global_Object16, [exports, "LegacyScrollView", value17]);
      const global_Object17 = H.globalValue("Object");
      const get_defineProperty17 = global_Object17.defineProperty;
      const value18 = {enumerable: true, get: null};
      value18.get = make11366(scope);
      Reflect.apply(get_defineProperty17, global_Object17, [exports, "LegacySwitch", value18]);
      const global_Object18 = H.globalValue("Object");
      const get_defineProperty18 = global_Object18.defineProperty;
      const value19 = {enumerable: true, get: null};
      value19.get = make11367(scope);
      Reflect.apply(get_defineProperty18, global_Object18, [exports, "LegacyText", value19]);
      const global_Object19 = H.globalValue("Object");
      const get_defineProperty19 = global_Object19.defineProperty;
      const value20 = {enumerable: true, get: null};
      value20.get = make11368(scope);
      Reflect.apply(get_defineProperty19, global_Object19, [exports, "LegacyTextInput", value20]);
      const global_Object20 = H.globalValue("Object");
      const get_defineProperty20 = global_Object20.defineProperty;
      const value21 = {enumerable: true, get: null};
      value21.get = make11369(scope);
      Reflect.apply(get_defineProperty20, global_Object20, [exports, "LongPressGestureHandler", value21]);
      const global_Object21 = H.globalValue("Object");
      const get_defineProperty21 = global_Object21.defineProperty;
      const value22 = {enumerable: true, get: null};
      value22.get = make11370(scope);
      Reflect.apply(get_defineProperty21, global_Object21, [exports, "MouseButton", value22]);
      const global_Object22 = H.globalValue("Object");
      const get_defineProperty22 = global_Object22.defineProperty;
      const value23 = {enumerable: true, get: null};
      value23.get = make11371(scope);
      Reflect.apply(get_defineProperty22, global_Object22, [exports, "NativeViewGestureHandler", value23]);
      const global_Object23 = H.globalValue("Object");
      const get_defineProperty23 = global_Object23.defineProperty;
      const value24 = {enumerable: true, get: null};
      value24.get = make11372(scope);
      Reflect.apply(get_defineProperty23, global_Object23, [exports, "PanGestureHandler", value24]);
      const global_Object24 = H.globalValue("Object");
      const get_defineProperty24 = global_Object24.defineProperty;
      const value25 = {enumerable: true, get: null};
      value25.get = make11373(scope);
      Reflect.apply(get_defineProperty24, global_Object24, [exports, "PinchGestureHandler", value25]);
      const global_Object25 = H.globalValue("Object");
      const get_defineProperty25 = global_Object25.defineProperty;
      const value26 = {enumerable: true, get: null};
      value26.get = make11374(scope);
      Reflect.apply(get_defineProperty25, global_Object25, [exports, "PointerType", value26]);
      const global_Object26 = H.globalValue("Object");
      const get_defineProperty26 = global_Object26.defineProperty;
      const value27 = {enumerable: true, get: null};
      value27.get = make11375(scope);
      Reflect.apply(get_defineProperty26, global_Object26, [exports, "RotationGestureHandler", value27]);
      const global_Object27 = H.globalValue("Object");
      const get_defineProperty27 = global_Object27.defineProperty;
      const value28 = {enumerable: true, get: null};
      value28.get = make11376(scope);
      Reflect.apply(get_defineProperty27, global_Object27, [exports, "State", value28]);
      const global_Object28 = H.globalValue("Object");
      const get_defineProperty28 = global_Object28.defineProperty;
      const value29 = {enumerable: true, get: null};
      value29.get = make11377(scope);
      Reflect.apply(get_defineProperty28, global_Object28, [exports, "TapGestureHandler", value29]);
      const global_Object29 = H.globalValue("Object");
      const get_defineProperty29 = global_Object29.defineProperty;
      const value30 = {enumerable: true, get: null};
      value30.get = make11378(scope);
      Reflect.apply(get_defineProperty29, global_Object29, [exports, "TouchableHighlight", value30]);
      const global_Object30 = H.globalValue("Object");
      const get_defineProperty30 = global_Object30.defineProperty;
      const value31 = {enumerable: true, get: null};
      value31.get = make11379(scope);
      Reflect.apply(get_defineProperty30, global_Object30, [exports, "TouchableNativeFeedback", value31]);
      const global_Object31 = H.globalValue("Object");
      const get_defineProperty31 = global_Object31.defineProperty;
      const value32 = {enumerable: true, get: null};
      value32.get = make11380(scope);
      Reflect.apply(get_defineProperty31, global_Object31, [exports, "TouchableOpacity", value32]);
      const global_Object32 = H.globalValue("Object");
      const get_defineProperty32 = global_Object32.defineProperty;
      const value33 = {enumerable: true, get: null};
      value33.get = make11381(scope);
      Reflect.apply(get_defineProperty32, global_Object32, [exports, "TouchableWithoutFeedback", value33]);
      const global_Object33 = H.globalValue("Object");
      const get_defineProperty33 = global_Object33.defineProperty;
      const value34 = {enumerable: true, get: null};
      value34.get = make11382(scope);
      Reflect.apply(get_defineProperty33, global_Object33, [exports, "legacy_createNativeWrapper", value34]);
      const value35 = dependencies[18];
      const imported = metroRequire(value35);
      const get_default = imported.default;
      const value36 = dependencies[19];
      const imported2 = metroRequire(value36);
      const value37 = Reflect.apply(get_default, imported, [imported2]);
      scope[4] = value37;
      const value38 = dependencies[18];
      const imported3 = metroRequire(value38);
      const get_default2 = imported3.default;
      const value39 = dependencies[20];
      const imported4 = metroRequire(value39);
      const value40 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[5] = value40;
      const value41 = dependencies[18];
      const imported5 = metroRequire(value41);
      const get_default3 = imported5.default;
      const value42 = dependencies[21];
      const imported6 = metroRequire(value42);
      const value43 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[6] = value43;
      const global_Object34 = H.globalValue("Object");
      const get_keys = global_Object34.keys;
      const value44 = dependencies[22];
      const imported7 = metroRequire(value44);
      const value45 = Reflect.apply(get_keys, global_Object34, [imported7]);
      const get_forEach = value45.forEach;
      const value46 = make11383(scope);
      Reflect.apply(get_forEach, value45, [value46]);
      const value47 = dependencies[23];
      const imported8 = metroRequire(value47);
      const get_initialize = imported8.initialize;
      get_initialize();
      return void 0;
    }, env);
  }

  // F11351 · get
  function make11351(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.Directions;
    }, env);
  }

  // F11352 · get
  function make11352(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.FlingGestureHandler;
    }, env);
  }

  // F11353 · get
  function make11353(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.ForceTouchGestureHandler;
    }, env);
  }

  // F11354 · get
  function make11354(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.GestureObjects;
    }, env);
  }

  // F11355 · get
  function make11355(env) {
    return H.capture(function get() {
      const value = env[4];
      return value.default;
    }, env);
  }

  // F11356 · get
  function make11356(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.HoverEffect;
    }, env);
  }

  // F11357 · get
  function make11357(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.LegacyBaseButton;
    }, env);
  }

  // F11358 · get
  function make11358(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.LegacyBorderlessButton;
    }, env);
  }

  // F11359 · get
  function make11359(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.LegacyDrawerLayoutAndroid;
    }, env);
  }

  // F11360 · get
  function make11360(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.LegacyFlatList;
    }, env);
  }

  // F11361 · get
  function make11361(env) {
    return H.capture(function get() {
      const value = env[5];
      return value.default;
    }, env);
  }

  // F11362 · get
  function make11362(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.LegacyRawButton;
    }, env);
  }

  // F11363 · get
  function make11363(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.LegacyRectButton;
    }, env);
  }

  // F11364 · get
  function make11364(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.LegacyRefreshControl;
    }, env);
  }

  // F11365 · get
  function make11365(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.LegacyScrollView;
    }, env);
  }

  // F11366 · get
  function make11366(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.LegacySwitch;
    }, env);
  }

  // F11367 · get
  function make11367(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.LegacyText;
    }, env);
  }

  // F11368 · get
  function make11368(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.LegacyTextInput;
    }, env);
  }

  // F11369 · get
  function make11369(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.LongPressGestureHandler;
    }, env);
  }

  // F11370 · get
  function make11370(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.MouseButton;
    }, env);
  }

  // F11371 · get
  function make11371(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.NativeViewGestureHandler;
    }, env);
  }

  // F11372 · get
  function make11372(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[11];
      const value4 = value(value3);
      return value4.PanGestureHandler;
    }, env);
  }

  // F11373 · get
  function make11373(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[12];
      const value4 = value(value3);
      return value4.PinchGestureHandler;
    }, env);
  }

  // F11374 · get
  function make11374(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[13];
      const value4 = value(value3);
      return value4.PointerType;
    }, env);
  }

  // F11375 · get
  function make11375(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[14];
      const value4 = value(value3);
      return value4.RotationGestureHandler;
    }, env);
  }

  // F11376 · get
  function make11376(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[15];
      const value4 = value(value3);
      return value4.State;
    }, env);
  }

  // F11377 · get
  function make11377(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[16];
      const value4 = value(value3);
      return value4.TapGestureHandler;
    }, env);
  }

  // F11378 · get
  function make11378(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[17];
      const value4 = value(value3);
      return value4.TouchableHighlight;
    }, env);
  }

  // F11379 · get
  function make11379(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[17];
      const value4 = value(value3);
      return value4.TouchableNativeFeedback;
    }, env);
  }

  // F11380 · get
  function make11380(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[17];
      const value4 = value(value3);
      return value4.TouchableOpacity;
    }, env);
  }

  // F11381 · get
  function make11381(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[17];
      const value4 = value(value3);
      return value4.TouchableWithoutFeedback;
    }, env);
  }

  // F11382 · get
  function make11382(env) {
    return H.capture(function get() {
      const value = env[6];
      return value.default;
    }, env);
  }

  // F11383
  function make11383(env) {
    return H.capture(function fn11383(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[22];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make23115(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F23115 · get
  function make23115(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[22];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  return make1562(void 0);
};
