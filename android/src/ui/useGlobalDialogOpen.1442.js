// Metro 1442 · useGlobalDialogOpen
module.exports = function(H) {
  // F1443
  function make1443(env) {
    return H.capture(function module1442(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make10050(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.closeTopInnerOverlay = make10047(scope);
      exports.hasGlobalDialogOpen = make10051(scope);
      exports.hasInnerOverlay = make10046(scope);
      exports.useGlobalDialogOpen = make10049(scope);
      exports.useInnerOverlayBack = make10048(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = [];
      scope[3] = value3;
      scope[4] = 0;
      return void 0;
    }, env);
  }

  // F10046 · hasInnerOverlay
  function make10046(env) {
    return H.capture(function hasInnerOverlay() {
      const value = env[3];
      const get_length = value.length;
      return get_length > 0;
    }, env);
  }

  // F10047 · closeTopInnerOverlay
  function make10047(env) {
    return H.capture(function closeTopInnerOverlay() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r4 = r2[3];
      r2 = r4.length;
      r0 = 1;
      r0 = r2 - r0;
      r2 = r4[r0];
      if (!(r2)) {
        r1 = false;
        return r1;
      }
      r3 = r4.pop;
      r3 = Reflect.apply(r3, r4, []);
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, []);
      r1 = true;
      return r1;
    }, env);
  }

  // F10048 · useInnerOverlayBack
  function make10048(env) {
    return H.capture(function useInnerOverlayBack(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r5 = H.scope(env);
      r8 = arg1;
      r5[0] = r8;
      r10 = arg2;
      r5[1] = r10;
      r4 = r2[0];
      r3 = r2[1];
      r6 = r3[1];
      r1 = void 0;
      r6 = Reflect.apply(r4, r1, [r6]);
      r6 = r6.c;
      r0 = 6;
      r7 = Reflect.apply(r6, r1, [r0]);
      r2 = r2[2];
      r6 = r2.useRef;
      r6 = Reflect.apply(r6, r1, [r10]);
      r5[2] = r6;
      r3 = r3[2];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.useDrawerSwipeLock;
      r3 = Reflect.apply(r3, r1, [r8]);
      r3 = r7[0];
      if (!(!(r3 === r10))) {
        r6 = r7[1];
        r4 = r7[2];
      } else {
        r3 = make22486(r5);
        r9 = [];
        r9[0] = r10;
        r0 = 0;
        r7[r0] = r10;
        r0 = 1;
        r7[r0] = r3;
        r0 = 2;
        r7[r0] = r9;
        r4 = r9;
        r6 = r3;
      }
      r3 = r2.useEffect;
      r3 = Reflect.apply(r3, r1, [r6, r4]);
      r3 = r7[3];
      if (!(!(r3 === r8))) {
        r4 = r7[4];
        r3 = r7[5];
      } else {
        r5 = make22487(r5);
        r6 = [];
        r6[0] = r8;
        r0 = 3;
        r7[r0] = r8;
        r0 = 4;
        r7[r0] = r5;
        r0 = 5;
        r7[r0] = r6;
        r3 = r6;
        r4 = r5;
      }
      r2 = r2.useEffect;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r1;
    }, env);
  }

  // F10049 · useGlobalDialogOpen
  function make10049(env) {
    return H.capture(function useGlobalDialogOpen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r5 = H.scope(env);
      r8 = arg1;
      r5[0] = r8;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[1];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 3;
      r7 = Reflect.apply(r3, r1, [r0]);
      r3 = r7[0];
      if (!(!(r3 === r8))) {
        r4 = r7[1];
        r3 = r7[2];
      } else {
        r5 = make22488(r5);
        r6 = [];
        r6[0] = r8;
        r0 = 0;
        r7[r0] = r8;
        r0 = 1;
        r7[r0] = r5;
        r0 = 2;
        r7[r0] = r6;
        r3 = r6;
        r4 = r5;
      }
      r2 = r2[2];
      r2 = r2.useEffect;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r1;
    }, env);
  }

  // F10050 · _temp
  function make10050(env) {
    return H.capture(function _temp() {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = env[4];
      const value2 = value - 1;
      const value3 = Reflect.apply(get_max, global_Math, [0, value2]);
      env[4] = value3;
      return void 0;
    }, env);
  }

  // F10051 · hasGlobalDialogOpen
  function make10051(env) {
    return H.capture(function hasGlobalDialogOpen() {
      const value = env[4];
      return value > 0;
    }, env);
  }

  // F22486 · t0
  function make22486(env) {
    return H.capture(function t0() {
      const value = env[2];
      const value2 = env[1];
      value.current = value2;
      return void 0;
    }, env);
  }

  // F22487 · t2
  function make22487(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r4 = make31646(r2);
      r1[0] = r4;
      r2 = env.p;
      r3 = r2[3];
      r2 = r3.push;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make31647(r1);
      return r1;
    }, env);
  }

  // F22488 · t0
  function make22488(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[0];
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r2 = env.p;
      r3 = r2[4];
      r0 = 1;
      r3 = r3 + r0;
      r2[4] = r3;
      r2 = r2[5];
      return r2;
    }, env);
  }

  // F31646 · entry
  function make31646(env) {
    return H.capture(function entry() {
      const value = env[2];
      const get_current = value.current;
      Reflect.apply(get_current, value, []);
      return void 0;
    }, env);
  }

  // F31647
  function make31647(env) {
    return H.capture(function fn31647() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p.p;
      r4 = r2[3];
      r3 = r4.lastIndexOf;
      r2 = env;
      r2 = r2[0];
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = 0;
      if (!(!(r3 >= r0))) {
        r2 = r4.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r4, [r3, r0]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1443(void 0);
};
