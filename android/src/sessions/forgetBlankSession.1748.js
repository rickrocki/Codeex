// Metro 1748 · forgetBlankSession
module.exports = function(H) {
  // F1749
  function make1749(env) {
    return H.capture(function module1748(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make12018(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BLANK_REAP_GRACE_MS = void 0;
      exports.forgetBlankSession = make12016(scope);
      exports.reapBlankSessions = make12017(scope);
      exports.watchBlankSession = make12015(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      exports.BLANK_REAP_GRACE_MS = 60000;
      scope[1] = 60000;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[2] = value6;
      return void 0;
    }, env);
  }

  // F12015 · watchBlankSession
  function make12015(env) {
    return H.capture(function watchBlankSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = globalThis;
        r2 = H.globalValue("Date");
        r1 = r2.now;
        r4 = Reflect.apply(r1, r2, []);
      }
      r3 = arg1;
      if (r3) {
        r2 = r3.startsWith;
        r1 = "pending-";
        r1 = Reflect.apply(r2, r3, [r1]);
        if (!(r1)) {
          r1 = env;
          r2 = r1[2];
          r1 = r2.has;
          r1 = Reflect.apply(r1, r2, [r3]);
          if (!(r1)) {
            r1 = r2.set;
            r1 = Reflect.apply(r1, r2, [r3, r4]);
          }
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F12016 · forgetBlankSession
  function make12016(env) {
    return H.capture(function forgetBlankSession(arg1) {
      const value = env[2];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F12017 · reapBlankSessions
  function make12017(env) {
    return H.capture(function reapBlankSessions(arg1, arg2, arg3, arg4) {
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

  // F12018 · _reapBlankSessions
  function make12018(env) {
    return H.capture(function _reapBlankSessions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make23507(r4);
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

  // F23507
  function make23507(env) {
    return H.capture(function fn23507(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = arguments[4];
      scope[4] = value;
      scope[13] = 0;
      scope[14] = 0;
      scope[12] = 0;
      const value2 = H.generator(make32173(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F32173 · ?anon_0_
  function make32173(env) {
    return H.capture(function fn32173(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 952; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = globalThis;
              r9 = env.p;
              r8 = 4;
              if (r13 === r7) { block = 918; continue; }
            case 54:
              handler = 870;
              r2 = r4;
              r1[14] = r4;
              r13 = r1[13];
              if (r12 === r13) { block = 719; continue; }
              if (r5 === r13) { block = 167; continue; }
              if (r4 === r13) { block = 147; continue; }
              if (r7 === r13) { block = 137; continue; }
              if (r3 === r5) { block = 128; continue; }
              if (r3 === r4) { block = 98; continue; }
              r1[12] = r5;
              block = 141; continue;
            case 98:
              handler = 870;
              r1[12] = r12;
              r13 = r1[5];
              H.close(r13, false);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 128:
              handler = 870;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 137:
              handler = 870;
              r1[12] = r5;
            case 141:
              handler = 870;
              r1[12] = r12;
              block = 240; continue;
            case 147:
              handler = 870;
              r13 = r1[11];
              r6 = r13;
              r1[12] = r12;
              r14 = r1[5];
              H.close(r14, true);
              throw r13;
            case 167:
              handler = 870;
              if (r3 === r5) { block = 710; continue; }
              if (r3 === r4) { block = 691; continue; }
              r13 = r1[10];
              r13 = r13[2];
              r13 = r13.size;
              if (r13 === r12) { block = 672; continue; }
              r13 = r1[10];
              r19 = r13[2];
              r13 = [];
              r20 = r13;
              r18 = 0;
              r14 = H.append(r20, r19, r18);
              r1[6] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[6] = r14;
              r1[5] = r13;
            case 240:
              handler = 870;
              r14 = r1[6];
              r13 = r1[5];
              step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
              r1[5] = r13;
              if (r13 === r11) { block = 653; continue; }
              r1[12] = r5;
              r1[7] = r14;
              r13 = r14;
              r15 = H.begin(r13);
              r1[7] = r13;
              r1[8] = r11;
              r14 = r15;
              step = H.next(r14); if (step) { r13 = step.value; } else { r14 = r13 = void 0; };
              r17 = r14;
              r14 = r17 === r11;
              if (r14) { block = 306; continue; }
              r1[8] = r13;
            case 306:
              handler = 870;
              r15 = r1[9];
              r13 = r1[8];
              r15[5] = r13;
              r1[8] = r11;
              r13 = r17;
              if (r14) { block = 362; continue; }
              r16 = r1[7];
              r15 = r17;
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r16 = r15 === r11;
              r14 = r16;
              r13 = r15;
              if (r16) { block = 362; continue; }
              r1[8] = r17;
              r14 = r16;
              r13 = r15;
            case 362:
              handler = 870;
              r16 = r1[9];
              r15 = r1[8];
              r16[6] = r15;
              if (r14) { block = 380; continue; }
              H.close(r13, false);
            case 380:
              handler = 870;
              r14 = r1[9];
              r13 = r1[10];
              r15 = r14[4];
              r14 = r14[6];
              r14 = r15 - r14;
              r13 = r13[1];
              if (r14 < r13) { block = 644; continue; }
              r13 = r1[9];
              r15 = r13[0];
              r14 = r13[5];
              r14 = Reflect.apply(r15, r11, [r14]);
              r13[7] = r14;
              r13 = r13[7];
              if (r13 === r11) { block = 609; continue; }
              r13 = r1[9];
              r14 = r13[7];
              if (r14) { block = 485; continue; }
              r14 = r1[10];
              r16 = r14[2];
              r15 = r16.delete;
              r14 = r13[5];
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[12] = r12;
              block = 240; continue;
            case 485:
              handler = 870;
              r15 = r13[2];
              r14 = r15.has;
              r13 = r13[5];
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 600; continue; }
              r13 = r1[9];
              r14 = r13[1];
              r13 = r13[5];
              r13 = Reflect.apply(r14, r11, [r13]);
              if (r13) { block = 600; continue; }
              r13 = r1[9];
              r14 = r1[10];
              r15 = r14[2];
              r14 = r15.delete;
              r13 = r13[5];
              r13 = Reflect.apply(r14, r15, [r13]);
              r13 = r1[9];
              r1[12] = r4;
              r14 = r13[3];
              r13 = r13[5];
              r14 = Reflect.apply(r14, r11, [r13]);
              r1[13] = r8;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 600:
              handler = 870;
              r1[12] = r12;
              block = 240; continue;
            case 609:
              handler = 870;
              r13 = r1[9];
              r14 = r1[10];
              r15 = r14[2];
              r14 = r15.delete;
              r13 = r13[5];
              r13 = Reflect.apply(r14, r15, [r13]);
              r1[12] = r12;
              block = 240; continue;
            case 644:
              handler = 870;
              r1[12] = r12;
              block = 240; continue;
            case 653:
              handler = 870;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 672:
              handler = 870;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 691:
              handler = 870;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 710:
              handler = 870;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 719:
              handler = 870;
              if (r3 === r5) { block = 861; continue; }
              if (r3 === r4) { block = 842; continue; }
              r1[10] = r9;
              r13 = H.scope(null);
              r1[9] = r13;
              r13[4] = r11;
              r14 = r1[0];
              r13[0] = r14;
              r14 = r1[1];
              r13[1] = r14;
              r14 = r1[2];
              r13[2] = r14;
              r14 = r1[3];
              r13[3] = r14;
              r14 = r1[4];
              if (!(r14 === r11)) { block = 803; continue; }
              r16 = H.globalValue("Date");
              r15 = r16.now;
              r14 = Reflect.apply(r15, r16, []);
            case 803:
              handler = 870;
              r13[4] = r14;
              r13[5] = r11;
              r13[6] = r11;
              r13[7] = r11;
              r1[13] = r5;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 842:
              handler = 870;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 861:
              handler = 870;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 870:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[11] = r13;
              r13 = r1[12];
              if (r12 === r13) { block = 909; continue; }
              if (r5 === r13) { block = 900; continue; }
              r1[13] = r7;
              block = 54; continue;
            case 900:
              handler = -1;
              r1[13] = r4;
              block = 54; continue;
            case 909:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 918:
              handler = -1;
              if (r3 === r5) { block = 950; continue; }
              if (r3 === r4) { block = 938; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 938:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 950:
              handler = -1;
              throw r0;
            case 952:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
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

  return make1749(void 0);
};
