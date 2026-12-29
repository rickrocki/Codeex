// Metro 1194 · holdStreamPermit
module.exports = function(H) {
  // F1195
  function make1195(env) {
    return H.capture(function module1194(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make9080(scope);
      scope[4] = make9081(scope);
      scope[5] = make9082(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.holdStreamPermit = make9084(scope);
      exports.withTransferPermit = make9083(scope);
      scope[2] = 0;
      return void 0;
    }, env);
  }

  // F9080 · nextPermitId
  function make9080(env) {
    return H.capture(function nextPermitId() {
      const value = env[2];
      const value2 = value + 1;
      env[2] = value2;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value3 = Reflect.apply(get_now, global_Date, []);
      const get_toString = value3.toString;
      const value4 = Reflect.apply(get_toString, value3, [36]);
      const value5 = env[2];
      const get_toString2 = value5.toString;
      const value6 = Reflect.apply(get_toString2, value5, [36]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "permit-", [value4, "-", value6]);
    }, env);
  }

  // F9081 · acquireForWork
  function make9081(env) {
    return H.capture(function acquireForWork(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = H.scope(env);
      r5 = arg1;
      r2[0] = r5;
      r1 = arg4;
      r2[1] = r1;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.acquireNativePermit;
      r3 = {id: null, priority: null, kind: "transfer", host: null};
      r3.id = r5;
      r5 = arg2;
      r3.priority = r5;
      r5 = arg3;
      r3.host = r5;
      r4 = Reflect.apply(r4, r0, [r3]);
      r2[2] = r4;
      if (!(r1)) {
        return r4;
      }
      r3 = r1.aborted;
      r1 = globalThis;
      if (!(r3)) {
        r6 = H.globalValue("Promise");
        r5 = void 0;
        r7 = make21767(r2);
        r8 = r5;
        r3 = Reflect.construct(r6, [r7]);
        r3 = H.isObject(r3) ? r3 : r5;
        return r3;
      }
      r3 = r4.then;
      r2 = make21766(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = H.globalValue("Error");
      r4 = void 0;
      r7 = "aborted";
      r8 = r4;
      r1 = Reflect.construct(r5, [r7]);
      r1 = H.isObject(r1) ? r1 : r4;
      r4 = "AbortError";
      r1.name = r4;
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F9082 · runAndRelease
  function make9082(env) {
    return H.capture(function runAndRelease(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r3 = arg1;
              r0[0] = r3;
              r1 = void 0;
              r2 = void 0;
              handler = 65;
              r4 = arg2;
              r5 = globalThis;
              r6 = H.globalValue("Promise");
              r5 = r6.resolve;
              r4 = Reflect.apply(r4, r1, []);
              r2 = Reflect.apply(r5, r6, [r4]);
              handler = -1;
              r5 = r2;
              r4 = r5.then;
              r2 = make21769(r0);
              r0 = make21768(r0);
              r0 = Reflect.apply(r4, r5, [r0, r2]);
              return r0;
            case 65:
              handler = -1;
              r2 = caught;
              r0 = env;
              r4 = r0[0];
              r0 = r0[1];
              r0 = r0[0];
              r0 = Reflect.apply(r4, r1, [r0]);
              r0 = r0.releaseNativePermit;
              r0 = Reflect.apply(r0, r1, [r3]);
              r0 = globalThis;
              r1 = H.globalValue("Promise");
              r0 = r1.reject;
              r0 = Reflect.apply(r0, r1, [r2]);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9083 · withTransferPermit
  function make9083(env) {
    return H.capture(function withTransferPermit(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = H.scope(env);
              r2 = arg3;
              r0[0] = r2;
              r4 = r1[0];
              r3 = r1[1];
              r3 = r3[0];
              r6 = void 0;
              r3 = Reflect.apply(r4, r6, [r3]);
              r3 = r3.canNativeNet;
              r3 = Reflect.apply(r3, r6, []);
              if (r3) { block = 74; continue; }
              handler = 51;
              r2 = Reflect.apply(r2, r6, []);
              handler = -1;
              return r2;
            case 51:
              handler = -1;
              r4 = caught;
              r2 = globalThis;
              r3 = H.globalValue("Promise");
              r2 = r3.reject;
              r2 = Reflect.apply(r2, r3, [r4]);
              return r2;
            case 74:
              handler = -1;
              r9 = arg1;
              r8 = arg2;
              r7 = arg4;
              r2 = r1[3];
              r2 = Reflect.apply(r2, r6, []);
              r0[1] = r2;
              r1 = r1[4];
              r11 = void 0;
              r10 = r2;
              r2 = Reflect.apply(r1, r11, [r10, r9, r8, r7]);
              r1 = r2.then;
              r0 = make21770(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9084 · holdStreamPermit
  function make9084(env) {
    return H.capture(function holdStreamPermit(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = env;
      r5 = r9[0];
      r4 = r9[1];
      r3 = r4[0];
      r2 = void 0;
      r3 = Reflect.apply(r5, r2, [r3]);
      r3 = r3.canNativeNet;
      r3 = Reflect.apply(r3, r2, []);
      if (!(r3)) {
        r3 = make21771(r2);
        return r3;
      }
      r3 = H.scope(env);
      r7 = arg1;
      r6 = arg2;
      r1 = r9[2];
      r0 = 1;
      r0 = r1 + r0;
      r9[2] = r0;
      r8 = globalThis;
      r11 = H.globalValue("Date");
      r10 = r11.now;
      r11 = Reflect.apply(r10, r11, []);
      r10 = r11.toString;
      r0 = 36;
      r12 = Reflect.apply(r10, r11, [r0]);
      r1 = r9[2];
      r9 = r1.toString;
      r11 = Reflect.apply(r9, r1, [r0]);
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r9 = "-";
      r8 = "permit-";
      r8 = Reflect.apply(r10, r8, [r12, r9, r11]);
      r3[0] = r8;
      r1 = false;
      r3[1] = r1;
      r4 = r4[0];
      r4 = Reflect.apply(r5, r2, [r4]);
      r5 = r4.acquireNativePermit;
      r4 = {id: null, priority: null, kind: "stream", host: null};
      r4.id = r8;
      r4.priority = r7;
      r4.host = r6;
      r6 = Reflect.apply(r5, r2, [r4]);
      r5 = r6.then;
      r4 = make21772(r3);
      r4 = Reflect.apply(r5, r6, [r4]);
      r3 = make21773(r3);
      return r3;
    }, env);
  }

  // F21766
  function make21766(env) {
    return H.capture(function fn21766(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.releaseNativePermit;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21767
  function make21767(env) {
    return H.capture(function fn21767(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = false;
      const fn_onAbort = make31307(scope);
      scope[3] = fn_onAbort;
      const value = env[1];
      const get_addEventListener = value.addEventListener;
      const value2 = {once: true};
      Reflect.apply(get_addEventListener, value, ["abort", fn_onAbort, value2]);
      const value3 = env[2];
      const get_then = value3.then;
      const value4 = make31309(scope);
      const value5 = make31308(scope);
      Reflect.apply(get_then, value3, [value5, value4]);
      return void 0;
    }, env);
  }

  // F21768
  function make21768(env) {
    return H.capture(function fn21768(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_releaseNativePermit = value4.releaseNativePermit;
      const value5 = env[0];
      get_releaseNativePermit(value5);
      return arg1;
    }, env);
  }

  // F21769
  function make21769(env) {
    return H.capture(function fn21769(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_releaseNativePermit = value4.releaseNativePermit;
      const value5 = env[0];
      get_releaseNativePermit(value5);
      throw arg1;
    }, env);
  }

  // F21770
  function make21770(env) {
    return H.capture(function fn21770(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      if (!(r2)) {
        r2 = r1[0];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        return r2;
      }
      r2 = env.p;
      r3 = r2[5];
      r2 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F21771
  function make21771(env) {
    return H.capture(function fn21771() {
      return void 0;
    }, env);
  }

  // F21772
  function make21772(env) {
    return H.capture(function fn21772(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r0 = r1[1];
        if (r0) {
          r2 = env.p;
          r3 = r2[0];
          r2 = r2[1];
          r2 = r2[0];
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          r2 = r2.releaseNativePermit;
          r1 = r1[0];
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21773
  function make21773(env) {
    return H.capture(function fn21773() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[1];
      if (!(r0)) {
        r0 = true;
        r1[1] = r0;
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.releaseNativePermit;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31307 · onAbort
  function make31307(env) {
    return H.capture(function onAbort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[2];
      if (!(r0)) {
        r0 = true;
        r1[2] = r0;
        r2 = env.p;
        r6 = r2[1];
        r5 = r6.removeEventListener;
        r4 = r1[3];
        r3 = "abort";
        r3 = Reflect.apply(r5, r6, [r3, r4]);
        r4 = r2[2];
        r3 = r4.then;
        r2 = make36335(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        r2 = r1[1];
        r1 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r8 = "aborted";
        r9 = r3;
        r1 = Reflect.construct(r4, [r8]);
        r1 = H.isObject(r1) ? r1 : r3;
        r3 = "AbortError";
        r1.name = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31308
  function make31308(env) {
    return H.capture(function fn31308(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = arg1;
      r0 = r2[2];
      if (!(r0)) {
        r0 = true;
        r2[2] = r0;
        r3 = env.p;
        r6 = r3[1];
        r5 = r6.removeEventListener;
        r4 = r2[3];
        r3 = "abort";
        r3 = Reflect.apply(r5, r6, [r3, r4]);
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      if (r1) {
        r1 = env.p.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.releaseNativePermit;
        r1 = env.p;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31309
  function make31309(env) {
    return H.capture(function fn31309(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[2];
      if (!(r0)) {
        r2 = arg1;
        r0 = true;
        r1[2] = r0;
        r3 = env.p;
        r6 = r3[1];
        r5 = r6.removeEventListener;
        r4 = r1[3];
        r3 = "abort";
        r3 = Reflect.apply(r5, r6, [r3, r4]);
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36335
  function make36335(env) {
    return H.capture(function fn36335(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (r1) {
        r1 = env;
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.releaseNativePermit;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1195(void 0);
};
