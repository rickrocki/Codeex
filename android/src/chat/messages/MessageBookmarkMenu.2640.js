// Metro 2640 · MessageBookmarkMenu
module.exports = function(H) {
  // F2641
  function make2641(env) {
    return H.capture(function module2640(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MessageBookmarkMenu = make17764(scope);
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
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {iconButton: null};
      const value17 = {width: 28, height: 28, alignItems: "center", justifyContent: "center"};
      value16.iconButton = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[8] = value18;
      return void 0;
    }, env);
  }

  // F17764 · MessageBookmarkMenu
  function make17764(env) {
    return H.capture(function MessageBookmarkMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = H.scope(env);
            r6 = arg1;
            r8 = r6.save;
            r5 = r6.remove;
            r17[0] = r5;
            r6 = r6.bookmarked;
            r0 = void 0;
            if (!(r6 === r0)) { block = 36; continue; }
            r6 = false;
          case 36:
            r15 = env;
            r17[1] = r0;
            r17[2] = r0;
            r17[3] = r0;
            r17[4] = r0;
            r17[5] = r0;
            r23 = r15[0];
            r22 = r15[1];
            r7 = r22[8];
            r7 = Reflect.apply(r23, r0, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r0, []);
            r25 = r7.colors;
            r7 = r22[9];
            r7 = Reflect.apply(r23, r0, [r7]);
            r7 = r7.useT;
            r19 = Reflect.apply(r7, r0, []);
            r17[1] = r19;
            r7 = r22[10];
            r7 = Reflect.apply(r23, r0, [r7]);
            r7 = r7.menuStyles;
            r18 = Reflect.apply(r7, r0, [r25]);
            r7 = r15[3];
            r9 = r7.useRef;
            r4 = null;
            r12 = Reflect.apply(r9, r0, [r4]);
            r9 = r7.useState;
            r3 = false;
            r10 = Reflect.apply(r9, r0, [r3]);
            r11 = r10;
            r9 = H.begin(r11);
            r10 = r11;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r13 = r9;
            r1 = r13 === r0;
            r13 = void 0;
            if (r1) { block = 188; continue; }
            r13 = r10;
          case 188:
            r10 = void 0;
            if (r1) { block = 218; continue; }
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r14 = r9;
            r2 = r14 === r0;
            r10 = void 0;
            r1 = r2;
            if (r2) { block = 218; continue; }
            r10 = r11;
            r1 = r2;
          case 218:
            r17[2] = r10;
            if (r1) { block = 228; continue; }
            H.close(r9, false);
          case 228:
            r9 = r7.useState;
            r10 = Reflect.apply(r9, r0, [r3]);
            r11 = r10;
            r9 = H.begin(r11);
            r10 = r11;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r14 = r9;
            r1 = r14 === r0;
            r20 = void 0;
            if (r1) { block = 266; continue; }
            r20 = r10;
          case 266:
            r10 = void 0;
            if (r1) { block = 296; continue; }
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r14 = r9;
            r2 = r14 === r0;
            r10 = void 0;
            r1 = r2;
            if (r2) { block = 296; continue; }
            r10 = r11;
            r1 = r2;
          case 296:
            r17[3] = r10;
            if (r1) { block = 306; continue; }
            H.close(r9, false);
          case 306:
            r7 = r7.useRef;
            r7 = Reflect.apply(r7, r0, [r3]);
            r17[4] = r7;
            r7 = H.scope(r17);
            r7[0] = r0;
            r9 = r15[2];
            r10 = r9.default;
            r9 = make34675(r7);
            r9 = Reflect.apply(r10, r0, [r9]);
            r7[0] = r9;
            r7 = make34676(r7);
            r17[5] = r7;
            if (!r6) { block = 369; continue; }
            if (r5) { block = 434; continue; }
          case 369:
            r5 = r15[7];
            r7 = r5.jsx;
            r5 = r22[13];
            r5 = Reflect.apply(r23, r0, [r5]);
            r6 = r5.BookmarkCaptureAction;
            r5 = {save: null, iconOnly: true, color: null, style: null};
            r5.save = r8;
            r8 = r25.textSecondary;
            r5.color = r8;
            r8 = r15[8];
            r8 = r8.iconButton;
            r5.style = r8;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            return r5;
          case 434:
            r16 = r15[7];
            r7 = r16.jsxs;
            r6 = r16.Fragment;
            r10 = r16.jsx;
            r5 = r15[4];
            r9 = r5.View;
            r8 = {ref: null, collapsable: false, children: null};
            r8.ref = r12;
            r21 = r16.jsx;
            r14 = r5.TouchableOpacity;
            r11 = {style: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 8, onPress: null, children: null};
            r24 = r15[8];
            r24 = r24.iconButton;
            r11.style = r24;
            r24 = "bookmarks.action.saved";
            r24 = Reflect.apply(r19, r0, [r24]);
            r11.accessibilityLabel = r24;
            r24 = make28203(r17);
            r11.onPress = r24;
            r24 = r16.jsx;
            r22 = r22[14];
            r22 = Reflect.apply(r23, r0, [r22]);
            r23 = r22.IconBookmarkFill16;
            r22 = {size: 16, color: null};
            r25 = r25.textSecondary;
            r22.color = r25;
            r22 = Reflect.apply(r24, r0, [r23, r22]);
            r11.children = r22;
            r11 = Reflect.apply(r21, r0, [r14, r11]);
            r8.children = r11;
            r9 = Reflect.apply(r10, r0, [r9, r8]);
            r8 = [];
            r8[0] = r9;
            r11 = r16.jsx;
            r9 = r15[5];
            r10 = r9.default;
            r9 = {visible: null, anchor: null, onClose: null, children: null};
            r9.visible = r13;
            r9.anchor = r12;
            r12 = make28204(r17);
            r9.onClose = r12;
            r12 = null;
            if (!r13) { block = 778; continue; }
            r14 = r16.jsx;
            r13 = r5.TouchableOpacity;
            r5 = {style: null, disabled: null, accessibilityRole: "button", accessibilityState: null, onPress: null, children: null};
            r21 = r18.item;
            r5.style = r21;
            r5.disabled = r20;
            r21 = {busy: null};
            r21.busy = r20;
            r5.accessibilityState = r21;
            r17 = make28205(r17);
            r5.onPress = r17;
            r17 = r16.jsx;
            r15 = r15[6];
            r16 = r15.default;
            r15 = {style: null, children: null};
            r18 = r18.itemText;
            r15.style = r18;
            r18 = "drawer.bookmarks.remove";
            if (!r20) { block = 753; continue; }
            r18 = "bookmarks.loading";
          case 753:
            r18 = Reflect.apply(r19, r0, [r18]);
            r15.children = r18;
            r15 = Reflect.apply(r17, r0, [r16, r15]);
            r5.children = r15;
            r12 = Reflect.apply(r14, r0, [r13, r5]);
          case 778:
            r5 = {children: null};
            r9.children = r12;
            r9 = Reflect.apply(r11, r0, [r10, r9]);
            r8[1] = r9;
            r5.children = r8;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F28203 · onPress
  function make28203(env) {
    return H.capture(function onPress() {
      const value = env[2];
      return value(true);
    }, env);
  }

  // F28204 · onClose
  function make28204(env) {
    return H.capture(function onClose() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[4];
      r3 = r3.current;
      if (!(r3)) {
        r2 = r2[2];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28205 · onPress
  function make28205(env) {
    return H.capture(function onPress() {
      const value = env[5];
      value();
      return void 0;
    }, env);
  }

  // F34675
  function make34675(env) {
    return H.capture(function fn34675() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37712(scope));
    }, env);
  }

  // F34676 · removeSaved
  function make34676(env) {
    return H.capture(function removeSaved() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F37712 · ?anon_0_
  function make37712(env) {
    return H.capture(function fn37712() {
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
              if (r0 === r4) { block = 634; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = true;
              r15 = void 0;
              r14 = env.p;
              r13 = r14.p;
              r12 = false;
              r11 = "bookmarks.error.save";
              r10 = globalThis;
              r9 = " · ";
              r8 = "";
              if (r18 === r7) { block = 600; continue; }
            case 71:
              handler = 552;
              r2 = r4;
              r1[5] = r4;
              r18 = r1[4];
              if (r17 === r18) { block = 407; continue; }
              if (r5 === r18) { block = 367; continue; }
              if (r4 === r18) { block = 193; continue; }
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 134; continue; }
              r18 = r1[1];
              r18 = r18.p;
              r18 = r18[2];
              r18 = Reflect.apply(r18, r15, [r12]);
              r1[3] = r5;
              block = 317; continue;
            case 134:
              handler = 552;
              r1[3] = r17;
              r18 = r1[1];
              r18 = r18.p;
              r19 = r18[4];
              r19.current = r12;
              r18 = r18[3];
              r18 = Reflect.apply(r18, r15, [r12]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 184:
              handler = 552;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 193:
              handler = 552;
              r20 = r1[0];
              r22 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r5;
              r20[0] = r18;
              r18 = r22.p.p;
              r24 = r18[0];
              r21 = r18[1];
              r18 = r21[11];
              r18 = Reflect.apply(r24, r15, [r18]);
              r19 = r18.showToast;
              r18 = {text: null, tone: "warn"};
              r22 = r22.p;
              r23 = r22[1];
              r22 = Reflect.apply(r23, r15, [r11]);
              r21 = r21[12];
              r21 = Reflect.apply(r24, r15, [r21]);
              r21 = r21.errMsg;
              r20 = r20[0];
              r21 = Reflect.apply(r21, r15, [r20, r23]);
              r20 = H.globalValue("HermesInternal");
              r20 = r20.concat;
              r20 = Reflect.apply(r20, r8, [r22, r9, r21]);
              r18.text = r20;
              r18 = Reflect.apply(r19, r15, [r18]);
            case 317:
              handler = 552;
              r1[3] = r17;
              r18 = r1[1];
              r18 = r18.p;
              r19 = r18[4];
              r19.current = r12;
              r18 = r18[3];
              r18 = Reflect.apply(r18, r15, [r12]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 367:
              handler = 552;
              r19 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r17;
              r19 = r19.p;
              r20 = r19[4];
              r20.current = r12;
              r19 = r19[3];
              r19 = Reflect.apply(r19, r15, [r12]);
              throw r18;
            case 407:
              handler = 552;
              if (r3 === r5) { block = 543; continue; }
              if (r3 === r4) { block = 524; continue; }
              r1[1] = r14;
              r18 = H.scope(null);
              r1[0] = r18;
              r18 = r13[0];
              if (!r18) { block = 505; continue; }
              r19 = r13[4];
              r19 = r19.current;
              if (r19) { block = 505; continue; }
              r19 = r13[4];
              r19.current = r16;
              r19 = r13[3];
              r19 = Reflect.apply(r19, r15, [r16]);
              r1[3] = r4;
              r19 = Reflect.apply(r18, r15, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 505:
              handler = 552;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 524:
              handler = 552;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 543:
              handler = 552;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 552:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[2] = r18;
              r18 = r1[3];
              if (r17 === r18) { block = 591; continue; }
              if (r5 === r18) { block = 582; continue; }
              r1[4] = r4;
              block = 71; continue;
            case 582:
              handler = -1;
              r1[4] = r5;
              block = 71; continue;
            case 591:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 600:
              handler = -1;
              if (r3 === r5) { block = 632; continue; }
              if (r3 === r4) { block = 620; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 620:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 632:
              handler = -1;
              throw r0;
            case 634:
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

  return make2641(void 0);
};
