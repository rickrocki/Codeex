// Metro 50 · View_withRef
module.exports = function(H) {
  // F51
  function make51(env) {
    return H.capture(function module50(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[3] = imported7;
      const get_forwardRef = value10.forwardRef;
      const fn_View_withRef = make3288(scope);
      const value12 = Reflect.apply(get_forwardRef, value10, [fn_View_withRef]);
      value12.displayName = "View";
      exports.default = value12;
      return void 0;
    }, env);
  }

  // F3288 · View_withRef
  function make3288(env) {
    return H.capture(function View_withRef(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r2 = null;
            if (r4 == r2) { block = 750; continue; }
            r7 = env;
            r0 = void 0;
            r30 = {};
            r29 = r4;
            r28 = void 0;
            r25 = H.spread(r30, r29, r28);
            r3 = r7[2];
            r5 = r3.use;
            r3 = r7[0];
            r4 = r3.default;
            r5 = Reflect.apply(r5, r0, [r4]);
            r15 = r25.accessibilityState;
            r9 = r25.accessibilityValue;
            r18 = r25["aria-busy"];
            r17 = r25["aria-checked"];
            r16 = r25["aria-disabled"];
            r14 = r25["aria-expanded"];
            r20 = r25["aria-hidden"];
            r22 = r25["aria-label"];
            r27 = r25["aria-labelledby"];
            r23 = r25["aria-live"];
            r21 = r25["aria-modal"];
            r13 = r25["aria-selected"];
            r12 = r25["aria-valuemax"];
            r10 = r25["aria-valuemin"];
            r8 = r25["aria-valuenow"];
            r6 = r25["aria-valuetext"];
            r19 = r25.id;
            r4 = r25.tabIndex;
            r30 = {};
            r28 = Object.setPrototypeOf({accessibilityState: 0, accessibilityValue: 0, "aria-busy": 0, "aria-checked": 0, "aria-disabled": 0, "aria-expanded": 0, "aria-hidden": 0, "aria-label": 0, "aria-labelledby": 0, "aria-live": 0, "aria-modal": 0, "aria-selected": 0, "aria-valuemax": 0, "aria-valuemin": 0, "aria-valuenow": 0, "aria-valuetext": 0, id: 0, tabIndex: 0}, r2);
            r29 = r25;
            r11 = H.spread(r30, r29, r28);
            r1 = r27 == r2;
            r24 = void 0;
            if (r1) { block = 211; continue; }
            r26 = r27.split;
            r25 = new RegExp("\\s*,\\s*", "g");
            r24 = Reflect.apply(r26, r27, [r25]);
          case 211:
            if (r24 === r0) { block = 221; continue; }
            r11.accessibilityLabelledBy = r24;
          case 221:
            if (r22 === r0) { block = 231; continue; }
            r11.accessibilityLabel = r22;
          case 231:
            if (r23 === r0) { block = 256; continue; }
            r22 = "none";
            r24 = "off";
            if (r23 === r24) { block = 250; continue; }
            r22 = r23;
          case 250:
            r11.accessibilityLiveRegion = r22;
          case 256:
            if (r21 === r0) { block = 266; continue; }
            r11.accessibilityViewIsModal = r21;
          case 266:
            if (r20 === r0) { block = 294; continue; }
            r11.accessibilityElementsHidden = r20;
            r1 = true;
            if (!(r20 === r1)) { block = 294; continue; }
            r20 = "no-hide-descendants";
            r11.importantForAccessibility = r20;
          case 294:
            if (r19 === r0) { block = 304; continue; }
            r11.nativeID = r19;
          case 304:
            if (r4 === r0) { block = 317; continue; }
            r1 = !r4;
            r11.focusable = r1;
          case 317:
            if (!(r15 == r2)) { block = 344; continue; }
            if (!(r18 == r2)) { block = 344; continue; }
            if (!(r17 == r2)) { block = 344; continue; }
            if (!(r16 == r2)) { block = 344; continue; }
            if (!(r14 == r2)) { block = 344; continue; }
            if (r13 == r2) { block = 487; continue; }
          case 344:
            if (!(r18 == r2)) { block = 365; continue; }
            r1 = r15 == r2;
            r4 = void 0;
            if (r1) { block = 362; continue; }
            r4 = r15.busy;
          case 362:
            r18 = r4;
          case 365:
            r4 = {busy: null, checked: null, disabled: null, expanded: null, selected: null};
            r4.busy = r18;
            if (!(r17 == r2)) { block = 401; continue; }
            r1 = r15 == r2;
            r18 = void 0;
            if (r1) { block = 398; continue; }
            r18 = r15.checked;
          case 398:
            r17 = r18;
          case 401:
            r4.checked = r17;
            if (!(r16 == r2)) { block = 426; continue; }
            r1 = r15 == r2;
            r17 = void 0;
            if (r1) { block = 423; continue; }
            r17 = r15.disabled;
          case 423:
            r16 = r17;
          case 426:
            r4.disabled = r16;
            if (!(r14 == r2)) { block = 452; continue; }
            r1 = r15 == r2;
            r16 = void 0;
            if (r1) { block = 449; continue; }
            r16 = r15.expanded;
          case 449:
            r14 = r16;
          case 452:
            r4.expanded = r14;
            if (!(r13 == r2)) { block = 477; continue; }
            r1 = r15 == r2;
            r14 = void 0;
            if (r1) { block = 474; continue; }
            r14 = r15.selected;
          case 474:
            r13 = r14;
          case 477:
            r4.selected = r13;
            r11.accessibilityState = r4;
          case 487:
            if (!(r9 == r2)) { block = 507; continue; }
            if (!(r12 == r2)) { block = 507; continue; }
            if (!(r10 == r2)) { block = 507; continue; }
            if (!(r8 == r2)) { block = 507; continue; }
            if (r6 == r2) { block = 623; continue; }
          case 507:
            if (!(r12 == r2)) { block = 528; continue; }
            r1 = r9 == r2;
            r4 = void 0;
            if (r1) { block = 525; continue; }
            r4 = r9.max;
          case 525:
            r12 = r4;
          case 528:
            r4 = {max: null, min: null, now: null, text: null};
            r4.max = r12;
            if (!(r10 == r2)) { block = 563; continue; }
            r1 = r9 == r2;
            r12 = void 0;
            if (r1) { block = 560; continue; }
            r12 = r9.min;
          case 560:
            r10 = r12;
          case 563:
            r4.min = r10;
            if (!(r8 == r2)) { block = 588; continue; }
            r1 = r9 == r2;
            r10 = void 0;
            if (r1) { block = 585; continue; }
            r10 = r9.now;
          case 585:
            r8 = r10;
          case 588:
            r4.now = r8;
            if (!(r6 == r2)) { block = 613; continue; }
            r1 = r9 == r2;
            r8 = void 0;
            if (r1) { block = 610; continue; }
            r8 = r9.text;
          case 610:
            r6 = r8;
          case 613:
            r4.text = r6;
            r11.accessibilityValue = r4;
          case 623:
            r10 = arg2;
            if (r10 == r2) { block = 674; continue; }
            r4 = r7[3];
            r9 = r4.jsx;
            r6 = r7[1];
            r8 = r6.default;
            r6 = {};
            r30 = r6;
            r29 = r11;
            r12 = H.spread(r30, r29);
            H.own(r6, "ref", r10);
            r6 = Reflect.apply(r9, r0, [r8, r6]);
            block = 713; continue;
          case 674:
            r8 = r7[3];
            r10 = r8.jsx;
            r7 = r7[1];
            r9 = r7.default;
            r7 = {};
            r30 = r7;
            r29 = r11;
            r11 = H.spread(r30, r29);
            r6 = Reflect.apply(r10, r0, [r9, r7]);
            r4 = r8;
          case 713:
            if (r5) { block = 718; continue; }
            return r6;
          case 718:
            r5 = r4.jsx;
            r4 = r3.default;
            r3 = {value: false, children: null};
            r3.children = r6;
            r3 = Reflect.apply(r5, r0, [r4, r3]);
            return r3;
          case 750:
            r30 = "Cannot destructure 'undefined' or 'null'.";
            r3 = H.invalid(r30);
        }
      }
    }, env);
  }

  return make51(void 0);
};
