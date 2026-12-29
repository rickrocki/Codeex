// Metro 2365 · sessionStallKind
module.exports = function(H) {
  // F2366
  function make2366(env) {
    return H.capture(function module2365(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LIST_FRESH_MS = void 0;
      exports.SESSION_STALL_MS = void 0;
      exports.sessionStallKind = make16407(scope);
      exports.SESSION_STALL_MS = 300000;
      scope[0] = 300000;
      exports.LIST_FRESH_MS = 300000;
      scope[1] = 300000;
      return void 0;
    }, env);
  }

  // F16407 · sessionStallKind
  function make16407(env) {
    return H.capture(function sessionStallKind(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r8 = r3.running;
            r7 = r3.deviceOnline;
            r4 = r3.listStale;
            r5 = r3.lastActivityAt;
            r6 = r3.lastSyncedAt;
            r3 = r3.now;
            r1 = true;
            if (!(r8 === r1)) { block = 153; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r5]);
            if (!r8) { block = 70; continue; }
            r0 = 0;
            if (r5 > r0) { block = 76; continue; }
          case 70:
            r8 = "none";
            return r8;
          case 76:
            r2 = false;
            if (r7 === r2) { block = 145; continue; }
            if (r4 === r1) { block = 145; continue; }
            if (!(typeof r6 === "number")) { block = 139; continue; }
            if (!(r6 > r0)) { block = 139; continue; }
            r4 = env;
            r6 = r3 - r6;
            r1 = r4[1];
            if (r6 > r1) { block = 139; continue; }
            r3 = r3 - r5;
            r1 = r4[0];
            if (r3 >= r1) { block = 131; continue; }
            r3 = "none";
            return r3;
          case 131:
            r3 = "quiet";
            return r3;
          case 139:
            r3 = "none";
            return r3;
          case 145:
            r3 = "unreachable";
            return r3;
          case 153:
            r3 = "none";
            return r3;
        }
      }
    }, env);
  }

  return make2366(void 0);
};
