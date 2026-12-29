// Metro 2505 · DevicePickerDialog
module.exports = function(H) {
  // F2506
  function make2506(env) {
    return H.capture(function module2505(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_DevicePickerDialog = make17174(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DevicePickerDialog = fn_DevicePickerDialog;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[0];
      const imported8 = metroRequire(value11);
      const get_default4 = imported8.default;
      const value12 = dependencies[5];
      const imported9 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[5] = value13;
      const value14 = dependencies[6];
      const imported10 = metroRequire(value14);
      scope[6] = imported10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {backdrop: null, card: null, title: null, list: null, actions: null, cancel: null};
      const value16 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 32};
      value15.backdrop = value16;
      const value17 = {width: "100%", maxWidth: 380, borderRadius: 16, borderCurve: "continuous", paddingTop: 20, paddingBottom: 12};
      value15.card = value17;
      const value18 = {fontSize: 16, fontWeight: "700", textAlign: "center", paddingHorizontal: 20};
      value15.title = value18;
      const value19 = {marginTop: 14, maxHeight: 320};
      value15.list = value19;
      const value20 = {flexDirection: "row", justifyContent: "center", marginTop: 12, paddingHorizontal: 12};
      value15.actions = value20;
      const value21 = {flex: 1};
      value15.cancel = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[7] = value22;
      exports.default = fn_DevicePickerDialog;
      return void 0;
    }, env);
  }

  // F17174 · DevicePickerDialog
  function make17174(env) {
    return H.capture(function DevicePickerDialog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r20 = r4[0];
            r19 = r4[1];
            r5 = r19[7];
            r1 = void 0;
            r5 = Reflect.apply(r20, r1, [r5]);
            r5 = r5.c;
            r0 = 47;
            r5 = Reflect.apply(r5, r1, [r0]);
            r6 = r3.visible;
            r16 = r3.devices;
            r10 = r3.onPick;
            r8 = r3.onCancel;
            r14 = r3.title;
            r15 = r3.hint;
            r3 = r19[8];
            r3 = Reflect.apply(r20, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r13 = r3.colors;
            r3 = r19[9];
            r3 = Reflect.apply(r20, r1, [r3]);
            r3 = r3.useT;
            r12 = Reflect.apply(r3, r1, []);
            r7 = r5[0];
            r3 = globalThis;
            r11 = H.globalValue("Symbol");
            r9 = r11.for;
            r3 = "react.memo_cache_sentinel";
            r3 = Reflect.apply(r9, r11, [r3]);
            if (r7 === r3) { block = 148; continue; }
            r7 = r5[0];
            block = 167; continue;
          case 148:
            r3 = {fromScale: 0.96};
            r0 = 0;
            r5[r0] = r3;
            r7 = r3;
          case 167:
            r3 = r19[10];
            r3 = Reflect.apply(r20, r1, [r3]);
            r3 = r3.useSpringPresence;
            r18 = Reflect.apply(r3, r1, [r6, r7]);
            r3 = r18.mounted;
            if (r3) { block = 201; continue; }
            r2 = null;
            return r2;
          case 201:
            r7 = r5[1];
            r3 = r18.backdropStyle;
            if (!(r7 === r3)) { block = 221; continue; }
            r21 = r5[2];
            block = 277; continue;
          case 221:
            r3 = r4[2];
            r3 = r3.StyleSheet;
            r7 = r3.absoluteFill;
            r3 = [];
            r3[0] = r7;
            r7 = r18.backdropStyle;
            r3[1] = r7;
            r7 = r18.backdropStyle;
            r0 = 1;
            r5[r0] = r7;
            r0 = 2;
            r5[r0] = r3;
            r21 = r3;
          case 277:
            r7 = "none";
            r17 = r7;
            if (!r6) { block = 291; continue; }
            r17 = "auto";
          case 291:
            r3 = r5[3];
            if (!(r3 === r12)) { block = 305; continue; }
            r9 = r5[4];
            block = 331; continue;
          case 305:
            r3 = "common.cancel";
            r3 = Reflect.apply(r12, r1, [r3]);
            r0 = 3;
            r5[r0] = r12;
            r0 = 4;
            r5[r0] = r3;
            r9 = r3;
          case 331:
            r3 = r5[5];
            if (!(r3 === r8)) { block = 353; continue; }
            r3 = r5[6];
            if (!(r3 === r9)) { block = 353; continue; }
            r11 = r5[7];
            block = 421; continue;
          case 353:
            r3 = r4[6];
            r23 = r3.jsx;
            r3 = r19[11];
            r3 = Reflect.apply(r20, r1, [r3]);
            r22 = r3.ModalBackdrop;
            r3 = {onDismiss: null, accessibilityLabel: null};
            r3.onDismiss = r8;
            r3.accessibilityLabel = r9;
            r3 = Reflect.apply(r23, r1, [r22, r3]);
            r0 = 5;
            r5[r0] = r8;
            r0 = 6;
            r5[r0] = r9;
            r0 = 7;
            r5[r0] = r3;
            r11 = r3;
          case 421:
            r3 = r5[8];
            if (!(r3 === r21)) { block = 451; continue; }
            r3 = r5[9];
            if (!(r3 === r17)) { block = 451; continue; }
            r3 = r5[10];
            if (!(r3 === r11)) { block = 451; continue; }
            r9 = r5[11];
            block = 533; continue;
          case 451:
            r3 = r4[6];
            r23 = r3.jsx;
            r3 = r4[3];
            r3 = r3.default;
            r22 = r3.View;
            r3 = {style: null, pointerEvents: null, children: null};
            r3.style = r21;
            r3.pointerEvents = r17;
            r3.children = r11;
            r3 = Reflect.apply(r23, r1, [r22, r3]);
            r0 = 8;
            r5[r0] = r21;
            r0 = 9;
            r5[r0] = r17;
            r0 = 10;
            r5[r0] = r11;
            r0 = 11;
            r5[r0] = r3;
            r9 = r3;
          case 533:
            r11 = r5[12];
            r3 = r13.menuBg;
            if (!(r11 === r3)) { block = 553; continue; }
            r17 = r5[13];
            block = 592; continue;
          case 553:
            r3 = {backgroundColor: null};
            r11 = r13.menuBg;
            r3.backgroundColor = r11;
            r11 = r13.menuBg;
            r0 = 12;
            r5[r0] = r11;
            r0 = 13;
            r5[r0] = r3;
            r17 = r3;
          case 592:
            r11 = r5[14];
            r3 = r18.contentStyle;
            if (!(r11 === r3)) { block = 620; continue; }
            r3 = r5[15];
            if (!(r3 === r17)) { block = 620; continue; }
            r11 = r5[16];
            block = 681; continue;
          case 620:
            r3 = r4[7];
            r21 = r3.card;
            r3 = [];
            r3[0] = r21;
            r3[1] = r17;
            r21 = r18.contentStyle;
            r3[2] = r21;
            r18 = r18.contentStyle;
            r0 = 14;
            r5[r0] = r18;
            r0 = 15;
            r5[r0] = r17;
            r0 = 16;
            r5[r0] = r3;
            r11 = r3;
          case 681:
            if (!r6) { block = 688; continue; }
            r7 = "auto";
          case 688:
            r17 = r5[17];
            r3 = r13.text;
            if (!(r17 === r3)) { block = 707; continue; }
            r17 = r5[18];
            block = 765; continue;
          case 707:
            r3 = r4[7];
            r18 = r3.title;
            r3 = [];
            r3[0] = r18;
            r18 = {color: null};
            r21 = r13.text;
            r18.color = r21;
            r3[1] = r18;
            r13 = r13.text;
            r0 = 17;
            r5[r0] = r13;
            r0 = 18;
            r5[r0] = r3;
            r17 = r3;
          case 765:
            r3 = r5[19];
            if (!(r3 === r12)) { block = 787; continue; }
            r3 = r5[20];
            if (!(r3 === r14)) { block = 787; continue; }
            r13 = r5[21];
            block = 829; continue;
          case 787:
            r2 = null;
            r3 = r14;
            if (!(r3 == r2)) { block = 805; continue; }
            r18 = "misc.files.pickDevice";
            r3 = Reflect.apply(r12, r1, [r18]);
          case 805:
            r0 = 19;
            r5[r0] = r12;
            r0 = 20;
            r5[r0] = r14;
            r0 = 21;
            r5[r0] = r3;
            r13 = r3;
          case 829:
            r3 = r5[22];
            if (!(r3 === r17)) { block = 851; continue; }
            r3 = r5[23];
            if (!(r3 === r13)) { block = 851; continue; }
            r14 = r5[24];
            block = 917; continue;
          case 851:
            r3 = r4[6];
            r21 = r3.jsx;
            r3 = r4[5];
            r18 = r3.default;
            r3 = {style: null, accessibilityRole: "header", children: null};
            r3.style = r17;
            r3.children = r13;
            r3 = Reflect.apply(r21, r1, [r18, r3]);
            r0 = 22;
            r5[r0] = r17;
            r0 = 23;
            r5[r0] = r13;
            r0 = 24;
            r5[r0] = r3;
            r14 = r3;
          case 917:
            r3 = r5[25];
            if (!(r3 === r16)) { block = 950; continue; }
            r3 = r5[26];
            if (!(r3 === r15)) { block = 950; continue; }
            r3 = r5[27];
            if (!(r3 === r10)) { block = 950; continue; }
            r13 = r5[28];
            block = 1077; continue;
          case 950:
            r21 = r4[6];
            r18 = r21.jsx;
            r3 = r4[2];
            r17 = r3.View;
            r3 = {style: null, children: null};
            r22 = r4[7];
            r22 = r22.list;
            r3.style = r22;
            r21 = r21.jsx;
            r19 = r19[12];
            r19 = Reflect.apply(r20, r1, [r19]);
            r20 = r19.DevicePickerList;
            r19 = {devices: null, onPick: null, hint: null, horizontalInset: 8};
            r19.devices = r16;
            r19.onPick = r10;
            r19.hint = r15;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r3.children = r19;
            r3 = Reflect.apply(r18, r1, [r17, r3]);
            r0 = 25;
            r5[r0] = r16;
            r0 = 26;
            r5[r0] = r15;
            r0 = 27;
            r5[r0] = r10;
            r0 = 28;
            r5[r0] = r3;
            r13 = r3;
          case 1077:
            r3 = r5[29];
            if (!(r3 === r12)) { block = 1091; continue; }
            r10 = r5[30];
            block = 1117; continue;
          case 1091:
            r3 = "common.cancel";
            r3 = Reflect.apply(r12, r1, [r3]);
            r0 = 29;
            r5[r0] = r12;
            r0 = 30;
            r5[r0] = r3;
            r10 = r3;
          case 1117:
            r3 = r5[31];
            if (!(r3 === r8)) { block = 1139; continue; }
            r3 = r5[32];
            if (!(r3 === r10)) { block = 1139; continue; }
            r12 = r5[33];
            block = 1259; continue;
          case 1139:
            r17 = r4[6];
            r16 = r17.jsx;
            r3 = r4[2];
            r15 = r3.View;
            r3 = {style: null, children: null};
            r20 = r4[7];
            r18 = r20.actions;
            r3.style = r18;
            r19 = r17.jsx;
            r17 = r4[4];
            r18 = r17.default;
            r17 = {title: null, variant: "ghost", onPress: null, style: null};
            r17.title = r10;
            r17.onPress = r8;
            r20 = r20.cancel;
            r17.style = r20;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r3.children = r17;
            r3 = Reflect.apply(r16, r1, [r15, r3]);
            r0 = 31;
            r5[r0] = r8;
            r0 = 32;
            r5[r0] = r10;
            r0 = 33;
            r5[r0] = r3;
            r12 = r3;
          case 1259:
            r3 = r5[34];
            if (!(r3 === r14)) { block = 1305; continue; }
            r3 = r5[35];
            if (!(r3 === r13)) { block = 1305; continue; }
            r3 = r5[36];
            if (!(r3 === r12)) { block = 1305; continue; }
            r3 = r5[37];
            if (!(r3 === r11)) { block = 1305; continue; }
            r3 = r5[38];
            if (!(r3 === r7)) { block = 1305; continue; }
            r10 = r5[39];
            block = 1417; continue;
          case 1305:
            r3 = r4[6];
            r16 = r3.jsxs;
            r3 = r4[3];
            r3 = r3.default;
            r15 = r3.View;
            r3 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
            r3.style = r11;
            r3.pointerEvents = r7;
            r17 = [];
            r17[0] = r14;
            r17[1] = r13;
            r17[2] = r12;
            r3.children = r17;
            r3 = Reflect.apply(r16, r1, [r15, r3]);
            r0 = 34;
            r5[r0] = r14;
            r0 = 35;
            r5[r0] = r13;
            r0 = 36;
            r5[r0] = r12;
            r0 = 37;
            r5[r0] = r11;
            r0 = 38;
            r5[r0] = r7;
            r0 = 39;
            r5[r0] = r3;
            r10 = r3;
          case 1417:
            r3 = r5[40];
            if (!(r3 === r10)) { block = 1439; continue; }
            r3 = r5[41];
            if (!(r3 === r9)) { block = 1439; continue; }
            r7 = r5[42];
            block = 1523; continue;
          case 1439:
            r3 = r4[6];
            r12 = r3.jsxs;
            r3 = r4[2];
            r11 = r3.View;
            r3 = {style: null, children: null};
            r13 = r4[7];
            r13 = r13.backdrop;
            r3.style = r13;
            r13 = [];
            r13[0] = r9;
            r13[1] = r10;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 40;
            r5[r0] = r10;
            r0 = 41;
            r5[r0] = r9;
            r0 = 42;
            r5[r0] = r3;
            r7 = r3;
          case 1523:
            r3 = r5[43];
            if (!(r3 === r8)) { block = 1553; continue; }
            r3 = r5[44];
            if (!(r3 === r7)) { block = 1553; continue; }
            r3 = r5[45];
            if (!(r3 === r6)) { block = 1553; continue; }
            r3 = r5[46];
            block = 1631; continue;
          case 1553:
            r9 = r4[6];
            r10 = r9.jsx;
            r4 = r4[2];
            r9 = r4.Modal;
            r4 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
            r4.visible = r6;
            r4.onRequestClose = r8;
            r4.children = r7;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 43;
            r5[r0] = r8;
            r0 = 44;
            r5[r0] = r7;
            r0 = 45;
            r5[r0] = r6;
            r0 = 46;
            r5[r0] = r4;
            r3 = r4;
          case 1631:
            return r3;
        }
      }
    }, env);
  }

  return make2506(void 0);
};
