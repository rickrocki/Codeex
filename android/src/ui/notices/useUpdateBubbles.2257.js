// Metro 2257 · useUpdateBubbles
module.exports = function(H) {
  // F2258
  function make2258(env) {
    return H.capture(function module2257(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make15923(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.UPDATE_BUBBLE_EXPAND_STEP = void 0;
      exports.UPDATE_BUBBLE_ROWS_MAX = void 0;
      exports.clearFeedbackBubbles = make15927(scope);
      exports.dismissUpdateBubble = make15928(scope);
      exports.dismissUpdateBubbles = make15929(scope);
      exports.showFeedbackBubble = make15926(scope);
      exports.showPluginBubble = make15925(scope);
      exports.showUpdateBubble = make15924(scope);
      exports.updateBubbleLayout = make15930(scope);
      exports.useUpdateBubbles = make15931(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      exports.UPDATE_BUBBLE_ROWS_MAX = 3;
      scope[3] = 3;
      exports.UPDATE_BUBBLE_EXPAND_STEP = 3;
      scope[4] = 3;
      const value3 = [];
      scope[5] = value3;
      scope[6] = 1;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[7] = value5;
      return void 0;
    }, env);
  }

  // F15923 · emit
  function make15923(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = r0[5];
              r0 = r0[7];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 19:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 47; continue; }
              handler = 40;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 19; continue;
            case 40:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 47:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F15924 · showUpdateBubble
  function make15924(env) {
    return H.capture(function showUpdateBubble(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r2 = H.scope(null);
      r5 = arg1;
      r3 = {id: null, versionName: null, kind: "app", dismissKey: null};
      r6 = r4[6];
      r6 = H.numeric(r6);
      r7 = H.inc(r6);
      r4[6] = r7;
      r3.id = r6;
      r6 = r5.versionName;
      r3.versionName = r6;
      r5 = r5.dismissKey;
      r3.dismissKey = r5;
      r2[0] = r3;
      r6 = r4[5];
      r5 = r6.find;
      r2 = make26265(r2);
      r2 = Reflect.apply(r5, r6, [r2]);
      if (!(r2)) {
        r5 = [];
        r5[0] = r3;
        r8 = r4[5];
        r7 = r8.filter;
        r1 = void 0;
        r6 = make26266(r1);
        r10 = Reflect.apply(r7, r8, [r6]);
        r9 = 1;
        r11 = r5;
        r0 = H.append(r11, r10, r9);
        r4[5] = r5;
        r4 = r4[8];
        r1 = Reflect.apply(r4, r1, []);
        r3 = r3.id;
        return r3;
      }
      r2 = r2.id;
      return r2;
    }, env);
  }

  // F15925 · showPluginBubble
  function make15925(env) {
    return H.capture(function showPluginBubble() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r5 = r4[5];
      r3 = r5.find;
      r1 = void 0;
      r2 = make26267(r1);
      r2 = Reflect.apply(r3, r5, [r2]);
      if (!(r2)) {
        r3 = {id: null, versionName: "", kind: "plugin"};
        r5 = r4[6];
        r5 = H.numeric(r5);
        r6 = H.inc(r5);
        r4[6] = r6;
        r3.id = r5;
        r8 = r4[5];
        r5 = [];
        r7 = 0;
        r9 = r5;
        r0 = H.append(r9, r8, r7);
        H.own(r5, r0, r3, true);
        r4[5] = r5;
        r4 = r4[8];
        r1 = Reflect.apply(r4, r1, []);
        r3 = r3.id;
        return r3;
      }
      r2 = r2.id;
      return r2;
    }, env);
  }

  // F15926 · showFeedbackBubble
  function make15926(env) {
    return H.capture(function showFeedbackBubble(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = H.scope(null);
      r7 = arg1;
      r5[0] = r7;
      r8 = r4[5];
      r6 = r8.find;
      r1 = void 0;
      r3 = make26268(r1);
      r3 = Reflect.apply(r6, r8, [r3]);
      if (!(r3)) {
        r6 = {id: null, versionName: "", kind: "feedback", count: null};
        r8 = r4[6];
        r8 = H.numeric(r8);
        r9 = H.inc(r8);
        r4[6] = r9;
        r6.id = r8;
        r6.count = r7;
        r11 = r4[5];
        r7 = [];
        r10 = 0;
        r12 = r7;
        r0 = H.append(r12, r11, r10);
        H.own(r7, r0, r6, true);
        r4[5] = r7;
        r7 = r4[8];
        r2 = Reflect.apply(r7, r1, []);
        r6 = r6.id;
        return r6;
      }
      r7 = r4[5];
      r6 = r7.map;
      r5 = make26269(r5);
      r5 = Reflect.apply(r6, r7, [r5]);
      r4[5] = r5;
      r4 = r4[8];
      r1 = Reflect.apply(r4, r1, []);
      r3 = r3.id;
      return r3;
    }, env);
  }

  // F15927 · clearFeedbackBubbles
  function make15927(env) {
    return H.capture(function clearFeedbackBubbles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = r2[5];
      r4 = r5.filter;
      r0 = void 0;
      r3 = make26270(r0);
      r3 = Reflect.apply(r4, r5, [r3]);
      r5 = r3.length;
      r4 = r2[5];
      r4 = r4.length;
      if (!(r5 === r4)) {
        r2[5] = r3;
        r2 = r2[8];
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F15928 · dismissUpdateBubble
  function make15928(env) {
    return H.capture(function dismissUpdateBubble(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r5 = r2[5];
      r4 = r5.filter;
      r3 = make26271(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r5 = r3.length;
      r4 = r2[5];
      r4 = r4.length;
      if (!(r5 === r4)) {
        r2[5] = r3;
        r2 = r2[8];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15929 · dismissUpdateBubbles
  function make15929(env) {
    return H.capture(function dismissUpdateBubbles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = H.scope(null);
      r4 = globalThis;
      r6 = H.globalValue("Set");
      r5 = void 0;
      r7 = arg1;
      r8 = r5;
      r4 = Reflect.construct(r6, [r7]);
      r4 = H.isObject(r4) ? r4 : r5;
      r3[0] = r4;
      r5 = r2[5];
      r4 = r5.filter;
      r3 = make26272(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r5 = r3.length;
      r4 = r2[5];
      r4 = r4.length;
      if (!(r5 === r4)) {
        r2[5] = r3;
        r2 = r2[8];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15930 · updateBubbleLayout
  function make15930(env) {
    return H.capture(function updateBubbleLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r12 = arguments[1];
      r3 = void 0;
      if (!(!(r12 === r3))) {
        r12 = 0;
      }
      r10 = env;
      r7 = arg1;
      r5 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r11 = H.globalValue("Math");
      r6 = r11.floor;
      r6 = Reflect.apply(r6, r11, [r12]);
      r1 = 0;
      r9 = Reflect.apply(r8, r9, [r1, r6]);
      r6 = r7.length;
      r3 = r10[3];
      if (!(r6 <= r3)) {
        r8 = H.globalValue("Math");
        r6 = r8.min;
        r5 = r7.length;
        r4 = r10[4];
        r2 = r9 * r4;
        r0 = 1;
        r0 = r3 - r0;
        r0 = r0 + r2;
        r8 = Reflect.apply(r6, r8, [r5, r0]);
        r5 = {shown: null, hidden: null};
        r6 = r7.slice;
        r6 = Reflect.apply(r6, r7, [r1, r8]);
        r5.shown = r6;
        r6 = r7.length;
        r6 = r6 - r8;
        r5.hidden = r6;
        return r5;
      }
      r5 = {shown: null, hidden: 0};
      r6 = [];
      r15 = r6;
      r14 = r7;
      r13 = 0;
      r1 = H.append(r15, r14, r13);
      r5.shown = r6;
      return r5;
    }, env);
  }

  // F15931 · useUpdateBubbles
  function make15931(env) {
    return H.capture(function useUpdateBubbles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r10 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r6 = r5.useState;
      r4 = r4[5];
      r4 = Reflect.apply(r6, r2, [r4]);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(env);
      r8[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r10[0];
      r6 = globalThis;
      r11 = H.globalValue("Symbol");
      r9 = r11.for;
      r6 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r9, r11, [r6]);
      if (!(r7 === r6)) {
        r7 = r10[0];
        r6 = r10[1];
      } else {
        r8 = make26273(r8);
        r9 = [];
        r0 = 0;
        r10[r0] = r8;
        r0 = 1;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F26265
  function make26265(env) {
    return H.capture(function fn26265(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = env;
      r2 = r2[0];
      r4 = r3.kind;
      r5 = "app";
      r0 = r4 === r5;
      if (r0) {
        r4 = r2.kind;
        r0 = r4 === r5;
      }
      if (r0) {
        r3 = r3.dismissKey;
        r2 = r2.dismissKey;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F26266
  function make26266(env) {
    return H.capture(function fn26266(arg1) {
      const get_kind = arg1.kind;
      return get_kind !== "app";
    }, env);
  }

  // F26267
  function make26267(env) {
    return H.capture(function fn26267(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "plugin";
    }, env);
  }

  // F26268
  function make26268(env) {
    return H.capture(function fn26268(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "feedback";
    }, env);
  }

  // F26269
  function make26269(env) {
    return H.capture(function fn26269(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = r3.kind;
      r1 = "feedback";
      r0 = r3;
      if (!(!(r2 === r1))) {
        r2 = env;
        r1 = {};
        r5 = r1;
        r4 = r3;
        r3 = H.spread(r5, r4);
        r2 = r2[0];
        H.own(r1, "count", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F26270
  function make26270(env) {
    return H.capture(function fn26270(arg1) {
      const get_kind = arg1.kind;
      return get_kind !== "feedback";
    }, env);
  }

  // F26271
  function make26271(env) {
    return H.capture(function fn26271(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F26272
  function make26272(env) {
    return H.capture(function fn26272(arg1) {
      const value = env[0];
      const get_has = value.has;
      const get_id = arg1.id;
      const value2 = Reflect.apply(get_has, value, [get_id]);
      return !value2;
    }, env);
  }

  // F26273 · t0
  function make26273(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[7];
      const get_add = value.add;
      const value2 = env[0];
      Reflect.apply(get_add, value, [value2]);
      const value3 = get_p[5];
      value2(value3);
      return make33649(env);
    }, env);
  }

  // F33649
  function make33649(env) {
    return H.capture(function fn33649() {
      const get_p = env.p;
      const value = get_p[7];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2258(void 0);
};
