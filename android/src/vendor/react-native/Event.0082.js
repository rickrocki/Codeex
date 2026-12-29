// Metro 82 · Event
module.exports = function(H) {
  // F83
  function make83(env) {
    return H.capture(function module82(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = H.scope(env);
      r3 = metroRequire;
      r6[0] = r3;
      r5 = exports;
      r1 = dependencies;
      r6[1] = r1;
      r4 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r5, r7, r2]);
      r0 = void 0;
      r5.default = r0;
      r6[2] = r0;
      r2 = make3828(r6); r7 = r2.prototype;
      r9 = r7;
      r7 = r1[0];
      r7 = Reflect.apply(r3, r0, [r7]);
      r7 = r7.COMPOSED_PATH_KEY;
      r7 = H.keyOf(r7);
      r6[3] = r7;
      r7 = r1[0];
      r7 = Reflect.apply(r3, r0, [r7]);
      r7 = r7.CURRENT_TARGET_KEY;
      r7 = H.keyOf(r7);
      r6[4] = r7;
      r7 = r1[0];
      r7 = Reflect.apply(r3, r0, [r7]);
      r7 = r7.EVENT_PHASE_KEY;
      r7 = H.keyOf(r7);
      r6[5] = r7;
      r7 = r1[0];
      r7 = Reflect.apply(r3, r0, [r7]);
      r7 = r7.IN_PASSIVE_LISTENER_FLAG_KEY;
      r7 = H.keyOf(r7);
      r6[6] = r7;
      r7 = r1[0];
      r7 = Reflect.apply(r3, r0, [r7]);
      r7 = r7.IS_TRUSTED_KEY;
      r7 = H.keyOf(r7);
      r6[7] = r7;
      r7 = r1[0];
      r7 = Reflect.apply(r3, r0, [r7]);
      r7 = r7.STOP_IMMEDIATE_PROPAGATION_FLAG_KEY;
      r7 = H.keyOf(r7);
      r6[8] = r7;
      r7 = r1[0];
      r7 = Reflect.apply(r3, r0, [r7]);
      r7 = r7.STOP_PROPAGATION_FLAG_KEY;
      r7 = H.keyOf(r7);
      r6[9] = r7;
      r7 = r1[0];
      r7 = Reflect.apply(r3, r0, [r7]);
      r7 = r7.TARGET_KEY;
      r7 = H.keyOf(r7);
      r6[10] = r7;
      r8 = "bubbles";
      r7 = make3829(r0);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "cancelable";
      r7 = make3830(r0);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "cancelBubble";
      r7 = make3831(r6);
      H.accessors(r9, r8, r7, r0, false);
      r7 = make3832(r6);
      H.accessors(r9, r8, r0, r7, false);
      r8 = "composed";
      r7 = make3833(r0);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "rnIsDirect";
      r7 = make3834(r0);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "currentTarget";
      r7 = make3835(r6);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "defaultPrevented";
      r7 = make3836(r0);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "eventPhase";
      r7 = make3837(r6);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "isTrusted";
      r7 = make3838(r6);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "target";
      r7 = make3839(r6);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "timeStamp";
      r7 = make3840(r0);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "type";
      r7 = make3841(r0);
      H.accessors(r9, r8, r7, r0, false);
      r8 = "composedPath";
      r7 = make3842(r6);
      H.own(r9, r8, r7, false);
      r8 = "preventDefault";
      r7 = make3843(r6);
      H.own(r9, r8, r7, false);
      r8 = "stopImmediatePropagation";
      r7 = make3844(r6);
      H.own(r9, r8, r7, false);
      r8 = "stopPropagation";
      r7 = make3845(r6);
      H.own(r9, r8, r7, false);
      r6[2] = r2;
      r5.default = r2;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r9 = "NONE";
      r5 = {enumerable: true, value: 0};
      r5 = Reflect.apply(r6, r7, [r2, r9, r5]);
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = r2.prototype;
      r5 = {enumerable: true, value: 0};
      r5 = Reflect.apply(r7, r8, [r6, r9, r5]);
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r9 = "CAPTURING_PHASE";
      r5 = {enumerable: true, value: 1};
      r5 = Reflect.apply(r6, r7, [r2, r9, r5]);
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = r2.prototype;
      r5 = {enumerable: true, value: 1};
      r5 = Reflect.apply(r7, r8, [r6, r9, r5]);
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r9 = "AT_TARGET";
      r5 = {enumerable: true, value: 2};
      r5 = Reflect.apply(r6, r7, [r2, r9, r5]);
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = r2.prototype;
      r5 = {enumerable: true, value: 2};
      r5 = Reflect.apply(r7, r8, [r6, r9, r5]);
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r8 = "BUBBLING_PHASE";
      r5 = {enumerable: true, value: 3};
      r5 = Reflect.apply(r6, r7, [r2, r8, r5]);
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = r2.prototype;
      r4 = {enumerable: true, value: 3};
      r4 = Reflect.apply(r6, r7, [r5, r8, r4]);
      r1 = r1[1];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.setPlatformObject;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F3828 · Event
  function make3828(env) {
    return H.capture(function Event(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = void 0;
            r4 = void 0;
            r7 = env;
            r5 = new.target;
            r5 = r5.prototype;
            r5 = Object.setPrototypeOf({_defaultPrevented: false}, r5);
            r8 = r7[3];
            r6 = [];
            H.own(r5, r8, r6, true);
            r6 = r7[4];
            r2 = null;
            H.own(r5, r6, r2, true);
            r8 = r7[5];
            r6 = r7[2];
            r6 = r6.NONE;
            H.own(r5, r8, r6, true);
            r6 = r7[6];
            r3 = false;
            H.own(r5, r6, r3, true);
            r6 = r7[7];
            H.own(r5, r6, r3, true);
            r6 = r7[8];
            H.own(r5, r6, r3, true);
            r6 = r7[9];
            H.own(r5, r6, r3, true);
            r6 = r7[10];
            H.own(r5, r6, r2, true);
            r4 = arguments.length;
            r0 = 1;
            if (r4 < r0) { block = 442; continue; }
            r8 = arg2;
            if (r8 == r2) { block = 151; continue; }
            if (typeof r8 === "object") { block = 151; continue; }
            if (!(typeof r8 === "function")) { block = 411; continue; }
          case 151:
            r9 = arg1;
            r4 = globalThis;
            r6 = H.globalValue("String");
            r6 = Reflect.apply(r6, r1, [r9]);
            r5._type = r6;
            r9 = H.globalValue("Boolean");
            r3 = r8 == r2;
            r6 = void 0;
            if (r3) { block = 194; continue; }
            r6 = r8.bubbles;
          case 194:
            r6 = Reflect.apply(r9, r1, [r6]);
            r5._bubbles = r6;
            r9 = H.globalValue("Boolean");
            r3 = r8 == r2;
            r6 = void 0;
            if (r3) { block = 226; continue; }
            r6 = r8.cancelable;
          case 226:
            r6 = Reflect.apply(r9, r1, [r6]);
            r5._cancelable = r6;
            r9 = H.globalValue("Boolean");
            r3 = r8 == r2;
            r6 = void 0;
            if (r3) { block = 258; continue; }
            r6 = r8.composed;
          case 258:
            r6 = Reflect.apply(r9, r1, [r6]);
            r5._composed = r6;
            r9 = H.globalValue("Boolean");
            r3 = r8 == r2;
            r6 = void 0;
            if (r3) { block = 290; continue; }
            r6 = r8.rnIsDirect;
          case 290:
            r6 = Reflect.apply(r9, r1, [r6]);
            r5._rnIsDirect = r6;
            r6 = r5._rnIsDirect;
            if (!r6) { block = 319; continue; }
            r6 = r5._bubbles;
            if (r6) { block = 382; continue; }
          case 319:
            r2 = r8 == r2;
            r6 = void 0;
            if (r2) { block = 355; continue; }
            r9 = r7[0];
            r7 = r7[1];
            r7 = r7[0];
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r7.EVENT_INIT_TIMESTAMP_KEY;
            r6 = r8[r7];
          case 355:
            if (!(r6 === r1)) { block = 374; continue; }
            r8 = H.globalValue("performance");
            r7 = r8.now;
            r6 = Reflect.apply(r7, r8, []);
          case 374:
            r5._timeStamp = r6;
            return r5;
          case 382:
            r6 = H.globalValue("TypeError");
            r5 = void 0;
            r11 = "Failed to construct 'Event': 'rnIsDirect' cannot be true when 'bubbles' is also true.";
            r12 = r5;
            r4 = Reflect.construct(r6, [r11]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 411:
            r4 = globalThis;
            r6 = H.globalValue("TypeError");
            r5 = void 0;
            r11 = "Failed to construct 'Event': The provided value is not of type 'EventInit'.";
            r12 = r5;
            r4 = Reflect.construct(r6, [r11]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 442:
            r4 = globalThis;
            r6 = H.globalValue("TypeError");
            r5 = void 0;
            r11 = "Failed to construct 'Event': 1 argument required, but only 0 present.";
            r12 = r5;
            r4 = Reflect.construct(r6, [r11]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F3829 · get bubbles
  function make3829(env) {
    return H.capture(function fn3829() {
      "use strict";
      return this._bubbles;
    }, env);
  }

  // F3830 · get cancelable
  function make3830(env) {
    return H.capture(function fn3830() {
      "use strict";
      return this._cancelable;
    }, env);
  }

  // F3831 · get cancelBubble
  function make3831(env) {
    return H.capture(function fn3831() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getStopPropagationFlag = value4.getStopPropagationFlag;
      return get_getStopPropagationFlag(this);
    }, env);
  }

  // F3832 · set cancelBubble
  function make3832(env) {
    return H.capture(function fn3832(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (r2) {
        r3 = this;
        r2 = env;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.setStopPropagationFlag;
        r1 = true;
        r2 = Reflect.apply(r2, r0, [r3, r1]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F3833 · get composed
  function make3833(env) {
    return H.capture(function fn3833() {
      "use strict";
      return this._composed;
    }, env);
  }

  // F3834 · get rnIsDirect
  function make3834(env) {
    return H.capture(function fn3834() {
      "use strict";
      return this._rnIsDirect;
    }, env);
  }

  // F3835 · get currentTarget
  function make3835(env) {
    return H.capture(function fn3835() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getCurrentTarget = value4.getCurrentTarget;
      return get_getCurrentTarget(this);
    }, env);
  }

  // F3836 · get defaultPrevented
  function make3836(env) {
    return H.capture(function fn3836() {
      "use strict";
      return this._defaultPrevented;
    }, env);
  }

  // F3837 · get eventPhase
  function make3837(env) {
    return H.capture(function fn3837() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getEventPhase = value4.getEventPhase;
      return get_getEventPhase(this);
    }, env);
  }

  // F3838 · get isTrusted
  function make3838(env) {
    return H.capture(function fn3838() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getIsTrusted = value4.getIsTrusted;
      return get_getIsTrusted(this);
    }, env);
  }

  // F3839 · get target
  function make3839(env) {
    return H.capture(function fn3839() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getTarget = value4.getTarget;
      return get_getTarget(this);
    }, env);
  }

  // F3840 · get timeStamp
  function make3840(env) {
    return H.capture(function fn3840() {
      "use strict";
      return this._timeStamp;
    }, env);
  }

  // F3841 · get type
  function make3841(env) {
    return H.capture(function fn3841() {
      "use strict";
      return this._type;
    }, env);
  }

  // F3842 · composedPath
  function make3842(env) {
    return H.capture(function composedPath() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getComposedPath = value4.getComposedPath;
      const value5 = get_getComposedPath(this);
      const get_slice = value5.slice;
      return Reflect.apply(get_slice, value5, []);
    }, env);
  }

  // F3843 · preventDefault
  function make3843(env) {
    return H.capture(function preventDefault() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2._cancelable;
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r3 = env;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.getInPassiveListenerFlag;
      r3 = Reflect.apply(r3, r0, [r2]);
      if (!(r3)) {
        r1 = true;
        r2._defaultPrevented = r1;
        return r0;
      }
      return r0;
    }, env);
  }

  // F3844 · stopImmediatePropagation
  function make3844(env) {
    return H.capture(function stopImmediatePropagation() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_setStopPropagationFlag = value4.setStopPropagationFlag;
      get_setStopPropagationFlag(this, true);
      const value5 = value2[0];
      const value6 = value(value5);
      const get_setStopImmediatePropagationFlag = value6.setStopImmediatePropagationFlag;
      get_setStopImmediatePropagationFlag(this, true);
      return void 0;
    }, env);
  }

  // F3845 · stopPropagation
  function make3845(env) {
    return H.capture(function stopPropagation() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_setStopPropagationFlag = value4.setStopPropagationFlag;
      get_setStopPropagationFlag(this, true);
      return void 0;
    }, env);
  }

  return make83(void 0);
};
