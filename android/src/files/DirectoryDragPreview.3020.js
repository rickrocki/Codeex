// Metro 3020 · DirectoryDragPreview
module.exports = function(H) {
  // F3021
  function make3021(env) {
    return H.capture(function module3020(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DirectoryDragPreview = make19213(scope);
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
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const value13 = {code: "(function DirectoryDragPreviewTsx1(){let[x,y]=this.__closure;return{transform:[{translateX:x.value},{translateY:y.value}]};})"};
      scope[7] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {layer: null, preview: null, label: null};
      const value15 = {};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_absoluteFill = get_StyleSheet2.absoluteFill;
      H.spread(value15, get_absoluteFill);
      H.own(value15, "zIndex", 90);
      H.own(value15, "overflow", "visible");
      value14.layer = value15;
      const value16 = {position: "absolute", left: 0, top: 0, maxWidth: 220, borderRadius: 10, borderWidth: null, padding: 10, flexDirection: "row", alignItems: "center", gap: 6};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet3.hairlineWidth;
      value16.borderWidth = get_hairlineWidth;
      value14.preview = value16;
      const value17 = {fontSize: 13, flexShrink: 1};
      value14.label = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[8] = value18;
      return void 0;
    }, env);
  }

  // F19213 · DirectoryDragPreview
  function make19213(env) {
    return H.capture(function DirectoryDragPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r15 = H.scope(env);
            r18 = r11[0];
            r16 = r11[1];
            r5 = r16[7];
            r2 = void 0;
            r5 = Reflect.apply(r18, r2, [r5]);
            r5 = r5.c;
            r0 = 11;
            r7 = Reflect.apply(r5, r2, [r0]);
            r5 = r16[8];
            r5 = Reflect.apply(r18, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r10 = r5.colors;
            r5 = r11[2];
            r6 = r5.useRef;
            r4 = null;
            r12 = Reflect.apply(r6, r2, [r4]);
            r15[0] = r12;
            r8 = r7[0];
            r6 = globalThis;
            r13 = H.globalValue("Symbol");
            r9 = r13.for;
            r6 = "react.memo_cache_sentinel";
            r6 = Reflect.apply(r9, r13, [r6]);
            if (r8 === r6) { block = 117; continue; }
            r8 = r7[0];
            block = 136; continue;
          case 117:
            r6 = {x: 0, y: 0};
            r0 = 0;
            r7[r0] = r6;
            r8 = r6;
          case 136:
            r6 = r5.useRef;
            r6 = Reflect.apply(r6, r2, [r8]);
            r15[1] = r6;
            r6 = r5.useRef;
            r1 = false;
            r6 = Reflect.apply(r6, r2, [r1]);
            r15[2] = r6;
            r8 = r5.useState;
            r6 = "";
            r8 = Reflect.apply(r8, r2, [r6]);
            r13 = r8;
            r6 = H.begin(r13);
            r8 = r13;
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r1 = r9 === r2;
            r9 = void 0;
            if (r1) { block = 208; continue; }
            r9 = r8;
          case 208:
            r8 = void 0;
            if (r1) { block = 238; continue; }
            step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
            r14 = r6;
            r3 = r14 === r2;
            r8 = void 0;
            r1 = r3;
            if (r3) { block = 238; continue; }
            r8 = r13;
            r1 = r3;
          case 238:
            r15[3] = r8;
            if (r1) { block = 248; continue; }
            H.close(r6, false);
          case 248:
            r13 = r11[4];
            r6 = r13.useSharedValue;
            r0 = 0;
            r20 = Reflect.apply(r6, r2, [r0]);
            r15[4] = r20;
            r6 = r13.useSharedValue;
            r19 = Reflect.apply(r6, r2, [r0]);
            r15[5] = r19;
            r8 = r13.useAnimatedStyle;
            r6 = r11[7];
            r14 = [];
            r14[0] = r6;
            r14[1] = r20;
            r14[2] = r19;
            r6 = H.scope(null);
            r6[0] = r2;
            r6[1] = r2;
            r23 = r14;
            r17 = H.begin(r23);
            r14 = r23;
            step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
            r14 = r17;
            r1 = r14 === r2;
            r14 = void 0;
            if (r1) { block = 350; continue; }
            r14 = r21;
          case 350:
            r22 = void 0;
            if (r1) { block = 383; continue; }
            r21 = r23;
            step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
            r24 = r17;
            r3 = r24 === r2;
            r22 = void 0;
            r1 = r3;
            if (r3) { block = 383; continue; }
            r22 = r21;
            r1 = r3;
          case 383:
            r6[0] = r22;
            r21 = void 0;
            if (r1) { block = 417; continue; }
            step = H.next(r17); if (step) { r23 = step.value; } else { r17 = r23 = void 0; };
            r24 = r17;
            r3 = r24 === r2;
            r21 = void 0;
            r1 = r3;
            if (r3) { block = 417; continue; }
            r21 = r23;
            r1 = r3;
          case 417:
            r6[1] = r21;
            if (r1) { block = 427; continue; }
            H.close(r17, false);
          case 427:
            r6 = make35883(r6);
            r17 = [];
            r17[0] = r22;
            r17[1] = r21;
            r6.__closure = r17;
            r0 = 11296549214972.0;
            r6.__workletHash = r0;
            r6.__initData = r14;
            r6 = Reflect.apply(r8, r2, [r6]);
            r8 = r7[1];
            if (!(r8 === r20)) { block = 503; continue; }
            r8 = r7[2];
            if (!(r8 === r19)) { block = 503; continue; }
            r14 = r7[3];
            r8 = r7[4];
            block = 554; continue;
          case 503:
            r15 = make30402(r15);
            r17 = [];
            r17[0] = r20;
            r17[1] = r19;
            r0 = 1;
            r7[r0] = r20;
            r0 = 2;
            r7[r0] = r19;
            r0 = 3;
            r7[r0] = r15;
            r0 = 4;
            r7[r0] = r17;
            r8 = r17;
            r14 = r15;
          case 554:
            r5 = r5.useEffect;
            r5 = Reflect.apply(r5, r2, [r14, r8]);
            r5 = r7[5];
            if (!(r5 === r10)) { block = 598; continue; }
            r5 = r7[6];
            if (!(r5 === r9)) { block = 598; continue; }
            r5 = r7[7];
            if (!(r5 === r6)) { block = 598; continue; }
            r8 = r7[8];
            block = 853; continue;
          case 598:
            r5 = null;
            if (!r9) { block = 822; continue; }
            r17 = r11[6];
            r15 = r17.jsxs;
            r13 = r13.default;
            r14 = r13.View;
            r13 = {style: null, children: null};
            r20 = r11[8];
            r21 = r20.preview;
            r19 = [];
            r19[0] = r21;
            r21 = {backgroundColor: null, borderColor: null};
            r22 = r10.surface;
            r21.backgroundColor = r22;
            r22 = r10.border;
            r21.borderColor = r22;
            r19[1] = r21;
            r19[2] = r6;
            r13.style = r19;
            r19 = r17.jsx;
            r16 = r16[10];
            r16 = Reflect.apply(r18, r2, [r16]);
            r18 = r16.IconFileOutline16;
            r16 = {size: 16, color: null};
            r21 = r10.textSecondary;
            r16.color = r21;
            r18 = Reflect.apply(r19, r2, [r18, r16]);
            r16 = [];
            r16[0] = r18;
            r19 = r17.jsx;
            r17 = r11[5];
            r18 = r17.default;
            r17 = {numberOfLines: 1, ellipsizeMode: "middle", style: null, children: null};
            r21 = r20.label;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r10.text;
            r21.color = r22;
            r20[1] = r21;
            r17.style = r20;
            r17.children = r9;
            r17 = Reflect.apply(r19, r2, [r18, r17]);
            r16[1] = r17;
            r13.children = r16;
            r5 = Reflect.apply(r15, r2, [r14, r13]);
          case 822:
            r0 = 5;
            r7[r0] = r10;
            r0 = 6;
            r7[r0] = r9;
            r0 = 7;
            r7[r0] = r6;
            r0 = 8;
            r7[r0] = r5;
            r8 = r5;
          case 853:
            r5 = r7[9];
            if (!(r5 === r8)) { block = 867; continue; }
            r5 = r7[10];
            block = 940; continue;
          case 867:
            r6 = r11[6];
            r10 = r6.jsx;
            r6 = r11[3];
            r9 = r6.View;
            r6 = {ref: null, collapsable: false, style: null, pointerEvents: "none", importantForAccessibility: "no-hide-descendants", children: null};
            r6.ref = r12;
            r11 = r11[8];
            r11 = r11.layer;
            r6.style = r11;
            r6.children = r8;
            r6 = Reflect.apply(r10, r2, [r9, r6]);
            r0 = 9;
            r7[r0] = r8;
            r0 = 10;
            r7[r0] = r6;
            r5 = r6;
          case 940:
            return r5;
        }
      }
    }, env);
  }

  // F30402 · t1
  function make30402(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_subscribeDirectoryDragPreview = value4.subscribeDirectoryDragPreview;
      const value5 = make35884(env);
      return get_subscribeDirectoryDragPreview(value5);
    }, env);
  }

  // F35883 · DirectoryDragPreviewTsx1
  function make35883(env) {
    return H.capture(function DirectoryDragPreviewTsx1() {
      const value = {transform: null};
      const value2 = {translateX: null};
      const value3 = env[0];
      const get_value = value3.value;
      value2.translateX = get_value;
      const value4 = [];
      value4[0] = value2;
      const value5 = {translateY: null};
      const value6 = env[1];
      const get_value2 = value6.value;
      value5.translateY = get_value2;
      value4[1] = value5;
      value.transform = value4;
      return value;
    }, env);
  }

  // F35884
  function make35884(env) {
    return H.capture(function fn35884(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = H.scope(env);
      r6 = arg1;
      r2[0] = r6;
      r4 = r3[2];
      if (!(r6)) {
        r1 = false;
        r4.current = r1;
        r7 = r3[3];
        r5 = "";
        r1 = void 0;
        r5 = Reflect.apply(r7, r1, [r5]);
        return r1;
      }
      r5 = r4.current;
      if (!(r5)) {
        r1 = true;
        r4.current = r1;
        r4 = r3[0];
        r7 = r4.current;
        r1 = null;
        if (!(r7 == r1)) {
          r5 = r7.measureInWindow;
          r4 = make38046(r3);
          r4 = Reflect.apply(r5, r7, [r4]);
        }
      }
      r4 = r3[4];
      r8 = r6.x;
      r5 = r3[1];
      r7 = r5.current;
      r7 = r7.x;
      r7 = r8 - r7;
      r0 = 12;
      r0 = r7 + r0;
      r4.value = r0;
      r4 = r3[5];
      r6 = r6.y;
      r5 = r5.current;
      r5 = r5.y;
      r5 = r6 - r5;
      r0 = 44;
      r0 = r5 - r0;
      r4.value = r0;
      r3 = r3[3];
      r1 = void 0;
      r2 = make38047(r2);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F38046
  function make38046(env) {
    return H.capture(function fn38046(arg1, arg2) {
      const value = env[1];
      const value2 = {x: null, y: null};
      value2.x = arg1;
      value2.y = arg2;
      value.current = value2;
      return void 0;
    }, env);
  }

  // F38047
  function make38047(env) {
    return H.capture(function fn38047(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = env;
      r1 = r1[0];
      r2 = r1.label;
      if (!(r0 === r2)) {
        r0 = r1.label;
      }
      return r0;
    }, env);
  }

  return make3021(void 0);
};
