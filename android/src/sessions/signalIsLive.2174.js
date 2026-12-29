// Metro 2174 · signalIsLive
module.exports = function(H) {
  // F2175
  function make2175(env) {
    return H.capture(function module2174(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SIGNAL_HEARTBEAT_MS = void 0;
      exports.SIGNAL_STALE_MS = void 0;
      exports.signalIsLive = make15316(scope);
      exports.SIGNAL_HEARTBEAT_MS = 15000;
      exports.SIGNAL_STALE_MS = 45000;
      scope[0] = 45000;
      return void 0;
    }, env);
  }

  // F15316 · signalIsLive
  function make15316(env) {
    return H.capture(function signalIsLive(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arguments[3];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r2 = env;
        r3 = r2[0];
      }
      r2 = arg1;
      if (!(r2)) {
        r1 = false;
        return r1;
      }
      r4 = arg2;
      r2 = globalThis;
      r5 = H.globalValue("Number");
      r2 = r5.isFinite;
      r2 = Reflect.apply(r2, r5, [r4]);
      if (r2) {
        r0 = 0;
        if (!(r4 <= r0)) {
          r2 = arg3;
          r2 = r2 - r4;
          r1 = r2 <= r3;
          return r1;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  return make2175(void 0);
};
