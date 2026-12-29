// Metro 2199 · activeChatPageTimerCount
module.exports = function(H) {
  // F2200
  function make2200(env) {
    return H.capture(function module2199(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.activeChatPageTimerCount = make15546(scope);
      exports.activeChatPageTimers = make15547(scope);
      exports.chatPageGateState = make15541(scope);
      exports.currentAppActive = make15544(scope);
      exports.noteChatPageGate = make15542(scope);
      exports.resetChatPageGate = make15548(scope);
      exports.subscribeChatPageGate = make15543(scope);
      exports.trackChatPageTimer = make15545(scope);
      const value2 = {appActive: true};
      scope[0] = value2;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[2] = value6;
      return void 0;
    }, env);
  }

  // F15541 · chatPageGateState
  function make15541(env) {
    return H.capture(function chatPageGateState() {
      return env[0];
    }, env);
  }

  // F15542 · noteChatPageGate
  function make15542(env) {
    return H.capture(function noteChatPageGate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r2 = r1.appActive;
              r1 = null;
              if (!(r2 == r1)) { block = 28; continue; }
              r1 = r0[0];
              r2 = r1.appActive;
            case 28:
              handler = -1;
              r1 = r0[0];
              r3 = r1.appActive;
              if (r2 === r3) { block = 102; continue; }
              r1.appActive = r2;
              r6 = r0[1];
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 73:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 100; continue; }
              handler = 93;
              r3 = Reflect.apply(r3, r0, []);
              block = 73; continue;
            case 93:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 100:
              handler = -1;
              return r0;
            case 102:
              handler = -1;
              r0 = void 0;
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

  // F15543 · subscribeChatPageGate
  function make15543(env) {
    return H.capture(function subscribeChatPageGate(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26062(scope);
    }, env);
  }

  // F15544 · currentAppActive
  function make15544(env) {
    return H.capture(function currentAppActive() {
      const value = env[0];
      return value.appActive;
    }, env);
  }

  // F15545 · trackChatPageTimer
  function make15545(env) {
    return H.capture(function trackChatPageTimer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = H.scope(env);
      r6 = arg1;
      r2[0] = r6;
      r3 = env;
      r5 = r3[2];
      r4 = r5.set;
      r3 = r5.get;
      r3 = Reflect.apply(r3, r5, [r6]);
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r0 = 1;
      r3 = r3 + r0;
      r3 = Reflect.apply(r4, r5, [r6, r3]);
      r2 = make26063(r2);
      return r2;
    }, env);
  }

  // F15546 · activeChatPageTimerCount
  function make15546(env) {
    return H.capture(function activeChatPageTimerCount() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = 0;
              r1 = env;
              r2 = r1[2];
              r1 = r2.values;
              r1 = Reflect.apply(r1, r2, []);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 26:
              handler = -1;
              r4 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r1) { block = 56; continue; }
              handler = 49;
              r4 = r0;
              r0 = r4 + r5;
              block = 26; continue;
            case 49:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 56:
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

  // F15547 · activeChatPageTimers
  function make15547(env) {
    return H.capture(function activeChatPageTimers() {
      const global_Object = H.globalValue("Object");
      const get_fromEntries = global_Object.fromEntries;
      const value = env[2];
      return Reflect.apply(get_fromEntries, global_Object, [value]);
    }, env);
  }

  // F15548 · resetChatPageGate
  function make15548(env) {
    return H.capture(function resetChatPageGate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[0];
              r1 = true;
              r2.appActive = r1;
              r2 = r0[2];
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
              r6 = r0[1];
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 54:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 81; continue; }
              handler = 74;
              r3 = Reflect.apply(r3, r0, []);
              block = 54; continue;
            case 74:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 81:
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

  // F26062
  function make26062(env) {
    return H.capture(function fn26062() {
      const get_p = env.p;
      const value = get_p[1];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26063
  function make26063(env) {
    return H.capture(function fn26063() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env.p;
      r5 = r3[2];
      r3 = r5.get;
      r4 = env;
      r4 = r4[0];
      r3 = Reflect.apply(r3, r5, [r4]);
      r2 = null;
      if (!(!(r3 == r2))) {
        r3 = 0;
      }
      r0 = 1;
      r0 = r3 - r0;
      r1 = 0;
      if (!(r1 < r0)) {
        r3 = r5.delete;
        r3 = Reflect.apply(r3, r5, [r4]);
      } else {
        r3 = r5.set;
        r3 = Reflect.apply(r3, r5, [r4, r0]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  return make2200(void 0);
};
