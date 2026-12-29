// Metro 2652 · orderShareTargets
module.exports = function(H) {
  // F2653
  function make2653(env) {
    return H.capture(function module2652(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_PINNED_SHARE_TARGETS = void 0;
      exports.SHARE_TARGET_PRIORITY = void 0;
      exports.orderShareTargets = make17803(scope);
      exports.togglePinnedTarget = make17804(scope);
      const value2 = ["com.tencent.mm", "com.tencent.wework", "com.tencent.mobileqq", "com.ss.android.lark", "com.alibaba.android.rimet"];
      exports.SHARE_TARGET_PRIORITY = value2;
      scope[0] = value2;
      exports.MAX_PINNED_SHARE_TARGETS = 50;
      scope[1] = 50;
      return void 0;
    }, env);
  }

  // F17803 · orderShareTargets
  function make17803(env) {
    return H.capture(function orderShareTargets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = [];
      }
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r0;
      r2 = globalThis;
      r2 = H.globalValue("Map");
      r4 = void 0;
      r7 = r4;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r4;
      r1[0] = r2;
      r4 = r5.forEach;
      r2 = make28236(r1);
      r2 = Reflect.apply(r4, r5, [r2]);
      r2 = r3.map;
      r1 = make28237(r1);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.sort;
      r1 = make28238(r0);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.map;
      r1 = make28239(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F17804 · togglePinnedTarget
  function make17804(env) {
    return H.capture(function togglePinnedTarget(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(null);
      r3 = arg2;
      r2[0] = r3;
      r7 = arguments[2];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r4 = env;
        r7 = r4[1];
      }
      r4 = arg1;
      r5 = r4.filter;
      r2 = make28240(r2);
      r2 = Reflect.apply(r5, r4, [r2]);
      r5 = r2.length;
      r4 = r4.length;
      if (!(!(r5 === r4))) {
        r6 = [];
        r8 = 0;
        r10 = r6;
        r9 = r2;
        r0 = H.append(r10, r9, r8);
        H.own(r6, r0, r3, true);
        r4 = r6.length;
        r3 = r6;
        if (!(!(r4 > r7))) {
          r5 = r6.slice;
          r4 = r6.length;
          r4 = r4 - r7;
          r3 = Reflect.apply(r5, r6, [r4]);
        }
        return r3;
      }
      return r2;
    }, env);
  }

  // F28236
  function make28236(env) {
    return H.capture(function fn28236(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r3 = r1[0];
      r1 = r3.has;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1)) {
        r2 = arg2;
        r1 = r3.set;
        r1 = Reflect.apply(r1, r3, [r4, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28237
  function make28237(env) {
    return H.capture(function fn28237(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = env;
      r5 = r2[0];
      r4 = r5.get;
      r2 = r3.packageName;
      r5 = Reflect.apply(r4, r5, [r2]);
      r2 = {target: null, index: null, pin: null, rank: null};
      r2.target = r3;
      r4 = arg2;
      r2.index = r4;
      r1 = void 0;
      r4 = null;
      if (!(r5 === r1)) {
        r4 = r5;
      }
      r2.pin = r4;
      r5 = r3.packageName;
      r3 = env.p;
      r4 = r3[0];
      r3 = r4.indexOf;
      r3 = Reflect.apply(r3, r4, [r5]);
      r0 = 0;
      if (!(!(r3 < r0))) {
        r3 = r4.length;
      }
      r2.rank = r3;
      return r2;
    }, env);
  }

  // F28238
  function make28238(env) {
    return H.capture(function fn28238(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      r3 = arg2;
      r2 = r4.pin;
      r1 = null;
      if (!(!(r2 === r1))) {
        r2 = r3.pin;
        if (!(!(r2 === r1))) {
          r5 = r4.rank;
          r2 = r3.rank;
          r2 = r5 - r2;
          if (!(r2)) {
            r6 = r4.index;
            r5 = r3.index;
            r2 = r6 - r5;
          }
          return r2;
        }
      }
      r2 = r4.pin;
      if (!(r2 === r1)) {
        r2 = r3.pin;
        if (!(r2 === r1)) {
          r5 = r4.pin;
          r2 = r3.pin;
          r2 = r5 - r2;
          if (!(r2)) {
            r4 = r4.index;
            r3 = r3.index;
            r2 = r4 - r3;
          }
          return r2;
        }
        r0 = -1;
        return r0;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F28239
  function make28239(env) {
    return H.capture(function fn28239(arg1) {
      return arg1.target;
    }, env);
  }

  // F28240
  function make28240(env) {
    return H.capture(function fn28240(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  return make2653(void 0);
};
