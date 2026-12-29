// Metro 1651 · GestureDetector
module.exports = function(H) {
  // F1652
  function make1652(env) {
    return H.capture(function module1651(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GestureDetector = make11674(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F11674 · GestureDetector
  function make11674(env) {
    return H.capture(function GestureDetector(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r5 = arg1;
      r3 = r4[0];
      r2 = r4[1];
      r6 = r2[1];
      r0 = void 0;
      r6 = Reflect.apply(r3, r0, [r6]);
      r6 = r6.useEnsureGestureHandlerRootView;
      r6 = Reflect.apply(r6, r0, []);
      r7 = r5.gesture;
      r6 = r2[2];
      r6 = Reflect.apply(r3, r0, [r6]);
      r6 = r6.ComposedGesture;
      r1 = r7 instanceof r6;
      if (!(r1)) {
        r7 = r5.gesture;
        r6 = r2[3];
        r6 = Reflect.apply(r3, r0, [r6]);
        r6 = r6.BaseGesture;
        r1 = r7 instanceof r6;
        if (!(r1)) {
          r6 = r4[2];
          r8 = r6.jsx;
          r6 = r2[5];
          r6 = Reflect.apply(r3, r0, [r6]);
          r7 = r6.NativeDetector;
          r6 = {};
          r11 = r6;
          r10 = r5;
          r9 = H.spread(r11, r10);
          r6 = Reflect.apply(r8, r0, [r7, r6]);
          return r6;
        }
      }
      r4 = r4[2];
      r4 = r4.jsx;
      r2 = r2[4];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.GestureDetector;
      r2 = {};
      r11 = r2;
      r10 = r5;
      r5 = H.spread(r11, r10);
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  return make1652(void 0);
};
