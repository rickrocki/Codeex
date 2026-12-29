// Metro 2264 · useTopBubbleSlot
module.exports = function(H) {
  // F2265
  function make2265(env) {
    return H.capture(function module2264(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make15940(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useTopBubbleSlot = make15939(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F15939 · useTopBubbleSlot
  function make15939(env) {
    return H.capture(function useTopBubbleSlot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step, caught;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r8 = H.scope(env);
            r5 = arg1;
            r8[0] = r5;
            r7 = r1[0];
            r3 = r1[1];
            r0 = r3[1];
            r6 = void 0;
            r0 = Reflect.apply(r7, r6, [r0]);
            r2 = r0.c;
            r0 = 7;
            r4 = Reflect.apply(r2, r6, [r0]);
            r0 = r1[2];
            r9 = r0.useReducer;
            r1 = r1[3];
            r2 = 0;
            r9 = Reflect.apply(r9, r6, [r1, r2]);
            r10 = r9;
            r1 = H.begin(r10);
            r9 = r10;
            step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
            r9 = r1;
            r9 = r9 === r6;
            r11 = void 0;
            if (r9) { block = 117; continue; }
            step = H.next(r1); if (step) { r12 = step.value; } else { r1 = r12 = void 0; };
            r10 = r1;
            r10 = r10 === r6;
            r11 = void 0;
            r9 = r10;
            if (r10) { block = 117; continue; }
            r11 = r12;
            r9 = r10;
          case 117:
            r8[1] = r11;
            if (r9) { block = 130; continue; }
            r9 = r1;
            H.close(r9, false);
          case 130:
            r9 = r4[0];
            if (!(r9 === r5)) { block = 152; continue; }
            r9 = r4[1];
            if (!(r9 === r11)) { block = 152; continue; }
            r9 = r4[2];
            block = 178; continue;
          case 152:
            r8 = make26297(r8);
            r4[r2] = r5;
            r10 = 1;
            r4[r10] = r11;
            r10 = 2;
            r4[r10] = r8;
            r9 = r8;
          case 178:
            r8 = r4[3];
            if (!(r8 === r5)) { block = 192; continue; }
            r8 = r4[4];
            block = 217; continue;
          case 192:
            r10 = [];
            r10[0] = r5;
            r11 = 3;
            r4[r11] = r5;
            r11 = 4;
            r4[r11] = r10;
            r8 = r10;
          case 217:
            r0 = r0.useEffect;
            r0 = Reflect.apply(r0, r6, [r9, r8]);
            r0 = r4[5];
            if (!(r0 === r5)) { block = 242; continue; }
            r0 = r4[6];
            block = 284; continue;
          case 242:
            r2 = 0;
            if (!r5) { block = 267; continue; }
            r3 = r3[2];
            r3 = Reflect.apply(r7, r6, [r3]);
            r3 = r3.topBubbleOffset;
            r2 = Reflect.apply(r3, r6, [r5]);
          case 267:
            r3 = 5;
            r4[r3] = r5;
            r3 = 6;
            r4[r3] = r2;
            r0 = r2;
          case 284:
            return r0;
            r0 = caught;
            H.close(r1, true);
            throw r0;
        }
      }
    }, env);
  }

  // F15940 · _temp
  function make15940(env) {
    return H.capture(function _temp(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F26297 · t0
  function make26297(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r6 = r2[0];
      r0 = void 0;
      if (!(r6)) {
        return r0;
      }
      r1 = H.scope(env);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[2];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.registerTopBubble;
      r5 = Reflect.apply(r5, r0, [r6]);
      r3 = r3[2];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.subscribeTopBubbles;
      r2 = r2[1];
      r3 = Reflect.apply(r3, r0, [r2]);
      r1[0] = r3;
      r2 = Reflect.apply(r2, r0, []);
      r1 = make33663(r1);
      return r1;
    }, env);
  }

  // F33663
  function make33663(env) {
    return H.capture(function fn33663() {
      const value = env[0];
      value();
      const value2 = env.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[2];
      const value6 = value3(value5);
      const get_unregisterTopBubble = value6.unregisterTopBubble;
      const get_p = env.p;
      const value7 = get_p[0];
      get_unregisterTopBubble(value7);
      return void 0;
    }, env);
  }

  return make2265(void 0);
};
