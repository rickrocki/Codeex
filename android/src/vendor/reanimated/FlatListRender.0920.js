// Metro 920 · FlatListRender
module.exports = function(H) {
  // F921
  function make921(env) {
    return H.capture(function module920(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ReanimatedFlatList = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[3] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const get_createAnimatedComponent = imported4.createAnimatedComponent;
      const get_FlatList = imported2.FlatList;
      const value6 = get_createAnimatedComponent(get_FlatList);
      scope[4] = value6;
      scope[5] = make7436(scope);
      exports.ReanimatedFlatList = make7437(scope);
      return void 0;
    }, env);
  }

  // F7436 · createCellRendererComponent
  function make7436(env) {
    return H.capture(function createCellRendererComponent(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F7437 · FlatListRender
  function make7437(env) {
    return H.capture(function FlatListRender(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arg1;
      r8 = r4.itemLayoutAnimation;
      r5 = r4.skipEnteringExitingAnimations;
      r7 = r4.CellRendererComponentStyle;
      r10 = r4.ref;
      r13 = {};
      r1 = null;
      r11 = Object.setPrototypeOf({itemLayoutAnimation: 0, skipEnteringExitingAnimations: 0, CellRendererComponentStyle: 0, ref: 0}, r1);
      r12 = r4;
      r9 = H.spread(r13, r12, r11);
      r2 = "scrollEventThrottle";
      r1 = r2 in r9;
      if (!(r1)) {
        r0 = 1;
        r9.scrollEventThrottle = r0;
      }
      r3 = env;
      r2 = H.scope(env);
      r4 = r3[2];
      r6 = r4.useRef;
      r1 = void 0;
      r6 = Reflect.apply(r6, r1, [r8]);
      r2[0] = r6;
      r6.current = r8;
      r6 = r4.useRef;
      r6 = Reflect.apply(r6, r1, [r7]);
      r2[1] = r6;
      r6.current = r7;
      r6 = r4.useMemo;
      r4 = [];
      r2 = make21008(r2);
      r8 = Reflect.apply(r6, r1, [r2, r4]);
      r4 = r3[3];
      r7 = r4.jsx;
      r6 = r3[4];
      r2 = {ref: null};
      r2.ref = r10;
      r13 = r2;
      r12 = r9;
      r9 = H.spread(r13, r12);
      H.own(r2, "CellRendererComponent", r8);
      r2 = Reflect.apply(r7, r1, [r6, r2]);
      if (!(r5 === r1)) {
        r5 = r4.jsx;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[5];
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.LayoutAnimationConfig;
        r3 = {skipEntering: true, skipExiting: true, children: null};
        r3.children = r2;
        r3 = Reflect.apply(r5, r1, [r4, r3]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F21007 · CellRendererComponent
  function make21007(env) {
    return H.capture(function CellRendererComponent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = env;
      r3 = env.p;
      r4 = r3[3];
      r5 = r4.jsx;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[4];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.AnimatedView;
      r3 = r8[0];
      r1 = null;
      r2 = r3 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r3.current;
      }
      r6 = arg1;
      r3 = {layout: null, onLayout: null, style: null, children: null};
      r3.layout = r7;
      r7 = r6.onLayout;
      r3.onLayout = r7;
      r9 = r6.style;
      r7 = [];
      r7[0] = r9;
      r12 = r8[1];
      r2 = r12 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r12.current;
      }
      if (!(typeof r8 === "function")) {
        r2 = r12 == r1;
        r8 = void 0;
        if (!(r2)) {
          r8 = r12.current;
        }
      } else {
        r1 = r12 == r1;
        r9 = void 0;
        if (!(r1)) {
          r11 = r12.current;
          r10 = {index: null, item: null};
          r13 = r6.index;
          r10.index = r13;
          r13 = r6.item;
          r10.item = r13;
          r9 = Reflect.apply(r11, r12, [r10]);
        }
        r8 = r9;
      }
      r7[1] = r8;
      r3.style = r7;
      r6 = r6.children;
      r3.children = r6;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F21008
  function make21008(env) {
    return H.capture(function fn21008() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = env.p;
      r3 = r0[5];
      r2 = r1[0];
      r1 = r1[1];
      if (!(typeof r3 === "function")) {
        r4 = "Trying to call a non-function";
        r3 = H.invalid(r4);
      }
      r0 = H.scope(r0);
      r0[0] = r2;
      r0[1] = r1;
      r0 = make21007(r0);
      return r0;
    }, env);
  }

  return make921(void 0);
};
