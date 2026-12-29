// Metro 1026 · SvgImage
module.exports = function(H) {
  // F1027
  function make1027(env) {
    return H.capture(function module1026(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r1 = Reflect.apply(r5, r0, [r1]);
      r3[2] = r1;
      r1 = r4[3];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r4[3];
      r8 = Reflect.apply(r5, r0, [r6]);
      r7 = r8.default;
      r6 = r4[5];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[3] = r6;
      r4 = r4[6];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[4] = r4;
      r4 = new RegExp("\\s+", "");
      r3[5] = r4;
      r1 = r1.default;
      r1 = H.derived(make7923(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "render";
      r4 = make7924(r3);
      H.own(r6, r5, r4, false);
      r3[6] = r1;
      r3 = "Image";
      H.own(r1, "displayName", r3);
      r3 = {x: 0, y: 0, width: 0, height: 0, preserveAspectRatio: "xMidYMid meet"};
      H.own(r1, "defaultProps", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7923 · SvgImage
  function make7923(env) {
    return H.capture(function SvgImage() {
      "use strict";
      const value = env[6];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F7924 · render
  function make7924(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r8 = this;
      r10 = H.scope(null);
      r10[0] = r8;
      r7 = r8.props;
      r11 = r7.preserveAspectRatio;
      r13 = r7.x;
      r12 = r7.y;
      r9 = r7.width;
      r6 = r7.height;
      r2 = r7.xlinkHref;
      r14 = r7.href;
      r1 = void 0;
      if (!(!(r14 === r1))) {
        r14 = r2;
      }
      r2 = env;
      r3 = r7.onLoad;
      if (!(r11)) {
        r5 = [];
      } else {
        r4 = r11.trim;
        r15 = Reflect.apply(r4, r11, []);
        r11 = r15.split;
        r4 = r2[5];
        r5 = Reflect.apply(r11, r15, [r4]);
      }
      r4 = r5[0];
      r11 = r5[1];
      r5 = {x: null, y: null, width: null, height: null, onLoad: null, meetOrSlice: null, align: null, src: null};
      r5.x = r13;
      r5.y = r12;
      r5.width = r9;
      r5.height = r6;
      r5.onLoad = r3;
      r9 = r2[0];
      r6 = r2[1];
      r3 = r6[7];
      r3 = Reflect.apply(r9, r1, [r3]);
      r3 = r3.meetOrSliceTypes;
      r3 = r3[r11];
      if (!(r3)) {
        r3 = 0;
      }
      r5.meetOrSlice = r3;
      r3 = r6[7];
      r3 = Reflect.apply(r9, r1, [r3]);
      r3 = r3.alignEnum;
      r3 = r3[r4];
      if (!(r3)) {
        r3 = "xMidYMid";
      }
      r5.align = r3;
      r3 = null;
      if (r14) {
        r4 = r2[2];
        r12 = r4.Image;
        r11 = r12.resolveAssetSource;
        r4 = r14;
        if (!(!(typeof r4 === "string"))) {
          r13 = {uri: null};
          r13.uri = r14;
          r4 = r13;
        }
        r3 = Reflect.apply(r11, r12, [r4]);
      }
      r5.src = r3;
      r3 = r2[4];
      r4 = r3.jsx;
      r2 = r2[3];
      r3 = r2.default;
      r2 = {ref: null};
      r10 = make21137(r10);
      r2.ref = r10;
      r6 = r6[8];
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = r6.withoutXY;
      r16 = Reflect.apply(r6, r1, [r8, r7]);
      r17 = r2;
      r6 = H.spread(r17, r16);
      r17 = r2;
      r16 = r5;
      r5 = H.spread(r17, r16);
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  // F21137 · ref
  function make21137(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const value = env[0];
      const get_refMethod = value.refMethod;
      return Reflect.apply(get_refMethod, value, [arg1]);
    }, env);
  }

  return make1027(void 0);
};
