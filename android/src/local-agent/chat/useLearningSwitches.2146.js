// Metro 2146 · useLearningSwitches
module.exports = function(H) {
  // F2147
  function make2147(env) {
    return H.capture(function module2146(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r7 = metroRequire;
            r6 = exports;
            r5 = dependencies;
            r2 = make15105(r4);
            r4[10] = r2;
            r2 = make15106(r4);
            r4[11] = r2;
            r3 = make15107(r4);
            r4[12] = r3;
            r9 = make15108(r4);
            r4[13] = r9;
            r8 = make15109(r4);
            r4[14] = r8;
            r2 = make15111(r4);
            r4[15] = r2;
            r2 = globalThis;
            r13 = H.globalValue("Object");
            r12 = r13.defineProperty;
            r11 = "__esModule";
            r10 = {value: true};
            r10 = Reflect.apply(r12, r13, [r6, r11, r10]);
            r0 = void 0;
            r6.LEARNING_SWITCHES_KEY = r0;
            r6.ensureLearningSwitchesLoaded = r9;
            r6.getLearningSwitches = r8;
            r6.parseLearningSwitches = r3;
            r3 = make15110(r4);
            r6.setLearningSwitches = r3;
            r3 = make15112(r4);
            r6.useLearningSwitches = r3;
            r3 = r5[0];
            r9 = Reflect.apply(r7, r0, [r3]);
            r8 = r9.default;
            r3 = r5[1];
            r3 = Reflect.apply(r7, r0, [r3]);
            r3 = Reflect.apply(r8, r9, [r3]);
            r4[0] = r3;
            r8 = r5[0];
            r10 = Reflect.apply(r7, r0, [r8]);
            r9 = r10.default;
            r8 = r5[2];
            r8 = Reflect.apply(r7, r0, [r8]);
            r8 = Reflect.apply(r9, r10, [r8]);
            r4[1] = r8;
            r5 = r5[3];
            r5 = Reflect.apply(r7, r0, [r5]);
            r4[2] = r5;
            r5 = "dsh-local-agent-learning-switches";
            r6.LEARNING_SWITCHES_KEY = r5;
            r4[3] = r5;
            r5 = {passiveEnabled: true, modelEnabled: false};
            r4[4] = r5;
            r4[5] = r5;
            r1 = false;
            r4[6] = r1;
            r1 = null;
            r4[7] = r1;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r5 = Reflect.apply(r5, r6, []);
            r4[8] = r5;
            r5 = H.globalValue("Set");
            r6 = void 0;
            r17 = r6;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r6;
            r4[9] = r5;
            r1 = r4[6];
            if (r1) { block = 360; continue; }
            r5 = r4[7];
            if (r5) { block = 375; continue; }
            r5 = r3.default;
            r3 = make25684(r4);
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = Reflect.apply(r3, r0, []);
            r4[7] = r3;
            block = 375; continue;
          case 360:
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
          case 375:
            return r0;
        }
      }
    }, env);
  }

  // F15105 · subscribe
  function make15105(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[9];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25683(scope);
    }, env);
  }

  // F15106 · emit
  function make15106(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[9];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F15107 · parseLearningSwitches
  function make15107(env) {
    return H.capture(function parseLearningSwitches(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r1 = globalThis;
          r2 = H.globalValue("Array");
          r1 = r2.isArray;
          r1 = Reflect.apply(r1, r2, [r3]);
          if (!(r1)) {
            r1 = r3.passiveEnabled;
            if (!(typeof r1 === "boolean")) {
              r1 = r0[4];
              r2 = r1.passiveEnabled;
            } else {
              r2 = r3.passiveEnabled;
            }
            r1 = {passiveEnabled: null, modelEnabled: null};
            r1.passiveEnabled = r2;
            r2 = r3.modelEnabled;
            if (!(typeof r2 === "boolean")) {
              r2 = r0[4];
              r2 = r2.modelEnabled;
            } else {
              r2 = r3.modelEnabled;
            }
            r1.modelEnabled = r2;
            return r1;
          }
        }
      }
      r0 = r0[4];
      return r0;
    }, env);
  }

  // F15108 · ensureLearningSwitchesLoaded
  function make15108(env) {
    return H.capture(function ensureLearningSwitchesLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = r3[6];
      if (!(r0)) {
        r1 = r3[7];
        if (!(r1)) {
          r2 = r3[0];
          r4 = r2.default;
          r0 = void 0;
          r2 = make25684(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[7] = r2;
          return r2;
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F15109 · getLearningSwitches
  function make15109(env) {
    return H.capture(function getLearningSwitches() {
      return env[5];
    }, env);
  }

  // F15110 · setLearningSwitches
  function make15110(env) {
    return H.capture(function setLearningSwitches(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F15111 · _setLearningSwitches
  function make15111(env) {
    return H.capture(function _setLearningSwitches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make25685(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F15112 · useLearningSwitches
  function make15112(env) {
    return H.capture(function useLearningSwitches() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[10];
      const value3 = env[14];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F25683
  function make25683(env) {
    return H.capture(function fn25683() {
      const get_p = env.p;
      const value = get_p[9];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25684
  function make25684(env) {
    return H.capture(function fn25684() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33320(scope));
    }, env);
  }

  // F25685
  function make25685(env) {
    return H.capture(function fn25685(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33321(scope));
    }, env);
  }

  // F33320 · ?anon_0_
  function make33320(env) {
    return H.capture(function fn33320() {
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
              if (r0 === r4) { block = 473; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = true;
              r9 = null;
              r8 = globalThis;
              if (r14 === r7) { block = 439; continue; }
            case 55:
              handler = 391;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 282; continue; }
              if (r5 === r14) { block = 249; continue; }
              if (r4 === r14) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 150; continue; }
              r14 = r1[0];
              r14[0] = r0;
              r15 = r14[0];
              if (!r15) { block = 144; continue; }
              r15 = r1[1];
              r16 = r15[12];
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r14 = r14[0];
              r14 = Reflect.apply(r17, r18, [r14]);
              r14 = Reflect.apply(r16, r11, [r14]);
              r15[5] = r14;
            case 144:
              handler = 391;
              r1[3] = r5;
              block = 206; continue;
            case 150:
              handler = 391;
              r1[3] = r13;
              r14 = r1[1];
              r14[6] = r10;
              r14[7] = r9;
              r14 = r14[11];
              r14 = Reflect.apply(r14, r11, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 193:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 202:
              handler = 391;
              r1[3] = r5;
            case 206:
              handler = 391;
              r1[3] = r13;
              r14 = r1[1];
              r14[6] = r10;
              r14[7] = r9;
              r14 = r14[11];
              r14 = Reflect.apply(r14, r11, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 249:
              handler = 391;
              r15 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r15[6] = r10;
              r15[7] = r9;
              r15 = r15[11];
              r15 = Reflect.apply(r15, r11, []);
              throw r14;
            case 282:
              handler = 391;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r1[1] = r12;
              r14 = H.scope(null);
              r1[0] = r14;
              r14[0] = r11;
              r1[3] = r4;
              r14 = r12[1];
              r16 = r14.default;
              r15 = r16.getItem;
              r14 = r12[3];
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 363:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 382:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 391:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 430; continue; }
              if (r5 === r14) { block = 421; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 421:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 430:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 439:
              handler = -1;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 459; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 459:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 471:
              handler = -1;
              throw r0;
            case 473:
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

  // F33321 · ?anon_0_
  function make33321(env) {
    return H.capture(function fn33321(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 503; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r5 = 1;
              r8 = globalThis;
              if (r6 === r7) { block = 469; continue; }
            case 51:
              handler = 441;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 343; continue; }
              if (r5 === r6) { block = 146; continue; }
              if (r4 === r6) { block = 123; continue; }
              if (r3 === r5) { block = 114; continue; }
              if (r3 === r4) { block = 91; continue; }
              r1[3] = r11;
              block = 127; continue;
            case 91:
              handler = 441;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 114:
              handler = 441;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 123:
              handler = 441;
              r1[3] = r11;
            case 127:
              handler = 441;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 146:
              handler = 441;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 315; continue; }
              r6 = r1[1];
              r12 = r1[2];
              r13 = {passiveEnabled: null, modelEnabled: null};
              r14 = r6[0];
              r14 = r14.passiveEnabled;
              r13.passiveEnabled = r14;
              r14 = r6[0];
              r14 = r14.modelEnabled;
              r13.modelEnabled = r14;
              r12[5] = r13;
              r13 = r12[11];
              r13 = Reflect.apply(r13, r9, []);
              r15 = H.globalValue("JSON");
              r14 = r15.stringify;
              r13 = r12[5];
              r13 = Reflect.apply(r14, r15, [r13]);
              r6[1] = r13;
              r15 = r12[8];
              r14 = r15.catch;
              r13 = make37200(r9);
              r14 = Reflect.apply(r14, r15, [r13]);
              r13 = r14.then;
              r6 = make37201(r6);
              r6 = Reflect.apply(r13, r14, [r6]);
              r12[8] = r6;
              r6 = r1[2];
              r1[3] = r5;
              r12 = r6[8];
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 315:
              handler = 441;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 334:
              handler = 441;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 343:
              handler = 441;
              if (r3 === r5) { block = 432; continue; }
              if (r3 === r4) { block = 413; continue; }
              r1[2] = r10;
              r6 = H.scope(r10);
              r1[1] = r6;
              r12 = r1[0];
              r6[0] = r12;
              r6[1] = r9;
              r6 = r10[13];
              r12 = Reflect.apply(r6, r9, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 413:
              handler = 441;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 432:
              handler = 441;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 441:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 460; continue; }
              r1[4] = r4;
              block = 51; continue;
            case 460:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 469:
              handler = -1;
              if (r3 === r5) { block = 501; continue; }
              if (r3 === r4) { block = 489; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 489:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 501:
              handler = -1;
              throw r0;
            case 503:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37200
  function make37200(env) {
    return H.capture(function fn37200() {
      return void 0;
    }, env);
  }

  // F37201
  function make37201(env) {
    return H.capture(function fn37201() {
      const get_p = env.p;
      const value = get_p[1];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = get_p[3];
      const value3 = env[1];
      return Reflect.apply(get_setItem, get_default, [value2, value3]);
    }, env);
  }

  return make2147(void 0);
};
