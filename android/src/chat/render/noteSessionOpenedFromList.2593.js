// Metro 2593 · noteSessionOpenedFromList
module.exports = function(H) {
  // F2594
  function make2594(env) {
    return H.capture(function module2593(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.noteSessionOpenedFromList = make17567(scope);
      exports.takeSessionReadMarker = make17568(scope);
      scope[2] = 60000;
      scope[3] = null;
      return void 0;
    }, env);
  }

  // F17567 · noteSessionOpenedFromList
  function make17567(env) {
    return H.capture(function noteSessionOpenedFromList(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg2;
      r0 = void 0;
      if (!(r5)) {
        return r0;
      }
      r2 = env;
      r4 = arg1;
      r1 = {key: null, sessionId: null, readAt: null, at: null};
      r6 = r2[0];
      r3 = r2[1];
      r7 = r3[0];
      r7 = Reflect.apply(r6, r0, [r7]);
      r7 = r7.identitySegment;
      r7 = Reflect.apply(r7, r0, [r4]);
      r1.key = r7;
      r1.sessionId = r5;
      r3 = r3[1];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.sessionReadAt;
      r3 = Reflect.apply(r3, r0, [r4, r5]);
      r1.readAt = r3;
      r3 = globalThis;
      r4 = H.globalValue("Date");
      r3 = r4.now;
      r3 = Reflect.apply(r3, r4, []);
      r1.at = r3;
      r2[3] = r1;
      return r0;
    }, env);
  }

  // F17568 · takeSessionReadMarker
  function make17568(env) {
    return H.capture(function takeSessionReadMarker(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[3];
      if (!(r4)) {
        r1 = null;
        return r1;
      }
      r5 = arg2;
      if (r5) {
        r3 = globalThis;
        r6 = H.globalValue("Date");
        r3 = r6.now;
        r6 = Reflect.apply(r3, r6, []);
        r3 = r4.at;
        r3 = r6 - r3;
        r1 = r2[2];
        if (!(r3 > r1)) {
          r7 = arg1;
          r6 = r4.key;
          r8 = r2[0];
          r3 = r2[1];
          r3 = r3[0];
          r1 = void 0;
          r3 = Reflect.apply(r8, r1, [r3]);
          r3 = r3.identitySegment;
          r3 = Reflect.apply(r3, r1, [r7]);
          if (!(!(r6 === r3))) {
            r3 = r4.sessionId;
            if (!(!(r3 === r5))) {
              r3 = null;
              r2[3] = r3;
              r5 = r4.readAt;
              r0 = 0;
              r1 = r5 > r0;
              if (r1) {
                r3 = r4.readAt;
              }
              return r3;
            }
          }
          r1 = null;
          return r1;
        }
      }
      r1 = null;
      r2[3] = r1;
      return r1;
    }, env);
  }

  return make2594(void 0);
};
