// Metro 274 · Button
module.exports = function(H) {
  // F275
  function make275(env) {
    return H.capture(function module274(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[0] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value10 = dependencies[0];
      const imported7 = metroRequire(value10);
      const get_default4 = imported7.default;
      const value11 = dependencies[4];
      const imported8 = metroRequire(value11);
      const value12 = Reflect.apply(get_default4, imported7, [imported8]);
      const value13 = dependencies[0];
      const imported9 = metroRequire(value13);
      const get_default5 = imported9.default;
      const value14 = dependencies[5];
      const imported10 = metroRequire(value14);
      Reflect.apply(get_default5, imported9, [imported10]);
      const value15 = dependencies[0];
      const imported11 = metroRequire(value15);
      const get_default6 = imported11.default;
      const value16 = dependencies[6];
      const imported12 = metroRequire(value16);
      const value17 = Reflect.apply(get_default6, imported11, [imported12]);
      scope[1] = value17;
      const value18 = dependencies[0];
      const imported13 = metroRequire(value18);
      const get_default7 = imported13.default;
      const value19 = dependencies[7];
      const imported14 = metroRequire(value19);
      const value20 = Reflect.apply(get_default7, imported13, [imported14]);
      scope[2] = value20;
      const value21 = dependencies[8];
      const imported15 = metroRequire(value21);
      const get_default8 = imported15.default;
      const value22 = dependencies[9];
      const imported16 = metroRequire(value22);
      Reflect.apply(get_default8, imported15, [imported16]);
      const value23 = dependencies[10];
      const imported17 = metroRequire(value23);
      scope[3] = imported17;
      const get_default9 = value12.default;
      scope[4] = get_default9;
      const fn_Button = make4691(scope);
      fn_Button.displayName = "Button";
      const get_default10 = value4.default;
      const get_create = get_default10.create;
      const value24 = {button: null, text: null, buttonDisabled: null, textDisabled: null};
      const value25 = {elevation: 4, backgroundColor: "#2196F3", borderRadius: 2};
      value24.button = value25;
      const value26 = {textAlign: "center", margin: 8};
      const value27 = {color: "white", fontWeight: "500"};
      H.spread(value26, value27);
      value24.text = value26;
      const value28 = {elevation: 0, backgroundColor: "#dfdfdf"};
      value24.buttonDisabled = value28;
      const value29 = {color: "#a1a1a1"};
      value24.textDisabled = value29;
      const value30 = Reflect.apply(get_create, get_default10, [value24]);
      scope[5] = value30;
      exports.default = fn_Button;
      return void 0;
    }, env);
  }

  // F4691 · Button
  function make4691(env) {
    return H.capture(function Button(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      r9 = env;
      r5 = arg1;
      r6 = r5.ref;
      r37 = {};
      r2 = null;
      r35 = Object.setPrototypeOf({ref: 0}, r2);
      r36 = r5;
      r10 = H.spread(r37, r36, r35);
      r28 = r10.accessibilityLabel;
      r22 = r10.accessibilityState;
      r32 = r10["aria-busy"];
      r31 = r10["aria-checked"];
      r30 = r10["aria-disabled"];
      r21 = r10["aria-expanded"];
      r26 = r10["aria-label"];
      r13 = r10["aria-selected"];
      r3 = r10.importantForAccessibility;
      r34 = r10.color;
      r8 = r10.onPress;
      r7 = r10.touchSoundDisabled;
      r5 = r10.title;
      r20 = r10.nextFocusDown;
      r19 = r10.nextFocusForward;
      r18 = r10.nextFocusLeft;
      r17 = r10.nextFocusRight;
      r16 = r10.nextFocusUp;
      r15 = r10.testID;
      r29 = r10.accessible;
      r27 = r10.accessibilityActions;
      r24 = r10.accessibilityHint;
      r23 = r10.accessibilityLanguage;
      r25 = r10.onAccessibilityAction;
      r4 = r9[5];
      r12 = r4.button;
      r11 = [];
      r11[0] = r12;
      r12 = r4.text;
      r14 = [];
      r14[0] = r12;
      r12 = globalThis;
      r12 = H.globalValue("Boolean");
      r0 = void 0;
      r12 = Reflect.apply(r12, r0, [r34]);
      if (r12) {
        r33 = r11.push;
        r12 = {backgroundColor: null};
        r12.backgroundColor = r34;
        r12 = Reflect.apply(r33, r11, [r12]);
      }
      if (!(!(r32 == r2))) {
        r1 = r22 == r2;
        r12 = void 0;
        if (!(r1)) {
          r12 = r22.busy;
        }
        r32 = r12;
      }
      r12 = {busy: null, checked: null, disabled: null, expanded: null, selected: null};
      r12.busy = r32;
      if (!(!(r31 == r2))) {
        r1 = r22 == r2;
        r32 = void 0;
        if (!(r1)) {
          r32 = r22.checked;
        }
        r31 = r32;
      }
      r12.checked = r31;
      if (!(!(r30 == r2))) {
        r1 = r22 == r2;
        r31 = void 0;
        if (!(r1)) {
          r31 = r22.disabled;
        }
        r30 = r31;
      }
      r12.disabled = r30;
      if (!(!(r21 == r2))) {
        r1 = r22 == r2;
        r30 = void 0;
        if (!(r1)) {
          r30 = r22.expanded;
        }
        r21 = r30;
      }
      r12.expanded = r21;
      if (!(!(r13 == r2))) {
        r1 = r22 == r2;
        r21 = void 0;
        if (!(r1)) {
          r21 = r22.selected;
        }
        r13 = r21;
      }
      r12.selected = r13;
      r13 = r10.disabled;
      if (!(!(r13 == r2))) {
        r13 = r12.disabled;
      } else {
        r13 = r10.disabled;
      }
      r10 = r12.disabled;
      r22 = r12;
      if (!(r13 === r10)) {
        r10 = {};
        r37 = r10;
        r36 = r12;
        r12 = H.spread(r37, r36);
        H.own(r10, "disabled", r13);
        r22 = r10;
      }
      r1 = true;
      if (!(!(r13 === r1))) {
        r12 = r11.push;
        r10 = r4.buttonDisabled;
        r10 = Reflect.apply(r12, r11, [r10]);
        r10 = r14.push;
        r4 = r4.textDisabled;
        r4 = Reflect.apply(r10, r14, [r4]);
      }
      r4 = r9[2];
      r10 = r4.default;
      r4 = "The title prop of a Button must be a string";
      r1 = typeof r5 === "string";
      r4 = Reflect.apply(r10, r0, [r1, r4]);
      r4 = r5.toUpperCase;
      r12 = Reflect.apply(r4, r5, []);
      r21 = "no-hide-descendants";
      r4 = "no";
      if (!(r3 === r4)) {
        r21 = r3;
      }
      r10 = r9[3];
      r5 = r10.jsx;
      r4 = r9[4];
      r3 = {accessible: null, accessibilityActions: null, onAccessibilityAction: null, accessibilityLabel: null, accessibilityHint: null, accessibilityLanguage: null, accessibilityRole: "button", accessibilityState: null, importantForAccessibility: null, nextFocusDown: null, nextFocusForward: null, nextFocusLeft: null, nextFocusRight: null, nextFocusUp: null, testID: null, disabled: null, onPress: null, touchSoundDisabled: null, ref: null, children: null};
      r3.accessible = r29;
      r3.accessibilityActions = r27;
      r3.onAccessibilityAction = r25;
      r25 = r28;
      if (!(r26 == r2)) {
        r27 = "";
        r25 = r28;
        if (!(r26 === r27)) {
          r25 = r26;
        }
      }
      r3.accessibilityLabel = r25;
      r3.accessibilityHint = r24;
      r3.accessibilityLanguage = r23;
      r3.accessibilityState = r22;
      r3.importantForAccessibility = r21;
      r3.nextFocusDown = r20;
      r3.nextFocusForward = r19;
      r3.nextFocusLeft = r18;
      r3.nextFocusRight = r17;
      r3.nextFocusUp = r16;
      r3.testID = r15;
      r3.disabled = r13;
      r3.onPress = r8;
      r3.touchSoundDisabled = r7;
      r3.ref = r6;
      r8 = r10.jsx;
      r6 = r9[1];
      r7 = r6.default;
      r6 = {style: null, children: null};
      r6.style = r11;
      r11 = r10.jsx;
      r9 = r9[0];
      r10 = r9.default;
      r9 = {style: null, disabled: null, children: null};
      r9.style = r14;
      r9.disabled = r13;
      r9.children = r12;
      r9 = Reflect.apply(r11, r0, [r10, r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r3.children = r6;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  return make275(void 0);
};
