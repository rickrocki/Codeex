// Metro 2568 · returnHomeIfSessionGone
module.exports = function(H) {
  // F2569
  function make2569(env) {
    return H.capture(function module2568(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17478(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.returnHomeIfSessionGone = make17477(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F17477 · returnHomeIfSessionGone
  function make17477(env) {
    return H.capture(function returnHomeIfSessionGone(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[3];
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

  // F17478 · _returnHomeIfSessionGone
  function make17478(env) {
    return H.capture(function _returnHomeIfSessionGone() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27891(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[3] = r2;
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

  // F27891
  function make27891(env) {
    return H.capture(function fn27891(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make34516(scope));
    }, env);
  }

  // F34516 · ?anon_0_
  function make34516(env) {
    return H.capture(function fn34516(arg1, arg2, arg3, arg4) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 412; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r8 = void 0;
              if (r12 === r7) { block = 378; continue; }
            case 49:
              handler = 343;
              r2 = r4;
              r1[9] = r4;
              r12 = r1[8];
              if (r11 === r12) { block = 221; continue; }
              if (r5 === r12) { block = 117; continue; }
              if (r3 === r5) { block = 108; continue; }
              if (r3 === r4) { block = 85; continue; }
              r1[7] = r11;
              block = 175; continue;
            case 85:
              handler = 343;
              r1[7] = r11;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 108:
              handler = 343;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 117:
              handler = 343;
              r12 = r1[4];
              r13 = r1[5];
              r14 = r1[6];
              r6 = r14;
              r1[7] = r11;
              r12[1] = r14;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r8, [r13]);
              r13 = r13.isSessionGone;
              r12 = r12[1];
              r12 = Reflect.apply(r13, r8, [r12]);
              if (r12) { block = 194; continue; }
            case 175:
              handler = 343;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: false, done: true};
              return r12;
            case 194:
              handler = 343;
              r12 = r1[4];
              r12 = r12[0];
              r12 = Reflect.apply(r12, r8, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: true, done: true};
              return r12;
            case 221:
              handler = 343;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 315; continue; }
              r1[5] = r10;
              r16 = H.scope(null);
              r1[4] = r16;
              r15 = r1[0];
              r22 = r1[1];
              r18 = r1[2];
              r12 = r1[3];
              r16[0] = r12;
              r1[7] = r5;
              r12 = r15.messages;
              r23 = r15;
              r21 = void 0;
              r20 = r5;
              r19 = void 0;
              r17 = true;
              r13 = Reflect.apply(r12, r23, [r22, r21, r20, r19, r18, r17]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 315:
              handler = 343;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 334:
              handler = 343;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 343:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[6] = r12;
              r12 = r1[7];
              if (r11 === r12) { block = 369; continue; }
              r1[8] = r5;
              block = 49; continue;
            case 369:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 378:
              handler = -1;
              if (r3 === r5) { block = 410; continue; }
              if (r3 === r4) { block = 398; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 398:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 410:
              handler = -1;
              throw r0;
            case 412:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  return make2569(void 0);
};
