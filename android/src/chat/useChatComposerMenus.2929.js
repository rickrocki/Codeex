// Metro 2929 · useChatComposerMenus
module.exports = function(H) {
  // F2930
  function make2930(env) {
    return H.capture(function module2929(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make18786(void 0);
      scope[4] = make18787(void 0);
      scope[5] = make18788(void 0);
      scope[6] = make18789(void 0);
      scope[7] = make18790(void 0);
      scope[8] = make18791(void 0);
      scope[9] = make18792(void 0);
      scope[10] = make18793(void 0);
      scope[11] = make18794(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatComposerMenus = make18785(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18785 · useChatComposerMenus
  function make18785(env) {
    return H.capture(function useChatComposerMenus(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r5 = H.scope(env);
            r6 = arg1;
            r8 = r9[0];
            r7 = r9[1];
            r7 = r7[1];
            r2 = void 0;
            r7 = Reflect.apply(r8, r2, [r7]);
            r7 = r7.c;
            r0 = 55;
            r7 = Reflect.apply(r7, r2, [r0]);
            r23 = r6.api;
            r5[0] = r23;
            r21 = r6.sessionId;
            r5[1] = r21;
            r22 = r6.fallbackCwd;
            r5[2] = r22;
            r6 = r6.t;
            r5[3] = r6;
            r12 = r7[0];
            r8 = globalThis;
            r13 = H.globalValue("Symbol");
            r10 = r13.for;
            r11 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r10, r13, [r11]);
            if (r12 === r10) { block = 114; continue; }
            r10 = r7[0];
            block = 127; continue;
          case 114:
            r12 = [];
            r0 = 0;
            r7[r0] = r12;
            r10 = r12;
          case 127:
            r14 = r9[2];
            r9 = r14.useState;
            r10 = Reflect.apply(r9, r2, [r10]);
            r12 = r10;
            r9 = H.begin(r12);
            r10 = r12;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r13 = r9;
            r3 = r13 === r2;
            r16 = void 0;
            if (r3) { block = 169; continue; }
            r16 = r10;
          case 169:
            r10 = void 0;
            if (r3) { block = 199; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r1 = r13 === r2;
            r10 = void 0;
            r3 = r1;
            if (r1) { block = 199; continue; }
            r10 = r12;
            r3 = r1;
          case 199:
            r5[4] = r10;
            if (r3) { block = 209; continue; }
            H.close(r9, false);
          case 209:
            r9 = r7[1];
            r10 = H.globalValue("Symbol");
            r8 = r10.for;
            r8 = Reflect.apply(r8, r10, [r11]);
            if (r9 === r8) { block = 239; continue; }
            r9 = r7[1];
            block = 253; continue;
          case 239:
            r8 = [];
            r0 = 1;
            r7[r0] = r8;
            r9 = r8;
          case 253:
            r8 = r14.useState;
            r8 = Reflect.apply(r8, r2, [r9]);
            r11 = r8;
            r9 = H.begin(r11);
            r8 = r11;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r8 = r9;
            r3 = r8 === r2;
            r8 = void 0;
            if (r3) { block = 291; continue; }
            r8 = r10;
          case 291:
            r10 = void 0;
            if (r3) { block = 321; continue; }
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r12 = r9;
            r1 = r12 === r2;
            r10 = void 0;
            r3 = r1;
            if (r1) { block = 321; continue; }
            r10 = r11;
            r3 = r1;
          case 321:
            r5[5] = r10;
            if (r3) { block = 331; continue; }
            H.close(r9, false);
          case 331:
            r9 = r14.useRef;
            r3 = false;
            r9 = Reflect.apply(r9, r2, [r3]);
            r5[6] = r9;
            r9 = r14.useRef;
            r0 = 0;
            r9 = Reflect.apply(r9, r2, [r0]);
            r5[7] = r9;
            r9 = r14.useState;
            r1 = null;
            r10 = Reflect.apply(r9, r2, [r1]);
            r12 = r10;
            r9 = H.begin(r12);
            r10 = r12;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r11 = r9;
            r1 = r11 === r2;
            r11 = void 0;
            if (r1) { block = 403; continue; }
            r11 = r10;
          case 403:
            r10 = void 0;
            if (r1) { block = 433; continue; }
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r13 = r9;
            r4 = r13 === r2;
            r10 = void 0;
            r1 = r4;
            if (r4) { block = 433; continue; }
            r10 = r12;
            r1 = r4;
          case 433:
            r5[8] = r10;
            if (r1) { block = 443; continue; }
            H.close(r9, false);
          case 443:
            r9 = r14.useState;
            r10 = Reflect.apply(r9, r2, [r3]);
            r13 = r10;
            r9 = H.begin(r13);
            r10 = r13;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r12 = r9;
            r1 = r12 === r2;
            r12 = void 0;
            if (r1) { block = 481; continue; }
            r12 = r10;
          case 481:
            r10 = void 0;
            if (r1) { block = 511; continue; }
            step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
            r15 = r9;
            r4 = r15 === r2;
            r10 = void 0;
            r1 = r4;
            if (r4) { block = 511; continue; }
            r10 = r13;
            r1 = r4;
          case 511:
            r5[9] = r10;
            if (r1) { block = 521; continue; }
            H.close(r9, false);
          case 521:
            r9 = r14.useState;
            r13 = Reflect.apply(r9, r2, [r3]);
            r10 = r13;
            r9 = H.begin(r10);
            r13 = r10;
            step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
            r13 = r9;
            r1 = r13 === r2;
            r13 = void 0;
            if (r1) { block = 559; continue; }
            r13 = r15;
          case 559:
            r5[10] = r13;
            r20 = void 0;
            if (r1) { block = 593; continue; }
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r15 = r9;
            r4 = r15 === r2;
            r20 = void 0;
            r1 = r4;
            if (r4) { block = 593; continue; }
            r20 = r10;
            r1 = r4;
          case 593:
            if (r1) { block = 599; continue; }
            H.close(r9, false);
          case 599:
            r9 = r14.useState;
            r15 = Reflect.apply(r9, r2, [r3]);
            r10 = r15;
            r9 = H.begin(r10);
            r15 = r10;
            step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
            r15 = r9;
            r1 = r15 === r2;
            r15 = void 0;
            if (r1) { block = 637; continue; }
            r15 = r17;
          case 637:
            r5[11] = r15;
            r19 = void 0;
            if (r1) { block = 671; continue; }
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r17 = r9;
            r4 = r17 === r2;
            r19 = void 0;
            r1 = r4;
            if (r4) { block = 671; continue; }
            r19 = r10;
            r1 = r4;
          case 671:
            if (r1) { block = 677; continue; }
            H.close(r9, false);
          case 677:
            r9 = r14.useState;
            r17 = Reflect.apply(r9, r2, [r3]);
            r10 = r17;
            r9 = H.begin(r10);
            r17 = r10;
            step = H.next(r9); if (step) { r18 = step.value; } else { r9 = r18 = void 0; };
            r17 = r9;
            r1 = r17 === r2;
            r17 = void 0;
            if (r1) { block = 715; continue; }
            r17 = r18;
          case 715:
            r18 = void 0;
            if (r1) { block = 745; continue; }
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r24 = r9;
            r4 = r24 === r2;
            r18 = void 0;
            r1 = r4;
            if (r4) { block = 745; continue; }
            r18 = r10;
            r1 = r4;
          case 745:
            if (r1) { block = 751; continue; }
            H.close(r9, false);
          case 751:
            r9 = r14.useRef;
            r9 = Reflect.apply(r9, r2, [r0]);
            r5[12] = r9;
            r9 = r14.useRef;
            r9 = Reflect.apply(r9, r2, [r3]);
            r5[13] = r9;
            r9 = r14.useRef;
            r9 = Reflect.apply(r9, r2, [r3]);
            r5[14] = r9;
            r9 = r7[2];
            if (!(r9 === r23)) { block = 815; continue; }
            r9 = r7[3];
            if (!(r9 === r21)) { block = 815; continue; }
            r10 = r7[4];
            block = 844; continue;
          case 815:
            r9 = make29705(r5);
            r0 = 2;
            r7[r0] = r23;
            r0 = 3;
            r7[r0] = r21;
            r0 = 4;
            r7[r0] = r9;
            r10 = r9;
          case 844:
            r5[15] = r10;
            r9 = r7[5];
            if (!(r9 === r23)) { block = 870; continue; }
            r9 = r7[6];
            if (!(r9 === r21)) { block = 870; continue; }
            r9 = r7[7];
            block = 899; continue;
          case 870:
            r24 = make29706(r5);
            r0 = 5;
            r7[r0] = r23;
            r0 = 6;
            r7[r0] = r21;
            r0 = 7;
            r7[r0] = r24;
            r9 = r24;
          case 899:
            r5[16] = r9;
            r25 = r7[8];
            r24 = r23.session;
            r24 = r24.deviceId;
            if (!(r25 === r24)) { block = 969; continue; }
            r25 = r7[9];
            r24 = r23.session;
            r24 = r24.instanceId;
            if (!(r25 === r24)) { block = 969; continue; }
            r24 = r7[10];
            if (!(r24 === r10)) { block = 969; continue; }
            r24 = r7[11];
            if (!(r24 === r9)) { block = 969; continue; }
            r24 = r7[12];
            if (!(r24 === r21)) { block = 969; continue; }
            r26 = r7[13];
            block = 1039; continue;
          case 969:
            r24 = make29707(r5);
            r25 = r23.session;
            r25 = r25.deviceId;
            r0 = 8;
            r7[r0] = r25;
            r25 = r23.session;
            r25 = r25.instanceId;
            r0 = 9;
            r7[r0] = r25;
            r0 = 10;
            r7[r0] = r10;
            r0 = 11;
            r7[r0] = r9;
            r0 = 12;
            r7[r0] = r21;
            r0 = 13;
            r7[r0] = r24;
            r26 = r24;
          case 1039:
            r24 = r7[14];
            if (!(r24 === r23)) { block = 1077; continue; }
            r24 = r7[15];
            if (!(r24 === r10)) { block = 1077; continue; }
            r24 = r7[16];
            if (!(r24 === r9)) { block = 1077; continue; }
            r24 = r7[17];
            if (!(r24 === r21)) { block = 1077; continue; }
            r25 = r7[18];
            block = 1135; continue;
          case 1077:
            r24 = [];
            r24[0] = r23;
            r24[1] = r10;
            r24[2] = r9;
            r24[3] = r21;
            r0 = 14;
            r7[r0] = r23;
            r0 = 15;
            r7[r0] = r10;
            r0 = 16;
            r7[r0] = r9;
            r0 = 17;
            r7[r0] = r21;
            r0 = 18;
            r7[r0] = r24;
            r25 = r24;
          case 1135:
            r24 = r14.useEffect;
            r24 = Reflect.apply(r24, r2, [r26, r25]);
            r25 = r7[19];
            r24 = r23.session;
            r24 = r24.deviceId;
            if (!(r25 === r24)) { block = 1228; continue; }
            r25 = r7[20];
            r24 = r23.session;
            r24 = r24.instanceId;
            if (!(r25 === r24)) { block = 1228; continue; }
            r24 = r7[21];
            if (!(r24 === r15)) { block = 1228; continue; }
            r24 = r7[22];
            if (!(r24 === r13)) { block = 1228; continue; }
            r24 = r7[23];
            if (!(r24 === r10)) { block = 1228; continue; }
            r24 = r7[24];
            if (!(r24 === r9)) { block = 1228; continue; }
            r24 = r7[25];
            if (!(r24 === r21)) { block = 1228; continue; }
            r26 = r7[26];
            block = 1312; continue;
          case 1228:
            r24 = make29708(r5);
            r25 = r23.session;
            r25 = r25.deviceId;
            r0 = 19;
            r7[r0] = r25;
            r25 = r23.session;
            r25 = r25.instanceId;
            r0 = 20;
            r7[r0] = r25;
            r0 = 21;
            r7[r0] = r15;
            r0 = 22;
            r7[r0] = r13;
            r0 = 23;
            r7[r0] = r10;
            r0 = 24;
            r7[r0] = r9;
            r0 = 25;
            r7[r0] = r21;
            r0 = 26;
            r7[r0] = r24;
            r26 = r24;
          case 1312:
            r24 = r7[27];
            if (!(r24 === r23)) { block = 1366; continue; }
            r24 = r7[28];
            if (!(r24 === r15)) { block = 1366; continue; }
            r24 = r7[29];
            if (!(r24 === r13)) { block = 1366; continue; }
            r24 = r7[30];
            if (!(r24 === r10)) { block = 1366; continue; }
            r24 = r7[31];
            if (!(r24 === r9)) { block = 1366; continue; }
            r24 = r7[32];
            if (!(r24 === r21)) { block = 1366; continue; }
            r25 = r7[33];
            block = 1446; continue;
          case 1366:
            r24 = [];
            r24[0] = r23;
            r24[1] = r15;
            r24[2] = r13;
            r24[3] = r10;
            r24[4] = r9;
            r24[5] = r21;
            r0 = 27;
            r7[r0] = r23;
            r0 = 28;
            r7[r0] = r15;
            r0 = 29;
            r7[r0] = r13;
            r0 = 30;
            r7[r0] = r10;
            r0 = 31;
            r7[r0] = r9;
            r0 = 32;
            r7[r0] = r21;
            r0 = 33;
            r7[r0] = r24;
            r25 = r24;
          case 1446:
            r24 = r14.useEffect;
            r24 = Reflect.apply(r24, r2, [r26, r25]);
            r24 = r7[34];
            if (!(r24 === r15)) { block = 1491; continue; }
            r24 = r7[35];
            if (!(r24 === r13)) { block = 1491; continue; }
            r24 = r7[36];
            if (!(r24 === r10)) { block = 1491; continue; }
            r25 = r7[37];
            r24 = r7[38];
            block = 1553; continue;
          case 1491:
            r27 = make29709(r5);
            r26 = [];
            r26[0] = r15;
            r26[1] = r13;
            r26[2] = r10;
            r0 = 34;
            r7[r0] = r15;
            r0 = 35;
            r7[r0] = r13;
            r0 = 36;
            r7[r0] = r10;
            r0 = 37;
            r7[r0] = r26;
            r0 = 38;
            r7[r0] = r27;
            r24 = r27;
            r25 = r26;
          case 1553:
            r14 = r14.useEffect;
            r14 = Reflect.apply(r14, r2, [r24, r25]);
            r14 = r7[39];
            if (!(r14 === r23)) { block = 1602; continue; }
            r14 = r7[40];
            if (!(r14 === r22)) { block = 1602; continue; }
            r14 = r7[41];
            if (!(r14 === r21)) { block = 1602; continue; }
            r14 = r7[42];
            if (!(r14 === r6)) { block = 1602; continue; }
            r14 = r7[43];
            block = 1645; continue;
          case 1602:
            r5 = make29710(r5);
            r0 = 39;
            r7[r0] = r23;
            r0 = 40;
            r7[r0] = r22;
            r0 = 41;
            r7[r0] = r21;
            r0 = 42;
            r7[r0] = r6;
            r0 = 43;
            r7[r0] = r5;
            r14 = r5;
          case 1645:
            r5 = r7[44];
            if (!(r5 === r17)) { block = 1734; continue; }
            r5 = r7[45];
            if (!(r5 === r16)) { block = 1734; continue; }
            r5 = r7[46];
            if (!(r5 === r15)) { block = 1734; continue; }
            r5 = r7[47];
            if (!(r5 === r14)) { block = 1734; continue; }
            r5 = r7[48];
            if (!(r5 === r13)) { block = 1734; continue; }
            r5 = r7[49];
            if (!(r5 === r12)) { block = 1734; continue; }
            r5 = r7[50];
            if (!(r5 === r11)) { block = 1734; continue; }
            r5 = r7[51];
            if (!(r5 === r10)) { block = 1734; continue; }
            r5 = r7[52];
            if (!(r5 === r9)) { block = 1734; continue; }
            r5 = r7[53];
            if (!(r5 === r8)) { block = 1734; continue; }
            r5 = r7[54];
            block = 1876; continue;
          case 1734:
            r6 = {commandCatalog: null, skillCatalog: null, refreshCommands: null, refreshSkills: null, mentionResult: null, mentionLoading: null, handleMentionQuery: null, launcherOpen: null, setLauncherOpen: null, commandsOpen: null, setCommandsOpen: null, busySendOpen: null, setBusySendOpen: null};
            r6.commandCatalog = r16;
            r6.skillCatalog = r8;
            r6.refreshCommands = r10;
            r6.refreshSkills = r9;
            r6.mentionResult = r11;
            r6.mentionLoading = r12;
            r6.handleMentionQuery = r14;
            r6.launcherOpen = r13;
            r6.setLauncherOpen = r20;
            r6.commandsOpen = r15;
            r6.setCommandsOpen = r19;
            r6.busySendOpen = r17;
            r6.setBusySendOpen = r18;
            r0 = 44;
            r7[r0] = r17;
            r0 = 45;
            r7[r0] = r16;
            r0 = 46;
            r7[r0] = r15;
            r0 = 47;
            r7[r0] = r14;
            r0 = 48;
            r7[r0] = r13;
            r0 = 49;
            r7[r0] = r12;
            r0 = 50;
            r7[r0] = r11;
            r0 = 51;
            r7[r0] = r10;
            r0 = 52;
            r7[r0] = r9;
            r0 = 53;
            r7[r0] = r8;
            r0 = 54;
            r7[r0] = r6;
            r5 = r6;
          case 1876:
            return r5;
        }
      }
    }, env);
  }

  // F18786 · _temp9
  function make18786(env) {
    return H.capture(function _temp9(arg1) {
      const value = {items: null, error: null};
      const value2 = [];
      value.items = value2;
      value.error = arg1;
      return value;
    }, env);
  }

  // F18787 · _temp8
  function make18787(env) {
    return H.capture(function _temp8(arg1) {
      const value = {items: null, error: null};
      value.items = arg1;
      return value;
    }, env);
  }

  // F18788 · _temp7
  function make18788(env) {
    return H.capture(function _temp7(arg1) {
      const value = {items: null, error: null};
      const value2 = [];
      value.items = value2;
      value.error = arg1;
      return value;
    }, env);
  }

  // F18789 · _temp6
  function make18789(env) {
    return H.capture(function _temp6(arg1) {
      const value = {items: null, error: null};
      value.items = arg1;
      return value;
    }, env);
  }

  // F18790 · _temp5
  function make18790(env) {
    return H.capture(function _temp5(arg1) {
      const value = {items: null, error: null};
      const value2 = [];
      value.items = value2;
      value.error = arg1;
      return value;
    }, env);
  }

  // F18791 · _temp4
  function make18791(env) {
    return H.capture(function _temp4() {
      return void 0;
    }, env);
  }

  // F18792 · _temp3
  function make18792(env) {
    return H.capture(function _temp3() {
      return void 0;
    }, env);
  }

  // F18793 · _temp2
  function make18793(env) {
    return H.capture(function _temp2() {
      return void 0;
    }, env);
  }

  // F18794 · _temp
  function make18794(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F29705 · t3
  function make29705(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[14];
      r2 = r3.current;
      if (!(r2)) {
        r2 = H.scope(env);
        r0 = true;
        r3.current = r0;
        r3 = {deviceId: null, instanceId: null};
        r5 = r1[0];
        r4 = r5.session;
        r4 = r4.deviceId;
        r3.deviceId = r4;
        r4 = r5.session;
        r4 = r4.instanceId;
        r3.instanceId = r4;
        r2[0] = r3;
        r3 = r1[7];
        r3 = r3.current;
        r2[1] = r3;
        r4 = r5.commands;
        r3 = r1[1];
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.then;
        r2 = make35473(r2);
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.catch;
        r2 = env.p;
        r2 = r2[10];
        r3 = Reflect.apply(r3, r4, [r2]);
        r2 = r3.finally;
        r1 = make35474(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29706 · t4
  function make29706(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r5 = r1[1];
      if (!(r5)) {
        r0 = void 0;
        return r0;
      }
      r2 = H.scope(env);
      r3 = {deviceId: null, instanceId: null};
      r4 = r1[0];
      r6 = r4.session;
      r6 = r6.deviceId;
      r3.deviceId = r6;
      r6 = r4.session;
      r6 = r6.instanceId;
      r3.instanceId = r6;
      r2[0] = r3;
      r3 = r1[7];
      r3 = r3.current;
      r2[1] = r3;
      r3 = r4.skills;
      r4 = Reflect.apply(r3, r4, [r5]);
      r3 = r4.then;
      r2 = make35475(r2);
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.catch;
      r1 = make35476(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29707 · t5
  function make29707(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = env;
      r5 = H.scope(env);
      r6 = r8[7];
      r4 = r6.current;
      r0 = 1;
      r4 = r4 + r0;
      r6.current = r4;
      r5[0] = r4;
      r4 = r8[6];
      r1 = false;
      r4.current = r1;
      r4 = r8[13];
      r4.current = r1;
      r11 = {deviceId: null, instanceId: null};
      r4 = r8[0];
      r6 = r4.session;
      r6 = r6.deviceId;
      r11.deviceId = r6;
      r4 = r4.session;
      r4 = r4.instanceId;
      r11.instanceId = r4;
      r7 = r8[4];
      r4 = env.p;
      r12 = r4[0];
      r9 = r4[1];
      r6 = r9[2];
      r1 = void 0;
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.readCommandCatalogCommandsMemory;
      r10 = Reflect.apply(r6, r1, [r11]);
      r2 = null;
      r3 = r10 == r2;
      r6 = void 0;
      if (!(r3)) {
        r6 = r10.items;
      }
      if (!(!(r6 == r2))) {
        r6 = [];
      }
      r6 = Reflect.apply(r7, r1, [r6]);
      r7 = r8[5];
      r6 = r9[2];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.readCommandCatalogSkillsMemory;
      r10 = r8[1];
      r8 = Reflect.apply(r6, r1, [r11, r10]);
      r3 = r8 == r2;
      r6 = void 0;
      if (!(r3)) {
        r6 = r8.items;
      }
      if (!(!(r6 == r2))) {
        r6 = [];
      }
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = globalThis;
      r8 = H.globalValue("Promise");
      r7 = r8.all;
      r6 = r9[2];
      r6 = Reflect.apply(r12, r1, [r6]);
      r6 = r6.loadCommandCatalogCommands;
      r13 = Reflect.apply(r6, r1, [r11]);
      r6 = [];
      r6[0] = r13;
      r9 = r9[2];
      r9 = Reflect.apply(r12, r1, [r9]);
      r9 = r9.loadCommandCatalogSkills;
      r9 = Reflect.apply(r9, r1, [r11, r10]);
      r6[1] = r9;
      r7 = Reflect.apply(r7, r8, [r6]);
      r6 = r7.then;
      r5 = make35477(r5);
      r6 = Reflect.apply(r6, r7, [r5]);
      r5 = r6.catch;
      r4 = r4[8];
      r4 = Reflect.apply(r5, r6, [r4]);
      return r1;
    }, env);
  }

  // F29708 · t7
  function make29708(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r1 = r5[10];
      if (!(r1)) {
        r1 = r5[11];
        if (!(r1)) {
          r1 = r5[6];
          r0 = false;
          r1.current = r0;
          r0 = void 0;
          return r0;
        }
      }
      r2 = r5[6];
      r1 = r2.current;
      if (!(r1)) {
        r1 = H.scope(env);
        r0 = true;
        r2.current = r0;
        r7 = {deviceId: null, instanceId: null};
        r2 = r5[0];
        r3 = r2.session;
        r3 = r3.deviceId;
        r7.deviceId = r3;
        r2 = r2.session;
        r2 = r2.instanceId;
        r7.instanceId = r2;
        r2 = r5[7];
        r2 = r2.current;
        r1[0] = r2;
        r2 = globalThis;
        r4 = H.globalValue("Promise");
        r3 = r4.all;
        r2 = env.p;
        r8 = r2[0];
        r6 = r2[1];
        r2 = r6[2];
        r0 = void 0;
        r2 = Reflect.apply(r8, r0, [r2]);
        r2 = r2.loadCommandCatalogCommands;
        r9 = Reflect.apply(r2, r0, [r7]);
        r2 = [];
        r2[0] = r9;
        r6 = r6[2];
        r6 = Reflect.apply(r8, r0, [r6]);
        r6 = r6.loadCommandCatalogSkills;
        r5 = r5[1];
        r5 = Reflect.apply(r6, r0, [r7, r5]);
        r2[1] = r5;
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.then;
        r2 = make35478(r1);
        r3 = Reflect.apply(r3, r4, [r2]);
        r2 = r3.catch;
        r1 = make35479(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29709 · t9
  function make29709(env) {
    return H.capture(function t9() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_subscribeCatalogChanged = value4.subscribeCatalogChanged;
      const value5 = make35480(env);
      return get_subscribeCatalogChanged(value5);
    }, env);
  }

  // F29710 · t11
  function make29710(env) {
    return H.capture(function t11(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = env;
      r3 = H.scope(env);
      r9 = arg1;
      r5 = arg2;
      r3[0] = r5;
      r4 = env.p;
      r12 = r4[0];
      r10 = r4[1];
      r7 = r10[4];
      r1 = void 0;
      r7 = Reflect.apply(r12, r1, [r7]);
      r7 = r7.mentionQueryKey;
      r7 = Reflect.apply(r7, r1, [r9, r5]);
      r3[1] = r7;
      r8 = r6[12];
      r7 = r8.current;
      r0 = 1;
      r7 = r7 + r0;
      r8.current = r7;
      r3[2] = r7;
      r7 = r6[1];
      if (!(r7)) {
        r11 = r6[2];
        r8 = null;
        if (r11) {
          r10 = r10[4];
          r10 = Reflect.apply(r12, r1, [r10]);
          r10 = r10.pendingMentionQuery;
          r8 = Reflect.apply(r10, r1, [r11, r9]);
        }
        r3[3] = r8;
        if (!(r8)) {
          return r1;
        }
        r10 = r6[9];
        r2 = true;
        r10 = Reflect.apply(r10, r1, [r2]);
        r11 = r6[0];
        r10 = r11.browseDirectory;
        r8 = r8.directory;
        r12 = Reflect.apply(r10, r11, [r8]);
        r11 = r12.then;
        r10 = r4[7];
        r8 = make35481(r3);
        r11 = Reflect.apply(r11, r12, [r8, r10]);
        r10 = r11.then;
        r8 = make35482(r3);
        r8 = Reflect.apply(r10, r11, [r8]);
        return r1;
      }
      r8 = r6[9];
      r2 = true;
      r8 = Reflect.apply(r8, r1, [r2]);
      r6 = r6[0];
      r8 = r6.fileReferences;
      r12 = Reflect.apply(r8, r6, [r7, r9]);
      r11 = r12.then;
      r10 = r4[6];
      r8 = r4[5];
      r8 = Reflect.apply(r11, r12, [r10, r8]);
      if (!(r5)) {
        r5 = r6.sessionReferences;
        r7 = Reflect.apply(r5, r6, [r7, r9]);
        r6 = r7.then;
        r5 = r4[4];
        r4 = r4[3];
        r7 = Reflect.apply(r6, r7, [r5, r4]);
      } else {
        r4 = globalThis;
        r6 = H.globalValue("Promise");
        r5 = r6.resolve;
        r4 = {items: null, error: null};
        r9 = [];
        r4.items = r9;
        r7 = Reflect.apply(r5, r6, [r4]);
      }
      r4 = globalThis;
      r6 = H.globalValue("Promise");
      r5 = r6.all;
      r4 = [];
      r4[0] = r8;
      r4[1] = r7;
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.then;
      r3 = make35483(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r1;
    }, env);
  }

  // F35473
  function make35473(env) {
    return H.capture(function fn35473(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = arg1;
      r4 = env.p.p;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[2];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.saveCommandCatalogCommands;
      r5 = r2[0];
      r6 = Reflect.apply(r6, r1, [r5, r3]);
      r5 = r6.catch;
      r4 = r4[11];
      r4 = Reflect.apply(r5, r6, [r4]);
      r5 = r2[1];
      r2 = env.p;
      r4 = r2[7];
      r4 = r4.current;
      if (!(!(r5 === r4))) {
        r4 = r3.length;
        r0 = 0;
        if (!(!(r4 > r0))) {
          r2 = r2[4];
          r2 = Reflect.apply(r2, r1, [r3]);
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F35474
  function make35474(env) {
    return H.capture(function fn35474() {
      const value = env[14];
      value.current = false;
      return void 0;
    }, env);
  }

  // F35475
  function make35475(env) {
    return H.capture(function fn35475(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r1 = arg1;
      r4 = env.p.p;
      r5 = r4[0];
      r2 = r4[1];
      r2 = r2[2];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r8 = r2.saveCommandCatalogSkills;
      r7 = r3[0];
      r2 = env.p;
      r6 = r2[1];
      r5 = r1.skills;
      r6 = Reflect.apply(r8, r0, [r7, r6, r5]);
      r5 = r6.catch;
      r4 = r4[9];
      r4 = Reflect.apply(r5, r6, [r4]);
      r4 = r3[1];
      r3 = r2[7];
      r3 = r3.current;
      if (!(!(r4 === r3))) {
        r2 = r2[5];
        r1 = r1.skills;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F35476
  function make35476(env) {
    return H.capture(function fn35476() {
      const value = env[13];
      value.current = true;
      return void 0;
    }, env);
  }

  // F35477
  function make35477(env) {
    return H.capture(function fn35477(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r3 = H.begin(r6);
            r4 = r6;
            step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
            r5 = r3;
            r0 = void 0;
            r1 = r5 === r0;
            r5 = void 0;
            if (r1) { block = 30; continue; }
            r5 = r4;
          case 30:
            r4 = void 0;
            if (r1) { block = 60; continue; }
            step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
            r7 = r3;
            r2 = r7 === r0;
            r4 = void 0;
            r1 = r2;
            if (r2) { block = 60; continue; }
            r4 = r6;
            r1 = r2;
          case 60:
            if (r1) { block = 66; continue; }
            H.close(r3, false);
          case 66:
            r3 = env;
            r7 = r3[0];
            r3 = env.p;
            r6 = r3[7];
            r6 = r6.current;
            if (!(r7 === r6)) { block = 206; continue; }
            if (!r5) { block = 106; continue; }
            r7 = r3[4];
            r6 = r5.items;
            r6 = Reflect.apply(r7, r0, [r6]);
          case 106:
            if (!r4) { block = 123; continue; }
            r7 = r3[5];
            r6 = r4.items;
            r6 = Reflect.apply(r7, r0, [r6]);
          case 123:
            if (!r5) { block = 166; continue; }
            r6 = env.p.p;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[2];
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.isCatalogPartFresh;
            r5 = r5.savedAt;
            r5 = Reflect.apply(r6, r0, [r5]);
            if (r5) { block = 174; continue; }
          case 166:
            r5 = r3[15];
            r5 = Reflect.apply(r5, r0, []);
          case 174:
            if (r4) { block = 204; continue; }
            r4 = r3[1];
            if (!r4) { block = 204; continue; }
            r4 = r3[13];
            r4 = r4.current;
            if (r4) { block = 204; continue; }
            r3 = r3[16];
            r3 = Reflect.apply(r3, r0, []);
          case 204:
            return r0;
          case 206:
            return r0;
        }
      }
    }, env);
  }

  // F35478
  function make35478(env) {
    return H.capture(function fn35478(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r7 = r3[0];
      r3 = env.p;
      r6 = r3[7];
      r6 = r6.current;
      if (!(!(r7 === r6))) {
        if (r5) {
          r6 = r3[4];
          r5 = r5.items;
          r5 = Reflect.apply(r6, r1, [r5]);
        }
        if (r4) {
          r5 = r3[5];
          r4 = r4.items;
          r4 = Reflect.apply(r5, r1, [r4]);
        }
        r4 = r3[15];
        r4 = Reflect.apply(r4, r1, []);
        r3 = r3[16];
        r3 = Reflect.apply(r3, r1, []);
        return r1;
      }
      return r1;
    }, env);
  }

  // F35479
  function make35479(env) {
    return H.capture(function fn35479() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[0];
      r1 = env.p;
      r2 = r1[7];
      r2 = r2.current;
      if (!(!(r3 === r2))) {
        r2 = r1[15];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        r1 = r1[16];
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35480
  function make35480(env) {
    return H.capture(function fn35480(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = r3.includes;
      r1 = "commands";
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r2 = r1[10];
      if (!(r2)) {
        r2 = r1[11];
        if (!(r2)) {
          r0 = void 0;
          return r0;
        }
      }
      r1 = r1[15];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F35481
  function make35481(env) {
    return H.capture(function fn35481(arg1) {
      const value = {items: null, error: null};
      const value2 = env.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[4];
      const value6 = value3(value5);
      const get_pendingFileCandidates = value6.pendingFileCandidates;
      const get_entries = arg1.entries;
      const value7 = env[3];
      const get_prefix = value7.prefix;
      const get_filter = value7.filter;
      const value8 = get_pendingFileCandidates(get_entries, get_prefix, get_filter);
      value.items = value8;
      return value;
    }, env);
  }

  // F35482
  function make35482(env) {
    return H.capture(function fn35482(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r4 = r5[2];
      r2 = env.p;
      r3 = r2[12];
      r3 = r3.current;
      if (!(!(r4 === r3))) {
        r7 = arg1;
        r4 = r2[8];
        r3 = {key: null, rows: null};
        r5 = r5[1];
        r3.key = r5;
        r5 = env.p.p;
        r10 = r5[0];
        r8 = r5[1];
        r5 = r8[4];
        r0 = void 0;
        r5 = Reflect.apply(r10, r0, [r5]);
        r11 = r5.mentionMenuRows;
        r6 = r7.items;
        r9 = r2[3];
        r5 = [];
        r5 = Reflect.apply(r11, r0, [r6, r5, r9]);
        r3.rows = r5;
        r5 = r7.error;
        r1 = null;
        if (!(!(r5 === r1))) {
          r5 = {};
        } else {
          r6 = {error: null};
          r8 = r8[4];
          r8 = Reflect.apply(r10, r0, [r8]);
          r8 = r8.mentionErrorText;
          r7 = r7.error;
          r7 = Reflect.apply(r8, r0, [r7, r9]);
          r6.error = r7;
          r5 = r6;
        }
        r14 = r3;
        r13 = r5;
        r5 = H.spread(r14, r13);
        r3 = Reflect.apply(r4, r0, [r3]);
        r2 = r2[9];
        r1 = false;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35483
  function make35483(env) {
    return H.capture(function fn35483(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r5 = arg1;
      r4 = H.begin(r5);
      r6 = r5;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r2 = void 0;
      r1 = r7 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r6;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r6 = r4;
        r0 = r6 === r2;
        r7 = void 0;
        r1 = r0;
        if (!(r0)) {
          r7 = r5;
          r1 = r0;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r8 = env;
      r6 = r8[2];
      r4 = env.p;
      r5 = r4[12];
      r5 = r5.current;
      if (!(!(r6 === r5))) {
        r5 = r8[0];
        r1 = false;
        r3 = false;
        if (!(r5)) {
          r5 = r7.error;
          r0 = null;
          r3 = r5 !== r0;
        }
        r5 = r9.error;
        r0 = null;
        r0 = r5 !== r0;
        if (r0) {
          r0 = r3;
        }
        r6 = r4[8];
        r5 = {key: null, rows: null};
        r8 = r8[1];
        r5.key = r8;
        r8 = env.p.p;
        r12 = r8[0];
        r10 = r8[1];
        r8 = r10[4];
        r8 = Reflect.apply(r12, r2, [r8]);
        r13 = r8.mentionMenuRows;
        r8 = r9.items;
        r7 = r7.items;
        r11 = r4[3];
        r7 = Reflect.apply(r13, r2, [r8, r7, r11]);
        r5.rows = r7;
        if (!(r0)) {
          r7 = {};
        } else {
          r8 = {error: null};
          r10 = r10[4];
          r10 = Reflect.apply(r12, r2, [r10]);
          r10 = r10.mentionErrorText;
          r9 = r9.error;
          r9 = Reflect.apply(r10, r2, [r9, r11]);
          r8.error = r9;
          r7 = r8;
        }
        r16 = r5;
        r15 = r7;
        r7 = H.spread(r16, r15);
        r5 = Reflect.apply(r6, r2, [r5]);
        r4 = r4[9];
        r4 = Reflect.apply(r4, r2, [r1]);
        return r2;
      }
      return r2;
    }, env);
  }

  return make2930(void 0);
};
