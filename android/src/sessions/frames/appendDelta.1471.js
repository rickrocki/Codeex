// Metro 1471 · appendDelta
module.exports = function(H) {
  // F1472
  function make1472(env) {
    return H.capture(function module1471(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.appendDelta = make10505(void 0);
      exports.appendReasoningDelta = make10507(void 0);
      exports.draftsToText = make10506(void 0);
      exports.markToolBlockFinished = make10509(void 0);
      exports.toolCallFromDelta = make10508(void 0);
      return void 0;
    }, env);
  }

  // F10505 · appendDelta
  function make10505(env) {
    return H.capture(function appendDelta(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg2;
      r0 = globalThis;
      r2 = H.globalValue("Map");
      r1 = void 0;
      r6 = arg1;
      r7 = r1;
      r0 = Reflect.construct(r2, [r6]);
      r0 = H.isObject(r0) ? r0 : r1;
      r2 = r0.set;
      r1 = r0.get;
      r4 = Reflect.apply(r1, r0, [r3]);
      if (!(r4)) {
        r4 = "";
      }
      r1 = arg3;
      r1 = r4 + r1;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F10506 · draftsToText
  function make10506(env) {
    return H.capture(function draftsToText(arg1) {
      const get_entries = arg1.entries;
      const value = Reflect.apply(get_entries, arg1, []);
      const value2 = [];
      H.append(value2, value, 0);
      const get_sort = value2.sort;
      const value3 = make22664(void 0);
      const value4 = Reflect.apply(get_sort, value2, [value3]);
      const get_map = value4.map;
      const value5 = make22665(void 0);
      const value6 = Reflect.apply(get_map, value4, [value5]);
      const get_join = value6.join;
      return Reflect.apply(get_join, value6, [""]);
    }, env);
  }

  // F10507 · appendReasoningDelta
  function make10507(env) {
    return H.capture(function appendReasoningDelta(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg2;
      r0 = globalThis;
      r2 = H.globalValue("Map");
      r1 = void 0;
      r6 = arg1;
      r7 = r1;
      r0 = Reflect.construct(r2, [r6]);
      r0 = H.isObject(r0) ? r0 : r1;
      r2 = r0.set;
      r1 = r0.get;
      r4 = Reflect.apply(r1, r0, [r3]);
      if (!(r4)) {
        r4 = "";
      }
      r1 = arg3;
      r1 = r4 + r1;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F10508 · toolCallFromDelta
  function make10508(env) {
    return H.capture(function toolCallFromDelta(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arg2;
      r3 = arg3;
      r6 = globalThis;
      r7 = H.globalValue("Map");
      r4 = void 0;
      r13 = arg1;
      r14 = r4;
      r2 = Reflect.construct(r7, [r13]);
      r2 = H.isObject(r2) ? r2 : r4;
      r4 = r2.get;
      r7 = Reflect.apply(r4, r2, [r5]);
      if (!(r7)) {
        r8 = r2.set;
        r4 = {index: null, callId: null, name: null, argsRaw: null};
        r4.index = r5;
        r9 = r3.id;
        r0 = null;
        r1 = r9 != r0;
        r0 = void 0;
        r9 = void 0;
        if (r1) {
          r11 = H.globalValue("String");
          r10 = r3.id;
          r9 = Reflect.apply(r11, r0, [r10]);
        }
        r4.callId = r9;
        r10 = r3.name;
        r9 = void 0;
        if (!(!(typeof r10 === "string"))) {
          r9 = r3.name;
        }
        r4.name = r9;
        r10 = r3.argumentsDelta;
        r9 = void 0;
        if (!(!(typeof r10 === "string"))) {
          r9 = r3.argumentsDelta;
        }
        r4.argsRaw = r9;
        r4 = Reflect.apply(r8, r2, [r5, r4]);
      } else {
        r4 = {};
        r13 = r4;
        r12 = r7;
        r7 = H.spread(r13, r12);
        r7 = r3.name;
        if (!(!(typeof r7 === "string"))) {
          r7 = r3.name;
          r4.name = r7;
        }
        r7 = r3.id;
        r0 = null;
        if (!(r7 == r0)) {
          r7 = r4.callId;
          r0 = void 0;
          if (!(!(r7 === r0))) {
            r7 = H.globalValue("String");
            r6 = r3.id;
            r6 = Reflect.apply(r7, r0, [r6]);
            r4.callId = r6;
          }
        }
        r6 = r3.argumentsDelta;
        if (!(!(typeof r6 === "string"))) {
          r6 = r4.argsRaw;
          if (!(r6)) {
            r6 = "";
          }
          r3 = r3.argumentsDelta;
          r3 = r6 + r3;
          r4.argsRaw = r3;
        }
        r3 = r2.set;
        r3 = Reflect.apply(r3, r2, [r5, r4]);
      }
      return r2;
    }, env);
  }

  // F10509 · markToolBlockFinished
  function make10509(env) {
    return H.capture(function markToolBlockFinished(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r5 = arg2;
      r2 = r1.get;
      r6 = Reflect.apply(r2, r1, [r5]);
      if (r6) {
        r2 = r6.finished;
        if (!(r2)) {
          r2 = globalThis;
          r2 = H.globalValue("Map");
          r3 = void 0;
          r9 = r3;
          r8 = r1;
          r2 = Reflect.construct(r2, [r8]);
          r2 = H.isObject(r2) ? r2 : r3;
          r4 = r2.set;
          r3 = {};
          r8 = r3;
          r7 = r6;
          r6 = H.spread(r8, r7);
          r0 = true;
          H.own(r3, "finished", r0);
          r3 = Reflect.apply(r4, r2, [r5, r3]);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F22664
  function make22664(env) {
    return H.capture(function fn22664(arg1, arg2) {
      const value = arg1[0];
      const value2 = arg2[0];
      return value - value2;
    }, env);
  }

  // F22665
  function make22665(env) {
    return H.capture(function fn22665(arg1) {
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r2 = r0 === r5;
      r0 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r0 = void 0;
        r2 = r3;
        if (!(r3)) {
          r0 = r4;
          r2 = r3;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  return make1472(void 0);
};
