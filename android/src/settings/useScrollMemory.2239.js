// Metro 2239 · useScrollMemory
module.exports = function(H) {
  // F2240
  function make2240(env) {
    return H.capture(function module2239(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useScrollMemory = make15774(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15774 · useScrollMemory
  function make15774(env) {
    return H.capture(function useScrollMemory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r4 = H.scope(env);
      r11 = arg1;
      r4[0] = r11;
      r6 = r3[0];
      r5 = r3[1];
      r5 = r5[1];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.c;
      r0 = 12;
      r5 = Reflect.apply(r5, r1, [r0]);
      r6 = r3[2];
      r3 = r6.useRef;
      r2 = null;
      r3 = Reflect.apply(r3, r1, [r2]);
      r4[1] = r3;
      r8 = r5[0];
      r3 = globalThis;
      r9 = H.globalValue("Symbol");
      r7 = r9.for;
      r12 = "react.memo_cache_sentinel";
      r7 = Reflect.apply(r7, r9, [r12]);
      if (!(r8 === r7)) {
        r8 = r5[0];
      } else {
        r7 = H.globalValue("Map");
        r9 = void 0;
        r16 = r9;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r9;
        r0 = 0;
        r5[r0] = r7;
        r8 = r7;
      }
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r8]);
      r4[2] = r7;
      r8 = r5[1];
      r9 = H.globalValue("Symbol");
      r7 = r9.for;
      r7 = Reflect.apply(r7, r9, [r12]);
      if (!(r8 === r7)) {
        r8 = r5[1];
      } else {
        r7 = H.globalValue("Map");
        r9 = void 0;
        r16 = r9;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r9;
        r0 = 1;
        r5[r0] = r7;
        r8 = r7;
      }
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r8]);
      r4[3] = r7;
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r11]);
      r4[4] = r7;
      r7 = r6.useRef;
      r0 = 0;
      r7 = Reflect.apply(r7, r1, [r0]);
      r4[5] = r7;
      r7 = r6.useRef;
      r2 = false;
      r7 = Reflect.apply(r7, r1, [r2]);
      r4[6] = r7;
      r8 = r5[2];
      r9 = H.globalValue("Symbol");
      r7 = r9.for;
      r7 = Reflect.apply(r7, r9, [r12]);
      if (!(r8 === r7)) {
        r13 = r5[2];
      } else {
        r7 = make26142(r4);
        r0 = 2;
        r5[r0] = r7;
        r13 = r7;
      }
      r4[7] = r13;
      r7 = r5[3];
      if (!(!(r7 === r11))) {
        r8 = r5[4];
        r7 = r5[5];
      } else {
        r9 = make26143(r4);
        r10 = [];
        r10[0] = r11;
        r10[1] = r13;
        r0 = 3;
        r5[r0] = r11;
        r0 = 4;
        r5[r0] = r9;
        r0 = 5;
        r5[r0] = r10;
        r7 = r10;
        r8 = r9;
      }
      r6 = r6.useLayoutEffect;
      r6 = Reflect.apply(r6, r1, [r8, r7]);
      r7 = r5[6];
      r8 = H.globalValue("Symbol");
      r6 = r8.for;
      r6 = Reflect.apply(r6, r8, [r12]);
      if (!(r7 === r6)) {
        r10 = r5[6];
      } else {
        r6 = make26144(r4);
        r0 = 6;
        r5[r0] = r6;
        r10 = r6;
      }
      r7 = r5[7];
      r8 = H.globalValue("Symbol");
      r6 = r8.for;
      r6 = Reflect.apply(r6, r8, [r12]);
      if (!(r7 === r6)) {
        r9 = r5[7];
      } else {
        r6 = make26145(r4);
        r0 = 7;
        r5[r0] = r6;
        r9 = r6;
      }
      r7 = r5[8];
      r8 = H.globalValue("Symbol");
      r6 = r8.for;
      r6 = Reflect.apply(r6, r8, [r12]);
      if (!(r7 === r6)) {
        r8 = r5[8];
      } else {
        r6 = make26146(r4);
        r0 = 8;
        r5[r0] = r6;
        r8 = r6;
      }
      r7 = r5[9];
      r11 = H.globalValue("Symbol");
      r6 = r11.for;
      r6 = Reflect.apply(r6, r11, [r12]);
      if (!(r7 === r6)) {
        r7 = r5[9];
      } else {
        r6 = make26147(r4);
        r0 = 9;
        r5[r0] = r6;
        r7 = r6;
      }
      r11 = r5[10];
      r13 = H.globalValue("Symbol");
      r6 = r13.for;
      r6 = Reflect.apply(r6, r13, [r12]);
      if (!(r11 === r6)) {
        r6 = r5[10];
      } else {
        r4 = make26148(r4);
        r0 = 10;
        r5[r0] = r4;
        r6 = r4;
      }
      r4 = r5[11];
      r11 = H.globalValue("Symbol");
      r3 = r11.for;
      r3 = Reflect.apply(r3, r11, [r12]);
      if (!(r4 === r3)) {
        r3 = r5[11];
      } else {
        r4 = {ref: null, onScroll: null, onScrollBeginDrag: null, onContentSizeChange: null, onLayout: null, scrollEventThrottle: 32};
        r4.ref = r10;
        r4.onScroll = r9;
        r4.onScrollBeginDrag = r8;
        r4.onContentSizeChange = r7;
        r4.onLayout = r6;
        r0 = 11;
        r5[r0] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F26142 · t2
  function make26142(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = r3[1];
      r4 = r2.current;
      if (r4) {
        r2 = r3[6];
        r2 = r2.current;
        if (!(r2)) {
          r2 = r3[2];
          r7 = r2.current;
          r6 = r7.get;
          r5 = r3[4];
          r2 = r5.current;
          r2 = Reflect.apply(r6, r7, [r2]);
          r1 = null;
          if (!(!(r2 == r1))) {
            r2 = 0;
          }
          r6 = r3[3];
          r7 = r6.current;
          r6 = r7.get;
          r5 = r5.current;
          r8 = Reflect.apply(r6, r7, [r5]);
          if (!(!(r8 == r1))) {
            r8 = 0;
          }
          r0 = 0;
          if (!(r8 <= r0)) {
            r6 = r3[5];
            r3 = r6.current;
            if (!(r3 <= r0)) {
              r5 = r4.scrollTo;
              r3 = {y: null, animated: false};
              r7 = env.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r1 = void 0;
              r7 = Reflect.apply(r9, r1, [r7]);
              r7 = r7.clampScrollOffset;
              r6 = r6.current;
              r6 = Reflect.apply(r7, r1, [r2, r8, r6]);
              r3.y = r6;
              r3 = Reflect.apply(r5, r4, [r3]);
              return r1;
            }
          }
          if (!(!(r2 <= r0))) {
            r3 = r4.scrollTo;
            r2 = {y: 0, animated: false};
            r2 = Reflect.apply(r3, r4, [r2]);
          }
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26143 · t3
  function make26143(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[4];
      r4 = r3.current;
      r2 = r1[0];
      if (!(r4 === r2)) {
        r3.current = r2;
        r2 = r1[6];
        r0 = false;
        r2.current = r0;
      }
      r1 = r1[7];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F26144 · t5
  function make26144(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r3 = arg1;
      r4 = r2[1];
      r4.current = r3;
      r1 = void 0;
      if (!(r3)) {
        return r1;
      }
      r2 = r2[6];
      r0 = false;
      r2.current = r0;
      return r1;
    }, env);
  }

  // F26145 · t6
  function make26145(env) {
    return H.capture(function t6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = r2[6];
      r1 = r1.current;
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = arg1;
      r3 = r2[2];
      r4 = r3.current;
      r3 = r4.set;
      r2 = r2[4];
      r2 = r2.current;
      r1 = r1.nativeEvent;
      r1 = r1.contentOffset;
      r1 = r1.y;
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26146 · t7
  function make26146(env) {
    return H.capture(function t7() {
      const value = env[6];
      value.current = true;
      return void 0;
    }, env);
  }

  // F26147 · t8
  function make26147(env) {
    return H.capture(function t8(arg1, arg2) {
      const value = env[3];
      const get_current = value.current;
      const get_set = get_current.set;
      const value2 = env[4];
      const get_current2 = value2.current;
      Reflect.apply(get_set, get_current, [get_current2, arg2]);
      const value3 = env[7];
      value3();
      return void 0;
    }, env);
  }

  // F26148 · t9
  function make26148(env) {
    return H.capture(function t9(arg1) {
      const value = env[5];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      value.current = get_height;
      const value2 = env[7];
      value2();
      return void 0;
    }, env);
  }

  return make2240(void 0);
};
