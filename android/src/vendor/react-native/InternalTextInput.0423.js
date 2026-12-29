// Metro 423 · InternalTextInput
module.exports = function(H) {
  // F424
  function make424(env) {
    return H.capture(function module423(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[14] = make5433(scope);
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
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[2] = value13;
      const value14 = dependencies[0];
      const imported9 = metroRequire(value14);
      const get_default5 = imported9.default;
      const value15 = dependencies[5];
      const imported10 = metroRequire(value15);
      const value16 = Reflect.apply(get_default5, imported9, [imported10]);
      scope[3] = value16;
      const value17 = dependencies[0];
      const imported11 = metroRequire(value17);
      const get_default6 = imported11.default;
      const value18 = dependencies[6];
      const imported12 = metroRequire(value18);
      const value19 = Reflect.apply(get_default6, imported11, [imported12]);
      scope[4] = value19;
      const value20 = dependencies[0];
      const imported13 = metroRequire(value20);
      const get_default7 = imported13.default;
      const value21 = dependencies[7];
      const imported14 = metroRequire(value21);
      const value22 = Reflect.apply(get_default7, imported13, [imported14]);
      scope[5] = value22;
      const value23 = dependencies[0];
      const imported15 = metroRequire(value23);
      const get_default8 = imported15.default;
      const value24 = dependencies[8];
      const imported16 = metroRequire(value24);
      const value25 = Reflect.apply(get_default8, imported15, [imported16]);
      scope[6] = value25;
      const value26 = dependencies[0];
      const imported17 = metroRequire(value26);
      const get_default9 = imported17.default;
      const value27 = dependencies[9];
      const imported18 = metroRequire(value27);
      const value28 = Reflect.apply(get_default9, imported17, [imported18]);
      scope[7] = value28;
      const value29 = dependencies[0];
      const imported19 = metroRequire(value29);
      const get_default10 = imported19.default;
      const value30 = dependencies[10];
      const imported20 = metroRequire(value30);
      const value31 = Reflect.apply(get_default10, imported19, [imported20]);
      scope[8] = value31;
      const value32 = dependencies[11];
      const imported21 = metroRequire(value32);
      const get_default11 = imported21.default;
      const value33 = dependencies[12];
      const imported22 = metroRequire(value33);
      const value34 = Reflect.apply(get_default11, imported21, [imported22]);
      scope[9] = value34;
      scope[10] = value34;
      const value35 = dependencies[13];
      const imported23 = metroRequire(value35);
      scope[11] = imported23;
      const value36 = dependencies[14];
      const imported24 = metroRequire(value36);
      const get_default12 = imported24.default;
      scope[12] = get_default12;
      const value37 = dependencies[14];
      const imported25 = metroRequire(value37);
      const get_Commands = imported25.Commands;
      scope[13] = get_Commands;
      const value38 = {done: "done", enter: "default", go: "go", next: "next", previous: "previous", search: "search", send: "send"};
      scope[15] = value38;
      const value39 = {decimal: "decimal-pad", email: "email-address", none: "default", numeric: "number-pad", search: "default", tel: "phone-pad", text: "default", url: "url"};
      scope[16] = value39;
      const value40 = {"additional-name": "name-middle", "address-line1": "postal-address-region", "address-line2": "postal-address-locality", bday: "birthdate-full", "bday-day": "birthdate-day", "bday-month": "birthdate-month", "bday-year": "birthdate-year", "cc-csc": "cc-csc", "cc-exp": "cc-exp", "cc-exp-month": "cc-exp-month", "cc-exp-year": "cc-exp-year", "cc-number": "cc-number", country: "postal-address-country", "current-password": "password", email: "email", "family-name": "name-family", "given-name": "name-given", "honorific-prefix": "name-prefix", "honorific-suffix": "name-suffix", name: "name", "new-password": "password-new", off: "off", "one-time-code": "sms-otp", "postal-code": "postal-code", sex: "gender", "street-address": "street-address", tel: "tel", "tel-country-code": "tel-country-code", "tel-national": "tel-national", username: "username"};
      scope[17] = value40;
      const fn_TextInput = make5434(scope);
      fn_TextInput.displayName = "TextInput";
      const value41 = {blurTextInput: null, currentlyFocusedField: null, currentlyFocusedInput: null, focusTextInput: null};
      const get_default13 = value25.default;
      const get_blurTextInput = get_default13.blurTextInput;
      value41.blurTextInput = get_blurTextInput;
      const get_default14 = value25.default;
      const get_currentlyFocusedField = get_default14.currentlyFocusedField;
      value41.currentlyFocusedField = get_currentlyFocusedField;
      const get_default15 = value25.default;
      const get_currentlyFocusedInput = get_default15.currentlyFocusedInput;
      value41.currentlyFocusedInput = get_currentlyFocusedInput;
      const get_default16 = value25.default;
      const get_focusTextInput = get_default16.focusTextInput;
      value41.focusTextInput = get_focusTextInput;
      fn_TextInput.State = value41;
      const get_default17 = value10.default;
      const get_create = get_default17.create;
      const value42 = {multilineDefault: null};
      const value43 = {paddingTop: 5};
      value42.multilineDefault = value43;
      Reflect.apply(get_create, get_default17, [value42]);
      const value44 = {auto: "auto", bottom: "bottom", middle: "center", top: "top"};
      scope[18] = value44;
      exports.default = fn_TextInput;
      return void 0;
    }, env);
  }

  // F5433 · InternalTextInput
  function make5433(env) {
    return H.capture(function InternalTextInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r15 = H.scope(env);
            r10 = arg1;
            r15[0] = r10;
            r27 = r10["aria-busy"];
            r24 = r10["aria-checked"];
            r22 = r10["aria-disabled"];
            r17 = r10["aria-expanded"];
            r13 = r10["aria-selected"];
            r19 = r10.accessibilityState;
            r14 = r10.id;
            r18 = r10.tabIndex;
            r8 = r10.selection;
            r9 = r10.selectionColor;
            r6 = r10.selectionHandleColor;
            r30 = r10.cursorColor;
            r36 = {};
            r3 = null;
            r34 = Object.setPrototypeOf({"aria-busy": 0, "aria-checked": 0, "aria-disabled": 0, "aria-expanded": 0, "aria-selected": 0, accessibilityState: 0, id: 0, tabIndex: 0, selection: 0, selectionColor: 0, selectionHandleColor: 0, cursorColor: 0}, r3);
            r35 = r10;
            r28 = H.spread(r36, r35, r34);
            r20 = r5[9];
            r7 = r20.useRef;
            r2 = void 0;
            r32 = Reflect.apply(r7, r2, [r3]);
            r15[1] = r32;
            r1 = r8 == r3;
            r29 = null;
            if (r1) { block = 170; continue; }
            r11 = r8.end;
            if (!(r11 == r3)) { block = 148; continue; }
            r11 = r8.start;
          case 148:
            r7 = {end: null, start: null};
            r7.end = r11;
            r8 = r8.start;
            r7.start = r8;
            r29 = r7;
          case 170:
            r7 = r10.value;
            if (typeof r7 === "string") { block = 207; continue; }
            r7 = r10.defaultValue;
            r11 = void 0;
            if (!(typeof r7 === "string")) { block = 205; continue; }
            r11 = r10.defaultValue;
          case 205:
            block = 212; continue;
          case 207:
            r11 = r10.value;
          case 212:
            r7 = r5[13];
            if (r7) { block = 227; continue; }
            r8 = r10.multiline;
            r7 = void 0;
          case 227:
            r15[2] = r7;
            r8 = r20.useState;
            r0 = 0;
            r12 = Reflect.apply(r8, r2, [r0]);
            r21 = r12;
            r8 = H.begin(r21);
            r12 = r21;
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r16 = r8;
            r1 = r16 === r2;
            r16 = void 0;
            if (r1) { block = 271; continue; }
            r16 = r12;
          case 271:
            r15[3] = r16;
            r12 = void 0;
            if (r1) { block = 305; continue; }
            step = H.next(r8); if (step) { r21 = step.value; } else { r8 = r21 = void 0; };
            r23 = r8;
            r4 = r23 === r2;
            r12 = void 0;
            r1 = r4;
            if (r4) { block = 305; continue; }
            r12 = r21;
            r1 = r4;
          case 305:
            r15[4] = r12;
            if (r1) { block = 315; continue; }
            H.close(r8, false);
          case 315:
            r21 = H.scope(null);
            r21[0] = r10;
            r21[1] = r16;
            r21[2] = r29;
            r21[3] = r32;
            r21[4] = r11;
            r21[5] = r7;
            r12 = r20.useState;
            r8 = r10.value;
            r12 = Reflect.apply(r12, r2, [r8]);
            r23 = r12;
            r8 = H.begin(r23);
            r12 = r23;
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r25 = r8;
            r1 = r25 === r2;
            r31 = void 0;
            if (r1) { block = 388; continue; }
            r31 = r12;
          case 388:
            r21[6] = r31;
            r12 = void 0;
            if (r1) { block = 422; continue; }
            step = H.next(r8); if (step) { r23 = step.value; } else { r8 = r23 = void 0; };
            r25 = r8;
            r4 = r25 === r2;
            r12 = void 0;
            r1 = r4;
            if (r4) { block = 422; continue; }
            r12 = r23;
            r1 = r4;
          case 422:
            r21[7] = r12;
            if (r1) { block = 432; continue; }
            H.close(r8, false);
          case 432:
            r23 = r20.useState;
            r8 = {mostRecentEventCount: null, selection: null};
            r8.mostRecentEventCount = r16;
            r25 = {end: -1, start: -1};
            r8.selection = r25;
            r8 = Reflect.apply(r23, r2, [r8]);
            r26 = r8;
            r25 = H.begin(r26);
            r8 = r26;
            step = H.next(r25); if (step) { r8 = step.value; } else { r25 = r8 = void 0; };
            r23 = r25;
            r1 = r23 === r2;
            r23 = void 0;
            if (r1) { block = 494; continue; }
            r23 = r8;
          case 494:
            r8 = void 0;
            if (r1) { block = 524; continue; }
            step = H.next(r25); if (step) { r26 = step.value; } else { r25 = r26 = void 0; };
            r33 = r25;
            r4 = r33 === r2;
            r8 = void 0;
            r1 = r4;
            if (r4) { block = 524; continue; }
            r8 = r26;
            r1 = r4;
          case 524:
            r21[8] = r8;
            if (r1) { block = 534; continue; }
            H.close(r25, false);
          case 534:
            r26 = r23.selection;
            r21[9] = r26;
            r25 = r20.useLayoutEffect;
            r23 = [];
            r23[0] = r16;
            r23[1] = r32;
            r32 = r10.value;
            r23[2] = r32;
            r32 = r10.defaultValue;
            r23[3] = r32;
            r23[4] = r31;
            r23[5] = r29;
            r23[6] = r26;
            r23[7] = r11;
            r23[8] = r7;
            r21 = make19881(r21);
            r21 = Reflect.apply(r25, r2, [r21, r23]);
            r15[5] = r12;
            r15[6] = r8;
            r21 = r20.useLayoutEffect;
            r12 = [];
            r8 = make19882(r15);
            r8 = Reflect.apply(r21, r2, [r8, r12]);
            r12 = r20.useCallback;
            r8 = [];
            r8[0] = r16;
            r8[1] = r7;
            r7 = make19883(r15);
            r12 = Reflect.apply(r12, r2, [r7, r8]);
            r7 = r5[5];
            r8 = r7.default;
            r7 = r10.forwardedRef;
            r29 = Reflect.apply(r8, r2, [r12, r7]);
            r7 = r10.multiline;
            if (!(r7 == r3)) { block = 702; continue; }
            r7 = false;
          case 702:
            r8 = r10.submitBehavior;
            if (!(r8 == r3)) { block = 729; continue; }
            r21 = "newline";
            if (r7) { block = 760; continue; }
            r21 = "blurAndSubmit";
            block = 760; continue;
          case 729:
            if (r7) { block = 754; continue; }
            r8 = r10.submitBehavior;
            r21 = "blurAndSubmit";
            r7 = "newline";
            if (r8 === r7) { block = 760; continue; }
          case 754:
            r21 = r10.submitBehavior;
          case 760:
            r8 = r10.accessible;
            r7 = r10.focusable;
            r33 = r10.editable;
            r15[7] = r33;
            r32 = r10.hitSlop;
            r15[8] = r32;
            r31 = r10.onPress;
            r15[9] = r31;
            r26 = r10.onPressIn;
            r15[10] = r26;
            r25 = r10.onPressOut;
            r15[11] = r25;
            r12 = r10.rejectResponderTermination;
            r23 = r20.useMemo;
            r20 = [];
            r20[0] = r33;
            r20[1] = r32;
            r20[2] = r31;
            r20[3] = r26;
            r20[4] = r25;
            r20[5] = r12;
            r12 = make19889(r15);
            r23 = Reflect.apply(r23, r2, [r12, r20]);
            r20 = r10.caretHidden;
            r12 = r5[4];
            r12 = r12.default;
            r12 = r12.isTesting;
            if (!r12) { block = 896; continue; }
            r20 = true;
          case 896:
            r12 = r5[0];
            r12 = r12.default;
            r25 = Reflect.apply(r12, r2, [r23]);
            r12 = r25.onBlur;
            r12 = r25.onFocus;
            r36 = {};
            r34 = Object.setPrototypeOf({onBlur: 0, onFocus: 0}, r3);
            r35 = r25;
            r26 = H.spread(r36, r35, r34);
            r1 = r10 == r3;
            r25 = void 0;
            if (r1) { block = 957; continue; }
            r25 = r10["aria-label"];
          case 957:
            if (!(r25 == r3)) { block = 978; continue; }
            r1 = r10 == r3;
            r12 = void 0;
            if (r1) { block = 975; continue; }
            r12 = r10.accessibilityLabel;
          case 975:
            r25 = r12;
          case 978:
            if (!(r19 == r3)) { block = 1010; continue; }
            if (!(r27 == r3)) { block = 1010; continue; }
            if (!(r24 == r3)) { block = 1010; continue; }
            if (!(r22 == r3)) { block = 1010; continue; }
            if (!(r17 == r3)) { block = 1010; continue; }
            r1 = r13 != r3;
            r23 = void 0;
            if (!r1) { block = 1150; continue; }
          case 1010:
            if (!(r27 == r3)) { block = 1031; continue; }
            r1 = r19 == r3;
            r12 = void 0;
            if (r1) { block = 1028; continue; }
            r12 = r19.busy;
          case 1028:
            r27 = r12;
          case 1031:
            r12 = {busy: null, checked: null, disabled: null, expanded: null, selected: null};
            r12.busy = r27;
            if (!(r24 == r3)) { block = 1067; continue; }
            r1 = r19 == r3;
            r27 = void 0;
            if (r1) { block = 1064; continue; }
            r27 = r19.checked;
          case 1064:
            r24 = r27;
          case 1067:
            r12.checked = r24;
            if (!(r22 == r3)) { block = 1092; continue; }
            r1 = r19 == r3;
            r24 = void 0;
            if (r1) { block = 1089; continue; }
            r24 = r19.disabled;
          case 1089:
            r22 = r24;
          case 1092:
            r12.disabled = r22;
            if (!(r17 == r3)) { block = 1118; continue; }
            r1 = r19 == r3;
            r22 = void 0;
            if (r1) { block = 1115; continue; }
            r22 = r19.expanded;
          case 1115:
            r17 = r22;
          case 1118:
            r12.expanded = r17;
            if (!(r13 == r3)) { block = 1143; continue; }
            r1 = r19 == r3;
            r17 = void 0;
            if (r1) { block = 1140; continue; }
            r17 = r19.selected;
          case 1140:
            r13 = r17;
          case 1143:
            r12.selected = r13;
            r23 = r12;
          case 1150:
            r19 = r10.style;
            r12 = r5[1];
            r13 = r12.default;
            r12 = r10.style;
            r22 = Reflect.apply(r13, r2, [r12]);
            r12 = r19;
            if (r22 == r3) { block = 1305; continue; }
            r1 = r22 == r3;
            r13 = void 0;
            if (r1) { block = 1198; continue; }
            r13 = r22.fontWeight;
          case 1198:
            r24 = null;
            if (!(typeof r13 === "number")) { block = 1233; continue; }
            r13 = {};
            r27 = r22.fontWeight;
            r17 = r27.toString;
            r17 = Reflect.apply(r17, r27, []);
            r13.fontWeight = r17;
            r24 = r13;
          case 1233:
            r13 = r22.verticalAlign;
            r17 = r24;
            if (r13 == r3) { block = 1283; continue; }
            r13 = r24;
            if (r24) { block = 1254; continue; }
            r13 = {};
          case 1254:
            r24 = r5[18];
            r22 = r22.verticalAlign;
            r22 = r24[r22];
            r13.textAlignVertical = r22;
            r13.verticalAlign = r2;
            r17 = r13;
          case 1283:
            r12 = r19;
            if (r17 == r3) { block = 1305; continue; }
            r13 = [];
            r13[0] = r19;
            r13[1] = r17;
            r12 = r13;
          case 1305:
            r22 = r10.autoCapitalize;
            if (r22) { block = 1320; continue; }
            r22 = "sentences";
          case 1320:
            r1 = r10 == r3;
            r24 = void 0;
            if (r1) { block = 1335; continue; }
            r24 = r10["aria-labelledby"];
          case 1335:
            if (!(r24 == r3)) { block = 1357; continue; }
            r1 = r10 == r3;
            r13 = void 0;
            if (r1) { block = 1354; continue; }
            r13 = r10.accessibilityLabelledBy;
          case 1354:
            r24 = r13;
          case 1357:
            r13 = r10["aria-hidden"];
            r1 = true;
            r17 = void 0;
            if (!(r13 === r1)) { block = 1377; continue; }
            r17 = "no-hide-descendants";
          case 1377:
            r13 = r10.placeholder;
            if (!(r13 == r3)) { block = 1390; continue; }
            r13 = "";
          case 1390:
            r33 = r10.children;
            r19 = r5[10];
            r27 = r19.Children;
            r19 = r27.count;
            r27 = Reflect.apply(r19, r27, [r33]);
            r19 = r5[7];
            r31 = r19.default;
            r19 = r10.value;
            r19 = r19 != r3;
            if (!r19) { block = 1439; continue; }
            r19 = r27;
          case 1439:
            r1 = !r19;
            r19 = "Cannot specify both value and children.";
            r19 = Reflect.apply(r31, r2, [r1, r19]);
            r0 = 1;
            r19 = r33;
            if (!(r27 > r0)) { block = 1498; continue; }
            r27 = r5[11];
            r32 = r27.jsx;
            r27 = r5[2];
            r31 = r27.default;
            r27 = {children: null};
            r27.children = r33;
            r19 = Reflect.apply(r32, r2, [r31, r27]);
          case 1498:
            if (!(r30 === r2)) { block = 1505; continue; }
            r30 = r9;
          case 1505:
            r27 = {cursorColor: null, selectionColor: null, selectionHandleColor: null};
            r27.cursorColor = r30;
            r27.selectionColor = r9;
            if (!(r6 === r2)) { block = 1530; continue; }
            r6 = r9;
          case 1530:
            r1 = false;
            r4 = r8 !== r1;
            r1 = r7 !== r1;
            r27.selectionHandleColor = r6;
            r6 = r5[11];
            r9 = r6.jsx;
            r8 = r5[12];
            r7 = {ref: null};
            r7.ref = r29;
            r36 = r7;
            r35 = r28;
            r28 = H.spread(r36, r35);
            r36 = r7;
            r35 = r27;
            r27 = H.spread(r36, r35);
            r36 = r7;
            r35 = r26;
            r26 = H.spread(r36, r35);
            H.own(r7, "accessibilityLabel", r25);
            H.own(r7, "accessibilityLabelledBy", r24);
            H.own(r7, "accessibilityState", r23);
            H.own(r7, "accessible", r4);
            r23 = r10.experimental_acceptDragAndDropTypes;
            H.own(r7, "acceptDragAndDropTypes", r23);
            H.own(r7, "autoCapitalize", r22);
            H.own(r7, "submitBehavior", r21);
            H.own(r7, "caretHidden", r20);
            H.own(r7, "children", r19);
            r19 = r10.disableFullscreenUI;
            H.own(r7, "disableFullscreenUI", r19);
            if (r18 === r2) { block = 1678; continue; }
            r1 = !r18;
          case 1678:
            H.own(r7, "focusable", r1);
            H.own(r7, "importantForAccessibility", r17);
            H.own(r7, "mostRecentEventCount", r16);
            if (!(r14 == r3)) { block = 1706; continue; }
            r14 = r10.nativeID;
          case 1706:
            H.own(r7, "nativeID", r14);
            r19 = r10.rows;
            if (!(r19 == r3)) { block = 1727; continue; }
            r19 = r10.numberOfLines;
          case 1727:
            r17 = make19884(r15);
            r14 = make19885(r15);
            r16 = make19886(r15);
            r18 = make19887(r15);
            r15 = make19888(r15);
            H.own(r7, "numberOfLines", r19);
            H.own(r7, "onBlur", r18);
            H.own(r7, "onChange", r17);
            H.own(r7, "onFocus", r16);
            H.own(r7, "onScroll", r15);
            H.own(r7, "onSelectionChange", r14);
            H.own(r7, "placeholder", r13);
            H.own(r7, "style", r12);
            H.own(r7, "text", r11);
            r10 = r10.textBreakStrategy;
            H.own(r7, "textBreakStrategy", r10);
            r8 = Reflect.apply(r9, r2, [r8, r7]);
            r7 = r6.jsx;
            r5 = r5[3];
            r6 = r5.default;
            r5 = {value: true, children: null};
            r5.children = r8;
            r5 = Reflect.apply(r7, r2, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F5434 · TextInput
  function make5434(env) {
    return H.capture(function TextInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r5 = arg1;
      r6 = r5.ref;
      r20 = r5.allowFontScaling;
      r1 = void 0;
      if (!(!(r20 === r1))) {
        r20 = true;
      }
      r19 = r5.rejectResponderTermination;
      if (!(!(r19 === r1))) {
        r19 = true;
      }
      r18 = r5.underlineColorAndroid;
      if (!(!(r18 === r1))) {
        r18 = "transparent";
      }
      r9 = env;
      r10 = r5.autoComplete;
      r8 = r5.textContentType;
      r17 = r5.readOnly;
      r15 = r5.editable;
      r16 = r5.enterKeyHint;
      r14 = r5.returnKeyType;
      r13 = r5.inputMode;
      r11 = r5.showSoftInputOnFocus;
      r12 = r5.keyboardType;
      r23 = {};
      r0 = null;
      r21 = Object.setPrototypeOf({ref: 0, allowFontScaling: 0, rejectResponderTermination: 0, underlineColorAndroid: 0, autoComplete: 0, textContentType: 0, readOnly: 0, editable: 0, enterKeyHint: 0, returnKeyType: 0, inputMode: 0, showSoftInputOnFocus: 0, keyboardType: 0}, r0);
      r22 = r5;
      r7 = H.spread(r23, r22, r21);
      r3 = r9[11];
      r5 = r3.jsx;
      r4 = r9[14];
      r3 = {allowFontScaling: null, rejectResponderTermination: null, underlineColorAndroid: null, editable: null, returnKeyType: null, keyboardType: null, showSoftInputOnFocus: null, autoComplete: null, textContentType: null};
      r3.allowFontScaling = r20;
      r3.rejectResponderTermination = r19;
      r3.underlineColorAndroid = r18;
      if (!(r17 === r1)) {
        r15 = !r17;
      }
      r3.editable = r15;
      if (r16) {
        r15 = r9[15];
        r14 = r15[r16];
      }
      r3.returnKeyType = r14;
      if (r13) {
        r14 = r9[16];
        r12 = r14[r13];
      }
      r3.keyboardType = r12;
      if (!(r13 == r0)) {
        r12 = "none";
        r11 = r13 !== r12;
      }
      r3.showSoftInputOnFocus = r11;
      r9 = r9[17];
      r9 = r9[r10];
      if (!(!(r9 == r0))) {
        r9 = r10;
      }
      r3.autoComplete = r9;
      r0 = r8 != r0;
      r3.textContentType = r8;
      r23 = r3;
      r22 = r7;
      r7 = H.spread(r23, r22);
      H.own(r3, "forwardedRef", r6);
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F19881
  function make19881(env) {
    return H.capture(function fn19881() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = {};
            r7 = r3[6];
            r4 = r3[0];
            r5 = r4.value;
            if (r7 === r5) { block = 62; continue; }
            r5 = r4.value;
            if (!(typeof r5 === "string")) { block = 62; continue; }
            r5 = r4.value;
            r6.text = r5;
            r5 = r3[7];
            r4 = r4.value;
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
          case 62:
            r10 = r3[2];
            if (!r10) { block = 139; continue; }
            r4 = r3[9];
            if (!r4) { block = 139; continue; }
            r7 = r4.start;
            r5 = r10.start;
            if (!(r7 === r5)) { block = 104; continue; }
            r5 = r4.end;
            r4 = r10.end;
            if (r5 === r4) { block = 139; continue; }
          case 104:
            r6.selection = r10;
            r5 = r3[8];
            r4 = {mostRecentEventCount: null, selection: null};
            r7 = r3[1];
            r4.mostRecentEventCount = r7;
            r4.selection = r10;
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
          case 139:
            r4 = globalThis;
            r5 = H.globalValue("Object");
            r4 = r5.keys;
            r4 = Reflect.apply(r4, r5, [r6]);
            r4 = r4.length;
            r0 = 0;
            if (r4 === r0) { block = 280; continue; }
            r4 = r3[3];
            r5 = r4.current;
            r1 = null;
            if (r5 == r1) { block = 276; continue; }
            r9 = r3[5];
            r8 = r9.setTextAndSelection;
            r7 = r4.current;
            r6 = r3[1];
            r5 = r3[4];
            r2 = r10 == r1;
            r3 = void 0;
            if (r2) { block = 220; continue; }
            r3 = r10.start;
          case 220:
            if (!(r3 == r1)) { block = 230; continue; }
            r3 = -1;
          case 230:
            r2 = r10 == r1;
            r4 = void 0;
            if (r2) { block = 244; continue; }
            r4 = r10.end;
          case 244:
            if (!(r4 == r1)) { block = 254; continue; }
            r4 = -1;
          case 254:
            r17 = r9;
            r16 = r7;
            r15 = r6;
            r14 = r5;
            r13 = r3;
            r12 = r4;
            r3 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
          case 276:
            r1 = void 0;
            return r1;
          case 280:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F19882
  function make19882(env) {
    return H.capture(function fn19882() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r1 = H.scope(r2);
      r3 = env;
      r3 = r3[1];
      r4 = r3.current;
      r1[0] = r4;
      r0 = null;
      if (!(!(r4 == r0))) {
        r0 = void 0;
        return r0;
      }
      r2 = r2[6];
      r3 = r2.default;
      r2 = r3.registerInput;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make30570(r1);
      return r1;
    }, env);
  }

  // F19883
  function make19883(env) {
    return H.capture(function fn19883(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r4 = arg1;
      r1 = r5[1];
      r1.current = r4;
      r0 = null;
      if (!(r4 == r0)) {
        r1 = env.p;
        r1 = r1[6];
        r2 = r1.default;
        r1 = r2.registerInput;
        r1 = Reflect.apply(r1, r2, [r4]);
        r1 = globalThis;
        r3 = H.globalValue("Object");
        r2 = r3.assign;
        r1 = {clear: null, getNativeRef: null, isFocused: null, setSelection: null};
        r6 = make30571(r5);
        r1.clear = r6;
        r6 = make30572(r5);
        r1.getNativeRef = r6;
        r6 = make30573(r5);
        r1.isFocused = r6;
        r5 = make30574(r5);
        r1.setSelection = r5;
        r1 = Reflect.apply(r2, r3, [r4, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19884 · _onChange
  function make19884(env) {
    return H.capture(function _onChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = arg1;
      r3 = r1.nativeEvent;
      r4 = r3.text;
      r5 = r2[0];
      r3 = r5.onChange;
      if (r3) {
        r3 = r5.onChange;
        r3 = Reflect.apply(r3, r5, [r1]);
      }
      r3 = r5.onChangeText;
      if (r3) {
        r3 = r5.onChangeText;
        r3 = Reflect.apply(r3, r5, [r4]);
      }
      r3 = r2[1];
      r3 = r3.current;
      r0 = null;
      if (!(r3 == r0)) {
        r3 = r2[5];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r4]);
        r2 = r2[4];
        r1 = r1.nativeEvent;
        r1 = r1.eventCount;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19885 · _onSelectionChange
  function make19885(env) {
    return H.capture(function _onSelectionChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r3 = arg1;
      r2 = r4[0];
      r1 = r2.onSelectionChange;
      if (r1) {
        r1 = r2.onSelectionChange;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r1 = r4[1];
      r1 = r1.current;
      r0 = null;
      if (!(r1 == r0)) {
        r2 = r4[6];
        r1 = {mostRecentEventCount: null, selection: null};
        r4 = r4[3];
        r1.mostRecentEventCount = r4;
        r3 = r3.nativeEvent;
        r3 = r3.selection;
        r1.selection = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19886 · _onFocus
  function make19886(env) {
    return H.capture(function _onFocus(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r2 = r2[6];
      r4 = r2.default;
      r3 = r4.focusInput;
      r2 = r1[1];
      r2 = r2.current;
      r2 = Reflect.apply(r3, r4, [r2]);
      r3 = r1[0];
      r1 = r3.onFocus;
      if (r1) {
        r2 = arg1;
        r1 = r3.onFocus;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19887 · _onBlur
  function make19887(env) {
    return H.capture(function _onBlur(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r2 = r2[6];
      r4 = r2.default;
      r3 = r4.blurInput;
      r2 = r1[1];
      r2 = r2.current;
      r2 = Reflect.apply(r3, r4, [r2]);
      r3 = r1[0];
      r1 = r3.onBlur;
      if (r1) {
        r2 = arg1;
        r1 = r3.onBlur;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19888 · _onScroll
  function make19888(env) {
    return H.capture(function _onScroll(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r1 = r3.onScroll;
      if (r1) {
        r2 = arg1;
        r1 = r3.onScroll;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19889
  function make19889(env) {
    return H.capture(function fn19889() {
      const value = {cancelable: null, hitSlop: null, onPress: null, onPressIn: null, onPressOut: null};
      const value2 = env[8];
      value.hitSlop = value2;
      value.onPress = make30575(env);
      const value3 = env[10];
      value.onPressIn = value3;
      const value4 = env[11];
      value.onPressOut = value4;
      return value;
    }, env);
  }

  // F30570
  function make30570(env) {
    return H.capture(function fn30570() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r1 = r2[6];
      r4 = r1.default;
      r3 = r4.currentlyFocusedInput;
      r4 = Reflect.apply(r3, r4, []);
      r3 = env;
      r3 = r3[0];
      if (!(!(r4 === r3))) {
        r2 = r2[8];
        r2 = r2.default;
        r0 = void 0;
        r4 = Reflect.apply(r2, r0, [r3]);
        r2 = r4.blur;
        r2 = Reflect.apply(r2, r4, []);
      }
      r2 = r1.default;
      r1 = r2.unregisterInput;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30571 · clear
  function make30571(env) {
    return H.capture(function clear() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[1];
      r4 = r3.current;
      r1 = null;
      if (!(r4 == r1)) {
        r6 = r2[2];
        r5 = r6.setTextAndSelection;
        r11 = r3.current;
        r10 = r2[3];
        r9 = "";
        r12 = r6;
        r8 = 0;
        r7 = 0;
        r2 = Reflect.apply(r5, r12, [r11, r10, r9, r8, r7]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30572 · getNativeRef
  function make30572(env) {
    return H.capture(function getNativeRef() {
      const value = env[1];
      return value.current;
    }, env);
  }

  // F30573 · isFocused
  function make30573(env) {
    return H.capture(function isFocused() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env.p;
      r2 = r2[6];
      r3 = r2.default;
      r2 = r3.currentlyFocusedInput;
      r3 = Reflect.apply(r2, r3, []);
      r0 = null;
      r0 = r3 != r0;
      if (r0) {
        r2 = env;
        r2 = r2[1];
        r2 = r2.current;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F30574 · setSelection
  function make30574(env) {
    return H.capture(function setSelection(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r2 = r1[1];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r8 = arg1;
        r7 = arg2;
        r4 = r1[2];
        r3 = r4.setTextAndSelection;
        r11 = r2.current;
        r10 = r1[3];
        r12 = r4;
        r9 = null;
        r1 = Reflect.apply(r3, r12, [r11, r10, r9, r8, r7]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30575 · onPress
  function make30575(env) {
    return H.capture(function onPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[9];
      r1 = null;
      if (!(r4 == r1)) {
        r3 = arg1;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r3 = r2[7];
      r0 = false;
      if (!(r3 === r0)) {
        r2 = r2[1];
        r3 = r2.current;
        if (!(r3 == r1)) {
          r3 = r2.current;
          r2 = r3.focus;
          r2 = Reflect.apply(r2, r3, []);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make424(void 0);
};
