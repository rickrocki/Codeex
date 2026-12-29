// Metro 2529 · useComposerDraft
module.exports = function(H) {
  // F2530
  function make2530(env) {
    return H.capture(function module2529(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposerDraft = make17273(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17273 · useComposerDraft
  function make17273(env) {
    return H.capture(function useComposerDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = H.scope(env);
            r7 = arg1;
            r14 = r4[0];
            r12 = r4[1];
            r6 = r12[1];
            r1 = void 0;
            r6 = Reflect.apply(r14, r1, [r6]);
            r6 = r6.c;
            r0 = 19;
            r6 = Reflect.apply(r6, r1, [r0]);
            r9 = r7.sessionId;
            r10 = r7.instanceId;
            r11 = r7.initialDraft;
            r5[0] = r11;
            r13 = r7.onDraftChange;
            r5[1] = r13;
            r8 = r6[0];
            r2 = null;
            r3 = r11 == r2;
            r7 = void 0;
            if (r3) { block = 91; continue; }
            r7 = r11.text;
          case 91:
            if (!(r8 === r7)) { block = 121; continue; }
            r7 = r6[1];
            if (!(r7 === r10)) { block = 121; continue; }
            r7 = r6[2];
            if (!(r7 === r9)) { block = 121; continue; }
            r8 = r6[3];
            r5[2] = r8;
            block = 233; continue;
          case 121:
            r7 = r12[2];
            r7 = Reflect.apply(r14, r1, [r7]);
            r7 = r7.draftKeyOf;
            r7 = Reflect.apply(r7, r1, [r10, r9]);
            r5[2] = r7;
            r12 = r12[2];
            r12 = Reflect.apply(r14, r1, [r12]);
            r14 = r12.initializeDraft;
            r3 = r11 == r2;
            r12 = void 0;
            if (r3) { block = 175; continue; }
            r12 = r11.text;
          case 175:
            if (!(r12 == r2)) { block = 183; continue; }
            r12 = "";
          case 183:
            r12 = Reflect.apply(r14, r1, [r7, r12]);
            r3 = r11 == r2;
            r12 = void 0;
            if (r3) { block = 203; continue; }
            r12 = r11.text;
          case 203:
            r0 = 0;
            r6[r0] = r12;
            r0 = 1;
            r6[r0] = r10;
            r0 = 2;
            r6[r0] = r9;
            r0 = 3;
            r6[r0] = r7;
            r8 = r7;
          case 233:
            r7 = r6[4];
            if (!(r7 === r8)) { block = 259; continue; }
            r7 = r6[5];
            if (!(r7 === r13)) { block = 259; continue; }
            r10 = r6[6];
            r9 = r6[7];
            block = 310; continue;
          case 259:
            r7 = make27734(r5);
            r12 = [];
            r12[0] = r8;
            r12[1] = r13;
            r0 = 4;
            r6[r0] = r8;
            r0 = 5;
            r6[r0] = r13;
            r0 = 6;
            r6[r0] = r7;
            r0 = 7;
            r6[r0] = r12;
            r9 = r12;
            r10 = r7;
          case 310:
            r4 = r4[2];
            r7 = r4.useEffect;
            r7 = Reflect.apply(r7, r1, [r10, r9]);
            r7 = r6[8];
            if (!(r7 === r8)) { block = 339; continue; }
            r7 = r6[9];
            block = 361; continue;
          case 339:
            r9 = make27735(r5);
            r0 = 8;
            r6[r0] = r8;
            r0 = 9;
            r6[r0] = r9;
            r7 = r9;
          case 361:
            r9 = r6[10];
            if (!(r9 === r8)) { block = 397; continue; }
            r10 = r6[11];
            r3 = r11 == r2;
            r9 = void 0;
            if (r3) { block = 387; continue; }
            r9 = r11.text;
          case 387:
            if (!(r10 === r9)) { block = 397; continue; }
            r9 = r6[12];
            block = 440; continue;
          case 397:
            r0 = 10;
            r6[r0] = r8;
            r2 = r11 == r2;
            r10 = void 0;
            if (r2) { block = 418; continue; }
            r10 = r11.text;
          case 418:
            r5 = make27736(r5);
            r0 = 11;
            r6[r0] = r10;
            r0 = 12;
            r6[r0] = r5;
            r9 = r5;
          case 440:
            r5 = r6[13];
            if (!(r5 === r8)) { block = 462; continue; }
            r5 = r6[14];
            if (!(r5 === r11)) { block = 462; continue; }
            r5 = r6[15];
            block = 498; continue;
          case 462:
            r10 = [];
            r10[0] = r8;
            r10[1] = r11;
            r0 = 13;
            r6[r0] = r8;
            r0 = 14;
            r6[r0] = r11;
            r0 = 15;
            r6[r0] = r10;
            r5 = r10;
          case 498:
            r4 = r4.useEffect;
            r4 = Reflect.apply(r4, r1, [r9, r5]);
            r4 = r6[16];
            if (!(r4 === r8)) { block = 531; continue; }
            r4 = r6[17];
            if (!(r4 === r7)) { block = 531; continue; }
            r4 = r6[18];
            block = 569; continue;
          case 531:
            r5 = {draftKey: null, setInput: null};
            r5.draftKey = r8;
            r5.setInput = r7;
            r0 = 16;
            r6[r0] = r8;
            r0 = 17;
            r6[r0] = r7;
            r0 = 18;
            r6[r0] = r5;
            r4 = r5;
          case 569:
            return r4;
        }
      }
    }, env);
  }

  // F27734 · t1
  function make27734(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[1];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {text: null, attachments: null};
        r4 = env.p;
        r6 = r4[0];
        r5 = r4[1];
        r5 = r5[2];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.draftTextOf;
        r5 = r3[2];
        r6 = Reflect.apply(r6, r0, [r5]);
        r1.text = r6;
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[3];
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.attachmentsOf;
        r4 = Reflect.apply(r4, r0, [r5]);
        r1.attachments = r4;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r1 = H.scope(env);
      r4 = make34453(r3);
      r2 = env.p;
      r6 = r2[0];
      r5 = r2[1];
      r5 = r5[2];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.subscribeDraft;
      r3 = r3[2];
      r5 = Reflect.apply(r5, r0, [r3, r4]);
      r1[0] = r5;
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.subscribeAttachments;
      r2 = Reflect.apply(r2, r0, [r3, r4]);
      r1[1] = r2;
      r1 = make34454(r1);
      return r1;
    }, env);
  }

  // F27735 · t3
  function make27735(env) {
    return H.capture(function t3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      if (!(typeof r3 === "function")) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r2.writeDraft;
        r2 = r1[2];
        r2 = Reflect.apply(r4, r0, [r2, r3]);
      } else {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.updateDraft;
        r1 = r1[2];
        r1 = Reflect.apply(r2, r0, [r1, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27736 · t4
  function make27736(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[2];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.applyLateDraft;
      r4 = r3[2];
      r6 = r3[0];
      r1 = null;
      r2 = r6 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r6.text;
      }
      if (!(!(r3 == r1))) {
        r3 = "";
      }
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r0;
    }, env);
  }

  // F34453 · emit
  function make34453(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env;
      r4 = r6[1];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = {text: null, attachments: null};
        r5 = env.p;
        r7 = r5[0];
        r5 = r5[1];
        r8 = r5[2];
        r8 = Reflect.apply(r7, r0, [r8]);
        r8 = r8.draftTextOf;
        r6 = r6[2];
        r8 = Reflect.apply(r8, r0, [r6]);
        r3.text = r8;
        r5 = r5[3];
        r5 = Reflect.apply(r7, r0, [r5]);
        r5 = r5.attachmentsOf;
        r5 = Reflect.apply(r5, r0, [r6]);
        r3.attachments = r5;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F34454
  function make34454(env) {
    return H.capture(function fn34454() {
      const value = env[0];
      value();
      const value2 = env[1];
      value2();
      return void 0;
    }, env);
  }

  return make2530(void 0);
};
