// Metro 2117 · parseLocalChatReading
module.exports = function(H) {
  // F2118
  function make2118(env) {
    return H.capture(function module2117(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_parseLocalChatReading = make14853(void 0);
      scope[7] = fn_parseLocalChatReading;
      scope[8] = make14856(scope);
      scope[9] = make14860(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cachedLocalChatReading = make14854(scope);
      exports.clearLocalChatReading = make14859(scope);
      exports.loadLocalChatReading = make14855(scope);
      exports.parseLocalChatReading = fn_parseLocalChatReading;
      exports.persistLocalChatReading = make14858(scope);
      exports.rememberLocalChatReading = make14857(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[4] = value9;
      const global_Map2 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[5] = value11;
      scope[6] = make14861(void 0);
      return void 0;
    }, env);
  }

  // F14853 · parseLocalChatReading
  function make14853(env) {
    return H.capture(function parseLocalChatReading(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r2 = r3.offset;
          if (!(!(typeof r2 === "number"))) {
            r2 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isFinite;
            r2 = r3.offset;
            r2 = Reflect.apply(r4, r5, [r2]);
            if (r2) {
              r2 = r3.offset;
              r0 = 0;
              if (!(r2 < r0)) {
                r2 = r3.atBottom;
                if (!(!(typeof r2 === "boolean"))) {
                  r2 = {offset: null, atBottom: null};
                  r4 = r3.offset;
                  r2.offset = r4;
                  r3 = r3.atBottom;
                  r2.atBottom = r3;
                  return r2;
                }
              }
            }
          }
          r1 = null;
          return r1;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F14854 · cachedLocalChatReading
  function make14854(env) {
    return H.capture(function cachedLocalChatReading(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[4];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F14855 · loadLocalChatReading
  function make14855(env) {
    return H.capture(function loadLocalChatReading(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F14856 · _loadLocalChatReading
  function make14856(env) {
    return H.capture(function _loadLocalChatReading() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25532(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F14857 · rememberLocalChatReading
  function make14857(env) {
    return H.capture(function rememberLocalChatReading(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r5 = arg1;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.isLocalChatDeleted;
      r3 = Reflect.apply(r3, r1, [r5]);
      if (!(r3)) {
        r6 = arg2;
        r4 = r2[4];
        r3 = r4.set;
        r2 = {offset: null, atBottom: null};
        r7 = globalThis;
        r9 = H.globalValue("Math");
        r8 = r9.max;
        r7 = r6.offset;
        r0 = 0;
        r7 = Reflect.apply(r8, r9, [r0, r7]);
        r2.offset = r7;
        r6 = r6.atBottom;
        r2.atBottom = r6;
        r2 = Reflect.apply(r3, r4, [r5, r2]);
      }
      return r1;
    }, env);
  }

  // F14858 · persistLocalChatReading
  function make14858(env) {
    return H.capture(function persistLocalChatReading(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r5 = r2[4];
      r4 = r5.get;
      r8 = Reflect.apply(r4, r5, [r6]);
      if (r8) {
        r5 = r2[0];
        r4 = r2[1];
        r4 = r4[3];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.isLocalChatDeleted;
        r4 = Reflect.apply(r4, r0, [r6]);
        if (!(r4)) {
          r4 = globalThis;
          r7 = H.globalValue("JSON");
          r5 = r7.stringify;
          r5 = Reflect.apply(r5, r7, [r8]);
          r3[1] = r5;
          r5 = r2[5];
          r7 = r5.get;
          r8 = Reflect.apply(r7, r5, [r6]);
          r1 = null;
          if (!(!(r8 == r1))) {
            r7 = H.globalValue("Promise");
            r4 = r7.resolve;
            r8 = Reflect.apply(r4, r7, []);
          }
          r7 = r8.catch;
          r4 = make25533(r0);
          r7 = Reflect.apply(r7, r8, [r4]);
          r4 = r7.then;
          r2 = r2[2];
          r8 = r2.default;
          r2 = make25534(r3);
          r2 = Reflect.apply(r8, r0, [r2]);
          r2 = Reflect.apply(r4, r7, [r2]);
          r3[2] = r2;
          r4 = r5.set;
          r4 = Reflect.apply(r4, r5, [r6, r2]);
          r4 = r2.finally;
          r3 = make25535(r3);
          r5 = Reflect.apply(r4, r2, [r3]);
          r4 = r5.catch;
          r3 = make25536(r0);
          r3 = Reflect.apply(r4, r5, [r3]);
          return r2;
        }
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r2 = Reflect.apply(r2, r3, []);
      return r2;
    }, env);
  }

  // F14859 · clearLocalChatReading
  function make14859(env) {
    return H.capture(function clearLocalChatReading(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F14860 · _clearLocalChatReading
  function make14860(env) {
    return H.capture(function _clearLocalChatReading() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25537(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F14861 · keyFor
  function make14861(env) {
    return H.capture(function keyFor(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "dsh-local-agent-reading:", [arg1]);
    }, env);
  }

  // F25532
  function make25532(env) {
    return H.capture(function fn25532(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make33240(scope));
    }, env);
  }

  // F25533
  function make25533(env) {
    return H.capture(function fn25533() {
      return void 0;
    }, env);
  }

  // F25534
  function make25534(env) {
    return H.capture(function fn25534() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make33241(scope));
    }, env);
  }

  // F25535
  function make25535(env) {
    return H.capture(function fn25535() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[5];
      r4 = r3.get;
      r2 = r1[0];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[2];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25536
  function make25536(env) {
    return H.capture(function fn25536() {
      return void 0;
    }, env);
  }

  // F25537
  function make25537(env) {
    return H.capture(function fn25537(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33242(scope));
    }, env);
  }

  // F33240 · ?anon_0_
  function make33240(env) {
    return H.capture(function fn33240(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 654; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = null;
              r10 = void 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 620; continue; }
            case 53:
              handler = 592;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r12 === r6) { block = 394; continue; }
              if (r5 === r6) { block = 375; continue; }
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 343; continue; }
              r6 = r1[3];
              r6[1] = r0;
              r13 = r6[1];
              r14 = null;
              if (!r13) { block = 142; continue; }
              r13 = r1[4];
              r13 = r13[7];
              r16 = H.globalValue("JSON");
              r15 = r16.parse;
              r6 = r6[1];
              r6 = Reflect.apply(r15, r16, [r6]);
              r14 = Reflect.apply(r13, r10, [r6]);
            case 142:
              handler = 592;
              r6 = r1[3];
              r13 = r1[4];
              r6[2] = r14;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.isLocalChatDeleted;
              r6 = r6[0];
              r6 = Reflect.apply(r13, r10, [r6]);
              if (r6) { block = 324; continue; }
              r6 = r1[3];
              r13 = r1[4];
              r14 = r13[4];
              r13 = r14.has;
              r6 = r6[0];
              r6 = Reflect.apply(r13, r14, [r6]);
              if (r6) { block = 259; continue; }
              r6 = r1[3];
              r13 = r6[2];
              if (!r13) { block = 259; continue; }
              r13 = r1[4];
              r15 = r13[4];
              r14 = r15.set;
              r13 = r6[0];
              r6 = r6[2];
              r6 = Reflect.apply(r14, r15, [r13, r6]);
            case 259:
              handler = 592;
              r6 = r1[3];
              r13 = r1[4];
              r14 = r13[4];
              r13 = r14.get;
              r6 = r6[0];
              r6 = Reflect.apply(r13, r14, [r6]);
              r1[2] = r6;
              if (!(r6 == r11)) { block = 297; continue; }
              r1[2] = r11;
            case 297:
              handler = 592;
              r13 = r1[2];
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 324:
              handler = 592;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 343:
              handler = 592;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 366:
              handler = 592;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 375:
              handler = 592;
              r1[5] = r12;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 394:
              handler = 592;
              if (r3 === r5) { block = 583; continue; }
              if (r3 === r4) { block = 564; continue; }
              r1[4] = r9;
              r6 = H.scope(null);
              r1[3] = r6;
              r14 = r1[0];
              r6[0] = r14;
              r6[1] = r10;
              r6[2] = r10;
              r13 = r9[4];
              r6 = r13.has;
              r6 = Reflect.apply(r6, r13, [r14]);
              if (r6) { block = 515; continue; }
              r1[5] = r5;
              r6 = r9[3];
              r15 = r6.default;
              r13 = r15.getItem;
              r6 = r9[6];
              r6 = Reflect.apply(r6, r10, [r14]);
              r13 = Reflect.apply(r13, r15, [r6]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 515:
              handler = 592;
              r13 = r9[4];
              r6 = r13.get;
              r6 = Reflect.apply(r6, r13, [r14]);
              r1[1] = r6;
              if (!(r6 == r11)) { block = 541; continue; }
              r1[1] = r11;
            case 541:
              handler = 592;
              r13 = r1[1];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 564:
              handler = 592;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 583:
              handler = 592;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 592:
              handler = -1;
              r6 = caught;
              r13 = r1[5];
              if (r12 === r13) { block = 611; continue; }
              r1[6] = r5;
              block = 53; continue;
            case 611:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 620:
              handler = -1;
              if (r3 === r5) { block = 652; continue; }
              if (r3 === r4) { block = 640; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 640:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 652:
              handler = -1;
              throw r0;
            case 654:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33241 · ?anon_0_
  function make33241(env) {
    return H.capture(function fn33241() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 315; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 278; continue; }
              handler = 267;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 98; continue; }
              r5 = 1;
              if (r3 === r5) { block = 89; continue; }
              if (!(r3 === r4)) { block = 220; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 89:
              handler = 267;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 98:
              handler = 267;
              r5 = 1;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 239; continue; }
              r7 = env.p;
              r8 = r7.p;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[3];
              r12 = void 0;
              r9 = Reflect.apply(r10, r12, [r9]);
              r9 = r9.isLocalChatDeleted;
              r11 = r7[0];
              r9 = Reflect.apply(r9, r12, [r11]);
              if (r9) { block = 220; continue; }
              r9 = r8[3];
              r10 = r9.default;
              r9 = r10.setItem;
              r8 = r8[6];
              r8 = Reflect.apply(r8, r12, [r11]);
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 220:
              handler = 267;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 239:
              handler = 267;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 258:
              handler = 267;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 267:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 278:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 301; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 301:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 313:
              handler = -1;
              throw r0;
            case 315:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33242 · ?anon_0_
  function make33242(env) {
    return H.capture(function fn33242(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 425; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 388; continue; }
              handler = 377;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 227; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 377;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 199; continue; }
              r7 = r1[1];
              r10 = r1[2];
              r8 = r10[3];
              r9 = r8.default;
              r8 = r9.removeItem;
              r11 = r10[6];
              r10 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r11, r7, [r10]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 199:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 218:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 227:
              handler = 377;
              r5 = 1;
              if (r3 === r5) { block = 368; continue; }
              if (r3 === r4) { block = 349; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r10 = r7[4];
              r8 = r10.delete;
              r8 = Reflect.apply(r8, r10, [r9]);
              r8 = r7[5];
              r7 = r8.get;
              r10 = Reflect.apply(r7, r8, [r9]);
              r7 = null;
              r9 = r10 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r9) { block = 322; continue; }
              r9 = r10.catch;
              r8 = make37144(r8);
              r7 = Reflect.apply(r9, r10, [r8]);
            case 322:
              handler = 377;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 349:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 368:
              handler = 377;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 377:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 388:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 411; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 411:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 423:
              handler = -1;
              throw r0;
            case 425:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F37144
  function make37144(env) {
    return H.capture(function fn37144() {
      return void 0;
    }, env);
  }

  return make2118(void 0);
};
