// Metro 277 · Pressability
module.exports = function(H) {
  // F278
  function make278(env) {
    return H.capture(function module277(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = H.scope(env);
      r8 = metroRequire;
      r3[0] = r8;
      r4 = exports;
      r5 = dependencies;
      r3[1] = r5;
      r2 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r4, r7, r6]);
      r1 = void 0;
      r4.default = r1;
      r6 = r5[0];
      r9 = Reflect.apply(r8, r1, [r6]);
      r7 = r9.default;
      r6 = r5[1];
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r3[2] = r6;
      r6 = r5[2];
      r9 = Reflect.apply(r8, r1, [r6]);
      r7 = r9.default;
      r6 = r5[3];
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r3[3] = r6;
      r6 = r5[2];
      r9 = Reflect.apply(r8, r1, [r6]);
      r7 = r9.default;
      r6 = r5[4];
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r3[4] = r6;
      r6 = r5[2];
      r9 = Reflect.apply(r8, r1, [r6]);
      r7 = r9.default;
      r6 = r5[5];
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r6 = r5[2];
      r9 = Reflect.apply(r8, r1, [r6]);
      r7 = r9.default;
      r6 = r5[6];
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r3[5] = r6;
      r6 = r5[2];
      r7 = Reflect.apply(r8, r1, [r6]);
      r6 = r7.default;
      r5 = r5[7];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r3[6] = r5;
      r6 = H.globalValue("Object");
      r5 = r6.freeze;
      r2 = {NOT_RESPONDER: null, RESPONDER_INACTIVE_PRESS_IN: null, RESPONDER_INACTIVE_PRESS_OUT: null, RESPONDER_ACTIVE_PRESS_IN: null, RESPONDER_ACTIVE_PRESS_OUT: null, RESPONDER_ACTIVE_LONG_PRESS_IN: null, RESPONDER_ACTIVE_LONG_PRESS_OUT: null, ERROR: null};
      r7 = {DELAY: "ERROR", RESPONDER_GRANT: "RESPONDER_INACTIVE_PRESS_IN", RESPONDER_RELEASE: "ERROR", RESPONDER_TERMINATED: "ERROR", ENTER_PRESS_RECT: "ERROR", LEAVE_PRESS_RECT: "ERROR", LONG_PRESS_DETECTED: "ERROR"};
      r2.NOT_RESPONDER = r7;
      r7 = {DELAY: "RESPONDER_ACTIVE_PRESS_IN", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR"};
      r2.RESPONDER_INACTIVE_PRESS_IN = r7;
      r7 = {DELAY: "RESPONDER_ACTIVE_PRESS_OUT", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR"};
      r2.RESPONDER_INACTIVE_PRESS_OUT = r7;
      r7 = {DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "RESPONDER_ACTIVE_LONG_PRESS_IN"};
      r2.RESPONDER_ACTIVE_PRESS_IN = r7;
      r7 = {DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR"};
      r2.RESPONDER_ACTIVE_PRESS_OUT = r7;
      r7 = {DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_OUT", LONG_PRESS_DETECTED: "RESPONDER_ACTIVE_LONG_PRESS_IN"};
      r2.RESPONDER_ACTIVE_LONG_PRESS_IN = r7;
      r7 = {DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR"};
      r2.RESPONDER_ACTIVE_LONG_PRESS_OUT = r7;
      r7 = {DELAY: "NOT_RESPONDER", RESPONDER_GRANT: "RESPONDER_INACTIVE_PRESS_IN", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "NOT_RESPONDER", LEAVE_PRESS_RECT: "NOT_RESPONDER", LONG_PRESS_DETECTED: "NOT_RESPONDER"};
      r2.ERROR = r7;
      r2 = Reflect.apply(r5, r6, [r2]);
      r3[7] = r2;
      r2 = make4698(r1);
      r3[8] = r2;
      r2 = make4699(r1);
      r3[9] = r2;
      r2 = make4700(r1);
      r3[10] = r2;
      r2 = make4701(r1);
      r3[11] = r2;
      r0 = 500;
      r3[12] = r0;
      r2 = {bottom: 30, left: 20, right: 20, top: 20};
      r3[13] = r2;
      r0 = 130;
      r3[14] = r0;
      r0 = 10;
      r3[15] = r0;
      r2 = make4702(r1); r5 = r2.prototype;
      r7 = r5;
      r6 = "configure";
      r5 = make4703(r1);
      H.own(r7, r6, r5, false);
      r6 = "reset";
      r5 = make4704(r1);
      H.own(r7, r6, r5, false);
      r6 = "getEventHandlers";
      r5 = make4705(r1);
      H.own(r7, r6, r5, false);
      r6 = "setLongPressDeactivationDistance";
      r5 = make4706(r3);
      H.own(r2, r6, r5, false);
      r6 = "_createEventHandlers";
      r5 = make4707(r3);
      H.own(r7, r6, r5, false);
      r6 = "_receiveSignal";
      r5 = make4708(r3);
      H.own(r7, r6, r5, false);
      r6 = "_performTransitionSideEffects";
      r5 = make4709(r3);
      H.own(r7, r6, r5, false);
      r6 = "_activate";
      r5 = make4710(r3);
      H.own(r7, r6, r5, false);
      r6 = "_deactivate";
      r5 = make4711(r3);
      H.own(r7, r6, r5, false);
      r6 = "_measureResponderRegion";
      r5 = make4712(r3);
      H.own(r7, r6, r5, false);
      r6 = "_isTouchWithinResponderRegion";
      r5 = make4713(r3);
      H.own(r7, r6, r5, false);
      r6 = "_handleLongPress";
      r5 = make4714(r1);
      H.own(r7, r6, r5, false);
      r6 = "_cancelHoverInDelayTimeout";
      r5 = make4715(r1);
      H.own(r7, r6, r5, false);
      r6 = "_cancelHoverOutDelayTimeout";
      r5 = make4716(r1);
      H.own(r7, r6, r5, false);
      r6 = "_cancelLongPressDelayTimeout";
      r5 = make4717(r1);
      H.own(r7, r6, r5, false);
      r6 = "_cancelPressDelayTimeout";
      r5 = make4718(r1);
      H.own(r7, r6, r5, false);
      r6 = "_cancelPressOutDelayTimeout";
      r5 = make4719(r1);
      H.own(r7, r6, r5, false);
      r4.default = r2;
      r2 = make4720(r1);
      r3[16] = r2;
      return r1;
    }, env);
  }

  // F4698 · isActiveSignal
  function make4698(env) {
    return H.capture(function isActiveSignal(arg1) {
    }, env);
  }

  // F4699 · isActivationSignal
  function make4699(env) {
    return H.capture(function isActivationSignal(arg1) {
    }, env);
  }

  // F4700 · isPressInSignal
  function make4700(env) {
    return H.capture(function isPressInSignal(arg1) {
    }, env);
  }

  // F4701 · isTerminalSignal
  function make4701(env) {
    return H.capture(function isTerminalSignal(arg1) {
    }, env);
  }

  // F4702 · Pressability
  function make4702(env) {
    return H.capture(function Pressability(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const scope = H.scope(env);
      scope[0] = value;
      H.own(value, "_eventHandlers", null);
      H.own(value, "_hoverInDelayTimeout", null);
      H.own(value, "_hoverOutDelayTimeout", null);
      H.own(value, "_isHovered", false);
      H.own(value, "_longPressDelayTimeout", null);
      H.own(value, "_pressDelayTimeout", null);
      H.own(value, "_pressOutDelayTimeout", null);
      H.own(value, "_responderID", null);
      H.own(value, "_responderRegion", null);
      H.own(value, "_touchState", "NOT_RESPONDER");
      const fn__measureCallback = make19563(scope);
      H.own(value, "_measureCallback", fn__measureCallback);
      const get_configure = value.configure;
      Reflect.apply(get_configure, value, [arg1]);
      return value;
    }, env);
  }

  // F4703 · configure
  function make4703(env) {
    return H.capture(function configure(arg1) {
      "use strict";
      this._config = arg1;
      return void 0;
    }, env);
  }

  // F4704 · reset
  function make4704(env) {
    return H.capture(function reset() {
      "use strict";
      const get__cancelHoverInDelayTimeout = this._cancelHoverInDelayTimeout;
      Reflect.apply(get__cancelHoverInDelayTimeout, this, []);
      const get__cancelHoverOutDelayTimeout = this._cancelHoverOutDelayTimeout;
      Reflect.apply(get__cancelHoverOutDelayTimeout, this, []);
      const get__cancelLongPressDelayTimeout = this._cancelLongPressDelayTimeout;
      Reflect.apply(get__cancelLongPressDelayTimeout, this, []);
      const get__cancelPressDelayTimeout = this._cancelPressDelayTimeout;
      Reflect.apply(get__cancelPressDelayTimeout, this, []);
      const get__cancelPressOutDelayTimeout = this._cancelPressOutDelayTimeout;
      Reflect.apply(get__cancelPressOutDelayTimeout, this, []);
      const global_Object = H.globalValue("Object");
      const get_freeze = global_Object.freeze;
      const value = {};
      const value2 = Reflect.apply(get_freeze, global_Object, [value]);
      this._config = value2;
      return void 0;
    }, env);
  }

  // F4705 · getEventHandlers
  function make4705(env) {
    return H.capture(function getEventHandlers() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = this;
      r2 = r1._eventHandlers;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r1._createEventHandlers;
        r2 = Reflect.apply(r2, r1, []);
        r1._eventHandlers = r2;
      }
      r1 = r1._eventHandlers;
      return r1;
    }, env);
  }

  // F4706 · setLongPressDeactivationDistance
  function make4706(env) {
    return H.capture(function setLongPressDeactivationDistance(arg1) {
      "use strict";
      env[15] = arg1;
      return void 0;
    }, env);
  }

  // F4707 · _createEventHandlers
  function make4707(env) {
    return H.capture(function _createEventHandlers() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = this;
      r1 = H.scope(env);
      r1[0] = r5;
      r4 = {onBlur: null, onFocus: null};
      r2 = make19564(r1);
      r4.onBlur = r2;
      r2 = make19565(r1);
      r4.onFocus = r2;
      r3 = {onStartShouldSetResponder: null, onResponderGrant: null, onResponderMove: null, onResponderRelease: null, onResponderTerminate: null, onResponderTerminationRequest: null, onClick: null};
      r2 = make19566(r1);
      r3.onStartShouldSetResponder = r2;
      r2 = make19567(r1);
      r3.onResponderGrant = r2;
      r2 = make19568(r1);
      r3.onResponderMove = r2;
      r2 = make19569(r1);
      r3.onResponderRelease = r2;
      r2 = make19570(r1);
      r3.onResponderTerminate = r2;
      r2 = make19571(r1);
      r3.onResponderTerminationRequest = r2;
      r2 = make19572(r1);
      r3.onClick = r2;
      r2 = env;
      r6 = r2[2];
      r2 = r6.shouldPressibilityUseW3CPointerEventsForHover;
      r2 = Reflect.apply(r2, r6, []);
      if (!(r2)) {
        r2 = {};
        r8 = r2;
        r7 = r4;
        r6 = H.spread(r8, r7);
        r8 = r2;
        r7 = r3;
        r6 = H.spread(r8, r7);
        r7 = null;
        r8 = r2;
        r6 = H.spread(r8, r7);
        return r2;
      }
      r2 = {onPointerEnter: void 0, onPointerLeave: void 0};
      r5 = r5._config;
      r6 = r5.onHoverIn;
      r0 = null;
      if (!(r6 == r0)) {
        r6 = make19573(r1);
        r2.onPointerEnter = r6;
      }
      r5 = r5.onHoverOut;
      if (!(r5 == r0)) {
        r1 = make19574(r1);
        r2.onPointerLeave = r1;
      }
      r1 = {};
      r8 = r1;
      r7 = r4;
      r4 = H.spread(r8, r7);
      r8 = r1;
      r7 = r3;
      r3 = H.spread(r8, r7);
      r8 = r1;
      r7 = r2;
      r2 = H.spread(r8, r7);
      return r1;
    }, env);
  }

  // F4708 · _receiveSignal
  function make4708(env) {
    return H.capture(function _receiveSignal(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = H.scope(null);
            r8 = arg1;
            r3[0] = r8;
            r7 = arg2;
            r3[1] = r7;
            r4 = r7.nativeEvent;
            r4 = r4.timestamp;
            r0 = null;
            if (r4 == r0) { block = 65; continue; }
            r4 = r5[5];
            r6 = r4.default;
            r4 = r6.emitEvent;
            r3 = make19575(r3);
            r3 = Reflect.apply(r4, r6, [r3]);
          case 65:
            r4 = this;
            r6 = r4._touchState;
            r3 = r5[7];
            r9 = r3[r6];
            r2 = r9 == r0;
            r1 = void 0;
            r3 = void 0;
            if (r2) { block = 97; continue; }
            r3 = r9[r8];
          case 97:
            r9 = r4._responderID;
            if (!(r9 == r0)) { block = 115; continue; }
            r9 = "RESPONDER_RELEASE";
            if (r8 === r9) { block = 226; continue; }
          case 115:
            r5 = r5[6];
            r10 = r5.default;
            r0 = r3 != r0;
            if (!r0) { block = 139; continue; }
            r5 = "ERROR";
            r0 = r3 !== r5;
          case 139:
            r5 = r4._responderID;
            r9 = "<<host component>>";
            if (!(typeof r5 === "number")) { block = 165; continue; }
            r9 = r4._responderID;
          case 165:
            r14 = "Pressability: Invalid signal `%s` for state `%s` on responder: %s";
            r16 = void 0;
            r15 = r0;
            r13 = r8;
            r12 = r6;
            r11 = r9;
            r5 = Reflect.apply(r10, r16, [r15, r14, r13, r12, r11]);
            if (r6 === r3) { block = 224; continue; }
            r5 = r4._performTransitionSideEffects;
            r16 = r4;
            r15 = r6;
            r14 = r3;
            r13 = r8;
            r12 = r7;
            r5 = Reflect.apply(r5, r16, [r15, r14, r13, r12]);
            r4._touchState = r3;
          case 224:
            return r1;
          case 226:
            return r1;
        }
      }
    }, env);
  }

  // F4709 · _performTransitionSideEffects
  function make4709(env) {
    return H.capture(function _performTransitionSideEffects(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r5 = r8[11];
            if (typeof r5 === "function") { block = 25; continue; }
            r15 = "Trying to call a non-function";
            r5 = H.invalid(r15);
          case 25:
            r9 = arg3;
            r5 = "RESPONDER_TERMINATED";
            r0 = r9 === r5;
            if (r0) { block = 47; continue; }
            r5 = "RESPONDER_RELEASE";
            r0 = r9 === r5;
          case 47:
            r6 = this;
            if (!r0) { block = 71; continue; }
            r0 = null;
            r6._touchActivatePosition = r0;
            r5 = r6._cancelLongPressDelayTimeout;
            r5 = Reflect.apply(r5, r6, []);
          case 71:
            r11 = arg1;
            r12 = arg2;
            r5 = "NOT_RESPONDER";
            r2 = r11 === r5;
            if (!r2) { block = 96; continue; }
            r5 = "RESPONDER_INACTIVE_PRESS_IN";
            r2 = r12 === r5;
          case 96:
            r7 = r8[9];
            if (typeof r7 === "function") { block = 118; continue; }
            r15 = "Trying to call a non-function";
            r5 = H.invalid(r15);
          case 118:
            r5 = "RESPONDER_ACTIVE_PRESS_OUT";
            r1 = r11 === r5;
            if (r1) { block = 137; continue; }
            r10 = "RESPONDER_ACTIVE_PRESS_IN";
            r1 = r11 === r10;
          case 137:
            r0 = !r1;
            if (r1) { block = 179; continue; }
            if (typeof r7 === "function") { block = 161; continue; }
            r15 = "Trying to call a non-function";
            r7 = H.invalid(r15);
          case 161:
            r1 = r12 === r5;
            if (r1) { block = 176; continue; }
            r5 = "RESPONDER_ACTIVE_PRESS_IN";
            r1 = r12 === r5;
          case 176:
            r0 = r1;
          case 179:
            if (r2) { block = 185; continue; }
            if (!r0) { block = 195; continue; }
          case 185:
            r5 = r6._measureResponderRegion;
            r5 = Reflect.apply(r5, r6, []);
          case 195:
            r5 = r8[10];
            if (typeof r5 === "function") { block = 217; continue; }
            r15 = "Trying to call a non-function";
            r7 = H.invalid(r15);
          case 217:
            r7 = "RESPONDER_INACTIVE_PRESS_IN";
            r1 = r11 === r7;
            r0 = r1;
            if (r1) { block = 239; continue; }
            r7 = "RESPONDER_ACTIVE_PRESS_IN";
            r0 = r11 === r7;
          case 239:
            if (r0) { block = 250; continue; }
            r7 = "RESPONDER_ACTIVE_LONG_PRESS_IN";
            r0 = r11 === r7;
          case 250:
            r7 = arg4;
            if (!r0) { block = 289; continue; }
            r10 = "LONG_PRESS_DETECTED";
            if (!(r9 === r10)) { block = 289; continue; }
            r10 = r6._config;
            r10 = r10.onLongPress;
            r0 = null;
            if (r10 == r0) { block = 289; continue; }
            r0 = void 0;
            r10 = Reflect.apply(r10, r0, [r7]);
          case 289:
            r13 = r8[8];
            if (typeof r13 === "function") { block = 311; continue; }
            r15 = "Trying to call a non-function";
            r10 = H.invalid(r15);
          case 311:
            r10 = "RESPONDER_ACTIVE_PRESS_IN";
            r3 = r11 === r10;
            r0 = r3;
            if (r3) { block = 333; continue; }
            r14 = "RESPONDER_ACTIVE_LONG_PRESS_IN";
            r0 = r11 === r14;
          case 333:
            if (typeof r13 === "function") { block = 351; continue; }
            r15 = "Trying to call a non-function";
            r13 = H.invalid(r15);
          case 351:
            r2 = r12 === r10;
            if (r2) { block = 366; continue; }
            r10 = "RESPONDER_ACTIVE_LONG_PRESS_IN";
            r2 = r12 === r10;
          case 366:
            if (r0) { block = 385; continue; }
            if (!r2) { block = 385; continue; }
            r10 = r6._activate;
            r10 = Reflect.apply(r10, r6, [r7]);
            block = 402; continue;
          case 385:
            if (!r0) { block = 402; continue; }
            if (r2) { block = 402; continue; }
            r10 = r6._deactivate;
            r10 = Reflect.apply(r10, r6, [r7]);
          case 402:
            if (typeof r5 === "function") { block = 420; continue; }
            r15 = "Trying to call a non-function";
            r5 = H.invalid(r15);
          case 420:
            if (r1) { block = 426; continue; }
            r1 = r3;
          case 426:
            if (r1) { block = 437; continue; }
            r5 = "RESPONDER_ACTIVE_LONG_PRESS_IN";
            r1 = r11 === r5;
          case 437:
            if (!r1) { block = 555; continue; }
            r5 = "RESPONDER_RELEASE";
            if (!(r9 === r5)) { block = 555; continue; }
            if (r2) { block = 476; continue; }
            if (r0) { block = 476; continue; }
            r5 = r6._activate;
            r5 = Reflect.apply(r5, r6, [r7]);
            r5 = r6._deactivate;
            r5 = Reflect.apply(r5, r6, [r7]);
          case 476:
            r9 = r6._config;
            r10 = r9.onLongPress;
            r5 = r9.onPress;
            r9 = r9.android_disableSound;
            r0 = null;
            if (r5 == r0) { block = 555; continue; }
            r0 = r10 != r0;
            if (!r0) { block = 520; continue; }
            r10 = "RESPONDER_ACTIVE_LONG_PRESS_IN";
            r0 = r11 === r10;
          case 520:
            if (r0) { block = 555; continue; }
            r0 = true;
            if (r9 === r0) { block = 548; continue; }
            r8 = r8[3];
            r9 = r8.default;
            r8 = r9.playTouchSound;
            r8 = Reflect.apply(r8, r9, []);
          case 548:
            r0 = void 0;
            r5 = Reflect.apply(r5, r0, [r7]);
          case 555:
            r5 = r6._cancelPressDelayTimeout;
            r5 = Reflect.apply(r5, r6, []);
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F4710 · _activate
  function make4710(env) {
    return H.capture(function _activate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r2 = r5._config;
            r3 = r2.onPressIn;
            r2 = env;
            r2 = r2[16];
            if (typeof r2 === "function") { block = 40; continue; }
            r8 = "Trying to call a non-function";
            r2 = H.invalid(r8);
          case 40:
            r2 = arg1;
            r4 = r2.nativeEvent;
            r7 = r4.changedTouches;
            r6 = r4.touches;
            r1 = null;
            if (r6 == r1) { block = 77; continue; }
            r4 = r6.length;
            r0 = 0;
            if (r4 > r0) { block = 105; continue; }
          case 77:
            if (r7 == r1) { block = 92; continue; }
            r4 = r7.length;
            r0 = 0;
            if (r4 > r0) { block = 99; continue; }
          case 92:
            r4 = r2.nativeEvent;
            block = 109; continue;
          case 99:
            r4 = r7[0];
            block = 109; continue;
          case 105:
            r4 = r6[0];
          case 109:
            r7 = r4.pageX;
            r6 = r4.pageY;
            r4 = {pageX: null, pageY: null};
            r4.pageX = r7;
            r4.pageY = r6;
            r5._touchActivatePosition = r4;
            r4 = globalThis;
            r6 = H.globalValue("Date");
            r4 = r6.now;
            r4 = Reflect.apply(r4, r6, []);
            r5._touchActivateTime = r4;
            if (r3 == r1) { block = 175; continue; }
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
          case 175:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F4711 · _deactivate
  function make4711(env) {
    return H.capture(function _deactivate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = this;
      r5 = H.scope(null);
      r9 = arg1;
      r5[0] = r9;
      r6 = r4._config;
      r8 = r6.onPressOut;
      r5[1] = r8;
      r3 = null;
      if (!(r8 == r3)) {
        r6 = env;
        r7 = r4._config;
        r11 = r7.minPressDuration;
        r1 = r6[14];
        r2 = void 0;
        if (!(!(r1 === r2))) {
          r1 = 0;
        }
        r6 = globalThis;
        r10 = H.globalValue("Math");
        r7 = r10.max;
        if (!(!(r11 == r3))) {
          r11 = r1;
        }
        r0 = 0;
        r10 = Reflect.apply(r7, r10, [r0, r11]);
        r11 = H.globalValue("Date");
        r7 = r11.now;
        r11 = Reflect.apply(r7, r11, []);
        r7 = r4._touchActivateTime;
        if (!(!(r7 == r3))) {
          r7 = 0;
        }
        r7 = r11 - r7;
        r12 = H.globalValue("Math");
        r11 = r12.max;
        r10 = r10 - r7;
        r7 = r4._config;
        r14 = r7.delayPressOut;
        r13 = H.globalValue("Math");
        r7 = r13.max;
        if (!(!(r14 == r3))) {
          r14 = 0;
        }
        r7 = Reflect.apply(r7, r13, [r0, r14]);
        r7 = Reflect.apply(r11, r12, [r10, r7]);
        if (!(r7 > r0)) {
          r8 = Reflect.apply(r8, r2, [r9]);
        } else {
          r8 = r9.persist;
          r8 = Reflect.apply(r8, r9, []);
          r6 = H.globalValue("setTimeout");
          r5 = make19576(r5);
          r5 = Reflect.apply(r6, r2, [r5, r7]);
          r4._pressOutDelayTimeout = r5;
        }
      }
      r4._touchActivateTime = r3;
      r3 = void 0;
      return r3;
    }, env);
  }

  // F4712 · _measureResponderRegion
  function make4712(env) {
    return H.capture(function _measureResponderRegion() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = this;
      r2 = r1._responderID;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = r1._responderID;
        if (!(typeof r2 === "number")) {
          r4 = r1._responderID;
          r3 = r4.measure;
          r2 = r1._measureCallback;
          r2 = Reflect.apply(r3, r4, [r2]);
        } else {
          r2 = env;
          r2 = r2[4];
          r4 = r2.default;
          r3 = r4.measure;
          r2 = r1._responderID;
          r1 = r1._measureCallback;
          r1 = Reflect.apply(r3, r4, [r2, r1]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4713 · _isTouchWithinResponderRegion
  function make4713(env) {
    return H.capture(function _isTouchWithinResponderRegion(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r5 = this;
      r3 = env;
      r4 = arg2;
      r7 = r3[0];
      r6 = r3[1];
      r8 = r6[8];
      r1 = void 0;
      r8 = Reflect.apply(r7, r1, [r8]);
      r9 = r8.normalizeRect;
      r8 = r5._config;
      r8 = r8.hitSlop;
      r12 = Reflect.apply(r9, r1, [r8]);
      r6 = r6[8];
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r6.normalizeRect;
      r5 = r5._config;
      r5 = r5.pressRectOffset;
      r9 = Reflect.apply(r6, r1, [r5]);
      r11 = r4.bottom;
      r14 = r4.left;
      r15 = r4.right;
      r13 = r4.top;
      r0 = null;
      r6 = r13;
      r7 = r15;
      r8 = r14;
      r5 = r11;
      if (!(r12 == r0)) {
        r10 = r12.bottom;
        r4 = r11;
        if (!(r10 == r0)) {
          r10 = r12.bottom;
          r4 = r11 + r10;
        }
        r11 = r12.left;
        r10 = r14;
        if (!(r11 == r0)) {
          r11 = r12.left;
          r10 = r14 - r11;
        }
        r14 = r12.right;
        r11 = r15;
        if (!(r14 == r0)) {
          r14 = r12.right;
          r11 = r15 + r14;
        }
        r14 = r12.top;
        r6 = r13;
        r7 = r11;
        r8 = r10;
        r5 = r4;
        if (!(r14 == r0)) {
          r12 = r12.top;
          r6 = r13 - r12;
          r7 = r11;
          r8 = r10;
          r5 = r4;
        }
      }
      r2 = r9 == r0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r9.bottom;
      }
      if (!(!(r4 == r0))) {
        r10 = r3[13];
        r4 = r10.bottom;
      }
      r4 = r5 + r4;
      r2 = r9 == r0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r9.left;
      }
      if (!(!(r5 == r0))) {
        r10 = r3[13];
        r5 = r10.left;
      }
      r8 = r8 - r5;
      r2 = r9 == r0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r9.right;
      }
      if (!(!(r5 == r0))) {
        r10 = r3[13];
        r5 = r10.right;
      }
      r7 = r7 + r5;
      r2 = r9 == r0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r9.top;
      }
      if (!(!(r5 == r0))) {
        r3 = r3[13];
        r5 = r3.top;
      }
      r3 = arg1;
      r6 = r6 - r5;
      r5 = r3.pageX;
      r0 = r5 > r8;
      if (r0) {
        r5 = r3.pageX;
        r0 = r5 < r7;
      }
      if (r0) {
        r5 = r3.pageY;
        r0 = r5 > r6;
      }
      if (r0) {
        r3 = r3.pageY;
        r0 = r3 < r4;
      }
      return r0;
    }, env);
  }

  // F4714 · _handleLongPress
  function make4714(env) {
    return H.capture(function _handleLongPress(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r2 = r4._touchState;
            r1 = "RESPONDER_ACTIVE_PRESS_IN";
            if (r2 === r1) { block = 31; continue; }
            r2 = r4._touchState;
            r1 = "RESPONDER_ACTIVE_LONG_PRESS_IN";
            if (!(r2 === r1)) { block = 50; continue; }
          case 31:
            r3 = arg1;
            r2 = r4._receiveSignal;
            r1 = "LONG_PRESS_DETECTED";
            r1 = Reflect.apply(r2, r4, [r1, r3]);
          case 50:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F4715 · _cancelHoverInDelayTimeout
  function make4715(env) {
    return H.capture(function _cancelHoverInDelayTimeout() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2._hoverInDelayTimeout;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2._hoverInDelayTimeout;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2._hoverInDelayTimeout = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4716 · _cancelHoverOutDelayTimeout
  function make4716(env) {
    return H.capture(function _cancelHoverOutDelayTimeout() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2._hoverOutDelayTimeout;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2._hoverOutDelayTimeout;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2._hoverOutDelayTimeout = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4717 · _cancelLongPressDelayTimeout
  function make4717(env) {
    return H.capture(function _cancelLongPressDelayTimeout() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2._longPressDelayTimeout;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2._longPressDelayTimeout;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2._longPressDelayTimeout = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4718 · _cancelPressDelayTimeout
  function make4718(env) {
    return H.capture(function _cancelPressDelayTimeout() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2._pressDelayTimeout;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2._pressDelayTimeout;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2._pressDelayTimeout = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4719 · _cancelPressOutDelayTimeout
  function make4719(env) {
    return H.capture(function _cancelPressOutDelayTimeout() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2._pressOutDelayTimeout;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2._pressOutDelayTimeout;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2._pressOutDelayTimeout = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4720 · getTouchFromPressEvent
  function make4720(env) {
    return H.capture(function getTouchFromPressEvent(arg1) {
    }, env);
  }

  // F19563 · _measureCallback
  function make19563(env) {
    return H.capture(function _measureCallback(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6;
      r5 = arg3;
      r6 = arg4;
      r4 = arg5;
      r3 = arg6;
      r1 = arg1;
      if (!(r1)) {
        r1 = arg2;
        if (!(r1)) {
          if (!(r5)) {
            if (!(r6)) {
              if (!(r4)) {
                if (!(r3)) {
                  r0 = void 0;
                  return r0;
                }
              }
            }
          }
        }
      }
      r1 = env;
      r2 = r1[0];
      r1 = {bottom: null, left: null, right: null, top: null};
      r6 = r3 + r6;
      r1.bottom = r6;
      r1.left = r4;
      r4 = r4 + r5;
      r1.right = r4;
      r1.top = r3;
      r2._responderRegion = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19564 · onBlur
  function make19564(env) {
    return H.capture(function onBlur(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[0];
      r1 = r1._config;
      r2 = r1.onBlur;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19565 · onFocus
  function make19565(env) {
    return H.capture(function onFocus(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[0];
      r1 = r1._config;
      r2 = r1.onFocus;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19566 · onStartShouldSetResponder
  function make19566(env) {
    return H.capture(function onStartShouldSetResponder() {
      "use strict";
      const value = env[0];
      const get__config = value._config;
      const get_disabled = get__config.disabled;
      return !get_disabled;
    }, env);
  }

  // F19567 · onResponderGrant
  function make19567(env) {
    return H.capture(function onResponderGrant(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r9 = arg1;
      r4[0] = r9;
      r3 = r9.persist;
      r3 = Reflect.apply(r3, r9, []);
      r3 = env;
      r3 = r3[0];
      r5 = r3._cancelPressOutDelayTimeout;
      r5 = Reflect.apply(r5, r3, []);
      r5 = r9.currentTarget;
      r3._responderID = r5;
      r5 = "NOT_RESPONDER";
      r3._touchState = r5;
      r6 = r3._receiveSignal;
      r5 = "RESPONDER_GRANT";
      r5 = Reflect.apply(r6, r3, [r5, r9]);
      r5 = r3._config;
      r8 = r5.delayPressIn;
      r6 = globalThis;
      r7 = H.globalValue("Math");
      r5 = r7.max;
      r1 = null;
      if (!(!(r8 == r1))) {
        r8 = 0;
      }
      r0 = 0;
      r7 = Reflect.apply(r5, r7, [r0, r8]);
      if (!(r7 > r0)) {
        r8 = r3._receiveSignal;
        r5 = "DELAY";
        r5 = Reflect.apply(r8, r3, [r5, r9]);
      } else {
        r8 = H.globalValue("setTimeout");
        r2 = void 0;
        r5 = make30495(r4);
        r5 = Reflect.apply(r8, r2, [r5, r7]);
        r3._pressDelayTimeout = r5;
      }
      r5 = r3._config;
      r9 = r5.delayLongPress;
      r5 = env.p;
      r2 = r5[12];
      r0 = r2 - r7;
      r8 = H.globalValue("Math");
      r5 = r8.max;
      if (!(!(r9 == r1))) {
        r9 = r0;
      }
      r0 = 10;
      r5 = Reflect.apply(r5, r8, [r0, r9]);
      r6 = H.globalValue("setTimeout");
      r5 = r5 + r7;
      r1 = void 0;
      r4 = make30496(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      r3._longPressDelayTimeout = r4;
      r3 = r3._config;
      r3 = r3.blockNativeResponder;
      r1 = true;
      r1 = r3 === r1;
      return r1;
    }, env);
  }

  // F19568 · onResponderMove
  function make19568(env) {
    return H.capture(function onResponderMove(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r3 = env;
            r5 = r3[0];
            r3 = r5._config;
            r3 = r3.onPressMove;
            r1 = null;
            if (r3 == r1) { block = 35; continue; }
            r2 = void 0;
            r3 = Reflect.apply(r3, r2, [r6]);
          case 35:
            r7 = r5._responderRegion;
            if (r7 == r1) { block = 329; continue; }
            r3 = env.p;
            r4 = r3[16];
            if (typeof r4 === "function") { block = 73; continue; }
            r13 = "Trying to call a non-function";
            r4 = H.invalid(r13);
          case 73:
            r4 = r6.nativeEvent;
            r9 = r4.changedTouches;
            r8 = r4.touches;
            if (r8 == r1) { block = 105; continue; }
            r4 = r8.length;
            r0 = 0;
            if (r4 > r0) { block = 133; continue; }
          case 105:
            if (r9 == r1) { block = 120; continue; }
            r4 = r9.length;
            r0 = 0;
            if (r4 > r0) { block = 127; continue; }
          case 120:
            r4 = r6.nativeEvent;
            block = 137; continue;
          case 127:
            r4 = r9[0];
            block = 137; continue;
          case 133:
            r4 = r8[0];
          case 137:
            if (r4 == r1) { block = 299; continue; }
            r8 = r5._touchActivatePosition;
            if (r8 == r1) { block = 236; continue; }
            r8 = r5._touchActivatePosition;
            r9 = r8.pageX;
            r8 = r4.pageX;
            r11 = r9 - r8;
            r8 = r5._touchActivatePosition;
            r9 = r8.pageY;
            r8 = r4.pageY;
            r10 = r9 - r8;
            r8 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.hypot;
            r8 = Reflect.apply(r8, r9, [r11, r10]);
            r3 = r3[15];
            if (!(r8 > r3)) { block = 236; continue; }
            r3 = r5._cancelLongPressDelayTimeout;
            r3 = Reflect.apply(r3, r5, []);
          case 236:
            r3 = r5._isTouchWithinResponderRegion;
            r3 = Reflect.apply(r3, r5, [r4, r7]);
            if (r3) { block = 279; continue; }
            r3 = r5._cancelLongPressDelayTimeout;
            r3 = Reflect.apply(r3, r5, []);
            r4 = r5._receiveSignal;
            r3 = "LEAVE_PRESS_RECT";
            r3 = Reflect.apply(r4, r5, [r3, r6]);
            block = 295; continue;
          case 279:
            r4 = r5._receiveSignal;
            r3 = "ENTER_PRESS_RECT";
            r3 = Reflect.apply(r4, r5, [r3, r6]);
          case 295:
            r1 = void 0;
            return r1;
          case 299:
            r3 = r5._cancelLongPressDelayTimeout;
            r3 = Reflect.apply(r3, r5, []);
            r4 = r5._receiveSignal;
            r3 = "LEAVE_PRESS_RECT";
            r3 = Reflect.apply(r4, r5, [r3, r6]);
            r1 = void 0;
            return r1;
          case 329:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F19569 · onResponderRelease
  function make19569(env) {
    return H.capture(function onResponderRelease(arg1) {
      "use strict";
      const value = env[0];
      const get__receiveSignal = value._receiveSignal;
      Reflect.apply(get__receiveSignal, value, ["RESPONDER_RELEASE", arg1]);
      return void 0;
    }, env);
  }

  // F19570 · onResponderTerminate
  function make19570(env) {
    return H.capture(function onResponderTerminate(arg1) {
      "use strict";
      const value = env[0];
      const get__receiveSignal = value._receiveSignal;
      Reflect.apply(get__receiveSignal, value, ["RESPONDER_TERMINATED", arg1]);
      return void 0;
    }, env);
  }

  // F19571 · onResponderTerminationRequest
  function make19571(env) {
    return H.capture(function onResponderTerminationRequest() {
      "use strict";
      var r0, r1;
      r1 = env;
      r1 = r1[0];
      r1 = r1._config;
      r1 = r1.cancelable;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = true;
      }
      return r1;
    }, env);
  }

  // F19572 · onClick
  function make19572(env) {
    return H.capture(function onClick(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r2 = null;
      r1 = r4 == r2;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r7 = r4.nativeEvent;
        r1 = r7 == r2;
        r3 = void 0;
        if (!(r1)) {
          r6 = r7.hasOwnProperty;
          r1 = r6 == r2;
          r3 = void 0;
          if (!(r1)) {
            r5 = "pointerType";
            r3 = Reflect.apply(r6, r7, [r5]);
          }
        }
      }
      if (!(r3)) {
        r1 = r4 == r2;
        r5 = void 0;
        if (!(r1)) {
          r5 = r4.currentTarget;
        }
        r1 = r4 == r2;
        r3 = void 0;
        if (!(r1)) {
          r3 = r4.target;
        }
        if (!(!(r5 === r3))) {
          r3 = env;
          r3 = r3[0];
          r5 = r3._config;
          r3 = r5.onPress;
          r5 = r5.disabled;
          if (!(r3 == r2)) {
            r1 = true;
            if (!(r5 === r1)) {
              r3 = Reflect.apply(r3, r0, [r4]);
            }
          }
          return r0;
        }
        if (!(r4 == r2)) {
          r3 = r4.stopPropagation;
          r3 = Reflect.apply(r3, r4, []);
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F19573
  function make19573(env) {
    return H.capture(function fn19573(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = H.scope(null);
      r7 = arg1;
      r2[0] = r7;
      r3 = env;
      r3 = r3[0];
      r1 = true;
      r3._isHovered = r1;
      r4 = r3._cancelHoverOutDelayTimeout;
      r4 = Reflect.apply(r4, r3, []);
      r4 = r3._config;
      r8 = r4.onHoverIn;
      r2[1] = r8;
      r1 = null;
      if (!(r8 == r1)) {
        r4 = r3._config;
        r9 = r4.delayHoverIn;
        r4 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.max;
        if (!(!(r9 == r1))) {
          r9 = 0;
        }
        r0 = 0;
        r5 = Reflect.apply(r5, r6, [r0, r9]);
        if (!(r5 > r0)) {
          r6 = r7.nativeEvent;
          r11 = r6.clientX;
          r10 = r6.clientY;
          r6 = {};
          r13 = r6;
          r12 = r7;
          r9 = H.spread(r13, r12);
          r9 = {clientX: null, clientY: null, pageX: null, pageY: null, timestamp: null};
          r9.clientX = r11;
          r9.clientY = r10;
          r9.pageX = r11;
          r9.pageY = r10;
          r10 = r7.timeStamp;
          r9.timestamp = r10;
          H.own(r6, "nativeEvent", r9);
          r1 = void 0;
          r6 = Reflect.apply(r8, r1, [r6]);
        } else {
          r6 = r7.persist;
          r6 = Reflect.apply(r6, r7, []);
          r4 = H.globalValue("setTimeout");
          r1 = void 0;
          r2 = make30497(r2);
          r2 = Reflect.apply(r4, r1, [r2, r5]);
          r3._hoverInDelayTimeout = r2;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19574
  function make19574(env) {
    return H.capture(function fn19574(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = H.scope(null);
      r7 = arg1;
      r2[0] = r7;
      r3 = env;
      r3 = r3[0];
      r4 = r3._isHovered;
      if (r4) {
        r1 = false;
        r3._isHovered = r1;
        r4 = r3._cancelHoverInDelayTimeout;
        r4 = Reflect.apply(r4, r3, []);
        r4 = r3._config;
        r8 = r4.onHoverOut;
        r2[1] = r8;
        r1 = null;
        if (!(r8 == r1)) {
          r4 = r3._config;
          r9 = r4.delayHoverOut;
          r4 = globalThis;
          r6 = H.globalValue("Math");
          r5 = r6.max;
          if (!(!(r9 == r1))) {
            r9 = 0;
          }
          r0 = 0;
          r5 = Reflect.apply(r5, r6, [r0, r9]);
          if (!(r5 > r0)) {
            r6 = r7.nativeEvent;
            r11 = r6.clientX;
            r10 = r6.clientY;
            r6 = {};
            r13 = r6;
            r12 = r7;
            r9 = H.spread(r13, r12);
            r9 = {clientX: null, clientY: null, pageX: null, pageY: null, timestamp: null};
            r9.clientX = r11;
            r9.clientY = r10;
            r9.pageX = r11;
            r9.pageY = r10;
            r10 = r7.timeStamp;
            r9.timestamp = r10;
            H.own(r6, "nativeEvent", r9);
            r1 = void 0;
            r6 = Reflect.apply(r8, r1, [r6]);
          } else {
            r6 = r7.persist;
            r6 = Reflect.apply(r6, r7, []);
            r4 = H.globalValue("setTimeout");
            r1 = void 0;
            r2 = make30498(r2);
            r2 = Reflect.apply(r4, r1, [r2, r5]);
            r3._hoverOutDelayTimeout = r2;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19575
  function make19575(env) {
    return H.capture(function fn19575() {
      "use strict";
      const value = {signal: null, nativeTimestamp: null};
      const value2 = env[0];
      value.signal = value2;
      const value3 = env[1];
      const get_nativeEvent = value3.nativeEvent;
      const get_timestamp = get_nativeEvent.timestamp;
      value.nativeTimestamp = get_timestamp;
      return value;
    }, env);
  }

  // F19576
  function make19576(env) {
    return H.capture(function fn19576() {
      "use strict";
      const value = env[1];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F30495
  function make30495(env) {
    return H.capture(function fn30495() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get__receiveSignal = value._receiveSignal;
      const value2 = env[0];
      Reflect.apply(get__receiveSignal, value, ["DELAY", value2]);
      return void 0;
    }, env);
  }

  // F30496
  function make30496(env) {
    return H.capture(function fn30496() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get__handleLongPress = value._handleLongPress;
      const value2 = env[0];
      Reflect.apply(get__handleLongPress, value, [value2]);
      return void 0;
    }, env);
  }

  // F30497
  function make30497(env) {
    return H.capture(function fn30497() {
      "use strict";
      const value = env[1];
      const value2 = env[0];
      const get_nativeEvent = value2.nativeEvent;
      const get_clientX = get_nativeEvent.clientX;
      const get_clientY = get_nativeEvent.clientY;
      const value3 = {};
      H.spread(value3, value2);
      const value4 = {clientX: null, clientY: null, pageX: null, pageY: null, timestamp: null};
      value4.clientX = get_clientX;
      value4.clientY = get_clientY;
      value4.pageX = get_clientX;
      value4.pageY = get_clientY;
      const get_timeStamp = value2.timeStamp;
      value4.timestamp = get_timeStamp;
      H.own(value3, "nativeEvent", value4);
      value(value3);
      return void 0;
    }, env);
  }

  // F30498
  function make30498(env) {
    return H.capture(function fn30498() {
      "use strict";
      const value = env[1];
      const value2 = env[0];
      const get_nativeEvent = value2.nativeEvent;
      const get_clientX = get_nativeEvent.clientX;
      const get_clientY = get_nativeEvent.clientY;
      const value3 = {};
      H.spread(value3, value2);
      const value4 = {clientX: null, clientY: null, pageX: null, pageY: null, timestamp: null};
      value4.clientX = get_clientX;
      value4.clientY = get_clientY;
      value4.pageX = get_clientX;
      value4.pageY = get_clientY;
      const get_timeStamp = value2.timeStamp;
      value4.timestamp = get_timeStamp;
      H.own(value3, "nativeEvent", value4);
      value(value3);
      return void 0;
    }, env);
  }

  return make278(void 0);
};
