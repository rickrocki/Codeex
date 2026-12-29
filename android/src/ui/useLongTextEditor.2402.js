// Metro 2402 · useLongTextEditor
module.exports = function(H) {
  // F2403
  function make2403(env) {
    return H.capture(function module2402(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make16607(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LongTextEditorProvider = make16606(scope);
      exports.useLongTextEditor = make16605(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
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
      const get_createContext = value7.createContext;
      const value16 = get_createContext(null);
      scope[8] = value16;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value17 = {body: null, input: null, action: null, actionText: null, edgeZone: null};
      const value18 = {flex: 1};
      value17.body = value18;
      const value19 = {flex: 1, fontSize: 16, lineHeight: 24, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 32, textAlignVertical: "top"};
      value17.input = value19;
      const value20 = {minWidth: 36, height: 36, alignItems: "center", justifyContent: "center"};
      value17.action = value20;
      const value21 = {fontSize: 14, lineHeight: 20, fontWeight: "600"};
      value17.actionText = value21;
      const value22 = {position: "absolute", left: 0, top: 0, bottom: 0, width: 28};
      value17.edgeZone = value22;
      const value23 = Reflect.apply(get_create, get_StyleSheet, [value17]);
      scope[10] = value23;
      return void 0;
    }, env);
  }

  // F16605 · useLongTextEditor
  function make16605(env) {
    return H.capture(function useLongTextEditor() {
      const value = env[3];
      const get_useContext = value.useContext;
      const value2 = env[8];
      return get_useContext(value2);
    }, env);
  }

  // F16606 · LongTextEditorProvider
  function make16606(env) {
    return H.capture(function LongTextEditorProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r10 = env;
      r5 = H.scope(null);
      r6 = arg1;
      r9 = r6.children;
      r7 = r6.scopeKey;
      r5[0] = r7;
      r2 = void 0;
      r5[1] = r2;
      r5[2] = r2;
      r5[3] = r2;
      r5[4] = r2;
      r5[5] = r2;
      r6 = r10[3];
      r8 = r6.useState;
      r4 = null;
      r11 = Reflect.apply(r8, r2, [r4]);
      r12 = r11;
      r8 = H.begin(r12);
      r11 = r12;
      step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
      r13 = r8;
      r1 = r13 === r2;
      r15 = void 0;
      if (!(r1)) {
        r15 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r13 = r8;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r12;
          r1 = r3;
        }
      }
      r5[1] = r11;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r6.useState;
      r0 = 0;
      r11 = Reflect.apply(r8, r2, [r0]);
      r12 = r11;
      r8 = H.begin(r12);
      r11 = r12;
      step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
      r13 = r8;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r14 = r8;
        r3 = r14 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r12;
          r1 = r3;
        }
      }
      r5[2] = r11;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r6.useRef;
      r8 = Reflect.apply(r8, r2, [r15]);
      r5[3] = r8;
      r8.current = r15;
      r12 = r6.useCallback;
      r11 = [];
      r8 = make27159(r5);
      r14 = Reflect.apply(r12, r2, [r8, r11]);
      r5[4] = r14;
      r8 = r6.useRef;
      r8 = Reflect.apply(r8, r2, [r7]);
      r5[5] = r8;
      r11 = r6.useEffect;
      r8 = [];
      r8[0] = r14;
      r8[1] = r7;
      r7 = make27160(r5);
      r7 = Reflect.apply(r11, r2, [r7, r8]);
      r7 = r6.useMemo;
      r6 = [];
      r6[0] = r14;
      r5 = make27161(r5);
      r8 = Reflect.apply(r7, r2, [r5, r6]);
      r11 = r10[7];
      r7 = r11.jsxs;
      r5 = r10[8];
      r6 = r5.Provider;
      r5 = {value: null, children: null};
      r5.value = r8;
      r8 = [];
      r8[0] = r9;
      r9 = null;
      if (r15) {
        r12 = r11.jsx;
        r11 = r10[9];
        r10 = {request: null, onFinish: null};
        r10.request = r15;
        r10.onFinish = r14;
        r9 = Reflect.apply(r12, r2, [r11, r10, r13]);
      }
      r8[1] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r2, [r6, r5]);
      return r5;
    }, env);
  }

  // F16607 · LongTextEditor
  function make16607(env) {
    return H.capture(function LongTextEditor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r9 = H.scope(null);
            r4 = arg1;
            r12 = r13[0];
            r5 = r13[1];
            r6 = r5[8];
            r1 = void 0;
            r6 = Reflect.apply(r12, r1, [r6]);
            r6 = r6.c;
            r0 = 40;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = r4.request;
            r9[0] = r7;
            r16 = r4.onFinish;
            r9[1] = r16;
            r4 = r5[9];
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.useT;
            r10 = Reflect.apply(r4, r1, []);
            r4 = r5[10];
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r19 = r4.colors;
            r4 = r13[3];
            r11 = r4.useState;
            r8 = r7.text;
            r11 = Reflect.apply(r11, r1, [r8]);
            r14 = r11;
            r8 = H.begin(r14);
            r11 = r14;
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r15 = r8;
            r2 = r15 === r1;
            r15 = void 0;
            if (r2) { block = 151; continue; }
            r15 = r11;
          case 151:
            r11 = void 0;
            if (r2) { block = 181; continue; }
            step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
            r17 = r8;
            r3 = r17 === r1;
            r11 = void 0;
            r2 = r3;
            if (r3) { block = 181; continue; }
            r11 = r14;
            r2 = r3;
          case 181:
            r9[2] = r11;
            if (r2) { block = 191; continue; }
            H.close(r8, false);
          case 191:
            r4 = r4.useRef;
            r4 = Reflect.apply(r4, r1, [r15]);
            r9[3] = r4;
            r4 = r6[0];
            if (!(r4 === r16)) { block = 227; continue; }
            r4 = r6[1];
            if (!(r4 === r7)) { block = 227; continue; }
            r8 = r6[2];
            block = 255; continue;
          case 227:
            r4 = make27162(r9);
            r0 = 0;
            r6[r0] = r16;
            r0 = 1;
            r6[r0] = r7;
            r0 = 2;
            r6[r0] = r4;
            r8 = r4;
          case 255:
            r4 = r5[11];
            r4 = Reflect.apply(r12, r1, [r4]);
            r11 = r4.useEdgeBackGesture;
            r4 = r5[11];
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.EDGE_BACK_SLIDE;
            r14 = Reflect.apply(r11, r1, [r8, r4]);
            r4 = r5[12];
            r4 = Reflect.apply(r12, r1, [r4]);
            r4 = r4.useHardwareBack;
            r4 = Reflect.apply(r4, r1, [r8]);
            r4 = r6[3];
            r11 = r8;
            if (!(r4 === r10)) { block = 328; continue; }
            r8 = r6[4];
            block = 354; continue;
          case 328:
            r4 = "chat.composer.longTextTitle";
            r4 = Reflect.apply(r10, r1, [r4]);
            r0 = 3;
            r6[r0] = r10;
            r0 = 4;
            r6[r0] = r4;
            r8 = r4;
          case 354:
            r4 = r6[5];
            if (!(r4 === r10)) { block = 368; continue; }
            r18 = r6[6];
            block = 394; continue;
          case 368:
            r4 = "chat.composer.longTextSave";
            r4 = Reflect.apply(r10, r1, [r4]);
            r0 = 5;
            r6[r0] = r10;
            r0 = 6;
            r6[r0] = r4;
            r18 = r4;
          case 394:
            r4 = r6[7];
            if (!(r4 === r16)) { block = 416; continue; }
            r4 = r6[8];
            if (!(r4 === r7)) { block = 416; continue; }
            r17 = r6[9];
            block = 445; continue;
          case 416:
            r4 = make27163(r9);
            r0 = 7;
            r6[r0] = r16;
            r0 = 8;
            r6[r0] = r7;
            r0 = 9;
            r6[r0] = r4;
            r17 = r4;
          case 445:
            r7 = r6[10];
            r4 = r19.accent;
            if (!(r7 === r4)) { block = 464; continue; }
            r20 = r6[11];
            block = 523; continue;
          case 464:
            r4 = r13[10];
            r7 = r4.actionText;
            r4 = [];
            r4[0] = r7;
            r7 = {color: null};
            r16 = r19.accent;
            r7.color = r16;
            r4[1] = r7;
            r7 = r19.accent;
            r0 = 10;
            r6[r0] = r7;
            r0 = 11;
            r6[r0] = r4;
            r20 = r4;
          case 523:
            r4 = r6[12];
            if (!(r4 === r10)) { block = 537; continue; }
            r7 = r6[13];
            block = 563; continue;
          case 537:
            r4 = "chat.composer.longTextSave";
            r4 = Reflect.apply(r10, r1, [r4]);
            r0 = 12;
            r6[r0] = r10;
            r0 = 13;
            r6[r0] = r4;
            r7 = r4;
          case 563:
            r4 = r6[14];
            if (!(r4 === r20)) { block = 585; continue; }
            r4 = r6[15];
            if (!(r4 === r7)) { block = 585; continue; }
            r16 = r6[16];
            block = 647; continue;
          case 585:
            r4 = r13[7];
            r22 = r4.jsx;
            r4 = r13[6];
            r21 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r20;
            r4.children = r7;
            r4 = Reflect.apply(r22, r1, [r21, r4]);
            r0 = 14;
            r6[r0] = r20;
            r0 = 15;
            r6[r0] = r7;
            r0 = 16;
            r6[r0] = r4;
            r16 = r4;
          case 647:
            r4 = r6[17];
            if (!(r4 === r18)) { block = 677; continue; }
            r4 = r6[18];
            if (!(r4 === r17)) { block = 677; continue; }
            r4 = r6[19];
            if (!(r4 === r16)) { block = 677; continue; }
            r7 = r6[20];
            block = 780; continue;
          case 677:
            r4 = r13[7];
            r22 = r4.jsx;
            r4 = r13[2];
            r21 = r4.default;
            r20 = {style: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r4 = r13[10];
            r4 = r4.action;
            r20.style = r4;
            r20.accessibilityLabel = r18;
            r20.onPress = r17;
            r20.children = r16;
            r4 = "save";
            r20 = Reflect.apply(r22, r1, [r21, r20, r4]);
            r4 = [];
            r4[0] = r20;
            r0 = 17;
            r6[r0] = r18;
            r0 = 18;
            r6[r0] = r17;
            r0 = 19;
            r6[r0] = r16;
            r0 = 20;
            r6[r0] = r4;
            r7 = r4;
          case 780:
            r16 = r6[21];
            r4 = r19.text;
            if (!(r16 === r4)) { block = 799; continue; }
            r17 = r6[22];
            block = 858; continue;
          case 799:
            r4 = r13[10];
            r16 = r4.input;
            r4 = [];
            r4[0] = r16;
            r16 = {color: null};
            r18 = r19.text;
            r16.color = r18;
            r4[1] = r16;
            r16 = r19.text;
            r0 = 21;
            r6[r0] = r16;
            r0 = 22;
            r6[r0] = r4;
            r17 = r4;
          case 858:
            r20 = r6[23];
            r4 = globalThis;
            r21 = H.globalValue("Symbol");
            r18 = r21.for;
            r16 = "react.memo_cache_sentinel";
            r18 = Reflect.apply(r18, r21, [r16]);
            if (r20 === r18) { block = 894; continue; }
            r25 = r6[23];
            block = 909; continue;
          case 894:
            r9 = make27164(r9);
            r0 = 23;
            r6[r0] = r9;
            r25 = r9;
          case 909:
            r9 = r6[24];
            if (!(r9 === r10)) { block = 923; continue; }
            r18 = r6[25];
            block = 949; continue;
          case 923:
            r9 = "chat.composer.longTextTitle";
            r9 = Reflect.apply(r10, r1, [r9]);
            r0 = 24;
            r6[r0] = r10;
            r0 = 25;
            r6[r0] = r9;
            r18 = r9;
          case 949:
            r10 = r6[26];
            r9 = r19.accent;
            if (!(r10 === r9)) { block = 995; continue; }
            r9 = r6[27];
            if (!(r9 === r18)) { block = 995; continue; }
            r9 = r6[28];
            if (!(r9 === r17)) { block = 995; continue; }
            r9 = r6[29];
            if (!(r9 === r15)) { block = 995; continue; }
            r10 = r6[30];
            block = 1145; continue;
          case 995:
            r22 = r13[7];
            r21 = r22.jsx;
            r9 = r13[4];
            r20 = r9.KeyboardAvoidingView;
            r9 = {style: null, behavior: void 0, children: null};
            r23 = r13[10];
            r23 = r23.body;
            r9.style = r23;
            r24 = r22.jsx;
            r22 = r13[5];
            r23 = r22.default;
            r22 = {style: null, value: null, onChangeText: null, accessibilityLabel: null, multiline: true, autoFocus: true, textAlignVertical: "top", selectTextOnFocus: false, contextMenuHidden: false, caretHidden: false, disableFullscreenUI: true, selectionColor: null, scrollEnabled: true};
            r22.style = r17;
            r22.value = r15;
            r22.onChangeText = r25;
            r22.accessibilityLabel = r18;
            r25 = r19.accent;
            r22.selectionColor = r25;
            r22 = Reflect.apply(r24, r1, [r23, r22]);
            r9.children = r22;
            r9 = Reflect.apply(r21, r1, [r20, r9]);
            r19 = r19.accent;
            r0 = 26;
            r6[r0] = r19;
            r0 = 27;
            r6[r0] = r18;
            r0 = 28;
            r6[r0] = r17;
            r0 = 29;
            r6[r0] = r15;
            r0 = 30;
            r6[r0] = r9;
            r10 = r9;
          case 1145:
            r9 = r6[31];
            r15 = H.globalValue("Symbol");
            r4 = r15.for;
            r4 = Reflect.apply(r4, r15, [r16]);
            if (r9 === r4) { block = 1175; continue; }
            r17 = r6[31];
            block = 1229; continue;
          case 1175:
            r4 = r13[7];
            r15 = r4.jsx;
            r4 = r13[4];
            r9 = r4.View;
            r4 = {style: null};
            r16 = r13[10];
            r16 = r16.edgeZone;
            r4.style = r16;
            r4 = Reflect.apply(r15, r1, [r9, r4]);
            r0 = 31;
            r6[r0] = r4;
            r17 = r4;
          case 1229:
            r4 = r6[32];
            if (!(r4 === r14)) { block = 1243; continue; }
            r9 = r6[33];
            block = 1304; continue;
          case 1243:
            r4 = r13[7];
            r16 = r4.jsx;
            r4 = r5[13];
            r4 = Reflect.apply(r12, r1, [r4]);
            r15 = r4.GestureDetector;
            r4 = {gesture: null, children: null};
            r4.gesture = r14;
            r4.children = r17;
            r4 = Reflect.apply(r16, r1, [r15, r4]);
            r0 = 32;
            r6[r0] = r14;
            r0 = 33;
            r6[r0] = r4;
            r9 = r4;
          case 1304:
            r4 = r6[34];
            if (!(r4 === r11)) { block = 1350; continue; }
            r4 = r6[35];
            if (!(r4 === r10)) { block = 1350; continue; }
            r4 = r6[36];
            if (!(r4 === r9)) { block = 1350; continue; }
            r4 = r6[37];
            if (!(r4 === r8)) { block = 1350; continue; }
            r4 = r6[38];
            if (!(r4 === r7)) { block = 1350; continue; }
            r4 = r6[39];
            block = 1463; continue;
          case 1350:
            r13 = r13[7];
            r13 = r13.jsxs;
            r5 = r5[14];
            r5 = Reflect.apply(r12, r1, [r5]);
            r12 = r5.ShellOverlay;
            r5 = {visible: true, title: null, onBack: null, actions: null, children: null};
            r5.title = r8;
            r5.onBack = r11;
            r5.actions = r7;
            r14 = [];
            r14[0] = r10;
            r14[1] = r9;
            r5.children = r14;
            r5 = Reflect.apply(r13, r1, [r12, r5]);
            r0 = 34;
            r6[r0] = r11;
            r0 = 35;
            r6[r0] = r10;
            r0 = 36;
            r6[r0] = r9;
            r0 = 37;
            r6[r0] = r8;
            r0 = 38;
            r6[r0] = r7;
            r0 = 39;
            r6[r0] = r5;
            r4 = r5;
          case 1463:
            return r4;
        }
      }
    }, env);
  }

  // F27159
  function make27159(env) {
    return H.capture(function fn27159(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[2];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = true;
      }
      r2 = env;
      r3 = arg1;
      r6 = r2[3];
      r5 = r6.current;
      if (!(!(r5 === r3))) {
        r5 = arg2;
        r0 = null;
        r6.current = r0;
        r2 = r2[1];
        r2 = Reflect.apply(r2, r1, [r0]);
        if (!(r5 === r1)) {
          r2 = r3.onSave;
          r2 = Reflect.apply(r2, r3, [r5]);
        }
        r2 = r3.onClose;
        if (!(r2 == r0)) {
          r2 = Reflect.apply(r2, r3, [r4]);
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F27160
  function make27160(env) {
    return H.capture(function fn27160() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = r2[5];
      r5 = r4.current;
      r3 = r2[0];
      if (!(r5 === r3)) {
        r4.current = r3;
        r3 = r2[3];
        r3 = r3.current;
        if (r3) {
          r2 = r2[4];
          r1 = false;
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r3, r0, r1]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27161
  function make27161(env) {
    return H.capture(function fn27161() {
      const value = {open: null, close: null};
      value.open = make34103(env);
      value.close = make34104(env);
      return value;
    }, env);
  }

  // F27162 · t1
  function make27162(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[3];
      r5 = r1.current;
      r3 = r2[0];
      r4 = r3.text;
      if (!(!(r5 === r4))) {
        r4 = r2[1];
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r3]);
      } else {
        r2 = r2[1];
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27163 · t4
  function make27163(env) {
    return H.capture(function t4() {
      const value = env[1];
      const value2 = env[0];
      const value3 = env[3];
      const get_current = value3.current;
      return value(value2, get_current);
    }, env);
  }

  // F27164 · t10
  function make27164(env) {
    return H.capture(function t10(arg1) {
      const value = env[3];
      value.current = arg1;
      const value2 = env[2];
      value2(arg1);
      return void 0;
    }, env);
  }

  // F34103 · open
  function make34103(env) {
    return H.capture(function open(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      r4 = r2[3];
      r3 = r4.current;
      r4.current = r5;
      r4 = r2[1];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r5]);
      r4 = r2[2];
      r2 = make37428(r0);
      r2 = Reflect.apply(r4, r0, [r2]);
      r1 = null;
      if (!(r3 == r1)) {
        r2 = r3.onClose;
        if (!(r2 == r1)) {
          r1 = false;
          r2 = Reflect.apply(r2, r3, [r1]);
        }
      }
      return r0;
    }, env);
  }

  // F34104 · close
  function make34104(env) {
    return H.capture(function close(arg1) {
      const value = env[4];
      return value(arg1);
    }, env);
  }

  // F37428
  function make37428(env) {
    return H.capture(function fn37428(arg1) {
      return arg1 + 1;
    }, env);
  }

  return make2403(void 0);
};
