// Metro 2934 · ReadAloudButton
module.exports = function(H) {
  // F2935
  function make2935(env) {
    return H.capture(function module2934(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make18856(scope);
      scope[7] = make18857(scope);
      scope[8] = make18858(scope);
      scope[9] = make18859(scope);
      scope[10] = make18861(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ReadAloudButton = make18860(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      return void 0;
    }, env);
  }

  // F18856 · writeWav
  function make18856(env) {
    return H.capture(function writeWav(arg1, arg2) {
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

  // F18857 · _writeWav
  function make18857(env) {
    return H.capture(function _writeWav() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29744(r4);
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

  // F18858 · cleanWav
  function make18858(env) {
    return H.capture(function cleanWav(arg1) {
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

  // F18859 · _cleanWav
  function make18859(env) {
    return H.capture(function _cleanWav() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29745(r4);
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

  // F18860 · ReadAloudButton
  function make18860(env) {
    return H.capture(function ReadAloudButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r15 = H.scope(env);
            r9 = arg1;
            r13 = r7[0];
            r6 = r7[1];
            r8 = r6[9];
            r1 = void 0;
            r8 = Reflect.apply(r13, r1, [r8]);
            r8 = r8.c;
            r0 = 13;
            r8 = Reflect.apply(r8, r1, [r0]);
            r17 = r9.api;
            r15[0] = r17;
            r16 = r9.text;
            r15[1] = r16;
            r9 = r6[10];
            r9 = Reflect.apply(r13, r1, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r1, []);
            r9 = r9.colors;
            r10 = r6[11];
            r10 = Reflect.apply(r13, r1, [r10]);
            r10 = r10.useT;
            r14 = Reflect.apply(r10, r1, []);
            r15[2] = r14;
            r11 = r7[3];
            r10 = r11.useState;
            r5 = null;
            r10 = Reflect.apply(r10, r1, [r5]);
            r19 = r10;
            r12 = H.begin(r19);
            r10 = r19;
            step = H.next(r12); if (step) { r18 = step.value; } else { r12 = r18 = void 0; };
            r10 = r12;
            r2 = r10 === r1;
            r10 = void 0;
            if (r2) { block = 148; continue; }
            r10 = r18;
          case 148:
            r18 = void 0;
            if (r2) { block = 178; continue; }
            step = H.next(r12); if (step) { r19 = step.value; } else { r12 = r19 = void 0; };
            r20 = r12;
            r3 = r20 === r1;
            r18 = void 0;
            r2 = r3;
            if (r3) { block = 178; continue; }
            r18 = r19;
            r2 = r3;
          case 178:
            r15[3] = r18;
            if (r2) { block = 188; continue; }
            H.close(r12, false);
          case 188:
            r12 = r11.useState;
            r2 = false;
            r12 = Reflect.apply(r12, r1, [r2]);
            r20 = r12;
            r18 = H.begin(r20);
            r12 = r20;
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r12 = r18;
            r3 = r12 === r1;
            r12 = void 0;
            if (r3) { block = 228; continue; }
            r12 = r19;
          case 228:
            r19 = void 0;
            if (r3) { block = 258; continue; }
            step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
            r21 = r18;
            r4 = r21 === r1;
            r19 = void 0;
            r3 = r4;
            if (r4) { block = 258; continue; }
            r19 = r20;
            r3 = r4;
          case 258:
            r15[4] = r19;
            if (r3) { block = 268; continue; }
            H.close(r18, false);
          case 268:
            r18 = r11.useRef;
            r18 = Reflect.apply(r18, r1, [r2]);
            r15[5] = r18;
            r18 = r11.useRef;
            r18 = Reflect.apply(r18, r1, [r1]);
            r15[6] = r18;
            r18 = r8[0];
            if (!(r18 === r17)) { block = 314; continue; }
            r20 = r8[1];
            r19 = r8[2];
            block = 353; continue;
          case 314:
            r18 = make29746(r15);
            r21 = [];
            r21[0] = r17;
            r0 = 0;
            r8[r0] = r17;
            r0 = 1;
            r8[r0] = r18;
            r0 = 2;
            r8[r0] = r21;
            r19 = r21;
            r20 = r18;
          case 353:
            r18 = r11.default;
            r11 = r18.useEffect;
            r11 = Reflect.apply(r11, r18, [r20, r19]);
            r11 = r8[3];
            if (!(r11 === r17)) { block = 399; continue; }
            r11 = r8[4];
            if (!(r11 === r14)) { block = 399; continue; }
            r11 = r8[5];
            if (!(r11 === r16)) { block = 399; continue; }
            r11 = r8[6];
            block = 435; continue;
          case 399:
            r15 = make29747(r15);
            r0 = 3;
            r8[r0] = r17;
            r0 = 4;
            r8[r0] = r14;
            r0 = 5;
            r8[r0] = r16;
            r0 = 6;
            r8[r0] = r15;
            r11 = r15;
          case 435:
            r2 = true;
            if (!(r10 === r2)) { block = 653; continue; }
            r10 = "chat.bubble.readAloud";
            r10 = Reflect.apply(r14, r1, [r10]);
            if (r12) { block = 463; continue; }
            r12 = r9.textSecondary;
            block = 468; continue;
          case 463:
            r12 = r9.accent;
          case 468:
            r9 = r8[7];
            if (!(r9 === r12)) { block = 482; continue; }
            r9 = r8[8];
            block = 543; continue;
          case 482:
            r14 = r7[5];
            r14 = r14.jsx;
            r6 = r6[17];
            r6 = Reflect.apply(r13, r1, [r6]);
            r13 = r6.IconAudioOutline16;
            r6 = {size: 16, color: null};
            r6.color = r12;
            r6 = Reflect.apply(r14, r1, [r13, r6]);
            r0 = 7;
            r8[r0] = r12;
            r0 = 8;
            r8[r0] = r6;
            r9 = r6;
          case 543:
            r6 = r8[9];
            if (!(r6 === r11)) { block = 573; continue; }
            r6 = r8[10];
            if (!(r6 === r10)) { block = 573; continue; }
            r6 = r8[11];
            if (!(r6 === r9)) { block = 573; continue; }
            r6 = r8[12];
            block = 651; continue;
          case 573:
            r12 = r7[5];
            r13 = r12.jsx;
            r7 = r7[4];
            r12 = r7.TouchableOpacity;
            r7 = {accessibilityRole: "button", accessibilityLabel: null, hitSlop: 8, onPress: null, children: null};
            r7.accessibilityLabel = r10;
            r7.onPress = r11;
            r7.children = r9;
            r7 = Reflect.apply(r13, r1, [r12, r7]);
            r0 = 9;
            r8[r0] = r11;
            r0 = 10;
            r8[r0] = r10;
            r0 = 11;
            r8[r0] = r9;
            r0 = 12;
            r8[r0] = r7;
            r6 = r7;
          case 651:
            return r6;
          case 653:
            return r5;
        }
      }
    }, env);
  }

  // F18861 · _temp
  function make18861(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arg1;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[12];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.endReadAloudSession;
      r1 = void 0;
      if (!(!(typeof r3 === "number"))) {
        r1 = r3;
      }
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F29744
  function make29744(env) {
    return H.capture(function fn29744(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make35496(scope));
    }, env);
  }

  // F29745
  function make29745(env) {
    return H.capture(function fn29745(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make35497(scope));
    }, env);
  }

  // F29746 · t1
  function make29746(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = H.scope(env);
      r0 = true;
      r2[0] = r0;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r6 = r4[12];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.canReadAloud;
      r6 = Reflect.apply(r6, r0, []);
      if (!(r6)) {
        r6 = r3[3];
        r1 = false;
        r6 = Reflect.apply(r6, r0, [r1]);
        return r0;
      }
      r4 = r4[13];
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.fetchReadAloudCapabilities;
      r3 = r3[0];
      r5 = Reflect.apply(r4, r0, [r3]);
      r4 = r5.then;
      r3 = make35498(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = make35499(r2);
      return r2;
    }, env);
  }

  // F29747 · t3
  function make29747(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[5];
            r4 = r3.current;
            if (r4) { block = 218; continue; }
            r5 = r2[1];
            if (!r5) { block = 37; continue; }
            r4 = r5.trim;
            r4 = Reflect.apply(r4, r5, []);
            if (r4) { block = 41; continue; }
          case 37:
            r0 = void 0;
            return r0;
          case 41:
            r1 = true;
            r3.current = r1;
            r3 = r2[4];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r1]);
            r6 = env.p;
            r4 = r6[0];
            r3 = r6[1];
            r3 = r3[14];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.readAloudText;
            r3 = {transport: null, writeWav: null, playWav: null, cleanWav: null, beginSession: null, endSession: null};
            r7 = r2[0];
            r3.transport = r7;
            r7 = r6[6];
            r3.writeWav = r7;
            r8 = r6[0];
            r7 = r6[1];
            r7 = r7[12];
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.playReadAloudWav;
            r3.playWav = r7;
            r7 = r6[8];
            r3.cleanWav = r7;
            r7 = make35500(r2);
            r3.beginSession = r7;
            r6 = r6[10];
            r3.endSession = r6;
            r5 = Reflect.apply(r4, r0, [r5, r3]);
            r4 = r5.then;
            r3 = make35501(r2);
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.catch;
            r3 = make35502(r2);
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.finally;
            r3 = make35503(r2);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r0;
          case 218:
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[12];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.stopReadAloud;
            r2 = r2[6];
            r2 = r2.current;
            r2 = Reflect.apply(r3, r0, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F35496 · ?anon_0_
  function make35496(env) {
    return H.capture(function fn35496(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 308; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 271; continue; }
              handler = 260;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 131; continue; }
              r5 = 1;
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 103; continue; }
              r5 = r1[2];
              r7 = r0.path;
              r5[0] = r7;
              r7 = r5[0];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 103:
              handler = 260;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 122:
              handler = 260;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 131:
              handler = 260;
              r5 = 1;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[2] = r8;
              r11 = r1[0];
              r10 = r1[1];
              r9 = void 0;
              r8[0] = r9;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.writeCacheFile;
              r7 = "read-aloud.wav";
              r7 = Reflect.apply(r8, r9, [r11, r7, r10]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 232:
              handler = 260;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 251:
              handler = 260;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 260:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 271:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 294; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 294:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 306:
              handler = -1;
              throw r0;
            case 308:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F35497 · ?anon_0_
  function make35497(env) {
    return H.capture(function fn35497(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 387; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 350; continue; }
              handler = 339;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 213; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 339;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 339;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 339;
              if (r3 === r5) { block = 204; continue; }
              if (r3 === r4) { block = 185; continue; }
              r7 = r1[1];
              r8 = r0.unlinkQuietly;
              r7[1] = r8;
              r9 = r7[1];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 185:
              handler = 339;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 204:
              handler = 339;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 213:
              handler = 339;
              r5 = 1;
              if (r3 === r5) { block = 330; continue; }
              if (r3 === r4) { block = 311; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r10 = void 0;
              r8[1] = r10;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[8];
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r7[7];
              r7 = r7.paths;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 311:
              handler = 339;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 330:
              handler = 339;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 339:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 350:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 385; continue; }
              if (r3 === r4) { block = 373; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 373:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 385:
              handler = -1;
              throw r0;
            case 387:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F35498
  function make35498(env) {
    return H.capture(function fn35498(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r1 = arg1;
        r2 = env.p;
        r2 = r2[3];
        r1 = r1.available;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35499
  function make35499(env) {
    return H.capture(function fn35499() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F35500 · beginSession
  function make35500(env) {
    return H.capture(function beginSession() {
      const value = env[6];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[12];
      const value5 = value2(value4);
      const get_beginReadAloudSession = value5.beginReadAloudSession;
      const value6 = get_beginReadAloudSession();
      value.current = value6;
      return value.current;
    }, env);
  }

  // F35501
  function make35501(env) {
    return H.capture(function fn35501(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      r2 = r1.ok;
      if (!(r2)) {
        r2 = r1.superseded;
        if (!(r2)) {
          r4 = env;
          r2 = env.p;
          r5 = r2[0];
          r3 = r2[1];
          r2 = r3[15];
          r0 = void 0;
          r2 = Reflect.apply(r5, r0, [r2]);
          r2 = r2.showToast;
          r6 = r4[2];
          r4 = "chat.bubble.readAloudHint";
          r7 = Reflect.apply(r6, r0, [r4]);
          r4 = " · ";
          r4 = r7 + r4;
          r3 = r3[16];
          r3 = Reflect.apply(r5, r0, [r3]);
          r5 = r3.errMsg;
          r3 = r1.failure;
          if (!(r3)) {
            r3 = "failed";
          }
          r1 = {text: null, tone: "warn"};
          r3 = Reflect.apply(r5, r0, [r3, r6]);
          r3 = r4 + r3;
          r1.text = r3;
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35502
  function make35502(env) {
    return H.capture(function fn35502(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      const value6 = value2[16];
      const value7 = value(value6);
      const get_errMsg = value7.errMsg;
      const value8 = env[2];
      const value9 = get_errMsg(arg1, value8);
      value5.text = value9;
      get_showToast(value5);
      return void 0;
    }, env);
  }

  // F35503
  function make35503(env) {
    return H.capture(function fn35503() {
      const value = env[5];
      value.current = false;
      const value2 = env[4];
      value2(false);
      return void 0;
    }, env);
  }

  return make2935(void 0);
};
