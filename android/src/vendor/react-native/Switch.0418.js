// Metro 418 · Switch
module.exports = function(H) {
  // F419
  function make419(env) {
    return H.capture(function module418(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value6 = dependencies[0];
      const imported5 = metroRequire(value6);
      const get_default3 = imported5.default;
      const value7 = dependencies[3];
      const imported6 = metroRequire(value7);
      const value8 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[0] = value8;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const get_default4 = imported7.default;
      const value10 = dependencies[5];
      const imported8 = metroRequire(value10);
      const value11 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[1] = value11;
      const value12 = dependencies[4];
      const imported9 = metroRequire(value12);
      const get_default5 = imported9.default;
      const value13 = dependencies[6];
      const imported10 = metroRequire(value13);
      Reflect.apply(get_default5, imported9, [imported10]);
      const value14 = dependencies[4];
      const imported11 = metroRequire(value14);
      const get_default6 = imported11.default;
      const value15 = dependencies[7];
      const imported12 = metroRequire(value15);
      const value16 = Reflect.apply(get_default6, imported11, [imported12]);
      scope[2] = value16;
      const value17 = dependencies[8];
      const imported13 = metroRequire(value17);
      scope[3] = imported13;
      scope[4] = make5422(void 0);
      scope[5] = make5423(void 0);
      exports.default = make5424(scope);
      return void 0;
    }, env);
  }

  // F5422 · returnsFalse
  function make5422(env) {
    return H.capture(function returnsFalse() {
      return false;
    }, env);
  }

  // F5423 · returnsTrue
  function make5423(env) {
    return H.capture(function returnsTrue() {
      return true;
    }, env);
  }

  // F5424 · Switch
  function make5424(env) {
    return H.capture(function Switch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      r9 = H.scope(env);
      r6 = arg1;
      r18 = r6.ref;
      r24 = {};
      r2 = null;
      r22 = Object.setPrototypeOf({ref: 0}, r2);
      r23 = r6;
      r10 = H.spread(r24, r23, r22);
      r1 = void 0;
      r9[0] = r1;
      r9[1] = r1;
      r9[2] = r1;
      r9[3] = r1;
      r9[4] = r1;
      r9[5] = r1;
      r12 = r10.accessibilityState;
      r15 = r10.disabled;
      r4 = r10.ios_backgroundColor;
      r4 = r10.onChange;
      r9[0] = r4;
      r4 = r10.onValueChange;
      r9[1] = r4;
      r13 = r10.style;
      r6 = r10.thumbColor;
      r7 = r10.trackColor;
      r14 = r10.value;
      r9[2] = r14;
      r24 = {};
      r22 = Object.setPrototypeOf({accessibilityState: 0, disabled: 0, ios_backgroundColor: 0, onChange: 0, onValueChange: 0, style: 0, thumbColor: 0, trackColor: 0, value: 0}, r2);
      r23 = r10;
      r17 = H.spread(r24, r23, r22);
      r0 = r7 == r2;
      r4 = void 0;
      if (!(r0)) {
        r4 = r7.false;
      }
      r0 = r7 == r2;
      r5 = void 0;
      if (!(r0)) {
        r5 = r7.true;
      }
      r8 = env;
      r16 = r8[2];
      r7 = r16.useRef;
      r11 = Reflect.apply(r7, r1, [r2]);
      r9[3] = r11;
      r7 = r8[0];
      r7 = r7.default;
      r7 = Reflect.apply(r7, r1, [r11, r18]);
      r18 = r16.useState;
      r11 = {value: null};
      r11 = Reflect.apply(r18, r1, [r11]);
      r20 = r11;
      r18 = H.begin(r20);
      r11 = r20;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r11 = r18;
      r0 = r11 === r1;
      r11 = void 0;
      if (!(r0)) {
        r11 = r19;
      }
      r9[4] = r11;
      r19 = void 0;
      if (!(r0)) {
        step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
        r21 = r18;
        r3 = r21 === r1;
        r19 = void 0;
        r0 = r3;
        if (!(r3)) {
          r19 = r20;
          r0 = r3;
        }
      }
      r9[5] = r19;
      if (!(r0)) {
        H.close(r18, false);
      }
      r18 = r16.useLayoutEffect;
      r16 = [];
      r16[0] = r14;
      r16[1] = r11;
      r11 = make19878(r9);
      r11 = Reflect.apply(r18, r1, [r11, r16]);
      if (!(!(r15 == r2))) {
        r0 = r12 == r2;
        r11 = void 0;
        if (!(r0)) {
          r11 = r12.disabled;
        }
        r15 = r11;
      }
      r0 = r12 == r2;
      r11 = void 0;
      if (!(r0)) {
        r11 = r12.disabled;
      }
      r16 = r12;
      if (!(r15 === r11)) {
        r11 = {};
        r24 = r11;
        r23 = r12;
        r12 = H.spread(r24, r23);
        H.own(r11, "disabled", r15);
        r16 = r11;
      }
      r11 = r17.onTintColor;
      r11 = r17.tintColor;
      r24 = {};
      r22 = Object.setPrototypeOf({onTintColor: 0, tintColor: 0}, r2);
      r23 = r17;
      r12 = H.spread(r24, r23, r22);
      r11 = {accessibilityState: null, enabled: null, on: null, style: null, thumbTintColor: null, trackColorForFalse: null, trackColorForTrue: null, trackTintColor: null};
      r11.accessibilityState = r16;
      r0 = true;
      r3 = r15 !== r0;
      r11.enabled = r3;
      r0 = r14 === r0;
      r11.on = r0;
      r11.style = r13;
      r11.thumbTintColor = r6;
      r11.trackColorForFalse = r4;
      r11.trackColorForTrue = r5;
      if (r0) {
        r4 = r5;
      }
      r11.trackTintColor = r4;
      r4 = r8[3];
      r6 = r4.jsx;
      r4 = r8[1];
      r5 = r4.default;
      r4 = {};
      r24 = r4;
      r23 = r12;
      r12 = H.spread(r24, r23);
      r24 = r4;
      r23 = r11;
      r11 = H.spread(r24, r23);
      r10 = r10.accessibilityRole;
      if (!(!(r10 == r2))) {
        r10 = "switch";
      }
      r9 = make19877(r9);
      H.own(r4, "accessibilityRole", r10);
      H.own(r4, "onChange", r9);
      r9 = r8[4];
      H.own(r4, "onResponderTerminationRequest", r9);
      r8 = r8[5];
      H.own(r4, "onStartShouldSetResponder", r8);
      H.own(r4, "ref", r7);
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F19877 · handleChange
  function make19877(env) {
    return H.capture(function handleChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = arg1;
      r3 = r2[0];
      r0 = null;
      if (!(r3 == r0)) {
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r4]);
      }
      r5 = r2[1];
      if (!(r5 == r0)) {
        r3 = r4.nativeEvent;
        r3 = r3.value;
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
      }
      r3 = r2[5];
      r2 = {value: null};
      r4 = r4.nativeEvent;
      r4 = r4.value;
      r2.value = r4;
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F19878
  function make19878(env) {
    return H.capture(function fn19878() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = r4[2];
      r1 = true;
      r1 = r5 === r1;
      r5 = r4[4];
      r6 = r5.value;
      r2 = null;
      r0 = r6 != r2;
      if (r0) {
        r5 = r5.value;
        r0 = r5 !== r1;
      }
      if (r0) {
        r4 = r4[3];
        r6 = r4.current;
        r0 = r6 == r2;
        r5 = void 0;
        if (!(r0)) {
          r5 = r6.setNativeProps;
        }
        if (!(r5 == r2)) {
          r5 = env.p;
          r5 = r5[1];
          r6 = r5.Commands;
          r5 = r6.setNativeValue;
          r4 = r4.current;
          r4 = Reflect.apply(r5, r6, [r4, r1]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make419(void 0);
};
