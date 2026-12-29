// Metro 399 · isBoldTextEnabled
module.exports = function(H) {
  // F400
  function make400(env) {
    return H.capture(function module399(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[3] = value9;
      const value10 = dependencies[0];
      const imported7 = metroRequire(value10);
      const get_default4 = imported7.default;
      const value11 = dependencies[4];
      const imported8 = metroRequire(value11);
      const value12 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[4] = value12;
      const value13 = dependencies[0];
      const imported9 = metroRequire(value13);
      const get_default5 = imported9.default;
      const value14 = dependencies[5];
      const imported10 = metroRequire(value14);
      Reflect.apply(get_default5, imported9, [imported10]);
      const global_Map = H.globalValue("Map");
      const value15 = [];
      const value16 = ["change", "touchExplorationDidChange"];
      value15[0] = value16;
      const value17 = ["reduceMotionChanged", "reduceMotionDidChange"];
      value15[1] = value17;
      const value18 = ["highTextContrastChanged", "highTextContrastDidChange"];
      value15[2] = value18;
      const value19 = ["screenReaderChanged", "touchExplorationDidChange"];
      value15[3] = value19;
      const value20 = ["accessibilityServiceChanged", "accessibilityServiceDidChange"];
      value15[4] = value20;
      const value21 = ["invertColorsChanged", "invertColorDidChange"];
      value15[5] = value21;
      const value22 = ["grayscaleChanged", "grayscaleModeDidChange"];
      value15[6] = value22;
      const value23 = Reflect.construct(global_Map, [value15]);
      const value24 = H.isObject(value23) ? value23 : void 0;
      scope[5] = value24;
      const value25 = {isBoldTextEnabled: null, isGrayscaleEnabled: null, isInvertColorsEnabled: null, isReduceMotionEnabled: null, isHighTextContrastEnabled: null, isDarkerSystemColorsEnabled: null, prefersCrossFadeTransitions: null, isShowBordersEnabled: null, isReduceTransparencyEnabled: null, isScreenReaderEnabled: null, isAccessibilityServiceEnabled: null, addEventListener: null, setAccessibilityFocus: null, sendAccessibilityEvent: null, announceForAccessibility: null, announceForAccessibilityWithOptions: null, getRecommendedTimeoutMillis: null};
      value25.isBoldTextEnabled = make5376(void 0);
      value25.isGrayscaleEnabled = make5377(scope);
      value25.isInvertColorsEnabled = make5378(scope);
      value25.isReduceMotionEnabled = make5379(scope);
      value25.isHighTextContrastEnabled = make5380(scope);
      value25.isDarkerSystemColorsEnabled = make5381(void 0);
      value25.prefersCrossFadeTransitions = make5382(void 0);
      value25.isShowBordersEnabled = make5383(void 0);
      value25.isReduceTransparencyEnabled = make5384(void 0);
      value25.isScreenReaderEnabled = make5385(scope);
      value25.isAccessibilityServiceEnabled = make5386(scope);
      value25.addEventListener = make5387(scope);
      value25.setAccessibilityFocus = make5388(scope);
      value25.sendAccessibilityEvent = make5389(scope);
      value25.announceForAccessibility = make5390(scope);
      value25.announceForAccessibilityWithOptions = make5391(scope);
      value25.getRecommendedTimeoutMillis = make5392(scope);
      exports.default = value25;
      return void 0;
    }, env);
  }

  // F5376 · isBoldTextEnabled
  function make5376(env) {
    return H.capture(function isBoldTextEnabled() {
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      return Reflect.apply(get_resolve, global_Promise, [false]);
    }, env);
  }

  // F5377 · isGrayscaleEnabled
  function make5377(env) {
    return H.capture(function isGrayscaleEnabled() {
      const global_Promise = H.globalValue("Promise");
      const value = make19859(env);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F5378 · isInvertColorsEnabled
  function make5378(env) {
    return H.capture(function isInvertColorsEnabled() {
      const global_Promise = H.globalValue("Promise");
      const value = make19860(env);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F5379 · isReduceMotionEnabled
  function make5379(env) {
    return H.capture(function isReduceMotionEnabled() {
      const global_Promise = H.globalValue("Promise");
      const value = make19861(env);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F5380 · isHighTextContrastEnabled
  function make5380(env) {
    return H.capture(function isHighTextContrastEnabled() {
      const global_Promise = H.globalValue("Promise");
      const value = make19862(env);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F5381 · isDarkerSystemColorsEnabled
  function make5381(env) {
    return H.capture(function isDarkerSystemColorsEnabled() {
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      return Reflect.apply(get_resolve, global_Promise, [false]);
    }, env);
  }

  // F5382 · prefersCrossFadeTransitions
  function make5382(env) {
    return H.capture(function prefersCrossFadeTransitions() {
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      return Reflect.apply(get_resolve, global_Promise, [false]);
    }, env);
  }

  // F5383 · isShowBordersEnabled
  function make5383(env) {
    return H.capture(function isShowBordersEnabled() {
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      return Reflect.apply(get_resolve, global_Promise, [false]);
    }, env);
  }

  // F5384 · isReduceTransparencyEnabled
  function make5384(env) {
    return H.capture(function isReduceTransparencyEnabled() {
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      return Reflect.apply(get_resolve, global_Promise, [false]);
    }, env);
  }

  // F5385 · isScreenReaderEnabled
  function make5385(env) {
    return H.capture(function isScreenReaderEnabled() {
      const global_Promise = H.globalValue("Promise");
      const value = make19863(env);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F5386 · isAccessibilityServiceEnabled
  function make5386(env) {
    return H.capture(function isAccessibilityServiceEnabled() {
      const global_Promise = H.globalValue("Promise");
      const value = make19864(env);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F5387 · addEventListener
  function make5387(env) {
    return H.capture(function addEventListener(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[5];
      r3 = r4.get;
      r2 = arg1;
      r4 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      if (!(r4 == r0)) {
        r3 = arg2;
        r1 = r1[2];
        r2 = r1.default;
        r1 = r2.addListener;
        r1 = Reflect.apply(r1, r2, [r4, r3]);
      } else {
        r2 = {remove: null};
        r0 = void 0;
        r3 = make19865(r0);
        r2.remove = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F5388 · setAccessibilityFocus
  function make5388(env) {
    return H.capture(function setAccessibilityFocus(arg1) {
      const value = env[3];
      const get_default = value.default;
      get_default(arg1, "focus");
      return void 0;
    }, env);
  }

  // F5389 · sendAccessibilityEvent
  function make5389(env) {
    return H.capture(function sendAccessibilityEvent(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_sendAccessibilityEvent = value4.sendAccessibilityEvent;
      get_sendAccessibilityEvent(arg1, arg2);
      return void 0;
    }, env);
  }

  // F5390 · announceForAccessibility
  function make5390(env) {
    return H.capture(function announceForAccessibility(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[4];
      r3 = r1.default;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r1 = r3.announceForAccessibility;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5391 · announceForAccessibilityWithOptions
  function make5391(env) {
    return H.capture(function announceForAccessibilityWithOptions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[4];
      r3 = r1.default;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r1 = r3.announceForAccessibility;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5392 · getRecommendedTimeoutMillis
  function make5392(env) {
    return H.capture(function getRecommendedTimeoutMillis(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Promise = H.globalValue("Promise");
      const value = make19866(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F19859
  function make19859(env) {
    return H.capture(function fn19859(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r3 = r3[4];
      r5 = r3.default;
      r1 = null;
      r2 = r5 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5.isGrayscaleEnabled;
      }
      if (!(!(r4 == r1))) {
        r5 = arg2;
        r4 = globalThis;
        r7 = H.globalValue("Error");
        r6 = void 0;
        r8 = "NativeAccessibilityInfoAndroid.isGrayscaleEnabled is not available";
        r9 = r6;
        r4 = Reflect.construct(r7, [r8]);
        r4 = H.isObject(r4) ? r4 : r6;
        r4 = Reflect.apply(r5, r0, [r4]);
      } else {
        r5 = arg1;
        r4 = r3.default;
        r3 = r4.isGrayscaleEnabled;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      return r0;
    }, env);
  }

  // F19860
  function make19860(env) {
    return H.capture(function fn19860(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r3 = r3[4];
      r5 = r3.default;
      r1 = null;
      r2 = r5 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5.isInvertColorsEnabled;
      }
      if (!(!(r4 == r1))) {
        r5 = arg2;
        r4 = globalThis;
        r7 = H.globalValue("Error");
        r6 = void 0;
        r8 = "NativeAccessibilityInfoAndroid.isInvertColorsEnabled is not available";
        r9 = r6;
        r4 = Reflect.construct(r7, [r8]);
        r4 = H.isObject(r4) ? r4 : r6;
        r4 = Reflect.apply(r5, r0, [r4]);
      } else {
        r5 = arg1;
        r4 = r3.default;
        r3 = r4.isInvertColorsEnabled;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      return r0;
    }, env);
  }

  // F19861
  function make19861(env) {
    return H.capture(function fn19861(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r1 = r1[4];
      r2 = r1.default;
      r0 = null;
      if (!(!(r2 == r0))) {
        r3 = arg2;
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r6 = "NativeAccessibilityInfoAndroid is not available";
        r7 = r4;
        r2 = Reflect.construct(r5, [r6]);
        r0 = void 0;
        r2 = H.isObject(r2) ? r2 : r4;
        r2 = Reflect.apply(r3, r0, [r2]);
      } else {
        r3 = arg1;
        r2 = r1.default;
        r1 = r2.isReduceMotionEnabled;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19862
  function make19862(env) {
    return H.capture(function fn19862(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r3 = r3[4];
      r5 = r3.default;
      r1 = null;
      r2 = r5 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5.isHighTextContrastEnabled;
      }
      if (!(!(r4 == r1))) {
        r5 = arg2;
        r4 = globalThis;
        r7 = H.globalValue("Error");
        r6 = void 0;
        r8 = "NativeAccessibilityInfoAndroid.isHighTextContrastEnabled is not available";
        r9 = r6;
        r4 = Reflect.construct(r7, [r8]);
        r4 = H.isObject(r4) ? r4 : r6;
        r4 = Reflect.apply(r5, r0, [r4]);
      } else {
        r5 = arg1;
        r4 = r3.default;
        r3 = r4.isHighTextContrastEnabled;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      return r0;
    }, env);
  }

  // F19863
  function make19863(env) {
    return H.capture(function fn19863(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r1 = r1[4];
      r2 = r1.default;
      r0 = null;
      if (!(!(r2 == r0))) {
        r3 = arg2;
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r6 = "NativeAccessibilityInfoAndroid is not available";
        r7 = r4;
        r2 = Reflect.construct(r5, [r6]);
        r0 = void 0;
        r2 = H.isObject(r2) ? r2 : r4;
        r2 = Reflect.apply(r3, r0, [r2]);
      } else {
        r3 = arg1;
        r2 = r1.default;
        r1 = r2.isTouchExplorationEnabled;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19864
  function make19864(env) {
    return H.capture(function fn19864(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r1 = r1[4];
            r2 = r1.default;
            r0 = null;
            if (r2 == r0) { block = 33; continue; }
            r2 = r1.default;
            r2 = r2.isAccessibilityServiceEnabled;
            if (!(r2 == r0)) { block = 74; continue; }
          case 33:
            r3 = arg2;
            r2 = globalThis;
            r5 = H.globalValue("Error");
            r4 = void 0;
            r6 = "NativeAccessibilityInfoAndroid.isAccessibilityServiceEnabled is not available";
            r7 = r4;
            r2 = Reflect.construct(r5, [r6]);
            r0 = void 0;
            r2 = H.isObject(r2) ? r2 : r4;
            r2 = Reflect.apply(r3, r0, [r2]);
            block = 93; continue;
          case 74:
            r3 = arg1;
            r2 = r1.default;
            r1 = r2.isAccessibilityServiceEnabled;
            r1 = Reflect.apply(r1, r2, [r3]);
          case 93:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F19865 · remove
  function make19865(env) {
    return H.capture(function remove() {
      return void 0;
    }, env);
  }

  // F19866
  function make19866(env) {
    return H.capture(function fn19866(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env.p;
      r4 = r3[4];
      r3 = r4.default;
      r1 = null;
      r2 = r3 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r3.getRecommendedTimeoutMillis;
      }
      r3 = env;
      r6 = arg1;
      if (!(!(r5 == r1))) {
        r5 = r3[0];
        r5 = Reflect.apply(r6, r0, [r5]);
      } else {
        r5 = r4.default;
        r4 = r5.getRecommendedTimeoutMillis;
        r3 = r3[0];
        r3 = Reflect.apply(r4, r5, [r3, r6]);
      }
      return r0;
    }, env);
  }

  return make400(void 0);
};
