// Metro 2857 · launcherCommandEntry
module.exports = function(H) {
  // F2858
  function make2858(env) {
    return H.capture(function module2857(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_launcherCommandEntry = make18537(scope);
      scope[15] = fn_launcherCommandEntry;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LAUNCHER_CAMERA_KEY = void 0;
      exports.LAUNCHER_DIAG_KEY = void 0;
      exports.LAUNCHER_FILE_KEY = void 0;
      exports.LAUNCHER_INSTANT_COMMANDS = void 0;
      exports.LAUNCHER_MEDIA_KEY = void 0;
      exports.LAUNCHER_NETWORK_REPORT_KEY = void 0;
      exports.buildLauncherSections = make18544(scope);
      exports.commandLabel = make18536(scope);
      exports.launcherCameraEntry = make18539(scope);
      exports.launcherCommandEntry = fn_launcherCommandEntry;
      exports.launcherDiagEntry = make18542(scope);
      exports.launcherFileEntry = make18541(scope);
      exports.launcherMediaEntry = make18540(scope);
      exports.launcherNetworkReportEntry = make18543(scope);
      exports.launcherSkillEntry = make18538(scope);
      scope[2] = make18545(scope);
      exports.LAUNCHER_CAMERA_KEY = "camera";
      scope[3] = "camera";
      exports.LAUNCHER_MEDIA_KEY = "media";
      scope[4] = "media";
      exports.LAUNCHER_FILE_KEY = "file";
      scope[5] = "file";
      exports.LAUNCHER_DIAG_KEY = "diagnostic-bundle";
      scope[6] = "diagnostic-bundle";
      exports.LAUNCHER_NETWORK_REPORT_KEY = "network-report";
      scope[7] = "network-report";
      const value2 = {add: "chat.launcher.sectionAdd", command: "chat.launcher.sectionCommand", skill: "chat.launcher.sectionSkill"};
      scope[8] = value2;
      const value3 = {compact: "chat.launcher.command.compact", export: "chat.launcher.command.export", feedback: "chat.launcher.command.feedback", goal: "chat.launcher.command.goal", permission: "chat.launcher.command.permission", plan: "chat.launcher.command.plan"};
      scope[9] = value3;
      const value4 = {compact: "chat.launcher.command.compactDesc", export: "chat.launcher.command.exportDesc", feedback: "chat.launcher.command.feedbackDesc", goal: "chat.launcher.command.goalDesc", permission: "chat.launcher.command.permissionDesc", plan: "chat.launcher.command.planDesc"};
      scope[10] = value4;
      const value5 = ["goal", "plan", "feedback"];
      scope[11] = value5;
      const value6 = ["compact", "permission", "export"];
      scope[12] = value6;
      const value7 = {"/compact": "send", "/permission": "permission"};
      exports.LAUNCHER_INSTANT_COMMANDS = value7;
      const value8 = ["compact"];
      scope[13] = value8;
      const value9 = {compact: "compact", export: "export", feedback: "feedback", goal: "goal", permission: "permission", plan: "plan"};
      scope[14] = value9;
      return void 0;
    }, env);
  }

  // F18536 · commandLabel
  function make18536(env) {
    return H.capture(function commandLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r1[2];
      }
      r6 = arg1;
      r4 = r1[9];
      r5 = r6.replace;
      r1 = "";
      r2 = new RegExp("^\\/+", "");
      r2 = Reflect.apply(r5, r6, [r2, r1]);
      r2 = r4[r2];
      if (r2) {
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F18537 · launcherCommandEntry
  function make18537(env) {
    return H.capture(function launcherCommandEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = r1[2];
      }
      r2 = arg1;
      r7 = r2.name;
      r5 = r7.replace;
      r4 = "";
      r3 = new RegExp("^\\/+", "");
      r3 = Reflect.apply(r5, r7, [r3, r4]);
      r5 = r1[9];
      r5 = r5[r3];
      if (r5) {
        r4 = Reflect.apply(r6, r0, [r5]);
      }
      r5 = r1[14];
      r5 = r5[r3];
      r1 = r1[10];
      r1 = r1[r3];
      if (!(r1)) {
        r3 = r2.description;
      } else {
        r3 = Reflect.apply(r6, r0, [r1]);
      }
      r1 = {key: null, kind: "command", primary: null};
      r6 = r2.name;
      r1.key = r6;
      r6 = r4;
      if (!(r6)) {
        r6 = r2.name;
      }
      r1.primary = r6;
      if (!(r4)) {
        r4 = {};
      } else {
        r6 = {secondary: null};
        r7 = r2.name;
        r6.secondary = r7;
        r4 = r6;
      }
      r9 = r1;
      r8 = r4;
      r4 = H.spread(r9, r8);
      H.own(r1, "description", r3);
      if (!(r5)) {
        r3 = {};
      } else {
        r4 = {icon: null};
        r4.icon = r5;
        r3 = r4;
      }
      r9 = r1;
      r8 = r3;
      r3 = H.spread(r9, r8);
      H.own(r1, "command", r2);
      return r1;
    }, env);
  }

  // F18538 · launcherSkillEntry
  function make18538(env) {
    return H.capture(function launcherSkillEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = r3[2];
      }
      r2 = arg1;
      r1 = {key: null, kind: "skill", primary: null, description: null, icon: "skill", command: null};
      r4 = r2.name;
      r1.key = r4;
      r4 = r2.name;
      r1.primary = r4;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[3];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.localizedSkillDescription;
      r4 = r2.name;
      r3 = r2.description;
      r3 = Reflect.apply(r5, r0, [r4, r3, r6]);
      r1.description = r3;
      r1.command = r2;
      return r1;
    }, env);
  }

  // F18539 · launcherCameraEntry
  function make18539(env) {
    return H.capture(function launcherCameraEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r3[2];
      }
      r4 = arg1;
      r1 = {key: null, kind: "camera", primary: null, description: "", icon: "camera"};
      r3 = r3[3];
      r1.key = r3;
      r3 = "chat.launcher.camera";
      r3 = Reflect.apply(r2, r0, [r3]);
      r1.primary = r3;
      r5 = r2;
      if (!(r4 === r0)) {
        r2 = {toggle: null};
        r3 = {raw: null, rawLabel: null, compressedLabel: null, label: null};
        r3.raw = r4;
        r4 = "chat.launcher.rawShort";
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.rawLabel = r4;
        r4 = "chat.launcher.compressedShort";
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.compressedLabel = r4;
        r4 = "chat.launcher.raw";
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.label = r4;
        r2.toggle = r3;
      } else {
        r2 = {};
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  // F18540 · launcherMediaEntry
  function make18540(env) {
    return H.capture(function launcherMediaEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r3[2];
      }
      r4 = arg1;
      r1 = {key: null, kind: "media", primary: null, description: "", icon: "media"};
      r3 = r3[4];
      r1.key = r3;
      r3 = "chat.launcher.media";
      r3 = Reflect.apply(r2, r0, [r3]);
      r1.primary = r3;
      r5 = r2;
      if (!(r4 === r0)) {
        r2 = {toggle: null};
        r3 = {raw: null, rawLabel: null, compressedLabel: null, label: null};
        r3.raw = r4;
        r4 = "chat.launcher.rawShort";
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.rawLabel = r4;
        r4 = "chat.launcher.compressedShort";
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.compressedLabel = r4;
        r4 = "chat.launcher.raw";
        r4 = Reflect.apply(r5, r0, [r4]);
        r3.label = r4;
        r2.toggle = r3;
      } else {
        r2 = {};
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  // F18541 · launcherFileEntry
  function make18541(env) {
    return H.capture(function launcherFileEntry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = arguments[0];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r2[2];
      }
      r1 = {key: null, kind: "file", primary: null, description: null, icon: "file"};
      r2 = r2[5];
      r1.key = r2;
      r2 = "chat.launcher.file";
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.primary = r2;
      r2 = "chat.launcher.fileDesc";
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.description = r2;
      return r1;
    }, env);
  }

  // F18542 · launcherDiagEntry
  function make18542(env) {
    return H.capture(function launcherDiagEntry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = arguments[0];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r2[2];
      }
      r1 = {key: null, kind: "diag", primary: null, description: null, icon: "permission"};
      r2 = r2[6];
      r1.key = r2;
      r2 = "chat.launcher.diag";
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.primary = r2;
      r2 = "chat.launcher.diagDesc";
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.description = r2;
      return r1;
    }, env);
  }

  // F18543 · launcherNetworkReportEntry
  function make18543(env) {
    return H.capture(function launcherNetworkReportEntry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = arguments[0];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r2[2];
      }
      r1 = {key: null, kind: "networkReport", primary: null, description: null, icon: "export"};
      r2 = r2[7];
      r1.key = r2;
      r2 = "chat.launcher.networkReport";
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.primary = r2;
      r2 = "chat.launcher.networkReportDesc";
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.description = r2;
      return r1;
    }, env);
  }

  // F18544 · buildLauncherSections
  function make18544(env) {
    return H.capture(function buildLauncherSections(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r9 = env;
      r7 = H.scope(env);
      r8 = arg1;
      r7[0] = r8;
      r10 = arguments[1];
      r2 = void 0;
      if (!(!(r10 === r2))) {
        r10 = r9[2];
      }
      r7[1] = r10;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r6 = r8.commands;
      r5 = r6.map;
      r4 = make29348(r7);
      r11 = Reflect.apply(r5, r6, [r4]);
      r7[2] = r11;
      r5 = r8.permissionSummary;
      if (r5) {
        r4 = H.scope(null);
        r6 = "permission";
        r4[0] = r6;
        r6 = r11.find;
        r4 = make35244(r4);
        r4 = Reflect.apply(r6, r11, [r4]);
        if (r4) {
          r4.description = r5;
        }
      }
      r6 = make29349(r7);
      r5 = r9[11];
      r4 = r5.map;
      r12 = Reflect.apply(r4, r5, [r6]);
      r5 = r12.filter;
      r4 = make29350(r2);
      r12 = Reflect.apply(r5, r12, [r4]);
      r7[3] = r12;
      r5 = r9[12];
      r4 = r5.map;
      r6 = Reflect.apply(r4, r5, [r6]);
      r5 = r6.filter;
      r4 = make29351(r2);
      r6 = Reflect.apply(r5, r6, [r4]);
      r7[4] = r6;
      r5 = r11.filter;
      r4 = make29352(r7);
      r5 = Reflect.apply(r5, r11, [r4]);
      r13 = [];
      r4 = r8.showCamera;
      if (r4) {
        r11 = r13.push;
        r4 = r8.rawPhotoSend;
        r3 = null;
        r3 = r4 == r3;
        r16 = void 0;
        if (!(r3)) {
          r16 = r4.camera;
        }
        r14 = r10;
        if (!(!(r10 === r2))) {
          r14 = r9[2];
        }
        r4 = {key: null, kind: "camera", primary: null, description: "", icon: "camera"};
        r15 = r9[3];
        r4.key = r15;
        r15 = "chat.launcher.camera";
        r15 = Reflect.apply(r14, r2, [r15]);
        r4.primary = r15;
        r17 = r14;
        if (!(r16 === r2)) {
          r14 = {toggle: null};
          r15 = {raw: null, rawLabel: null, compressedLabel: null, label: null};
          r15.raw = r16;
          r16 = "chat.launcher.rawShort";
          r16 = Reflect.apply(r17, r2, [r16]);
          r15.rawLabel = r16;
          r16 = "chat.launcher.compressedShort";
          r16 = Reflect.apply(r17, r2, [r16]);
          r15.compressedLabel = r16;
          r16 = "chat.launcher.raw";
          r16 = Reflect.apply(r17, r2, [r16]);
          r15.label = r16;
          r14.toggle = r15;
        } else {
          r14 = {};
        }
        r20 = r4;
        r19 = r14;
        r14 = H.spread(r20, r19);
        r4 = Reflect.apply(r11, r13, [r4]);
      }
      r4 = r8.showMedia;
      if (r4) {
        r4 = r8.rawPhotoSend;
        r3 = null;
        r3 = r4 == r3;
        r15 = void 0;
        if (!(r3)) {
          r15 = r4.library;
        }
        r4 = r10;
        if (!(!(r10 === r2))) {
          r4 = r9[2];
        }
        r11 = {key: null, kind: "media", primary: null, description: "", icon: "media"};
        r14 = r9[4];
        r11.key = r14;
        r14 = "chat.launcher.media";
        r14 = Reflect.apply(r4, r2, [r14]);
        r11.primary = r14;
        r16 = r4;
        if (!(r15 === r2)) {
          r4 = {toggle: null};
          r14 = {raw: null, rawLabel: null, compressedLabel: null, label: null};
          r14.raw = r15;
          r15 = "chat.launcher.rawShort";
          r15 = Reflect.apply(r16, r2, [r15]);
          r14.rawLabel = r15;
          r15 = "chat.launcher.compressedShort";
          r15 = Reflect.apply(r16, r2, [r15]);
          r14.compressedLabel = r15;
          r15 = "chat.launcher.raw";
          r15 = Reflect.apply(r16, r2, [r15]);
          r14.label = r15;
          r4.toggle = r14;
        } else {
          r4 = {};
        }
        r20 = r11;
        r19 = r4;
        r4 = H.spread(r20, r19);
        r4 = r8.recentPhotoPreview;
        if (!(r4 === r2)) {
          r4 = {on: null, label: null, a11y: null};
          r14 = r8.recentPhotoPreview;
          r4.on = r14;
          r14 = "chat.launcher.recentPhoto";
          r14 = Reflect.apply(r10, r2, [r14]);
          r4.label = r14;
          r14 = "chat.launcher.recentPhotoA11y";
          r14 = Reflect.apply(r10, r2, [r14]);
          r4.a11y = r14;
          r11.recentPhoto = r4;
        }
        r4 = r13.push;
        r4 = Reflect.apply(r4, r13, [r11]);
      }
      r4 = r8.showFile;
      if (r4) {
        r11 = r13.push;
        r15 = r10;
        if (!(!(r10 === r2))) {
          r15 = r9[2];
        }
        r4 = {key: null, kind: "file", primary: null, description: null, icon: "file"};
        r14 = r9[5];
        r4.key = r14;
        r14 = "chat.launcher.file";
        r14 = Reflect.apply(r15, r2, [r14]);
        r4.primary = r14;
        r14 = "chat.launcher.fileDesc";
        r14 = Reflect.apply(r15, r2, [r14]);
        r4.description = r14;
        r4 = Reflect.apply(r11, r13, [r4]);
      }
      r4 = r8.showNetworkReport;
      if (r4) {
        r11 = r13.push;
        r15 = r10;
        if (!(!(r10 === r2))) {
          r15 = r9[2];
        }
        r4 = {key: null, kind: "networkReport", primary: null, description: null, icon: "export"};
        r14 = r9[7];
        r4.key = r14;
        r14 = "chat.launcher.networkReport";
        r14 = Reflect.apply(r15, r2, [r14]);
        r4.primary = r14;
        r14 = "chat.launcher.networkReportDesc";
        r14 = Reflect.apply(r15, r2, [r14]);
        r4.description = r14;
        r4 = Reflect.apply(r11, r13, [r4]);
      }
      r4 = r8.showDiag;
      if (r4) {
        r11 = r13.push;
        r15 = r10;
        if (!(!(r15 === r2))) {
          r15 = r9[2];
        }
        r4 = {key: null, kind: "diag", primary: null, description: null, icon: "permission"};
        r14 = r9[6];
        r4.key = r14;
        r14 = "chat.launcher.diag";
        r14 = Reflect.apply(r15, r2, [r14]);
        r4.primary = r14;
        r14 = "chat.launcher.diagDesc";
        r14 = Reflect.apply(r15, r2, [r14]);
        r4.description = r14;
        r4 = Reflect.apply(r11, r13, [r4]);
      }
      r11 = r13.push;
      r4 = [];
      r1 = 0;
      r20 = r4;
      r19 = r12;
      r18 = 0;
      r0 = H.append(r20, r19, r18);
      r20 = r11;
      r19 = r4;
      r18 = r13;
      r4 = Reflect.apply(r20, r18, r19);
      r4 = [];
      r11 = r13.length;
      if (!(!(r11 > r1))) {
        r12 = r4.push;
        r11 = {id: "add", title: null, entries: null};
        r14 = r9[8];
        r14 = r14.add;
        r14 = Reflect.apply(r10, r2, [r14]);
        r11.title = r14;
        r11.entries = r13;
        r11 = Reflect.apply(r12, r4, [r11]);
      }
      r11 = [];
      r20 = r11;
      r19 = r6;
      r18 = 0;
      r18 = H.append(r20, r19, r18);
      r20 = r11;
      r19 = r5;
      r0 = H.append(r20, r19, r18);
      r5 = r11.length;
      if (!(!(r5 > r1))) {
        r6 = r4.push;
        r5 = {id: "command", title: null, entries: null};
        r12 = r9[8];
        r12 = r12.command;
        r12 = Reflect.apply(r10, r2, [r12]);
        r5.title = r12;
        r5.entries = r11;
        r5 = Reflect.apply(r6, r4, [r5]);
      }
      r5 = r8.skills;
      r5 = r5.length;
      if (!(!(r5 > r1))) {
        r6 = r4.push;
        r5 = {id: "skill", title: null, entries: null};
        r9 = r9[8];
        r9 = r9.skill;
        r9 = Reflect.apply(r10, r2, [r9]);
        r5.title = r9;
        r9 = r8.skills;
        r8 = r9.map;
        r7 = make29353(r7);
        r7 = Reflect.apply(r8, r9, [r7]);
        r5.entries = r7;
        r5 = Reflect.apply(r6, r4, [r5]);
      }
      return r4;
    }, env);
  }

  // F18545 · sourceText
  function make18545(env) {
    return H.capture(function sourceText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F29348
  function make29348(env) {
    return H.capture(function fn29348(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r2 = arg1;
      r4 = env.p;
      r5 = r4[15];
      r3 = r1[1];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r2, r3]);
      r1 = r1[0];
      r5 = r1.running;
      r1 = r3;
      if (r5) {
        r5 = r4[13];
        r4 = r5.includes;
        r8 = r2.name;
        r7 = r8.replace;
        r6 = "";
        r2 = new RegExp("^\\/+", "");
        r2 = Reflect.apply(r7, r8, [r2, r6]);
        r2 = Reflect.apply(r4, r5, [r2]);
        r1 = r3;
        if (r2) {
          r2 = {};
          r10 = r2;
          r9 = r3;
          r3 = H.spread(r10, r9);
          r0 = true;
          H.own(r2, "locked", r0);
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F29349 · byName
  function make29349(env) {
    return H.capture(function byName(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[2];
      const get_find = value.find;
      const value2 = make35244(scope);
      return Reflect.apply(get_find, value, [value2]);
    }, env);
  }

  // F29350
  function make29350(env) {
    return H.capture(function fn29350(arg1) {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(arg1);
    }, env);
  }

  // F29351
  function make29351(env) {
    return H.capture(function fn29351(arg1) {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(arg1);
    }, env);
  }

  // F29352
  function make29352(env) {
    return H.capture(function fn29352(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = arg1;
      r5 = r2[3];
      r3 = r5.includes;
      r3 = Reflect.apply(r3, r5, [r4]);
      r0 = !r3;
      if (!(r3)) {
        r3 = r2[4];
        r2 = r3.includes;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F29353
  function make29353(env) {
    return H.capture(function fn29353(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env.p;
      r1 = env;
      r6 = r1[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = r3[2];
      }
      r2 = arg1;
      r1 = {key: null, kind: "skill", primary: null, description: null, icon: "skill", command: null};
      r4 = r2.name;
      r1.key = r4;
      r4 = r2.name;
      r1.primary = r4;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[3];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.localizedSkillDescription;
      r4 = r2.name;
      r3 = r2.description;
      r3 = Reflect.apply(r5, r0, [r4, r3, r6]);
      r1.description = r3;
      r1.command = r2;
      return r1;
    }, env);
  }

  // F35244
  function make35244(env) {
    return H.capture(function fn35244(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = r3.command;
      if (r1) {
        r2 = env;
        r3 = r3.command;
        r6 = r3.name;
        r5 = r6.replace;
        r4 = "";
        r3 = new RegExp("^\\/+", "");
        r3 = Reflect.apply(r5, r6, [r3, r4]);
        r2 = r2[0];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  return make2858(void 0);
};
