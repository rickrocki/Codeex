// Metro 2426 · shouldPatrol
module.exports = function(H) {
  // F2427
  function make2427(env) {
    return H.capture(function module2426(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HEALTH_PATROL_INTERVAL_MS = void 0;
      exports.shouldPatrol = make16759(scope);
      exports.HEALTH_PATROL_INTERVAL_MS = 600000;
      scope[0] = 600000;
      return void 0;
    }, env);
  }

  // F16759 · shouldPatrol
  function make16759(env) {
    return H.capture(function shouldPatrol(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arguments[2];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r2 = env;
        r3 = r2[0];
      }
      r4 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Number");
      r2 = r5.isFinite;
      r2 = Reflect.apply(r2, r5, [r4]);
      if (r2) {
        r0 = 0;
        if (!(r4 <= r0)) {
          r2 = arg2;
          r2 = r2 - r4;
          if (!(r2 < r0)) {
            r1 = r2 >= r3;
            return r1;
          }
          r1 = true;
          return r1;
        }
      }
      r1 = true;
      return r1;
    }, env);
  }

  return make2427(void 0);
};
