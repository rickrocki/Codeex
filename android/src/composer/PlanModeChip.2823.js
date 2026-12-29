// Metro 2823 · PlanModeChip
module.exports = function(H) {
  // F2824
  function make2824(env) {
    return H.capture(function module2823(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18434(scope);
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
      scope[8] = "chat.planMode.onAria";
      scope[9] = "chat.planMode.onTitle";
      const get_StyleSheet = imported7.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {wrap: null, chip: null, chipText: null, error: null};
      const value17 = {flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 1};
      value16.wrap = value17;
      const value18 = {flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 4, minWidth: 34, paddingVertical: 2, paddingHorizontal: 8, borderRadius: 999};
      value16.chip = value18;
      const value19 = {fontSize: 13, fontWeight: "500", lineHeight: 20};
      value16.chipText = value19;
      const value20 = {fontSize: 12, flexShrink: 1, maxWidth: 150};
      value16.error = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[10] = value21;
      return void 0;
    }, env);
  }

  // F18434 · PlanModeChip
  function make18434(env) {
    return H.capture(function PlanModeChip(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = H.scope(null);
            r5 = arg1;
            r7 = r5.planMode;
            r6 = r5.onExitPlanMode;
            r16[0] = r6;
            r21 = r5.locked;
            r0 = void 0;
            if (!(r21 === r0)) { block = 39; continue; }
            r21 = false;
          case 39:
            r10 = env;
            r16[1] = r0;
            r16[2] = r0;
            r16[3] = r0;
            r16[4] = r0;
            r5 = r10[4];
            r6 = r5.useState;
            r2 = false;
            r8 = Reflect.apply(r6, r0, [r2]);
            r9 = r8;
            r6 = H.begin(r9);
            r8 = r9;
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r11 = r6;
            r2 = r11 === r0;
            r22 = void 0;
            if (r2) { block = 102; continue; }
            r22 = r8;
          case 102:
            r8 = void 0;
            if (r2) { block = 132; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r11 = r6;
            r1 = r11 === r0;
            r8 = void 0;
            r2 = r1;
            if (r1) { block = 132; continue; }
            r8 = r9;
            r2 = r1;
          case 132:
            r16[1] = r8;
            if (r2) { block = 142; continue; }
            H.close(r6, false);
          case 142:
            r6 = r5.useState;
            r2 = null;
            r8 = Reflect.apply(r6, r0, [r2]);
            r9 = r8;
            r6 = H.begin(r9);
            r8 = r9;
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r11 = r6;
            r1 = r11 === r0;
            r14 = void 0;
            if (r1) { block = 182; continue; }
            r14 = r8;
          case 182:
            r8 = void 0;
            if (r1) { block = 212; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r11 = r6;
            r3 = r11 === r0;
            r8 = void 0;
            r1 = r3;
            if (r3) { block = 212; continue; }
            r8 = r9;
            r1 = r3;
          case 212:
            r16[2] = r8;
            if (r1) { block = 222; continue; }
            H.close(r6, false);
          case 222:
            r20 = r10[0];
            r18 = r10[1];
            r6 = r18[8];
            r6 = Reflect.apply(r20, r0, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r0, []);
            r17 = r6.colors;
            r6 = r18[9];
            r6 = Reflect.apply(r20, r0, [r6]);
            r6 = r6.useT;
            r15 = Reflect.apply(r6, r0, []);
            r6 = r5.useRef;
            r4 = true;
            r6 = Reflect.apply(r6, r0, [r4]);
            r16[3] = r6;
            r8 = r5.useEffect;
            r6 = [];
            r5 = make29225(r16);
            r5 = Reflect.apply(r8, r0, [r5, r6]);
            r1 = r7 == r2;
            r6 = void 0;
            if (r1) { block = 322; continue; }
            r6 = r7.active;
          case 322:
            r1 = r7 == r2;
            r5 = void 0;
            if (r1) { block = 336; continue; }
            r5 = r7.pending;
          case 336:
            if (!r7) { block = 356; continue; }
            r3 = r6 === r4;
            r1 = r3;
            if (!(r5 === r4)) { block = 353; continue; }
            r1 = !r3;
          case 353:
            if (r1) { block = 358; continue; }
          case 356:
            return r2;
          case 358:
            r5 = H.scope(r16);
            r6 = r10[2];
            r7 = r6.default;
            r6 = make35185(r5);
            r6 = Reflect.apply(r7, r0, [r6]);
            r5[0] = r6;
            r5 = make35186(r5);
            r16[4] = r5;
            r11 = r10[7];
            r7 = r11.jsxs;
            r19 = r10[5];
            r6 = r19.View;
            r5 = {style: null, children: null};
            r13 = r10[10];
            r8 = r13.wrap;
            r5.style = r8;
            r12 = r11.jsxs;
            r8 = r10[3];
            r9 = r8.default;
            r8 = {style: null, onPress: null, disabled: null, accessibilityLabel: null, accessibilityHint: null, accessibilityState: null, children: null};
            r24 = r13.chip;
            r23 = [];
            r23[0] = r24;
            r24 = {backgroundColor: null};
            r25 = r17.planChipBg;
            r24.backgroundColor = r25;
            r23[1] = r24;
            r8.style = r23;
            r16 = make29226(r16);
            r8.onPress = r16;
            r16 = r21;
            if (r21) { block = 515; continue; }
            r16 = r22;
          case 515:
            r8.disabled = r16;
            r16 = r10[8];
            r16 = Reflect.apply(r15, r0, [r16]);
            r8.accessibilityLabel = r16;
            r16 = r10[9];
            r16 = Reflect.apply(r15, r0, [r16]);
            r8.accessibilityHint = r16;
            if (r21) { block = 551; continue; }
            r21 = r22;
          case 551:
            r16 = {disabled: null};
            r16.disabled = r21;
            r8.accessibilityState = r16;
            r23 = r11.jsx;
            r10 = r10[6];
            r21 = r10.default;
            r16 = {style: null, children: null};
            r25 = r13.chipText;
            r24 = [];
            r24[0] = r25;
            r25 = {color: null};
            r26 = r17.planChipText;
            r25.color = r26;
            r24[1] = r25;
            r16.style = r24;
            r24 = "chat.planMode.label";
            r24 = Reflect.apply(r15, r0, [r24]);
            r16.children = r24;
            r21 = Reflect.apply(r23, r0, [r21, r16]);
            r16 = [];
            r16[0] = r21;
            r21 = r11.jsx;
            if (r22) { block = 697; continue; }
            r18 = r18[10];
            r18 = Reflect.apply(r20, r0, [r18]);
            r20 = r18.IconCloseOutline16;
            r18 = {size: 12, color: null};
            r22 = r17.planChipText;
            r18.color = r22;
            r18 = Reflect.apply(r21, r0, [r20, r18]);
            block = 729; continue;
          case 697:
            r20 = r19.ActivityIndicator;
            r19 = {size: "small", color: null};
            r22 = r17.planChipText;
            r19.color = r22;
            r18 = Reflect.apply(r21, r0, [r20, r19]);
          case 729:
            r16[1] = r18;
            r8.children = r16;
            r9 = Reflect.apply(r12, r0, [r9, r8]);
            r8 = [];
            r8[0] = r9;
            r9 = null;
            if (!r14) { block = 857; continue; }
            r12 = r11.jsxs;
            r11 = r10.default;
            r10 = {style: null, numberOfLines: 1, accessibilityLabel: null, children: null};
            r16 = r13.error;
            r13 = [];
            r13[0] = r16;
            r16 = {color: null};
            r17 = r17.error;
            r16.color = r17;
            r13[1] = r16;
            r10.style = r13;
            r10.accessibilityLabel = r14;
            r13 = "chat.planMode.exitFailed";
            r15 = Reflect.apply(r15, r0, [r13]);
            r13 = [];
            r13[0] = r15;
            r15 = ": ";
            r13[1] = r15;
            r13[2] = r14;
            r10.children = r13;
            r9 = Reflect.apply(r12, r0, [r11, r10]);
          case 857:
            r8[1] = r9;
            r5.children = r8;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F29225
  function make29225(env) {
    return H.capture(function fn29225() {
      return make35184(env);
    }, env);
  }

  // F29226 · onPress
  function make29226(env) {
    return H.capture(function onPress() {
      const value = env[4];
      value();
      return void 0;
    }, env);
  }

  // F35184
  function make35184(env) {
    return H.capture(function fn35184() {
      const value = env[3];
      value.current = false;
      return void 0;
    }, env);
  }

  // F35185
  function make35185(env) {
    return H.capture(function fn35185() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37867(scope));
    }, env);
  }

  // F35186 · off
  function make35186(env) {
    return H.capture(function off() {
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

  // F37867 · ?anon_0_
  function make37867(env) {
    return H.capture(function fn37867() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 582; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = r14.p;
              r12 = true;
              r11 = void 0;
              r10 = null;
              r9 = false;
              r8 = globalThis;
              if (r16 === r7) { block = 548; continue; }
            case 61:
              handler = 500;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 393; continue; }
              if (r5 === r16) { block = 343; continue; }
              if (r4 === r16) { block = 176; continue; }
              if (r3 === r5) { block = 167; continue; }
              if (r3 === r4) { block = 107; continue; }
              r1[3] = r5;
              block = 283; continue;
            case 107:
              handler = 500;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[3];
              r16 = r16.current;
              if (!r16) { block = 148; continue; }
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[1];
              r16 = Reflect.apply(r16, r11, [r9]);
            case 148:
              handler = 500;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 167:
              handler = 500;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 176:
              handler = 500;
              r18 = r1[0];
              r16 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r5;
              r18[0] = r17;
              r16 = r16.p;
              r16 = r16[3];
              r16 = r16.current;
              if (!r16) { block = 283; continue; }
              r16 = r1[0];
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[2];
              r18 = r16[0];
              r16 = H.globalValue("Error");
              r16 = r18 instanceof r16;
              r18 = r1[0];
              if (r16) { block = 269; continue; }
              r19 = H.globalValue("String");
              r16 = r18[0];
              r16 = Reflect.apply(r19, r11, [r16]);
              block = 278; continue;
            case 269:
              handler = 500;
              r18 = r18[0];
              r16 = r18.message;
            case 278:
              handler = 500;
              r16 = Reflect.apply(r17, r11, [r16]);
            case 283:
              handler = 500;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[3];
              r16 = r16.current;
              if (!r16) { block = 324; continue; }
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[1];
              r16 = Reflect.apply(r16, r11, [r9]);
            case 324:
              handler = 500;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 343:
              handler = 500;
              r17 = r1[1];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r15;
              r17 = r17.p;
              r17 = r17[3];
              r17 = r17.current;
              if (!r17) { block = 391; continue; }
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[1];
              r17 = Reflect.apply(r17, r11, [r9]);
            case 391:
              handler = 500;
              throw r16;
            case 393:
              handler = 500;
              if (r3 === r5) { block = 491; continue; }
              if (r3 === r4) { block = 472; continue; }
              r1[1] = r14;
              r16 = H.scope(null);
              r1[0] = r16;
              r16 = r13[1];
              r16 = Reflect.apply(r16, r11, [r12]);
              r16 = r13[2];
              r16 = Reflect.apply(r16, r11, [r10]);
              r1[3] = r4;
              r16 = r13[0];
              r17 = Reflect.apply(r16, r11, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 472:
              handler = 500;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 491:
              handler = 500;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 500:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 539; continue; }
              if (r5 === r16) { block = 530; continue; }
              r1[4] = r4;
              block = 61; continue;
            case 530:
              handler = -1;
              r1[4] = r5;
              block = 61; continue;
            case 539:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 548:
              handler = -1;
              if (r3 === r5) { block = 580; continue; }
              if (r3 === r4) { block = 568; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 568:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 580:
              handler = -1;
              throw r0;
            case 582:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2824(void 0);
};
