// Metro 2547 · createSendContentWatch
module.exports = function(H) {
  // F2548
  function make2548(env) {
    return H.capture(function module2547(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SEND_CONTENT_RESYNC_MS = void 0;
      exports.createSendContentWatch = make17376(scope);
      exports.isAiContentFrame = make17375(scope);
      exports.SEND_CONTENT_RESYNC_MS = 10000;
      scope[0] = 10000;
      const global_Set = H.globalValue("Set");
      const value2 = ["turn/start", "turn/end", "step/start", "step/end", "assistant/chunk", "assistant/message", "tool/call", "tool/result", "block/start", "block/end", "compaction/start", "compaction/end"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      return void 0;
    }, env);
  }

  // F17375 · isAiContentFrame
  function make17375(env) {
    return H.capture(function isAiContentFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r1[1];
        r1 = r2.has;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F17376 · createSendContentWatch
  function make17376(env) {
    return H.capture(function createSendContentWatch(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = null;
      scope[2] = false;
      const value = {arm: null, noteFrame: null, cancel: null};
      value.arm = make27824(scope);
      value.noteFrame = make27825(scope);
      value.cancel = make27823(scope);
      return value;
    }, env);
  }

  // F27823 · cancel
  function make27823(env) {
    return H.capture(function cancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[1];
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2[1];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2[1] = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27824 · arm
  function make27824(env) {
    return H.capture(function arm() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[1];
      r1 = null;
      if (!(r2 === r1)) {
        r2 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r2 = r3[1];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
      }
      r3[1] = r1;
      r0 = false;
      r3[2] = r0;
      r2 = globalThis;
      r5 = H.globalValue("setTimeout");
      r2 = r3[0];
      r4 = r2.ms;
      if (!(!(r4 == r1))) {
        r2 = env.p;
        r4 = r2[0];
      }
      r2 = make34475(r3);
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r2, r4]);
      r3[1] = r2;
      return r1;
    }, env);
  }

  // F27825 · noteFrame
  function make27825(env) {
    return H.capture(function noteFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[1];
      r1 = null;
      if (!(r3 === r1)) {
        r0 = r2[2];
        if (!(r0)) {
          r6 = arg1;
          r3 = typeof r6 === "string";
          if (!(!(typeof r6 === "string"))) {
            r4 = env.p;
            r5 = r4[1];
            r4 = r5.has;
            r3 = Reflect.apply(r4, r5, [r6]);
          }
          if (r3) {
            r0 = true;
            r2[2] = r0;
            r3 = r2[1];
            if (!(r3 === r1)) {
              r3 = globalThis;
              r4 = H.globalValue("clearTimeout");
              r3 = r2[1];
              r0 = void 0;
              r3 = Reflect.apply(r4, r0, [r3]);
            }
            r2[1] = r1;
            r1 = void 0;
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34475
  function make34475(env) {
    return H.capture(function fn34475() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r1 = void 0;
              r3 = null;
              r2[1] = r3;
              r3 = r2[2];
              if (r3) { block = 86; continue; }
              r3 = true;
              r2[2] = r3;
              handler = 82;
              r3 = r2[0];
              r2 = r3.pull;
              r2 = Reflect.apply(r2, r3, []);
              r1 = r2;
              if (!r2) { block = 80; continue; }
              r2 = r1;
              r2 = r2.catch;
              if (!(typeof r2 === "function")) { block = 80; continue; }
              r3 = r1;
              r2 = r3.catch;
              r1 = make37616(r0);
              r1 = Reflect.apply(r2, r3, [r1]);
            case 80:
              handler = 82;
              block = 84; continue;
            case 82:
              handler = -1;
              r1 = caught;
            case 84:
              handler = -1;
              return r0;
            case 86:
              handler = -1;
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

  // F37616
  function make37616(env) {
    return H.capture(function fn37616() {
      return void 0;
    }, env);
  }

  return make2548(void 0);
};
