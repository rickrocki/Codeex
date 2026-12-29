// Metro 411 · useAndroidRippleForView
module.exports = function(H) {
  // F412
  function make412(env) {
    return H.capture(function module411(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5410(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const get_default4 = imported7.default;
      const value10 = dependencies[5];
      const imported8 = metroRequire(value10);
      const value11 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[3] = value11;
      return void 0;
    }, env);
  }

  // F5410 · useAndroidRippleForView
  function make5410(env) {
    return H.capture(function useAndroidRippleForView(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = H.scope(env);
      r3 = arg1;
      r4 = arg2;
      r1[0] = r4;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = {};
      }
      r2 = env;
      r7 = r3.color;
      r1[1] = r7;
      r8 = r3.borderless;
      r1[2] = r8;
      r5 = r3.radius;
      r1[3] = r5;
      r6 = r3.foreground;
      r1[4] = r6;
      r9 = r3.alpha;
      r1[5] = r9;
      r2 = r2[3];
      r3 = r2.useMemo;
      r2 = [];
      r2[0] = r9;
      r2[1] = r8;
      r2[2] = r7;
      r2[3] = r6;
      r2[4] = r5;
      r2[5] = r4;
      r0 = void 0;
      r1 = make19872(r1);
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r1;
    }, env);
  }

  // F19872
  function make19872(env) {
    return H.capture(function fn19872() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = r4[1];
      r1 = null;
      if (!(!(r5 == r1))) {
        r3 = r4[2];
        if (!(!(r3 == r1))) {
          r3 = r4[3];
          if (!(!(r3 == r1))) {
            return r1;
          }
        }
      }
      r3 = env.p;
      r3 = r3[2];
      r3 = r3.default;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r5]);
      r6 = {type: "RippleAndroid", color: null, borderless: null, rippleRadius: null, alpha: null};
      r6.color = r3;
      r3 = r4[2];
      r0 = true;
      r2 = r3 === r0;
      r6.borderless = r2;
      r3 = r4[3];
      r6.rippleRadius = r3;
      r3 = r4[5];
      if (!(!(r3 == r1))) {
        r3 = null;
      }
      r6.alpha = r3;
      r3 = r4[4];
      if (!(r3 === r0)) {
        r5 = {nativeBackgroundAndroid: null};
        r5.nativeBackgroundAndroid = r6;
      } else {
        r3 = {nativeForegroundAndroid: null};
        r3.nativeForegroundAndroid = r6;
        r5 = r3;
      }
      r3 = {viewProps: null, onPressIn: null, onPressMove: null, onPressOut: null};
      r3.viewProps = r5;
      r5 = make30567(r4);
      r3.onPressIn = r5;
      r5 = make30568(r4);
      r3.onPressMove = r5;
      r4 = make30569(r4);
      r3.onPressOut = r4;
      return r3;
    }, env);
  }

  // F30567 · onPressIn
  function make30567(env) {
    return H.capture(function onPressIn(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r3 = r3[0];
      r5 = r3.current;
      r2 = null;
      if (!(r5 == r2)) {
        r6 = arg1;
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r7 = r3[6];
        r1 = void 0;
        r7 = Reflect.apply(r4, r1, [r7]);
        r9 = r7.Commands;
        r8 = r9.hotspotUpdate;
        r7 = r6.nativeEvent;
        r7 = r7.locationX;
        if (!(!(r7 == r2))) {
          r7 = 0;
        }
        r6 = r6.nativeEvent;
        r6 = r6.locationY;
        if (!(!(r6 == r2))) {
          r6 = 0;
        }
        r6 = Reflect.apply(r8, r9, [r5, r7, r6]);
        r3 = r3[6];
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.Commands;
        r3 = r4.setPressed;
        r1 = true;
        r3 = Reflect.apply(r3, r4, [r5, r1]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30568 · onPressMove
  function make30568(env) {
    return H.capture(function onPressMove(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r3 = r3[0];
      r7 = r3.current;
      r2 = null;
      if (!(r7 == r2)) {
        r3 = arg1;
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[6];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r6 = r4.Commands;
        r5 = r6.hotspotUpdate;
        r4 = r3.nativeEvent;
        r4 = r4.locationX;
        if (!(!(r4 == r2))) {
          r4 = 0;
        }
        r3 = r3.nativeEvent;
        r3 = r3.locationY;
        if (!(!(r3 == r2))) {
          r3 = 0;
        }
        r3 = Reflect.apply(r5, r6, [r7, r4, r3]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F30569 · onPressOut
  function make30569(env) {
    return H.capture(function onPressOut(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[0];
      r3 = r1.current;
      r0 = null;
      if (!(r3 == r0)) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[6];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.Commands;
        r1 = r2.setPressed;
        r0 = false;
        r1 = Reflect.apply(r1, r2, [r3, r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make412(void 0);
};
