// Metro 2364 · SessionTrailingText
module.exports = function(H) {
  // F2365
  function make2365(env) {
    return H.capture(function module2364(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make16403(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SessionTrailingText = void 0;
      exports.stallTextFor = make16402(scope);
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
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      scope[5] = 60000;
      scope[6] = make16404(scope);
      scope[7] = make16405(scope);
      const get_default3 = value4.default;
      const get_memo = get_default3.memo;
      const fn_SessionTrailingText = make16406(scope);
      const value9 = Reflect.apply(get_memo, get_default3, [fn_SessionTrailingText]);
      exports.SessionTrailingText = value9;
      return void 0;
    }, env);
  }

  // F16402 · stallTextFor
  function make16402(env) {
    return H.capture(function stallTextFor(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r1 = arg1;
      r4 = arg2;
      r3 = arg3;
      r5 = r2[0];
      r2 = r2[1];
      r6 = r2[4];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r7 = r6.sessionStallKind;
      r6 = {};
      r11 = r6;
      r10 = r1;
      r8 = H.spread(r11, r10);
      H.own(r6, "now", r4);
      r7 = Reflect.apply(r7, r0, [r6]);
      r6 = "quiet";
      if (!(r7 === r6)) {
        r6 = "unreachable";
        if (!(r7 === r6)) {
          r6 = "";
          return r6;
        }
        r6 = "drawer.stall.unreachable";
        r6 = Reflect.apply(r3, r0, [r6]);
        return r6;
      }
      r2 = r2[5];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.relativeTimeLabel;
      r1 = r1.lastActivityAt;
      r1 = Reflect.apply(r2, r0, [r1, r4, r3]);
      return r1;
    }, env);
  }

  // F16403 · _temp
  function make16403(env) {
    return H.capture(function _temp() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      return Reflect.apply(get_now, global_Date, []);
    }, env);
  }

  // F16404 · SessionTrailingTextInner
  function make16404(env) {
    return H.capture(function SessionTrailingTextInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r21 = r6[0];
            r20 = r6[1];
            r7 = r20[6];
            r2 = void 0;
            r7 = Reflect.apply(r21, r2, [r7]);
            r7 = r7.c;
            r0 = 23;
            r7 = Reflect.apply(r7, r2, [r0]);
            r14 = r5.running;
            r18 = r5.deviceOnline;
            r16 = r5.listStale;
            r13 = r5.lastActivityAt;
            r17 = r5.lastSyncedAt;
            r12 = r5.renderTimeLabel;
            r10 = r5.color;
            r9 = r5.style;
            r22 = r5.frozen;
            r5 = r20[7];
            r5 = Reflect.apply(r21, r2, [r5]);
            r5 = r5.useT;
            r8 = Reflect.apply(r5, r2, []);
            r5 = r20[8];
            r5 = Reflect.apply(r21, r2, [r5]);
            r5 = r5.usePageVisible;
            r5 = Reflect.apply(r5, r2, []);
            r11 = r6[2];
            r19 = r11.default;
            r15 = r19.useState;
            r11 = r6[8];
            r15 = Reflect.apply(r15, r19, [r11]);
            r11 = r15;
            r19 = H.begin(r11);
            r15 = r11;
            step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
            r15 = r19;
            r3 = r15 === r2;
            r15 = void 0;
            if (r3) { block = 177; continue; }
            r15 = r23;
          case 177:
            r23 = void 0;
            if (r3) { block = 207; continue; }
            step = H.next(r19); if (step) { r11 = step.value; } else { r19 = r11 = void 0; };
            r24 = r19;
            r4 = r24 === r2;
            r23 = void 0;
            r3 = r4;
            if (r4) { block = 207; continue; }
            r23 = r11;
            r3 = r4;
          case 207:
            r11 = H.scope(null);
            r11[0] = r23;
            if (r3) { block = 223; continue; }
            H.close(r19, false);
          case 223:
            r23 = r7[0];
            r19 = globalThis;
            r25 = H.globalValue("Symbol");
            r24 = r25.for;
            r19 = "react.memo_cache_sentinel";
            r19 = Reflect.apply(r24, r25, [r19]);
            if (r23 === r19) { block = 259; continue; }
            r19 = r7[0];
            block = 273; continue;
          case 259:
            r11 = make26944(r11);
            r0 = 0;
            r7[r0] = r11;
            r19 = r11;
          case 273:
            r11 = r20[9];
            r11 = Reflect.apply(r21, r2, [r11]);
            r11 = r11.useAppInterval;
            r0 = 0;
            r3 = 0;
            if (!r14) { block = 309; continue; }
            r3 = 0;
            if (r22) { block = 309; continue; }
            r3 = 0;
            if (!r5) { block = 309; continue; }
            r3 = r6[5];
          case 309:
            r5 = "drawer-stall";
            r5 = Reflect.apply(r11, r2, [r3, r19, r5]);
            r5 = r7[1];
            if (!(r5 === r18)) { block = 387; continue; }
            r5 = r7[2];
            if (!(r5 === r13)) { block = 387; continue; }
            r5 = r7[3];
            if (!(r5 === r17)) { block = 387; continue; }
            r5 = r7[4];
            if (!(r5 === r16)) { block = 387; continue; }
            r5 = r7[5];
            if (!(r5 === r15)) { block = 387; continue; }
            r5 = r7[6];
            if (!(r5 === r14)) { block = 387; continue; }
            r5 = r7[7];
            if (!(r5 === r8)) { block = 387; continue; }
            r11 = r7[8];
            block = 577; continue;
          case 387:
            r19 = {running: null, deviceOnline: null, listStale: null, lastActivityAt: null, lastSyncedAt: null};
            r19.running = r14;
            r19.deviceOnline = r18;
            r19.listStale = r16;
            r19.lastActivityAt = r13;
            r19.lastSyncedAt = r17;
            r5 = r20[4];
            r5 = Reflect.apply(r21, r2, [r5]);
            r22 = r5.sessionStallKind;
            r5 = {};
            r28 = r5;
            r27 = r19;
            r23 = H.spread(r28, r27);
            H.own(r5, "now", r15);
            r23 = Reflect.apply(r22, r2, [r5]);
            r5 = "quiet";
            if (r23 === r5) { block = 490; continue; }
            r5 = "";
            r22 = "unreachable";
            if (!(r23 === r22)) { block = 518; continue; }
            r22 = "drawer.stall.unreachable";
            r5 = Reflect.apply(r8, r2, [r22]);
            block = 518; continue;
          case 490:
            r20 = r20[5];
            r20 = Reflect.apply(r21, r2, [r20]);
            r20 = r20.relativeTimeLabel;
            r19 = r19.lastActivityAt;
            r5 = Reflect.apply(r20, r2, [r19, r15, r8]);
          case 518:
            r1 = 1;
            r7[r1] = r18;
            r1 = 2;
            r7[r1] = r13;
            r1 = 3;
            r7[r1] = r17;
            r1 = 4;
            r7[r1] = r16;
            r1 = 5;
            r7[r1] = r15;
            r1 = 6;
            r7[r1] = r14;
            r1 = 7;
            r7[r1] = r8;
            r1 = 8;
            r7[r1] = r5;
            r11 = r5;
          case 577:
            r5 = r7[9];
            if (!(r5 === r10)) { block = 591; continue; }
            r8 = r7[10];
            block = 618; continue;
          case 591:
            r5 = {color: null};
            r5.color = r10;
            r1 = 9;
            r7[r1] = r10;
            r1 = 10;
            r7[r1] = r5;
            r8 = r5;
          case 618:
            r5 = r7[11];
            if (!(r5 === r9)) { block = 640; continue; }
            r5 = r7[12];
            if (!(r5 === r8)) { block = 640; continue; }
            r10 = r7[13];
            block = 676; continue;
          case 640:
            r5 = [];
            r5[0] = r9;
            r5[1] = r8;
            r1 = 11;
            r7[r1] = r9;
            r1 = 12;
            r7[r1] = r8;
            r1 = 13;
            r7[r1] = r5;
            r10 = r5;
          case 676:
            r5 = r11.length;
            r3 = r5 > r0;
            r9 = r11;
            if (r11) { block = 693; continue; }
            r9 = void 0;
          case 693:
            r5 = r7[14];
            if (!(r5 === r13)) { block = 723; continue; }
            r5 = r7[15];
            if (!(r5 === r12)) { block = 723; continue; }
            r5 = r7[16];
            if (!(r5 === r11)) { block = 723; continue; }
            r8 = r7[17];
            block = 765; continue;
          case 723:
            r5 = r11;
            if (r5) { block = 734; continue; }
            r5 = Reflect.apply(r12, r2, [r13]);
          case 734:
            r0 = 14;
            r7[r0] = r13;
            r0 = 15;
            r7[r0] = r12;
            r0 = 16;
            r7[r0] = r11;
            r0 = 17;
            r7[r0] = r5;
            r8 = r5;
          case 765:
            r5 = r7[18];
            if (!(r5 === r10)) { block = 803; continue; }
            r5 = r7[19];
            if (!(r5 === r3)) { block = 803; continue; }
            r5 = r7[20];
            if (!(r5 === r9)) { block = 803; continue; }
            r5 = r7[21];
            if (!(r5 === r8)) { block = 803; continue; }
            r5 = r7[22];
            block = 891; continue;
          case 803:
            r11 = r6[4];
            r12 = r11.jsx;
            r6 = r6[3];
            r11 = r6.default;
            r6 = {style: null, numberOfLines: 1, accessible: null, accessibilityLabel: null, children: null};
            r6.style = r10;
            r6.accessible = r3;
            r6.accessibilityLabel = r9;
            r6.children = r8;
            r6 = Reflect.apply(r12, r2, [r11, r6]);
            r0 = 18;
            r7[r0] = r10;
            r0 = 19;
            r7[r0] = r3;
            r0 = 20;
            r7[r0] = r9;
            r0 = 21;
            r7[r0] = r8;
            r0 = 22;
            r7[r0] = r6;
            r5 = r6;
          case 891:
            return r5;
        }
      }
    }, env);
  }

  // F16405 · SessionTrailingTextRunning
  function make16405(env) {
    return H.capture(function SessionTrailingTextRunning(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r6 = r3[0];
            r2 = r3[1];
            r4 = r2[6];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r2 = r2[10];
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.useStreamFrozen;
            r6 = Reflect.apply(r2, r1, []);
            r2 = r4[0];
            if (!(r2 === r6)) { block = 79; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 79; continue; }
            r2 = r4[2];
            block = 139; continue;
          case 79:
            r7 = r3[4];
            r8 = r7.jsx;
            r7 = r3[6];
            r3 = {};
            r11 = r3;
            r10 = r5;
            r9 = H.spread(r11, r10);
            H.own(r3, "frozen", r6);
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 139:
            return r2;
        }
      }
    }, env);
  }

  // F16406 · SessionTrailingText
  function make16406(env) {
    return H.capture(function SessionTrailingText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r6 = arg1;
      r4 = r7[0];
      r3 = r7[1];
      r3 = r3[6];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 2;
      r5 = Reflect.apply(r3, r1, [r0]);
      r3 = r5[0];
      if (!(!(r3 === r6))) {
        r3 = r5[1];
      } else {
        r4 = r6.running;
        r8 = r7[4];
        r9 = r8.jsx;
        if (!(r4)) {
          r8 = r7[6];
          r4 = {};
          r12 = r4;
          r11 = r6;
          r10 = H.spread(r12, r11);
          r2 = false;
          H.own(r4, "frozen", r2);
          r4 = Reflect.apply(r9, r1, [r8, r4]);
        } else {
          r8 = r7[7];
          r7 = {};
          r12 = r7;
          r11 = r6;
          r10 = H.spread(r12, r11);
          r4 = Reflect.apply(r9, r1, [r8, r7]);
        }
        r0 = 0;
        r5[r0] = r6;
        r0 = 1;
        r5[r0] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F26944 · t1
  function make26944(env) {
    return H.capture(function t1() {
      const value = env[0];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      return value(value2);
    }, env);
  }

  return make2365(void 0);
};
