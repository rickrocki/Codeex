// Metro 481 · useAnimatedValueXY
module.exports = function(H) {
  // F482
  function make482(env) {
    return H.capture(function module481(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5559(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      return void 0;
    }, env);
  }

  // F5559 · useAnimatedValueXY
  function make5559(env) {
    return H.capture(function useAnimatedValueXY(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[1];
      r2 = r2.useRef;
      r1 = null;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r4 = r2.current;
      if (!(!(r4 == r1))) {
        r8 = arg1;
        r7 = arg2;
        r3 = r3[0];
        r3 = r3.default;
        r3 = r3.ValueXY;
        r4 = void 0;
        r9 = r4;
        r3 = Reflect.construct(r3, [r8, r7]);
        r3 = H.isObject(r3) ? r3 : r4;
        r2.current = r3;
      }
      r2 = r2.current;
      return r2;
    }, env);
  }

  return make482(void 0);
};
