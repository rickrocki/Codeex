// Metro 2919 · useChatTakeover
module.exports = function(H) {
  // F2920
  function make2920(env) {
    return H.capture(function module2919(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatTakeover = make18770(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F18770 · useChatTakeover
  function make18770(env) {
    return H.capture(function useChatTakeover(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r5 = env;
      r4 = H.scope(env);
      r6 = arg1;
      r3 = r6.pendingApproval;
      r11 = r6.pendingQuestion;
      r4[0] = r11;
      r13 = r6.answerApproval;
      r4[1] = r13;
      r9 = r6.answerQuestion;
      r4[2] = r9;
      r12 = r6.readonlyNotice;
      r0 = void 0;
      r4[3] = r0;
      r4[4] = r0;
      r4[5] = r0;
      r10 = r5[3];
      r8 = r10.useCallback;
      r6 = H.scope(r4);
      r6[0] = r0;
      r5 = r5[2];
      r14 = r5.default;
      r7 = make35430(r6);
      r7 = Reflect.apply(r14, r0, [r7]);
      r6[0] = r7;
      r7 = [];
      r7[0] = r9;
      r6 = make35431(r6);
      r9 = Reflect.apply(r8, r0, [r6, r7]);
      r4[3] = r9;
      r8 = r10.useCallback;
      r6 = H.scope(r4);
      r6[0] = r0;
      r14 = r5.default;
      r7 = make35432(r6);
      r7 = Reflect.apply(r14, r0, [r7]);
      r6[0] = r7;
      r7 = [];
      r7[0] = r13;
      r6 = make35433(r6);
      r8 = Reflect.apply(r8, r0, [r6, r7]);
      r13 = r10.useMemo;
      r7 = [];
      r7[0] = r11;
      r6 = make29660(r4);
      r7 = Reflect.apply(r13, r0, [r6, r7]);
      r4[4] = r7;
      r6 = r10.useState;
      r1 = false;
      r6 = Reflect.apply(r6, r0, [r1]);
      r15 = r6;
      r13 = H.begin(r15);
      r6 = r15;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r6 = r13;
      r1 = r6 === r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r14;
      }
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r16 = r13;
        r2 = r16 === r0;
        r14 = void 0;
        r1 = r2;
        if (!(r2)) {
          r14 = r15;
          r1 = r2;
        }
      }
      r4[5] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r10 = r10.useCallback;
      r4 = H.scope(r4);
      r4[0] = r0;
      r13 = r5.default;
      r5 = make35436(r4);
      r5 = Reflect.apply(r13, r0, [r5]);
      r4[0] = r5;
      r5 = [];
      r5[0] = r7;
      r5[1] = r9;
      r4 = make35437(r4);
      r5 = Reflect.apply(r10, r0, [r4, r5]);
      r4 = "approval";
      if (!(r3)) {
        r3 = "plan-review";
        if (!(r7)) {
          r10 = "question";
          if (!(r11)) {
            r11 = null;
            if (r12) {
              r11 = "readonly";
            }
            r10 = r11;
          }
          r3 = r10;
        }
        r4 = r3;
      }
      r3 = {submitQuestion: null, submitApproval: null, pendingPlanReview: null, planReviewBusy: null, answerPlanReview: null, takeoverKind: null};
      r3.submitQuestion = r9;
      r3.submitApproval = r8;
      r3.pendingPlanReview = r7;
      r3.planReviewBusy = r6;
      r3.answerPlanReview = r5;
      r3.takeoverKind = r4;
      return r3;
    }, env);
  }

  // F29660
  function make29660(env) {
    return H.capture(function fn29660() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r5 = r4[0];
      r2 = null;
      r3 = r5 == r2;
      r1 = void 0;
      r4 = void 0;
      if (!(r3)) {
        r4 = r5.questions;
      }
      if (!(!(r4 == r2))) {
        r4 = [];
      }
      r5 = r4.length;
      r0 = 1;
      if (!(!(r5 === r0))) {
        r6 = r4[0];
        r4 = r6.intent;
        r3 = r4 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r4.kind;
        }
        r4 = "plan-review";
        if (!(!(r5 === r4))) {
          r4 = r6.detail;
          if (!(r4 === r1)) {
            r4 = H.scope(null);
            r5 = r6.intent;
            r5 = r5.approve;
            r4[0] = r5;
            if (!(r5 === r1)) {
              r9 = r6.options;
              if (!(!(r9 == r2))) {
                r9 = [];
              }
              r8 = r9.map;
              r7 = make35434(r1);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = r8.find;
              r4 = make35435(r4);
              r7 = Reflect.apply(r7, r8, [r4]);
              r4 = {id: null, markdown: null};
              r8 = r6.id;
              r4.id = r8;
              r6 = r6.detail;
              r4.markdown = r6;
              if (!(r7 === r1)) {
                r6 = {keepLabel: null};
                r6.keepLabel = r7;
              } else {
                r6 = {};
              }
              r11 = r4;
              r10 = r6;
              r6 = H.spread(r11, r10);
              H.own(r4, "approveLabel", r5);
              return r4;
            }
            return r2;
          }
        }
        return r2;
      }
      return r2;
    }, env);
  }

  // F35430
  function make35430(env) {
    return H.capture(function fn35430(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make37931(scope));
    }, env);
  }

  // F35431
  function make35431(env) {
    return H.capture(function fn35431(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F35432
  function make35432(env) {
    return H.capture(function fn35432(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make37932(scope));
    }, env);
  }

  // F35433
  function make35433(env) {
    return H.capture(function fn35433(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F35434
  function make35434(env) {
    return H.capture(function fn35434(arg1) {
      return arg1.label;
    }, env);
  }

  // F35435
  function make35435(env) {
    return H.capture(function fn35435(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F35436
  function make35436(env) {
    return H.capture(function fn35436(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make37933(scope));
    }, env);
  }

  // F35437
  function make35437(env) {
    return H.capture(function fn35437(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F37931 · ?anon_0_
  function make37931(env) {
    return H.capture(function fn37931(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 250; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 213; continue; }
              handler = 202;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 202;
              r5 = 1;
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 174; continue; }
              r9 = r1[0];
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[2];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 174:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 193:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 202:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 213:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 236; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 236:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 248:
              handler = -1;
              throw r0;
            case 250:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37932 · ?anon_0_
  function make37932(env) {
    return H.capture(function fn37932(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 255; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 218; continue; }
              handler = 207;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 207;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 207;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 207;
              r5 = 1;
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 179; continue; }
              r10 = r1[0];
              r9 = r1[1];
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[1];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r10, r9]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 179:
              handler = 207;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 198:
              handler = 207;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 207:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 218:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 241; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 241:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 253:
              handler = -1;
              throw r0;
            case 255:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37933 · ?anon_0_
  function make37933(env) {
    return H.capture(function fn37933(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 507; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = "chat.planReview.noRevise";
              r11 = true;
              r10 = env.p;
              r9 = r10.p;
              r8 = false;
              if (r15 === r7) { block = 473; continue; }
            case 61:
              handler = 438;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[2];
              if (r14 === r15) { block = 210; continue; }
              if (r5 === r15) { block = 180; continue; }
              if (r3 === r5) { block = 171; continue; }
              if (r3 === r4) { block = 131; continue; }
              r1[4] = r14;
              r15 = r1[1];
              r15 = r15.p;
              r15 = r15[5];
              r15 = Reflect.apply(r15, r13, [r8]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 131:
              handler = 438;
              r1[4] = r14;
              r15 = r1[1];
              r15 = r15.p;
              r15 = r15[5];
              r15 = Reflect.apply(r15, r13, [r8]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 171:
              handler = 438;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 180:
              handler = 438;
              r16 = r1[1];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r14;
              r16 = r16.p;
              r16 = r16[5];
              r16 = Reflect.apply(r16, r13, [r8]);
              throw r15;
            case 210:
              handler = 438;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 410; continue; }
              r1[1] = r10;
              r16 = r1[0];
              r15 = r9[4];
              if (r15) { block = 258; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 258:
              handler = 438;
              if (r16) { block = 269; continue; }
              r18 = r15.keepLabel;
              block = 275; continue;
            case 269:
              handler = 438;
              r18 = r15.approveLabel;
            case 275:
              handler = 438;
              if (r18 === r13) { block = 363; continue; }
              r16 = r9[5];
              r16 = Reflect.apply(r16, r13, [r11]);
              r1[4] = r5;
              r16 = r9[3];
              r17 = {id: null, selected: null};
              r15 = r15.id;
              r17.id = r15;
              r15 = [];
              r15[0] = r18;
              r17.selected = r15;
              r15 = [];
              r15[0] = r17;
              r16 = Reflect.apply(r16, r13, [r15]);
              r1[2] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 363:
              handler = 438;
              r15 = r10.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r13, [r15]);
              r15 = r15.LocalizedError;
              r16 = void 0;
              r20 = r16;
              r19 = r12;
              r15 = Reflect.construct(r15, [r19]);
              r15 = H.isObject(r15) ? r15 : r16;
              throw r15;
            case 410:
              handler = 438;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 429:
              handler = 438;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 438:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[3] = r15;
              r15 = r1[4];
              if (r14 === r15) { block = 464; continue; }
              r1[2] = r5;
              block = 61; continue;
            case 464:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 473:
              handler = -1;
              if (r3 === r5) { block = 505; continue; }
              if (r3 === r4) { block = 493; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 493:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 505:
              handler = -1;
              throw r0;
            case 507:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2920(void 0);
};
