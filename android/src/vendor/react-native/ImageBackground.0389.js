// Metro 389 · ImageBackground
module.exports = function(H) {
  // F390
  function make390(env) {
    return H.capture(function module389(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r2 = exports;
      r4 = dependencies;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[1];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[0] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[2];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[1] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[2] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[3] = r1;
      r1 = r4[5];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[6];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r4 = r4[7];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[4] = r4;
      r1 = r1.Component;
      r1 = H.derived(make5356(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "setNativeProps";
      r4 = make5357(r0);
      H.own(r6, r5, r4, false);
      r5 = "render";
      r4 = make5358(r3);
      H.own(r6, r5, r4, false);
      r3[5] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5356 · ImageBackground
  function make5356(env) {
    return H.capture(function ImageBackground() {
      "use strict";
      const value = env[5];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(null);
      scope[0] = value3;
      H.own(value3, "_viewRef", null);
      const fn__captureRef = make19847(scope);
      H.own(value3, "_captureRef", fn__captureRef);
      return value3;
    }, env);
  }

  // F5357 · setNativeProps
  function make5357(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r3 = r1._viewRef;
      if (r3) {
        r2 = arg1;
        r1 = r3.setNativeProps;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5358 · render
  function make5358(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r8 = this;
      r11 = env;
      r5 = r8.props;
      r7 = r5.children;
      r9 = r5.style;
      r12 = r5.imageStyle;
      r10 = r5.imageRef;
      r13 = r5.importantForAccessibility;
      r18 = {};
      r1 = null;
      r16 = Object.setPrototypeOf({children: 0, style: 0, imageStyle: 0, imageRef: 0, importantForAccessibility: 0}, r1);
      r17 = r5;
      r17 = H.spread(r18, r17, r16);
      r3 = r11[1];
      r3 = r3.default;
      r0 = void 0;
      r15 = Reflect.apply(r3, r0, [r9]);
      r6 = r11[4];
      r5 = r6.jsxs;
      r3 = r11[0];
      r4 = r3.default;
      r3 = {accessibilityIgnoresInvertColors: true, importantForAccessibility: null, style: null, ref: null, children: null};
      r3.importantForAccessibility = r13;
      r3.style = r9;
      r8 = r8._captureRef;
      r3.ref = r8;
      r9 = r6.jsx;
      r6 = r11[3];
      r8 = r6.default;
      r6 = {};
      r18 = r6;
      r14 = H.spread(r18, r17);
      H.own(r6, "importantForAccessibility", r13);
      r11 = r11[2];
      r11 = r11.default;
      r13 = r11.absoluteFill;
      r11 = [];
      r11[0] = r13;
      r2 = r15 == r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r15.width;
      }
      r13 = {width: null, height: null};
      r13.width = r14;
      r1 = r15 == r1;
      r14 = void 0;
      if (!(r1)) {
        r14 = r15.height;
      }
      r13.height = r14;
      r11[1] = r13;
      r11[2] = r12;
      H.own(r6, "style", r11);
      H.own(r6, "ref", r10);
      r8 = Reflect.apply(r9, r0, [r8, r6]);
      r6 = [];
      r6[0] = r8;
      r6[1] = r7;
      r3.children = r6;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F19847 · _captureRef
  function make19847(env) {
    return H.capture(function _captureRef(arg1) {
      "use strict";
      const value = env[0];
      value._viewRef = arg1;
      return void 0;
    }, env);
  }

  return make390(void 0);
};
