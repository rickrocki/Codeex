// Metro 1336 · useMemoizedSize
module.exports = function(H) {
  // F1337
  function make1337(env) {
    return H.capture(function module1336(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useMemoizedSize = make9992(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F9992 · useMemoizedSize
  function make9992(env) {
    return H.capture(function useMemoizedSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r0 = null;
      r2 = r4 == r0;
      r1 = void 0;
      r7 = void 0;
      if (!(r2)) {
        r7 = r4.width;
      }
      r3 = H.scope(null);
      r3[0] = r7;
      r0 = r4 == r0;
      r6 = void 0;
      if (!(r0)) {
        r6 = r4.height;
      }
      r4 = env;
      r3[1] = r6;
      r4 = r4[0];
      r5 = r4.useMemo;
      r4 = [];
      r4[0] = r7;
      r4[1] = r6;
      r3 = make22437(r3);
      r3 = Reflect.apply(r5, r1, [r3, r4]);
      return r3;
    }, env);
  }

  // F22437
  function make22437(env) {
    return H.capture(function fn22437() {
      var r0, r1, r2, r3;
      r1 = env;
      r3 = r1[0];
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r1[1];
        if (!(r2 == r0)) {
          r1 = {width: null, height: null};
          r1.width = r3;
          r1.height = r2;
          return r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1337(void 0);
};
