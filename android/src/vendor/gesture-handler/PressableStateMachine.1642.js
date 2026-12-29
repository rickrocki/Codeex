// Metro 1642 · PressableStateMachine
module.exports = function(H) {
  // F1643
  function make1643(env) {
    return H.capture(function module1642(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = exports;
      r1 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r3 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r4, r5, [r2, r3, r1]);
      r0 = void 0;
      r2.PressableStateMachine = r0;
      r1 = make11616(r0); r3 = r1.prototype;
      r5 = r3;
      r4 = "setStates";
      r3 = make11617(r0);
      H.own(r5, r4, r3, false);
      r4 = "reset";
      r3 = make11618(r0);
      H.own(r5, r4, r3, false);
      r4 = "handleEvent";
      r3 = make11619(r0);
      H.own(r5, r4, r3, false);
      r2.PressableStateMachine = r1;
      return r0;
    }, env);
  }

  // F11616 · PressableStateMachine
  function make11616(env) {
    return H.capture(function PressableStateMachine() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      value.states = null;
      value.currentStepIndex = 0;
      value.eventPayload = null;
      return value;
    }, env);
  }

  // F11617 · setStates
  function make11617(env) {
    return H.capture(function setStates(arg1) {
      "use strict";
      this.states = arg1;
      return void 0;
    }, env);
  }

  // F11618 · reset
  function make11618(env) {
    return H.capture(function reset() {
      "use strict";
      this.currentStepIndex = 0;
      this.eventPayload = null;
      return void 0;
    }, env);
  }

  // F11619 · handleEvent
  function make11619(env) {
    return H.capture(function handleEvent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r2 = r3.states;
            if (r2) { block = 16; continue; }
            r1 = void 0;
            return r1;
          case 16:
            r5 = arg2;
            r2 = r5;
            if (r2) { block = 31; continue; }
            r2 = r3.eventPayload;
          case 31:
            r4 = arg1;
            r3.eventPayload = r2;
            r6 = r3.currentStepIndex;
            r2 = r3.states;
            r2 = r2.length;
            if (!(r6 < r2)) { block = 202; continue; }
            r6 = r3.states;
            r2 = r3.currentStepIndex;
            r2 = r6[r2];
            r2 = r2.eventName;
            if (r2 === r4) { block = 202; continue; }
            r6 = r3.states;
            r2 = r3.currentStepIndex;
            r2 = r6[r2];
            r2 = r2.optional;
            if (!r2) { block = 202; continue; }
          case 115:
            r2 = r3.currentStepIndex;
            r2 = H.inc(r2);
            r3.currentStepIndex = r2;
            r6 = r3.currentStepIndex;
            r2 = r3.states;
            r2 = r2.length;
            if (!(r6 < r2)) { block = 202; continue; }
            r6 = r3.states;
            r2 = r3.currentStepIndex;
            r2 = r6[r2];
            r2 = r2.eventName;
            if (r2 === r4) { block = 202; continue; }
            r6 = r3.states;
            r2 = r3.currentStepIndex;
            r2 = r6[r2];
            r2 = r2.optional;
            if (r2) { block = 115; continue; }
          case 202:
            r6 = r3.currentStepIndex;
            r2 = r3.states;
            r2 = r2.length;
            if (r6 >= r2) { block = 373; continue; }
            r6 = r3.states;
            r2 = r3.currentStepIndex;
            r7 = r6[r2];
            r2 = r7.eventName;
            if (!(r2 === r4)) { block = 335; continue; }
            r2 = r3.eventPayload;
            if (!r2) { block = 285; continue; }
            r2 = r7.callback;
            if (!r2) { block = 285; continue; }
            r6 = r7.callback;
            r2 = r3.eventPayload;
            r2 = Reflect.apply(r6, r7, [r2]);
          case 285:
            r2 = r3.currentStepIndex;
            r2 = H.inc(r2);
            r3.currentStepIndex = r2;
            r6 = r3.currentStepIndex;
            r2 = r3.states;
            r2 = r2.length;
            if (!(r6 === r2)) { block = 331; continue; }
            r2 = r3.reset;
            r2 = Reflect.apply(r2, r3, []);
          case 331:
            r1 = void 0;
            return r1;
          case 335:
            r2 = r3.currentStepIndex;
            r0 = 0;
            if (!(r2 > r0)) { block = 369; continue; }
            r2 = r3.reset;
            r2 = Reflect.apply(r2, r3, []);
            r2 = r3.handleEvent;
            r2 = Reflect.apply(r2, r3, [r4, r5]);
          case 369:
            r1 = void 0;
            return r1;
          case 373:
            r2 = r3.reset;
            r2 = Reflect.apply(r2, r3, []);
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  return make1643(void 0);
};
