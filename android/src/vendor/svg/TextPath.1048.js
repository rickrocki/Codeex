// Metro 1048 · TextPath
module.exports = function(H) {
  // F1049
  function make1049(env) {
    return H.capture(function module1048(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r3[0] = r5;
      r2 = exports;
      r4 = dependencies;
      r3[1] = r4;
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
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[2] = r1;
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[3] = r1;
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[5];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r4[2];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[6];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[4] = r6;
      r6 = r4[2];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[7];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[5] = r6;
      r4 = r4[8];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[6] = r4;
      r1 = r1.default;
      r1 = H.derived(make7960(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7961(r3);
      H.own(r6, r5, r4, false);
      r3[7] = r1;
      r3 = "TextPath";
      H.own(r1, "displayName", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7960 · TextPath
  function make7960(env) {
    return H.capture(function TextPath() {
      "use strict";
      const value = env[7];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn_setNativeProps = make21159(scope);
      H.own(value3, "setNativeProps", fn_setNativeProps);
      return value3;
    }, env);
  }

  // F7961 · render
  function make7961(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r4 = this;
      r7 = r4.props;
      r17 = r7.children;
      r3 = r7.xlinkHref;
      r9 = r7.href;
      r1 = void 0;
      if (!(!(r9 === r1))) {
        r9 = r3;
      }
      r15 = r7.startOffset;
      if (!(!(r15 === r1))) {
        r15 = 0;
      }
      r3 = env;
      r14 = r7.method;
      r13 = r7.spacing;
      r12 = r7.side;
      r11 = r7.alignmentBaseline;
      r10 = r7.midLine;
      r20 = {};
      r2 = null;
      r18 = Object.setPrototypeOf({children: 0, xlinkHref: 0, href: 0, startOffset: 0, method: 0, spacing: 0, side: 0, alignmentBaseline: 0, midLine: 0}, r2);
      r19 = r7;
      r6 = H.spread(r20, r19, r18);
      r5 = r9;
      if (r5) {
        r8 = r9.match;
        r16 = r3[0];
        r7 = r3[1];
        r7 = r7[9];
        r7 = Reflect.apply(r16, r1, [r7]);
        r7 = r7.idPattern;
        r5 = Reflect.apply(r8, r9, [r7]);
      }
      r16 = r5;
      if (r16) {
        r16 = r5[1];
      }
      if (!(r16)) {
        r5 = r3[6];
        r8 = r5.jsx;
        r5 = r3[4];
        r7 = r5.default;
        r5 = {ref: null, children: null};
        r9 = r4.refMethod;
        r5.ref = r9;
        r5.children = r17;
        r5 = Reflect.apply(r8, r1, [r7, r5]);
        return r5;
      }
      r7 = r3[0];
      r5 = r3[1];
      r5 = r5[10];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = r5.withoutXY;
      r6 = Reflect.apply(r5, r1, [r4, r6]);
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.assign;
      r5 = r3[3];
      r7 = r5.default;
      r5 = {children: null};
      r5.children = r17;
      r2 = true;
      r7 = Reflect.apply(r7, r1, [r5, r2]);
      r5 = {href: null, startOffset: null, method: null, spacing: null, side: null, alignmentBaseline: null, midLine: null};
      r5.href = r16;
      r5.startOffset = r15;
      r5.method = r14;
      r5.spacing = r13;
      r5.side = r12;
      r5.alignmentBaseline = r11;
      r5.midLine = r10;
      r5 = Reflect.apply(r8, r9, [r6, r7, r5]);
      r4 = r4.refMethod;
      r6.ref = r4;
      r4 = r3[6];
      r5 = r4.jsx;
      r3 = r3[5];
      r4 = r3.default;
      r3 = {};
      r20 = r3;
      r19 = r6;
      r6 = H.spread(r20, r19);
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F21159 · setNativeProps
  function make21159(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r3 = r4.matrix;
      r2 = !r3;
      if (!(r3)) {
        r3 = env.p;
        r3 = r3[2];
        r3 = r3.default;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r4]);
      }
      if (r2) {
        r4.matrix = r2;
      }
      r2 = env;
      r3 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.assign;
      r3 = env.p;
      r8 = r3[0];
      r7 = r3[1];
      r7 = r7[9];
      r0 = void 0;
      r7 = Reflect.apply(r8, r0, [r7]);
      r7 = r7.pickNotNil;
      r3 = r3[3];
      r3 = r3.default;
      r1 = true;
      r3 = Reflect.apply(r3, r0, [r4, r1]);
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = Reflect.apply(r5, r6, [r4, r3]);
      r2 = r2[0];
      r3 = r2.root;
      if (r3) {
        r3 = r2.root;
        r2 = r3.setNativeProps;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r0;
    }, env);
  }

  return make1049(void 0);
};
