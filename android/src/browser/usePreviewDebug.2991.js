// Metro 2991 · usePreviewDebug
module.exports = function(H) {
  // F2992
  function make2992(env) {
    return H.capture(function module2991(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.usePreviewDebug = make19115(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F19115 · usePreviewDebug
  function make19115(env) {
    return H.capture(function usePreviewDebug(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r6 = H.scope(env);
            r7 = arg1;
            r6[0] = r7;
            r15 = arg2;
            r6[1] = r15;
            r16 = arg3;
            r6[2] = r16;
            r14 = arg4;
            r6[3] = r14;
            r17 = r9[0];
            r12 = r9[1];
            r8 = r12[1];
            r1 = void 0;
            r8 = Reflect.apply(r17, r1, [r8]);
            r8 = r8.c;
            r0 = 25;
            r8 = Reflect.apply(r8, r1, [r0]);
            r9 = r9[2];
            r10 = r9.useState;
            r4 = false;
            r11 = Reflect.apply(r10, r1, [r4]);
            r18 = r11;
            r10 = H.begin(r18);
            r11 = r18;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r13 = r10;
            r3 = r13 === r1;
            r13 = void 0;
            if (r3) { block = 110; continue; }
            r13 = r11;
          case 110:
            r11 = void 0;
            if (r3) { block = 140; continue; }
            step = H.next(r10); if (step) { r18 = step.value; } else { r10 = r18 = void 0; };
            r19 = r10;
            r2 = r19 === r1;
            r11 = void 0;
            r3 = r2;
            if (r2) { block = 140; continue; }
            r11 = r18;
            r3 = r2;
          case 140:
            r6[4] = r11;
            if (r3) { block = 150; continue; }
            H.close(r10, false);
          case 150:
            r10 = r9.useRef;
            r10 = Reflect.apply(r10, r1, [r4]);
            r6[5] = r10;
            r10 = r9.useState;
            r3 = true;
            r11 = Reflect.apply(r10, r1, [r3]);
            r19 = r11;
            r10 = H.begin(r19);
            r11 = r19;
            step = H.next(r10); if (step) { r18 = step.value; } else { r10 = r18 = void 0; };
            r11 = r10;
            r2 = r11 === r1;
            r11 = void 0;
            if (r2) { block = 204; continue; }
            r11 = r18;
          case 204:
            r18 = void 0;
            if (r2) { block = 234; continue; }
            step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
            r20 = r10;
            r5 = r20 === r1;
            r18 = void 0;
            r2 = r5;
            if (r5) { block = 234; continue; }
            r18 = r19;
            r2 = r5;
          case 234:
            r6[6] = r18;
            if (r2) { block = 244; continue; }
            H.close(r10, false);
          case 244:
            r9 = r9.useRef;
            r9 = Reflect.apply(r9, r1, [r3]);
            r6[7] = r9;
            r9 = r8[0];
            if (!(r9 === r13)) { block = 296; continue; }
            r9 = r8[1];
            if (!(r9 === r11)) { block = 296; continue; }
            r9 = r8[2];
            if (!(r9 === r16)) { block = 296; continue; }
            r9 = r8[3];
            if (!(r9 === r15)) { block = 296; continue; }
            r10 = r8[4];
            block = 372; continue;
          case 296:
            r9 = "";
            if (!r13) { block = 335; continue; }
            r12 = r12[2];
            r12 = Reflect.apply(r17, r1, [r12]);
            r12 = r12.previewErudaOnScript;
            r25 = void 0;
            r24 = r15;
            r23 = r16;
            r22 = false;
            r21 = r11;
            r9 = Reflect.apply(r12, r25, [r24, r23, r22, r21]);
          case 335:
            r0 = 0;
            r8[r0] = r13;
            r0 = 1;
            r8[r0] = r11;
            r0 = 2;
            r8[r0] = r16;
            r0 = 3;
            r8[r0] = r15;
            r0 = 4;
            r8[r0] = r9;
            r10 = r9;
          case 372:
            r9 = r8[5];
            if (!(r9 === r16)) { block = 402; continue; }
            r9 = r8[6];
            if (!(r9 === r15)) { block = 402; continue; }
            r9 = r8[7];
            if (!(r9 === r7)) { block = 402; continue; }
            r9 = r8[8];
            block = 438; continue;
          case 402:
            r11 = make30136(r6);
            r0 = 5;
            r8[r0] = r16;
            r0 = 6;
            r8[r0] = r15;
            r0 = 7;
            r8[r0] = r7;
            r0 = 8;
            r8[r0] = r11;
            r9 = r11;
          case 438:
            r11 = r8[9];
            if (!(r11 === r14)) { block = 460; continue; }
            r11 = r8[10];
            if (!(r11 === r7)) { block = 460; continue; }
            r12 = r8[11];
            block = 489; continue;
          case 460:
            r11 = make30137(r6);
            r0 = 9;
            r8[r0] = r14;
            r0 = 10;
            r8[r0] = r7;
            r0 = 11;
            r8[r0] = r11;
            r12 = r11;
          case 489:
            r11 = r8[12];
            if (!(r11 === r16)) { block = 519; continue; }
            r11 = r8[13];
            if (!(r11 === r15)) { block = 519; continue; }
            r11 = r8[14];
            if (!(r11 === r7)) { block = 519; continue; }
            r11 = r8[15];
            block = 555; continue;
          case 519:
            r14 = make30138(r6);
            r0 = 12;
            r8[r0] = r16;
            r0 = 13;
            r8[r0] = r15;
            r0 = 14;
            r8[r0] = r7;
            r0 = 15;
            r8[r0] = r14;
            r11 = r14;
          case 555:
            r14 = r8[16];
            if (!(r14 === r7)) { block = 569; continue; }
            r14 = r8[17];
            block = 591; continue;
          case 569:
            r6 = make30139(r6);
            r0 = 16;
            r8[r0] = r7;
            r0 = 17;
            r8[r0] = r6;
            r14 = r6;
          case 591:
            r6 = r8[18];
            if (!(r6 === r14)) { block = 645; continue; }
            r6 = r8[19];
            if (!(r6 === r13)) { block = 645; continue; }
            r6 = r8[20];
            if (!(r6 === r12)) { block = 645; continue; }
            r6 = r8[21];
            if (!(r6 === r11)) { block = 645; continue; }
            r6 = r8[22];
            if (!(r6 === r10)) { block = 645; continue; }
            r6 = r8[23];
            if (!(r6 === r9)) { block = 645; continue; }
            r6 = r8[24];
            block = 731; continue;
          case 645:
            r7 = {enabled: null, script: null, toggle: null, onMessage: null, restore: null, close: null};
            r7.enabled = r13;
            r7.script = r10;
            r7.toggle = r9;
            r7.onMessage = r12;
            r7.restore = r11;
            r7.close = r14;
            r0 = 18;
            r8[r0] = r14;
            r0 = 19;
            r8[r0] = r13;
            r0 = 20;
            r8[r0] = r12;
            r0 = 21;
            r8[r0] = r11;
            r0 = 22;
            r8[r0] = r10;
            r0 = 23;
            r8[r0] = r9;
            r0 = 24;
            r8[r0] = r7;
            r6 = r7;
          case 731:
            return r6;
        }
      }
    }, env);
  }

  // F30136 · t1
  function make30136(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[5];
      r6 = r3.current;
      r1 = !r6;
      r3.current = r1;
      r3 = r2[4];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[7];
      r1 = true;
      r3.current = r1;
      r3 = r2[6];
      r3 = Reflect.apply(r3, r0, [r1]);
      r3 = r2[0];
      r4 = r3.current;
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r4.injectJavaScript;
        r5 = env.p;
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[2];
        r5 = Reflect.apply(r7, r0, [r5]);
        if (!(r6)) {
          r7 = r5.previewErudaOnScript;
          r6 = r2[1];
          r2 = r2[2];
          r2 = Reflect.apply(r7, r0, [r6, r2]);
        } else {
          r5 = r5.previewErudaOffScript;
          r2 = Reflect.apply(r5, r0, []);
        }
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F30137 · t2
  function make30137(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r3 = void 0;
              handler = 282;
              r4 = arg1;
              r1 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.parse;
              r3 = Reflect.apply(r1, r2, [r4]);
              handler = -1;
              r1 = r3;
              r2 = r1.kind;
              r1 = "preview-debug";
              if (!(r2 === r1)) { block = 280; continue; }
              r1 = env;
              r2 = r1[5];
              r4 = r2.current;
              if (r4) { block = 119; continue; }
              r4 = r1[0];
              r6 = r4.current;
              r4 = null;
              if (r6 == r4) { block = 117; continue; }
              r5 = r6.injectJavaScript;
              r4 = env.p;
              r7 = r4[0];
              r4 = r4[1];
              r4 = r4[2];
              r4 = Reflect.apply(r7, r0, [r4]);
              r4 = r4.previewErudaOffScript;
              r4 = Reflect.apply(r4, r0, []);
              r4 = Reflect.apply(r5, r6, [r4]);
            case 117:
              handler = -1;
              return r0;
            case 119:
              handler = -1;
              r4 = r3;
              r4 = r4.state;
              r5 = "open";
              if (r4 === r5) { block = 153; continue; }
              r4 = r3;
              r6 = r4.state;
              r4 = "minimized";
              if (!(r6 === r4)) { block = 184; continue; }
            case 153:
              handler = -1;
              r4 = r3;
              r4 = r4.state;
              r5 = r4 === r5;
              r4 = r1[7];
              r4.current = r5;
              r4 = r1[6];
              r4 = Reflect.apply(r4, r0, [r5]);
            case 184:
              handler = -1;
              r4 = r3.state;
              r3 = "error";
              if (!(r4 === r3)) { block = 278; continue; }
              r3 = false;
              r2.current = r3;
              r2 = r1[4];
              r2 = Reflect.apply(r2, r0, [r3]);
              r2 = r1[0];
              r4 = r2.current;
              r2 = null;
              if (r4 == r2) { block = 270; continue; }
              r3 = r4.injectJavaScript;
              r2 = env.p;
              r5 = r2[0];
              r2 = r2[1];
              r2 = r2[2];
              r2 = Reflect.apply(r5, r0, [r2]);
              r2 = r2.previewErudaOffScript;
              r2 = Reflect.apply(r2, r0, []);
              r2 = Reflect.apply(r3, r4, [r2]);
            case 270:
              handler = -1;
              r1 = r1[3];
              r1 = Reflect.apply(r1, r0, []);
            case 278:
              handler = -1;
              return r0;
            case 280:
              handler = -1;
              return r0;
            case 282:
              handler = -1;
              r1 = caught;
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

  // F30138 · t3
  function make30138(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[5];
      r3 = r3.current;
      if (r3) {
        r3 = r2[0];
        r4 = r3.current;
        r0 = null;
        if (!(r4 == r0)) {
          r3 = r4.injectJavaScript;
          r5 = env.p;
          r6 = r5[0];
          r5 = r5[1];
          r5 = r5[2];
          r1 = void 0;
          r5 = Reflect.apply(r6, r1, [r5]);
          r7 = r5.previewErudaOnScript;
          r11 = r2[1];
          r10 = r2[2];
          r2 = r2[7];
          r8 = r2.current;
          r9 = false;
          r12 = void 0;
          r2 = Reflect.apply(r7, r12, [r11, r10, r9, r8]);
          r2 = Reflect.apply(r3, r4, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30139 · t4
  function make30139(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[5];
      r1 = false;
      r3.current = r1;
      r3 = r2[4];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = r2[0];
      r4 = r2.current;
      r1 = null;
      if (!(r4 == r1)) {
        r3 = r4.injectJavaScript;
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.previewErudaOffScript;
        r2 = Reflect.apply(r2, r0, []);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  return make2992(void 0);
};
