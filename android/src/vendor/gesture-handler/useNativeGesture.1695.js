// Metro 1695 · useNativeGesture
module.exports = function(H) {
  // F1696
  function make1696(env) {
    return H.capture(function module1695(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useNativeGesture = make11761(scope);
      const value2 = {};
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F11761 · useNativeGesture
  function make11761(env) {
    return H.capture(function useNativeGesture() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arguments[0];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r1[2];
      }
      r4 = r1[0];
      r1 = r1[1];
      r2 = r1[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.useClonedAndRemappedConfig;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r1[1];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.useGesture;
      r1 = r1[2];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.SingleGestureName;
      r1 = r1.Native;
      r1 = Reflect.apply(r2, r0, [r1, r3]);
      return r1;
    }, env);
  }

  return make1696(void 0);
};
