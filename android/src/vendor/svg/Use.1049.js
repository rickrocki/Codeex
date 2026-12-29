// Metro 1049 · Use
module.exports = function(H) {
  // F1050
  function make1050(env) {
    return H.capture(function module1049(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r6 = r4[2];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[4];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[2] = r6;
      r4 = r4[5];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[3] = r4;
      r1 = r1.default;
      r1 = H.derived(make7962(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7963(r3);
      H.own(r6, r5, r4, false);
      r3[4] = r1;
      r3 = "Use";
      H.own(r1, "displayName", r3);
      r3 = {x: 0, y: 0, width: 0, height: 0};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7962 · Use
  function make7962(env) {
    return H.capture(function Use() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7963 · render
  function make7963(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r9 = this;
      r10 = H.scope(null);
      r10[0] = r9;
      r8 = r9.props;
      r5 = r8.children;
      r11 = r8.x;
      r4 = r8.y;
      r3 = r8.width;
      r2 = r8.height;
      r6 = r8.xlinkHref;
      r14 = r8.href;
      r0 = void 0;
      if (!(!(r14 === r0))) {
        r14 = r6;
      }
      r7 = env;
      r6 = r14;
      if (r6) {
        r13 = r14.match;
        r15 = r7[0];
        r12 = r7[1];
        r12 = r12[6];
        r12 = Reflect.apply(r15, r0, [r12]);
        r12 = r12.idPattern;
        r6 = Reflect.apply(r13, r14, [r12]);
      }
      r12 = r6;
      if (r12) {
        r12 = r6[1];
      }
      r1 = null;
      if (!(!(r12 == r1))) {
        r12 = void 0;
      }
      r6 = {href: null, x: null, y: null, width: null, height: null};
      r6.href = r12;
      r6.x = r11;
      r6.y = r4;
      r6.width = r3;
      r6.height = r2;
      r2 = r7[3];
      r4 = r2.jsx;
      r2 = r7[2];
      r3 = r2.default;
      r2 = {ref: null};
      r10 = make21160(r10);
      r2.ref = r10;
      r10 = r7[0];
      r7 = r7[1];
      r7 = r7[7];
      r7 = Reflect.apply(r10, r0, [r7]);
      r7 = r7.withoutXY;
      r16 = Reflect.apply(r7, r0, [r9, r8]);
      r17 = r2;
      r7 = H.spread(r17, r16);
      r17 = r2;
      r16 = r6;
      r6 = H.spread(r17, r16);
      H.own(r2, "children", r5);
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F21160 · ref
  function make21160(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1050(void 0);
};
