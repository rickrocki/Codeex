// Metro 2683 · useLocalChatReading
module.exports = function(H) {
  // F2684
  function make2684(env) {
    return H.capture(function module2683(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useLocalChatReading = make17939(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[3] = imported2;
      return void 0;
    }, env);
  }

  // F17939 · useLocalChatReading
  function make17939(env) {
    return H.capture(function useLocalChatReading(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r8 = env;
      r6 = H.scope(env);
      r10 = arg1;
      r6[0] = r10;
      r9 = arg2;
      r6[1] = r9;
      r13 = arg3;
      r11 = arg4;
      r6[2] = r11;
      r7 = r8[2];
      r12 = r7.useRef;
      r2 = void 0;
      r12 = Reflect.apply(r12, r2, [r13]);
      r6[3] = r12;
      r12.current = r13;
      r12 = r7.useRef;
      r3 = true;
      r12 = Reflect.apply(r12, r2, [r3]);
      r6[4] = r12;
      r12 = r7.useRef;
      r3 = false;
      r12 = Reflect.apply(r12, r2, [r3]);
      r6[5] = r12;
      r12 = r7.useRef;
      r12 = Reflect.apply(r12, r2, [r3]);
      r6[6] = r12;
      r12 = r7.useRef;
      r12 = Reflect.apply(r12, r2, [r3]);
      r6[7] = r12;
      r12 = r7.useRef;
      r12 = Reflect.apply(r12, r2, [r3]);
      r6[8] = r12;
      r12 = r7.useRef;
      r0 = 0;
      r12 = Reflect.apply(r12, r2, [r0]);
      r6[9] = r12;
      r12 = r7.useRef;
      r12 = Reflect.apply(r12, r2, [r0]);
      r6[10] = r12;
      r12 = r7.useRef;
      r12 = Reflect.apply(r12, r2, [r3]);
      r6[11] = r12;
      r12 = r7.useRef;
      r1 = -1;
      r12 = Reflect.apply(r12, r2, [r1]);
      r6[12] = r12;
      r12 = r7.useRef;
      r12 = Reflect.apply(r12, r2, [r3]);
      r6[13] = r12;
      r12 = r7.useRef;
      r13 = r8[0];
      r8 = r8[1];
      r8 = r8[2];
      r8 = Reflect.apply(r13, r2, [r8]);
      r8 = r8.cachedLocalChatReading;
      r8 = Reflect.apply(r8, r2, [r10]);
      r8 = Reflect.apply(r12, r2, [r8]);
      r6[14] = r8;
      r12 = r7.useRef;
      r13 = r8.current;
      r4 = null;
      r5 = r13 == r4;
      r8 = void 0;
      if (!(r5)) {
        r8 = r13.offset;
      }
      if (!(!(r8 == r4))) {
        r8 = 0;
      }
      r8 = Reflect.apply(r12, r2, [r8]);
      r6[15] = r8;
      r8 = r7.useRef;
      r8 = Reflect.apply(r8, r2, [r4]);
      r6[16] = r8;
      r8 = r7.useState;
      r12 = Reflect.apply(r8, r2, [r3]);
      r13 = r12;
      r8 = H.begin(r13);
      r12 = r13;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r14 = r8;
      r3 = r14 === r2;
      r14 = void 0;
      if (!(r3)) {
        r14 = r12;
      }
      r6[17] = r14;
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
        r15 = r8;
        r4 = r15 === r2;
        r12 = void 0;
        r3 = r4;
        if (!(r4)) {
          r12 = r13;
          r3 = r4;
        }
      }
      r6[18] = r12;
      if (!(r3)) {
        H.close(r8, false);
      }
      r13 = r7.useCallback;
      r12 = [];
      r12[0] = r10;
      r8 = make28407(r6);
      r12 = Reflect.apply(r13, r2, [r8, r12]);
      r6[19] = r12;
      r15 = r7.useCallback;
      r13 = [];
      r13[0] = r9;
      r8 = make28408(r6);
      r8 = Reflect.apply(r15, r2, [r8, r13]);
      r6[20] = r8;
      r16 = r7.useEffect;
      r15 = [];
      r15[0] = r10;
      r15[1] = r8;
      r15[2] = r12;
      r13 = make28409(r6);
      r13 = Reflect.apply(r16, r2, [r13, r15]);
      r16 = r7.useEffect;
      r15 = [];
      r15[0] = r12;
      r13 = make28410(r6);
      r13 = Reflect.apply(r16, r2, [r13, r15]);
      r15 = r7.useCallback;
      r13 = [];
      r13[0] = r10;
      r13[1] = r12;
      r12 = make28411(r6);
      r12 = Reflect.apply(r15, r2, [r12, r13]);
      r6[21] = r12;
      r15 = r7.useCallback;
      r13 = [];
      r13[0] = r12;
      r13[1] = r8;
      r12 = make28412(r6);
      r13 = Reflect.apply(r15, r2, [r12, r13]);
      r6[22] = r13;
      r15 = r7.useCallback;
      r12 = [];
      r12[0] = r8;
      r12[1] = r11;
      r12[2] = r9;
      r11 = make28413(r6);
      r11 = Reflect.apply(r15, r2, [r11, r12]);
      r6[23] = r11;
      r15 = r7.useCallback;
      r12 = [];
      r12[0] = r10;
      r12[1] = r9;
      r10 = make28414(r6);
      r10 = Reflect.apply(r15, r2, [r10, r12]);
      r6[24] = r10;
      r15 = r7.useCallback;
      r12 = [];
      r12[0] = r10;
      r12[1] = r9;
      r9 = make28415(r6);
      r9 = Reflect.apply(r15, r2, [r9, r12]);
      r6[25] = r9;
      r16 = r7.useCallback;
      r15 = [];
      r12 = make28416(r6);
      r12 = Reflect.apply(r16, r2, [r12, r15]);
      r6[26] = r12;
      r17 = r7.useCallback;
      r16 = [];
      r16[0] = r8;
      r15 = make28417(r6);
      r15 = Reflect.apply(r17, r2, [r15, r16]);
      r6[27] = r15;
      r17 = r7.useCallback;
      r16 = [];
      r16[0] = r8;
      r8 = make28418(r6);
      r16 = Reflect.apply(r17, r2, [r8, r16]);
      r6[28] = r16;
      r8 = r7.useMemo;
      r7 = [];
      r7[0] = r16;
      r7[1] = r15;
      r7[2] = r14;
      r7[3] = r13;
      r7[4] = r12;
      r7[5] = r11;
      r7[6] = r10;
      r7[7] = r9;
      r6 = make28419(r6);
      r6 = Reflect.apply(r8, r2, [r6, r7]);
      return r6;
    }, env);
  }

  // F28407
  function make28407(env) {
    return H.capture(function fn28407() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[16];
      r3 = r2.current;
      if (r3) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r0 = null;
      r2.current = r0;
      r2 = r1[6];
      r2 = r2.current;
      if (r2) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.persistLocalChatReading;
        r1 = r1[0];
        r3 = Reflect.apply(r2, r0, [r1]);
        r2 = r3.catch;
        r1 = make34797(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28408
  function make28408(env) {
    return H.capture(function fn28408() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r8 = r7[7];
            r8 = r8.current;
            if (!r8) { block = 484; continue; }
            r8 = r7[8];
            r8 = r8.current;
            if (!r8) { block = 484; continue; }
            r8 = r7[6];
            r9 = r8.current;
            if (r9) { block = 484; continue; }
            r9 = r7[3];
            r9 = r9.current;
            r0 = 0;
            if (r9 === r0) { block = 484; continue; }
            r9 = r7[14];
            r12 = r9.current;
            if (!r12) { block = 104; continue; }
            r9 = r12.atBottom;
            if (r9) { block = 104; continue; }
            r9 = r7[10];
            r9 = r9.current;
            if (!(r9 === r0)) { block = 104; continue; }
            r2 = false;
            return r2;
          case 104:
            if (!r12) { block = 240; continue; }
            r9 = r12.atBottom;
            if (r9) { block = 240; continue; }
            r9 = r7[9];
            r11 = r9.current;
            r13 = r12.offset;
            r10 = r7[10];
            r10 = r10.current;
            r10 = r13 + r10;
            if (!(r11 < r10)) { block = 240; continue; }
            r10 = r7[13];
            r10 = r10.current;
            if (r10) { block = 240; continue; }
            r10 = r7[12];
            r13 = r10.current;
            r11 = r9.current;
            if (r13 === r11) { block = 236; continue; }
            r9 = r9.current;
            r10.current = r9;
            r9 = r7[1];
            r11 = r9.current;
            r2 = null;
            if (r11 == r2) { block = 236; continue; }
            r10 = r11.scrollToOffset;
            r9 = {offset: null, animated: false};
            r13 = r12.offset;
            r9.offset = r13;
            r9 = Reflect.apply(r10, r11, [r9]);
          case 236:
            r2 = false;
            return r2;
          case 240:
            r2 = true;
            r8.current = r2;
            r9 = r7[4];
            r5 = null;
            r1 = r12 == r5;
            r4 = void 0;
            r8 = void 0;
            if (r1) { block = 271; continue; }
            r8 = r12.atBottom;
          case 271:
            if (!(r8 == r5)) { block = 277; continue; }
            r8 = true;
          case 277:
            r9.current = r8;
            r8 = r7[5];
            r3 = false;
            if (!r12) { block = 301; continue; }
            r9 = r12.atBottom;
            r3 = !r9;
          case 301:
            r8.current = r3;
            r8 = r7[18];
            r1 = false;
            if (!r12) { block = 325; continue; }
            r9 = r12.atBottom;
            r1 = !r9;
          case 325:
            r8 = Reflect.apply(r8, r4, [r1]);
            if (!r12) { block = 448; continue; }
            r8 = r12.atBottom;
            if (r8) { block = 448; continue; }
            r8 = r7[1];
            r10 = r8.current;
            if (r10 == r5) { block = 482; continue; }
            r9 = r10.scrollToOffset;
            r8 = {offset: null, animated: false};
            r11 = globalThis;
            r14 = H.globalValue("Math");
            r13 = r14.min;
            r12 = r12.offset;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r11 = r7[9];
            r17 = r11.current;
            r11 = r7[10];
            r11 = r11.current;
            r11 = r17 - r11;
            r11 = Reflect.apply(r15, r16, [r0, r11]);
            r11 = Reflect.apply(r13, r14, [r12, r11]);
            r8.offset = r11;
            r8 = Reflect.apply(r9, r10, [r8]);
            block = 482; continue;
          case 448:
            r7 = r7[1];
            r9 = r7.current;
            if (r9 == r5) { block = 482; continue; }
            r8 = r9.scrollToOffset;
            r7 = {offset: 0, animated: false};
            r7 = Reflect.apply(r8, r9, [r7]);
          case 482:
            return r2;
          case 484:
            r2 = false;
            return r2;
        }
      }
    }, env);
  }

  // F28409
  function make28409(env) {
    return H.capture(function fn28409() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[0];
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r0 = true;
      r1[0] = r0;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[2];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.loadLocalChatReading;
      r4 = Reflect.apply(r2, r0, [r3]);
      r3 = r4.then;
      r2 = make34798(r1);
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = make34799(r1);
      return r1;
    }, env);
  }

  // F28410
  function make28410(env) {
    return H.capture(function fn28410() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[3];
      const get_AppState = value.AppState;
      const get_addEventListener = get_AppState.addEventListener;
      const value2 = make34800(env);
      const value3 = Reflect.apply(get_addEventListener, get_AppState, ["change", value2]);
      scope[0] = value3;
      return make34801(scope);
    }, env);
  }

  // F28411
  function make28411(env) {
    return H.capture(function fn28411(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r7 = arg1;
      r3 = r2[15];
      r3.current = r7;
      r3 = r2[6];
      r3 = r3.current;
      r1 = void 0;
      if (!(r3)) {
        return r1;
      }
      r6 = arg2;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[2];
      r3 = Reflect.apply(r4, r1, [r3]);
      r5 = r3.rememberLocalChatReading;
      r4 = r2[0];
      r3 = {offset: null, atBottom: null};
      r3.offset = r7;
      r3.atBottom = r6;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      r3 = r2[16];
      r4 = r3.current;
      if (r4) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r2 = r2[19];
      r0 = 400;
      r2 = Reflect.apply(r4, r1, [r2, r0]);
      r3.current = r2;
      return r1;
    }, env);
  }

  // F28412
  function make28412(env) {
    return H.capture(function fn28412(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = arg1;
            r7 = r4.nativeEvent;
            r4 = r7.contentOffset;
            r6 = r7.contentSize;
            r7 = r7.layoutMeasurement;
            r8 = r5[10];
            r7 = r7.height;
            r8.current = r7;
            r7 = r5[9];
            r6 = r6.height;
            r7.current = r6;
            r6 = r5[6];
            r6 = r6.current;
            if (r6) { block = 95; continue; }
            r6 = r5[11];
            r6 = r6.current;
            if (r6) { block = 95; continue; }
            r6 = r5[20];
            r1 = void 0;
            r6 = Reflect.apply(r6, r1, []);
            return r1;
          case 95:
            r6 = r4.y;
            r0 = 48;
            r3 = r6 <= r0;
            if (r3) { block = 149; continue; }
            r6 = r5[5];
            r6 = r6.current;
            if (!r6) { block = 184; continue; }
            r6 = r5[4];
            r1 = false;
            r6.current = r1;
            r6 = r5[18];
            r2 = true;
            r1 = void 0;
            r6 = Reflect.apply(r6, r1, [r2]);
            block = 184; continue;
          case 149:
            r6 = r5[4];
            r1 = true;
            r6.current = r1;
            r6 = r5[5];
            r2 = false;
            r6.current = r2;
            r6 = r5[18];
            r1 = void 0;
            r6 = Reflect.apply(r6, r1, [r2]);
          case 184:
            r5 = r5[21];
            r6 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r4 = r4.y;
            r0 = 0;
            r4 = Reflect.apply(r6, r7, [r0, r4]);
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F28413
  function make28413(env) {
    return H.capture(function fn28413(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg2;
            r1 = void 0;
            if (r4 === r1) { block = 22; continue; }
            r3 = r2[9];
            r3.current = r4;
          case 22:
            r3 = r2[8];
            r0 = true;
            r3.current = r0;
            r3 = r2[20];
            r3 = Reflect.apply(r3, r1, []);
            if (r3) { block = 125; continue; }
            r3 = r2[6];
            r3 = r3.current;
            if (!r3) { block = 125; continue; }
            r3 = r2[4];
            r3 = r3.current;
            if (!r3) { block = 76; continue; }
            r3 = r2[2];
            if (r3) { block = 87; continue; }
          case 76:
            r3 = r2[18];
            r3 = Reflect.apply(r3, r1, [r0]);
            block = 123; continue;
          case 87:
            r2 = r2[1];
            r4 = r2.current;
            r0 = null;
            if (r4 == r0) { block = 123; continue; }
            r3 = r4.scrollToOffset;
            r2 = {offset: 0, animated: false};
            r2 = Reflect.apply(r3, r4, [r2]);
          case 123:
            return r1;
          case 125:
            return r1;
        }
      }
    }, env);
  }

  // F28414
  function make28414(env) {
    return H.capture(function fn28414() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[6];
      r0 = true;
      r3.current = r0;
      r3 = r2[7];
      r3.current = r0;
      r3 = r2[4];
      r3.current = r0;
      r3 = r2[5];
      r1 = false;
      r3.current = r1;
      r3 = r2[18];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[2];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.rememberLocalChatReading;
      r4 = r2[0];
      r3 = {offset: null, atBottom: true};
      r6 = r2[15];
      r6 = r6.current;
      r3.offset = r6;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r2 = r2[1];
      r4 = r2.current;
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r4.scrollToOffset;
        r2 = {offset: 0, animated: false};
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F28415
  function make28415(env) {
    return H.capture(function fn28415() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[24];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[1];
      r4 = r2.current;
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r4.scrollToOffset;
        r2 = {offset: 0, animated: true};
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F28416
  function make28416(env) {
    return H.capture(function fn28416() {
      const value = env[11];
      value.current = true;
      const value2 = env[6];
      value2.current = true;
      const value3 = env[7];
      value3.current = true;
      const value4 = env[4];
      value4.current = false;
      const value5 = env[5];
      value5.current = true;
      return void 0;
    }, env);
  }

  // F28417
  function make28417(env) {
    return H.capture(function fn28417(arg1) {
      const value = env[10];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      value.current = get_height;
      const value2 = env[20];
      value2();
      return void 0;
    }, env);
  }

  // F28418
  function make28418(env) {
    return H.capture(function fn28418() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[3];
      r3 = r3.current;
      r0 = 0;
      if (!(!(r3 > r0))) {
        r3 = r2[13];
        r1 = true;
        r3.current = r1;
        r2 = r2[20];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28419
  function make28419(env) {
    return H.capture(function fn28419() {
      const value = {handleEndReached: null, handleLayout: null, followingRef: null, userAwayRef: null, showJump: null, setShowJump: null, handleScroll: null, handleScrollBeginDrag: null, handleContentSizeChange: null, stickToBottomNow: null, scrollToBottom: null};
      const value2 = env[28];
      value.handleEndReached = value2;
      const value3 = env[27];
      value.handleLayout = value3;
      const value4 = env[4];
      value.followingRef = value4;
      const value5 = env[5];
      value.userAwayRef = value5;
      const value6 = env[17];
      value.showJump = value6;
      const value7 = env[18];
      value.setShowJump = value7;
      const value8 = env[22];
      value.handleScroll = value8;
      const value9 = env[26];
      value.handleScrollBeginDrag = value9;
      const value10 = env[23];
      value.handleContentSizeChange = value10;
      const value11 = env[24];
      value.stickToBottomNow = value11;
      const value12 = env[25];
      value.scrollToBottom = value12;
      return value;
    }, env);
  }

  // F34797
  function make34797(env) {
    return H.capture(function fn34797() {
      return void 0;
    }, env);
  }

  // F34798
  function make34798(env) {
    return H.capture(function fn34798(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = r4[0];
      if (r1) {
        r4 = env.p;
        r5 = r4[11];
        r5 = r5.current;
        if (!(r5)) {
          r7 = arg1;
          r5 = r4[14];
          r5.current = r7;
          r6 = r4[15];
          r2 = null;
          r3 = r7 == r2;
          r1 = void 0;
          r5 = void 0;
          if (!(r3)) {
            r5 = r7.offset;
          }
          if (!(!(r5 == r2))) {
            r5 = 0;
          }
          r6.current = r5;
          r5 = r4[7];
          r2 = true;
          r5.current = r2;
          r4 = r4[20];
          r4 = Reflect.apply(r4, r1, []);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34799
  function make34799(env) {
    return H.capture(function fn34799() {
      env[0] = false;
      const get_p = env.p;
      const value = get_p[19];
      value();
      return void 0;
    }, env);
  }

  // F34800
  function make34800(env) {
    return H.capture(function fn34800(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = "active";
      r1 = arg1;
      if (!(r1 === r2)) {
        r1 = env;
        r1 = r1[19];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34801
  function make34801(env) {
    return H.capture(function fn34801() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  return make2684(void 0);
};
