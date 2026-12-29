// Metro 2168 · isHostBackedSession
module.exports = function(H) {
  // F2169
  function make2169(env) {
    return H.capture(function module2168(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOCAL_SESSION_PREFIX = void 0;
      exports.isHostBackedSession = make15285(scope);
      exports.isLocalPendingSessionId = make15284(scope);
      exports.LOCAL_SESSION_PREFIX = "pending-";
      scope[0] = "pending-";
      return void 0;
    }, env);
  }

  // F15284 · isLocalPendingSessionId
  function make15284(env) {
    return H.capture(function isLocalPendingSessionId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = !r3;
      if (r3) {
        r1 = env;
        r2 = r3.startsWith;
        r1 = r1[0];
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F15285 · isHostBackedSession
  function make15285(env) {
    return H.capture(function isHostBackedSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r6 = r2.sessionId;
      r3 = !r6;
      if (r6) {
        r4 = env;
        r5 = r6.startsWith;
        r4 = r4[0];
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      r0 = false;
      if (!(r3)) {
        r2 = r2.hostBacked;
        r1 = r2 !== r0;
        return r1;
      }
      return r0;
    }, env);
  }

  return make2169(void 0);
};
