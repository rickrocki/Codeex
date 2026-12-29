// Metro 1741 · listReadController
module.exports = function(H) {
  // F1742
  function make1742(env) {
    return H.capture(function module1741(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.listReadController = make11995(void 0);
      exports.throwIfAborted = make11996(void 0);
      return void 0;
    }, env);
  }

  // F11995 · listReadController
  function make11995(env) {
    return H.capture(function listReadController(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = H.scope(env);
            r8 = arg1;
            r3[0] = r8;
            r2 = globalThis;
            r2 = H.globalValue("AbortController");
            r4 = void 0;
            r12 = r4;
            r2 = Reflect.construct(r2, []);
            r4 = H.isObject(r2) ? r2 : r4;
            r3[1] = r4;
            r7 = make23501(r3);
            r3[2] = r7;
            r0 = null;
            r1 = r8 == r0;
            r2 = void 0;
            if (r1) { block = 63; continue; }
            r2 = r8.aborted;
          case 63:
            if (r2) { block = 99; continue; }
            if (r8 == r0) { block = 109; continue; }
            r6 = r8.addEventListener;
            r5 = "abort";
            r2 = {once: true};
            r2 = Reflect.apply(r6, r8, [r5, r7, r2]);
            block = 109; continue;
          case 99:
            r2 = r4.abort;
            r2 = Reflect.apply(r2, r4, []);
          case 109:
            r2 = {controller: null, detach: null};
            r2.controller = r4;
            r3 = make23502(r3);
            r2.detach = r3;
            return r2;
        }
      }
    }, env);
  }

  // F11996 · throwIfAborted
  function make11996(env) {
    return H.capture(function throwIfAborted(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.aborted;
      }
      if (!(r2)) {
        return r0;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r5 = "Request aborted";
      r6 = r3;
      r2 = Reflect.construct(r4, [r5]);
      r2 = H.isObject(r2) ? r2 : r3;
      r3 = "AbortError";
      r2.name = r3;
      throw r2;
    }, env);
  }

  // F23501 · abort
  function make23501(env) {
    return H.capture(function abort() {
      const value = env[1];
      const get_abort = value.abort;
      return Reflect.apply(get_abort, value, []);
    }, env);
  }

  // F23502 · detach
  function make23502(env) {
    return H.capture(function detach() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[0];
      r0 = null;
      r0 = r5 == r0;
      r1 = void 0;
      if (!(r0)) {
        r4 = r5.removeEventListener;
        r3 = r2[2];
        r2 = "abort";
        r1 = Reflect.apply(r4, r5, [r2, r3]);
      }
      return r1;
    }, env);
  }

  return make1742(void 0);
};
