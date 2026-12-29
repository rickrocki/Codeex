// Metro 2516 · attachmentImagesNeedingDims
module.exports = function(H) {
  // F2517
  function make2517(env) {
    return H.capture(function module2516(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_attachmentImagesNeedingDims = make17223(scope);
      scope[5] = fn_attachmentImagesNeedingDims;
      scope[7] = make17225(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PROBE_BUDGET_MS = void 0;
      exports.attachmentImagesNeedingDims = fn_attachmentImagesNeedingDims;
      exports.fullInstallConcurrency = make17222(scope);
      exports.maxPerInstall = make17221(scope);
      exports.prefetchAttachmentDims = make17224(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 800;
      exports.PROBE_BUDGET_MS = 250;
      scope[4] = 8;
      scope[6] = 24;
      return void 0;
    }, env);
  }

  // F17221 · maxPerInstall
  function make17221(env) {
    return H.capture(function maxPerInstall() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_activeLoadBudget = value4.activeLoadBudget;
      const value5 = get_activeLoadBudget();
      return value5.dimMax;
    }, env);
  }

  // F17222 · fullInstallConcurrency
  function make17222(env) {
    return H.capture(function fullInstallConcurrency() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_activeLoadBudget = value4.activeLoadBudget;
      const value5 = get_activeLoadBudget();
      return value5.dimConcurrency;
    }, env);
  }

  // F17223 · attachmentImagesNeedingDims
  function make17223(env) {
    return H.capture(function attachmentImagesNeedingDims(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r10 = arguments[1];
              r9 = void 0;
              if (!(r10 === r9)) { block = 16; continue; }
              r10 = r11[4];
            case 16:
              handler = -1;
              r6 = arg1;
              r8 = void 0;
              r7 = void 0;
              r0 = [];
              r5 = globalThis;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r18 = r2;
              r1 = Reflect.construct(r1, []);
              r4 = H.isObject(r1) ? r1 : r2;
              r1 = r6.length;
              r3 = 1;
              r2 = r1 - r3;
              r1 = 0;
              if (!(r1 <= r2)) { block = 297; continue; }
            case 71:
              handler = -1;
              r12 = r6[r2];
              r15 = r12.images;
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r13 = Reflect.apply(r12, r13, [r15]);
              r12 = r2;
              if (!r13) { block = 286; continue; }
              r13 = r15;
              r14 = H.begin(r13);
            case 112:
              handler = -1;
              r15 = r13;
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r16 = r14;
              if (r16 === r9) { block = 286; continue; }
              handler = 279;
              r8 = r15;
              r15 = r15.attachmentId;
              r7 = r15;
              if (!r15) { block = 274; continue; }
              r16 = r4.has;
              r15 = r7;
              r15 = Reflect.apply(r16, r4, [r15]);
              if (r15) { block = 274; continue; }
              r15 = r8;
              r15 = r15.width;
              if (!r15) { block = 185; continue; }
              r15 = r8;
              r15 = r15.height;
              if (r15) { block = 269; continue; }
            case 185:
              handler = 279;
              r16 = r11[0];
              r15 = r11[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r9, [r15]);
              r16 = r15.knownImageSize;
              r15 = r7;
              r15 = Reflect.apply(r16, r9, [r15]);
              if (r15) { block = 264; continue; }
              r15 = r4.add;
              r16 = r7;
              r15 = Reflect.apply(r15, r4, [r16]);
              r15 = r0.push;
              r15 = Reflect.apply(r15, r0, [r16]);
              r15 = r0.length;
              if (r15 >= r10) { block = 256; continue; }
              block = 112; continue;
            case 256:
              handler = -1;
              r15 = r14;
              H.close(r15, false);
              return r0;
            case 264:
              handler = 279;
              block = 112; continue;
            case 269:
              handler = 279;
              block = 112; continue;
            case 274:
              handler = 279;
              block = 112; continue;
            case 279:
              handler = -1;
              r13 = caught;
              H.close(r14, true);
              throw r13;
            case 286:
              handler = -1;
              r2 = r12 - r3;
              if (r1 <= r2) { block = 71; continue; }
            case 297:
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

  // F17224 · prefetchAttachmentDims
  function make17224(env) {
    return H.capture(function prefetchAttachmentDims(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F17225 · _prefetchAttachmentDims
  function make17225(env) {
    return H.capture(function _prefetchAttachmentDims() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27681(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F27681
  function make27681(env) {
    return H.capture(function fn27681(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      const value2 = H.generator(make34440(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F34440 · ?anon_0_
  function make34440(env) {
    return H.capture(function fn34440(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1015; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r11 = void 0;
              r5 = 1;
              r10 = env.p;
              r9 = globalThis;
              r8 = null;
              if (r13 === r7) { block = 981; continue; }
            case 53:
              handler = 946;
              r2 = r4;
              r1[11] = r4;
              r13 = r1[10];
              if (r12 === r13) { block = 795; continue; }
              if (r5 === r13) { block = 239; continue; }
              if (r4 === r13) { block = 199; continue; }
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 140; continue; }
              r1[9] = r12;
              r13 = r1[6];
              r14 = r13[10];
              if (r14 === r8) { block = 121; continue; }
              r14 = H.globalValue("clearTimeout");
              r13 = r13[10];
              r13 = Reflect.apply(r14, r11, [r13]);
            case 121:
              handler = 946;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 140:
              handler = 946;
              r1[9] = r12;
              r13 = r1[6];
              r14 = r13[10];
              if (r14 === r8) { block = 171; continue; }
              r14 = H.globalValue("clearTimeout");
              r13 = r13[10];
              r13 = Reflect.apply(r14, r11, [r13]);
            case 171:
              handler = 946;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 190:
              handler = 946;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 199:
              handler = 946;
              r14 = r1[6];
              r13 = r1[8];
              r6 = r13;
              r1[9] = r12;
              r15 = r14[10];
              if (r15 === r8) { block = 237; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[10];
              r14 = Reflect.apply(r15, r11, [r14]);
            case 237:
              handler = 946;
              throw r13;
            case 239:
              handler = 946;
              if (r3 === r5) { block = 786; continue; }
              if (r3 === r4) { block = 767; continue; }
              r13 = r1[6];
              r14 = r1[7];
              r16 = r14[5];
              r15 = r13[2];
              r13 = r13[3];
              r13 = r13.max;
              r1[4] = r13;
              if (!(r13 == r8)) { block = 298; continue; }
              r13 = r1[7];
              r13 = r13[4];
              r1[4] = r13;
            case 298:
              handler = 946;
              r13 = r1[6];
              r14 = r1[4];
              r14 = Reflect.apply(r16, r11, [r15, r14]);
              r13[4] = r14;
              r13 = r13[4];
              r13 = r13.length;
              if (r13 === r12) { block = 748; continue; }
              r13 = r1[6];
              r14 = r13[1];
              if (!r14) { block = 748; continue; }
              r14 = [];
              r13[5] = r14;
              r13[6] = r12;
              r14 = r13[6];
              r13 = r13[4];
              r13 = r13.length;
              if (!(r14 < r13)) { block = 469; continue; }
            case 375:
              handler = 946;
              r19 = r1[6];
              r13 = r1[7];
              r15 = r19[5];
              r14 = r15.push;
              r18 = r19[4];
              r17 = r18.slice;
              r16 = r19[6];
              r19 = r19[6];
              r13 = r13[6];
              r13 = r19 + r13;
              r13 = Reflect.apply(r17, r18, [r16, r13]);
              r13 = Reflect.apply(r14, r15, [r13]);
              r13 = r1[6];
              r14 = r1[7];
              r15 = r13[6];
              r14 = r14[6];
              r14 = r15 + r14;
              r13[6] = r14;
              r14 = r13[6];
              r13 = r13[4];
              r13 = r13.length;
              if (r14 < r13) { block = 375; continue; }
            case 469:
              handler = 946;
              r13 = r1[6];
              r17 = H.globalValue("Math");
              r16 = r17.max;
              r20 = H.globalValue("Math");
              r19 = r20.min;
              r13 = r13[3];
              r13 = r13.concurrency;
              r1[5] = r13;
              if (!(r13 == r8)) { block = 530; continue; }
              r13 = r1[6];
              r13 = r13[5];
              r13 = r13.length;
              r1[5] = r13;
            case 530:
              handler = 946;
              r14 = r1[6];
              r13 = r1[7];
              r18 = r1[5];
              r15 = r14[5];
              r15 = r15.length;
              r15 = Reflect.apply(r19, r20, [r18, r15]);
              r15 = Reflect.apply(r16, r17, [r5, r15]);
              r14[7] = r15;
              r14[8] = r12;
              r16 = H.globalValue("Promise");
              r15 = r16.all;
              r19 = H.globalValue("Array");
              r18 = r19.from;
              r17 = {length: null};
              r20 = r14[7];
              r17.length = r20;
              r13 = r13[2];
              r20 = r13.default;
              r13 = make37602(r14);
              r13 = Reflect.apply(r20, r11, [r13]);
              r13 = Reflect.apply(r18, r19, [r17, r13]);
              r13 = Reflect.apply(r15, r16, [r13]);
              r14[9] = r13;
              r14[10] = r8;
              r16 = H.globalValue("Promise");
              r15 = void 0;
              r22 = make37603(r14);
              r23 = r15;
              r13 = Reflect.construct(r16, [r22]);
              r13 = H.isObject(r13) ? r13 : r15;
              r14[11] = r13;
              r16 = r1[6];
              r1[9] = r5;
              r15 = H.globalValue("Promise");
              r14 = r15.race;
              r17 = r16[9];
              r13 = [];
              r13[0] = r17;
              r16 = r16[11];
              r13[1] = r16;
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 748:
              handler = 946;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 767:
              handler = 946;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 786:
              handler = 946;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 795:
              handler = 946;
              if (r3 === r5) { block = 937; continue; }
              if (r3 === r4) { block = 918; continue; }
              r1[7] = r10;
              r13 = H.scope(r10);
              r1[6] = r13;
              r13[3] = r11;
              r14 = r1[0];
              r13[0] = r14;
              r14 = r1[1];
              r13[1] = r14;
              r14 = r1[2];
              r13[2] = r14;
              r14 = r1[3];
              if (!(r14 === r11)) { block = 859; continue; }
              r14 = {};
            case 859:
              handler = 946;
              r13[3] = r14;
              r13[4] = r11;
              r13[5] = r11;
              r13[6] = r11;
              r13[7] = r11;
              r13[8] = r11;
              r13[9] = r11;
              r13[10] = r11;
              r13[11] = r11;
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 918:
              handler = 946;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 937:
              handler = 946;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 946:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[8] = r13;
              r13 = r1[9];
              if (r12 === r13) { block = 972; continue; }
              r1[10] = r4;
              block = 53; continue;
            case 972:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 981:
              handler = -1;
              if (r3 === r5) { block = 1013; continue; }
              if (r3 === r4) { block = 1001; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1001:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1013:
              handler = -1;
              throw r0;
            case 1015:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37602
  function make37602(env) {
    return H.capture(function fn37602() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make38642(scope));
    }, env);
  }

  // F37603
  function make37603(env) {
    return H.capture(function fn37603(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = globalThis;
      r4 = H.globalValue("setTimeout");
      r1 = r2[3];
      r3 = r1.budgetMs;
      r0 = null;
      if (!(!(r3 == r0))) {
        r1 = env.p;
        r3 = r1[3];
      }
      r1 = arg1;
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1, r3]);
      r2[10] = r1;
      return r0;
    }, env);
  }

  // F38642 · ?anon_0_
  function make38642(env) {
    return H.capture(function fn38642() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 761; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r12 === r7) { block = 727; continue; }
            case 51:
              handler = 679;
              r2 = r4;
              r1[9] = r4;
              r12 = r1[8];
              if (r11 === r12) { block = 472; continue; }
              if (r5 === r12) { block = 445; continue; }
              if (r4 === r12) { block = 100; continue; }
              r12 = r1[6];
              r6 = r12;
              r1[7] = r5;
              r13 = r1[0];
              H.close(r13, true);
              throw r12;
            case 100:
              handler = 679;
              if (r3 === r5) { block = 436; continue; }
              if (r3 === r4) { block = 413; continue; }
              r12 = r1[4];
              r12[1] = r0;
              r14 = H.globalValue("Object");
              r13 = r14.entries;
              r12 = r12[1];
              r12 = Reflect.apply(r13, r14, [r12]);
              r1[1] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[1] = r13;
              r1[0] = r12;
            case 160:
              handler = 679;
              r13 = r1[1];
              r12 = r1[0];
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r1[0] = r12;
              if (r12 === r9) { block = 407; continue; }
              r1[7] = r4;
              r1[2] = r13;
              r12 = r13;
              r14 = H.begin(r12);
              r1[2] = r12;
              r1[3] = r9;
              r13 = r14;
              step = H.next(r13); if (step) { r12 = step.value; } else { r13 = r12 = void 0; };
              r16 = r13;
              r13 = r16 === r9;
              if (r13) { block = 226; continue; }
              r1[3] = r12;
            case 226:
              handler = 679;
              r14 = r1[4];
              r12 = r1[3];
              r14[2] = r12;
              r1[3] = r9;
              r12 = r16;
              if (r13) { block = 282; continue; }
              r15 = r1[2];
              r14 = r16;
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r15 = r14 === r9;
              r13 = r15;
              r12 = r14;
              if (r15) { block = 282; continue; }
              r1[3] = r16;
              r13 = r15;
              r12 = r14;
            case 282:
              handler = 679;
              r15 = r1[4];
              r14 = r1[3];
              r15[3] = r14;
              if (r13) { block = 300; continue; }
              H.close(r12, false);
            case 300:
              handler = 679;
              r12 = r1[4];
              r12 = r12[3];
              r12 = r12.width;
              if (!(r12 > r11)) { block = 398; continue; }
              r12 = r1[4];
              r12 = r12[3];
              r12 = r12.height;
              if (!(r12 > r11)) { block = 398; continue; }
              r12 = r1[4];
              r13 = r1[5];
              r13 = r13.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r9, [r13]);
              r15 = r13.rememberImageSize;
              r14 = r12[2];
              r13 = r12[3];
              r13 = r13.width;
              r12 = r12[3];
              r12 = r12.height;
              r12 = Reflect.apply(r15, r9, [r14, r13, r12]);
            case 398:
              handler = 679;
              r1[7] = r5;
              block = 160; continue;
            case 407:
              handler = 679;
              r1[7] = r11;
              block = 449; continue;
            case 413:
              handler = 679;
              r1[7] = r11;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 436:
              handler = 679;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 445:
              handler = 679;
              r1[7] = r11;
            case 449:
              handler = 679;
              r12 = r1[5];
              r13 = r12[8];
              r12 = r12[5];
              r12 = r12.length;
              if (r13 < r12) { block = 552; continue; }
              block = 533; continue;
            case 472:
              handler = 679;
              if (r3 === r5) { block = 670; continue; }
              if (r3 === r4) { block = 651; continue; }
              r1[5] = r10;
              r12 = H.scope(null);
              r1[4] = r12;
              r12[0] = r9;
              r12[1] = r9;
              r12[2] = r9;
              r12[3] = r9;
              r13 = r10[8];
              r12 = r10[5];
              r12 = r12.length;
              if (r13 < r12) { block = 552; continue; }
            case 533:
              handler = 679;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 552:
              handler = 679;
              r14 = r1[4];
              r13 = r1[5];
              r15 = r13[5];
              r12 = r13[8];
              r12 = r15[r12];
              r14[0] = r12;
              r12 = r13[8];
              r12 = r12 + r5;
              r13[8] = r12;
              r12 = r1[4];
              r13 = r1[5];
              r1[7] = r5;
              r15 = r13[0];
              r14 = r15.sessionAttachmentDims;
              r13 = r13[1];
              r12 = r12[0];
              r13 = Reflect.apply(r14, r15, [r13, r12]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 651:
              handler = 679;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 670:
              handler = 679;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 679:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[6] = r12;
              r12 = r1[7];
              if (r11 === r12) { block = 718; continue; }
              if (r5 === r12) { block = 709; continue; }
              r1[8] = r7;
              block = 51; continue;
            case 709:
              handler = -1;
              r1[8] = r5;
              block = 51; continue;
            case 718:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 727:
              handler = -1;
              if (r3 === r5) { block = 759; continue; }
              if (r3 === r4) { block = 747; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 747:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 759:
              handler = -1;
              throw r0;
            case 761:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  return make2517(void 0);
};
