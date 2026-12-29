// Metro 851 · AnimationCallbacks
module.exports = function(H) {
  // F852
  function make852(env) {
    return H.capture(function module851(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = H.scope(env);
      r4 = metroRequire;
      r3[0] = r4;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r2, r6, r5]);
      r0 = void 0;
      r2.default = r0;
      r5 = make7258(r3);
      r3[2] = r5;
      r5 = make7259(r3);
      r3[3] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.CSSCallbackStore;
      r5 = H.derived(make7260(r3), r5); r6 = r5.prototype;
      r10 = r6;
      r8 = "getMask";
      r6 = make7261(r0);
      H.own(r10, r8, r6, false);
      r7 = "handleEvent";
      r6 = make7262(r3);
      H.own(r10, r7, r6, false);
      r6 = "onPresenceChanged";
      r9 = make7263(r3);
      H.own(r10, r6, r9, false);
      r3[6] = r5;
      r3[4] = r5;
      r1 = r1[1];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.CSSCallbackStore;
      r1 = H.derived(make7264(r3), r1); r4 = r1.prototype;
      r5 = r4;
      r4 = make7265(r0);
      H.own(r5, r8, r4, false);
      r4 = make7266(r3);
      H.own(r5, r7, r4, false);
      r4 = make7267(r3);
      H.own(r5, r6, r4, false);
      r3[7] = r1;
      r3[5] = r1;
      r1 = make7268(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "getAnimationEventMask";
      r4 = make7269(r0);
      H.own(r5, r6, r4, false);
      r6 = "getTransitionEventMask";
      r4 = make7270(r0);
      H.own(r5, r6, r4, false);
      r6 = "syncAnimationCallbacks";
      r4 = make7271(r0);
      H.own(r5, r6, r4, false);
      r6 = "syncTransitionCallbacks";
      r4 = make7272(r0);
      H.own(r5, r6, r4, false);
      r6 = "detach";
      r4 = make7273(r0);
      H.own(r5, r6, r4, false);
      r6 = "retire";
      r4 = make7274(r3);
      H.own(r5, r6, r4, false);
      r6 = "handleCSSEvent";
      r4 = make7275(r3);
      H.own(r5, r6, r4, false);
      r4 = "updateRegistration";
      r3 = make7276(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7258 · isAnimationEvent
  function make7258(env) {
    return H.capture(function isAnimationEvent(arg1) {
      "use strict";
    }, env);
  }

  // F7259 · isTransitionEvent
  function make7259(env) {
    return H.capture(function isTransitionEvent(arg1) {
      "use strict";
    }, env);
  }

  // F7260 · AnimationCallbacks
  function make7260(env) {
    return H.capture(function AnimationCallbacks(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[6];
      const value2 = H.proto(value);
      const global_Object = H.globalValue("Object");
      const get_values = global_Object.values;
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[0];
      const value6 = value3(value5);
      const get_ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE = value6.ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE;
      const value7 = Reflect.apply(get_values, global_Object, [get_ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE]);
      const value8 = Reflect.construct(value2, [value7], get_target);
      const value9 = H.isObject(value8) ? value8 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      H.own(value9, "eventMask", 0);
      value9.onMaskChange = arg1;
      return value9;
    }, env);
  }

  // F7261 · getMask
  function make7261(env) {
    return H.capture(function getMask() {
      "use strict";
      return this.eventMask;
    }, env);
  }

  // F7262 · handleEvent
  function make7262(env) {
    return H.capture(function handleEvent(arg1) {
      "use strict";
      const get_invoke = this.invoke;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE = value4.ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE;
      const get_type = arg1.type;
      const value5 = get_ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE[get_type];
      const value6 = {animationName: null, elapsedTime: null};
      const get_name = arg1.name;
      value6.animationName = get_name;
      const get_elapsedTime = arg1.elapsedTime;
      value6.elapsedTime = get_elapsedTime;
      Reflect.apply(get_invoke, this, [value5, value6]);
      return void 0;
    }, env);
  }

  // F7263 · onPresenceChanged
  function make7263(env) {
    return H.capture(function onPresenceChanged(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getAnimationEventMaskFromProps = value4.getAnimationEventMaskFromProps;
      const value5 = get_getAnimationEventMaskFromProps(arg1);
      this.eventMask = value5;
      const get_onMaskChange = this.onMaskChange;
      Reflect.apply(get_onMaskChange, this, []);
      return void 0;
    }, env);
  }

  // F7264 · TransitionCallbacks
  function make7264(env) {
    return H.capture(function TransitionCallbacks(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[7];
      const value2 = H.proto(value);
      const global_Object = H.globalValue("Object");
      const get_values = global_Object.values;
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[0];
      const value6 = value3(value5);
      const get_TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE = value6.TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE;
      const value7 = Reflect.apply(get_values, global_Object, [get_TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE]);
      const value8 = Reflect.construct(value2, [value7], get_target);
      const value9 = H.isObject(value8) ? value8 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      H.own(value9, "eventMask", 0);
      value9.onMaskChange = arg1;
      return value9;
    }, env);
  }

  // F7265 · getMask
  function make7265(env) {
    return H.capture(function getMask() {
      "use strict";
      return this.eventMask;
    }, env);
  }

  // F7266 · handleEvent
  function make7266(env) {
    return H.capture(function handleEvent(arg1) {
      "use strict";
      const get_invoke = this.invoke;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE = value4.TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE;
      const get_type = arg1.type;
      const value5 = get_TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE[get_type];
      const value6 = {propertyName: null, elapsedTime: null};
      const get_name = arg1.name;
      value6.propertyName = get_name;
      const get_elapsedTime = arg1.elapsedTime;
      value6.elapsedTime = get_elapsedTime;
      Reflect.apply(get_invoke, this, [value5, value6]);
      return void 0;
    }, env);
  }

  // F7267 · onPresenceChanged
  function make7267(env) {
    return H.capture(function onPresenceChanged(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_getTransitionEventMaskFromProps = value4.getTransitionEventMaskFromProps;
      const value5 = get_getTransitionEventMaskFromProps(arg1);
      this.eventMask = value5;
      const get_onMaskChange = this.onMaskChange;
      Reflect.apply(get_onMaskChange, this, []);
      return void 0;
    }, env);
  }

  // F7268 · CSSCallbacksManager
  function make7268(env) {
    return H.capture(function CSSCallbacksManager(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r3 = H.scope(null);
      r2 = new.target;
      r2 = r2.prototype;
      r2 = H.objectOf(r2);
      r3[0] = r2;
      r4 = arg1;
      r2.viewTag = r4;
      r11 = r7[4];
      r4 = void 0;
      if (!(typeof r11 === "function")) {
        r13 = "Trying to call a non-function";
        r4 = H.invalid(r13);
      }
      r4 = make20880(r3);
      r3 = r7[6];
      r9 = H.proto(r3);
      r6 = globalThis;
      r12 = H.globalValue("Object");
      r8 = r12.values;
      r10 = r7[0];
      r3 = r7[1];
      r5 = r3[0];
      r1 = void 0;
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = r5.ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE;
      r13 = Reflect.apply(r8, r12, [r5]);
      r8 = void 0;
      r14 = r8;
      r5 = Reflect.construct(r9, [r13], r11);
      r8 = H.isObject(r5) ? r5 : r8;
      r5 = H.EMPTY;
      if (r5 !== H.EMPTY) H.invalid('Repeated super call');
      r0 = 0;
      H.own(r8, "eventMask", r0);
      r8.onMaskChange = r4;
      r2.animationCallbacks = r8;
      r8 = r7[5];
      r9 = void 0;
      if (!(typeof r8 === "function")) {
        r13 = "Trying to call a non-function";
        r9 = H.invalid(r13);
      }
      r7 = r7[7];
      r7 = H.proto(r7);
      r9 = H.globalValue("Object");
      r6 = r9.values;
      r3 = r3[0];
      r3 = Reflect.apply(r10, r1, [r3]);
      r3 = r3.TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE;
      r13 = Reflect.apply(r6, r9, [r3]);
      r6 = void 0;
      r14 = r6;
      r3 = Reflect.construct(r7, [r13], r8);
      r3 = H.isObject(r3) ? r3 : r6;
      if (r5 !== H.EMPTY) H.invalid('Repeated super call');
      H.own(r3, "eventMask", r0);
      r3.onMaskChange = r4;
      r2.transitionCallbacks = r3;
      return r2;
    }, env);
  }

  // F7269 · getAnimationEventMask
  function make7269(env) {
    return H.capture(function getAnimationEventMask() {
      "use strict";
      const get_animationCallbacks = this.animationCallbacks;
      const get_getMask = get_animationCallbacks.getMask;
      return Reflect.apply(get_getMask, get_animationCallbacks, []);
    }, env);
  }

  // F7270 · getTransitionEventMask
  function make7270(env) {
    return H.capture(function getTransitionEventMask() {
      "use strict";
      const get_transitionCallbacks = this.transitionCallbacks;
      const get_getMask = get_transitionCallbacks.getMask;
      return Reflect.apply(get_getMask, get_transitionCallbacks, []);
    }, env);
  }

  // F7271 · syncAnimationCallbacks
  function make7271(env) {
    return H.capture(function syncAnimationCallbacks(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = this;
      r2 = r1.animationCallbacks;
      r1 = r2.sync;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = {};
      }
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7272 · syncTransitionCallbacks
  function make7272(env) {
    return H.capture(function syncTransitionCallbacks(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = this;
      r2 = r1.transitionCallbacks;
      r1 = r2.sync;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = {};
      }
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7273 · detach
  function make7273(env) {
    return H.capture(function detach() {
      "use strict";
      const get_animationCallbacks = this.animationCallbacks;
      const get_detach = get_animationCallbacks.detach;
      Reflect.apply(get_detach, get_animationCallbacks, []);
      const get_transitionCallbacks = this.transitionCallbacks;
      const get_detach2 = get_transitionCallbacks.detach;
      Reflect.apply(get_detach2, get_transitionCallbacks, []);
      return void 0;
    }, env);
  }

  // F7274 · retire
  function make7274(env) {
    return H.capture(function retire() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = this;
      r2 = r5.viewTag;
      r0 = -1;
      if (!(r2 === r0)) {
        r2 = env;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r2]);
        r4 = r2.cssCallbacksRegistry;
        r3 = r4.retire;
        r2 = r5.viewTag;
        r2 = Reflect.apply(r3, r4, [r2, r5]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F7275 · handleCSSEvent
  function make7275(env) {
    return H.capture(function handleCSSEvent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r2 = r5[2];
            if (typeof r2 === "function") { block = 25; continue; }
            r9 = "Trying to call a non-function";
            r2 = H.invalid(r9);
          case 25:
            r2 = this;
            r4 = arg1;
            r8 = r4.type;
            r6 = r5[0];
            r3 = r5[1];
            r7 = r3[0];
            r0 = void 0;
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE;
            r1 = r8 in r7;
            if (r1) { block = 136; continue; }
            r5 = r5[3];
            if (typeof r5 === "function") { block = 90; continue; }
            r9 = "Trying to call a non-function";
            r5 = H.invalid(r9);
          case 90:
            r5 = r4.type;
            r3 = r3[0];
            r3 = Reflect.apply(r6, r0, [r3]);
            r3 = r3.TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE;
            r1 = r5 in r3;
            if (!r1) { block = 153; continue; }
            r5 = r2.transitionCallbacks;
            r3 = r5.handleEvent;
            r3 = Reflect.apply(r3, r5, [r4]);
            block = 153; continue;
          case 136:
            r3 = r2.animationCallbacks;
            r2 = r3.handleEvent;
            r2 = Reflect.apply(r2, r3, [r4]);
          case 153:
            return r0;
        }
      }
    }, env);
  }

  // F7276 · updateRegistration
  function make7276(env) {
    return H.capture(function updateRegistration() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = this;
      r2 = r5.viewTag;
      r0 = -1;
      if (!(r2 === r0)) {
        r3 = env;
        r2 = r5.getAnimationEventMask;
        r4 = Reflect.apply(r2, r5, []);
        r2 = r5.getTransitionEventMask;
        r2 = Reflect.apply(r2, r5, []);
        r2 = r4 | r2;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.cssCallbacksRegistry;
        if (!(r2)) {
          r3 = r4.unregister;
          r2 = r5.viewTag;
          r2 = Reflect.apply(r3, r4, [r2, r5]);
        } else {
          r3 = r4.register;
          r2 = r5.viewTag;
          r2 = Reflect.apply(r3, r4, [r2, r5]);
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F20880 · updateRegistration
  function make20880(env) {
    return H.capture(function updateRegistration() {
      "use strict";
      const value = env[0];
      const get_updateRegistration = value.updateRegistration;
      return Reflect.apply(get_updateRegistration, value, []);
    }, env);
  }

  return make852(void 0);
};
