// Metro 2855 · useComposerPopovers
module.exports = function(H) {
  // F2856
  function make2856(env) {
    return H.capture(function module2855(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make18526(void 0);
      scope[4] = make18527(void 0);
      scope[5] = make18528(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposerPopovers = make18525(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18525 · useComposerPopovers
  function make18525(env) {
    return H.capture(function useComposerPopovers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r5 = H.scope(null);
            r6 = arg1;
            r29 = r8[0];
            r28 = r8[1];
            r7 = r28[1];
            r1 = void 0;
            r7 = Reflect.apply(r29, r1, [r7]);
            r7 = r7.c;
            r0 = 56;
            r7 = Reflect.apply(r7, r1, [r0]);
            r27 = r6.input;
            r10 = r6.commands;
            r9 = r6.skills;
            r31 = r6.plain;
            r14 = r6.launcherOpen;
            r11 = r6.onLauncherOpenChange;
            r5[0] = r11;
            r16 = r6.commandsOpen;
            r12 = r6.onCommandsOpenChange;
            r5[1] = r12;
            r21 = r6.showCamera;
            r18 = r6.showMedia;
            r19 = r6.showFile;
            r20 = r6.showDiag;
            r17 = r6.showNetworkReport;
            r24 = r6.rawPhotoSend;
            r23 = r6.recentPhotoPreview;
            r25 = r6.permissionSummary;
            r22 = r6.running;
            r6 = r28[2];
            r6 = Reflect.apply(r29, r1, [r6]);
            r6 = r6.useT;
            r15 = Reflect.apply(r6, r1, []);
            r6 = r7[0];
            if (!(r6 === r10)) { block = 185; continue; }
            r26 = r7[1];
            block = 229; continue;
          case 185:
            r13 = r10.map;
            r6 = r8[5];
            r30 = Reflect.apply(r13, r10, [r6]);
            r13 = r30.filter;
            r6 = r8[4];
            r6 = Reflect.apply(r13, r30, [r6]);
            r0 = 0;
            r7[r0] = r10;
            r0 = 1;
            r7[r0] = r6;
            r26 = r6;
          case 229:
            r6 = r7[2];
            if (!(r6 === r9)) { block = 251; continue; }
            r6 = r7[3];
            if (!(r6 === r15)) { block = 251; continue; }
            r30 = r7[4];
            block = 296; continue;
          case 251:
            r6 = r28[3];
            r6 = Reflect.apply(r29, r1, [r6]);
            r6 = r6.skillMenuEntries;
            r6 = Reflect.apply(r6, r1, [r9, r15]);
            r0 = 2;
            r7[r0] = r9;
            r0 = 3;
            r7[r0] = r15;
            r0 = 4;
            r7[r0] = r6;
            r30 = r6;
          case 296:
            r6 = r7[5];
            if (!(r6 === r26)) { block = 318; continue; }
            r6 = r7[6];
            if (!(r6 === r30)) { block = 318; continue; }
            r13 = r7[7];
            block = 368; continue;
          case 318:
            r6 = [];
            r35 = 0;
            r37 = r6;
            r36 = r26;
            r35 = H.append(r37, r36, r35);
            r37 = r6;
            r36 = r30;
            r0 = H.append(r37, r36, r35);
            r0 = 5;
            r7[r0] = r26;
            r0 = 6;
            r7[r0] = r30;
            r0 = 7;
            r7[r0] = r6;
            r13 = r6;
          case 368:
            r6 = r8[2];
            r9 = r6.useState;
            r2 = false;
            r9 = Reflect.apply(r9, r1, [r2]);
            r33 = r9;
            r10 = H.begin(r33);
            r9 = r33;
            step = H.next(r10); if (step) { r32 = step.value; } else { r10 = r32 = void 0; };
            r9 = r10;
            r3 = r9 === r1;
            r9 = void 0;
            if (r3) { block = 412; continue; }
            r9 = r32;
          case 412:
            r32 = void 0;
            if (r3) { block = 442; continue; }
            step = H.next(r10); if (step) { r33 = step.value; } else { r10 = r33 = void 0; };
            r34 = r10;
            r4 = r34 === r1;
            r32 = void 0;
            r3 = r4;
            if (r4) { block = 442; continue; }
            r32 = r33;
            r3 = r4;
          case 442:
            r5[2] = r32;
            if (r3) { block = 452; continue; }
            H.close(r10, false);
          case 452:
            r3 = null;
            if (!(r16 == r3)) { block = 461; continue; }
            r16 = r9;
          case 461:
            r9 = r7[8];
            if (!(r9 === r12)) { block = 475; continue; }
            r10 = r7[9];
            block = 497; continue;
          case 475:
            r9 = make29343(r5);
            r0 = 8;
            r7[r0] = r12;
            r0 = 9;
            r7[r0] = r9;
            r10 = r9;
          case 497:
            r5[3] = r10;
            r6 = r6.useState;
            r6 = Reflect.apply(r6, r1, [r2]);
            r32 = r6;
            r9 = H.begin(r32);
            r6 = r32;
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r6 = r9;
            r2 = r6 === r1;
            r6 = void 0;
            if (r2) { block = 539; continue; }
            r6 = r12;
          case 539:
            r12 = void 0;
            if (r2) { block = 569; continue; }
            step = H.next(r9); if (step) { r32 = step.value; } else { r9 = r32 = void 0; };
            r33 = r9;
            r4 = r33 === r1;
            r12 = void 0;
            r2 = r4;
            if (r4) { block = 569; continue; }
            r12 = r32;
            r2 = r4;
          case 569:
            r5[4] = r12;
            if (r2) { block = 579; continue; }
            H.close(r9, false);
          case 579:
            if (!(r14 == r3)) { block = 586; continue; }
            r14 = r6;
          case 586:
            r6 = r7[10];
            if (!(r6 === r11)) { block = 600; continue; }
            r9 = r7[11];
            block = 622; continue;
          case 600:
            r6 = make29344(r5);
            r0 = 10;
            r7[r0] = r11;
            r0 = 11;
            r7[r0] = r6;
            r9 = r6;
          case 622:
            r5[5] = r9;
            r11 = r7[12];
            r6 = globalThis;
            r32 = H.globalValue("Symbol");
            r12 = r32.for;
            r6 = "react.memo_cache_sentinel";
            r6 = Reflect.apply(r12, r32, [r6]);
            if (r11 === r6) { block = 662; continue; }
            r12 = r7[12];
            block = 686; continue;
          case 662:
            r6 = new RegExp("^\\/\\S*$", "");
            r0 = 12;
            r7[r0] = r6;
            r12 = r6;
          case 686:
            r6 = r7[13];
            if (!(r6 === r27)) { block = 700; continue; }
            r11 = r7[14];
            block = 727; continue;
          case 700:
            r6 = r12.test;
            r6 = Reflect.apply(r6, r12, [r27]);
            r0 = 13;
            r7[r0] = r27;
            r0 = 14;
            r7[r0] = r6;
            r11 = r6;
          case 727:
            if (!r11) { block = 733; continue; }
            r11 = r16;
          case 733:
            r12 = r14;
            if (r12) { block = 751; continue; }
            r6 = !r31;
            if (r31) { block = 748; continue; }
            r6 = r11;
          case 748:
            r12 = r6;
          case 751:
            r6 = r7[15];
            if (!(r6 === r27)) { block = 765; continue; }
            r31 = r7[16];
            block = 826; continue;
          case 765:
            r32 = new RegExp("^\\s*(\\/\\S*)", "");
            r6 = r32.exec;
            r32 = Reflect.apply(r6, r32, [r27]);
            r3 = r32 == r3;
            r6 = void 0;
            if (r3) { block = 802; continue; }
            r6 = r32[1];
          case 802:
            if (r6) { block = 809; continue; }
            r6 = "/";
          case 809:
            r0 = 15;
            r7[r0] = r27;
            r0 = 16;
            r7[r0] = r6;
            r31 = r6;
          case 826:
            r5[6] = r31;
            r6 = r7[17];
            if (!(r6 === r26)) { block = 860; continue; }
            r6 = r7[18];
            if (!(r6 === r31)) { block = 860; continue; }
            r6 = r7[19];
            if (!(r6 === r12)) { block = 860; continue; }
            r27 = r7[20];
            block = 915; continue;
          case 860:
            if (r12) { block = 869; continue; }
            r6 = [];
            block = 884; continue;
          case 869:
            r33 = r26.filter;
            r32 = make29345(r5);
            r6 = Reflect.apply(r33, r26, [r32]);
          case 884:
            r0 = 17;
            r7[r0] = r26;
            r0 = 18;
            r7[r0] = r31;
            r0 = 19;
            r7[r0] = r12;
            r0 = 20;
            r7[r0] = r6;
            r27 = r6;
          case 915:
            r6 = r7[21];
            if (!(r6 === r31)) { block = 953; continue; }
            r6 = r7[22];
            if (!(r6 === r12)) { block = 953; continue; }
            r6 = r7[23];
            if (!(r6 === r30)) { block = 953; continue; }
            r6 = r7[24];
            if (!(r6 === r11)) { block = 953; continue; }
            r26 = r7[25];
            block = 1018; continue;
          case 953:
            if (!r12) { block = 959; continue; }
            if (r11) { block = 965; continue; }
          case 959:
            r6 = [];
            block = 980; continue;
          case 965:
            r33 = r30.filter;
            r32 = make29346(r5);
            r6 = Reflect.apply(r33, r30, [r32]);
          case 980:
            r0 = 21;
            r7[r0] = r31;
            r0 = 22;
            r7[r0] = r12;
            r0 = 23;
            r7[r0] = r30;
            r0 = 24;
            r7[r0] = r11;
            r0 = 25;
            r7[r0] = r6;
            r26 = r6;
          case 1018:
            r6 = r7[26];
            if (!(r6 === r12)) { block = 1131; continue; }
            r6 = r7[27];
            if (!(r6 === r27)) { block = 1131; continue; }
            r6 = r7[28];
            if (!(r6 === r26)) { block = 1131; continue; }
            r6 = r7[29];
            if (!(r6 === r25)) { block = 1131; continue; }
            r6 = r7[30];
            if (!(r6 === r24)) { block = 1131; continue; }
            r6 = r7[31];
            if (!(r6 === r23)) { block = 1131; continue; }
            r6 = r7[32];
            if (!(r6 === r22)) { block = 1131; continue; }
            r6 = r7[33];
            if (!(r6 === r21)) { block = 1131; continue; }
            r6 = r7[34];
            if (!(r6 === r20)) { block = 1131; continue; }
            r6 = r7[35];
            if (!(r6 === r19)) { block = 1131; continue; }
            r6 = r7[36];
            if (!(r6 === r18)) { block = 1131; continue; }
            r6 = r7[37];
            if (!(r6 === r17)) { block = 1131; continue; }
            r6 = r7[38];
            if (!(r6 === r15)) { block = 1131; continue; }
            r11 = r7[39];
            block = 1316; continue;
          case 1131:
            if (r12) { block = 1140; continue; }
            r6 = [];
            block = 1215; continue;
          case 1140:
            r28 = r28[4];
            r28 = Reflect.apply(r29, r1, [r28]);
            r29 = r28.buildLauncherSections;
            r28 = {commands: null, skills: null, showMedia: null, showCamera: null, showFile: null, showDiag: null, showNetworkReport: null, rawPhotoSend: null, recentPhotoPreview: null, permissionSummary: null, running: null};
            r28.commands = r27;
            r28.skills = r26;
            r28.showMedia = r18;
            r28.showCamera = r21;
            r28.showFile = r19;
            r28.showDiag = r20;
            r28.showNetworkReport = r17;
            r28.rawPhotoSend = r24;
            r28.recentPhotoPreview = r23;
            r28.permissionSummary = r25;
            r28.running = r22;
            r6 = Reflect.apply(r29, r1, [r28, r15]);
          case 1215:
            r0 = 26;
            r7[r0] = r12;
            r0 = 27;
            r7[r0] = r27;
            r0 = 28;
            r7[r0] = r26;
            r0 = 29;
            r7[r0] = r25;
            r0 = 30;
            r7[r0] = r24;
            r0 = 31;
            r7[r0] = r23;
            r0 = 32;
            r7[r0] = r22;
            r0 = 33;
            r7[r0] = r21;
            r0 = 34;
            r7[r0] = r20;
            r0 = 35;
            r7[r0] = r19;
            r0 = 36;
            r7[r0] = r18;
            r0 = 37;
            r7[r0] = r17;
            r0 = 38;
            r7[r0] = r15;
            r0 = 39;
            r7[r0] = r6;
            r11 = r6;
          case 1316:
            r6 = r7[40];
            if (!(r6 === r12)) { block = 1338; continue; }
            r6 = r7[41];
            if (!(r6 === r11)) { block = 1338; continue; }
            r15 = r7[42];
            block = 1383; continue;
          case 1338:
            r6 = r12;
            if (!r6) { block = 1359; continue; }
            r17 = r11.every;
            r8 = r8[3];
            r6 = Reflect.apply(r17, r11, [r8]);
          case 1359:
            r0 = 40;
            r7[r0] = r12;
            r0 = 41;
            r7[r0] = r11;
            r0 = 42;
            r7[r0] = r6;
            r15 = r6;
          case 1383:
            r6 = r7[43];
            if (!(r6 === r10)) { block = 1405; continue; }
            r6 = r7[44];
            if (!(r6 === r9)) { block = 1405; continue; }
            r8 = r7[45];
            block = 1434; continue;
          case 1405:
            r5 = make29347(r5);
            r0 = 43;
            r7[r0] = r10;
            r0 = 44;
            r7[r0] = r9;
            r0 = 45;
            r7[r0] = r5;
            r8 = r5;
          case 1434:
            r5 = r7[46];
            if (!(r5 === r16)) { block = 1512; continue; }
            r5 = r7[47];
            if (!(r5 === r15)) { block = 1512; continue; }
            r5 = r7[48];
            if (!(r5 === r14)) { block = 1512; continue; }
            r5 = r7[49];
            if (!(r5 === r13)) { block = 1512; continue; }
            r5 = r7[50];
            if (!(r5 === r12)) { block = 1512; continue; }
            r5 = r7[51];
            if (!(r5 === r11)) { block = 1512; continue; }
            r5 = r7[52];
            if (!(r5 === r10)) { block = 1512; continue; }
            r5 = r7[53];
            if (!(r5 === r9)) { block = 1512; continue; }
            r5 = r7[54];
            if (!(r5 === r8)) { block = 1512; continue; }
            r5 = r7[55];
            block = 1631; continue;
          case 1512:
            r6 = {menuVisible: null, commandsOpen: null, setCommandsOpen: null, launcherOpen: null, setLauncherOpen: null, sections: null, launcherEmpty: null, menuCommands: null, closePanels: null};
            r6.menuVisible = r12;
            r6.commandsOpen = r16;
            r6.setCommandsOpen = r10;
            r6.launcherOpen = r14;
            r6.setLauncherOpen = r9;
            r6.sections = r11;
            r6.launcherEmpty = r15;
            r6.menuCommands = r13;
            r6.closePanels = r8;
            r0 = 46;
            r7[r0] = r16;
            r0 = 47;
            r7[r0] = r15;
            r0 = 48;
            r7[r0] = r14;
            r0 = 49;
            r7[r0] = r13;
            r0 = 50;
            r7[r0] = r12;
            r0 = 51;
            r7[r0] = r11;
            r0 = 52;
            r7[r0] = r10;
            r0 = 53;
            r7[r0] = r9;
            r0 = 54;
            r7[r0] = r8;
            r0 = 55;
            r7[r0] = r6;
            r5 = r6;
          case 1631:
            return r5;
        }
      }
    }, env);
  }

  // F18526 · _temp3
  function make18526(env) {
    return H.capture(function _temp3(arg1) {
      const get_entries = arg1.entries;
      const get_length = get_entries.length;
      return get_length === 0;
    }, env);
  }

  // F18527 · _temp2
  function make18527(env) {
    return H.capture(function _temp2(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F18528 · _temp
  function make18528(env) {
    return H.capture(function _temp(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_commandMenuEntry = value4.commandMenuEntry;
      return get_commandMenuEntry(arg1);
    }, env);
  }

  // F29343 · setCommandsOpen
  function make29343(env) {
    return H.capture(function setCommandsOpen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[2];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[1];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F29344 · setLauncherOpen
  function make29344(env) {
    return H.capture(function setLauncherOpen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[4];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F29345
  function make29345(env) {
    return H.capture(function fn29345(arg1) {
      const get_name = arg1.name;
      const get_startsWith = get_name.startsWith;
      const value = env[6];
      return Reflect.apply(get_startsWith, get_name, [value]);
    }, env);
  }

  // F29346
  function make29346(env) {
    return H.capture(function fn29346(arg1) {
      const get_name = arg1.name;
      const get_startsWith = get_name.startsWith;
      const value = env[6];
      return Reflect.apply(get_startsWith, get_name, [value]);
    }, env);
  }

  // F29347 · t13
  function make29347(env) {
    return H.capture(function t13() {
      const value = env[3];
      value(false);
      const value2 = env[5];
      value2(false);
      return void 0;
    }, env);
  }

  return make2856(void 0);
};
