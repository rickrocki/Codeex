// Metro 2202 · TelegramLinkView
module.exports = function(H) {
  // F2203
  function make2203(env) {
    return H.capture(function module2202(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15555(scope);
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
      scope[8] = 3000;
      scope[9] = 720000;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {wrap: null, body: null, hint: null, statusRow: null};
      const value17 = {gap: 10};
      value16.wrap = value17;
      const value18 = {fontSize: 14, lineHeight: 20};
      value16.body = value18;
      const value19 = {fontSize: 12, lineHeight: 17};
      value16.hint = value19;
      const value20 = {flexDirection: "row", alignItems: "center", gap: 8};
      value16.statusRow = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[10] = value21;
      return void 0;
    }, env);
  }

  // F15555 · TelegramLinkView
  function make15555(env) {
    return H.capture(function TelegramLinkView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      r10 = env;
      r22 = H.scope(env);
      r6 = arg1;
      r20 = r6.code;
      r22[0] = r20;
      r19 = r6.onLinked;
      r18 = r6.onConnected;
      r13 = r6.onBack;
      r1 = void 0;
      r22[1] = r1;
      r22[2] = r1;
      r22[3] = r1;
      r22[4] = r1;
      r22[5] = r1;
      r22[6] = r1;
      r22[7] = r1;
      r22[8] = r1;
      r22[9] = r1;
      r22[10] = r1;
      r22[11] = r1;
      r22[12] = r1;
      r22[13] = r1;
      r8 = r10[0];
      r7 = r10[1];
      r6 = r7[8];
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r1, []);
      r25 = r6.colors;
      r6 = r7[9];
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = r6.useT;
      r15 = Reflect.apply(r6, r1, []);
      r22[1] = r15;
      r11 = r10[3];
      r6 = r11.useState;
      r17 = "starting";
      r9 = Reflect.apply(r6, r1, [r17]);
      r12 = r9;
      r6 = H.begin(r12);
      r9 = r12;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r14 = r6;
      r4 = r14 === r1;
      r16 = void 0;
      if (!(r4)) {
        r16 = r9;
      }
      r9 = void 0;
      if (!(r4)) {
        step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
        r14 = r6;
        r3 = r14 === r1;
        r9 = void 0;
        r4 = r3;
        if (!(r3)) {
          r9 = r12;
          r4 = r3;
        }
      }
      r22[2] = r9;
      if (!(r4)) {
        H.close(r6, false);
      }
      r6 = r11.useState;
      r4 = null;
      r6 = Reflect.apply(r6, r1, [r4]);
      r14 = r6;
      r9 = H.begin(r14);
      r6 = r14;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r6 = r9;
      r3 = r6 === r1;
      r6 = void 0;
      if (!(r3)) {
        r6 = r12;
      }
      r22[3] = r6;
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
        r21 = r9;
        r2 = r21 === r1;
        r12 = void 0;
        r3 = r2;
        if (!(r2)) {
          r12 = r14;
          r3 = r2;
        }
      }
      r22[4] = r12;
      if (!(r3)) {
        H.close(r9, false);
      }
      r12 = r11.useState;
      r9 = "";
      r12 = Reflect.apply(r12, r1, [r9]);
      r14 = r12;
      r9 = H.begin(r14);
      r12 = r14;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r21 = r9;
      r3 = r21 === r1;
      r21 = void 0;
      if (!(r3)) {
        r21 = r12;
      }
      r12 = void 0;
      if (!(r3)) {
        step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
        r23 = r9;
        r2 = r23 === r1;
        r12 = void 0;
        r3 = r2;
        if (!(r2)) {
          r12 = r14;
          r3 = r2;
        }
      }
      r22[5] = r12;
      if (!(r3)) {
        H.close(r9, false);
      }
      r9 = r11.useState;
      r3 = false;
      r12 = Reflect.apply(r9, r1, [r3]);
      r23 = r12;
      r9 = H.begin(r23);
      r12 = r23;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r14 = r9;
      r2 = r14 === r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r12;
      }
      r12 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r23 = step.value; } else { r9 = r23 = void 0; };
        r24 = r9;
        r5 = r24 === r1;
        r12 = void 0;
        r2 = r5;
        if (!(r5)) {
          r12 = r23;
          r2 = r5;
        }
      }
      r22[6] = r12;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r11.useState;
      r12 = Reflect.apply(r9, r1, [r3]);
      r23 = r12;
      r9 = H.begin(r23);
      r12 = r23;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r24 = r9;
      r2 = r24 === r1;
      r28 = void 0;
      if (!(r2)) {
        r28 = r12;
      }
      r12 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r23 = step.value; } else { r9 = r23 = void 0; };
        r24 = r9;
        r5 = r24 === r1;
        r12 = void 0;
        r2 = r5;
        if (!(r5)) {
          r12 = r23;
          r2 = r5;
        }
      }
      r22[7] = r12;
      if (!(r2)) {
        H.close(r9, false);
      }
      r9 = r11.useRef;
      r2 = true;
      r9 = Reflect.apply(r9, r1, [r2]);
      r22[8] = r9;
      r9 = r11.useRef;
      r9 = Reflect.apply(r9, r1, [r3]);
      r22[9] = r9;
      r9 = r11.useRef;
      r0 = 0;
      r9 = Reflect.apply(r9, r1, [r0]);
      r22[10] = r9;
      r12 = r11.useRef;
      r9 = {onLinked: null, onConnected: null};
      r9.onLinked = r19;
      r9.onConnected = r18;
      r12 = Reflect.apply(r12, r1, [r9]);
      r22[11] = r12;
      r9 = {onLinked: null, onConnected: null};
      r9.onLinked = r19;
      r9.onConnected = r18;
      r12.current = r9;
      r19 = r11.useCallback;
      r9 = r10[2];
      r18 = r9.default;
      r12 = make26066(r22);
      r18 = Reflect.apply(r18, r1, [r12]);
      r12 = [];
      r12[0] = r20;
      r12[1] = r15;
      r12 = Reflect.apply(r19, r1, [r18, r12]);
      r22[12] = r12;
      r19 = r11.useEffect;
      r18 = [];
      r18[0] = r12;
      r12 = make26067(r22);
      r12 = Reflect.apply(r19, r1, [r12, r18]);
      r12 = r11.useCallback;
      r11 = r9.default;
      r9 = make26068(r22);
      r11 = Reflect.apply(r11, r1, [r9]);
      r9 = [];
      r9[0] = r6;
      r9[1] = r15;
      r9 = Reflect.apply(r12, r1, [r11, r9]);
      r22[13] = r9;
      r7 = r7[11];
      r7 = Reflect.apply(r8, r1, [r7]);
      r8 = r7.useLiveInterval;
      r7 = "waiting";
      r3 = r16 === r7;
      r2 = 0;
      if (r3) {
        r2 = 0;
        if (!(r6 === r4)) {
          r2 = r10[8];
        }
      }
      r7 = "telegram link poll (3s)";
      r6 = make26069(r22);
      r6 = Reflect.apply(r8, r1, [r2, r6, r7]);
      r11 = r10[7];
      r8 = r11.jsxs;
      r27 = r10[4];
      r7 = r27.View;
      r6 = {style: null, children: null};
      r23 = r10[10];
      r9 = r23.wrap;
      r6.style = r9;
      r19 = r11.jsx;
      r18 = r10[5];
      r12 = r18.default;
      r9 = {style: null, children: null};
      r24 = r23.body;
      r20 = [];
      r20[0] = r24;
      r24 = {color: null};
      r26 = r25.textSecondary;
      r24.color = r26;
      r20[1] = r24;
      r9.style = r20;
      r20 = "account.tgIntro";
      r20 = Reflect.apply(r15, r1, [r20]);
      r9.children = r20;
      r12 = Reflect.apply(r19, r1, [r12, r9]);
      r9 = [];
      r9[0] = r12;
      r12 = null;
      if (!(!(r16 === r17))) {
        r20 = r11.jsxs;
        r19 = r27.View;
        r17 = {style: null, children: null};
        r24 = r23.statusRow;
        r17.style = r24;
        r29 = r11.jsx;
        r26 = r27.ActivityIndicator;
        r24 = {size: "small", color: null};
        r30 = r25.textMuted;
        r24.color = r30;
        r26 = Reflect.apply(r29, r1, [r26, r24]);
        r24 = [];
        r24[0] = r26;
        r30 = r11.jsx;
        r29 = r18.default;
        r26 = {style: null, children: null};
        r32 = r23.body;
        r31 = [];
        r31[0] = r32;
        r32 = {color: null};
        r33 = r25.textMuted;
        r32.color = r33;
        r31[1] = r32;
        r26.style = r31;
        r31 = "account.tgStarting";
        r31 = Reflect.apply(r15, r1, [r31]);
        r26.children = r31;
        r26 = Reflect.apply(r30, r1, [r29, r26]);
        r24[1] = r26;
        r17.children = r24;
        r12 = Reflect.apply(r20, r1, [r19, r17]);
      }
      r9[1] = r12;
      r12 = null;
      if (r3) {
        r19 = r11.jsxs;
        r17 = r11.Fragment;
        r26 = r11.jsxs;
        r24 = r27.View;
        r20 = {style: null, children: null};
        r29 = r23.statusRow;
        r20.style = r29;
        r30 = r11.jsx;
        r29 = r27.ActivityIndicator;
        r27 = {size: "small", color: null};
        r31 = r25.primary;
        r27.color = r31;
        r29 = Reflect.apply(r30, r1, [r29, r27]);
        r27 = [];
        r27[0] = r29;
        r31 = r11.jsx;
        r30 = r18.default;
        r29 = {style: null, children: null};
        r33 = r23.body;
        r32 = [];
        r32[0] = r33;
        r33 = {color: null};
        r34 = r25.text;
        r33.color = r34;
        r32[1] = r33;
        r29.style = r32;
        r32 = "account.tgWaiting";
        r32 = Reflect.apply(r15, r1, [r32]);
        r29.children = r32;
        r29 = Reflect.apply(r31, r1, [r30, r29]);
        r27[1] = r29;
        r20.children = r27;
        r24 = Reflect.apply(r26, r1, [r24, r20]);
        r20 = [];
        r20[0] = r24;
        r27 = r11.jsx;
        r26 = r18.default;
        r24 = {style: null, children: null};
        r30 = r23.hint;
        r29 = [];
        r29[0] = r30;
        r30 = {color: null};
        r31 = r25.textMuted;
        r30.color = r31;
        r29[1] = r30;
        r24.style = r29;
        if (!(r28)) {
          r28 = "account.tgWaitingHint";
          r28 = Reflect.apply(r15, r1, [r28]);
        } else {
          r29 = "account.tgSlow";
          r28 = Reflect.apply(r15, r1, [r29]);
        }
        r24.children = r28;
        r24 = Reflect.apply(r27, r1, [r26, r24]);
        r20[1] = r24;
        r24 = null;
        if (r14) {
          r27 = r11.jsx;
          r26 = r18.default;
          r14 = {style: null, children: null};
          r29 = r23.hint;
          r28 = [];
          r28[0] = r29;
          r29 = {color: null};
          r30 = r25.error;
          r29.color = r30;
          r28[1] = r29;
          r14.style = r28;
          r28 = "account.botUnavailable";
          r28 = Reflect.apply(r15, r1, [r28]);
          r14.children = r28;
          r24 = Reflect.apply(r27, r1, [r26, r14]);
        }
        r14 = {children: null};
        r20[2] = r24;
        r27 = r11.jsx;
        r24 = r10[6];
        r26 = r24.default;
        r24 = {variant: "ghost", title: null, onPress: null};
        r28 = "account.tgOpen";
        r28 = Reflect.apply(r15, r1, [r28]);
        r24.title = r28;
        r28 = make26070(r22);
        r24.onPress = r28;
        r24 = Reflect.apply(r27, r1, [r26, r24]);
        r20[3] = r24;
        r14.children = r20;
        r12 = Reflect.apply(r19, r1, [r17, r14]);
      }
      r9[2] = r12;
      r14 = "error";
      r12 = null;
      if (!(!(r16 === r14))) {
        r17 = r11.jsxs;
        r16 = r11.Fragment;
        r14 = {children: null};
        r20 = r11.jsx;
        r19 = r18.default;
        r18 = {style: null, children: null};
        r24 = r23.body;
        r23 = [];
        r23[0] = r24;
        r24 = {color: null};
        r25 = r25.error;
        r24.color = r25;
        r23[1] = r24;
        r18.style = r23;
        r18.children = r21;
        r19 = Reflect.apply(r20, r1, [r19, r18]);
        r18 = [];
        r18[0] = r19;
        r21 = r11.jsx;
        r19 = r10[6];
        r20 = r19.default;
        r19 = {variant: "ghost", title: null, onPress: null};
        r23 = "account.tgRetry";
        r23 = Reflect.apply(r15, r1, [r23]);
        r19.title = r23;
        r22 = make26071(r22);
        r19.onPress = r22;
        r19 = Reflect.apply(r21, r1, [r20, r19]);
        r18[1] = r19;
        r14.children = r18;
        r12 = Reflect.apply(r17, r1, [r16, r14]);
      }
      r9[3] = r12;
      r12 = r11.jsx;
      r10 = r10[6];
      r11 = r10.default;
      r10 = {variant: "text", title: null, onPress: null};
      r14 = "account.tgBack";
      r14 = Reflect.apply(r15, r1, [r14]);
      r10.title = r14;
      r10.onPress = r13;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      r9[4] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      return r6;
    }, env);
  }

  // F26066
  function make26066(env) {
    return H.capture(function fn26066() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make33547(scope));
    }, env);
  }

  // F26067
  function make26067(env) {
    return H.capture(function fn26067() {
      const value = env[8];
      value.current = true;
      const value2 = env[12];
      value2();
      return make33548(env);
    }, env);
  }

  // F26068
  function make26068(env) {
    return H.capture(function fn26068() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33549(scope));
    }, env);
  }

  // F26069
  function make26069(env) {
    return H.capture(function fn26069() {
      const value = env[13];
      value();
      return void 0;
    }, env);
  }

  // F26070 · onPress
  function make26070(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make33550(env);
      const value3 = get_default(value2);
      value3();
      return void 0;
    }, env);
  }

  // F26071 · onPress
  function make26071(env) {
    return H.capture(function onPress() {
      const value = env[12];
      value();
      return void 0;
    }, env);
  }

  // F33547 · ?anon_0_
  function make33547(env) {
    return H.capture(function fn33547() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 740; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 703; continue; }
              handler = 692;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 500; continue; }
              r5 = 1;
              if (r5 === r7) { block = 195; continue; }
              if (r3 === r5) { block = 186; continue; }
              if (r3 === r4) { block = 167; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[1] = r0;
              r7 = r7[8];
              r7 = r7.current;
              if (r7) { block = 120; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 120:
              handler = 692;
              r7 = r1[0];
              r7 = r7[1];
              if (r7) { block = 148; continue; }
              r7 = r1[1];
              r9 = r7[6];
              r8 = true;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
            case 148:
              handler = 692;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 167:
              handler = 692;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 186:
              handler = 692;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 195:
              handler = 692;
              if (r3 === r5) { block = 491; continue; }
              if (r3 === r4) { block = 472; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[0] = r0;
              r7 = r7[8];
              r7 = r7.current;
              if (r7) { block = 252; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 252:
              handler = 692;
              r7 = r1[0];
              r7 = r7[0];
              r9 = r7.ok;
              r7 = r1[0];
              r8 = r1[1];
              if (r9) { block = 338; continue; }
              r10 = r8[2];
              r9 = "error";
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r8[5];
              r12 = r8[1];
              r9 = r7[0];
              r9 = r9.messageKey;
              r9 = Reflect.apply(r12, r11, [r9]);
              r9 = Reflect.apply(r10, r11, [r9]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 338:
              handler = 692;
              r10 = r8[10];
              r9 = globalThis;
              r11 = H.globalValue("Date");
              r9 = r11.now;
              r9 = Reflect.apply(r9, r11, []);
              r10.current = r9;
              r11 = r8[4];
              r9 = r7[0];
              r10 = r9.value;
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r11 = r8[2];
              r10 = "waiting";
              r10 = Reflect.apply(r11, r9, [r10]);
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.openTelegram;
              r7 = r7[0];
              r7 = r7.value;
              r7 = r7.botUrl;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 472:
              handler = 692;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 491:
              handler = 692;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 500:
              handler = 692;
              r5 = 1;
              if (r3 === r5) { block = 683; continue; }
              if (r3 === r4) { block = 664; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r9 = void 0;
              r8[0] = r9;
              r8[1] = r9;
              r10 = r7[2];
              r8 = "starting";
              r8 = Reflect.apply(r10, r9, [r8]);
              r10 = r7[5];
              r8 = "";
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r7[6];
              r10 = false;
              r8 = Reflect.apply(r8, r9, [r10]);
              r8 = r7[7];
              r8 = Reflect.apply(r8, r9, [r10]);
              r10 = r7[4];
              r8 = null;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r7.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.startTelegramLink;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 664:
              handler = 692;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 683:
              handler = 692;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 692:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 703:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 738; continue; }
              if (r3 === r4) { block = 726; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 726:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 738:
              handler = -1;
              throw r0;
            case 740:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33548
  function make33548(env) {
    return H.capture(function fn33548() {
      const value = env[8];
      value.current = false;
      return void 0;
    }, env);
  }

  // F33549 · ?anon_0_
  function make33549(env) {
    return H.capture(function fn33549() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1103; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = "error";
              r20 = void 0;
              r19 = "account.tgExpired";
              r18 = true;
              r17 = globalThis;
              r16 = env.p;
              r15 = false;
              r14 = "done";
              r13 = null;
              r12 = "account.usdtNetworkError";
              r11 = "expired";
              r10 = "pending";
              r9 = "linked";
              r8 = "ok";
              if (r23 === r7) { block = 1069; continue; }
            case 91:
              handler = 1034;
              r2 = r4;
              r1[5] = r4;
              r23 = r1[4];
              if (r22 === r23) { block = 769; continue; }
              if (r5 === r23) { block = 742; continue; }
              if (r3 === r5) { block = 733; continue; }
              if (r3 === r4) { block = 696; continue; }
              r24 = r1[0];
              r23 = r1[1];
              r24[0] = r0;
              r23 = r23[8];
              r23 = r23.current;
              if (r23) { block = 191; continue; }
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23[9];
              r23.current = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 191:
              handler = 1034;
              r23 = r1[0];
              r23 = r23[0];
              r23 = r23.status;
              if (r23 === r8) { block = 612; continue; }
              r23 = r1[0];
              r23 = r23[0];
              r23 = r23.status;
              if (r23 === r9) { block = 539; continue; }
              r23 = r1[0];
              r23 = r23[0];
              r23 = r23.status;
              if (r23 === r10) { block = 489; continue; }
              r23 = r1[0];
              r23 = r23[0];
              r23 = r23.status;
              if (r23 === r11) { block = 421; continue; }
              r23 = r1[0];
              r23 = r23[0];
              r23 = r23.messageKey;
              if (r23 === r12) { block = 371; continue; }
              r23 = r1[0];
              r25 = r1[1];
              r24 = r25[2];
              r24 = Reflect.apply(r24, r20, [r21]);
              r24 = r25[5];
              r25 = r25[1];
              r23 = r23[0];
              r23 = r23.messageKey;
              r23 = Reflect.apply(r25, r20, [r23]);
              r23 = Reflect.apply(r24, r20, [r23]);
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23[9];
              r23.current = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 371:
              handler = 1034;
              r23 = r1[1];
              r23 = r23[7];
              r23 = Reflect.apply(r23, r20, [r18]);
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23[9];
              r23.current = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 421:
              handler = 1034;
              r23 = r1[1];
              r24 = r23[2];
              r24 = Reflect.apply(r24, r20, [r21]);
              r24 = r23[5];
              r23 = r23[1];
              r23 = Reflect.apply(r23, r20, [r19]);
              r23 = Reflect.apply(r24, r20, [r23]);
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23[9];
              r23.current = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 489:
              handler = 1034;
              r23 = r1[1];
              r23 = r23[7];
              r23 = Reflect.apply(r23, r20, [r15]);
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23[9];
              r23.current = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 539:
              handler = 1034;
              r23 = r1[1];
              r24 = r23[2];
              r24 = Reflect.apply(r24, r20, [r14]);
              r23 = r23[11];
              r24 = r23.current;
              r23 = r24.onConnected;
              if (r23 == r13) { block = 575; continue; }
              r23 = Reflect.apply(r23, r24, []);
            case 575:
              handler = 1034;
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23[9];
              r23.current = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 612:
              handler = 1034;
              r23 = r1[0];
              r24 = r1[1];
              r25 = r24[2];
              r25 = Reflect.apply(r25, r20, [r14]);
              r24 = r24[11];
              r25 = r24.current;
              r24 = r25.onLinked;
              r23 = r23[0];
              r23 = r23.payment;
              r23 = Reflect.apply(r24, r25, [r23]);
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23[9];
              r23.current = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 696:
              handler = 1034;
              r1[3] = r22;
              r23 = r1[1];
              r23 = r23[9];
              r23.current = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 733:
              handler = 1034;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 742:
              handler = 1034;
              r24 = r1[1];
              r23 = r1[2];
              r6 = r23;
              r1[3] = r22;
              r24 = r24[9];
              r24.current = r15;
              throw r23;
            case 769:
              handler = 1034;
              if (r3 === r5) { block = 1025; continue; }
              if (r3 === r4) { block = 1006; continue; }
              r1[1] = r16;
              r23 = H.scope(null);
              r1[0] = r23;
              r23[0] = r20;
              r23 = r16[3];
              if (!r23) { block = 987; continue; }
              r24 = r16[9];
              r24 = r24.current;
              if (r24) { block = 987; continue; }
              r25 = H.globalValue("Date");
              r24 = r25.now;
              r25 = Reflect.apply(r24, r25, []);
              r24 = r16[10];
              r24 = r24.current;
              r26 = r25 - r24;
              r24 = r16.p;
              r25 = r24[9];
              if (r26 > r25) { block = 941; continue; }
              r25 = r16[9];
              r25.current = r18;
              r1[3] = r5;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[10];
              r24 = Reflect.apply(r25, r20, [r24]);
              r24 = r24.claimTelegramLink;
              r23 = r23.linkCode;
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 941:
              handler = 1034;
              r23 = r16[2];
              r23 = Reflect.apply(r23, r20, [r21]);
              r24 = r16[5];
              r23 = r16[1];
              r23 = Reflect.apply(r23, r20, [r19]);
              r23 = Reflect.apply(r24, r20, [r23]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 987:
              handler = 1034;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1006:
              handler = 1034;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1025:
              handler = 1034;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1034:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[2] = r23;
              r23 = r1[3];
              if (r22 === r23) { block = 1060; continue; }
              r1[4] = r5;
              block = 91; continue;
            case 1060:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1069:
              handler = -1;
              if (r3 === r5) { block = 1101; continue; }
              if (r3 === r4) { block = 1089; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1089:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1101:
              handler = -1;
              throw r0;
            case 1103:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33550
  function make33550(env) {
    return H.capture(function fn33550() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37279(scope));
    }, env);
  }

  // F37279 · ?anon_0_
  function make37279(env) {
    return H.capture(function fn37279() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 368; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 331; continue; }
              handler = 320;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 164; continue; }
              r5 = 1;
              if (r3 === r5) { block = 155; continue; }
              if (r3 === r4) { block = 136; continue; }
              r7 = r1[0];
              r5 = r1[1];
              r7[0] = r0;
              r5 = r5[8];
              r5 = r5.current;
              if (!r5) { block = 117; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r8 = r7[6];
              r5 = r5[0];
              r7 = !r5;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
            case 117:
              handler = 320;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 136:
              handler = 320;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 155:
              handler = 320;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 164:
              handler = 320;
              r5 = 1;
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 292; continue; }
              r8 = env.p;
              r1[1] = r8;
              r7 = H.scope(null);
              r1[0] = r7;
              r9 = void 0;
              r7[0] = r9;
              r7 = r8[3];
              if (r7) { block = 227; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 227:
              handler = 320;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.openTelegram;
              r7 = r7.botUrl;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 292:
              handler = 320;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 311:
              handler = 320;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 320:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 331:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 354; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 354:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 366:
              handler = -1;
              throw r0;
            case 368:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2203(void 0);
};
