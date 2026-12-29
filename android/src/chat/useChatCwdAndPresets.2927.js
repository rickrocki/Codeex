// Metro 2927 · useChatCwdAndPresets
module.exports = function(H) {
  // F2928
  function make2928(env) {
    return H.capture(function module2927(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make18780(void 0);
      scope[4] = make18781(void 0);
      scope[5] = make18782(void 0);
      scope[6] = make18783(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatCwdAndPresets = make18779(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18779 · useChatCwdAndPresets
  function make18779(env) {
    return H.capture(function useChatCwdAndPresets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r5 = H.scope(env);
            r8 = arg1;
            r7 = r12[0];
            r6 = r12[1];
            r6 = r6[1];
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r6.c;
            r0 = 38;
            r7 = Reflect.apply(r6, r2, [r0]);
            r15 = r8.api;
            r5[0] = r15;
            r21 = r8.sessionId;
            r5[1] = r21;
            r20 = r8.t;
            r5[2] = r20;
            r22 = r8.summaryCwd;
            r5[3] = r22;
            r6 = r8.forwardedKey;
            r5[4] = r6;
            r25 = r8.chatReady;
            r5[5] = r25;
            r24 = r8.messagesLength;
            r5[6] = r24;
            r23 = r8.newSession;
            r5[7] = r23;
            r9 = r12[2];
            r8 = r9.useState;
            r8 = Reflect.apply(r8, r2, [r2]);
            r13 = r8;
            r10 = H.begin(r13);
            r8 = r13;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r8 = r10;
            r1 = r8 === r2;
            r8 = void 0;
            if (r1) { block = 160; continue; }
            r8 = r11;
          case 160:
            r11 = void 0;
            if (r1) { block = 190; continue; }
            step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
            r14 = r10;
            r3 = r14 === r2;
            r11 = void 0;
            r1 = r3;
            if (r3) { block = 190; continue; }
            r11 = r13;
            r1 = r3;
          case 190:
            r5[8] = r11;
            if (r1) { block = 200; continue; }
            H.close(r10, false);
          case 200:
            r13 = r22;
            if (r13) { block = 209; continue; }
            r13 = r8;
          case 209:
            r10 = r7[0];
            r16 = globalThis;
            r11 = H.globalValue("Symbol");
            r8 = r11.for;
            r19 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r8, r11, [r19]);
            if (r10 === r8) { block = 245; continue; }
            r10 = r7[0];
            block = 258; continue;
          case 245:
            r8 = [];
            r0 = 0;
            r7[r0] = r8;
            r10 = r8;
          case 258:
            r8 = r9.useState;
            r10 = Reflect.apply(r8, r2, [r10]);
            r14 = r10;
            r8 = H.begin(r14);
            r10 = r14;
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r10 = r8;
            r1 = r10 === r2;
            r10 = void 0;
            if (r1) { block = 296; continue; }
            r10 = r11;
          case 296:
            r11 = void 0;
            if (r1) { block = 326; continue; }
            step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
            r17 = r8;
            r3 = r17 === r2;
            r11 = void 0;
            r1 = r3;
            if (r3) { block = 326; continue; }
            r11 = r14;
            r1 = r3;
          case 326:
            r5[9] = r11;
            if (r1) { block = 336; continue; }
            H.close(r8, false);
          case 336:
            r11 = r7[1];
            r8 = r15.session;
            if (!(r11 === r8)) { block = 371; continue; }
            r8 = r7[2];
            if (!(r8 === r6)) { block = 371; continue; }
            r8 = r7[3];
            if (!(r8 === r21)) { block = 371; continue; }
            r11 = r7[4];
            block = 412; continue;
          case 371:
            r8 = make29697(r5);
            r14 = r15.session;
            r0 = 1;
            r7[r0] = r14;
            r0 = 2;
            r7[r0] = r6;
            r0 = 3;
            r7[r0] = r21;
            r0 = 4;
            r7[r0] = r8;
            r11 = r8;
          case 412:
            r8 = r9.useState;
            r8 = Reflect.apply(r8, r2, [r11]);
            r17 = r8;
            r11 = H.begin(r17);
            r8 = r17;
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r8 = r11;
            r1 = r8 === r2;
            r8 = void 0;
            if (r1) { block = 450; continue; }
            r8 = r14;
          case 450:
            r14 = void 0;
            if (r1) { block = 480; continue; }
            step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
            r18 = r11;
            r3 = r18 === r2;
            r14 = void 0;
            r1 = r3;
            if (r3) { block = 480; continue; }
            r14 = r17;
            r1 = r3;
          case 480:
            r5[10] = r14;
            if (r1) { block = 490; continue; }
            H.close(r11, false);
          case 490:
            r11 = r9.useState;
            r1 = null;
            r11 = Reflect.apply(r11, r2, [r1]);
            r18 = r11;
            r17 = H.begin(r18);
            r11 = r18;
            step = H.next(r17); if (step) { r14 = step.value; } else { r17 = r14 = void 0; };
            r11 = r17;
            r3 = r11 === r2;
            r11 = void 0;
            if (r3) { block = 530; continue; }
            r11 = r14;
          case 530:
            r14 = void 0;
            if (r3) { block = 560; continue; }
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r26 = r17;
            r4 = r26 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 560; continue; }
            r14 = r18;
            r3 = r4;
          case 560:
            if (r3) { block = 566; continue; }
            H.close(r17, false);
          case 566:
            r17 = r7[5];
            r18 = H.globalValue("Symbol");
            r16 = r18.for;
            r16 = Reflect.apply(r16, r18, [r19]);
            if (r17 === r16) { block = 596; continue; }
            r18 = r7[5];
            block = 611; continue;
          case 596:
            r16 = make29698(r5);
            r0 = 5;
            r7[r0] = r16;
            r18 = r16;
          case 611:
            r16 = r7[6];
            if (!(r16 === r21)) { block = 625; continue; }
            r17 = r7[7];
            block = 650; continue;
          case 625:
            r16 = [];
            r16[0] = r21;
            r0 = 6;
            r7[r0] = r21;
            r0 = 7;
            r7[r0] = r16;
            r17 = r16;
          case 650:
            r16 = r9.useEffect;
            r16 = Reflect.apply(r16, r2, [r18, r17]);
            r16 = r7[8];
            if (!(r16 === r15)) { block = 719; continue; }
            r16 = r7[9];
            if (!(r16 === r25)) { block = 719; continue; }
            r16 = r7[10];
            if (!(r16 === r24)) { block = 719; continue; }
            r16 = r7[11];
            if (!(r16 === r23)) { block = 719; continue; }
            r16 = r7[12];
            if (!(r16 === r21)) { block = 719; continue; }
            r16 = r7[13];
            if (!(r16 === r22)) { block = 719; continue; }
            r18 = r7[14];
            r17 = r7[15];
            block = 814; continue;
          case 719:
            r16 = make29699(r5);
            r19 = [];
            r19[0] = r15;
            r19[1] = r25;
            r19[2] = r24;
            r19[3] = r23;
            r19[4] = r21;
            r19[5] = r22;
            r0 = 8;
            r7[r0] = r15;
            r0 = 9;
            r7[r0] = r25;
            r0 = 10;
            r7[r0] = r24;
            r0 = 11;
            r7[r0] = r23;
            r0 = 12;
            r7[r0] = r21;
            r0 = 13;
            r7[r0] = r22;
            r0 = 14;
            r7[r0] = r16;
            r0 = 15;
            r7[r0] = r19;
            r17 = r19;
            r18 = r16;
          case 814:
            r16 = r9.useEffect;
            r16 = Reflect.apply(r16, r2, [r18, r17]);
            r16 = r7[16];
            if (!(r16 === r15)) { block = 859; continue; }
            r16 = r7[17];
            if (!(r16 === r21)) { block = 859; continue; }
            r16 = r7[18];
            if (!(r16 === r20)) { block = 859; continue; }
            r17 = r7[19];
            r16 = r7[20];
            block = 921; continue;
          case 859:
            r18 = make29700(r5);
            r19 = [];
            r19[0] = r15;
            r19[1] = r21;
            r19[2] = r20;
            r0 = 16;
            r7[r0] = r15;
            r0 = 17;
            r7[r0] = r21;
            r0 = 18;
            r7[r0] = r20;
            r0 = 19;
            r7[r0] = r18;
            r0 = 20;
            r7[r0] = r19;
            r16 = r19;
            r17 = r18;
          case 921:
            r9 = r9.useEffect;
            r9 = Reflect.apply(r9, r2, [r17, r16]);
            r9 = r7[21];
            if (!(r9 === r10)) { block = 946; continue; }
            r9 = r7[22];
            block = 991; continue;
          case 946:
            r16 = r10.find;
            r12 = r12[3];
            r16 = Reflect.apply(r16, r10, [r12]);
            r3 = r16 == r1;
            r12 = void 0;
            if (r3) { block = 974; continue; }
            r12 = r16.id;
          case 974:
            r0 = 21;
            r7[r0] = r10;
            r0 = 22;
            r7[r0] = r12;
            r9 = r12;
          case 991:
            if (!(r8 == r1)) { block = 998; continue; }
            r8 = r9;
          case 998:
            if (!(r8 == r1)) { block = 1023; continue; }
            r12 = r10[0];
            r1 = r12 == r1;
            r9 = void 0;
            if (r1) { block = 1020; continue; }
            r9 = r12.id;
          case 1020:
            r8 = r9;
          case 1023:
            r5[11] = r8;
            r9 = r7[23];
            if (!(r9 === r10)) { block = 1049; continue; }
            r9 = r7[24];
            if (!(r9 === r8)) { block = 1049; continue; }
            r9 = r7[25];
            block = 1119; continue;
          case 1049:
            r12 = r7[26];
            if (!(r12 === r8)) { block = 1063; continue; }
            r16 = r7[27];
            block = 1085; continue;
          case 1063:
            r12 = make29701(r5);
            r0 = 26;
            r7[r0] = r8;
            r0 = 27;
            r7[r0] = r12;
            r16 = r12;
          case 1085:
            r12 = r10.find;
            r12 = Reflect.apply(r12, r10, [r16]);
            r0 = 23;
            r7[r0] = r10;
            r0 = 24;
            r7[r0] = r8;
            r0 = 25;
            r7[r0] = r12;
            r9 = r12;
          case 1119:
            r16 = r7[28];
            r12 = r15.session;
            if (!(r16 === r12)) { block = 1146; continue; }
            r12 = r7[29];
            if (!(r12 === r6)) { block = 1146; continue; }
            r12 = r7[30];
            block = 1180; continue;
          case 1146:
            r5 = make29702(r5);
            r15 = r15.session;
            r0 = 28;
            r7[r0] = r15;
            r0 = 29;
            r7[r0] = r6;
            r0 = 30;
            r7[r0] = r5;
            r12 = r5;
          case 1180:
            r5 = r7[31];
            if (!(r5 === r13)) { block = 1234; continue; }
            r5 = r7[32];
            if (!(r5 === r12)) { block = 1234; continue; }
            r5 = r7[33];
            if (!(r5 === r11)) { block = 1234; continue; }
            r5 = r7[34];
            if (!(r5 === r10)) { block = 1234; continue; }
            r5 = r7[35];
            if (!(r5 === r9)) { block = 1234; continue; }
            r5 = r7[36];
            if (!(r5 === r8)) { block = 1234; continue; }
            r5 = r7[37];
            block = 1324; continue;
          case 1234:
            r6 = {cwd: null, presetOptions: null, presetSelected: null, presetSelectedId: null, presetMenuAnchor: null, setPresetMenuAnchor: null, pickPreset: null};
            r6.cwd = r13;
            r6.presetOptions = r10;
            r6.presetSelected = r9;
            r6.presetSelectedId = r8;
            r6.presetMenuAnchor = r11;
            r6.setPresetMenuAnchor = r14;
            r6.pickPreset = r12;
            r0 = 31;
            r7[r0] = r13;
            r0 = 32;
            r7[r0] = r12;
            r0 = 33;
            r7[r0] = r11;
            r0 = 34;
            r7[r0] = r10;
            r0 = 35;
            r7[r0] = r9;
            r0 = 36;
            r7[r0] = r8;
            r0 = 37;
            r7[r0] = r6;
            r5 = r6;
          case 1324:
            return r5;
        }
      }
    }, env);
  }

  // F18780 · _temp4
  function make18780(env) {
    return H.capture(function _temp4(arg1) {
      return arg1.isDefault;
    }, env);
  }

  // F18781 · _temp3
  function make18781(env) {
    return H.capture(function _temp3() {
      return void 0;
    }, env);
  }

  // F18782 · _temp2
  function make18782(env) {
    return H.capture(function _temp2(arg1) {
      const get_broken = arg1.broken;
      return !get_broken;
    }, env);
  }

  // F18783 · _temp
  function make18783(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F29697 · t2
  function make29697(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[1];
      r0 = void 0;
      r1 = void 0;
      if (!(r3)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[2];
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.peekPendingAgentPreset;
        r3 = r2[0];
        r3 = r3.session;
        r2 = r2[4];
        if (!(r2)) {
          r2 = "";
        }
        r1 = Reflect.apply(r4, r0, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F29698 · t3
  function make29698(env) {
    return H.capture(function t3() {
      const value = env[8];
      value(void 0);
      return void 0;
    }, env);
  }

  // F29699 · t5
  function make29699(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[1];
            if (!r5) { block = 112; continue; }
            r2 = r3[3];
            if (r2) { block = 112; continue; }
            r2 = r3[5];
            if (r2) { block = 28; continue; }
            r1 = void 0;
            return r1;
          case 28:
            r2 = r3[7];
            if (!r2) { block = 45; continue; }
            r2 = r3[6];
            r0 = 0;
            if (r2 === r0) { block = 108; continue; }
          case 45:
            r2 = H.scope(env);
            r1 = false;
            r2[0] = r1;
            r4 = r3[0];
            r3 = r4.sessionOverview;
            r5 = Reflect.apply(r3, r4, [r5]);
            r4 = r5.then;
            r3 = make35465(r2);
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.catch;
            r3 = env.p;
            r3 = r3[6];
            r3 = Reflect.apply(r4, r5, [r3]);
            r2 = make35466(r2);
            return r2;
          case 108:
            r1 = void 0;
            return r1;
          case 112:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29700 · t7
  function make29700(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r1 = r5[1];
      if (!(r1)) {
        r1 = H.scope(env);
        r0 = false;
        r1[0] = r0;
        r2 = make35467(r5);
        r1[1] = r2;
        r2 = env.p;
        r7 = r2[0];
        r6 = r2[1];
        r3 = r6[4];
        r0 = void 0;
        r3 = Reflect.apply(r7, r0, [r3]);
        r4 = r3.loadCatalog;
        r3 = {session: null, kind: "presets", call: null, onCached: null};
        r6 = r6[5];
        r6 = Reflect.apply(r7, r0, [r6]);
        r7 = r6.catalogIdentity;
        r6 = r5[0];
        r6 = r6.session;
        r6 = Reflect.apply(r7, r0, [r6]);
        r3.session = r6;
        r5 = make35468(r5);
        r3.call = r5;
        r5 = make35469(r1);
        r3.onCached = r5;
        r5 = Reflect.apply(r4, r0, [r3]);
        r4 = r5.then;
        r3 = make35470(r1);
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.catch;
        r2 = r2[4];
        r2 = Reflect.apply(r3, r4, [r2]);
        r1 = make35471(r1);
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29701 · _t
  function make29701(env) {
    return H.capture(function _t(arg1) {
      const get_id = arg1.id;
      const value = env[11];
      return get_id === value;
    }, env);
  }

  // F29702 · t11
  function make29702(env) {
    return H.capture(function t11(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r5 = "";
      r4 = r5;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r4 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r1 = env;
      r2 = r1[10];
      r2 = Reflect.apply(r2, r0, [r4]);
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[2];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.setPendingAgentPreset;
      r2 = r1[0];
      r2 = r2.session;
      r1 = r1[4];
      if (!(r1)) {
        r1 = r5;
      }
      r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      return r0;
    }, env);
  }

  // F35465
  function make35465(env) {
    return H.capture(function fn35465(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r1 = arg1;
        r2 = env.p;
        r2 = r2[8];
        r1 = r1.cwd;
        if (!(r1)) {
          r1 = void 0;
        }
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35466
  function make35466(env) {
    return H.capture(function fn35466() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F35467 · optionsOf
  function make35467(env) {
    return H.capture(function optionsOf(arg1) {
    }, env);
  }

  // F35468 · call
  function make35468(env) {
    return H.capture(function call(arg1) {
      const value = env[0];
      const get_agentPresets = value.agentPresets;
      return Reflect.apply(get_agentPresets, value, [arg1]);
    }, env);
  }

  // F35469 · onCached
  function make35469(env) {
    return H.capture(function onCached(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r2 = r2[1];
        if (!(typeof r2 === "function")) {
          r8 = "Trying to call a non-function";
          r2 = H.invalid(r8);
        }
        r2 = arg1;
        r3 = env.p.p;
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[3];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r6 = r4.agentPresetOptions;
        r5 = r2.presets;
        r2 = env.p;
        r4 = r2[2];
        r5 = Reflect.apply(r6, r1, [r5, r4]);
        r4 = r5.filter;
        r3 = r3[5];
        r3 = Reflect.apply(r4, r5, [r3]);
        r4 = r3.length;
        r0 = 0;
        if (!(!(r4 > r0))) {
          r2 = r2[9];
          r2 = Reflect.apply(r2, r1, [r3]);
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F35470
  function make35470(env) {
    return H.capture(function fn35470(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r4 = arg1;
        r3 = env.p;
        r2 = r3[9];
        r1 = r1[1];
        r4 = r4.items;
        if (!(typeof r1 === "function")) {
          r8 = "Trying to call a non-function";
          r1 = H.invalid(r8);
        }
        r1 = env.p.p;
        r6 = r1[0];
        r5 = r1[1];
        r5 = r5[3];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r5.agentPresetOptions;
        r4 = r4.presets;
        r3 = r3[2];
        r4 = Reflect.apply(r5, r0, [r4, r3]);
        r3 = r4.filter;
        r1 = r1[5];
        r1 = Reflect.apply(r3, r4, [r1]);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35471
  function make35471(env) {
    return H.capture(function fn35471() {
      env[0] = true;
      return void 0;
    }, env);
  }

  return make2928(void 0);
};
