// Metro 2953 · useHomeComposer
module.exports = function(H) {
  // F2954
  function make2954(env) {
    return H.capture(function module2953(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make18995(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HOME_PAGE_KEY = void 0;
      exports.useHomeComposer = make18994(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[3] = imported2;
      exports.HOME_PAGE_KEY = "home-composer";
      scope[4] = "home-composer";
      return void 0;
    }, env);
  }

  // F18994 · useHomeComposer
  function make18994(env) {
    return H.capture(function useHomeComposer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = H.scope(env);
              r1 = arg1;
              r20 = void 0;
              r5 = void 0;
              r6 = void 0;
              r16 = r4[0];
              r14 = r4[1];
              r2 = r14[3];
              r2 = Reflect.apply(r16, r20, [r2]);
              r3 = r2.c;
              r2 = 98;
              r3 = Reflect.apply(r3, r20, [r2]);
              r7 = r1.phoneId;
              r25 = r1.currentDeviceId;
              r0[0] = r25;
              r24 = r1.devices;
              r0[1] = r24;
              r28 = r1.activeChat;
              r0[2] = r28;
              r26 = r1.creating;
              r0[3] = r26;
              r11 = r1.apiFor;
              r0[4] = r11;
              r17 = r1.openSession;
              r0[5] = r17;
              r22 = r1.onPendingSend;
              r0[6] = r22;
              r27 = r1.createSession;
              r0[7] = r27;
              r18 = r1.onError;
              r0[8] = r18;
              r1 = r14[4];
              r1 = Reflect.apply(r16, r20, [r1]);
              r1 = r1.useT;
              r23 = Reflect.apply(r1, r20, []);
              r0[9] = r23;
              r1 = r3[0];
              if (!(r1 === r7)) { block = 177; continue; }
              r13 = r3[1];
              block = 220; continue;
            case 177:
              handler = -1;
              r1 = r14[5];
              r1 = Reflect.apply(r16, r20, [r1]);
              r2 = r1.draftKeyOf;
              r1 = "home-composer";
              r1 = Reflect.apply(r2, r20, [r7, r1]);
              r2 = 0;
              r3[r2] = r7;
              r2 = 1;
              r3[r2] = r1;
              r13 = r1;
            case 220:
              handler = -1;
              r0[10] = r13;
              r1 = r3[2];
              if (!(r1 === r24)) { block = 238; continue; }
              r2 = r3[3];
              block = 275; continue;
            case 238:
              handler = -1;
              r1 = r14[6];
              r1 = Reflect.apply(r16, r20, [r1]);
              r1 = r1.newSessionTargets;
              r1 = Reflect.apply(r1, r20, [r24]);
              r7 = 2;
              r3[r7] = r24;
              r7 = 3;
              r3[r7] = r1;
              r2 = r1;
            case 275:
              handler = -1;
              r1 = r14[7];
              r1 = Reflect.apply(r16, r20, [r1]);
              r1 = r1.useProjectedRows;
              r19 = Reflect.apply(r1, r20, [r2]);
              r0[11] = r19;
              r2 = r4[2];
              r1 = r2.useState;
              r21 = null;
              r7 = Reflect.apply(r1, r20, [r21]);
              r10 = r7;
              r1 = H.begin(r10);
              r7 = r10;
              step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
              r7 = r1;
              r7 = r7 === r20;
              r9 = void 0;
              if (r7) { block = 343; continue; }
              r9 = r8;
            case 343:
              handler = -1;
              r0[12] = r9;
              r8 = void 0;
              if (r7) { block = 377; continue; }
              step = H.next(r1); if (step) { r12 = step.value; } else { r1 = r12 = void 0; };
              r10 = r1;
              r10 = r10 === r20;
              r8 = void 0;
              r7 = r10;
              if (r10) { block = 377; continue; }
              r8 = r12;
              r7 = r10;
            case 377:
              handler = -1;
              r0[13] = r8;
              if (r7) { block = 387; continue; }
              H.close(r1, false);
            case 387:
              handler = -1;
              r1 = r3[4];
              if (!(r1 === r19)) { block = 401; continue; }
              r10 = r3[5];
              block = 438; continue;
            case 401:
              handler = -1;
              r1 = r14[8];
              r1 = Reflect.apply(r16, r20, [r1]);
              r1 = r1.defaultHomeTarget;
              r1 = Reflect.apply(r1, r20, [r19]);
              r7 = 4;
              r3[r7] = r19;
              r7 = 5;
              r3[r7] = r1;
              r10 = r1;
            case 438:
              handler = -1;
              r10 = require('./recentWorkspaces').useInitialWorkspace(env[2], env[0], r25, r19, r10);
              r1 = r3[6];
              if (!(r1 === r10)) { block = 468; continue; }
              r1 = r3[7];
              if (!(r1 === r9)) { block = 468; continue; }
              r1 = r3[8];
              if (!(r1 === r19)) { block = 468; continue; }
              r1 = r3[9];
              block = 526; continue;
            case 468:
              handler = -1;
              r7 = void 0;
              if (!r9) { block = 488; continue; }
              r12 = r19.find;
              r8 = make29855(r0);
              r7 = Reflect.apply(r12, r19, [r8]);
            case 488:
              handler = -1;
              if (!(r7 == r21)) { block = 495; continue; }
              r7 = r10;
            case 495:
              handler = -1;
              r8 = 6;
              r3[r8] = r10;
              r8 = 7;
              r3[r8] = r9;
              r8 = 8;
              r3[r8] = r19;
              r8 = 9;
              r3[r8] = r7;
              r1 = r7;
            case 526:
              handler = -1;
              r0[14] = r1;
              // r0 is reused for memo comparisons before the return object is built.
              var composerScope = r0;
              r7 = r2.useRef;
              r7 = Reflect.apply(r7, r20, [r21]);
              r0[15] = r7;
              r8 = r2.useState;
              r7 = false;
              r7 = Reflect.apply(r8, r20, [r7]);
              r12 = r7;
              r8 = H.begin(r12);
              r7 = r12;
              step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
              r7 = r8;
              r9 = r7 === r20;
              r7 = void 0;
              if (r9) { block = 584; continue; }
              r7 = r10;
            case 584:
              handler = -1;
              r10 = void 0;
              if (r9) { block = 614; continue; }
              step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
              r12 = r8;
              r12 = r12 === r20;
              r10 = void 0;
              r9 = r12;
              if (r12) { block = 614; continue; }
              r10 = r15;
              r9 = r12;
            case 614:
              handler = -1;
              r0[16] = r10;
              if (r9) { block = 624; continue; }
              H.close(r8, false);
            case 624:
              handler = -1;
              r8 = r3[10];
              if (!(r8 === r13)) { block = 638; continue; }
              r12 = r3[11];
              block = 660; continue;
            case 638:
              handler = -1;
              r8 = make29856(r0);
              r9 = 10;
              r3[r9] = r13;
              r9 = 11;
              r3[r9] = r8;
              r12 = r8;
            case 660:
              handler = -1;
              r8 = r3[12];
              if (!(r8 === r13)) { block = 678; continue; }
              r10 = r3[13];
              r9 = r3[14];
              block = 718; continue;
            case 678:
              handler = -1;
              r8 = make29857(r0);
              r15 = [];
              r15[0] = r13;
              r29 = 12;
              r3[r29] = r13;
              r29 = 13;
              r3[r29] = r8;
              r29 = 14;
              r3[r29] = r15;
              r9 = r15;
              r10 = r8;
            case 718:
              handler = -1;
              r8 = r2.useEffect;
              r8 = Reflect.apply(r8, r20, [r10, r9]);
              r8 = r3[15];
              if (!(r8 === r11)) { block = 743; continue; }
              r29 = r3[16];
              block = 765; continue;
            case 743:
              handler = -1;
              r8 = make29858(r0);
              r9 = 15;
              r3[r9] = r11;
              r9 = 16;
              r3[r9] = r8;
              r29 = r8;
            case 765:
              handler = -1;
              r0[17] = r29;
              r8 = r3[17];
              if (!(r8 === r11)) { block = 831; continue; }
              r8 = r3[18];
              if (!(r8 === r13)) { block = 831; continue; }
              r8 = r3[19];
              if (!(r8 === r29)) { block = 831; continue; }
              r8 = r3[20];
              if (!(r8 === r18)) { block = 831; continue; }
              r8 = r3[21];
              if (!(r8 === r17)) { block = 831; continue; }
              r8 = r3[22];
              if (!(r8 === r23)) { block = 831; continue; }
              r8 = r3[23];
              if (!(r8 === r1)) { block = 831; continue; }
              r10 = r3[24];
              block = 895; continue;
            case 831:
              handler = -1;
              r8 = make29859(r0);
              r9 = 17;
              r3[r9] = r11;
              r9 = 18;
              r3[r9] = r13;
              r9 = 19;
              r3[r9] = r29;
              r9 = 20;
              r3[r9] = r18;
              r9 = 21;
              r3[r9] = r17;
              r9 = 22;
              r3[r9] = r23;
              r9 = 23;
              r3[r9] = r1;
              r9 = 24;
              r3[r9] = r8;
              r10 = r8;
            case 895:
              handler = -1;
              r8 = r3[25];
              if (!(r8 === r11)) { block = 957; continue; }
              r8 = r3[26];
              if (!(r8 === r13)) { block = 957; continue; }
              r8 = r3[27];
              if (!(r8 === r29)) { block = 957; continue; }
              r8 = r3[28];
              if (!(r8 === r18)) { block = 957; continue; }
              r8 = r3[29];
              if (!(r8 === r17)) { block = 957; continue; }
              r8 = r3[30];
              if (!(r8 === r23)) { block = 957; continue; }
              r8 = r3[31];
              if (!(r8 === r1)) { block = 957; continue; }
              r9 = r3[32];
              block = 1021; continue;
            case 957:
              handler = -1;
              r8 = make29860(r0);
              r15 = 25;
              r3[r15] = r11;
              r15 = 26;
              r3[r15] = r13;
              r15 = 27;
              r3[r15] = r29;
              r15 = 28;
              r3[r15] = r18;
              r15 = 29;
              r3[r15] = r17;
              r15 = 30;
              r3[r15] = r23;
              r15 = 31;
              r3[r15] = r1;
              r15 = 32;
              r3[r15] = r8;
              r9 = r8;
            case 1021:
              handler = -1;
              r8 = r3[33];
              if (!(r8 === r28)) { block = 1059; continue; }
              r8 = r3[34];
              if (!(r8 === r27)) { block = 1059; continue; }
              r8 = r3[35];
              if (!(r8 === r26)) { block = 1059; continue; }
              r8 = r3[36];
              if (!(r8 === r22)) { block = 1059; continue; }
              r15 = r3[37];
              block = 1102; continue;
            case 1059:
              handler = -1;
              r8 = make29861(r0);
              r17 = 33;
              r3[r17] = r28;
              r17 = 34;
              r3[r17] = r27;
              r17 = 35;
              r3[r17] = r26;
              r17 = 36;
              r3[r17] = r22;
              r17 = 37;
              r3[r17] = r8;
              r15 = r8;
            case 1102:
              handler = -1;
              r8 = r3[38];
              if (!(r8 === r28)) { block = 1148; continue; }
              r8 = r3[39];
              if (!(r8 === r27)) { block = 1148; continue; }
              r8 = r3[40];
              if (!(r8 === r26)) { block = 1148; continue; }
              r8 = r3[41];
              if (!(r8 === r22)) { block = 1148; continue; }
              r8 = r3[42];
              if (!(r8 === r7)) { block = 1148; continue; }
              r8 = r3[43];
              block = 1217; continue;
            case 1148:
              handler = -1;
              r17 = [];
              r17[0] = r28;
              r17[1] = r27;
              r17[2] = r26;
              r17[3] = r22;
              r17[4] = r7;
              r18 = 38;
              r3[r18] = r28;
              r18 = 39;
              r3[r18] = r27;
              r18 = 40;
              r3[r18] = r26;
              r18 = 41;
              r3[r18] = r22;
              r18 = 42;
              r3[r18] = r7;
              r18 = 43;
              r3[r18] = r17;
              r8 = r17;
            case 1217:
              handler = -1;
              r2 = r2.useEffect;
              r2 = Reflect.apply(r2, r20, [r15, r8]);
              r15 = r3[44];
              r2 = globalThis;
              r17 = H.globalValue("Symbol");
              r8 = r17.for;
              r22 = "react.memo_cache_sentinel";
              r8 = Reflect.apply(r8, r17, [r22]);
              if (r15 === r8) { block = 1264; continue; }
              r18 = r3[44];
              block = 1279; continue;
            case 1264:
              handler = -1;
              r8 = make29862(r0);
              r15 = 44;
              r3[r15] = r8;
              r18 = r8;
            case 1279:
              handler = -1;
              r8 = r3[45];
              if (!(r8 === r24)) { block = 1309; continue; }
              r8 = r3[46];
              if (!(r8 === r23)) { block = 1309; continue; }
              r8 = r3[47];
              if (!(r8 === r1)) { block = 1309; continue; }
              r15 = r3[48];
              block = 1380; continue;
            case 1309:
              handler = -1;
              if (r1) { block = 1323; continue; }
              r8 = "sessions.deviceMissing";
              r8 = Reflect.apply(r23, r20, [r8]);
              block = 1349; continue;
            case 1323:
              handler = -1;
              r14 = r14[8];
              r14 = Reflect.apply(r16, r20, [r14]);
              r16 = r14.homeDeviceName;
              r14 = r1.deviceId;
              r8 = Reflect.apply(r16, r20, [r24, r14]);
            case 1349:
              handler = -1;
              r14 = 45;
              r3[r14] = r24;
              r14 = 46;
              r3[r14] = r23;
              r14 = 47;
              r3[r14] = r1;
              r14 = 48;
              r3[r14] = r8;
              r15 = r8;
            case 1380:
              handler = -1;
              r8 = r3[49];
              if (!(r8 === r11)) { block = 1402; continue; }
              r8 = r3[50];
              if (!(r8 === r1)) { block = 1402; continue; }
              r17 = r3[51];
              block = 1441; continue;
            case 1402:
              handler = -1;
              r8 = void 0;
              if (!r1) { block = 1417; continue; }
              r14 = r1.deviceId;
              r8 = Reflect.apply(r11, r20, [r14]);
            case 1417:
              handler = -1;
              r14 = 49;
              r3[r14] = r11;
              r14 = 50;
              r3[r14] = r1;
              r14 = 51;
              r3[r14] = r8;
              r17 = r8;
            case 1441:
              handler = -1;
              r8 = r3[52];
              if (!(r8 === r24)) { block = 1466; continue; }
              r8 = r3[53];
              if (!(r8 === r1)) { block = 1466; continue; }
              r5 = r3[54];
              block = 1647; continue;
            case 1466:
              handler = -1;
              if (r1) { block = 1478; continue; }
              r5 = "";
              block = 1623; continue;
            case 1478:
              handler = -1;
              r8 = r3[55];
              if (!(r8 === r1)) { block = 1492; continue; }
              r14 = r3[56];
              block = 1514; continue;
            case 1492:
              handler = -1;
              r8 = make29863(r0);
              r16 = 55;
              r3[r16] = r1;
              r16 = 56;
              r3[r16] = r8;
              r14 = r8;
            case 1514:
              handler = -1;
              r8 = r24.find;
              r8 = Reflect.apply(r8, r24, [r14]);
              if (r8) { block = 1533; continue; }
              r5 = "";
              block = 1623; continue;
            case 1533:
              handler = -1;
              r16 = r8.groups;
              r14 = r16;
              r8 = H.begin(r14);
            case 1545:
              handler = -1;
              r16 = r14;
              step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
              r26 = r8;
              if (r26 === r20) { block = 1619; continue; }
              handler = 1612;
              r27 = r16.sessions;
              r26 = r27.find;
              r16 = r4[5];
              r26 = Reflect.apply(r26, r27, [r16]);
              r27 = r26 == r21;
              r16 = void 0;
              if (r27) { block = 1593; continue; }
              r16 = r26.sessionId;
            case 1593:
              handler = 1612;
              r6 = r16;
              if (r16) { block = 1601; continue; }
              block = 1545; continue;
            case 1601:
              handler = 1612;
              r5 = r6;
              handler = -1;
              r6 = r8;
              H.close(r6, false);
              block = 1623; continue;
            case 1612:
              handler = -1;
              r6 = caught;
              H.close(r8, true);
              throw r6;
            case 1619:
              handler = -1;
              r5 = "";
            case 1623:
              handler = -1;
              r6 = 52;
              r3[r6] = r24;
              r6 = 53;
              r3[r6] = r1;
              r8 = r5;
              r6 = 54;
              r3[r6] = r8;
            case 1647:
              handler = -1;
              r16 = r5;
              r5 = r3[57];
              if (!(r5 === r11)) { block = 1680; continue; }
              r5 = r3[58];
              if (!(r5 === r23)) { block = 1680; continue; }
              r5 = r3[59];
              if (!(r5 === r1)) { block = 1680; continue; }
              r5 = r3[60];
              block = 1776; continue;
            case 1680:
              handler = -1;
              if (!r1) { block = 1696; continue; }
              r6 = r1.deviceId;
              r6 = Reflect.apply(r11, r20, [r6]);
              if (r6) { block = 1707; continue; }
            case 1696:
              handler = -1;
              r6 = "sessions.deviceMissing";
              r6 = Reflect.apply(r23, r20, [r6]);
              block = 1745; continue;
            case 1707:
              handler = -1;
              r14 = r4[0];
              r8 = r4[1];
              r8 = r8[8];
              r8 = Reflect.apply(r14, r20, [r8]);
              r14 = r8.homeProjectName;
              r8 = "sessions.defaultWorkspace";
              r8 = Reflect.apply(r23, r20, [r8]);
              r6 = Reflect.apply(r14, r20, [r1, r8]);
            case 1745:
              handler = -1;
              r8 = 57;
              r3[r8] = r11;
              r8 = 58;
              r3[r8] = r23;
              r8 = 59;
              r3[r8] = r1;
              r8 = 60;
              r3[r8] = r6;
              r5 = r6;
            case 1776:
              handler = -1;
              r6 = r3[61];
              if (!(r6 === r24)) { block = 1802; continue; }
              r6 = r3[62];
              if (!(r6 === r19)) { block = 1802; continue; }
              r6 = r3[63];
              r0[18] = r6;
              block = 1903; continue;
            case 1802:
              handler = -1;
              r8 = H.globalValue("Set");
              r11 = void 0;
              r32 = r11;
              r8 = Reflect.construct(r8, []);
              r8 = H.isObject(r8) ? r8 : r11;
              r0[19] = r8;
              r8 = [];
              r0[18] = r8;
              r26 = make29864(r0);
              r11 = r19;
              r14 = H.begin(r11);
            case 1846:
              handler = -1;
              r27 = r11;
              step = H.next(r14); if (step) { r27 = step.value; } else { r14 = r27 = void 0; };
              r28 = r14;
              if (r28 === r20) { block = 1879; continue; }
              handler = 1872;
              r27 = Reflect.apply(r26, r20, [r27]);
              if (r27) { block = 1870; continue; }
              block = 1846; continue;
            case 1870:
              handler = 1872;
              block = 1846; continue;
            case 1872:
              handler = -1;
              r11 = caught;
              H.close(r14, true);
              throw r11;
            case 1879:
              handler = -1;
              r11 = 61;
              r3[r11] = r24;
              r11 = 62;
              r3[r11] = r19;
              r11 = 63;
              r3[r11] = r8;
              r6 = r8;
            case 1903:
              handler = -1;
              r8 = r4[0];
              r4 = r4[1];
              r4 = r4[7];
              r4 = Reflect.apply(r8, r20, [r4]);
              r4 = r4.useProjectedRows;
              r14 = Reflect.apply(r4, r20, [r6]);
              r4 = r1 == r21;
              r8 = void 0;
              if (r4) { block = 1945; continue; }
              r8 = r1.deviceId;
            case 1945:
              handler = -1;
              r0[20] = r8;
              r4 = r3[64];
              if (!(r4 === r8)) { block = 1990; continue; }
              r4 = r3[65];
              if (!(r4 === r23)) { block = 1990; continue; }
              r4 = r3[66];
              if (!(r4 === r1)) { block = 1990; continue; }
              r4 = r3[67];
              if (!(r4 === r19)) { block = 1990; continue; }
              r4 = r3[68];
              block = 2135; continue;
            case 1990:
              handler = -1;
              r6 = r3[69];
              if (!(r6 === r8)) { block = 2004; continue; }
              r11 = r3[70];
              block = 2026; continue;
            case 2004:
              handler = -1;
              r6 = make29865(r0);
              r26 = 69;
              r3[r26] = r8;
              r26 = 70;
              r3[r26] = r6;
              r11 = r6;
            case 2026:
              handler = -1;
              r6 = r3[71];
              if (!(r6 === r23)) { block = 2048; continue; }
              r6 = r3[72];
              if (!(r6 === r1)) { block = 2048; continue; }
              r26 = r3[73];
              block = 2077; continue;
            case 2048:
              handler = -1;
              r6 = make29866(r0);
              r27 = 71;
              r3[r27] = r23;
              r27 = 72;
              r3[r27] = r1;
              r27 = 73;
              r3[r27] = r6;
              r26 = r6;
            case 2077:
              handler = -1;
              r6 = r19.filter;
              r11 = Reflect.apply(r6, r19, [r11]);
              r6 = r11.map;
              r6 = Reflect.apply(r6, r11, [r26]);
              r11 = 64;
              r3[r11] = r8;
              r11 = 65;
              r3[r11] = r23;
              r11 = 66;
              r3[r11] = r1;
              r11 = 67;
              r3[r11] = r19;
              r11 = 68;
              r3[r11] = r6;
              r4 = r6;
            case 2135:
              handler = -1;
              r4 = require('./recentWorkspaces').useRecentWorkspaces(env[2], env[0], r8, r4);
              r6 = r3[74];
              r11 = H.globalValue("Symbol");
              r2 = r11.for;
              r2 = Reflect.apply(r2, r11, [r22]);
              if (r6 === r2) { block = 2165; continue; }
              r2 = r3[74];
              block = 2180; continue;
            case 2165:
              handler = -1;
              r6 = make29867(r0);
              r11 = 74;
              r3[r11] = r6;
              r2 = r6;
            case 2180:
              handler = -1;
              r6 = r3[75];
              if (!(r6 === r19)) { block = 2194; continue; }
              r11 = r3[76];
              block = 2216; continue;
            case 2194:
              handler = -1;
              r6 = make29868(r0);
              r22 = 75;
              r3[r22] = r19;
              r22 = 76;
              r3[r22] = r6;
              r11 = r6;
            case 2216:
              handler = -1;
              r6 = r3[77];
              if (!(r6 === r25)) { block = 2276; continue; }
              r6 = r3[78];
              if (!(r6 === r24)) { block = 2276; continue; }
              r6 = r3[79];
              if (!(r6 === r23)) { block = 2276; continue; }
              r22 = r3[80];
              r26 = r1 == r21;
              r6 = void 0;
              if (r26) { block = 2258; continue; }
              r6 = r1.deviceId;
            case 2258:
              handler = -1;
              if (!(r22 === r6)) { block = 2276; continue; }
              r6 = r3[81];
              if (!(r6 === r19)) { block = 2276; continue; }
              r6 = r3[82];
              block = 2340; continue;
            case 2276:
              handler = -1;
              r22 = 77;
              r3[r22] = r25;
              r22 = 78;
              r3[r22] = r24;
              r22 = 79;
              r3[r22] = r23;
              r21 = r1 == r21;
              r20 = void 0;
              if (r21) { block = 2311; continue; }
              r20 = r1.deviceId;
            case 2311:
              handler = -1;
              r0 = make29869(r0);
              r1 = 80;
              r3[r1] = r20;
              r1 = 81;
              r3[r1] = r19;
              r1 = 82;
              r3[r1] = r0;
              r6 = r0;
            case 2340:
              handler = -1;
              r0 = r3[83];
              if (!(r0 === r17)) { block = 2461; continue; }
              r0 = r3[84];
              if (!(r0 === r16)) { block = 2461; continue; }
              r0 = r3[85];
              if (!(r0 === r15)) { block = 2461; continue; }
              r0 = r3[86];
              if (!(r0 === r14)) { block = 2461; continue; }
              r0 = r3[87];
              if (!(r0 === r13)) { block = 2461; continue; }
              r0 = r3[88];
              if (!(r0 === r12)) { block = 2461; continue; }
              r0 = r3[89];
              if (!(r0 === r11)) { block = 2461; continue; }
              r0 = r3[90];
              if (!(r0 === r10)) { block = 2461; continue; }
              r0 = r3[91];
              if (!(r0 === r9)) { block = 2461; continue; }
              r0 = r3[92];
              if (!(r0 === r8)) { block = 2461; continue; }
              r0 = r3[93];
              if (!(r0 === r7)) { block = 2461; continue; }
              r0 = r3[94];
              if (!(r0 === r6)) { block = 2461; continue; }
              r0 = r3[95];
              if (!(r0 === r5)) { block = 2461; continue; }
              r0 = r3[96];
              if (!(r0 === r4)) { block = 2461; continue; }
              r0 = r3[97];
              block = 2643; continue;
            case 2461:
              handler = -1;
              r1 = {draftKey: null, api: null, catalogSessionId: null, deviceLabel: null, workspaceLabel: null, sending: null, onChangeInput: null, onSend: null, openWithPhoto: null, complete: null, titleOf: null, deviceOptions: null, selectedDeviceId: null, workspaceRows: null, onPickDevice: null, onPickTarget: null};
              r1.draftKey = r13;
              r1.api = r17;
              r1.target = composerScope[14];
              r1.copySettings = composerScope[17];
              r1.catalogSessionId = r16;
              r1.deviceLabel = r15;
              r1.workspaceLabel = r5;
              r1.sending = r7;
              r1.onChangeInput = r12;
              r1.onSend = r10;
              r1.openWithPhoto = r9;
              r1.complete = r18;
              r1.titleOf = r6;
              r1.deviceOptions = r14;
              r1.selectedDeviceId = r8;
              r1.workspaceRows = r4;
              r1.onPickDevice = r11;
              r1.onPickTarget = r2;
              r2 = 83;
              r3[r2] = r17;
              r2 = 84;
              r3[r2] = r16;
              r2 = 85;
              r3[r2] = r15;
              r2 = 86;
              r3[r2] = r14;
              r2 = 87;
              r3[r2] = r13;
              r2 = 88;
              r3[r2] = r12;
              r2 = 89;
              r3[r2] = r11;
              r2 = 90;
              r3[r2] = r10;
              r2 = 91;
              r3[r2] = r9;
              r2 = 92;
              r3[r2] = r8;
              r2 = 93;
              r3[r2] = r7;
              r2 = 94;
              r3[r2] = r6;
              r2 = 95;
              r3[r2] = r5;
              r2 = 96;
              r3[r2] = r4;
              r2 = 97;
              r3[r2] = r1;
              r0 = r1;
            case 2643:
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

  // F18995 · _temp
  function make18995(env) {
    return H.capture(function _temp(arg1) {
      return arg1.sessionId;
    }, env);
  }

  // F29855
  function make29855(env) {
    return H.capture(function fn29855(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = arg1;
      r2 = r1.fallback;
      r5 = r1.deviceId;
      if (!(r2)) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.normalizePath;
        r2 = r1.cwd;
        r6 = Reflect.apply(r3, r0, [r2]);
        r4 = r1.workspaceId;
        if (!(r4)) {
          r4 = "";
        }
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r2 = ":";
        r12 = "";
        r11 = r5;
        r10 = r2;
        r9 = r6;
        r8 = r2;
        r7 = r4;
        r2 = Reflect.apply(r3, r12, [r11, r10, r9, r8, r7]);
      } else {
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r4 = r1.concat;
        r3 = ":fallback";
        r1 = "";
        r2 = Reflect.apply(r4, r1, [r5, r3]);
      }
      r1 = env;
      r1 = r1[12];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F29856 · t5
  function make29856(env) {
    return H.capture(function t5(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_writeDraft = value4.writeDraft;
      const value5 = env[10];
      return get_writeDraft(value5, arg1);
    }, env);
  }

  // F29857 · t6
  function make29857(env) {
    return H.capture(function t6() {
      const scope = H.scope(env);
      scope[0] = true;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_ensureDraftsLoaded = value4.ensureDraftsLoaded;
      const value5 = get_ensureDraftsLoaded();
      const get_then = value5.then;
      const value6 = make35563(scope);
      Reflect.apply(get_then, value5, [value6]);
      const value7 = value2[5];
      const value8 = value(value7);
      const get_subscribeDraft = value8.subscribeDraft;
      const value9 = env[10];
      const value10 = make35564(env);
      const value11 = get_subscribeDraft(value9, value10);
      scope[1] = value11;
      return make35565(scope);
    }, env);
  }

  // F29858 · t8
  function make29858(env) {
    return H.capture(function t8(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r2 = r1[4];
      r0 = void 0;
      r1 = arg2;
      r1 = Reflect.apply(r2, r0, [r1]);
      if (!(r1)) {
        return r0;
      }
      r4 = arg1;
      r7 = env.p;
      r5 = r7[0];
      r2 = r7[1];
      r3 = r2[10];
      r3 = Reflect.apply(r5, r0, [r3]);
      r6 = r3.peekPendingNewSessionModel;
      r3 = r1.session;
      r7 = r7[4];
      r8 = Reflect.apply(r6, r0, [r3, r7]);
      if (r8) {
        r3 = r2[10];
        r3 = Reflect.apply(r5, r0, [r3]);
        r6 = r3.setPendingNewSessionModel;
        r3 = r1.session;
        r3 = Reflect.apply(r6, r0, [r3, r4, r8]);
      }
      r3 = r2[11];
      r3 = Reflect.apply(r5, r0, [r3]);
      r6 = r3.peekPendingNewSessionPermission;
      r3 = r1.session;
      r8 = Reflect.apply(r6, r0, [r3, r7]);
      if (r8) {
        r3 = r2[11];
        r3 = Reflect.apply(r5, r0, [r3]);
        r6 = r3.setPendingNewSessionPermission;
        r3 = r1.session;
        r3 = Reflect.apply(r6, r0, [r3, r4, r8]);
      }
      r3 = r2[12];
      r3 = Reflect.apply(r5, r0, [r3]);
      r6 = r3.peekPendingAgentPreset;
      r3 = r1.session;
      r8 = Reflect.apply(r6, r0, [r3, r7]);
      if (r8) {
        r3 = r2[12];
        r3 = Reflect.apply(r5, r0, [r3]);
        r6 = r3.setPendingAgentPreset;
        r3 = r1.session;
        r3 = Reflect.apply(r6, r0, [r3, r4, r8]);
      }
      r3 = r2[13];
      r3 = Reflect.apply(r5, r0, [r3]);
      r6 = r3.peekPendingNewSessionTeam;
      r3 = r1.session;
      r3 = Reflect.apply(r6, r0, [r3, r7]);
      if (!(r3 === r0)) {
        r2 = r2[13];
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.setPendingNewSessionTeam;
        r1 = r1.session;
        r1 = Reflect.apply(r2, r0, [r1, r4, r3]);
      }
      return r0;
    }, env);
  }

  // F29859 · t9
  function make29859(env) {
    return H.capture(function t9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = r6[15];
            r3 = r8.current;
            r1 = void 0;
            if (r3) { block = 390; continue; }
            r3 = env.p;
            r5 = r3[0];
            r4 = r3[1];
            r7 = r4[5];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.draftTextOf;
            r10 = r6[10];
            r9 = Reflect.apply(r7, r1, [r10]);
            r7 = r4[14];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.takeHomeFiles;
            r12 = Reflect.apply(r7, r1, [r10]);
            r7 = r9.trim;
            r7 = Reflect.apply(r7, r9, []);
            if (r7) { block = 103; continue; }
            if (!r12) { block = 101; continue; }
            r7 = r12.length;
            r0 = 0;
            if (!(r7 === r0)) { block = 103; continue; }
          case 101:
            return r1;
          case 103:
            r7 = r6[14];
            if (!r7) { block = 127; continue; }
            r13 = r6[4];
            r11 = r7.deviceId;
            r11 = Reflect.apply(r13, r1, [r11]);
            if (r11) { block = 151; continue; }
          case 127:
            r13 = r6[8];
            r14 = r6[9];
            r11 = "sessions.deviceMissing";
            r11 = Reflect.apply(r14, r1, [r11]);
            r11 = Reflect.apply(r13, r1, [r11]);
            return r1;
          case 151:
            r16 = r6[5];
            r15 = r7.cwd;
            if (r15) { block = 166; continue; }
            r15 = null;
          case 166:
            r21 = r7.workspaceId;
            r20 = r7.deviceId;
            r11 = {text: null, attachments: null};
            r11.text = r9;
            r17 = r4[15];
            r17 = Reflect.apply(r5, r1, [r17]);
            r17 = r17.attachmentsOf;
            r17 = Reflect.apply(r17, r1, [r10]);
            r11.attachments = r17;
            r23 = void 0;
            r22 = r15;
            r19 = void 0;
            r18 = r11;
            r11 = Reflect.apply(r16, r23, [r22, r21, r20, r19, r18]);
            if (r11) { block = 230; continue; }
            return r1;
          case 230:
            r13 = r6[17];
            r7 = r7.deviceId;
            r7 = Reflect.apply(r13, r1, [r11, r7]);
            if (!r12) { block = 280; continue; }
            r7 = r12.length;
            r0 = 0;
            if (!(r7 > r0)) { block = 280; continue; }
            r7 = r4[14];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.stashHomeFiles;
            r7 = Reflect.apply(r7, r1, [r11, r12]);
          case 280:
            r7 = r4[15];
            r7 = Reflect.apply(r5, r1, [r7]);
            r12 = r7.writeAttachments;
            r7 = [];
            r7 = Reflect.apply(r12, r1, [r10, r7]);
            r7 = {chatKey: null, draftKey: null, text: null, started: false, presented: false};
            r7.chatKey = r11;
            r7.draftKey = r10;
            r7.text = r9;
            r8.current = r7;
            r6 = r6[16];
            r2 = true;
            r6 = Reflect.apply(r6, r1, [r2]);
            r4 = r4[16];
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.playHaptic;
            r4 = "send";
            r4 = Reflect.apply(r5, r1, [r4]);
            r3 = r3[3];
            r4 = r3.Keyboard;
            r3 = r4.dismiss;
            r3 = Reflect.apply(r3, r4, []);
            return r1;
          case 390:
            return r1;
        }
      }
    }, env);
  }

  // F29860 · t10
  function make29860(env) {
    return H.capture(function t10(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = r7[14];
            if (!r6) { block = 29; continue; }
            r3 = r7[4];
            r2 = r6.deviceId;
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            if (r2) { block = 57; continue; }
          case 29:
            r3 = r7[8];
            r4 = r7[9];
            r2 = "sessions.deviceMissing";
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = Reflect.apply(r3, r1, [r2]);
            r1 = false;
            return r1;
          case 57:
            r2 = env.p;
            r5 = r2[0];
            r2 = r2[1];
            r3 = r2[5];
            r3 = Reflect.apply(r5, r0, [r3]);
            r4 = r3.draftTextOf;
            r3 = r7[10];
            r11 = Reflect.apply(r4, r0, [r3]);
            r10 = r7[5];
            r9 = r6.cwd;
            if (r9) { block = 107; continue; }
            r9 = null;
          case 107:
            r15 = r6.workspaceId;
            r14 = r6.deviceId;
            r3 = {text: null, attachments: null};
            r3.text = r11;
            r11 = [];
            r3.attachments = r11;
            r17 = void 0;
            r16 = r9;
            r13 = void 0;
            r12 = r3;
            r4 = Reflect.apply(r10, r17, [r16, r15, r14, r13, r12]);
            if (r4) { block = 157; continue; }
            r1 = false;
            return r1;
          case 157:
            r3 = arg1;
            r7 = r7[17];
            r6 = r6.deviceId;
            r6 = Reflect.apply(r7, r0, [r4, r6]);
            r2 = r2[17];
            r2 = Reflect.apply(r5, r0, [r2]);
            r2 = r2.stashPendingPhotoAttach;
            r2 = Reflect.apply(r2, r0, [r4, r3]);
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F29861 · t11
  function make29861(env) {
    return H.capture(function t11() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[15];
      r4 = r5.current;
      if (r4) {
        r3 = r4.started;
        if (!(r3)) {
          r3 = r2[2];
          if (!(r3)) {
            r6 = r4.presented;
            if (r6) {
              r0 = null;
              r5.current = r0;
              r5 = r2[16];
              r1 = false;
              r0 = void 0;
              r5 = Reflect.apply(r5, r0, [r1]);
            }
            r0 = void 0;
            return r0;
          }
          r6 = r3.chatKey;
          if (!(r6)) {
            r6 = r3.sessionId;
          }
          r5 = r4.chatKey;
          if (!(!(r6 === r5))) {
            r0 = true;
            r4.presented = r0;
            r5 = r2[3];
            if (!(r5)) {
              r5 = r3.pending;
              if (r5) {
                r4.started = r0;
                r5 = r2[6];
                r4 = r4.chatKey;
                r0 = void 0;
                r4 = Reflect.apply(r5, r0, [r4]);
                r2 = r2[7];
                r2 = Reflect.apply(r2, r0, [r3]);
                return r0;
              }
            }
            r0 = void 0;
            return r0;
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29862 · t13
  function make29862(env) {
    return H.capture(function t13(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r7 = H.scope(null);
      r3 = r2[15];
      r4 = r3.current;
      r7[0] = r4;
      if (r4) {
        r6 = arg1;
        r5 = r4.chatKey;
        if (!(!(r5 === r6))) {
          r5 = arg2;
          if (r5) {
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r8 = r5[5];
            r0 = void 0;
            r8 = Reflect.apply(r6, r0, [r8]);
            r9 = r8.updateDraft;
            r8 = r4.draftKey;
            r7 = make35566(r7);
            r7 = Reflect.apply(r9, r0, [r8, r7]);
            r5 = r5[15];
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.writeAttachments;
            r5 = r4.draftKey;
            r4 = [];
            r4 = Reflect.apply(r6, r0, [r5, r4]);
          }
          r0 = null;
          r3.current = r0;
          r2 = r2[16];
          r1 = false;
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29863 · _t
  function make29863(env) {
    return H.capture(function _t(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[14];
      const get_deviceId2 = value.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  // F29864 · _loop
  function make29864(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = H.scope(null);
      r9 = arg1;
      r5[0] = r9;
      r8 = r4[19];
      r7 = r8.has;
      r6 = r9.deviceId;
      r6 = Reflect.apply(r7, r8, [r6]);
      if (!(r6)) {
        r7 = r8.add;
        r6 = r9.deviceId;
        r6 = Reflect.apply(r7, r8, [r6]);
        r7 = r4[1];
        r6 = r7.find;
        r5 = make35567(r5);
        r8 = Reflect.apply(r6, r7, [r5]);
        r6 = r4[18];
        r5 = r6.push;
        r4 = {deviceId: null, name: null, hostPlatform: null, online: null};
        r7 = r9.deviceId;
        r4.deviceId = r7;
        r1 = null;
        r3 = r8 == r1;
        r2 = void 0;
        r7 = void 0;
        if (!(r3)) {
          r7 = r8.remark;
        }
        if (!(r7)) {
          r3 = r8 == r1;
          r10 = void 0;
          if (!(r3)) {
            r10 = r8.name;
          }
          r7 = r10;
        }
        if (!(r7)) {
          r7 = r9.deviceId;
        }
        r4.name = r7;
        r3 = r8 == r1;
        r7 = void 0;
        if (!(r3)) {
          r7 = r8.hostPlatform;
        }
        r4.hostPlatform = r7;
        r1 = r8 == r1;
        r7 = void 0;
        if (!(r1)) {
          r7 = r8.online;
        }
        r4.online = r7;
        r4 = Reflect.apply(r5, r6, [r4]);
        return r2;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F29865 · _t2
  function make29865(env) {
    return H.capture(function _t2(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[20];
      return get_deviceId === value;
    }, env);
  }

  // F29866 · _t3
  function make29866(env) {
    return H.capture(function _t3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = arg1;
      r4 = env.p;
      r2 = r3.fallback;
      r8 = r3.deviceId;
      if (!(r2)) {
        r5 = r4[0];
        r2 = r4[1];
        r2 = r2[2];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r5 = r2.normalizePath;
        r2 = r3.cwd;
        r9 = Reflect.apply(r5, r0, [r2]);
        r7 = r3.workspaceId;
        if (!(r7)) {
          r7 = "";
        }
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = ":";
        r16 = "";
        r15 = r8;
        r14 = r5;
        r13 = r9;
        r12 = r5;
        r11 = r7;
        r6 = Reflect.apply(r6, r16, [r15, r14, r13, r12, r11]);
      } else {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r7 = r2.concat;
        r5 = ":fallback";
        r2 = "";
        r6 = Reflect.apply(r7, r2, [r8, r5]);
      }
      r5 = env;
      r2 = {key: null, label: null, selected: null, target: null};
      r2.key = r6;
      r6 = r3.fallback;
      if (!(r6)) {
        r6 = r3.name;
      } else {
        r8 = r5[9];
        r7 = "sessions.defaultWorkspace";
        r0 = void 0;
        r6 = Reflect.apply(r8, r0, [r7]);
      }
      r2.label = r6;
      r5 = r5[14];
      r1 = void 0;
      r0 = r5 !== r1;
      if (r0) {
        r6 = r5.fallback;
        r9 = r5.deviceId;
        if (!(r6)) {
          r7 = r4[0];
          r6 = r4[1];
          r6 = r6[2];
          r6 = Reflect.apply(r7, r1, [r6]);
          r7 = r6.normalizePath;
          r6 = r5.cwd;
          r10 = Reflect.apply(r7, r1, [r6]);
          r8 = r5.workspaceId;
          if (!(r8)) {
            r8 = "";
          }
          r5 = globalThis;
          r5 = H.globalValue("HermesInternal");
          r7 = r5.concat;
          r6 = ":";
          r16 = "";
          r15 = r9;
          r14 = r6;
          r13 = r10;
          r12 = r6;
          r11 = r8;
          r5 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
        } else {
          r6 = globalThis;
          r6 = H.globalValue("HermesInternal");
          r8 = r6.concat;
          r7 = ":fallback";
          r6 = "";
          r5 = Reflect.apply(r8, r6, [r9, r7]);
        }
        r6 = r3.fallback;
        r9 = r3.deviceId;
        if (!(r6)) {
          r6 = r4[0];
          r4 = r4[1];
          r4 = r4[2];
          r4 = Reflect.apply(r6, r1, [r4]);
          r6 = r4.normalizePath;
          r4 = r3.cwd;
          r10 = Reflect.apply(r6, r1, [r4]);
          r8 = r3.workspaceId;
          if (!(r8)) {
            r8 = "";
          }
          r4 = globalThis;
          r4 = H.globalValue("HermesInternal");
          r7 = r4.concat;
          r6 = ":";
          r16 = "";
          r15 = r9;
          r14 = r6;
          r13 = r10;
          r12 = r6;
          r11 = r8;
          r4 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
        } else {
          r6 = globalThis;
          r6 = H.globalValue("HermesInternal");
          r8 = r6.concat;
          r7 = ":fallback";
          r6 = "";
          r4 = Reflect.apply(r8, r6, [r9, r7]);
        }
        r0 = r5 === r4;
      }
      r2.selected = r0;
      r2.target = r3;
      return r2;
    }, env);
  }

  // F29867 · t19
  function make29867(env) {
    return H.capture(function t19(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = arg1;
      r2 = env;
      r2 = r2[13];
      r3 = r1.fallback;
      r6 = r1.deviceId;
      if (!(r3)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[2];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.normalizePath;
        r3 = r1.cwd;
        r7 = Reflect.apply(r4, r0, [r3]);
        r5 = r1.workspaceId;
        if (!(r5)) {
          r5 = "";
        }
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r4 = r1.concat;
        r3 = ":";
        r13 = "";
        r12 = r6;
        r11 = r3;
        r10 = r7;
        r9 = r3;
        r8 = r5;
        r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9, r8]);
      } else {
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = ":fallback";
        r3 = "";
        r1 = Reflect.apply(r5, r3, [r6, r4]);
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F29868 · t20
  function make29868(env) {
    return H.capture(function t20(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      r4 = r2[11];
      r3 = r4.find;
      r1 = make35568(r1);
      r1 = Reflect.apply(r3, r4, [r1]);
      if (r1) {
        r2 = r2[13];
        r3 = r1.fallback;
        r6 = r1.deviceId;
        if (!(r3)) {
          r3 = env.p;
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[2];
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r3.normalizePath;
          r3 = r1.cwd;
          r7 = Reflect.apply(r4, r0, [r3]);
          r5 = r1.workspaceId;
          if (!(r5)) {
            r5 = "";
          }
          r1 = globalThis;
          r1 = H.globalValue("HermesInternal");
          r4 = r1.concat;
          r3 = ":";
          r13 = "";
          r12 = r6;
          r11 = r3;
          r10 = r7;
          r9 = r3;
          r8 = r5;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9, r8]);
        } else {
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = ":fallback";
          r3 = "";
          r1 = Reflect.apply(r5, r3, [r6, r4]);
        }
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29869 · t21
  function make29869(env) {
    return H.capture(function t21(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r2 = r6.pending;
            if (!r2) { block = 20; continue; }
            r2 = r6.newSession;
            if (r2) { block = 30; continue; }
          case 20:
            r2 = r6.title;
            block = 168; continue;
          case 30:
            r5 = env;
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[8];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.pendingHomeTitle;
            r3 = {intent: null, targets: null, devices: null, fallbackDeviceId: null, defaultWorkspace: null};
            r7 = r6.newSession;
            r3.intent = r7;
            r7 = r5[11];
            r3.targets = r7;
            r7 = r5[1];
            r3.devices = r7;
            r6 = r6.deviceId;
            if (r6) { block = 109; continue; }
            r6 = r5[0];
          case 109:
            if (r6) { block = 135; continue; }
            r8 = r5[14];
            r1 = null;
            r1 = r8 == r1;
            r7 = void 0;
            if (r1) { block = 132; continue; }
            r7 = r8.deviceId;
          case 132:
            r6 = r7;
          case 135:
            if (r6) { block = 142; continue; }
            r6 = "";
          case 142:
            r3.fallbackDeviceId = r6;
            r6 = r5[9];
            r5 = "sessions.defaultWorkspace";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.defaultWorkspace = r5;
            r2 = Reflect.apply(r4, r0, [r3]);
          case 168:
            return r2;
        }
      }
    }, env);
  }

  // F35563
  function make35563(env) {
    return H.capture(function fn35563() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r0 = r3[0];
      if (r0) {
        r3 = env.p.p;
        r6 = r3[0];
        r3 = r3[1];
        r4 = r3[5];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r5 = r4.applyLateDraft;
        r4 = env.p;
        r4 = r4[10];
        r3 = r3[9];
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.getDrafts;
        r3 = Reflect.apply(r3, r0, []);
        r6 = r3[r4];
        r1 = null;
        r2 = r6 == r1;
        r3 = void 0;
        if (!(r2)) {
          r3 = r6.text;
        }
        if (!(!(r3 == r1))) {
          r3 = "";
        }
        r3 = Reflect.apply(r5, r0, [r4, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35564
  function make35564(env) {
    return H.capture(function fn35564() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_saveDraftText = value4.saveDraftText;
      const value5 = env[10];
      const value6 = value2[5];
      const value7 = value(value6);
      const get_draftTextOf = value7.draftTextOf;
      const value8 = get_draftTextOf(value5);
      return get_saveDraftText(value5, value8);
    }, env);
  }

  // F35565
  function make35565(env) {
    return H.capture(function fn35565() {
      env[0] = false;
      const value = env[1];
      value();
      return void 0;
    }, env);
  }

  // F35566
  function make35566(env) {
    return H.capture(function fn35566(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = env;
      r0 = r0[0];
      r2 = r0.text;
      r0 = "";
      if (!(r1 === r2)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F35567
  function make35567(env) {
    return H.capture(function fn35567(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      const get_deviceId2 = value.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  // F35568
  function make35568(env) {
    return H.capture(function fn35568(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  return make2954(void 0);
};
