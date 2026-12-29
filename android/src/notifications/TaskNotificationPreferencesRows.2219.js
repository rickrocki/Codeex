// Metro 2219 · TaskNotificationPreferencesRows
module.exports = function(H) {
  // F2220
  function make2220(env) {
    return H.capture(function module2219(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_TaskNotificationPreferencesRows = make15686(scope);
      scope[10] = fn_TaskNotificationPreferencesRows;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TaskNotificationPreferencesModal = make15687(scope);
      exports.TaskNotificationPreferencesRows = fn_TaskNotificationPreferencesRows;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[5];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[6];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const value16 = ["completed", "failed", "pending"];
      scope[8] = value16;
      const value17 = {completed: "taskNotifications.completed", failed: "taskNotifications.failed", pending: "taskNotifications.pending"};
      scope[9] = value17;
      return void 0;
    }, env);
  }

  // F15686 · TaskNotificationPreferencesRows
  function make15686(env) {
    return H.capture(function TaskNotificationPreferencesRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r15 = H.scope(env);
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[8];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 32;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = arg1;
            r10 = r6.scope;
            r15[0] = r10;
            r6 = r2[9];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.useT;
            r9 = Reflect.apply(r6, r1, []);
            r15[1] = r9;
            r6 = r2[10];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r6 = r6.colors;
            r15[2] = r6;
            r2 = r2[11];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useTaskNotificationPreferences;
            r7 = Reflect.apply(r2, r1, []);
            r15[3] = r7;
            r5 = r10.kind;
            r8 = "global";
            r12 = null;
            if (r5 === r8) { block = 143; continue; }
            r12 = r10.title;
          case 143:
            r5 = r4[0];
            if (!(r5 === r7)) { block = 165; continue; }
            r5 = r4[1];
            if (!(r5 === r10)) { block = 165; continue; }
            r11 = r4[2];
            block = 219; continue;
          case 165:
            r5 = r10.kind;
            r5 = r5 !== r8;
            if (!r5) { block = 196; continue; }
            r14 = r3[8];
            r13 = r14.some;
            r8 = make26117(r15);
            r5 = Reflect.apply(r13, r14, [r8]);
          case 196:
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r10;
            r0 = 2;
            r4[r0] = r5;
            r11 = r5;
          case 219:
            r8 = r4[3];
            r5 = r6.textMuted;
            if (!(r8 === r5)) { block = 249; continue; }
            r5 = r4[4];
            if (!(r5 === r12)) { block = 249; continue; }
            r8 = r4[5];
            block = 384; continue;
          case 249:
            r5 = null;
            if (!r12) { block = 355; continue; }
            r17 = r3[7];
            r16 = r17.jsx;
            r13 = r3[3];
            r14 = r13.View;
            r13 = {style: null, children: null};
            r18 = {paddingHorizontal: 4, paddingBottom: 10};
            r13.style = r18;
            r19 = r17.jsx;
            r17 = r3[6];
            r18 = r17.default;
            r17 = {style: null, children: null};
            r20 = {color: null, fontSize: 13, lineHeight: 18};
            r21 = r6.textMuted;
            r20.color = r21;
            r17.style = r20;
            r17.children = r12;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r13.children = r17;
            r5 = Reflect.apply(r16, r1, [r14, r13]);
          case 355:
            r13 = r6.textMuted;
            r0 = 3;
            r4[r0] = r13;
            r0 = 4;
            r4[r0] = r12;
            r0 = 5;
            r4[r0] = r5;
            r8 = r5;
          case 384:
            r12 = r4[6];
            r5 = r6.cardBg;
            if (!(r12 === r5)) { block = 403; continue; }
            r13 = r4[7];
            block = 444; continue;
          case 403:
            r5 = {backgroundColor: null, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 4, overflow: "hidden"};
            r12 = r6.cardBg;
            r5.backgroundColor = r12;
            r12 = r6.cardBg;
            r0 = 6;
            r4[r0] = r12;
            r0 = 7;
            r4[r0] = r5;
            r13 = r5;
          case 444:
            r5 = r4[8];
            if (!(r5 === r6)) { block = 482; continue; }
            r5 = r4[9];
            if (!(r5 === r7)) { block = 482; continue; }
            r5 = r4[10];
            if (!(r5 === r10)) { block = 482; continue; }
            r5 = r4[11];
            if (!(r5 === r9)) { block = 482; continue; }
            r12 = r4[12];
            block = 539; continue;
          case 482:
            r16 = r3[8];
            r14 = r16.map;
            r5 = make26118(r15);
            r5 = Reflect.apply(r14, r16, [r5]);
            r0 = 8;
            r4[r0] = r6;
            r0 = 9;
            r4[r0] = r7;
            r0 = 10;
            r4[r0] = r10;
            r0 = 11;
            r4[r0] = r9;
            r0 = 12;
            r4[r0] = r5;
            r12 = r5;
          case 539:
            r5 = r4[13];
            if (!(r5 === r13)) { block = 561; continue; }
            r5 = r4[14];
            if (!(r5 === r12)) { block = 561; continue; }
            r7 = r4[15];
            block = 623; continue;
          case 561:
            r5 = r3[7];
            r16 = r5.jsx;
            r5 = r3[3];
            r14 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r13;
            r5.children = r12;
            r5 = Reflect.apply(r16, r1, [r14, r5]);
            r0 = 13;
            r4[r0] = r13;
            r0 = 14;
            r4[r0] = r12;
            r0 = 15;
            r4[r0] = r5;
            r7 = r5;
          case 623:
            r12 = r4[16];
            r5 = r6.textMuted;
            if (!(r12 === r5)) { block = 642; continue; }
            r13 = r4[17];
            block = 683; continue;
          case 642:
            r5 = {color: null, fontSize: 13, lineHeight: 18, marginTop: 10};
            r12 = r6.textMuted;
            r5.color = r12;
            r6 = r6.textMuted;
            r0 = 16;
            r4[r0] = r6;
            r0 = 17;
            r4[r0] = r5;
            r13 = r5;
          case 683:
            r5 = r4[18];
            if (!(r5 === r9)) { block = 697; continue; }
            r12 = r4[19];
            block = 723; continue;
          case 697:
            r5 = "taskNotifications.hint";
            r5 = Reflect.apply(r9, r1, [r5]);
            r0 = 18;
            r4[r0] = r9;
            r0 = 19;
            r4[r0] = r5;
            r12 = r5;
          case 723:
            r5 = r4[20];
            if (!(r5 === r13)) { block = 745; continue; }
            r5 = r4[21];
            if (!(r5 === r12)) { block = 745; continue; }
            r6 = r4[22];
            block = 807; continue;
          case 745:
            r5 = r3[7];
            r16 = r5.jsx;
            r5 = r3[6];
            r14 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r13;
            r5.children = r12;
            r5 = Reflect.apply(r16, r1, [r14, r5]);
            r0 = 20;
            r4[r0] = r13;
            r0 = 21;
            r4[r0] = r12;
            r0 = 22;
            r4[r0] = r5;
            r6 = r5;
          case 807:
            r5 = r4[23];
            if (!(r5 === r11)) { block = 837; continue; }
            r5 = r4[24];
            if (!(r5 === r10)) { block = 837; continue; }
            r5 = r4[25];
            if (!(r5 === r9)) { block = 837; continue; }
            r5 = r4[26];
            block = 929; continue;
          case 837:
            r2 = null;
            if (!r11) { block = 898; continue; }
            r12 = r3[7];
            r14 = r12.jsx;
            r12 = r3[4];
            r13 = r12.default;
            r12 = {variant: "ghost", title: null, onPress: null};
            r16 = "taskNotifications.inherit";
            r16 = Reflect.apply(r9, r1, [r16]);
            r12.title = r16;
            r15 = make26119(r15);
            r12.onPress = r15;
            r2 = Reflect.apply(r14, r1, [r13, r12]);
          case 898:
            r0 = 23;
            r4[r0] = r11;
            r0 = 24;
            r4[r0] = r10;
            r0 = 25;
            r4[r0] = r9;
            r0 = 26;
            r4[r0] = r2;
            r5 = r2;
          case 929:
            r2 = r4[27];
            if (!(r2 === r8)) { block = 967; continue; }
            r2 = r4[28];
            if (!(r2 === r7)) { block = 967; continue; }
            r2 = r4[29];
            if (!(r2 === r6)) { block = 967; continue; }
            r2 = r4[30];
            if (!(r2 === r5)) { block = 967; continue; }
            r2 = r4[31];
            block = 1055; continue;
          case 967:
            r3 = r3[7];
            r10 = r3.jsxs;
            r9 = r3.Fragment;
            r3 = {children: null};
            r11 = [];
            r11[0] = r8;
            r11[1] = r7;
            r11[2] = r6;
            r11[3] = r5;
            r3.children = r11;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 27;
            r4[r0] = r8;
            r0 = 28;
            r4[r0] = r7;
            r0 = 29;
            r4[r0] = r6;
            r0 = 30;
            r4[r0] = r5;
            r0 = 31;
            r4[r0] = r3;
            r2 = r3;
          case 1055:
            return r2;
        }
      }
    }, env);
  }

  // F15687 · TaskNotificationPreferencesModal
  function make15687(env) {
    return H.capture(function TaskNotificationPreferencesModal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r3 = arg1;
            r10 = r11[0];
            r4 = r11[1];
            r5 = r4[8];
            r1 = void 0;
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.c;
            r0 = 10;
            r5 = Reflect.apply(r5, r1, [r0]);
            r6 = r3.visible;
            r12 = r3.scope;
            r9 = r3.onClose;
            r3 = r4[9];
            r3 = Reflect.apply(r10, r1, [r3]);
            r3 = r3.useT;
            r7 = Reflect.apply(r3, r1, []);
            if (r12) { block = 80; continue; }
            r2 = null;
            return r2;
          case 80:
            r8 = r5[0];
            r3 = r12.title;
            if (!(r8 === r3)) { block = 107; continue; }
            r3 = r5[1];
            if (!(r3 === r7)) { block = 107; continue; }
            r8 = r5[2];
            block = 152; continue;
          case 107:
            r3 = r12.title;
            if (r3) { block = 124; continue; }
            r13 = "taskNotifications.title";
            r3 = Reflect.apply(r7, r1, [r13]);
          case 124:
            r13 = r12.title;
            r0 = 0;
            r5[r0] = r13;
            r0 = 1;
            r5[r0] = r7;
            r0 = 2;
            r5[r0] = r3;
            r8 = r3;
          case 152:
            r3 = r5[3];
            if (!(r3 === r12)) { block = 166; continue; }
            r7 = r5[4];
            block = 212; continue;
          case 166:
            r3 = r11[7];
            r14 = r3.jsx;
            r13 = r11[10];
            r3 = {scope: null};
            r3.scope = r12;
            r3 = Reflect.apply(r14, r1, [r13, r3]);
            r0 = 3;
            r5[r0] = r12;
            r0 = 4;
            r5[r0] = r3;
            r7 = r3;
          case 212:
            r3 = r5[5];
            if (!(r3 === r9)) { block = 250; continue; }
            r3 = r5[6];
            if (!(r3 === r8)) { block = 250; continue; }
            r3 = r5[7];
            if (!(r3 === r7)) { block = 250; continue; }
            r3 = r5[8];
            if (!(r3 === r6)) { block = 250; continue; }
            r3 = r5[9];
            block = 344; continue;
          case 250:
            r11 = r11[7];
            r11 = r11.jsx;
            r4 = r4[14];
            r4 = Reflect.apply(r10, r1, [r4]);
            r10 = r4.BottomMenuModal;
            r4 = {visible: null, title: null, onCancel: null, children: null};
            r4.visible = r6;
            r4.title = r8;
            r4.onCancel = r9;
            r4.children = r7;
            r4 = Reflect.apply(r11, r1, [r10, r4]);
            r0 = 5;
            r5[r0] = r9;
            r0 = 6;
            r5[r0] = r8;
            r0 = 7;
            r5[r0] = r7;
            r0 = 8;
            r5[r0] = r6;
            r0 = 9;
            r5[r0] = r4;
            r3 = r4;
          case 344:
            return r3;
        }
      }
    }, env);
  }

  // F26117
  function make26117(env) {
    return H.capture(function fn26117(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r2 = env;
      r3 = arg1;
      r1 = r2[0];
      r2 = r2[3];
      r5 = r1.kind;
      r4 = "global";
      if (!(r5 === r4)) {
        r6 = r1.kind;
        r4 = "sessions";
        r5 = "workspace";
        if (!(!(r6 === r5))) {
          r4 = "workspaces";
        }
        r4 = r2[r4];
        r1 = r1.id;
        r4 = r4[r1];
        r0 = null;
        r0 = r4 == r0;
        r1 = void 0;
        if (!(r0)) {
          r1 = r4[r3];
        }
      } else {
        r1 = r2[r3];
      }
      r0 = void 0;
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F26118
  function make26118(env) {
    return H.capture(function fn26118(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r13 = env;
      r16 = H.scope(env);
      r6 = arg1;
      r16[0] = r6;
      r11 = env.p;
      r14 = r11[0];
      r3 = r11[1];
      r4 = r3[7];
      r1 = void 0;
      r4 = Reflect.apply(r14, r1, [r4]);
      r9 = r4.resolveTaskNotificationEvent;
      r4 = r13[0];
      r7 = r4.kind;
      r5 = "workspace";
      if (!(r7 === r5)) {
        r7 = r4.kind;
        r5 = "session";
        r8 = void 0;
        if (!(!(r7 === r5))) {
          r8 = r4.workspaceId;
        }
      } else {
        r8 = r4.id;
      }
      r10 = r4.kind;
      r7 = "session";
      r5 = void 0;
      if (!(!(r10 === r7))) {
        r5 = r4.id;
      }
      r7 = arg2;
      r19 = r13[3];
      r23 = void 0;
      r22 = r6;
      r21 = r8;
      r20 = r5;
      r17 = Reflect.apply(r9, r23, [r22, r21, r20, r19]);
      r12 = r11[7];
      r5 = r12.jsxs;
      r4 = r11[2];
      r4 = r4.default;
      r4 = r4.Fragment;
      r0 = 0;
      r2 = r7 > r0;
      r8 = null;
      if (r2) {
        r10 = r12.jsx;
        r7 = r11[3];
        r9 = r7.View;
        r7 = {style: null};
        r15 = {height: 1, backgroundColor: null, marginLeft: 46};
        r18 = r13[2];
        r18 = r18.border;
        r15.backgroundColor = r18;
        r7.style = r15;
        r8 = Reflect.apply(r10, r1, [r9, r7]);
      }
      r7 = [];
      r7[0] = r8;
      r10 = r12.jsx;
      r8 = r3[12];
      r8 = Reflect.apply(r14, r1, [r8]);
      r9 = r8.SettingRow;
      r8 = {icon: null, title: null, summary: null, colors: null, children: null};
      r3 = r3[13];
      r3 = Reflect.apply(r14, r1, [r3]);
      r3 = r3.IconBellOutline16;
      r8.icon = r3;
      r15 = r13[1];
      r14 = r11[9];
      r3 = r14[r6];
      r3 = Reflect.apply(r15, r1, [r3]);
      r8.title = r3;
      if (!(r17)) {
        r3 = "taskNotifications.disabled";
        r18 = Reflect.apply(r15, r1, [r3]);
      } else {
        r3 = "taskNotifications.enabled";
        r18 = Reflect.apply(r15, r1, [r3]);
      }
      r3 = {children: null};
      r8.summary = r18;
      r13 = r13[2];
      r8.colors = r13;
      r13 = r12.jsx;
      r11 = r11[5];
      r12 = r11.default;
      r11 = {value: null, onValueChange: null, accessibilityLabel: null};
      r11.value = r17;
      r16 = make33587(r16);
      r11.onValueChange = r16;
      r14 = r14[r6];
      r14 = Reflect.apply(r15, r1, [r14]);
      r11.accessibilityLabel = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r3.children = r7;
      r3 = Reflect.apply(r5, r1, [r4, r3, r6]);
      return r3;
    }, env);
  }

  // F26119 · onPress
  function make26119(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[8];
      const get_forEach = value.forEach;
      const value2 = make33588(env);
      return Reflect.apply(get_forEach, value, [value2]);
    }, env);
  }

  // F33587 · onValueChange
  function make33587(env) {
    return H.capture(function onValueChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r1 = env.p.p;
            r2 = env.p;
            r2 = r2[0];
            r3 = env;
            r3 = r3[0];
            r6 = r2.kind;
            r5 = "global";
            if (r6 === r5) { block = 124; continue; }
            r6 = r2.kind;
            r5 = "workspace";
            if (r6 === r5) { block = 85; continue; }
            r6 = r1[0];
            r5 = r1[1];
            r5 = r5[7];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.setSessionTaskNotificationEvent;
            r5 = r2.id;
            r5 = Reflect.apply(r6, r0, [r5, r3, r4]);
            block = 164; continue;
          case 85:
            r6 = r1[0];
            r5 = r1[1];
            r5 = r5[7];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r5 = r5.setWorkspaceTaskNotificationEvent;
            r2 = r2.id;
            r2 = Reflect.apply(r5, r0, [r2, r3, r4]);
            block = 164; continue;
          case 124:
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[7];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r2 = r1.setGlobalTaskNotificationEvent;
            r1 = true;
            if (r4 === r0) { block = 158; continue; }
            r1 = r4;
          case 158:
            r1 = Reflect.apply(r2, r0, [r3, r1]);
          case 164:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F33588
  function make33588(env) {
    return H.capture(function fn33588(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = env.p;
            r4 = env;
            r4 = r4[0];
            r6 = r4.kind;
            r5 = "global";
            if (r6 === r5) { block = 117; continue; }
            r6 = r4.kind;
            r5 = "workspace";
            if (r6 === r5) { block = 78; continue; }
            r6 = r2[0];
            r5 = r2[1];
            r5 = r5[7];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.setSessionTaskNotificationEvent;
            r5 = r4.id;
            r5 = Reflect.apply(r6, r0, [r5, r3, r0]);
            block = 150; continue;
          case 78:
            r6 = r2[0];
            r5 = r2[1];
            r5 = r5[7];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r5 = r5.setWorkspaceTaskNotificationEvent;
            r4 = r4.id;
            r4 = Reflect.apply(r5, r0, [r4, r3, r0]);
            block = 150; continue;
          case 117:
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[7];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.setGlobalTaskNotificationEvent;
            r0 = true;
            r2 = Reflect.apply(r2, r1, [r3, r0]);
          case 150:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  return make2220(void 0);
};
