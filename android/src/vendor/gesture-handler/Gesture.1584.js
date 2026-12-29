// Metro 1584 · Gesture
module.exports = function(H) {
  // F1585
  function make1585(env) {
    return H.capture(function module1584(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.scope(env);
      r2 = metroRequire;
      r4[0] = r2;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r2 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r6, r7, [r3, r5, r2]);
      r1 = void 0;
      r3.BaseGesture = r1;
      r3.ContinousBaseGesture = r1;
      r3.Gesture = r1;
      r2 = make11441(r1);
      r3.Gesture = r2;
      r0 = 0;
      r4[2] = r0;
      r2 = H.derived(make11442(r4), r2); r5 = r2.prototype;
      r7 = r5;
      r6 = "addDependency";
      r5 = make11443(r1);
      H.own(r7, r6, r5, false);
      r6 = "withRef";
      r5 = make11444(r1);
      H.own(r7, r6, r5, false);
      r6 = "isWorklet";
      r5 = make11445(r1);
      H.own(r7, r6, r5, false);
      r6 = "onBegin";
      r5 = make11446(r4);
      H.own(r7, r6, r5, false);
      r6 = "onStart";
      r5 = make11447(r4);
      H.own(r7, r6, r5, false);
      r6 = "onEnd";
      r5 = make11448(r4);
      H.own(r7, r6, r5, false);
      r6 = "onFinalize";
      r5 = make11449(r4);
      H.own(r7, r6, r5, false);
      r6 = "onTouchesDown";
      r5 = make11450(r4);
      H.own(r7, r6, r5, false);
      r6 = "onTouchesMove";
      r5 = make11451(r4);
      H.own(r7, r6, r5, false);
      r6 = "onTouchesUp";
      r5 = make11452(r4);
      H.own(r7, r6, r5, false);
      r6 = "onTouchesCancelled";
      r5 = make11453(r4);
      H.own(r7, r6, r5, false);
      r6 = "enabled";
      r5 = make11454(r1);
      H.own(r7, r6, r5, false);
      r6 = "shouldCancelWhenOutside";
      r5 = make11455(r1);
      H.own(r7, r6, r5, false);
      r6 = "hitSlop";
      r5 = make11456(r1);
      H.own(r7, r6, r5, false);
      r6 = "activeCursor";
      r5 = make11457(r1);
      H.own(r7, r6, r5, false);
      r6 = "mouseButton";
      r5 = make11458(r1);
      H.own(r7, r6, r5, false);
      r6 = "runOnJS";
      r5 = make11459(r1);
      H.own(r7, r6, r5, false);
      r6 = "simultaneousWithExternalGesture";
      r5 = make11460(r1);
      H.own(r7, r6, r5, false);
      r6 = "requireExternalGestureToFail";
      r5 = make11461(r1);
      H.own(r7, r6, r5, false);
      r6 = "blocksExternalGesture";
      r5 = make11462(r1);
      H.own(r7, r6, r5, false);
      r6 = "withTestId";
      r5 = make11463(r1);
      H.own(r7, r6, r5, false);
      r6 = "cancelsTouchesInView";
      r5 = make11464(r1);
      H.own(r7, r6, r5, false);
      r6 = "initialize";
      r5 = make11465(r4);
      H.own(r7, r6, r5, false);
      r6 = "toGestureArray";
      r5 = make11466(r1);
      H.own(r7, r6, r5, false);
      r6 = "prepare";
      r5 = make11467(r1);
      H.own(r7, r6, r5, false);
      r6 = "shouldUseReanimated";
      r5 = make11468(r4);
      H.accessors(r7, r6, r5, r1, false);
      r4[3] = r2;
      r3.BaseGesture = r2;
      r2 = H.derived(make11469(r4), r2); r5 = r2.prototype;
      r7 = r5;
      r6 = "onUpdate";
      r5 = make11470(r4);
      H.own(r7, r6, r5, false);
      r6 = "onChange";
      r5 = make11471(r4);
      H.own(r7, r6, r5, false);
      r6 = "manualActivation";
      r5 = make11472(r1);
      H.own(r7, r6, r5, false);
      r4[4] = r2;
      r3.ContinousBaseGesture = r2;
      return r1;
    }, env);
  }

  // F11441 · Gesture
  function make11441(env) {
    return H.capture(function Gesture() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F11442 · BaseGesture
  function make11442(env) {
    return H.capture(function BaseGesture() {
      "use strict";
      const get_target = new.target;
      const value = env[3];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const value5 = -1;
      H.own(value4, "gestureId", value5);
      H.own(value4, "handlerTag", value5);
      H.own(value4, "handlerName", "");
      const value6 = {};
      H.own(value4, "config", value6);
      const value7 = {gestureId: -1, handlerTag: -1, isWorklet: null};
      const value8 = [];
      value7.isWorklet = value8;
      H.own(value4, "handlers", value7);
      const value9 = env[2];
      const value10 = H.numeric(value9);
      const value11 = H.inc(value10);
      env[2] = value11;
      value4.gestureId = value10;
      const get_handlers = value4.handlers;
      const get_gestureId = value4.gestureId;
      get_handlers.gestureId = get_gestureId;
      return value4;
    }, env);
  }

  // F11443 · addDependency
  function make11443(env) {
    return H.capture(function addDependency(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = this;
      r3 = arg1;
      r7 = arg2;
      r2 = r1.config;
      r6 = r2[r3];
      r2 = r1.config;
      if (!(r6)) {
        r1 = [];
        r1[0] = r7;
      } else {
        r4 = globalThis;
        r4 = H.globalValue("Array");
        r0 = void 0;
        r5 = Reflect.apply(r4, r0, []);
        r4 = r5.concat;
        r1 = Reflect.apply(r4, r5, [r6, r7]);
      }
      r2[r3] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11444 · withRef
  function make11444(env) {
    return H.capture(function withRef(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.ref = arg1;
      return this;
    }, env);
  }

  // F11445 · isWorklet
  function make11445(env) {
    return H.capture(function isWorklet(arg1) {
      "use strict";
      const get___workletHash = arg1.__workletHash;
      return get___workletHash !== void 0;
    }, env);
  }

  // F11446 · onBegin
  function make11446(env) {
    return H.capture(function onBegin(arg1) {
      "use strict";
      const get_handlers = this.handlers;
      get_handlers.onBegin = arg1;
      const get_handlers2 = this.handlers;
      const get_isWorklet = get_handlers2.isWorklet;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CallbackType = value4.CallbackType;
      const get_BEGAN = get_CallbackType.BEGAN;
      const get_isWorklet2 = this.isWorklet;
      const value5 = Reflect.apply(get_isWorklet2, this, [arg1]);
      get_isWorklet[get_BEGAN] = value5;
      return this;
    }, env);
  }

  // F11447 · onStart
  function make11447(env) {
    return H.capture(function onStart(arg1) {
      "use strict";
      const get_handlers = this.handlers;
      get_handlers.onStart = arg1;
      const get_handlers2 = this.handlers;
      const get_isWorklet = get_handlers2.isWorklet;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CallbackType = value4.CallbackType;
      const get_START = get_CallbackType.START;
      const get_isWorklet2 = this.isWorklet;
      const value5 = Reflect.apply(get_isWorklet2, this, [arg1]);
      get_isWorklet[get_START] = value5;
      return this;
    }, env);
  }

  // F11448 · onEnd
  function make11448(env) {
    return H.capture(function onEnd(arg1) {
      "use strict";
      const get_handlers = this.handlers;
      get_handlers.onEnd = arg1;
      const get_handlers2 = this.handlers;
      const get_isWorklet = get_handlers2.isWorklet;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CallbackType = value4.CallbackType;
      const get_END = get_CallbackType.END;
      const get_isWorklet2 = this.isWorklet;
      const value5 = Reflect.apply(get_isWorklet2, this, [arg1]);
      get_isWorklet[get_END] = value5;
      return this;
    }, env);
  }

  // F11449 · onFinalize
  function make11449(env) {
    return H.capture(function onFinalize(arg1) {
      "use strict";
      const get_handlers = this.handlers;
      get_handlers.onFinalize = arg1;
      const get_handlers2 = this.handlers;
      const get_isWorklet = get_handlers2.isWorklet;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CallbackType = value4.CallbackType;
      const get_FINALIZE = get_CallbackType.FINALIZE;
      const get_isWorklet2 = this.isWorklet;
      const value5 = Reflect.apply(get_isWorklet2, this, [arg1]);
      get_isWorklet[get_FINALIZE] = value5;
      return this;
    }, env);
  }

  // F11450 · onTouchesDown
  function make11450(env) {
    return H.capture(function onTouchesDown(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.needsPointerData = true;
      const get_handlers = this.handlers;
      get_handlers.onTouchesDown = arg1;
      const get_handlers2 = this.handlers;
      const get_isWorklet = get_handlers2.isWorklet;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CallbackType = value4.CallbackType;
      const get_TOUCHES_DOWN = get_CallbackType.TOUCHES_DOWN;
      const get_isWorklet2 = this.isWorklet;
      const value5 = Reflect.apply(get_isWorklet2, this, [arg1]);
      get_isWorklet[get_TOUCHES_DOWN] = value5;
      return this;
    }, env);
  }

  // F11451 · onTouchesMove
  function make11451(env) {
    return H.capture(function onTouchesMove(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.needsPointerData = true;
      const get_handlers = this.handlers;
      get_handlers.onTouchesMove = arg1;
      const get_handlers2 = this.handlers;
      const get_isWorklet = get_handlers2.isWorklet;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CallbackType = value4.CallbackType;
      const get_TOUCHES_MOVE = get_CallbackType.TOUCHES_MOVE;
      const get_isWorklet2 = this.isWorklet;
      const value5 = Reflect.apply(get_isWorklet2, this, [arg1]);
      get_isWorklet[get_TOUCHES_MOVE] = value5;
      return this;
    }, env);
  }

  // F11452 · onTouchesUp
  function make11452(env) {
    return H.capture(function onTouchesUp(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.needsPointerData = true;
      const get_handlers = this.handlers;
      get_handlers.onTouchesUp = arg1;
      const get_handlers2 = this.handlers;
      const get_isWorklet = get_handlers2.isWorklet;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CallbackType = value4.CallbackType;
      const get_TOUCHES_UP = get_CallbackType.TOUCHES_UP;
      const get_isWorklet2 = this.isWorklet;
      const value5 = Reflect.apply(get_isWorklet2, this, [arg1]);
      get_isWorklet[get_TOUCHES_UP] = value5;
      return this;
    }, env);
  }

  // F11453 · onTouchesCancelled
  function make11453(env) {
    return H.capture(function onTouchesCancelled(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.needsPointerData = true;
      const get_handlers = this.handlers;
      get_handlers.onTouchesCancelled = arg1;
      const get_handlers2 = this.handlers;
      const get_isWorklet = get_handlers2.isWorklet;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CallbackType = value4.CallbackType;
      const get_TOUCHES_CANCEL = get_CallbackType.TOUCHES_CANCEL;
      const get_isWorklet2 = this.isWorklet;
      const value5 = Reflect.apply(get_isWorklet2, this, [arg1]);
      get_isWorklet[get_TOUCHES_CANCEL] = value5;
      return this;
    }, env);
  }

  // F11454 · enabled
  function make11454(env) {
    return H.capture(function enabled(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.enabled = arg1;
      return this;
    }, env);
  }

  // F11455 · shouldCancelWhenOutside
  function make11455(env) {
    return H.capture(function shouldCancelWhenOutside(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.shouldCancelWhenOutside = arg1;
      return this;
    }, env);
  }

  // F11456 · hitSlop
  function make11456(env) {
    return H.capture(function hitSlop(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.hitSlop = arg1;
      return this;
    }, env);
  }

  // F11457 · activeCursor
  function make11457(env) {
    return H.capture(function activeCursor(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.activeCursor = arg1;
      return this;
    }, env);
  }

  // F11458 · mouseButton
  function make11458(env) {
    return H.capture(function mouseButton(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.mouseButton = arg1;
      return this;
    }, env);
  }

  // F11459 · runOnJS
  function make11459(env) {
    return H.capture(function runOnJS(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.runOnJS = arg1;
      return this;
    }, env);
  }

  // F11460 · simultaneousWithExternalGesture
  function make11460(env) {
    return H.capture(function simultaneousWithExternalGesture() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = this;
              r9 = 0;
              r1 = H.rest(arguments, r9);
              r4 = void 0;
              r5 = void 0;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "simultaneousWith";
            case 23:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 67; continue; }
              handler = 60;
              r5 = r6;
              if (!r6) { block = 58; continue; }
              r7 = r0.addDependency;
              r6 = r5;
              r6 = Reflect.apply(r7, r0, [r1, r6]);
            case 58:
              handler = 60;
              block = 23; continue;
            case 60:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 67:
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

  // F11461 · requireExternalGestureToFail
  function make11461(env) {
    return H.capture(function requireExternalGestureToFail() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = this;
              r9 = 0;
              r1 = H.rest(arguments, r9);
              r4 = void 0;
              r5 = void 0;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "requireToFail";
            case 23:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 67; continue; }
              handler = 60;
              r5 = r6;
              if (!r6) { block = 58; continue; }
              r7 = r0.addDependency;
              r6 = r5;
              r6 = Reflect.apply(r7, r0, [r1, r6]);
            case 58:
              handler = 60;
              block = 23; continue;
            case 60:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 67:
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

  // F11462 · blocksExternalGesture
  function make11462(env) {
    return H.capture(function blocksExternalGesture() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = this;
              r9 = 0;
              r1 = H.rest(arguments, r9);
              r4 = void 0;
              r5 = void 0;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "blocksHandlers";
            case 23:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 67; continue; }
              handler = 60;
              r5 = r6;
              if (!r6) { block = 58; continue; }
              r7 = r0.addDependency;
              r6 = r5;
              r6 = Reflect.apply(r7, r0, [r1, r6]);
            case 58:
              handler = 60;
              block = 23; continue;
            case 60:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 67:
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

  // F11463 · withTestId
  function make11463(env) {
    return H.capture(function withTestId(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.testId = arg1;
      return this;
    }, env);
  }

  // F11464 · cancelsTouchesInView
  function make11464(env) {
    return H.capture(function cancelsTouchesInView(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.cancelsTouchesInView = arg1;
      return this;
    }, env);
  }

  // F11465 · initialize
  function make11465(env) {
    return H.capture(function initialize() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r1 = env;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.getNextHandlerTag;
      r1 = Reflect.apply(r1, r0, []);
      r2.handlerTag = r1;
      r1 = {};
      r4 = r2.handlers;
      r5 = r1;
      r3 = H.spread(r5, r4);
      r3 = r2.handlerTag;
      H.own(r1, "handlerTag", r3);
      r2.handlers = r1;
      r1 = r2.config;
      r1 = r1.ref;
      if (r1) {
        r1 = r2.config;
        r1 = r1.ref;
        r1.current = r2;
      }
      return r0;
    }, env);
  }

  // F11466 · toGestureArray
  function make11466(env) {
    return H.capture(function toGestureArray() {
      "use strict";
      const value = [];
      value[0] = this;
      return value;
    }, env);
  }

  // F11467 · prepare
  function make11467(env) {
    return H.capture(function prepare() {
      "use strict";
      return void 0;
    }, env);
  }

  // F11468 · get shouldUseReanimated
  function make11468(env) {
    return H.capture(function fn11468() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = this;
      r3 = r2.config;
      r3 = r3.runOnJS;
      r0 = true;
      r0 = r3 !== r0;
      if (r0) {
        r2 = r2.handlers;
        r3 = r2.isWorklet;
        r2 = r3.includes;
        r1 = false;
        r2 = Reflect.apply(r2, r3, [r1]);
        r0 = !r2;
      }
      if (r0) {
        r2 = env;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, [r2]);
        r2 = r2.isRemoteDebuggingEnabled;
        r2 = Reflect.apply(r2, r1, []);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F11469 · ContinousBaseGesture
  function make11469(env) {
    return H.capture(function ContinousBaseGesture() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F11470 · onUpdate
  function make11470(env) {
    return H.capture(function onUpdate(arg1) {
      "use strict";
      const get_handlers = this.handlers;
      get_handlers.onUpdate = arg1;
      const get_handlers2 = this.handlers;
      const get_isWorklet = get_handlers2.isWorklet;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CallbackType = value4.CallbackType;
      const get_UPDATE = get_CallbackType.UPDATE;
      const get_isWorklet2 = this.isWorklet;
      const value5 = Reflect.apply(get_isWorklet2, this, [arg1]);
      get_isWorklet[get_UPDATE] = value5;
      return this;
    }, env);
  }

  // F11471 · onChange
  function make11471(env) {
    return H.capture(function onChange(arg1) {
      "use strict";
      const get_handlers = this.handlers;
      get_handlers.onChange = arg1;
      const get_handlers2 = this.handlers;
      const get_isWorklet = get_handlers2.isWorklet;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CallbackType = value4.CallbackType;
      const get_CHANGE = get_CallbackType.CHANGE;
      const get_isWorklet2 = this.isWorklet;
      const value5 = Reflect.apply(get_isWorklet2, this, [arg1]);
      get_isWorklet[get_CHANGE] = value5;
      return this;
    }, env);
  }

  // F11472 · manualActivation
  function make11472(env) {
    return H.capture(function manualActivation(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.manualActivation = arg1;
      return this;
    }, env);
  }

  return make1585(void 0);
};
