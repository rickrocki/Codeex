// Metro 923 · AnimatedScrollView
module.exports = function(H) {
  // F924
  function make924(env) {
    return H.capture(function module923(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make7439(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AnimatedScrollView = make7438(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[3] = imported4;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const get_createAnimatedComponent = imported5.createAnimatedComponent;
      const get_ScrollView = imported3.ScrollView;
      const value8 = get_createAnimatedComponent(get_ScrollView);
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F7438 · AnimatedScrollView
  function make7438(env) {
    return H.capture(function AnimatedScrollView(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r4 = env;
      r7 = arg1;
      r11 = r7.scrollViewOffset;
      r15 = r7.ref;
      r19 = {};
      r2 = null;
      r17 = Object.setPrototypeOf({scrollViewOffset: 0, ref: 0}, r2);
      r18 = r7;
      r13 = H.spread(r19, r18, r17);
      r5 = r4[2];
      r5 = r5.useRef;
      r1 = void 0;
      r12 = Reflect.apply(r5, r1, [r2]);
      r5 = "scrollEventThrottle";
      r3 = r5 in r13;
      if (!(r3)) {
        r0 = 1;
        r13.scrollEventThrottle = r0;
      }
      r9 = r4[3];
      r6 = r9.jsxs;
      r5 = r9.Fragment;
      r10 = r9.jsx;
      r8 = r4[4];
      r7 = {ref: null};
      r16 = r4[0];
      r14 = r4[1];
      r14 = r14[5];
      r14 = Reflect.apply(r16, r1, [r14]);
      r14 = r14.mergeRefs;
      r14 = Reflect.apply(r14, r1, [r15, r12]);
      r7.ref = r14;
      r19 = r7;
      r18 = r13;
      r13 = H.spread(r19, r18);
      r8 = Reflect.apply(r10, r1, [r8, r7]);
      r7 = [];
      r7[0] = r8;
      r8 = null;
      if (r11) {
        r10 = r9.jsx;
        r9 = r4[5];
        r4 = {scrollViewRef: null, offset: null};
        r4.scrollViewRef = r12;
        r4.offset = r11;
        r8 = Reflect.apply(r10, r1, [r9, r4]);
      }
      r4 = {children: null};
      r7[1] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F7439 · ScrollViewOffset
  function make7439(env) {
    return H.capture(function ScrollViewOffset(arg1) {
      "use strict";
      const scope = H.scope(null);
      const get_scrollViewRef = arg1.scrollViewRef;
      scope[0] = get_scrollViewRef;
      const get_offset = arg1.offset;
      scope[1] = void 0;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_useAnimatedRef = value4.useAnimatedRef;
      const value5 = get_useAnimatedRef();
      scope[1] = value5;
      const value6 = env[2];
      const get_useLayoutEffect = value6.useLayoutEffect;
      const value7 = make21009(scope);
      get_useLayoutEffect(value7);
      const get_useLayoutEffect2 = value6.useLayoutEffect;
      const value8 = [];
      value8[0] = value5;
      const value9 = make21010(scope);
      get_useLayoutEffect2(value9, value8);
      const value10 = value2[6];
      const value11 = value(value10);
      const get_useScrollOffset = value11.useScrollOffset;
      get_useScrollOffset(value5, get_offset);
      return null;
    }, env);
  }

  // F21009
  function make21009(env) {
    return H.capture(function fn21009() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[1];
      r4 = r2.current;
      r1 = r1[0];
      r3 = r1.current;
      if (!(r4 === r3)) {
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21010
  function make21010(env) {
    return H.capture(function fn21010() {
      "use strict";
      return make31056(env);
    }, env);
  }

  // F31056
  function make31056(env) {
    return H.capture(function fn31056() {
      "use strict";
      const value = env[1];
      value(null);
      return void 0;
    }, env);
  }

  return make924(void 0);
};
