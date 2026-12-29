// Metro 2661 · stepPageIdentity
module.exports = function(H) {
  // F2662
  function make2662(env) {
    return H.capture(function module2661(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_stepPageIdentity = make17846(void 0);
      scope[2] = fn_stepPageIdentity;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.STEP_PAGE_MAX = void 0;
      exports.STEP_PAGE_MIN = void 0;
      exports.initialStepPageState = make17850(void 0);
      exports.measureStepBytes = make17849(void 0);
      exports.mergeStepPages = make17848(scope);
      exports.nextStepPageLimit = make17847(scope);
      exports.stepCursorOf = make17845(void 0);
      exports.stepPageIdentity = fn_stepPageIdentity;
      exports.STEP_PAGE_MIN = 8;
      scope[0] = 8;
      exports.STEP_PAGE_MAX = 120;
      scope[1] = 120;
      return void 0;
    }, env);
  }

  // F17845 · stepCursorOf
  function make17845(env) {
    return H.capture(function stepCursorOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r5 = r4.kind;
      r1 = [];
      r1[0] = r5;
      r5 = r4.callId;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r1[1] = r5;
      r5 = r4.seq;
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r1[2] = r5;
      r4 = r4.index;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r1[3] = r4;
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F17846 · stepPageIdentity
  function make17846(env) {
    return H.capture(function stepPageIdentity(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r5 = r4.kind;
      r1 = [];
      r1[0] = r5;
      r5 = r4.callId;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r1[1] = r5;
      r5 = r4.seq;
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r1[2] = r5;
      r4 = r4.index;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r1[3] = r4;
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F17847 · nextStepPageLimit
  function make17847(env) {
    return H.capture(function nextStepPageLimit(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r10 = arg1;
      r4 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r10]);
      if (r5) {
        r8 = arg2;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r8]);
        if (r5) {
          r0 = 0;
          if (!(r10 < r0)) {
            if (!(r8 < r0)) {
              r7 = H.globalValue("Math");
              r6 = r7.floor;
              r9 = H.globalValue("Math");
              r5 = r9.max;
              r0 = 48;
              r5 = Reflect.apply(r5, r9, [r10, r0]);
              r5 = r8 / r5;
              r8 = Reflect.apply(r6, r7, [r5]);
              r6 = H.globalValue("Math");
              r5 = r6.max;
              r1 = r3[0];
              r7 = H.globalValue("Math");
              r4 = r7.min;
              r2 = r3[1];
              r4 = Reflect.apply(r4, r7, [r2, r8]);
              r4 = Reflect.apply(r5, r6, [r1, r4]);
              return r4;
            }
          }
        }
      }
      r1 = r3[0];
      return r1;
    }, env);
  }

  // F17848 · mergeStepPages
  function make17848(env) {
    return H.capture(function mergeStepPages(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r4 = void 0;
              r9 = void 0;
              r8 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r13 = r1;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r1 = arg2;
              r2 = H.begin(r1);
            case 46:
              handler = -1;
              r10 = r1;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r4) { block = 125; continue; }
              handler = 118;
              r9 = r11;
              r10 = r7[2];
              r11 = Reflect.apply(r10, r4, [r11]);
              r8 = r11;
              r10 = r3.has;
              r10 = Reflect.apply(r10, r3, [r11]);
              if (r10) { block = 116; continue; }
              r11 = r3.add;
              r10 = r8;
              r10 = Reflect.apply(r11, r3, [r10]);
              r11 = r0.push;
              r10 = r9;
              r10 = Reflect.apply(r11, r0, [r10]);
              block = 46; continue;
            case 116:
              handler = 118;
              block = 46; continue;
            case 118:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 125:
              handler = -1;
              r8 = arg1;
              r1 = r8;
              r2 = H.begin(r1);
            case 134:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 213; continue; }
              handler = 206;
              r6 = r9;
              r8 = r7[2];
              r9 = Reflect.apply(r8, r4, [r9]);
              r5 = r9;
              r8 = r3.has;
              r8 = Reflect.apply(r8, r3, [r9]);
              if (r8) { block = 204; continue; }
              r9 = r3.add;
              r8 = r5;
              r8 = Reflect.apply(r9, r3, [r8]);
              r9 = r0.push;
              r8 = r6;
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 134; continue;
            case 204:
              handler = 206;
              block = 134; continue;
            case 206:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 213:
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

  // F17849 · measureStepBytes
  function make17849(env) {
    return H.capture(function measureStepBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = r3.length;
      r0 = 0;
      if (!(r1 === r0)) {
        r1 = globalThis;
        r2 = H.globalValue("JSON");
        r1 = r2.stringify;
        r1 = Reflect.apply(r1, r2, [r3]);
        r1 = r1.length;
        return r1;
      }
      return r0;
    }, env);
  }

  // F17850 · initialStepPageState
  function make17850(env) {
    return H.capture(function initialStepPageState(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arg1;
      r5 = globalThis;
      r6 = H.globalValue("Array");
      r3 = r6.isArray;
      r3 = Reflect.apply(r3, r6, [r4]);
      r7 = r4;
      if (!(r3)) {
        r7 = [];
      }
      r3 = arg2;
      r1 = true;
      r1 = r3 === r1;
      if (r1) {
        r3 = r7.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      r3 = {steps: null, cursor: null, hasMore: null, count: null, bytes: null};
      r3.steps = r7;
      r4 = void 0;
      if (r1) {
        r10 = r7[0];
        r9 = H.globalValue("JSON");
        r8 = r9.stringify;
        r11 = r10.kind;
        r6 = [];
        r6[0] = r11;
        r11 = r10.callId;
        r2 = null;
        if (!(!(r11 == r2))) {
          r11 = "";
        }
        r6[1] = r11;
        r11 = r10.seq;
        if (!(!(r11 == r2))) {
          r11 = "";
        }
        r6[2] = r11;
        r10 = r10.index;
        if (!(!(r10 == r2))) {
          r10 = "";
        }
        r6[3] = r10;
        r4 = Reflect.apply(r8, r9, [r6]);
      }
      r8 = arg3;
      r3.cursor = r4;
      r3.hasMore = r1;
      r6 = 0;
      if (!(!(typeof r8 === "number"))) {
        r10 = H.globalValue("Number");
        r9 = r10.isFinite;
        r9 = Reflect.apply(r9, r10, [r8]);
        r6 = 0;
        if (r9) {
          r6 = r8;
        }
      }
      r3.count = r6;
      r6 = r7.length;
      r4 = 0;
      if (!(r6 === r4)) {
        r6 = H.globalValue("JSON");
        r5 = r6.stringify;
        r5 = Reflect.apply(r5, r6, [r7]);
        r4 = r5.length;
      }
      r3.bytes = r4;
      return r3;
    }, env);
  }

  return make2662(void 0);
};
