// Metro 2829 · PermissionMenu
module.exports = function(H) {
  // F2830
  function make2830(env) {
    return H.capture(function module2829(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make18446(scope);
      scope[13] = make18451(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PermissionTrigger = make18449(scope);
      exports.currentPermissionOf = make18448(scope);
      exports.default = make18450(scope);
      exports.permissionLabel = make18445(scope);
      exports.permissionOptionsOf = make18447(scope);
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
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[5] = imported7;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const value16 = {"read-only": "chat.permission.readOnly", "workspace-write": "chat.permission.workspaceWrite", "danger-full-access": "chat.permission.fullAccess"};
      scope[8] = value16;
      const value17 = {"read-only": "Read Only", "workspace-write": "Workspace Write", "danger-full-access": "Full access"};
      scope[9] = value17;
      const value18 = [];
      const value19 = {value: "read-only", name: "read-only"};
      value18[0] = value19;
      const value20 = {value: "workspace-write", name: "workspace-write"};
      value18[1] = value20;
      const value21 = {value: "danger-full-access", name: "danger-full-access"};
      value18[2] = value21;
      scope[10] = value18;
      const value22 = {top: 8, bottom: 8, left: 8, right: 8};
      scope[12] = value22;
      const get_StyleSheet = imported7.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value23 = {permissionAnchor: null, permissionLayer: null, permissionMenu: null, globalSheetList: null, permissionRow: null, permissionRowText: null, permissionTrigger: null, permissionTriggerCompact: null, permissionTriggerLabel: null};
      const value24 = {position: "absolute", left: 48, bottom: 48, width: 1, height: 1};
      value23.permissionAnchor = value24;
      const value25 = {};
      const get_StyleSheet2 = imported7.StyleSheet;
      const get_absoluteFill = get_StyleSheet2.absoluteFill;
      H.spread(value25, get_absoluteFill);
      H.own(value25, "zIndex", 20);
      value23.permissionLayer = value25;
      const value26 = {position: "absolute", minWidth: 150, maxWidth: 240, borderRadius: 10, padding: 4, zIndex: 20, elevation: 20};
      value23.permissionMenu = value26;
      const value27 = {maxHeight: 380};
      value23.globalSheetList = value27;
      const value28 = {flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 10, paddingVertical: 9, borderRadius: 7};
      value23.permissionRow = value28;
      const value29 = {flexShrink: 1, minWidth: 0, fontSize: 13, lineHeight: 20};
      value23.permissionRowText = value29;
      const value30 = {flexDirection: "row", alignItems: "center", gap: 4, height: 28, paddingLeft: 6, paddingRight: 4, borderRadius: 8, position: "relative", zIndex: 30, flexShrink: 1, minWidth: 0, maxWidth: 150};
      value23.permissionTrigger = value30;
      const value31 = {width: null, paddingLeft: 0, paddingRight: 0, justifyContent: "center", flexShrink: 0};
      const value32 = dependencies[19];
      const imported11 = metroRequire(value32);
      const get_PERMISSION_ICON_SEAT_WIDTH = imported11.PERMISSION_ICON_SEAT_WIDTH;
      value31.width = get_PERMISSION_ICON_SEAT_WIDTH;
      value23.permissionTriggerCompact = value31;
      const value33 = {fontSize: 13, fontWeight: "500", lineHeight: 20, flexShrink: 1, minWidth: 0};
      value23.permissionTriggerLabel = value33;
      const value34 = Reflect.apply(get_create, get_StyleSheet, [value23]);
      scope[14] = value34;
      return void 0;
    }, env);
  }

  // F18445 · permissionLabel
  function make18445(env) {
    return H.capture(function permissionLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg1;
            r4 = r1[8];
            r2 = r3.value;
            r2 = r4[r2];
            if (!r2) { block = 58; continue; }
            r5 = r3.name;
            r4 = r3.value;
            if (r5 === r4) { block = 144; continue; }
            r4 = r3.name;
            r5 = r1[9];
            r1 = r3.value;
            r1 = r5[r1];
            if (r4 === r1) { block = 144; continue; }
          case 58:
            r5 = new RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "");
            r4 = r5.test;
            r1 = r3.name;
            r1 = Reflect.apply(r4, r5, [r1]);
            r4 = r3.name;
            if (r1) { block = 97; continue; }
            return r4;
          case 97:
            r3 = r4.split;
            r1 = "-";
            r4 = Reflect.apply(r3, r4, [r1]);
            r3 = r4.map;
            r0 = void 0;
            r1 = make29234(r0);
            r4 = Reflect.apply(r3, r4, [r1]);
            r3 = r4.join;
            r1 = " ";
            r1 = Reflect.apply(r3, r4, [r1]);
            return r1;
          case 144:
            r1 = arg2;
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F18446 · PermissionIcon
  function make18446(env) {
    return H.capture(function PermissionIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = env;
      r3 = arg1;
      r7 = r8[0];
      r4 = r8[1];
      r5 = r4[8];
      r1 = void 0;
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = r5.c;
      r0 = 6;
      r5 = Reflect.apply(r5, r1, [r0]);
      r9 = r3.value;
      r6 = r3.color;
      r3 = "read-only";
      if (!(r9 === r3)) {
        r3 = "workspace-write";
        if (!(r9 === r3)) {
          r3 = "danger-full-access";
          if (!(r9 === r3)) {
            r2 = null;
            return r2;
          }
          r3 = r5[4];
          if (!(!(r3 === r6))) {
            r3 = r5[5];
          } else {
            r9 = r8[7];
            r11 = r9.jsx;
            r9 = r4[9];
            r9 = Reflect.apply(r7, r1, [r9]);
            r10 = r9.IconPermissionFullAccess;
            r9 = {size: 16, color: null};
            r9.color = r6;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r0 = 4;
            r5[r0] = r6;
            r0 = 5;
            r5[r0] = r9;
            r3 = r9;
          }
          return r3;
        }
        r3 = r5[2];
        if (!(!(r3 === r6))) {
          r3 = r5[3];
        } else {
          r9 = r8[7];
          r11 = r9.jsx;
          r9 = r4[9];
          r9 = Reflect.apply(r7, r1, [r9]);
          r10 = r9.IconPermissionWorkspaceWrite;
          r9 = {size: 16, color: null};
          r9.color = r6;
          r9 = Reflect.apply(r11, r1, [r10, r9]);
          r0 = 2;
          r5[r0] = r6;
          r0 = 3;
          r5[r0] = r9;
          r3 = r9;
        }
        return r3;
      }
      r3 = r5[0];
      if (!(!(r3 === r6))) {
        r3 = r5[1];
      } else {
        r8 = r8[7];
        r8 = r8.jsx;
        r4 = r4[9];
        r4 = Reflect.apply(r7, r1, [r4]);
        r7 = r4.IconPermissionReadOnly;
        r4 = {size: 16, color: null};
        r4.color = r6;
        r4 = Reflect.apply(r8, r1, [r7, r4]);
        r0 = 0;
        r5[r0] = r6;
        r0 = 1;
        r5[r0] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F18447 · permissionOptionsOf
  function make18447(env) {
    return H.capture(function permissionOptionsOf(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 32; continue; }
            r1 = r2.options;
            if (!r1) { block = 32; continue; }
            r1 = r2.options;
            r1 = r1.length;
            r0 = 0;
            if (r1 > r0) { block = 41; continue; }
          case 32:
            r1 = env;
            r1 = r1[10];
            block = 47; continue;
          case 41:
            r1 = r2.options;
          case 47:
            return r1;
        }
      }
    }, env);
  }

  // F18448 · currentPermissionOf
  function make18448(env) {
    return H.capture(function currentPermissionOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = "";
            if (!r3) { block = 16; continue; }
            r4 = r3.currentValue;
          case 16:
            r2 = H.scope(null);
            r2[0] = r4;
            if (r4) { block = 33; continue; }
            r1 = null;
            return r1;
          case 33:
            if (!r3) { block = 62; continue; }
            r5 = r3.options;
            if (!r5) { block = 62; continue; }
            r5 = r3.options;
            r5 = r5.length;
            r0 = 0;
            if (r5 > r0) { block = 71; continue; }
          case 62:
            r5 = env;
            r5 = r5[10];
            block = 77; continue;
          case 71:
            r5 = r3.options;
          case 77:
            r3 = r5.find;
            r2 = make29235(r2);
            r2 = Reflect.apply(r3, r5, [r2]);
            r1 = null;
            if (!(r2 == r1)) { block = 115; continue; }
            r3 = {value: null, name: null};
            r3.value = r4;
            r3.name = r4;
            r2 = r3;
          case 115:
            return r2;
        }
      }
    }, env);
  }

  // F18449 · PermissionTrigger
  function make18449(env) {
    return H.capture(function PermissionTrigger(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r27 = r4[0];
            r26 = r4[1];
            r3 = r26[8];
            r2 = void 0;
            r3 = Reflect.apply(r27, r2, [r3]);
            r3 = r3.c;
            r0 = 37;
            r5 = Reflect.apply(r3, r2, [r0]);
            r11 = r6.option;
            r17 = r6.open;
            r13 = r6.pending;
            r3 = r6.compact;
            r14 = r6.onToggle;
            r18 = false;
            if (r3 === r2) { block = 76; continue; }
            r18 = r3;
          case 76:
            r3 = r26[10];
            r3 = Reflect.apply(r27, r2, [r3]);
            r3 = r3.useT;
            r6 = Reflect.apply(r3, r2, []);
            r3 = r26[11];
            r3 = Reflect.apply(r27, r2, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r2, []);
            r16 = r3.colors;
            r3 = r5[0];
            if (!(r3 === r11)) { block = 150; continue; }
            r3 = r5[1];
            if (!(r3 === r13)) { block = 150; continue; }
            r3 = r5[2];
            if (!(r3 === r6)) { block = 150; continue; }
            r15 = r5[3];
            block = 341; continue;
          case 150:
            if (r13) { block = 302; continue; }
            r7 = r4[8];
            r3 = r11.value;
            r7 = r7[r3];
            if (!r7) { block = 208; continue; }
            r8 = r11.name;
            r3 = r11.value;
            if (r8 === r3) { block = 295; continue; }
            r8 = r11.name;
            r9 = r4[9];
            r3 = r11.value;
            r3 = r9[r3];
            if (r8 === r3) { block = 295; continue; }
          case 208:
            r9 = new RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "");
            r8 = r9.test;
            r3 = r11.name;
            r3 = Reflect.apply(r8, r9, [r3]);
            r10 = r11.name;
            if (r3) { block = 250; continue; }
            r3 = r10;
            block = 300; continue;
          case 250:
            r9 = r10.split;
            r8 = "-";
            r10 = Reflect.apply(r9, r10, [r8]);
            r9 = r10.map;
            r8 = make29234(r2);
            r10 = Reflect.apply(r9, r10, [r8]);
            r9 = r10.join;
            r8 = " ";
            r3 = Reflect.apply(r9, r10, [r8]);
            block = 300; continue;
          case 295:
            r3 = Reflect.apply(r6, r2, [r7]);
          case 300:
            block = 311; continue;
          case 302:
            r7 = "chat.composer.permissionSwitching";
            r3 = Reflect.apply(r6, r2, [r7]);
          case 311:
            r0 = 0;
            r5[r0] = r11;
            r0 = 1;
            r5[r0] = r13;
            r0 = 2;
            r5[r0] = r6;
            r0 = 3;
            r5[r0] = r3;
            r15 = r3;
          case 341:
            r8 = r18;
            if (!r8) { block = 357; continue; }
            r3 = r4[14];
            r8 = r3.permissionTriggerCompact;
          case 357:
            r7 = r5[4];
            r3 = r16.inputBg;
            if (!(r7 === r3)) { block = 377; continue; }
            r7 = r5[5];
            block = 416; continue;
          case 377:
            r3 = {backgroundColor: null};
            r9 = r16.inputBg;
            r3.backgroundColor = r9;
            r9 = r16.inputBg;
            r0 = 4;
            r5[r0] = r9;
            r0 = 5;
            r5[r0] = r3;
            r7 = r3;
          case 416:
            r3 = r5[6];
            if (!(r3 === r8)) { block = 438; continue; }
            r3 = r5[7];
            if (!(r3 === r7)) { block = 438; continue; }
            r10 = r5[8];
            block = 488; continue;
          case 438:
            r3 = r4[14];
            r9 = r3.permissionTrigger;
            r3 = [];
            r3[0] = r9;
            r3[1] = r8;
            r3[2] = r7;
            r0 = 6;
            r5[r0] = r8;
            r0 = 7;
            r5[r0] = r7;
            r0 = 8;
            r5[r0] = r3;
            r10 = r3;
          case 488:
            r9 = void 0;
            if (!r18) { block = 497; continue; }
            r9 = r4[12];
          case 497:
            r3 = r5[9];
            if (!(r3 === r6)) { block = 511; continue; }
            r8 = r5[10];
            block = 537; continue;
          case 511:
            r3 = "chat.composer.permissionMode";
            r3 = Reflect.apply(r6, r2, [r3]);
            r0 = 9;
            r5[r0] = r6;
            r0 = 10;
            r5[r0] = r3;
            r8 = r3;
          case 537:
            r3 = r5[11];
            if (!(r3 === r18)) { block = 559; continue; }
            r3 = r5[12];
            if (!(r3 === r15)) { block = 559; continue; }
            r7 = r5[13];
            block = 601; continue;
          case 559:
            r3 = void 0;
            if (!r18) { block = 577; continue; }
            r6 = {text: null};
            r6.text = r15;
            r3 = r6;
          case 577:
            r0 = 11;
            r5[r0] = r18;
            r0 = 12;
            r5[r0] = r15;
            r0 = 13;
            r5[r0] = r3;
            r7 = r3;
          case 601:
            r3 = r5[14];
            if (!(r3 === r17)) { block = 623; continue; }
            r3 = r5[15];
            if (!(r3 === r13)) { block = 623; continue; }
            r6 = r5[16];
            block = 669; continue;
          case 623:
            r3 = {expanded: null, busy: null, disabled: null};
            r3.expanded = r17;
            r3.busy = r13;
            r3.disabled = r13;
            r0 = 14;
            r5[r0] = r17;
            r0 = 15;
            r5[r0] = r13;
            r0 = 16;
            r5[r0] = r3;
            r6 = r3;
          case 669:
            r3 = r5[17];
            if (!(r3 === r11)) { block = 704; continue; }
            r3 = r5[18];
            if (!(r3 === r13)) { block = 704; continue; }
            r12 = r5[19];
            r3 = r16.textSecondary;
            if (!(r12 === r3)) { block = 704; continue; }
            r12 = r5[20];
            block = 823; continue;
          case 704:
            r3 = r4[7];
            r21 = r3.jsx;
            if (r13) { block = 752; continue; }
            r19 = r4[11];
            r3 = {value: null, color: null};
            r20 = r11.value;
            r3.value = r20;
            r20 = r16.textSecondary;
            r3.color = r20;
            r3 = Reflect.apply(r21, r2, [r19, r3]);
            block = 787; continue;
          case 752:
            r19 = r4[5];
            r20 = r19.ActivityIndicator;
            r19 = {size: "small", color: null};
            r22 = r16.textSecondary;
            r19.color = r22;
            r3 = Reflect.apply(r21, r2, [r20, r19]);
          case 787:
            r0 = 17;
            r5[r0] = r11;
            r0 = 18;
            r5[r0] = r13;
            r11 = r16.textSecondary;
            r0 = 19;
            r5[r0] = r11;
            r0 = 20;
            r5[r0] = r3;
            r12 = r3;
          case 823:
            r3 = r5[21];
            if (!(r3 === r18)) { block = 882; continue; }
            r3 = r5[22];
            if (!(r3 === r17)) { block = 882; continue; }
            r11 = r5[23];
            r3 = r16.textMuted;
            if (!(r11 === r3)) { block = 882; continue; }
            r11 = r5[24];
            r3 = r16.textSecondary;
            if (!(r11 === r3)) { block = 882; continue; }
            r3 = r5[25];
            if (!(r3 === r15)) { block = 882; continue; }
            r11 = r5[26];
            block = 1155; continue;
          case 882:
            r3 = null;
            if (r18) { block = 1100; continue; }
            r28 = r4[7];
            r21 = r28.jsxs;
            r20 = r28.Fragment;
            r23 = r28.jsx;
            r19 = r4[6];
            r22 = r19.default;
            r19 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r24 = r4[14];
            r25 = r24.permissionTriggerLabel;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r29 = r16.textSecondary;
            r25.color = r29;
            r24[1] = r25;
            r19.style = r24;
            r19.children = r15;
            r19 = Reflect.apply(r23, r2, [r22, r19]);
            r22 = [];
            r22[0] = r19;
            r25 = r28.jsx;
            r19 = r26[12];
            r19 = Reflect.apply(r27, r2, [r19]);
            r24 = r19.SpringRotate;
            r0 = 0;
            if (!r17) { block = 1015; continue; }
            r0 = 180;
          case 1015:
            r19 = {children: null};
            r23 = {degrees: null, children: null};
            r23.degrees = r0;
            r28 = r28.jsx;
            r26 = r26[9];
            r26 = Reflect.apply(r27, r2, [r26]);
            r27 = r26.IconChevronDownOutline14;
            r26 = {size: 14, color: null};
            r29 = r16.textMuted;
            r26.color = r29;
            r26 = Reflect.apply(r28, r2, [r27, r26]);
            r23.children = r26;
            r23 = Reflect.apply(r25, r2, [r24, r23]);
            r22[1] = r23;
            r19.children = r22;
            r3 = Reflect.apply(r21, r2, [r20, r19]);
          case 1100:
            r0 = 21;
            r5[r0] = r18;
            r0 = 22;
            r5[r0] = r17;
            r17 = r16.textMuted;
            r0 = 23;
            r5[r0] = r17;
            r16 = r16.textSecondary;
            r0 = 24;
            r5[r0] = r16;
            r0 = 25;
            r5[r0] = r15;
            r0 = 26;
            r5[r0] = r3;
            r11 = r3;
          case 1155:
            r3 = r5[27];
            if (!(r3 === r14)) { block = 1236; continue; }
            r3 = r5[28];
            if (!(r3 === r13)) { block = 1236; continue; }
            r3 = r5[29];
            if (!(r3 === r12)) { block = 1236; continue; }
            r3 = r5[30];
            if (!(r3 === r11)) { block = 1236; continue; }
            r3 = r5[31];
            if (!(r3 === r10)) { block = 1236; continue; }
            r3 = r5[32];
            if (!(r3 === r9)) { block = 1236; continue; }
            r3 = r5[33];
            if (!(r3 === r8)) { block = 1236; continue; }
            r3 = r5[34];
            if (!(r3 === r7)) { block = 1236; continue; }
            r3 = r5[35];
            if (!(r3 === r6)) { block = 1236; continue; }
            r3 = r5[36];
            block = 1383; continue;
          case 1236:
            r15 = r4[7];
            r16 = r15.jsxs;
            r4 = r4[3];
            r15 = r4.default;
            r4 = {style: null, onPress: null, disabled: null, hitSlop: null, accessibilityLabel: null, accessibilityValue: null, accessibilityState: null, children: null};
            r4.style = r10;
            r4.onPress = r14;
            r4.disabled = r13;
            r4.hitSlop = r9;
            r4.accessibilityLabel = r8;
            r4.accessibilityValue = r7;
            r4.accessibilityState = r6;
            r17 = [];
            r17[0] = r12;
            r17[1] = r11;
            r4.children = r17;
            r4 = Reflect.apply(r16, r2, [r15, r4]);
            r0 = 27;
            r5[r0] = r14;
            r0 = 28;
            r5[r0] = r13;
            r0 = 29;
            r5[r0] = r12;
            r0 = 30;
            r5[r0] = r11;
            r0 = 31;
            r5[r0] = r10;
            r0 = 32;
            r5[r0] = r9;
            r0 = 33;
            r5[r0] = r8;
            r0 = 34;
            r5[r0] = r7;
            r0 = 35;
            r5[r0] = r6;
            r0 = 36;
            r5[r0] = r4;
            r3 = r4;
          case 1383:
            return r3;
        }
      }
    }, env);
  }

  // F18450 · PermissionMenu
  function make18450(env) {
    return H.capture(function PermissionMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r11 = r5[0];
            r4 = r5[1];
            r6 = r4[8];
            r1 = void 0;
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.c;
            r0 = 17;
            r6 = Reflect.apply(r6, r1, [r0]);
            r12 = r5[4];
            r7 = r12.useState;
            r2 = null;
            r9 = Reflect.apply(r7, r1, [r2]);
            r8 = r9;
            r7 = H.begin(r8);
            r9 = r8;
            step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
            r10 = r7;
            r2 = r10 === r1;
            r10 = void 0;
            if (r2) { block = 79; continue; }
            r10 = r9;
          case 79:
            r13 = void 0;
            if (r2) { block = 109; continue; }
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r9 = r7;
            r3 = r9 === r1;
            r13 = void 0;
            r2 = r3;
            if (r3) { block = 109; continue; }
            r13 = r8;
            r2 = r3;
          case 109:
            if (r2) { block = 115; continue; }
            H.close(r7, false);
          case 115:
            r7 = H.scope(null);
            r9 = arg1;
            r8 = r4[13];
            r8 = Reflect.apply(r11, r1, [r8]);
            r8 = r8.useComposerMenuAnchor;
            r8 = Reflect.apply(r8, r1, [r13]);
            r13 = r8.ref;
            r14 = r8.onLayout;
            r7[0] = r14;
            r15 = r8.onPress;
            r7[1] = r15;
            r8 = r9.open;
            if (!r8) { block = 188; continue; }
            r16 = r9.permissions;
            r2 = !r16;
            r8 = !r2;
          case 188:
            r7[2] = r8;
            r16 = r6[0];
            if (!(r16 === r15)) { block = 218; continue; }
            r16 = r6[1];
            if (!(r16 === r8)) { block = 218; continue; }
            r17 = r6[2];
            r16 = r6[3];
            block = 268; continue;
          case 218:
            r18 = make29236(r7);
            r19 = [];
            r19[0] = r8;
            r19[1] = r15;
            r0 = 0;
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r8;
            r0 = 2;
            r6[r0] = r18;
            r0 = 3;
            r6[r0] = r19;
            r16 = r19;
            r17 = r18;
          case 268:
            r12 = r12.useEffect;
            r12 = Reflect.apply(r12, r1, [r17, r16]);
            r12 = r6[4];
            if (!(r12 === r15)) { block = 309; continue; }
            r12 = r6[5];
            if (!(r12 === r14)) { block = 309; continue; }
            r12 = r6[6];
            if (!(r12 === r8)) { block = 309; continue; }
            r12 = r6[7];
            block = 345; continue;
          case 309:
            r7 = make29237(r7);
            r0 = 4;
            r6[r0] = r15;
            r0 = 5;
            r6[r0] = r14;
            r0 = 6;
            r6[r0] = r8;
            r0 = 7;
            r6[r0] = r7;
            r12 = r7;
          case 345:
            r7 = r6[8];
            if (!(r7 === r13)) { block = 367; continue; }
            r7 = r6[9];
            if (!(r7 === r12)) { block = 367; continue; }
            r8 = r6[10];
            block = 447; continue;
          case 367:
            r7 = r5[7];
            r15 = r7.jsx;
            r7 = r5[5];
            r14 = r7.View;
            r7 = {ref: null, collapsable: false, style: null, pointerEvents: "none", onLayout: null};
            r7.ref = r13;
            r16 = r5[14];
            r16 = r16.permissionAnchor;
            r7.style = r16;
            r7.onLayout = r12;
            r7 = Reflect.apply(r15, r1, [r14, r7]);
            r0 = 8;
            r6[r0] = r13;
            r0 = 9;
            r6[r0] = r12;
            r0 = 10;
            r6[r0] = r7;
            r8 = r7;
          case 447:
            r7 = r6[11];
            if (!(r7 === r10)) { block = 469; continue; }
            r7 = r6[12];
            if (!(r7 === r9)) { block = 469; continue; }
            r7 = r6[13];
            block = 566; continue;
          case 469:
            r13 = r5[7];
            r12 = r13.jsx;
            r4 = r4[14];
            r4 = Reflect.apply(r11, r1, [r4]);
            r11 = r4.ComposerOverlay;
            r4 = {children: null};
            r15 = r13.jsx;
            r14 = r5[13];
            r13 = {};
            r21 = r13;
            r20 = r9;
            r16 = H.spread(r21, r20);
            H.own(r13, "anchor", r10);
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r4.children = r13;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 11;
            r6[r0] = r10;
            r0 = 12;
            r6[r0] = r9;
            r0 = 13;
            r6[r0] = r4;
            r7 = r4;
          case 566:
            r4 = r6[14];
            if (!(r4 === r8)) { block = 588; continue; }
            r4 = r6[15];
            if (!(r4 === r7)) { block = 588; continue; }
            r4 = r6[16];
            block = 654; continue;
          case 588:
            r5 = r5[7];
            r10 = r5.jsxs;
            r9 = r5.Fragment;
            r5 = {children: null};
            r11 = [];
            r11[0] = r8;
            r11[1] = r7;
            r5.children = r11;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 14;
            r6[r0] = r8;
            r0 = 15;
            r6[r0] = r7;
            r0 = 16;
            r6[r0] = r5;
            r4 = r5;
          case 654:
            return r4;
        }
      }
    }, env);
  }

  // F18451 · PermissionMenuLayer
  function make18451(env) {
    return H.capture(function PermissionMenuLayer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r26 = env;
            r15 = H.scope(env);
            r4 = arg1;
            r20 = r4.open;
            r22 = r4.permissions;
            r15[0] = r22;
            r5 = r4.onChange;
            r15[1] = r5;
            r25 = r4.onClose;
            r15[2] = r25;
            r10 = r4.anchor;
            r16 = r4.globalDefault;
            r15[3] = r16;
            r1 = void 0;
            r15[4] = r1;
            r15[5] = r1;
            r15[6] = r1;
            r15[7] = r1;
            r15[8] = r1;
            r15[9] = r1;
            r9 = r26[0];
            r8 = r26[1];
            r4 = r8[10];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.useT;
            r17 = Reflect.apply(r4, r1, []);
            r15[4] = r17;
            r4 = r8[11];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r29 = r4.colors;
            r15[5] = r29;
            r4 = r8[15];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.useDialog;
            r4 = Reflect.apply(r4, r1, []);
            r4 = r4.confirm;
            r15[6] = r4;
            r4 = r8[16];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.menuStyles;
            r4 = Reflect.apply(r4, r1, [r29]);
            r15[7] = r4;
            if (!r22) { block = 226; continue; }
            r4 = r22.options;
            if (!r4) { block = 226; continue; }
            r4 = r22.options;
            r4 = r4.length;
            r0 = 0;
            if (r4 > r0) { block = 232; continue; }
          case 226:
            r24 = r26[10];
            block = 238; continue;
          case 232:
            r24 = r22.options;
          case 238:
            r7 = r20;
            if (!r20) { block = 250; continue; }
            r2 = !r22;
            r7 = !r2;
          case 250:
            r15[8] = r7;
            r4 = r26[4];
            r5 = r4.useState;
            r2 = false;
            r6 = Reflect.apply(r5, r1, [r2]);
            r11 = r6;
            r5 = H.begin(r11);
            r6 = r11;
            step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
            r12 = r5;
            r2 = r12 === r1;
            r13 = void 0;
            if (r2) { block = 298; continue; }
            r13 = r6;
          case 298:
            r6 = void 0;
            if (r2) { block = 328; continue; }
            step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
            r12 = r5;
            r3 = r12 === r1;
            r6 = void 0;
            r2 = r3;
            if (r3) { block = 328; continue; }
            r6 = r11;
            r2 = r3;
          case 328:
            r15[9] = r6;
            if (r2) { block = 338; continue; }
            H.close(r5, false);
          case 338:
            r5 = r8[17];
            r5 = Reflect.apply(r9, r1, [r5]);
            r6 = r5.useAnchoredMenuPlacement;
            r2 = null;
            r5 = null;
            if (!r7) { block = 363; continue; }
            r5 = r10;
          case 363:
            r5 = Reflect.apply(r6, r1, [r5]);
            r14 = r5.layerRef;
            r18 = r5.onLayerLayout;
            r10 = r5.rects;
            r5 = r4.useRef;
            r21 = Reflect.apply(r5, r1, [r2]);
            if (!r7) { block = 474; continue; }
            if (!r10) { block = 474; continue; }
            r5 = {left: null, bottom: null};
            r6 = r10.anchor;
            r6 = r6.x;
            r5.left = r6;
            r6 = r10.layer;
            r11 = r6.height;
            r6 = r10.anchor;
            r6 = r6.y;
            r11 = r11 - r6;
            r6 = r10.anchor;
            r6 = r6.height;
            r6 = r11 - r6;
            r5.bottom = r6;
            r21.current = r5;
          case 474:
            r5 = r8[18];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.useInnerOverlayBack;
            r5 = Reflect.apply(r5, r1, [r7, r25]);
            r6 = r4.useEffect;
            r5 = [];
            r5[0] = r7;
            r5[1] = r25;
            r4 = make29238(r15);
            r4 = Reflect.apply(r6, r1, [r4, r5]);
            r12 = r26[7];
            r6 = r12.jsxs;
            r11 = r26[5];
            r5 = r11.View;
            r4 = {ref: null, collapsable: false, style: null, pointerEvents: "box-none", onLayout: null, children: null};
            r4.ref = r14;
            r14 = r26[14];
            r19 = r14.permissionLayer;
            r4.style = r19;
            r4.onLayout = r18;
            r18 = null;
            if (!r7) { block = 623; continue; }
            r23 = r12.jsx;
            r19 = r11.Pressable;
            r7 = {style: null, onPress: null, accessibilityElementsHidden: true, importantForAccessibility: "no"};
            r27 = r11.StyleSheet;
            r27 = r27.absoluteFill;
            r7.style = r27;
            r7.onPress = r25;
            r18 = Reflect.apply(r23, r1, [r19, r7]);
          case 623:
            r7 = [];
            r7[0] = r18;
            r19 = r12.jsxs;
            r18 = r8[12];
            r18 = Reflect.apply(r9, r1, [r18]);
            r18 = r18.MenuPresence;
            if (!r20) { block = 660; continue; }
            r3 = !r22;
            r20 = !r3;
          case 660:
            if (!r20) { block = 669; continue; }
            r3 = !r10;
            r20 = !r3;
          case 669:
            r10 = {visible: null, style: null, children: null};
            r10.visible = r20;
            r23 = r14.permissionMenu;
            r20 = [];
            r20[0] = r23;
            r21 = r21.current;
            r20[1] = r21;
            r21 = {backgroundColor: null};
            r23 = r29.menuBg;
            r21.backgroundColor = r23;
            r20[2] = r21;
            r10.style = r20;
            r21 = null;
            if (!r22) { block = 765; continue; }
            r23 = r24.filter;
            r20 = make29239(r1);
            r24 = Reflect.apply(r23, r24, [r20]);
            r23 = r24.map;
            r20 = make29240(r15);
            r21 = Reflect.apply(r23, r24, [r20]);
          case 765:
            r20 = [];
            r20[0] = r21;
            r21 = null;
            if (!r22) { block = 1251; continue; }
            r21 = null;
            if (!r16) { block = 1251; continue; }
            r24 = r12.jsxs;
            r22 = r26[3];
            r23 = r22.default;
            r22 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, children: null};
            r25 = r14.permissionRow;
            r22.style = r25;
            r31 = "host.field.defaultPreset";
            r32 = Reflect.apply(r17, r1, [r31]);
            r28 = r16.current;
            r33 = r16.current;
            r25 = r26[8];
            r25 = r25[r28];
            if (!r25) { block = 869; continue; }
            if (r33 === r28) { block = 944; continue; }
            r27 = r26[9];
            r27 = r27[r28];
            if (r33 === r27) { block = 944; continue; }
          case 869:
            r28 = new RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "");
            r27 = r28.test;
            r27 = Reflect.apply(r27, r28, [r33]);
            r30 = r33;
            if (!r27) { block = 949; continue; }
            r28 = r33.split;
            r27 = "-";
            r33 = Reflect.apply(r28, r33, [r27]);
            r28 = r33.map;
            r27 = make29234(r1);
            r33 = Reflect.apply(r28, r33, [r27]);
            r28 = r33.join;
            r27 = " ";
            r30 = Reflect.apply(r28, r33, [r27]);
            block = 949; continue;
          case 944:
            r30 = Reflect.apply(r17, r1, [r25]);
          case 949:
            r25 = globalThis;
            r25 = H.globalValue("HermesInternal");
            r28 = r25.concat;
            r27 = "：";
            r25 = "";
            r25 = Reflect.apply(r28, r25, [r32, r27, r30]);
            r22.accessibilityLabel = r25;
            r25 = {expanded: null};
            r25.expanded = r13;
            r22.accessibilityState = r25;
            r25 = r16.saving;
            r22.disabled = r25;
            r25 = make29241(r15);
            r22.onPress = r25;
            r28 = r12.jsx;
            r25 = r8[9];
            r25 = Reflect.apply(r9, r1, [r25]);
            r27 = r25.IconSettingsOutline16;
            r25 = {size: 16, color: null};
            r30 = r29.textSecondary;
            r25.color = r30;
            r27 = Reflect.apply(r28, r1, [r27, r25]);
            r25 = [];
            r25[0] = r27;
            r30 = r12.jsx;
            r27 = r26[6];
            r28 = r27.default;
            r27 = {numberOfLines: 1, style: null, children: null};
            r33 = r14.permissionRowText;
            r32 = [];
            r32[0] = r33;
            r33 = {color: null};
            r34 = r29.textSecondary;
            r33.color = r34;
            r32[1] = r33;
            r27.style = r32;
            r31 = Reflect.apply(r17, r1, [r31]);
            r27.children = r31;
            r27 = Reflect.apply(r30, r1, [r28, r27]);
            r25[1] = r27;
            r28 = r12.jsx;
            r27 = r26[11];
            r26 = {value: null, color: null};
            r30 = r16.current;
            r26.value = r30;
            r30 = r29.textSecondary;
            r26.color = r30;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r25[2] = r26;
            r28 = r12.jsx;
            r26 = r8[9];
            r26 = Reflect.apply(r9, r1, [r26]);
            r27 = r26.IconChevronDownOutline14;
            r26 = {size: 14, color: null};
            r29 = r29.textMuted;
            r26.color = r29;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r25[3] = r26;
            r22.children = r25;
            r21 = Reflect.apply(r24, r1, [r23, r22]);
          case 1251:
            r20[1] = r21;
            r10.children = r20;
            r10 = Reflect.apply(r19, r1, [r18, r10]);
            r7[1] = r10;
            r10 = r12.jsx;
            r8 = r8[16];
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.BottomMenuModal;
            if (!r13) { block = 1298; continue; }
            r3 = !r16;
            r13 = !r3;
          case 1298:
            r8 = {visible: null, title: null, onCancel: null, children: null};
            r8.visible = r13;
            r13 = "host.field.defaultPreset";
            r13 = Reflect.apply(r17, r1, [r13]);
            r8.title = r13;
            r13 = make29242(r15);
            r8.onCancel = r13;
            r13 = r12.jsx;
            r12 = r11.ScrollView;
            r11 = {style: null, showsVerticalScrollIndicator: false, children: null};
            r14 = r14.globalSheetList;
            r11.style = r14;
            r14 = null;
            if (!r16) { block = 1391; continue; }
            r17 = r16.options;
            r16 = r17.map;
            r15 = make29243(r15);
            r14 = Reflect.apply(r16, r17, [r15]);
          case 1391:
            r11.children = r14;
            r11 = Reflect.apply(r13, r1, [r12, r11]);
            r8.children = r11;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r7[2] = r8;
            r4.children = r7;
            r4 = Reflect.apply(r6, r1, [r5, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F29234
  function make29234(env) {
    return H.capture(function fn29234(arg1) {
      const get_charAt = arg1.charAt;
      const value = Reflect.apply(get_charAt, arg1, [0]);
      const get_toUpperCase = value.toUpperCase;
      const value2 = Reflect.apply(get_toUpperCase, value, []);
      const get_slice = arg1.slice;
      const value3 = Reflect.apply(get_slice, arg1, [1]);
      return value2 + value3;
    }, env);
  }

  // F29235
  function make29235(env) {
    return H.capture(function fn29235(arg1) {
      const get_value = arg1.value;
      const value = env[0];
      return get_value === value;
    }, env);
  }

  // F29236 · t0
  function make29236(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[2];
      if (r2) {
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29237 · t2
  function make29237(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r0 = void 0;
      r2 = arg1;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r1[2];
      if (r2) {
        r1 = r1[1];
        r1 = Reflect.apply(r1, r0, []);
      }
      return r0;
    }, env);
  }

  // F29238
  function make29238(env) {
    return H.capture(function fn29238() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[8];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r3 = env.p;
      r3 = r3[5];
      r5 = r3.BackHandler;
      r4 = r5.addEventListener;
      r3 = "hardwareBackPress";
      r2 = make35191(r2);
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1[0] = r2;
      r1 = make35192(r1);
      return r1;
    }, env);
  }

  // F29239
  function make29239(env) {
    return H.capture(function fn29239(arg1) {
      const get_value = arg1.value;
      return get_value !== "custom";
    }, env);
  }

  // F29240
  function make29240(env) {
    return H.capture(function fn29240(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r6 = H.scope(env);
            r2 = arg1;
            r6[0] = r2;
            r10 = env.p;
            r8 = r10[7];
            r5 = r8.jsxs;
            r3 = r10[3];
            r4 = r3.default;
            r3 = {style: null, feedbackDisabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
            r11 = r10[14];
            r7 = r11.permissionRow;
            r3.style = r7;
            r7 = r17[1];
            r0 = !r7;
            if (!r7) { block = 87; continue; }
            r9 = r2.value;
            r7 = r17[0];
            r7 = r7.currentValue;
            r0 = r9 === r7;
          case 87:
            r3.feedbackDisabled = r0;
            r12 = r17[4];
            r13 = r10[8];
            r7 = r2.value;
            r9 = r13[r7];
            if (!r9) { block = 147; continue; }
            r14 = r2.name;
            r7 = r2.value;
            if (r14 === r7) { block = 236; continue; }
            r14 = r2.name;
            r15 = r10[9];
            r7 = r2.value;
            r7 = r15[r7];
            if (r14 === r7) { block = 236; continue; }
          case 147:
            r15 = new RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "");
            r14 = r15.test;
            r7 = r2.name;
            r7 = Reflect.apply(r14, r15, [r7]);
            r16 = r2.name;
            if (r7) { block = 189; continue; }
            r7 = r16;
            block = 243; continue;
          case 189:
            r15 = r16.split;
            r14 = "-";
            r16 = Reflect.apply(r15, r16, [r14]);
            r15 = r16.map;
            r0 = void 0;
            r14 = make29234(r0);
            r16 = Reflect.apply(r15, r16, [r14]);
            r15 = r16.join;
            r14 = " ";
            r7 = Reflect.apply(r15, r16, [r14]);
            block = 243; continue;
          case 236:
            r0 = void 0;
            r7 = Reflect.apply(r12, r0, [r9]);
          case 243:
            r3.accessibilityLabel = r7;
            r7 = {selected: null};
            r15 = r2.value;
            r14 = r17[0];
            r9 = r14.currentValue;
            r0 = r15 === r9;
            r7.selected = r0;
            r3.accessibilityState = r7;
            r6 = make35193(r6);
            r3.onPress = r6;
            r15 = r8.jsx;
            r9 = r10[11];
            r6 = {value: null, color: null};
            r7 = r2.value;
            r6.value = r7;
            r16 = r2.value;
            r7 = r14.currentValue;
            if (r16 === r7) { block = 339; continue; }
            r7 = r17[5];
            r16 = r7.text;
            block = 351; continue;
          case 339:
            r18 = r17[5];
            r16 = r18.accent;
            r7 = r18;
          case 351:
            r6.color = r16;
            r0 = void 0;
            r9 = Reflect.apply(r15, r0, [r9, r6]);
            r6 = [];
            r6[0] = r9;
            r9 = r8.jsx;
            r8 = r10[6];
            r8 = r8.default;
            r15 = r11.permissionRowText;
            r11 = [];
            r11[0] = r15;
            r15 = r2.value;
            r14 = r14.currentValue;
            if (r15 === r14) { block = 421; continue; }
            r15 = r7.text;
            block = 426; continue;
          case 421:
            r15 = r7.accent;
          case 426:
            r7 = {numberOfLines: 1, style: null, children: null};
            r14 = {color: null};
            r14.color = r15;
            r11[1] = r14;
            r7.style = r11;
            r11 = r2.value;
            r11 = r13[r11];
            if (!r11) { block = 502; continue; }
            r14 = r2.name;
            r13 = r2.value;
            if (r14 === r13) { block = 589; continue; }
            r13 = r2.name;
            r14 = r10[9];
            r10 = r2.value;
            r10 = r14[r10];
            if (r13 === r10) { block = 589; continue; }
          case 502:
            r14 = new RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "");
            r13 = r14.test;
            r10 = r2.name;
            r10 = Reflect.apply(r13, r14, [r10]);
            r15 = r2.name;
            if (r10) { block = 544; continue; }
            r10 = r15;
            block = 594; continue;
          case 544:
            r14 = r15.split;
            r13 = "-";
            r15 = Reflect.apply(r14, r15, [r13]);
            r14 = r15.map;
            r13 = make29234(r0);
            r15 = Reflect.apply(r14, r15, [r13]);
            r14 = r15.join;
            r13 = " ";
            r10 = Reflect.apply(r14, r15, [r13]);
            block = 594; continue;
          case 589:
            r10 = Reflect.apply(r12, r0, [r11]);
          case 594:
            r7.children = r10;
            r7 = Reflect.apply(r9, r0, [r8, r7]);
            r6[1] = r7;
            r3.children = r6;
            r2 = r2.value;
            r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F29241 · onPress
  function make29241(env) {
    return H.capture(function onPress() {
      const value = env[9];
      value(true);
      const value2 = env[2];
      value2();
      return void 0;
    }, env);
  }

  // F29242 · onCancel
  function make29242(env) {
    return H.capture(function onCancel() {
      const value = env[9];
      return value(false);
    }, env);
  }

  // F29243
  function make29243(env) {
    return H.capture(function fn29243(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r7 = H.scope(env);
            r4 = arg1;
            r7[0] = r4;
            r10 = r9[3];
            r1 = r10.current;
            r0 = r4 === r1;
            r8 = env.p;
            r6 = r8[7];
            r3 = r6.jsx;
            r1 = r8[3];
            r2 = r1.default;
            r1 = {style: null, disabled: null, feedbackDisabled: null, accessibilityRole: "button", accessibilityState: null, onPress: null, children: null};
            r5 = r9[7];
            r11 = r5.item;
            r1.style = r11;
            r10 = r10.saving;
            r1.disabled = r10;
            r1.feedbackDisabled = r0;
            r10 = {selected: null};
            r10.selected = r0;
            r1.accessibilityState = r10;
            r7 = make35194(r7);
            r1.onPress = r7;
            r7 = r6.jsx;
            r6 = r8[6];
            r6 = r6.default;
            r5 = r5.itemText;
            r10 = [];
            r10[0] = r5;
            r11 = null;
            if (!r0) { block = 162; continue; }
            r5 = {color: null};
            r12 = r9[5];
            r12 = r12.accent;
            r5.color = r12;
            r11 = r5;
          case 162:
            r5 = {style: null, numberOfLines: 2, children: null};
            r10[1] = r11;
            r5.style = r10;
            r10 = r9[4];
            r9 = r8[8];
            r9 = r9[r4];
            if (!r9) { block = 211; continue; }
            if (r4 === r4) { block = 288; continue; }
            r8 = r8[9];
            r8 = r8[r4];
            if (r4 === r8) { block = 288; continue; }
          case 211:
            r11 = new RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "");
            r8 = r11.test;
            r11 = Reflect.apply(r8, r11, [r4]);
            r8 = r4;
            if (!r11) { block = 295; continue; }
            r12 = r4.split;
            r11 = "-";
            r13 = Reflect.apply(r12, r4, [r11]);
            r12 = r13.map;
            r0 = void 0;
            r11 = make29234(r0);
            r13 = Reflect.apply(r12, r13, [r11]);
            r12 = r13.join;
            r11 = " ";
            r8 = Reflect.apply(r12, r13, [r11]);
            block = 295; continue;
          case 288:
            r0 = void 0;
            r8 = Reflect.apply(r10, r0, [r9]);
          case 295:
            r5.children = r8;
            r0 = void 0;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            r1.children = r5;
            r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
            return r1;
        }
      }
    }, env);
  }

  // F35191
  function make35191(env) {
    return H.capture(function fn35191() {
      const value = env[2];
      value();
      return true;
    }, env);
  }

  // F35192
  function make35192(env) {
    return H.capture(function fn35192() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F35193 · onPress
  function make35193(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[0];
            r4 = r2.value;
            r3 = "danger-full-access";
            if (r4 === r3) { block = 47; continue; }
            r3 = env.p;
            r3 = r3[1];
            r0 = null;
            if (r3 == r0) { block = 75; continue; }
            r2 = r2.value;
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            block = 75; continue;
          case 47:
            r2 = env.p.p;
            r2 = r2[2];
            r2 = r2.default;
            r0 = void 0;
            r1 = make37868(r1);
            r1 = Reflect.apply(r2, r0, [r1]);
            r1 = Reflect.apply(r1, r0, []);
          case 75:
            r1 = env.p;
            r1 = r1[2];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, []);
            return r0;
        }
      }
    }, env);
  }

  // F35194 · onPress
  function make35194(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env.p;
            r2 = r6[9];
            r1 = false;
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
            r5 = r6[3];
            r4 = r5.onChange;
            r2 = env;
            r3 = r2[0];
            r2 = env.p.p;
            r7 = r6[4];
            r6 = r2[8];
            r6 = r6[r3];
            if (!r6) { block = 67; continue; }
            if (r3 === r3) { block = 142; continue; }
            r2 = r2[9];
            r2 = r2[r3];
            if (r3 === r2) { block = 142; continue; }
          case 67:
            r8 = new RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "");
            r2 = r8.test;
            r8 = Reflect.apply(r2, r8, [r3]);
            r2 = r3;
            if (!r8) { block = 147; continue; }
            r9 = r3.split;
            r8 = "-";
            r10 = Reflect.apply(r9, r3, [r8]);
            r9 = r10.map;
            r8 = make29234(r0);
            r10 = Reflect.apply(r9, r10, [r8]);
            r9 = r10.join;
            r8 = " ";
            r2 = Reflect.apply(r9, r10, [r8]);
            block = 147; continue;
          case 142:
            r2 = Reflect.apply(r7, r0, [r6]);
          case 147:
            r2 = Reflect.apply(r4, r5, [r3, r2]);
            return r0;
        }
      }
    }, env);
  }

  // F37868
  function make37868(env) {
    return H.capture(function fn37868() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make38760(scope));
    }, env);
  }

  // F38760 · ?anon_0_
  function make38760(env) {
    return H.capture(function fn38760() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 347; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 310; continue; }
              handler = 299;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 155; continue; }
              r5 = 1;
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 127; continue; }
              if (!r0) { block = 108; continue; }
              r5 = r1[0];
              r5 = r5.p;
              r8 = r5[1];
              r5 = null;
              if (r8 == r5) { block = 108; continue; }
              r5 = r1[0];
              r5 = r5[0];
              r7 = r5.value;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
            case 108:
              handler = 299;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 127:
              handler = 299;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 146:
              handler = 299;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 155:
              handler = 299;
              r5 = 1;
              if (r3 === r5) { block = 290; continue; }
              if (r3 === r4) { block = 271; continue; }
              r7 = env.p;
              r1[0] = r7;
              r7 = r7.p;
              r9 = r7[6];
              r8 = {title: null, message: null, confirmText: null};
              r11 = r7[4];
              r10 = "chat.composer.dangerTitle";
              r7 = void 0;
              r10 = Reflect.apply(r11, r7, [r10]);
              r8.title = r10;
              r10 = "chat.composer.dangerBody";
              r10 = Reflect.apply(r11, r7, [r10]);
              r8.message = r10;
              r10 = "chat.composer.dangerConfirm";
              r10 = Reflect.apply(r11, r7, [r10]);
              r8.confirmText = r10;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 271:
              handler = 299;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 290:
              handler = 299;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 299:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 310:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 345; continue; }
              if (r3 === r4) { block = 333; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 333:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 345:
              handler = -1;
              throw r0;
            case 347:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  return make2830(void 0);
};
