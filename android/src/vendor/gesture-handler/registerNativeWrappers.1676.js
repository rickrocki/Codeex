// Metro 1676 · registerNativeWrappers
module.exports = function(H) {
  // F1677
  function make1677(env) {
    return H.capture(function module1676(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make11732(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.registerNativeWrappers = make11731(void 0);
      exports.warnIfNativeGestureWrapsNativeWrapper = make11733(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const global_Map = H.globalValue("Map");
      Reflect.construct(global_Map, []);
      const global_Set = H.globalValue("Set");
      Reflect.construct(global_Set, []);
      return void 0;
    }, env);
  }

  // F11731 · registerNativeWrappers
  function make11731(env) {
    return H.capture(function registerNativeWrappers(arg1) {
      return void 0;
    }, env);
  }

  // F11732 · containsNativeGesture
  function make11732(env) {
    return H.capture(function containsNativeGesture(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r5 = r2[0];
      r1 = r2[1];
      r4 = r1[2];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.isComposedGesture;
      r4 = Reflect.apply(r4, r0, [r3]);
      if (!(r4)) {
        r4 = r3.type;
        r1 = r1[3];
        r1 = Reflect.apply(r5, r0, [r1]);
        r1 = r1.SingleGestureName;
        r1 = r1.Native;
        r1 = r4 === r1;
      } else {
        r4 = r3.gestures;
        r3 = r4.some;
        r2 = r2[2];
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F11733 · warnIfNativeGestureWrapsNativeWrapper
  function make11733(env) {
    return H.capture(function warnIfNativeGestureWrapsNativeWrapper(arg1, arg2) {
      return void 0;
    }, env);
  }

  return make1677(void 0);
};
