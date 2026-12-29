// Metro 1685 · useFlingGesture
module.exports = function(H) {
  // F1686
  function make1686(env) {
    return H.capture(function module1685(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useFlingGesture = make11750(scope);
      const value2 = {};
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F11750 · useFlingGesture
  function make11750(env) {
    return H.capture(function useFlingGesture() {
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
      r1 = r1.Fling;
      r1 = Reflect.apply(r2, r0, [r1, r3]);
      return r1;
    }, env);
  }

  return make1686(void 0);
};
