// Metro 1821 · isTapWithinSlop
module.exports = function(H) {
  // F1822
  function make1822(env) {
    return H.capture(function module1821(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isTapWithinSlop = make12672(void 0);
      exports.normalizeGeometry = make12671(void 0);
      exports.pinnedFirst = make12669(void 0);
      exports.reorderAnchor = make12670(void 0);
      return void 0;
    }, env);
  }

  // F12669 · pinnedFirst
  function make12669(env) {
    return H.capture(function pinnedFirst(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r3 = r5.some;
      r1 = void 0;
      r2 = make23861(r1);
      r2 = Reflect.apply(r3, r5, [r2]);
      if (!(r2)) {
        return r5;
      }
      r3 = r5.filter;
      r2 = make23862(r1);
      r7 = Reflect.apply(r3, r5, [r2]);
      r2 = [];
      r6 = 0;
      r8 = r2;
      r6 = H.append(r8, r7, r6);
      r4 = r5.filter;
      r3 = make23863(r1);
      r7 = Reflect.apply(r4, r5, [r3]);
      r8 = r2;
      r0 = H.append(r8, r7, r6);
      return r2;
    }, env);
  }

  // F12670 · reorderAnchor
  function make12670(env) {
    return H.capture(function reorderAnchor(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5;
      r1 = arg2;
      if (!(r1)) {
        r4 = arg3;
        r2 = void 0;
        if (!(r4)) {
          r4 = arg1;
          r5 = arg4;
          r4 = r4.sessions;
          r4 = r4[r5];
          r0 = null;
          r0 = r4 == r0;
          r3 = void 0;
          if (!(r0)) {
            r3 = r4.sessionId;
          }
          r2 = r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F12671 · normalizeGeometry
  function make12671(env) {
    return H.capture(function normalizeGeometry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = arg2;
            r1 = r4.length;
            if (!(r1 > r3)) { block = 21; continue; }
            r4.length = r3;
          case 21:
            r1 = r4.length;
            r2 = globalThis;
            if (!(r1 < r3)) { block = 63; continue; }
          case 32:
            r5 = r4.push;
            r1 = H.globalValue("Number");
            r1 = r1.NaN;
            r1 = Reflect.apply(r5, r4, [r1]);
            r1 = r4.length;
            if (r1 < r3) { block = 32; continue; }
          case 63:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F12672 · isTapWithinSlop
  function make12672(env) {
    return H.capture(function isTapWithinSlop(arg1, arg2, arg3) {
      const global_Math = H.globalValue("Math");
      const get_hypot = global_Math.hypot;
      const get_x = arg2.x;
      const get_x2 = arg1.x;
      const value = get_x - get_x2;
      const get_y = arg2.y;
      const get_y2 = arg1.y;
      const value2 = get_y - get_y2;
      const value3 = Reflect.apply(get_hypot, global_Math, [value, value2]);
      return value3 <= arg3;
    }, env);
  }

  // F23861
  function make23861(env) {
    return H.capture(function fn23861(arg1) {
      return arg1.pinned;
    }, env);
  }

  // F23862
  function make23862(env) {
    return H.capture(function fn23862(arg1) {
      return arg1.pinned;
    }, env);
  }

  // F23863
  function make23863(env) {
    return H.capture(function fn23863(arg1) {
      const get_pinned = arg1.pinned;
      return !get_pinned;
    }, env);
  }

  return make1822(void 0);
};
