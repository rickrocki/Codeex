// Metro 2562 · readPendingCards
module.exports = function(H) {
  // F2563
  function make2563(env) {
    return H.capture(function module2562(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make17448(scope);
      const fn_readPendingCards = make17449(scope);
      scope[3] = fn_readPendingCards;
      scope[4] = make17450(scope);
      scope[5] = make17452(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.pendingCardFor = make17451(scope);
      exports.readPendingCards = fn_readPendingCards;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      return void 0;
    }, env);
  }

  // F17448 · nativeModule
  function make17448(env) {
    return H.capture(function nativeModule() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r2 = r1.DSHKeepAlive;
      r1 = null;
      if (r2) {
        r3 = r2.getPendingCards;
        r1 = null;
        if (!(!(typeof r3 === "function"))) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F17449 · readPendingCards
  function make17449(env) {
    return H.capture(function readPendingCards() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F17450 · _readPendingCards
  function make17450(env) {
    return H.capture(function _readPendingCards() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make27865(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F17451 · pendingCardFor
  function make17451(env) {
    return H.capture(function pendingCardFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F17452 · _pendingCardFor
  function make17452(env) {
    return H.capture(function _pendingCardFor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make27866(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F27865
  function make27865(env) {
    return H.capture(function fn27865() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make34496(scope));
    }, env);
  }

  // F27866
  function make27866(env) {
    return H.capture(function fn27866(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make34497(scope));
    }, env);
  }

  // F34496 · ?anon_0_
  function make34496(env) {
    return H.capture(function fn34496() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 892; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 4;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r9 = globalThis;
              r8 = "";
              if (r15 === r7) { block = 858; continue; }
            case 58:
              handler = 797;
              r2 = r4;
              r1[6] = r4;
              r15 = r1[3];
              if (r13 === r15) { block = 628; continue; }
              if (r5 === r15) { block = 601; continue; }
              if (r4 === r15) { block = 138; continue; }
              if (r7 === r15) { block = 111; continue; }
              r15 = r1[4];
              r6 = r15;
              r1[5] = r13;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 111:
              handler = 797;
              r1[5] = r13;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = [];
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 138:
              handler = 797;
              if (r3 === r5) { block = 592; continue; }
              if (r3 === r4) { block = 569; continue; }
              r16 = r1[2];
              r16[0] = r0;
              r1[5] = r13;
              r15 = r16[0];
              if (!(typeof r15 === "string")) { block = 546; continue; }
              r15 = r16[0];
              if (r15 === r8) { block = 546; continue; }
              r1[5] = r4;
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r15 = r16[0];
              r15 = Reflect.apply(r17, r18, [r15]);
              r16[1] = r15;
              r1[5] = r13;
              r15 = r1[2];
              r17 = H.globalValue("Array");
              r16 = r17.isArray;
              r15 = r15[1];
              r15 = Reflect.apply(r16, r17, [r15]);
              r16 = [];
              if (r15) { block = 269; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 269:
              handler = 797;
              r15 = r1[2];
              r15[2] = r16;
              r15 = r15[1];
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 299:
              handler = 797;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[0] = r15;
              if (r15 === r12) { block = 519; continue; }
              r15 = r1[2];
              r1[5] = r7;
              r15[3] = r16;
              r16 = r15[3];
              if (!r16) { block = 510; continue; }
              r16 = r15[3];
              if (!(typeof r16 === "object")) { block = 510; continue; }
              r16 = r15[3];
              r17 = r16.scopeId;
              r15[4] = r17;
              r17 = r16.sessionId;
              r15[5] = r17;
              r16 = r16.frame;
              r15[6] = r16;
              r15 = r15[4];
              if (!(typeof r15 === "string")) { block = 501; continue; }
              r18 = r1[2];
              r15 = r18[5];
              if (!(typeof r15 === "string")) { block = 501; continue; }
              r17 = r18[2];
              r16 = r17.push;
              r15 = {scopeId: null, sessionId: null, frame: null};
              r19 = r18[4];
              r15.scopeId = r19;
              r19 = r18[5];
              r15.sessionId = r19;
              r19 = r18[6];
              r18 = null;
              if (!r19) { block = 483; continue; }
              r19 = r1[2];
              r20 = r19[6];
              r18 = null;
              if (!(typeof r20 === "object")) { block = 483; continue; }
              r18 = r19[6];
            case 483:
              handler = 797;
              r15.frame = r18;
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[5] = r13;
              block = 299; continue;
            case 501:
              handler = 797;
              r1[5] = r13;
              block = 299; continue;
            case 510:
              handler = 797;
              r1[5] = r13;
              block = 299; continue;
            case 519:
              handler = 797;
              r15 = r1[2];
              r16 = r15[2];
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 546:
              handler = 797;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = [];
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 569:
              handler = 797;
              r1[5] = r13;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 592:
              handler = 797;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 601:
              handler = 797;
              r1[5] = r13;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = [];
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 628:
              handler = 797;
              if (r3 === r5) { block = 788; continue; }
              if (r3 === r4) { block = 769; continue; }
              r15 = H.scope(null);
              r1[2] = r15;
              r15[0] = r12;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r15[4] = r12;
              r15[5] = r12;
              r15[6] = r12;
              r15 = r11[2];
              r16 = Reflect.apply(r15, r12, []);
              if (!r16) { block = 746; continue; }
              r15 = r16.getPendingCards;
              if (!(typeof r15 === "function")) { block = 746; continue; }
              r1[5] = r5;
              r15 = r16.getPendingCards;
              r16 = Reflect.apply(r15, r16, []);
              r1[3] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 746:
              handler = 797;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = [];
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 769:
              handler = 797;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 788:
              handler = 797;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 797:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r13 === r15) { block = 849; continue; }
              if (r5 === r15) { block = 840; continue; }
              if (r4 === r15) { block = 831; continue; }
              r1[3] = r14;
              block = 58; continue;
            case 831:
              handler = -1;
              r1[3] = r7;
              block = 58; continue;
            case 840:
              handler = -1;
              r1[3] = r5;
              block = 58; continue;
            case 849:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 858:
              handler = -1;
              if (r3 === r5) { block = 890; continue; }
              if (r3 === r4) { block = 878; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 878:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 890:
              handler = -1;
              throw r0;
            case 892:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34497 · ?anon_0_
  function make34497(env) {
    return H.capture(function fn34497(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 298; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 261; continue; }
              handler = 250;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 141; continue; }
              r5 = 1;
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 113; continue; }
              r5 = r1[2];
              r5[2] = r0;
              r8 = r5[2];
              r7 = r8.find;
              r5 = make37631(r5);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 113:
              handler = 250;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 132:
              handler = 250;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 141:
              handler = 250;
              r5 = 1;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 222; continue; }
              r7 = H.scope(null);
              r1[2] = r7;
              r8 = r1[0];
              r7[0] = r8;
              r8 = r1[1];
              r7[1] = r8;
              r8 = void 0;
              r7[2] = r8;
              r7 = env.p;
              r7 = r7[3];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 222:
              handler = 250;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 241:
              handler = 250;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 250:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 261:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 296; continue; }
              if (r3 === r4) { block = 284; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 284:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 296:
              handler = -1;
              throw r0;
            case 298:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37631
  function make37631(env) {
    return H.capture(function fn37631(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.scopeId;
      r4 = r2[0];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.sessionId;
        r2 = r2[1];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make2563(void 0);
};
