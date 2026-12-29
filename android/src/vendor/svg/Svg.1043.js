// Metro 1043 · Svg
module.exports = function(H) {
  // F1044
  function make1044(env) {
    return H.capture(function module1043(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r2 = exports;
      r5 = dependencies;
      r3[1] = r5;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r4, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r5[0];
      r7 = Reflect.apply(r6, r0, [r1]);
      r4 = r7.default;
      r1 = r5[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r7, [r1]);
      r1 = r5[2];
      r4 = Reflect.apply(r6, r0, [r1]);
      r3[2] = r4;
      r1 = r5[3];
      r8 = Reflect.apply(r6, r0, [r1]);
      r7 = r8.default;
      r1 = r5[4];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r8, [r1]);
      r3[3] = r1;
      r1 = r5[3];
      r8 = Reflect.apply(r6, r0, [r1]);
      r7 = r8.default;
      r1 = r5[5];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r8, [r1]);
      r3[4] = r1;
      r1 = r5[3];
      r8 = Reflect.apply(r6, r0, [r1]);
      r7 = r8.default;
      r1 = r5[6];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r8, [r1]);
      r7 = r5[3];
      r9 = Reflect.apply(r6, r0, [r7]);
      r8 = r9.default;
      r7 = r5[7];
      r7 = Reflect.apply(r6, r0, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r3[5] = r7;
      r7 = r5[3];
      r9 = Reflect.apply(r6, r0, [r7]);
      r8 = r9.default;
      r7 = r5[8];
      r7 = Reflect.apply(r6, r0, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r3[6] = r7;
      r7 = r5[3];
      r9 = Reflect.apply(r6, r0, [r7]);
      r8 = r9.default;
      r7 = r5[9];
      r7 = Reflect.apply(r6, r0, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r7 = r5[3];
      r9 = Reflect.apply(r6, r0, [r7]);
      r8 = r9.default;
      r7 = r5[10];
      r7 = Reflect.apply(r6, r0, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r3[7] = r7;
      r5 = r5[11];
      r5 = Reflect.apply(r6, r0, [r5]);
      r3[8] = r5;
      r6 = r4.StyleSheet;
      r5 = r6.create;
      r4 = {svg: null};
      r7 = {backgroundColor: "transparent", borderWidth: 0};
      r4.svg = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      r4 = r4.svg;
      r3[9] = r4;
      r1 = r1.default;
      r1 = H.derived(make7952(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7953(r3);
      H.own(r6, r5, r4, false);
      r3[10] = r1;
      r3 = "Svg";
      H.own(r1, "displayName", r3);
      r3 = {preserveAspectRatio: "xMidYMid meet"};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7952 · Svg
  function make7952(env) {
    return H.capture(function Svg() {
      "use strict";
      const value = env[10];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_measureInWindow = make21150(scope);
      H.own(value3, "measureInWindow", fn_measureInWindow);
      const fn_measure = make21151(scope);
      H.own(value3, "measure", fn_measure);
      const fn_measureLayout = make21152(scope);
      H.own(value3, "measureLayout", fn_measureLayout);
      const fn_setNativeProps = make21153(scope);
      H.own(value3, "setNativeProps", fn_setNativeProps);
      const fn_toDataURL = make21154(scope);
      H.own(value3, "toDataURL", fn_toDataURL);
      return value3;
    }, env);
  }

  // F7953 · render
  function make7953(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49;
      r9 = this;
      r10 = H.scope(null);
      r10[0] = r9;
      r7 = r9.props;
      r29 = r7.style;
      r34 = r7.opacity;
      r28 = r7.viewBox;
      r25 = r7.children;
      r11 = r7.onLayout;
      r27 = r7.preserveAspectRatio;
      r41 = {};
      r4 = null;
      r39 = Object.setPrototypeOf({style: 0, opacity: 0, viewBox: 0, children: 0, onLayout: 0, preserveAspectRatio: 0}, r4);
      r40 = r7;
      r26 = H.spread(r41, r40, r39);
      r6 = globalThis;
      r7 = H.globalValue("Array");
      r5 = r7.isArray;
      r7 = Reflect.apply(r5, r7, [r29]);
      r5 = r29;
      if (r7) {
        r12 = H.globalValue("Object");
        r8 = r12.assign;
        r7 = [];
        r13 = {};
        r7[0] = r13;
        r39 = 1;
        r41 = r7;
        r40 = r29;
        r0 = H.append(r41, r40, r39);
        r41 = r8;
        r40 = r7;
        r39 = r12;
        r5 = Reflect.apply(r41, r39, r40);
      }
      r7 = {};
      r41 = r7;
      r40 = r5;
      r5 = H.spread(r41, r40);
      r41 = r7;
      r40 = r26;
      r5 = H.spread(r41, r40);
      r32 = r7.width;
      r33 = r7.height;
      r31 = r7.focusable;
      r5 = r7.transform;
      r23 = r7.font;
      r22 = r7.fill;
      r21 = r7.fillOpacity;
      r20 = r7.fillRule;
      r19 = r7.stroke;
      r18 = r7.strokeWidth;
      r17 = r7.strokeOpacity;
      r16 = r7.strokeDasharray;
      r15 = r7.strokeDashoffset;
      r14 = r7.strokeLinecap;
      r13 = r7.strokeLinejoin;
      r12 = r7.strokeMiterlimit;
      r30 = r7.position;
      r1 = void 0;
      r7 = r33;
      r24 = r32;
      if (!(!(r32 === r1))) {
        r24 = r32;
        r7 = r33;
        if (!(!(r7 === r1))) {
          r8 = "absolute";
          r7 = r33;
          r24 = r32;
          if (!(r30 === r8)) {
            r7 = "100%";
            r24 = r7;
          }
        }
      }
      r8 = H.globalValue("Boolean");
      r30 = Reflect.apply(r8, r1, [r31]);
      if (r30) {
        r8 = "false";
        r30 = r31 !== r8;
      }
      r8 = env;
      r26.focusable = r30;
      r30 = r8[9];
      r31 = [];
      r31[0] = r30;
      if (r29) {
        r32 = r31.push;
        r32 = Reflect.apply(r32, r31, [r29]);
      }
      r3 = r34 != r4;
      r32 = NaN;
      if (r3) {
        r33 = r8[7];
        r33 = r33.default;
        r32 = Reflect.apply(r33, r1, [r34]);
      }
      r33 = {};
      r34 = H.globalValue("isNaN");
      r34 = Reflect.apply(r34, r1, [r32]);
      r2 = false;
      if (!(r34)) {
        r33.opacity = r32;
        r2 = true;
      }
      r3 = r2;
      if (r24) {
        r3 = r2;
        if (r7) {
          r32 = H.globalValue("parseInt");
          r0 = 10;
          r35 = Reflect.apply(r32, r1, [r24, r0]);
          r32 = H.globalValue("parseInt");
          r32 = Reflect.apply(r32, r1, [r7, r0]);
          r34 = H.globalValue("isNaN");
          r36 = Reflect.apply(r34, r1, [r35]);
          if (!(r36)) {
            r34 = r24.length;
            r0 = 1;
            r0 = r34 - r0;
            r37 = r24[r0];
            r34 = "%";
            r36 = r37 === r34;
          }
          r34 = H.globalValue("isNaN");
          r34 = Reflect.apply(r34, r1, [r32]);
          if (!(r34)) {
            r37 = r7.length;
            r0 = 1;
            r0 = r37 - r0;
            r38 = r7[r0];
            r37 = "%";
            r34 = r38 === r37;
          }
          if (r36) {
            r35 = r24;
          }
          r33.width = r35;
          if (r34) {
            r32 = r7;
          }
          r33.height = r32;
          r0 = 0;
          r33.flex = r0;
          r3 = true;
        }
      }
      if (r3) {
        r32 = r31.push;
        r32 = Reflect.apply(r32, r31, [r33]);
      }
      r32 = r31.length;
      r0 = 1;
      if (!(!(r32 > r0))) {
        r30 = r31;
      }
      r26.style = r30;
      if (!(r24 == r4)) {
        r26.bbWidth = r24;
      }
      if (!(r7 == r4)) {
        r26.bbHeight = r7;
      }
      r7 = r8[3];
      r7 = r7.default;
      r7 = Reflect.apply(r7, r1, [r26, r26, r9]);
      r24 = H.globalValue("Object");
      r9 = r24.assign;
      r6 = r8[2];
      r7 = r6.StyleSheet;
      r6 = r7.flatten;
      r7 = Reflect.apply(r6, r7, [r29]);
      r6 = {};
      r24 = Reflect.apply(r9, r24, [r6, r7]);
      if (r5) {
        r5 = r24.transform;
        if (r5) {
          r5 = r24.transform;
          r26.transform = r5;
          r24.transform = r1;
        }
        r6 = r8[0];
        r5 = r8[1];
        r5 = r5[13];
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.extractTransformSvgView;
        r5 = Reflect.apply(r5, r1, [r26]);
        r26.transform = r5;
      }
      r5 = r8[6];
      r7 = r5.default;
      r9 = r8[8];
      r6 = r9.jsx;
      r5 = {};
      r41 = r5;
      r40 = r26;
      r26 = H.spread(r41, r40);
      r10 = make21155(r10);
      H.own(r5, "ref", r10);
      r10 = r8[4];
      r26 = r10.default;
      r10 = {viewBox: null, preserveAspectRatio: null};
      r10.viewBox = r28;
      r10.preserveAspectRatio = r27;
      r40 = Reflect.apply(r26, r1, [r10]);
      r41 = r5;
      r10 = H.spread(r41, r40);
      r10 = r9.jsx;
      r8 = r8[5];
      r9 = r8.default;
      r8 = {children: null, style: null, font: null, fill: null, fillOpacity: null, fillRule: null, stroke: null, strokeWidth: null, strokeOpacity: null, strokeDasharray: null, strokeDashoffset: null, strokeLinecap: null, strokeLinejoin: null, strokeMiterlimit: null, onLayout: null};
      r8.children = r25;
      r8.style = r24;
      r8.font = r23;
      r8.fill = r22;
      r8.fillOpacity = r21;
      r8.fillRule = r20;
      r8.stroke = r19;
      r8.strokeWidth = r18;
      r8.strokeOpacity = r17;
      r8.strokeDasharray = r16;
      r8.strokeDashoffset = r15;
      r8.strokeLinecap = r14;
      r8.strokeLinejoin = r13;
      r8.strokeMiterlimit = r12;
      r8.onLayout = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      H.own(r5, "children", r8);
      r5 = Reflect.apply(r6, r1, [r7, r5]);
      return r5;
    }, env);
  }

  // F21150 · measureInWindow
  function make21150(env) {
    return H.capture(function measureInWindow(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1.root;
      if (r3) {
        r2 = arg1;
        r1 = r3.measureInWindow;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21151 · measure
  function make21151(env) {
    return H.capture(function measure(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1.root;
      if (r3) {
        r2 = arg1;
        r1 = r3.measure;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21152 · measureLayout
  function make21152(env) {
    return H.capture(function measureLayout(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r1 = r1[0];
      r5 = r1.root;
      if (r5) {
        r4 = arg1;
        r3 = arg2;
        r2 = arg3;
        r1 = r5.measureLayout;
        r1 = Reflect.apply(r1, r5, [r4, r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21153 · setNativeProps
  function make21153(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1.root;
      if (r3) {
        r2 = arg1;
        r1 = r3.setNativeProps;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21154 · toDataURL
  function make21154(env) {
    return H.capture(function toDataURL(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      if (!(r6)) {
        r0 = void 0;
        return r0;
      }
      r3 = env;
      r2 = env.p;
      r4 = r2[2];
      r4 = r4.findNodeHandle;
      r3 = r3[0];
      r3 = r3.root;
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = null;
      }
      r4 = arg2;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[12];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.default;
      r2 = r3.toDataURL;
      r2 = Reflect.apply(r2, r3, [r5, r4, r6]);
      return r0;
    }, env);
  }

  // F21155 · ref
  function make21155(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1044(void 0);
};
