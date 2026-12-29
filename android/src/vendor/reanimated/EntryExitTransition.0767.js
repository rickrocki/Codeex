// Metro 767 · EntryExitTransition
module.exports = function(H) {
  // F768
  function make768(env) {
    return H.capture(function module767(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r4 = metroRequire;
      r3[0] = r4;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r2, r6, r5]);
      r0 = void 0;
      r2.EntryExitTransition = r0;
      r5 = {code: H.text[11]};
      r3[2] = r5;
      r3[3] = r0;
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.BaseAnimationBuilder;
      r1 = H.derived(make6852(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "createInstance";
      r4 = make6853(r3);
      H.own(r1, r5, r4, false);
      r5 = "entering";
      r4 = make6854(r0);
      H.own(r1, r5, r4, false);
      r4 = make6855(r0);
      H.own(r6, r5, r4, false);
      r5 = "exiting";
      r4 = make6856(r0);
      H.own(r1, r5, r4, false);
      r4 = make6857(r0);
      H.own(r6, r5, r4, false);
      r3[3] = r1;
      r3[4] = r1;
      r3 = "EntryExitTransition";
      H.own(r1, "presetName", r3);
      r2.EntryExitTransition = r1;
      return r0;
    }, env);
  }

  // F6852 · EntryExitTransition
  function make6852(env) {
    return H.capture(function EntryExitTransition() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const value4 = env[0];
      const value5 = env[1];
      const value6 = value5[1];
      const value7 = value4(value6);
      const get_FadeIn = value7.FadeIn;
      H.own(value3, "enteringV", get_FadeIn);
      const value8 = value5[1];
      const value9 = value4(value8);
      const get_FadeOut = value9.FadeOut;
      H.own(value3, "exitingV", get_FadeOut);
      const fn_build = make20766(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6853 · createInstance
  function make6853(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[3];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6854 · entering
  function make6854(env) {
    return H.capture(function entering(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_entering = value.entering;
      return Reflect.apply(get_entering, value, [arg1]);
    }, env);
  }

  // F6855 · entering
  function make6855(env) {
    return H.capture(function entering(arg1) {
      "use strict";
      this.enteringV = arg1;
      return this;
    }, env);
  }

  // F6856 · exiting
  function make6856(env) {
    return H.capture(function exiting(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_exiting = value.exiting;
      return Reflect.apply(get_exiting, value, [arg1]);
    }, env);
  }

  // F6857 · exiting
  function make6857(env) {
    return H.capture(function exiting(arg1) {
      "use strict";
      this.exitingV = arg1;
      return this;
    }, env);
  }

  // F20766 · build
  function make20766(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r4 = env;
      r5 = r4[0];
      r4 = r5.getDelayFunction;
      r9 = Reflect.apply(r4, r5, []);
      r4 = r5.callbackV;
      r6 = r5.getDelay;
      r7 = Reflect.apply(r6, r5, []);
      r8 = r5.enteringV;
      r6 = r8.build;
      r11 = Reflect.apply(r6, r8, []);
      r8 = r5.exitingV;
      r6 = r8.build;
      r10 = Reflect.apply(r6, r8, []);
      r6 = r5.exitingV;
      r5 = r6.getDuration;
      r8 = Reflect.apply(r5, r6, []);
      r6 = env.p;
      r12 = r6[2];
      r5 = [];
      r5[0] = r12;
      r5[1] = r11;
      r5[2] = r10;
      r5[3] = r9;
      r5[4] = r7;
      r7 = r6[0];
      r6 = r6[1];
      r9 = r6[2];
      r2 = void 0;
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.withSequence;
      r5[5] = r9;
      r9 = r6[2];
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.withTiming;
      r5[6] = r9;
      r5[7] = r8;
      r6 = r6[3];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.logger;
      r5[8] = r6;
      r5[9] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r4[8] = r2;
      r16 = r5;
      r6 = H.begin(r16);
      r5 = r16;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r15 = void 0;
      if (!(r1)) {
        r7 = r16;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r7;
          r1 = r3;
        }
      }
      r4[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        r7 = r16;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r7;
          r1 = r3;
        }
      }
      r4[1] = r14;
      r13 = void 0;
      if (!(r1)) {
        r7 = r16;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r7;
          r1 = r3;
        }
      }
      r4[2] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r16;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r7;
          r1 = r3;
        }
      }
      r4[3] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r16;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r7;
          r1 = r3;
        }
      }
      r4[4] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r16;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r7;
          r1 = r3;
        }
      }
      r4[5] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r16;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r7;
          r1 = r3;
        }
      }
      r4[6] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r16;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r17 = r6;
        r3 = r17 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[7] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r16 = step.value; } else { r6 = r16 = void 0; };
        r17 = r6;
        r3 = r17 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r16;
          r1 = r3;
        }
      }
      r4[8] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36173(r4);
      r6 = [];
      r6[0] = r15;
      r6[1] = r14;
      r6[2] = r13;
      r6[3] = r12;
      r6[4] = r11;
      r6[5] = r10;
      r6[6] = r9;
      r6[7] = r8;
      r6[8] = r7;
      r4.__closure = r6;
      r0 = 14458531784903.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F36173 · pnpm_EntryExitTransitionTs1
  function make36173(env) {
    return H.capture(function pnpm_EntryExitTransitionTs1(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r10 = H.scope(env);
              r4 = arg1;
              r7 = void 0;
              r13 = void 0;
              r11 = void 0;
              r0 = r1[0];
              r0 = Reflect.apply(r0, r7, [r4]);
              r10[0] = r0;
              r2 = r1[1];
              r6 = Reflect.apply(r2, r7, [r4]);
              r10[1] = r6;
              r3 = {transform: null};
              r2 = [];
              r3.transform = r2;
              r10[2] = r3;
              r8 = globalThis;
              r9 = H.globalValue("Object");
              r5 = r9.keys;
              r2 = r6.animations;
              r2 = Reflect.apply(r5, r9, [r2]);
              r12 = r2;
              r5 = H.begin(r12);
              r9 = "transform";
            case 93:
              handler = -1;
              r14 = r12;
              step = H.next(r5); if (step) { r14 = step.value; } else { r5 = r14 = void 0; };
              r15 = r5;
              if (r15 === r7) { block = 433; continue; }
              handler = 426;
              r13 = r14;
              if (r14 === r9) { block = 360; continue; }
              r15 = r0.animations;
              r14 = r13;
              r14 = r15[r14];
              if (!(r14 === r7)) { block = 234; continue; }
              r14 = r6.animations;
              r17 = r13;
              r14 = r14[r17];
              r19 = [];
              r19[0] = r14;
              r16 = r1[5];
              r15 = H.globalValue("Object");
              r14 = r15.keys;
              r15 = Reflect.apply(r14, r15, [r4]);
              r14 = r15.includes;
              r14 = Reflect.apply(r14, r15, [r17]);
              if (r14) { block = 205; continue; }
              r15 = r6.initialValues;
              r14 = r13;
              r15 = r15[r14];
              block = 212; continue;
            case 205:
              handler = 426;
              r14 = r13;
              r15 = r4[r14];
            case 212:
              handler = 426;
              r14 = {duration: 0};
              r14 = Reflect.apply(r16, r7, [r15, r14]);
              r19[1] = r14;
              block = 305; continue;
            case 234:
              handler = 426;
              r14 = r6.animations;
              r16 = r13;
              r15 = r14[r16];
              r14 = [];
              r14[0] = r15;
              r18 = r1[5];
              r15 = r0.initialValues;
              r17 = r15[r16];
              r15 = {duration: 0};
              r15 = Reflect.apply(r18, r7, [r17, r15]);
              r14[1] = r15;
              r15 = r0.animations;
              r15 = r15[r16];
              r14[2] = r15;
              r19 = r14;
            case 305:
              handler = 426;
              r15 = r13;
              r17 = r1[2];
              r16 = r1[3];
              r18 = r1[4];
              r14 = [];
              r22 = r14;
              r21 = r19;
              r20 = 0;
              r19 = H.append(r22, r21, r20);
              r22 = r18;
              r21 = r14;
              r20 = void 0;
              r14 = Reflect.apply(r22, r20, r21);
              r14 = Reflect.apply(r17, r7, [r16, r14]);
              r3[r15] = r14;
              block = 421; continue;
            case 360:
              handler = 426;
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r14 = r6.animations;
              r14 = r14.transform;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 395; continue; }
              block = 93; continue;
            case 395:
              handler = 426;
              r14 = r6.animations;
              r16 = r14.transform;
              r15 = r16.forEach;
              r14 = make38157(r10);
              r14 = Reflect.apply(r15, r16, [r14]);
            case 421:
              handler = 426;
              block = 93; continue;
            case 426:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 433:
              handler = -1;
              r12 = H.globalValue("Object");
              r5 = r12.keys;
              r2 = r0.animations;
              r12 = Reflect.apply(r5, r12, [r2]);
              r2 = r12;
              r5 = H.begin(r2);
            case 461:
              handler = -1;
              r12 = r2;
              step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
              r13 = r5;
              if (r13 === r7) { block = 643; continue; }
              handler = 636;
              r11 = r12;
              if (r12 === r9) { block = 570; continue; }
              r12 = r11;
              r12 = r3[r12];
              if (!(r12 === r7)) { block = 568; continue; }
              r13 = r11;
              r15 = r1[2];
              r14 = r1[3];
              r17 = r1[4];
              r18 = r1[5];
              r12 = r0.initialValues;
              r16 = r12[r13];
              r12 = {duration: 0};
              r16 = Reflect.apply(r18, r7, [r16, r12]);
              r12 = r0.animations;
              r12 = r12[r13];
              r12 = Reflect.apply(r17, r7, [r16, r12]);
              r12 = Reflect.apply(r15, r7, [r14, r12]);
              r3[r13] = r12;
              block = 631; continue;
            case 568:
              handler = 636;
              block = 461; continue;
            case 570:
              handler = 636;
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r12 = r0.animations;
              r12 = r12.transform;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (r12) { block = 605; continue; }
              block = 461; continue;
            case 605:
              handler = 636;
              r12 = r0.animations;
              r14 = r12.transform;
              r13 = r14.forEach;
              r12 = make38158(r10);
              r12 = Reflect.apply(r13, r14, [r12]);
            case 631:
              handler = 636;
              block = 461; continue;
            case 636:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 643:
              handler = -1;
              r9 = H.globalValue("Array");
              r5 = r9.isArray;
              r2 = r6.initialValues;
              r2 = r2.transform;
              r2 = Reflect.apply(r5, r9, [r2]);
              if (r2) { block = 678; continue; }
              r5 = [];
              block = 688; continue;
            case 678:
              handler = -1;
              r2 = r6.initialValues;
              r5 = r2.transform;
            case 688:
              handler = -1;
              r2 = r5.concat;
              r10 = H.globalValue("Array");
              r9 = r10.isArray;
              r8 = r0.animations;
              r8 = r8.transform;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 729; continue; }
              r9 = [];
              block = 740; continue;
            case 729:
              handler = -1;
              r0 = r0.animations;
              r9 = r0.transform;
            case 740:
              handler = -1;
              r8 = r9.map;
              r0 = make38159(r1);
              r0 = Reflect.apply(r8, r9, [r0]);
              r5 = Reflect.apply(r2, r5, [r0]);
              r0 = {initialValues: null, animations: null, callback: null};
              r2 = {};
              r21 = r6.initialValues;
              r22 = r2;
              r6 = H.spread(r22, r21);
              r6 = r4.currentOriginX;
              H.own(r2, "originX", r6);
              r6 = r4.currentOriginY;
              H.own(r2, "originY", r6);
              r6 = r4.currentWidth;
              H.own(r2, "width", r6);
              r6 = r4.currentHeight;
              H.own(r2, "height", r6);
              H.own(r2, "transform", r5);
              r0.initialValues = r2;
              r2 = {originX: null, originY: null, width: null, height: null};
              r6 = r1[2];
              r5 = r1[3];
              r10 = r1[6];
              r11 = r5 + r10;
              r9 = r1[5];
              r12 = r4.targetOriginX;
              r8 = {duration: null};
              r8.duration = r10;
              r8 = Reflect.apply(r9, r7, [r12, r8]);
              r8 = Reflect.apply(r6, r7, [r11, r8]);
              r2.originX = r8;
              r11 = r5 + r10;
              r12 = r4.targetOriginY;
              r8 = {duration: null};
              r8.duration = r10;
              r8 = Reflect.apply(r9, r7, [r12, r8]);
              r8 = Reflect.apply(r6, r7, [r11, r8]);
              r2.originY = r8;
              r11 = r5 + r10;
              r12 = r4.targetWidth;
              r8 = {duration: null};
              r8.duration = r10;
              r8 = Reflect.apply(r9, r7, [r12, r8]);
              r8 = Reflect.apply(r6, r7, [r11, r8]);
              r2.width = r8;
              r5 = r5 + r10;
              r8 = r4.targetHeight;
              r4 = {duration: null};
              r4.duration = r10;
              r4 = Reflect.apply(r9, r7, [r8, r4]);
              r4 = Reflect.apply(r6, r7, [r5, r4]);
              r2.height = r4;
              r22 = r2;
              r21 = r3;
              r3 = H.spread(r22, r21);
              r0.animations = r2;
              r1 = r1[8];
              r0.callback = r1;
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

  // F38157
  function make38157(env) {
    return H.capture(function fn38157(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r6 = arg1;
              r5 = arg2;
              r0 = void 0;
              r7 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r1 = Reflect.apply(r1, r2, [r6]);
              r4 = r1;
              r2 = H.begin(r4);
              r3 = env.p;
            case 40:
              handler = -1;
              r9 = r4;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 186; continue; }
              handler = 179;
              r7 = r13;
              r9 = r8[2];
              r11 = r9.transform;
              r10 = r11.push;
              r15 = r3[2];
              r14 = r3[3];
              r17 = r3[4];
              r16 = r6[r13];
              r19 = r3[5];
              r9 = r8[1];
              r12 = r9.initialValues;
              r12 = r12.transform;
              r18 = 0;
              if (!r12) { block = 134; continue; }
              r9 = r9.initialValues;
              r9 = r9.transform;
              r12 = r9[r5];
              r9 = r7;
              r18 = r12[r9];
            case 134:
              handler = 179;
              r9 = {};
              r12 = {duration: 0};
              r12 = Reflect.apply(r19, r0, [r18, r12]);
              r12 = Reflect.apply(r17, r0, [r16, r12]);
              r12 = Reflect.apply(r15, r0, [r14, r12]);
              H.own(r9, r13, r12, true);
              r9 = Reflect.apply(r10, r11, [r9]);
              block = 40; continue;
            case 179:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 186:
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

  // F38158
  function make38158(env) {
    return H.capture(function fn38158(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r6 = arg1;
              r5 = arg2;
              r0 = void 0;
              r7 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r1 = Reflect.apply(r1, r2, [r6]);
              r4 = r1;
              r2 = H.begin(r4);
              r3 = env.p;
            case 40:
              handler = -1;
              r9 = r4;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 197; continue; }
              handler = 190;
              r7 = r13;
              r9 = r8[2];
              r11 = r9.transform;
              r10 = r11.push;
              r15 = r3[2];
              r9 = r3[3];
              r19 = r3[6];
              r14 = r9 + r19;
              r17 = r3[4];
              r18 = r3[5];
              r9 = r8[0];
              r12 = r9.initialValues;
              r12 = r12.transform;
              r16 = 0;
              if (!r12) { block = 138; continue; }
              r9 = r9.initialValues;
              r9 = r9.transform;
              r12 = r9[r5];
              r9 = r7;
              r16 = r12[r9];
            case 138:
              handler = 190;
              r9 = {};
              r12 = {duration: null};
              r12.duration = r19;
              r16 = Reflect.apply(r18, r0, [r16, r12]);
              r12 = r7;
              r12 = r6[r12];
              r12 = Reflect.apply(r17, r0, [r16, r12]);
              r12 = Reflect.apply(r15, r0, [r14, r12]);
              H.own(r9, r13, r12, true);
              r9 = Reflect.apply(r10, r11, [r9]);
              block = 40; continue;
            case 190:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 197:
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

  // F38159
  function make38159(env) {
    return H.capture(function fn38159(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("Object");
      r3 = r4.keys;
      r3 = Reflect.apply(r3, r4, [r2]);
      r1 = null;
      r1 = r3 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r3.length;
      }
      r0 = 1;
      if (!(r4 < r0)) {
        r5 = r3[0];
        r3 = r2[r5];
        r6 = r3.current;
        if (!(typeof r6 === "string")) {
          r4 = r5.includes;
          r3 = "translate";
          r4 = Reflect.apply(r4, r5, [r3]);
          r3 = {};
          if (!(r4)) {
            H.own(r3, r5, r0, true);
            return r3;
          }
          r0 = 0;
          H.own(r3, r5, r0, true);
          return r3;
        }
        r4 = r6.includes;
        r3 = "deg";
        r4 = Reflect.apply(r4, r6, [r3]);
        r3 = {};
        if (!(r4)) {
          r4 = "0";
          H.own(r3, r5, r4, true);
          return r3;
        }
        r4 = "0deg";
        H.own(r3, r5, r4, true);
        return r3;
      }
      r3 = env;
      r5 = r3[7];
      r4 = r5.error;
      r3 = "${value} is not a valid Transform object";
      r3 = Reflect.apply(r4, r5, [r3]);
      return r2;
    }, env);
  }

  return make768(void 0);
};
