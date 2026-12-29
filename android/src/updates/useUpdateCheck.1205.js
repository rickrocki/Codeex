// Metro 1205 · useUpdateCheck
module.exports = function(H) {
  // F1206
  function make1206(env) {
    return H.capture(function module1205(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useUpdateCheck = make9235(scope);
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

  // F9235 · useUpdateCheck
  function make9235(env) {
    return H.capture(function useUpdateCheck() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r11 = env;
      r5 = r11[3];
      r3 = r5.useState;
      r0 = null;
      r1 = void 0;
      r6 = Reflect.apply(r3, r1, [r0]);
      r3 = r6;
      r4 = H.begin(r3);
      r6 = r3;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r0 = r7 === r1;
      r10 = void 0;
      if (!(r0)) {
        r10 = r6;
      }
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r3 = step.value; } else { r4 = r3 = void 0; };
        r7 = r4;
        r2 = r7 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r3;
          r0 = r2;
        }
      }
      r3 = H.scope(env);
      r3[0] = r6;
      if (!(r0)) {
        H.close(r4, false);
      }
      r4 = r5.useState;
      r0 = false;
      r6 = Reflect.apply(r4, r1, [r0]);
      r7 = r6;
      r4 = H.begin(r7);
      r6 = r7;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r8 = r4;
      r0 = r8 === r1;
      r9 = void 0;
      if (!(r0)) {
        r9 = r6;
      }
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
        r8 = r4;
        r2 = r8 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r7;
          r0 = r2;
        }
      }
      r3[1] = r6;
      if (!(r0)) {
        H.close(r4, false);
      }
      r6 = r5.useState;
      r4 = "";
      r6 = Reflect.apply(r6, r1, [r4]);
      r7 = r6;
      r4 = H.begin(r7);
      r6 = r7;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r8 = r4;
      r0 = r8 === r1;
      r8 = void 0;
      if (!(r0)) {
        r8 = r6;
      }
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
        r12 = r4;
        r2 = r12 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r7;
          r0 = r2;
        }
      }
      r3[2] = r6;
      if (!(r0)) {
        H.close(r4, false);
      }
      r6 = r5.useState;
      r4 = "ok";
      r6 = Reflect.apply(r6, r1, [r4]);
      r12 = r6;
      r4 = H.begin(r12);
      r6 = r12;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r0 = r7 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r6;
      }
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
        r13 = r4;
        r2 = r13 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r12;
          r0 = r2;
        }
      }
      r3[3] = r6;
      if (!(r0)) {
        H.close(r4, false);
      }
      r12 = r5.useCallback;
      r6 = [];
      r4 = make21890(r3);
      r4 = Reflect.apply(r12, r1, [r4, r6]);
      r3[4] = r4;
      r12 = r5.useCallback;
      r6 = H.scope(r3);
      r6[0] = r1;
      r11 = r11[2];
      r13 = r11.default;
      r11 = make31359(r6);
      r11 = Reflect.apply(r13, r1, [r11]);
      r6[0] = r11;
      r11 = [];
      r11[0] = r4;
      r6 = make31358(r6);
      r6 = Reflect.apply(r12, r1, [r6, r11]);
      r11 = r5.useCallback;
      r5 = [];
      r3 = make21891(r3);
      r5 = Reflect.apply(r11, r1, [r3, r5]);
      r3 = {info: null, checking: null, msg: null, msgKind: null, check: null, clear: null, setMsg: null};
      r3.info = r10;
      r3.checking = r9;
      r3.msg = r8;
      r3.msgKind = r7;
      r3.check = r6;
      r3.clear = r5;
      r3.setMsg = r4;
      return r3;
    }, env);
  }

  // F21890 · applyMsg
  function make21890(env) {
    return H.capture(function applyMsg(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = "ok";
      }
      r1 = env;
      r4 = arg1;
      r3 = r1[2];
      r3 = Reflect.apply(r3, r0, [r4]);
      r1 = r1[3];
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F21891 · reset
  function make21891(env) {
    return H.capture(function reset() {
      const value = env[0];
      value(null);
      return void 0;
    }, env);
  }

  // F31358 · runCheck
  function make31358(env) {
    return H.capture(function runCheck(arg1, arg2) {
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

  // F31359
  function make31359(env) {
    return H.capture(function fn31359(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make36344(scope));
    }, env);
  }

  // F36344 · ?anon_0_
  function make36344(env) {
    return H.capture(function fn36344(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 959; continue; }
              r0 = arg2;
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = true;
              r16 = void 0;
              r15 = "";
              r14 = env.p;
              r13 = null;
              r12 = false;
              r11 = "update.checkFailedWith";
              r10 = "error";
              r9 = 4;
              r8 = "update.upToDate";
              if (r19 === r7) { block = 925; continue; }
            case 74:
              handler = 877;
              r2 = r4;
              r1[8] = r4;
              r19 = r1[7];
              if (r18 === r19) { block = 695; continue; }
              if (r5 === r19) { block = 665; continue; }
              if (r4 === r19) { block = 484; continue; }
              if (r7 === r19) { block = 173; continue; }
              if (r3 === r5) { block = 164; continue; }
              if (r3 === r4) { block = 124; continue; }
              r1[2] = r0;
              block = 198; continue;
            case 124:
              handler = 877;
              r1[6] = r18;
              r19 = r1[4];
              r19 = r19.p;
              r19 = r19[1];
              r19 = Reflect.apply(r19, r16, [r12]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 164:
              handler = 877;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 173:
              handler = 877;
              if (r3 === r5) { block = 475; continue; }
              if (r3 === r4) { block = 435; continue; }
              r1[2] = r0;
              if (r0 == r13) { block = 373; continue; }
            case 198:
              handler = 877;
              r19 = r1[3];
              r20 = r1[2];
              r19[1] = r20;
              r20 = r19[1];
              if (r20) { block = 312; continue; }
              r20 = r19[0];
              if (r20) { block = 272; continue; }
              r20 = r1[4];
              r21 = r20.p;
              r21 = r21[4];
              r20 = r20.p.p;
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[5];
              r20 = Reflect.apply(r22, r16, [r20]);
              r20 = r20.t;
              r20 = Reflect.apply(r20, r16, [r8]);
              r20 = Reflect.apply(r21, r16, [r20]);
            case 272:
              handler = 877;
              r1[6] = r18;
              r20 = r1[4];
              r20 = r20.p;
              r20 = r20[1];
              r20 = Reflect.apply(r20, r16, [r12]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: "current", done: true};
              return r20;
            case 312:
              handler = 877;
              r20 = r1[4];
              r20 = r20.p;
              r20 = r20[0];
              r19 = r19[1];
              r19 = Reflect.apply(r20, r16, [r19]);
              r1[6] = r18;
              r19 = r1[4];
              r19 = r19.p;
              r19 = r19[1];
              r19 = Reflect.apply(r19, r16, [r12]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: "update", done: true};
              return r19;
            case 373:
              handler = 877;
              r19 = r1[4];
              r19 = r19.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.stagedUpdateInfo;
              r20 = Reflect.apply(r19, r16, []);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 435:
              handler = 877;
              r1[6] = r18;
              r19 = r1[4];
              r19 = r19.p;
              r19 = r19[1];
              r19 = Reflect.apply(r19, r16, [r12]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 475:
              handler = 877;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 484:
              handler = 877;
              r23 = r1[3];
              r19 = r1[5];
              r6 = r19;
              r1[6] = r5;
              r23[2] = r19;
              r19 = r23[0];
              if (r19) { block = 625; continue; }
              r19 = r1[4];
              r20 = r19.p;
              r20 = r20[4];
              r22 = r19.p.p;
              r21 = r22[0];
              r19 = r22[1];
              r19 = r19[5];
              r19 = Reflect.apply(r21, r16, [r19]);
              r21 = r19.t;
              r19 = {error: null};
              r25 = r22[0];
              r24 = r22[1];
              r24 = r24[6];
              r24 = Reflect.apply(r25, r16, [r24]);
              r24 = r24.errMsg;
              r23 = r23[2];
              r25 = r22[0];
              r22 = r22[1];
              r22 = r22[5];
              r22 = Reflect.apply(r25, r16, [r22]);
              r22 = r22.t;
              r22 = Reflect.apply(r24, r16, [r23, r22]);
              r19.error = r22;
              r19 = Reflect.apply(r21, r16, [r11, r19]);
              r19 = Reflect.apply(r20, r16, [r19, r10]);
            case 625:
              handler = 877;
              r1[6] = r18;
              r19 = r1[4];
              r19 = r19.p;
              r19 = r19[1];
              r19 = Reflect.apply(r19, r16, [r12]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: "error", done: true};
              return r19;
            case 665:
              handler = 877;
              r20 = r1[4];
              r19 = r1[5];
              r6 = r19;
              r1[6] = r18;
              r20 = r20.p;
              r20 = r20[1];
              r20 = Reflect.apply(r20, r16, [r12]);
              throw r19;
            case 695:
              handler = 877;
              if (r3 === r5) { block = 868; continue; }
              if (r3 === r4) { block = 849; continue; }
              r1[4] = r14;
              r21 = H.scope(null);
              r1[3] = r21;
              r20 = r1[0];
              r22 = r1[1];
              r21[0] = r16;
              r21[1] = r16;
              r23 = r22 == r13;
              r19 = void 0;
              if (r23) { block = 754; continue; }
              r19 = r22.silent;
            case 754:
              handler = 877;
              r19 = !r19;
              r19 = !r19;
              r21[0] = r19;
              r19 = r14.p;
              r21 = r19[1];
              r21 = Reflect.apply(r21, r16, [r17]);
              r19 = r19[4];
              r19 = Reflect.apply(r19, r16, [r15]);
              r1[6] = r4;
              r19 = r14.p.p;
              r21 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r21, r16, [r19]);
              r19 = r19.checkForUpdates;
              r20 = Reflect.apply(r19, r16, [r20]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 849:
              handler = 877;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 868:
              handler = 877;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 877:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[5] = r19;
              r19 = r1[6];
              if (r18 === r19) { block = 916; continue; }
              if (r5 === r19) { block = 907; continue; }
              r1[7] = r4;
              block = 74; continue;
            case 907:
              handler = -1;
              r1[7] = r5;
              block = 74; continue;
            case 916:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 925:
              handler = -1;
              if (r3 === r5) { block = 957; continue; }
              if (r3 === r4) { block = 945; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 945:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 957:
              handler = -1;
              throw r0;
            case 959:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1206(void 0);
};
