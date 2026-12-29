// Metro 2265 · registerTopBubble
module.exports = function(H) {
  // F2266
  function make2266(env) {
    return H.capture(function module2265(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[5] = make15941(scope);
      scope[6] = make15942(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TOP_BUBBLE_FALLBACK_HEIGHT = void 0;
      exports.TOP_BUBBLE_GAP = void 0;
      exports.registerTopBubble = make15944(scope);
      exports.setTopBubbleHeight = make15946(scope);
      exports.subscribeTopBubbles = make15947(scope);
      exports.topBubbleOffset = make15943(scope);
      exports.unregisterTopBubble = make15945(scope);
      exports.TOP_BUBBLE_GAP = 8;
      scope[0] = 8;
      exports.TOP_BUBBLE_FALLBACK_HEIGHT = 34;
      scope[1] = 34;
      const value2 = [];
      scope[2] = value2;
      scope[3] = 1;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F15941 · emit
  function make15941(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F15942 · find
  function make15942(env) {
    return H.capture(function find(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[2];
      const get_find = value.find;
      const value2 = make26298(scope);
      return Reflect.apply(get_find, value, [value2]);
    }, env);
  }

  // F15943 · topBubbleOffset
  function make15943(env) {
    return H.capture(function topBubbleOffset(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r4 = void 0;
              r0 = void 0;
              r5 = void 0;
              r2 = r6[6];
              r1 = arg1;
              r3 = Reflect.apply(r2, r4, [r1]);
              r1 = 0;
              if (r3) { block = 28; continue; }
              return r1;
            case 28:
              handler = -1;
              r0 = 0;
              r7 = r6[2];
              r1 = r7;
              r2 = H.begin(r1);
            case 40:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 110; continue; }
              handler = 103;
              r5 = r7;
              r8 = r7.seq;
              r7 = r3.seq;
              if (!(r8 > r7)) { block = 101; continue; }
              r8 = r0;
              r7 = r5;
              r9 = r7.height;
              if (r9) { block = 89; continue; }
              r9 = r6[1];
            case 89:
              handler = 103;
              r7 = r6[0];
              r7 = r9 + r7;
              r0 = r8 + r7;
            case 101:
              handler = 103;
              block = 40; continue;
            case 103:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 110:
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

  // F15944 · registerTopBubble
  function make15944(env) {
    return H.capture(function registerTopBubble(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r6 = arg1;
      r4 = H.scope(null);
      r4[0] = r6;
      r7 = r3[2];
      r5 = r7.find;
      r4 = make26298(r4);
      r4 = Reflect.apply(r5, r7, [r4]);
      if (!(r4)) {
        r9 = r3[2];
        r4 = [];
        r8 = 0;
        r10 = r4;
        r0 = H.append(r10, r9, r8);
        r5 = {id: null, height: 0, seq: null};
        r5.id = r6;
        r6 = r3[3];
        r6 = H.numeric(r6);
        r7 = H.inc(r6);
        r3[3] = r7;
        r5.seq = r6;
        H.own(r4, r0, r5, true);
        r3[2] = r4;
        r3 = r3[5];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15945 · unregisterTopBubble
  function make15945(env) {
    return H.capture(function unregisterTopBubble(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = H.scope(null);
      r5 = arg1;
      r3[0] = r5;
      r4 = H.scope(null);
      r4[0] = r5;
      r6 = r2[2];
      r5 = r6.find;
      r4 = make26298(r4);
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r5 = r2[2];
      r4 = r5.filter;
      r3 = make26299(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2[2] = r3;
      r2 = r2[5];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F15946 · setTopBubbleHeight
  function make15946(env) {
    return H.capture(function setTopBubbleHeight(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(null);
      r6 = arg1;
      r3[0] = r6;
      r5 = arg2;
      r3[1] = r5;
      r4 = H.scope(null);
      r4[0] = r6;
      r7 = r2[2];
      r6 = r7.find;
      r4 = make26298(r4);
      r4 = Reflect.apply(r6, r7, [r4]);
      if (r4) {
        r4 = r4.height;
        if (!(r4 === r5)) {
          r5 = r2[2];
          r4 = r5.map;
          r3 = make26300(r3);
          r3 = Reflect.apply(r4, r5, [r3]);
          r2[2] = r3;
          r2 = r2[5];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, []);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15947 · subscribeTopBubbles
  function make15947(env) {
    return H.capture(function subscribeTopBubbles(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26301(scope);
    }, env);
  }

  // F26298
  function make26298(env) {
    return H.capture(function fn26298(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F26299
  function make26299(env) {
    return H.capture(function fn26299(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F26300
  function make26300(env) {
    return H.capture(function fn26300(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.id;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[1];
        H.own(r1, "height", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F26301
  function make26301(env) {
    return H.capture(function fn26301() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2266(void 0);
};
