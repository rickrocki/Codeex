// Metro 296 · Animation
module.exports = function(H) {
  // F297
  function make297(env) {
    return H.capture(function module296(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r7 = metroRequire;
      r3 = exports;
      r2 = dependencies;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r9, [r3, r6, r5]);
      r1 = void 0;
      r3.default = r1;
      r5 = r2[0];
      r8 = Reflect.apply(r7, r1, [r5]);
      r6 = r8.default;
      r5 = r2[1];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r4[0] = r5;
      r5 = r2[2];
      r8 = Reflect.apply(r7, r1, [r5]);
      r6 = r8.default;
      r5 = r2[3];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r4[1] = r5;
      r5 = r2[0];
      r6 = Reflect.apply(r7, r1, [r5]);
      r5 = r6.default;
      r2 = r2[4];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r5, r6, [r2]);
      r4[2] = r2;
      r0 = 1;
      r4[3] = r0;
      r2 = make4820(r4); r5 = r2.prototype;
      r6 = r5;
      r7 = "start";
      r5 = make4821(r1);
      H.own(r6, r7, r5, false);
      r7 = "stop";
      r5 = make4822(r4);
      H.own(r6, r7, r5, false);
      r7 = "__getNativeAnimationConfig";
      r5 = make4823(r1);
      H.own(r6, r7, r5, false);
      r7 = "__findAnimatedPropsNodes";
      r5 = make4824(r4);
      H.own(r6, r7, r5, false);
      r5 = "__startAnimationIfNative";
      r4 = make4825(r4);
      H.own(r6, r5, r4, false);
      r5 = "__notifyAnimationEnd";
      r4 = make4826(r1);
      H.own(r6, r5, r4, false);
      r5 = "__getDebugID";
      r4 = make4827(r1);
      H.own(r6, r5, r4, false);
      r3.default = r2;
      return r1;
    }, env);
  }

  // F4820 · Animation
  function make4820(env) {
    return H.capture(function Animation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = new.target;
      r3 = r3.prototype;
      r3 = H.objectOf(r3);
      r4 = arg1;
      r5 = env;
      r5 = r5[0];
      r6 = r5.default;
      r5 = r6.shouldUseNativeDriver;
      r5 = Reflect.apply(r5, r6, [r4]);
      r3._useNativeDriver = r5;
      r1 = false;
      r3.__active = r1;
      r5 = r4.isInteraction;
      r1 = null;
      if (!(!(r5 == r1))) {
        r6 = r3._useNativeDriver;
        r5 = !r6;
      }
      r3.__isInteraction = r5;
      r5 = r4.isLooping;
      r3.__isLooping = r5;
      r4 = r4.iterations;
      if (!(!(r4 == r1))) {
        r4 = 1;
      }
      r3.__iterations = r4;
      return r3;
    }, env);
  }

  // F4821 · start
  function make4821(env) {
    return H.capture(function start(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = this;
      r2 = r1._useNativeDriver;
      if (!(r2)) {
        r2 = arg5;
        r2 = r2.__isNative;
        r0 = true;
        if (!(!(r2 === r0))) {
          r2 = globalThis;
          r4 = H.globalValue("Error");
          r3 = void 0;
          r5 = "Attempting to run JS driven animation on animated node that has been moved to \"native\" earlier by starting an animation with `useNativeDriver: true`";
          r6 = r3;
          r2 = Reflect.construct(r4, [r5]);
          r2 = H.isObject(r2) ? r2 : r3;
          throw r2;
        }
      }
      r2 = arg3;
      r1._onEnd = r2;
      r0 = true;
      r1.__active = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4822 · stop
  function make4822(env) {
    return H.capture(function stop() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = this;
              r1 = r4._nativeID;
              r0 = null;
              if (r1 == r0) { block = 129; continue; }
              r1 = env;
              r6 = r4._nativeID;
              r0 = globalThis;
              r0 = H.globalValue("HermesInternal");
              r5 = r0.concat;
              r3 = ":stopAnimation";
              r0 = "";
              r3 = Reflect.apply(r5, r0, [r6, r3]);
              handler = 141;
              r0 = r1[0];
              r2 = r0;
              r5 = r0.default;
              r7 = r5.API;
              r5 = r7.setWaitingForIdentifier;
              r5 = Reflect.apply(r5, r7, [r3]);
              r0 = r0.default;
              r5 = r0.API;
              r0 = r5.stopAnimation;
              r0 = Reflect.apply(r0, r5, [r6]);
              handler = -1;
              r0 = r2;
              r0 = r0.default;
              r5 = r0.API;
              r0 = r5.unsetWaitingForIdentifier;
              r0 = Reflect.apply(r0, r5, [r3]);
            case 129:
              handler = -1;
              r0 = false;
              r4.__active = r0;
              r0 = void 0;
              return r0;
            case 141:
              handler = -1;
              r0 = caught;
              r1 = r1[0];
              r2 = r1;
              r1 = r1.default;
              r2 = r1.API;
              r1 = r2.unsetWaitingForIdentifier;
              r1 = Reflect.apply(r1, r2, [r3]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F4823 · __getNativeAnimationConfig
  function make4823(env) {
    return H.capture(function __getNativeAnimationConfig() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["This animation type cannot be offloaded to native"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F4824 · __findAnimatedPropsNodes
  function make4824(env) {
    return H.capture(function __findAnimatedPropsNodes(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = this;
              r2 = arg1;
              r0 = [];
              r1 = env;
              r1 = r1[2];
              r1 = r1.default;
              r1 = r2 instanceof r1;
              if (r1) { block = 114; continue; }
              r1 = r2.__getChildren;
              r1 = Reflect.apply(r1, r2, []);
              r5 = r1;
              r3 = H.begin(r5);
              r1 = void 0;
            case 47:
              handler = -1;
              r7 = r5;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r7 = r3;
              if (r7 === r1) { block = 112; continue; }
              handler = 105;
              r8 = r0.push;
              r7 = r6.__findAnimatedPropsNodes;
              r11 = Reflect.apply(r7, r6, [r9]);
              r7 = [];
              r12 = r7;
              r10 = 0;
              r9 = H.append(r12, r11, r10);
              r12 = r8;
              r11 = r7;
              r10 = r0;
              r7 = Reflect.apply(r12, r10, r11);
              block = 47; continue;
            case 105:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 112:
              handler = -1;
              return r0;
            case 114:
              handler = -1;
              r1 = r0.push;
              r1 = Reflect.apply(r1, r0, [r2]);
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

  // F4825 · __startAnimationIfNative
  function make4825(env) {
    return H.capture(function __startAnimationIfNative(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r0 = H.scope(env);
              r0[1] = r2;
              r8 = arg1;
              r0[0] = r8;
              r1 = r2._useNativeDriver;
              if (r1) { block = 30; continue; }
              r1 = false;
              return r1;
            case 30:
              handler = -1;
              r1 = env;
              r6 = r1[3];
              r3 = globalThis;
              r3 = H.globalValue("HermesInternal");
              r5 = r3.concat;
              r4 = ":startAnimation";
              r3 = "";
              r3 = Reflect.apply(r5, r3, [r6, r4]);
              r5 = r1[3];
              r4 = 1;
              r4 = r5 + r4;
              r1[3] = r4;
              r1 = r1[0];
              r4 = r1.default;
              r5 = r4.API;
              r4 = r5.setWaitingForIdentifier;
              r4 = Reflect.apply(r4, r5, [r3]);
              handler = 229;
              r4 = r2.__getNativeAnimationConfig;
              r7 = Reflect.apply(r4, r2, []);
              r5 = r8.__makeNative;
              r4 = r7.platformConfig;
              r4 = Reflect.apply(r5, r8, [r4]);
              r5 = r1.default;
              r4 = r5.generateNewAnimationId;
              r4 = Reflect.apply(r4, r5, []);
              r2._nativeID = r4;
              r4 = r1.default;
              r6 = r4.API;
              r5 = r6.startAnimatingNode;
              r12 = r2._nativeID;
              r2 = r8.__getNativeTag;
              r11 = Reflect.apply(r2, r8, []);
              r9 = make19628(r0);
              r13 = r6;
              r10 = r7;
              r0 = Reflect.apply(r5, r13, [r12, r11, r10, r9]);
              handler = -1;
              r0 = r1.default;
              r2 = r0.API;
              r0 = r2.unsetWaitingForIdentifier;
              r0 = Reflect.apply(r0, r2, [r3]);
              r0 = true;
              return r0;
            case 229:
              handler = 233;
              r0 = caught;
              throw r0;
            case 233:
              handler = -1;
              r0 = caught;
              r1 = r1.default;
              r2 = r1.API;
              r1 = r2.unsetWaitingForIdentifier;
              r1 = Reflect.apply(r1, r2, [r3]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F4826 · __notifyAnimationEnd
  function make4826(env) {
    return H.capture(function __notifyAnimationEnd(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r2 = r3._onEnd;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r3._onEnd = r0;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4827 · __getDebugID
  function make4827(env) {
    return H.capture(function __getDebugID() {
      "use strict";
      return void 0;
    }, env);
  }

  // F19628
  function make19628(env) {
    return H.capture(function fn19628(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r8 = arg1;
      r7 = r8.value;
      r6 = r8.offset;
      r2 = env.p;
      r4 = r2[1];
      r2 = r4.animatedShouldSyncValueBeforeStartCallback;
      r2 = Reflect.apply(r2, r4, []);
      if (r2) {
        r0 = null;
        if (!(r7 == r0)) {
          r5 = r1[0];
          r3 = r5.__onAnimatedValueUpdateReceived;
          r3 = Reflect.apply(r3, r5, [r7, r6]);
        }
      }
      r3 = r1[1];
      r5 = r3.__notifyAnimationEnd;
      r5 = Reflect.apply(r5, r3, [r8]);
      r0 = null;
      if (!(r7 == r0)) {
        if (!(r2)) {
          r5 = r1[0];
          r2 = r5.__onAnimatedValueUpdateReceived;
          r2 = Reflect.apply(r2, r5, [r7, r6]);
        }
        r2 = r4.cxxNativeAnimatedEnabled;
        r2 = Reflect.apply(r2, r4, []);
        if (!(r2)) {
          r2 = r3.__isLooping;
          r0 = true;
          if (!(!(r2 === r0))) {
            r0 = void 0;
            return r0;
          }
        }
        r2 = r3.__findAnimatedPropsNodes;
        r1 = r1[0];
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r3.forEach;
        r0 = void 0;
        r1 = make30507(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30507
  function make30507(env) {
    return H.capture(function fn30507(arg1) {
      "use strict";
      const get_update = arg1.update;
      return Reflect.apply(get_update, arg1, []);
    }, env);
  }

  return make297(void 0);
};
