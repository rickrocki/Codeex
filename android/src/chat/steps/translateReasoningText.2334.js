// Metro 2334 · translateReasoningText
module.exports = function(H) {
  // F2335
  function make2335(env) {
    return H.capture(function module2334(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[7] = make16285(void 0);
      scope[8] = make16286(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.translateReasoningText = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      scope[1] = "https://edge.microsoft.com/translate/translatetext";
      scope[2] = 10000;
      scope[3] = 200;
      scope[4] = 200000;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[5] = value6;
      scope[6] = 0;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const get_default2 = value4.default;
      const value7 = make26799(scope2);
      const value8 = get_default2(value7);
      scope2[0] = value8;
      exports.translateReasoningText = make26800(scope2);
      return void 0;
    }, env);
  }

  // F16285 · abortError
  function make16285(env) {
    return H.capture(function abortError() {
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Reasoning translation aborted"]);
      const value2 = H.isObject(value) ? value : void 0;
      value2.name = "AbortError";
      return value2;
    }, env);
  }

  // F16286 · remember
  function make16286(env) {
    return H.capture(function remember(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = arg1;
            r9 = arg2;
            r5 = r8.length;
            r3 = r9.length;
            r6 = r5 + r3;
            r1 = r4[4];
            if (r6 > r1) { block = 235; continue; }
            r3 = r4[5];
            r5 = r3.get;
            r5 = Reflect.apply(r5, r3, [r8]);
            if (!r5) { block = 68; continue; }
            r7 = r4[6];
            r5 = r5.size;
            r0 = r7 - r5;
            r4[6] = r0;
          case 68:
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r8]);
            r7 = r3.set;
            r5 = {text: null, size: null};
            r5.text = r9;
            r5.size = r6;
            r5 = Reflect.apply(r7, r3, [r8, r5]);
            r5 = r4[6];
            r5 = r5 + r6;
            r4[6] = r5;
            r3 = r3.size;
            r2 = r4[3];
            if (r3 > r2) { block = 136; continue; }
            r3 = r4[6];
            if (!(r3 > r1)) { block = 231; continue; }
          case 136:
            r3 = r4[5];
            r5 = r3.keys;
            r6 = Reflect.apply(r5, r3, []);
            r5 = r6.next;
            r5 = Reflect.apply(r5, r6, []);
            r6 = r5.value;
            r1 = void 0;
            if (r6 === r1) { block = 231; continue; }
            r7 = r4[6];
            r5 = r3.get;
            r5 = Reflect.apply(r5, r3, [r6]);
            r5 = r5.size;
            r0 = r7 - r5;
            r4[6] = r0;
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r6]);
            r3 = r3.size;
            r1 = r4[3];
            if (r3 > r1) { block = 136; continue; }
            r3 = r4[6];
            r1 = r4[4];
            if (r3 > r1) { block = 136; continue; }
          case 231:
            r1 = void 0;
            return r1;
          case 235:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F26799
  function make26799(env) {
    return H.capture(function fn26799(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33902(scope));
    }, env);
  }

  // F26800 · translateReasoningText
  function make26800(env) {
    return H.capture(function translateReasoningText(arg1, arg2, arg3) {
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

  // F33902 · ?anon_0_
  function make33902(env) {
    return H.capture(function fn33902(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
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
              if (r0 === r4) { block = 839; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = env.p;
              r9 = r10.p;
              r8 = "abort";
              if (r14 === r7) { block = 805; continue; }
            case 59:
              handler = 770;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 417; continue; }
              if (r5 === r14) { block = 353; continue; }
              if (r3 === r5) { block = 344; continue; }
              if (r3 === r4) { block = 270; continue; }
              r14 = r1[3];
              r14[7] = r0;
              r14 = r14[2];
              r14 = r14.aborted;
              if (r14) { block = 252; continue; }
              r14 = r1[3];
              r14 = r14[4];
              r14 = r14.signal;
              r14 = r14.aborted;
              if (r14) { block = 252; continue; }
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15.p;
              r17 = r15[8];
              r16 = r14[3];
              r15 = r14[7];
              r15 = Reflect.apply(r17, r12, [r16, r15]);
              r15 = r14[7];
              r1[6] = r13;
              r14 = r1[3];
              r18 = r14[2];
              r17 = r18.removeEventListener;
              r16 = r14[6];
              r16 = Reflect.apply(r17, r18, [r8, r16]);
              r14 = r14[5];
              if (r14 === r12) { block = 233; continue; }
              r14 = r1[3];
              r16 = H.globalValue("clearTimeout");
              r14 = r14[5];
              r14 = Reflect.apply(r16, r12, [r14]);
            case 233:
              handler = 770;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 252:
              handler = 770;
              r14 = r1[4];
              r14 = r14.p;
              r14 = r14[7];
              r14 = Reflect.apply(r14, r12, []);
              throw r14;
            case 270:
              handler = 770;
              r1[6] = r13;
              r14 = r1[3];
              r17 = r14[2];
              r16 = r17.removeEventListener;
              r15 = r14[6];
              r15 = Reflect.apply(r16, r17, [r8, r15]);
              r14 = r14[5];
              if (r14 === r12) { block = 325; continue; }
              r14 = r1[3];
              r15 = H.globalValue("clearTimeout");
              r14 = r14[5];
              r14 = Reflect.apply(r15, r12, [r14]);
            case 325:
              handler = 770;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 344:
              handler = 770;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 353:
              handler = 770;
              r15 = r1[3];
              r14 = r1[5];
              r6 = r14;
              r1[6] = r13;
              r18 = r15[2];
              r17 = r18.removeEventListener;
              r16 = r15[6];
              r16 = Reflect.apply(r17, r18, [r8, r16]);
              r15 = r15[5];
              if (r15 === r12) { block = 415; continue; }
              r15 = r1[3];
              r16 = H.globalValue("clearTimeout");
              r15 = r15[5];
              r15 = Reflect.apply(r16, r12, [r15]);
            case 415:
              handler = 770;
              throw r14;
            case 417:
              handler = 770;
              if (r3 === r5) { block = 761; continue; }
              if (r3 === r4) { block = 742; continue; }
              r1[4] = r10;
              r15 = H.scope(r9);
              r1[3] = r15;
              r18 = r1[0];
              r15[0] = r18;
              r19 = r1[1];
              r15[1] = r19;
              r14 = r1[2];
              r15[2] = r14;
              r15[3] = r12;
              r15[4] = r12;
              r15[5] = r12;
              r15[6] = r12;
              r15[7] = r12;
              r14 = r14.aborted;
              if (r14) { block = 732; continue; }
              r17 = H.globalValue("JSON");
              r16 = r17.stringify;
              r14 = [];
              r14[0] = r19;
              r14[1] = r18;
              r17 = Reflect.apply(r16, r17, [r14]);
              r15[3] = r17;
              r16 = r9[5];
              r14 = r16.get;
              r14 = Reflect.apply(r14, r16, [r17]);
              if (r14) { block = 687; continue; }
              r18 = H.globalValue("AbortController");
              r19 = void 0;
              r25 = r19;
              r18 = Reflect.construct(r18, []);
              r18 = H.isObject(r18) ? r18 : r19;
              r15[4] = r18;
              r18 = make37361(r12);
              r15[6] = r18;
              r19 = H.globalValue("Promise");
              r21 = void 0;
              r24 = make37362(r15);
              r25 = r21;
              r20 = Reflect.construct(r19, [r24]);
              r1[6] = r5;
              r15 = make37363(r15);
              r15 = Reflect.apply(r15, r12, []);
              r19 = H.globalValue("Promise");
              r18 = r19.race;
              r22 = Reflect.apply(r15, r12, []);
              r15 = [];
              r15[0] = r22;
              r20 = H.isObject(r20) ? r20 : r21;
              r15[1] = r20;
              r18 = Reflect.apply(r18, r19, [r15]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r18;
              return r15;
            case 687:
              handler = 770;
              r15 = r16.delete;
              r15 = Reflect.apply(r15, r16, [r17]);
              r15 = r16.set;
              r15 = Reflect.apply(r15, r16, [r17, r14]);
              r15 = r14.text;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 732:
              handler = 770;
              r14 = r9[7];
              r14 = Reflect.apply(r14, r12, []);
              throw r14;
            case 742:
              handler = 770;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 761:
              handler = 770;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 770:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 796; continue; }
              r1[7] = r5;
              block = 59; continue;
            case 796:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 805:
              handler = -1;
              if (r3 === r5) { block = 837; continue; }
              if (r3 === r4) { block = 825; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 825:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 837:
              handler = -1;
              throw r0;
            case 839:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37361 · abort
  function make37361(env) {
    return H.capture(function abort() {
      return void 0;
    }, env);
  }

  // F37362
  function make37362(env) {
    return H.capture(function fn37362(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      env[6] = make38534(scope);
      const value = env[2];
      const get_addEventListener = value.addEventListener;
      const value2 = env[6];
      const value3 = {once: true};
      Reflect.apply(get_addEventListener, value, ["abort", value2, value3]);
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value4 = get_p[2];
      const value5 = make38535(scope);
      const value6 = global_setTimeout(value5, value4);
      env[5] = value6;
      return void 0;
    }, env);
  }

  // F37363
  function make37363(env) {
    return H.capture(function fn37363() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[0];
      const get_default = value.default;
      const value2 = make38536(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38537(scope);
    }, env);
  }

  // F38534 · abort
  function make38534(env) {
    return H.capture(function abort() {
      const get_p = env.p;
      const value = get_p[4];
      const get_abort = value.abort;
      Reflect.apply(get_abort, value, []);
      const value2 = env[0];
      const global_Error = H.globalValue("Error");
      const value3 = Reflect.construct(global_Error, ["Reasoning translation aborted"]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      value4.name = "AbortError";
      value2(value4);
      return void 0;
    }, env);
  }

  // F38535
  function make38535(env) {
    return H.capture(function fn38535() {
      const get_p = env.p;
      const value = get_p[4];
      const get_abort = value.abort;
      Reflect.apply(get_abort, value, []);
      const global_Error = H.globalValue("Error");
      const value2 = Reflect.construct(global_Error, ["Reasoning translation timed out"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value3.name = "TimeoutError";
      const value4 = env[0];
      value4(value3);
      return void 0;
    }, env);
  }

  // F38536
  function make38536(env) {
    return H.capture(function fn38536() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make39044(scope));
    }, env);
  }

  // F38537 · request
  function make38537(env) {
    return H.capture(function request() {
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

  // F39044 · ?anon_0_
  function make39044(env) {
    return H.capture(function fn39044() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 813; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 776; continue; }
              handler = 765;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 518; continue; }
              r5 = 1;
              if (r5 === r7) { block = 355; continue; }
              if (r3 === r5) { block = 346; continue; }
              if (r3 === r4) { block = 327; continue; }
              r8 = r1[0];
              r8[1] = r0;
              r7 = globalThis;
              r10 = H.globalValue("Array");
              r9 = r10.isArray;
              r8 = r8[1];
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = void 0;
              if (!r10) { block = 207; continue; }
              r10 = r1[0];
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r10 = r10[1];
              r14 = r10[0];
              r11 = null;
              r15 = r14 == r11;
              r10 = void 0;
              if (r15) { block = 158; continue; }
              r10 = r14.translations;
            case 158:
              handler = 765;
              r10 = Reflect.apply(r12, r13, [r10]);
              r9 = void 0;
              if (!r10) { block = 207; continue; }
              r10 = r1[0];
              r10 = r10[1];
              r10 = r10[0];
              r10 = r10.translations;
              r10 = r10[0];
              r11 = r10 == r11;
              r8 = void 0;
              if (r11) { block = 204; continue; }
              r8 = r10.text;
            case 204:
              handler = 765;
              r9 = r8;
            case 207:
              handler = 765;
              r8 = r1[0];
              r8[2] = r9;
              r8 = r8[2];
              if (!(typeof r8 === "string")) { block = 298; continue; }
              r8 = r1[1];
              r8 = r8.p;
              r9 = r8[0];
              r8 = r9.trim;
              r8 = Reflect.apply(r8, r9, []);
              if (!r8) { block = 271; continue; }
              r8 = r1[0];
              r9 = r8[2];
              r8 = r9.trim;
              r8 = Reflect.apply(r8, r9, []);
              if (!r8) { block = 298; continue; }
            case 271:
              handler = 765;
              r8 = r1[0];
              r9 = r8[2];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 298:
              handler = 765;
              r9 = H.globalValue("Error");
              r8 = void 0;
              r20 = "Invalid reasoning translation response";
              r21 = r8;
              r7 = Reflect.construct(r9, [r20]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 327:
              handler = 765;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 346:
              handler = 765;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 355:
              handler = 765;
              if (r3 === r5) { block = 509; continue; }
              if (r3 === r4) { block = 490; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r7 = r7[0];
              r8 = r7.ok;
              r7 = r1[0];
              if (r8) { block = 449; continue; }
              r8 = globalThis;
              r10 = H.globalValue("Error");
              r9 = r7[0];
              r11 = r9.status;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "Reasoning translation HTTP ";
              r20 = Reflect.apply(r9, r8, [r11]);
              r9 = void 0;
              r21 = r9;
              r8 = Reflect.construct(r10, [r20]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 449:
              handler = 765;
              r8 = r7[0];
              r7 = r8.json;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 490:
              handler = 765;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 509:
              handler = 765;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 518:
              handler = 765;
              r5 = 1;
              if (r3 === r5) { block = 756; continue; }
              if (r3 === r4) { block = 737; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r10 = void 0;
              r8[0] = r10;
              r8[1] = r10;
              r8[2] = r10;
              r12 = globalThis;
              r9 = H.globalValue("fetch");
              r8 = r7.p.p;
              r16 = r8[1];
              r8 = H.globalValue("encodeURIComponent");
              r11 = r7.p;
              r7 = r11[1];
              r18 = Reflect.apply(r8, r10, [r7]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r17 = "&isEnterpriseClient=false";
              r19 = "?to=";
              r21 = "";
              r20 = r16;
              r8 = Reflect.apply(r14, r21, [r20, r19, r18, r17]);
              r7 = {method: "POST", credentials: "omit", headers: null, body: null, signal: null};
              r13 = {"Content-Type": "application/json"};
              r7.headers = r13;
              r14 = H.globalValue("JSON");
              r13 = r14.stringify;
              r15 = r11[0];
              r12 = [];
              r12[0] = r15;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.body = r12;
              r11 = r11[4];
              r11 = r11.signal;
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 737:
              handler = 765;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 756:
              handler = 765;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 765:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 776:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 811; continue; }
              if (r3 === r4) { block = 799; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 799:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 811:
              handler = -1;
              throw r0;
            case 813:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2335(void 0);
};
