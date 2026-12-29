// Metro 1269 · PageFrame
module.exports = function(H) {
  // F1270
  function make1270(env) {
    return H.capture(function module1269(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_PageBackButton = make9776(scope);
      scope[7] = fn_PageBackButton;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PageBackButton = fn_PageBackButton;
      exports.default = make9777(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[4];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[5];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[0];
      const imported8 = metroRequire(value11);
      const get_default4 = imported8.default;
      const value12 = dependencies[6];
      const imported9 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[5] = value13;
      const value14 = dependencies[7];
      const imported10 = metroRequire(value14);
      scope[6] = imported10;
      const value15 = {code: "(function PageFrameTsx1(){let[animateContent,progress,direction]=this.__closure;const missing=animateContent?1-progress.value:0;return{opacity:1-missing,transform:[{translateX:missing*26*direction},{translateY:missing*10},{scale:1-missing*0.012}]};})"};
      scope[8] = value15;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {clip: null, body: null, backButton: null};
      const value17 = {flex: 1, borderRadius: null, borderCurve: "continuous", overflow: "hidden"};
      const value18 = dependencies[15];
      const imported11 = metroRequire(value18);
      const get_PAGE_CARD_RADIUS = imported11.PAGE_CARD_RADIUS;
      value17.borderRadius = get_PAGE_CARD_RADIUS;
      value16.clip = value17;
      const value19 = {flex: 1};
      value16.body = value19;
      const value20 = {width: null, height: null, alignItems: "center", justifyContent: "center"};
      const value21 = dependencies[16];
      const imported12 = metroRequire(value21);
      const get_TOP_BAR_CONTROL_SIZE = imported12.TOP_BAR_CONTROL_SIZE;
      value20.width = get_TOP_BAR_CONTROL_SIZE;
      const value22 = dependencies[16];
      const imported13 = metroRequire(value22);
      const get_TOP_BAR_CONTROL_SIZE2 = imported13.TOP_BAR_CONTROL_SIZE;
      value20.height = get_TOP_BAR_CONTROL_SIZE2;
      value16.backButton = value20;
      const value23 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[9] = value23;
      return void 0;
    }, env);
  }

  // F9776 · PageBackButton
  function make9776(env) {
    return H.capture(function PageBackButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r3 = arg1;
            r9 = r10[0];
            r2 = r10[1];
            r4 = r2[8];
            r1 = void 0;
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.c;
            r0 = 9;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r3.onPress;
            r5 = r3.pressFeedback;
            r3 = false;
            if (r5 === r1) { block = 58; continue; }
            r3 = r5;
          case 58:
            if (r3) { block = 72; continue; }
            r3 = r10[2];
            r8 = r3.Pressable;
            block = 81; continue;
          case 72:
            r3 = r10[5];
            r8 = r3.default;
          case 81:
            r3 = r2[9];
            r3 = Reflect.apply(r9, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r3 = r3.colors;
            r5 = r2[10];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.useT;
            r11 = Reflect.apply(r5, r1, []);
            r5 = r4[0];
            if (!(r5 === r11)) { block = 136; continue; }
            r6 = r4[1];
            block = 161; continue;
          case 136:
            r5 = "common.backA11y";
            r5 = Reflect.apply(r11, r1, [r5]);
            r0 = 0;
            r4[r0] = r11;
            r0 = 1;
            r4[r0] = r5;
            r6 = r5;
          case 161:
            r11 = r4[2];
            r5 = r3.accent;
            if (!(r11 === r5)) { block = 180; continue; }
            r5 = r4[3];
            block = 251; continue;
          case 180:
            r11 = r10[6];
            r11 = r11.jsx;
            r2 = r2[11];
            r2 = Reflect.apply(r9, r1, [r2]);
            r9 = r2.IconArrowLeftOutline18;
            r2 = {size: 18, color: null};
            r12 = r3.accent;
            r2.color = r12;
            r2 = Reflect.apply(r11, r1, [r9, r2]);
            r3 = r3.accent;
            r0 = 2;
            r4[r0] = r3;
            r0 = 3;
            r4[r0] = r2;
            r5 = r2;
          case 251:
            r2 = r4[4];
            if (!(r2 === r8)) { block = 289; continue; }
            r2 = r4[5];
            if (!(r2 === r7)) { block = 289; continue; }
            r2 = r4[6];
            if (!(r2 === r6)) { block = 289; continue; }
            r2 = r4[7];
            if (!(r2 === r5)) { block = 289; continue; }
            r2 = r4[8];
            block = 378; continue;
          case 289:
            r3 = r10[6];
            r9 = r3.jsx;
            r3 = {accessibilityRole: "button", accessibilityLabel: null, onPress: null, hitSlop: 8, style: null, children: null};
            r3.accessibilityLabel = r6;
            r3.onPress = r7;
            r10 = r10[9];
            r10 = r10.backButton;
            r3.style = r10;
            r3.children = r5;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 4;
            r4[r0] = r8;
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r3;
            r2 = r3;
          case 378:
            return r2;
        }
      }
    }, env);
  }

  // F9777 · PageFrame
  function make9777(env) {
    return H.capture(function PageFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r11 = arg1;
            r7 = r5[0];
            r4 = r5[1];
            r6 = r4[8];
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r6.c;
            r0 = 24;
            r6 = Reflect.apply(r6, r2, [r0]);
            r10 = r11.title;
            r12 = r11.onBack;
            r22 = r11.left;
            r13 = r11.right;
            r14 = r11.center;
            r17 = r11.actions;
            r9 = r11.bare;
            r8 = r11.animateContent;
            r11 = r11.children;
            r15 = false;
            if (r9 === r2) { block = 99; continue; }
            r15 = r9;
          case 99:
            r21 = true;
            if (r8 === r2) { block = 108; continue; }
            r21 = r8;
          case 108:
            r8 = r4[9];
            r8 = Reflect.apply(r7, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r19 = r8.colors;
            r8 = r4[12];
            r8 = Reflect.apply(r7, r2, [r8]);
            r8 = r8.useShellCompact;
            r9 = Reflect.apply(r8, r2, []);
            r8 = r6[0];
            if (!(r8 === r9)) { block = 164; continue; }
            r18 = r6[1];
            block = 200; continue;
          case 164:
            r8 = r4[13];
            r8 = Reflect.apply(r7, r2, [r8]);
            r8 = r8.shellRadius;
            r8 = Reflect.apply(r8, r2, [r9]);
            r0 = 0;
            r6[r0] = r9;
            r0 = 1;
            r6[r0] = r8;
            r18 = r8;
          case 200:
            r4 = r4[14];
            r4 = Reflect.apply(r7, r2, [r4]);
            r4 = r4.useScreenTransition;
            r9 = Reflect.apply(r4, r2, []);
            r4 = r5[3];
            r7 = r4.useSharedValue;
            r0 = 1;
            r8 = Reflect.apply(r7, r2, [r0]);
            r7 = null;
            r1 = r9 == r7;
            r20 = void 0;
            if (r1) { block = 253; continue; }
            r20 = r9.progress;
          case 253:
            if (!(r20 == r7)) { block = 260; continue; }
            r20 = r8;
          case 260:
            r1 = r9 == r7;
            r8 = void 0;
            if (r1) { block = 275; continue; }
            r8 = r9.direction;
          case 275:
            if (!(r8 == r7)) { block = 282; continue; }
            r8 = r0;
          case 282:
            r9 = r6[2];
            if (!(r9 === r22)) { block = 304; continue; }
            r9 = r6[3];
            if (!(r9 === r12)) { block = 304; continue; }
            r16 = r6[4];
            block = 372; continue;
          case 304:
            r9 = r22;
            if (!(r9 == r7)) { block = 348; continue; }
            r23 = void 0;
            if (!r12) { block = 345; continue; }
            r24 = r5[6];
            r26 = r24.jsx;
            r25 = r5[7];
            r24 = {onPress: null};
            r24.onPress = r12;
            r23 = Reflect.apply(r26, r2, [r25, r24]);
          case 345:
            r9 = r23;
          case 348:
            r0 = 2;
            r6[r0] = r22;
            r0 = 3;
            r6[r0] = r12;
            r0 = 4;
            r6[r0] = r9;
            r16 = r9;
          case 372:
            r9 = r4.useAnimatedStyle;
            r22 = r5[8];
            r12 = [];
            r12[0] = r22;
            r12[1] = r21;
            r12[2] = r20;
            r12[3] = r8;
            r8 = H.scope(null);
            r8[0] = r2;
            r8[1] = r2;
            r8[2] = r2;
            r24 = r12;
            r20 = H.begin(r24);
            r12 = r24;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r12 = r20;
            r1 = r12 === r2;
            r12 = void 0;
            if (r1) { block = 448; continue; }
            r12 = r21;
          case 448:
            r23 = void 0;
            if (r1) { block = 481; continue; }
            r21 = r24;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r22 = r20;
            r3 = r22 === r2;
            r23 = void 0;
            r1 = r3;
            if (r3) { block = 481; continue; }
            r23 = r21;
            r1 = r3;
          case 481:
            r8[0] = r23;
            r22 = void 0;
            if (r1) { block = 518; continue; }
            r21 = r24;
            step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
            r25 = r20;
            r3 = r25 === r2;
            r22 = void 0;
            r1 = r3;
            if (r3) { block = 518; continue; }
            r22 = r21;
            r1 = r3;
          case 518:
            r8[1] = r22;
            r21 = void 0;
            if (r1) { block = 552; continue; }
            step = H.next(r20); if (step) { r24 = step.value; } else { r20 = r24 = void 0; };
            r25 = r20;
            r3 = r25 === r2;
            r21 = void 0;
            r1 = r3;
            if (r3) { block = 552; continue; }
            r21 = r24;
            r1 = r3;
          case 552:
            r8[2] = r21;
            if (r1) { block = 562; continue; }
            H.close(r20, false);
          case 562:
            r8 = make31555(r8);
            r20 = [];
            r20[0] = r23;
            r20[1] = r22;
            r20[2] = r21;
            r8.__closure = r20;
            r0 = 16041174682537.0;
            r8.__workletHash = r0;
            r8.__initData = r12;
            r12 = Reflect.apply(r9, r2, [r8]);
            r9 = r6[5];
            r8 = r19.background;
            if (!(r9 === r8)) { block = 644; continue; }
            r8 = r6[6];
            if (!(r8 === r18)) { block = 644; continue; }
            r9 = r6[7];
            block = 716; continue;
          case 644:
            r8 = r5[9];
            r20 = r8.clip;
            r8 = [];
            r8[0] = r20;
            r20 = {backgroundColor: null, borderRadius: null};
            r21 = r19.background;
            r20.backgroundColor = r21;
            r20.borderRadius = r18;
            r8[1] = r20;
            r19 = r19.background;
            r0 = 5;
            r6[r0] = r19;
            r0 = 6;
            r6[r0] = r18;
            r0 = 7;
            r6[r0] = r8;
            r9 = r8;
          case 716:
            r8 = r6[8];
            if (!(r8 === r17)) { block = 770; continue; }
            r8 = r6[9];
            if (!(r8 === r16)) { block = 770; continue; }
            r8 = r6[10];
            if (!(r8 === r15)) { block = 770; continue; }
            r8 = r6[11];
            if (!(r8 === r14)) { block = 770; continue; }
            r8 = r6[12];
            if (!(r8 === r13)) { block = 770; continue; }
            r8 = r6[13];
            if (!(r8 === r10)) { block = 770; continue; }
            r8 = r6[14];
            block = 881; continue;
          case 770:
            r7 = null;
            if (r15) { block = 829; continue; }
            r18 = r5[6];
            r20 = r18.jsx;
            r18 = r5[4];
            r19 = r18.default;
            r18 = {title: null, left: null, center: null, right: null, actions: null};
            r18.title = r10;
            r18.left = r16;
            r18.center = r14;
            r18.right = r13;
            r18.actions = r17;
            r7 = Reflect.apply(r20, r2, [r19, r18]);
          case 829:
            r0 = 8;
            r6[r0] = r17;
            r0 = 9;
            r6[r0] = r16;
            r0 = 10;
            r6[r0] = r15;
            r0 = 11;
            r6[r0] = r14;
            r0 = 12;
            r6[r0] = r13;
            r0 = 13;
            r6[r0] = r10;
            r0 = 14;
            r6[r0] = r7;
            r8 = r7;
          case 881:
            r7 = r6[15];
            if (!(r7 === r12)) { block = 895; continue; }
            r10 = r6[16];
            block = 933; continue;
          case 895:
            r7 = r5[9];
            r13 = r7.body;
            r7 = [];
            r7[0] = r13;
            r7[1] = r12;
            r0 = 15;
            r6[r0] = r12;
            r0 = 16;
            r6[r0] = r7;
            r10 = r7;
          case 933:
            r7 = r6[17];
            if (!(r7 === r11)) { block = 955; continue; }
            r7 = r6[18];
            if (!(r7 === r10)) { block = 955; continue; }
            r7 = r6[19];
            block = 1018; continue;
          case 955:
            r12 = r5[6];
            r13 = r12.jsx;
            r4 = r4.default;
            r12 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r10;
            r4.children = r11;
            r4 = Reflect.apply(r13, r2, [r12, r4]);
            r0 = 17;
            r6[r0] = r11;
            r0 = 18;
            r6[r0] = r10;
            r0 = 19;
            r6[r0] = r4;
            r7 = r4;
          case 1018:
            r4 = r6[20];
            if (!(r4 === r9)) { block = 1048; continue; }
            r4 = r6[21];
            if (!(r4 === r8)) { block = 1048; continue; }
            r4 = r6[22];
            if (!(r4 === r7)) { block = 1048; continue; }
            r4 = r6[23];
            block = 1129; continue;
          case 1048:
            r10 = r5[6];
            r11 = r10.jsxs;
            r5 = r5[2];
            r10 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r9;
            r12 = [];
            r12[0] = r8;
            r12[1] = r7;
            r5.children = r12;
            r5 = Reflect.apply(r11, r2, [r10, r5]);
            r0 = 20;
            r6[r0] = r9;
            r0 = 21;
            r6[r0] = r8;
            r0 = 22;
            r6[r0] = r7;
            r0 = 23;
            r6[r0] = r5;
            r4 = r5;
          case 1129:
            return r4;
        }
      }
    }, env);
  }

  // F31555 · PageFrameTsx1
  function make31555(env) {
    return H.capture(function PageFrameTsx1() {
      var r0, r1, r2, r3, r4, r5;
      r4 = env;
      r3 = r4[0];
      r1 = 0;
      if (r3) {
        r3 = r4[1];
        r3 = r3.value;
        r0 = 1;
        r1 = r0 - r3;
      }
      r3 = {opacity: null, transform: null};
      r2 = 1;
      r0 = r2 - r1;
      r3.opacity = r0;
      r5 = {translateX: null};
      r4 = r4[2];
      r0 = 26;
      r0 = r1 * r0;
      r0 = r0 * r4;
      r5.translateX = r0;
      r4 = [];
      r4[0] = r5;
      r5 = {translateY: null};
      r0 = 10;
      r0 = r1 * r0;
      r5.translateY = r0;
      r4[1] = r5;
      r5 = {scale: null};
      r0 = 0.012;
      r0 = r1 * r0;
      r0 = r2 - r0;
      r5.scale = r0;
      r4[2] = r5;
      r3.transform = r4;
      return r3;
    }, env);
  }

  return make1270(void 0);
};
