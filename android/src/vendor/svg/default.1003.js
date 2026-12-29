// Metro 1003 · default
module.exports = function(H) {
  // F1004
  function make1004(env) {
    return H.capture(function module1003(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = {top: 20, left: 20, right: 20, bottom: 30};
      scope[2] = value3;
      scope[3] = 130;
      scope[4] = 500;
      scope[5] = 370;
      scope[6] = 10;
      scope[7] = 20;
      const value4 = {NOT_RESPONDER: "NOT_RESPONDER", RESPONDER_INACTIVE_PRESS_IN: "RESPONDER_INACTIVE_PRESS_IN", RESPONDER_INACTIVE_PRESS_OUT: "RESPONDER_INACTIVE_PRESS_OUT", RESPONDER_ACTIVE_PRESS_IN: "RESPONDER_ACTIVE_PRESS_IN", RESPONDER_ACTIVE_PRESS_OUT: "RESPONDER_ACTIVE_PRESS_OUT", RESPONDER_ACTIVE_LONG_PRESS_IN: "RESPONDER_ACTIVE_LONG_PRESS_IN", RESPONDER_ACTIVE_LONG_PRESS_OUT: "RESPONDER_ACTIVE_LONG_PRESS_OUT", ERROR: "ERROR"};
      scope[8] = value4;
      const value5 = {RESPONDER_ACTIVE_PRESS_OUT: true, RESPONDER_ACTIVE_PRESS_IN: true};
      scope[9] = value5;
      const value6 = {RESPONDER_INACTIVE_PRESS_IN: true, RESPONDER_ACTIVE_PRESS_IN: true, RESPONDER_ACTIVE_LONG_PRESS_IN: true};
      scope[10] = value6;
      const value7 = {RESPONDER_ACTIVE_LONG_PRESS_IN: true};
      scope[11] = value7;
      const value8 = {DELAY: "DELAY", RESPONDER_GRANT: "RESPONDER_GRANT", RESPONDER_RELEASE: "RESPONDER_RELEASE", RESPONDER_TERMINATED: "RESPONDER_TERMINATED", ENTER_PRESS_RECT: "ENTER_PRESS_RECT", LEAVE_PRESS_RECT: "LEAVE_PRESS_RECT", LONG_PRESS_DETECTED: "LONG_PRESS_DETECTED"};
      scope[12] = value8;
      const value9 = {NOT_RESPONDER: null, RESPONDER_INACTIVE_PRESS_IN: null, RESPONDER_INACTIVE_PRESS_OUT: null, RESPONDER_ACTIVE_PRESS_IN: null, RESPONDER_ACTIVE_PRESS_OUT: null, RESPONDER_ACTIVE_LONG_PRESS_IN: null, RESPONDER_ACTIVE_LONG_PRESS_OUT: null, ERROR: null};
      const value10 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_ERROR = value4.ERROR;
      value10.DELAY = get_ERROR;
      const get_RESPONDER_INACTIVE_PRESS_IN = value4.RESPONDER_INACTIVE_PRESS_IN;
      value10.RESPONDER_GRANT = get_RESPONDER_INACTIVE_PRESS_IN;
      const get_ERROR2 = value4.ERROR;
      value10.RESPONDER_RELEASE = get_ERROR2;
      const get_ERROR3 = value4.ERROR;
      value10.RESPONDER_TERMINATED = get_ERROR3;
      const get_ERROR4 = value4.ERROR;
      value10.ENTER_PRESS_RECT = get_ERROR4;
      const get_ERROR5 = value4.ERROR;
      value10.LEAVE_PRESS_RECT = get_ERROR5;
      const get_ERROR6 = value4.ERROR;
      value10.LONG_PRESS_DETECTED = get_ERROR6;
      value9.NOT_RESPONDER = value10;
      const value11 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_RESPONDER_ACTIVE_PRESS_IN = value4.RESPONDER_ACTIVE_PRESS_IN;
      value11.DELAY = get_RESPONDER_ACTIVE_PRESS_IN;
      const get_ERROR7 = value4.ERROR;
      value11.RESPONDER_GRANT = get_ERROR7;
      const get_NOT_RESPONDER = value4.NOT_RESPONDER;
      value11.RESPONDER_RELEASE = get_NOT_RESPONDER;
      const get_NOT_RESPONDER2 = value4.NOT_RESPONDER;
      value11.RESPONDER_TERMINATED = get_NOT_RESPONDER2;
      const get_RESPONDER_INACTIVE_PRESS_IN2 = value4.RESPONDER_INACTIVE_PRESS_IN;
      value11.ENTER_PRESS_RECT = get_RESPONDER_INACTIVE_PRESS_IN2;
      const get_RESPONDER_INACTIVE_PRESS_OUT = value4.RESPONDER_INACTIVE_PRESS_OUT;
      value11.LEAVE_PRESS_RECT = get_RESPONDER_INACTIVE_PRESS_OUT;
      const get_ERROR8 = value4.ERROR;
      value11.LONG_PRESS_DETECTED = get_ERROR8;
      value9.RESPONDER_INACTIVE_PRESS_IN = value11;
      const value12 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_RESPONDER_ACTIVE_PRESS_OUT = value4.RESPONDER_ACTIVE_PRESS_OUT;
      value12.DELAY = get_RESPONDER_ACTIVE_PRESS_OUT;
      const get_ERROR9 = value4.ERROR;
      value12.RESPONDER_GRANT = get_ERROR9;
      const get_NOT_RESPONDER3 = value4.NOT_RESPONDER;
      value12.RESPONDER_RELEASE = get_NOT_RESPONDER3;
      const get_NOT_RESPONDER4 = value4.NOT_RESPONDER;
      value12.RESPONDER_TERMINATED = get_NOT_RESPONDER4;
      const get_RESPONDER_INACTIVE_PRESS_IN3 = value4.RESPONDER_INACTIVE_PRESS_IN;
      value12.ENTER_PRESS_RECT = get_RESPONDER_INACTIVE_PRESS_IN3;
      const get_RESPONDER_INACTIVE_PRESS_OUT2 = value4.RESPONDER_INACTIVE_PRESS_OUT;
      value12.LEAVE_PRESS_RECT = get_RESPONDER_INACTIVE_PRESS_OUT2;
      const get_ERROR10 = value4.ERROR;
      value12.LONG_PRESS_DETECTED = get_ERROR10;
      value9.RESPONDER_INACTIVE_PRESS_OUT = value12;
      const value13 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_ERROR11 = value4.ERROR;
      value13.DELAY = get_ERROR11;
      const get_ERROR12 = value4.ERROR;
      value13.RESPONDER_GRANT = get_ERROR12;
      const get_NOT_RESPONDER5 = value4.NOT_RESPONDER;
      value13.RESPONDER_RELEASE = get_NOT_RESPONDER5;
      const get_NOT_RESPONDER6 = value4.NOT_RESPONDER;
      value13.RESPONDER_TERMINATED = get_NOT_RESPONDER6;
      const get_RESPONDER_ACTIVE_PRESS_IN2 = value4.RESPONDER_ACTIVE_PRESS_IN;
      value13.ENTER_PRESS_RECT = get_RESPONDER_ACTIVE_PRESS_IN2;
      const get_RESPONDER_ACTIVE_PRESS_OUT2 = value4.RESPONDER_ACTIVE_PRESS_OUT;
      value13.LEAVE_PRESS_RECT = get_RESPONDER_ACTIVE_PRESS_OUT2;
      const get_RESPONDER_ACTIVE_LONG_PRESS_IN = value4.RESPONDER_ACTIVE_LONG_PRESS_IN;
      value13.LONG_PRESS_DETECTED = get_RESPONDER_ACTIVE_LONG_PRESS_IN;
      value9.RESPONDER_ACTIVE_PRESS_IN = value13;
      const value14 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_ERROR13 = value4.ERROR;
      value14.DELAY = get_ERROR13;
      const get_ERROR14 = value4.ERROR;
      value14.RESPONDER_GRANT = get_ERROR14;
      const get_NOT_RESPONDER7 = value4.NOT_RESPONDER;
      value14.RESPONDER_RELEASE = get_NOT_RESPONDER7;
      const get_NOT_RESPONDER8 = value4.NOT_RESPONDER;
      value14.RESPONDER_TERMINATED = get_NOT_RESPONDER8;
      const get_RESPONDER_ACTIVE_PRESS_IN3 = value4.RESPONDER_ACTIVE_PRESS_IN;
      value14.ENTER_PRESS_RECT = get_RESPONDER_ACTIVE_PRESS_IN3;
      const get_RESPONDER_ACTIVE_PRESS_OUT3 = value4.RESPONDER_ACTIVE_PRESS_OUT;
      value14.LEAVE_PRESS_RECT = get_RESPONDER_ACTIVE_PRESS_OUT3;
      const get_ERROR15 = value4.ERROR;
      value14.LONG_PRESS_DETECTED = get_ERROR15;
      value9.RESPONDER_ACTIVE_PRESS_OUT = value14;
      const value15 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_ERROR16 = value4.ERROR;
      value15.DELAY = get_ERROR16;
      const get_ERROR17 = value4.ERROR;
      value15.RESPONDER_GRANT = get_ERROR17;
      const get_NOT_RESPONDER9 = value4.NOT_RESPONDER;
      value15.RESPONDER_RELEASE = get_NOT_RESPONDER9;
      const get_NOT_RESPONDER10 = value4.NOT_RESPONDER;
      value15.RESPONDER_TERMINATED = get_NOT_RESPONDER10;
      const get_RESPONDER_ACTIVE_LONG_PRESS_IN2 = value4.RESPONDER_ACTIVE_LONG_PRESS_IN;
      value15.ENTER_PRESS_RECT = get_RESPONDER_ACTIVE_LONG_PRESS_IN2;
      const get_RESPONDER_ACTIVE_LONG_PRESS_OUT = value4.RESPONDER_ACTIVE_LONG_PRESS_OUT;
      value15.LEAVE_PRESS_RECT = get_RESPONDER_ACTIVE_LONG_PRESS_OUT;
      const get_RESPONDER_ACTIVE_LONG_PRESS_IN3 = value4.RESPONDER_ACTIVE_LONG_PRESS_IN;
      value15.LONG_PRESS_DETECTED = get_RESPONDER_ACTIVE_LONG_PRESS_IN3;
      value9.RESPONDER_ACTIVE_LONG_PRESS_IN = value15;
      const value16 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_ERROR18 = value4.ERROR;
      value16.DELAY = get_ERROR18;
      const get_ERROR19 = value4.ERROR;
      value16.RESPONDER_GRANT = get_ERROR19;
      const get_NOT_RESPONDER11 = value4.NOT_RESPONDER;
      value16.RESPONDER_RELEASE = get_NOT_RESPONDER11;
      const get_NOT_RESPONDER12 = value4.NOT_RESPONDER;
      value16.RESPONDER_TERMINATED = get_NOT_RESPONDER12;
      const get_RESPONDER_ACTIVE_LONG_PRESS_IN4 = value4.RESPONDER_ACTIVE_LONG_PRESS_IN;
      value16.ENTER_PRESS_RECT = get_RESPONDER_ACTIVE_LONG_PRESS_IN4;
      const get_RESPONDER_ACTIVE_LONG_PRESS_OUT2 = value4.RESPONDER_ACTIVE_LONG_PRESS_OUT;
      value16.LEAVE_PRESS_RECT = get_RESPONDER_ACTIVE_LONG_PRESS_OUT2;
      const get_ERROR20 = value4.ERROR;
      value16.LONG_PRESS_DETECTED = get_ERROR20;
      value9.RESPONDER_ACTIVE_LONG_PRESS_OUT = value16;
      const value17 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_NOT_RESPONDER13 = value4.NOT_RESPONDER;
      value17.DELAY = get_NOT_RESPONDER13;
      const get_RESPONDER_INACTIVE_PRESS_IN4 = value4.RESPONDER_INACTIVE_PRESS_IN;
      value17.RESPONDER_GRANT = get_RESPONDER_INACTIVE_PRESS_IN4;
      const get_NOT_RESPONDER14 = value4.NOT_RESPONDER;
      value17.RESPONDER_RELEASE = get_NOT_RESPONDER14;
      const get_NOT_RESPONDER15 = value4.NOT_RESPONDER;
      value17.RESPONDER_TERMINATED = get_NOT_RESPONDER15;
      const get_NOT_RESPONDER16 = value4.NOT_RESPONDER;
      value17.ENTER_PRESS_RECT = get_NOT_RESPONDER16;
      const get_NOT_RESPONDER17 = value4.NOT_RESPONDER;
      value17.LEAVE_PRESS_RECT = get_NOT_RESPONDER17;
      const get_NOT_RESPONDER18 = value4.NOT_RESPONDER;
      value17.LONG_PRESS_DETECTED = get_NOT_RESPONDER18;
      value9.ERROR = value17;
      scope[13] = value9;
      scope[14] = make7840(void 0);
      scope[15] = make7841(void 0);
      const fn_touchableGetInitialState = make7842(void 0);
      scope[16] = fn_touchableGetInitialState;
      const value18 = {componentWillUnmount: null, touchableGetInitialState: null, touchableHandleStartShouldSetResponder: null, touchableHandleResponderTerminationRequest: null, touchableLongPressCancelsPress: null, touchableHandleResponderGrant: null, touchableHandleResponderRelease: null, touchableHandleResponderTerminate: null, touchableHandleResponderMove: null, touchableHandleFocus: null, touchableHandleBlur: null, touchableHandlePress: null, touchableHandleActivePressIn: null, touchableHandleActivePressOut: null, touchableHandleLongPress: null, touchableGetPressRectOffset: null, touchableGetHitSlop: null, touchableGetHighlightDelayMS: null, touchableGetLongPressDelayMS: null, touchableGetPressOutDelayMS: null, _remeasureMetricsOnActivation: null, _handleQueryLayout: null, _handleDelay: null, _handleLongDelay: null, _receiveSignal: null, _cancelLongPressDelayTimeout: null, _isHighlight: null, _savePressInLocation: null, _getDistanceBetweenPoints: null, _performSideEffectsForTransition: null, _startHighlight: null, _endHighlight: null};
      value18.componentWillUnmount = make7843(void 0);
      value18.touchableGetInitialState = fn_touchableGetInitialState;
      value18.touchableHandleStartShouldSetResponder = make7844(void 0);
      value18.touchableHandleResponderTerminationRequest = make7845(void 0);
      value18.touchableLongPressCancelsPress = make7846(void 0);
      value18.touchableHandleResponderGrant = make7847(scope);
      value18.touchableHandleResponderRelease = make7848(scope);
      value18.touchableHandleResponderTerminate = make7849(scope);
      value18.touchableHandleResponderMove = make7850(scope);
      value18.touchableHandleFocus = make7851(void 0);
      value18.touchableHandleBlur = make7852(void 0);
      value18.touchableHandlePress = make7853(void 0);
      value18.touchableHandleActivePressIn = make7854(void 0);
      value18.touchableHandleActivePressOut = make7855(void 0);
      value18.touchableHandleLongPress = make7856(void 0);
      value18.touchableGetPressRectOffset = make7857(scope);
      value18.touchableGetHitSlop = make7858(void 0);
      value18.touchableGetHighlightDelayMS = make7859(void 0);
      value18.touchableGetLongPressDelayMS = make7860(scope);
      value18.touchableGetPressOutDelayMS = make7861(void 0);
      value18._remeasureMetricsOnActivation = make7862(scope);
      value18._handleQueryLayout = make7863(void 0);
      value18._handleDelay = make7864(scope);
      value18._handleLongDelay = make7865(scope);
      value18._receiveSignal = make7866(scope);
      value18._cancelLongPressDelayTimeout = make7867(void 0);
      value18._isHighlight = make7868(scope);
      value18._savePressInLocation = make7869(scope);
      value18._getDistanceBetweenPoints = make7870(void 0);
      value18._performSideEffectsForTransition = make7871(scope);
      value18._startHighlight = make7872(void 0);
      value18._endHighlight = make7873(void 0);
      scope[17] = value18;
      const global_Object2 = H.globalValue("Object");
      const get_keys = global_Object2.keys;
      const value19 = Reflect.apply(get_keys, global_Object2, [value18]);
      scope[18] = value19;
      exports.default = make7874(scope);
      return void 0;
    }, env);
  }

  // F7840 · extractSingleTouch
  function make7840(env) {
    return H.capture(function extractSingleTouch(arg1) {
    }, env);
  }

  // F7841 · isMeasurable
  function make7841(env) {
    return H.capture(function isMeasurable(arg1) {
    }, env);
  }

  // F7842 · touchableGetInitialState
  function make7842(env) {
    return H.capture(function touchableGetInitialState() {
      const value = {touchable: null};
      const value2 = {touchState: void 0, responderID: null};
      value.touchable = value2;
      return value;
    }, env);
  }

  // F7843 · componentWillUnmount
  function make7843(env) {
    return H.capture(function componentWillUnmount() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.thisArg(this);
      r2 = r1.touchableDelayTimeout;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.touchableDelayTimeout;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r1.longPressDelayTimeout;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.longPressDelayTimeout;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r1.pressOutDelayTimeout;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1.pressOutDelayTimeout;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7844 · touchableHandleStartShouldSetResponder
  function make7844(env) {
    return H.capture(function touchableHandleStartShouldSetResponder(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.thisArg(this);
      r2 = r1.props;
      r2 = r2.onStartShouldSetResponder;
      if (!(r2)) {
        r1 = r1.props;
        r1 = r1.disabled;
        r0 = !r1;
        return r0;
      }
      r1 = arg1;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F7845 · touchableHandleResponderTerminationRequest
  function make7845(env) {
    return H.capture(function touchableHandleResponderTerminationRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.thisArg(this);
      r2 = r1.props;
      r2 = r2.onResponderTerminationRequest;
      if (!(r2)) {
        r1 = r1.props;
        r1 = r1.rejectResponderTermination;
        r0 = !r1;
        return r0;
      }
      r1 = arg1;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F7846 · touchableLongPressCancelsPress
  function make7846(env) {
    return H.capture(function touchableLongPressCancelsPress() {
      return true;
    }, env);
  }

  // F7847 · touchableHandleResponderGrant
  function make7847(env) {
    return H.capture(function touchableHandleResponderGrant(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = H.thisArg(this);
      r5 = H.scope(null);
      r5[1] = r6;
      r4 = arg1;
      r5[0] = r4;
      r3 = r6.props;
      r3 = r3.onResponderGrant;
      if (!(r3)) {
        r8 = r4.currentTarget;
        r7 = r4.persist;
        r7 = Reflect.apply(r7, r4, []);
        r7 = r6.pressOutDelayTimeout;
        if (r7) {
          r7 = globalThis;
          r9 = H.globalValue("clearTimeout");
          r7 = r6.pressOutDelayTimeout;
          r1 = void 0;
          r7 = Reflect.apply(r9, r1, [r7]);
        }
        r10 = env;
        r1 = null;
        r6.pressOutDelayTimeout = r1;
        r7 = r6.state;
        r9 = r7.touchable;
        r7 = r10[8];
        r7 = r7.NOT_RESPONDER;
        r9.touchState = r7;
        r7 = r6.state;
        r7 = r7.touchable;
        r7.responderID = r8;
        r8 = r6._receiveSignal;
        r7 = r10[12];
        r7 = r7.RESPONDER_GRANT;
        r7 = Reflect.apply(r8, r6, [r7, r4]);
        r8 = globalThis;
        r11 = H.globalValue("Math");
        r9 = r11.max;
        r7 = r6.touchableGetHighlightDelayMS;
        r7 = Reflect.apply(r7, r6, []);
        r0 = 0;
        r9 = Reflect.apply(r9, r11, [r7, r0]);
        r7 = H.globalValue("isNaN");
        r1 = void 0;
        r7 = Reflect.apply(r7, r1, [r9]);
        if (r7) {
          r9 = r10[3];
        }
        if (!(!(r9 === r0))) {
          r7 = r6._handleDelay;
          r7 = Reflect.apply(r7, r6, [r4]);
        } else {
          r11 = H.globalValue("setTimeout");
          r7 = make21075(r5);
          r7 = Reflect.apply(r11, r1, [r7, r9]);
          r6.touchableDelayTimeout = r7;
        }
        r12 = H.globalValue("Math");
        r11 = r12.max;
        r7 = r6.touchableGetLongPressDelayMS;
        r7 = Reflect.apply(r7, r6, []);
        r0 = 10;
        r7 = Reflect.apply(r11, r12, [r7, r0]);
        r11 = H.globalValue("isNaN");
        r11 = Reflect.apply(r11, r1, [r7]);
        if (r11) {
          r7 = r10[5];
        }
        r8 = H.globalValue("setTimeout");
        r7 = r7 + r9;
        r5 = make21076(r5);
        r5 = Reflect.apply(r8, r1, [r5, r7]);
        r6.longPressDelayTimeout = r5;
        return r1;
      }
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r4]);
      return r3;
    }, env);
  }

  // F7848 · touchableHandleResponderRelease
  function make7848(env) {
    return H.capture(function touchableHandleResponderRelease(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = H.thisArg(this);
      r2 = arg1;
      r1 = r5.props;
      r1 = r1.onResponderRelease;
      if (!(r1)) {
        r3 = env;
        r0 = null;
        r5.pressInLocation = r0;
        r4 = r5._receiveSignal;
        r3 = r3[12];
        r3 = r3.RESPONDER_RELEASE;
        r3 = Reflect.apply(r4, r5, [r3, r2]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F7849 · touchableHandleResponderTerminate
  function make7849(env) {
    return H.capture(function touchableHandleResponderTerminate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = H.thisArg(this);
      r2 = arg1;
      r1 = r5.props;
      r1 = r1.onResponderTerminate;
      if (!(r1)) {
        r3 = env;
        r0 = null;
        r5.pressInLocation = r0;
        r4 = r5._receiveSignal;
        r3 = r3[12];
        r3 = r3.RESPONDER_TERMINATED;
        r3 = Reflect.apply(r4, r5, [r3, r2]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F7850 · touchableHandleResponderMove
  function make7850(env) {
    return H.capture(function touchableHandleResponderMove(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = H.thisArg(this);
            r4 = arg1;
            r3 = r6.props;
            r3 = r3.onResponderMove;
            if (r3) { block = 611; continue; }
            r5 = r6.state;
            r5 = r5.touchable;
            r10 = r5.positionOnActivate;
            r7 = r5.dimensionsOnActivate;
            if (!r10) { block = 51; continue; }
            if (r7) { block = 55; continue; }
          case 51:
            r1 = void 0;
            return r1;
          case 55:
            r5 = env;
            r8 = r6.touchableGetPressRectOffset;
            r8 = Reflect.apply(r8, r6, []);
            r11 = r8.left;
            r1 = null;
            if (!(r11 == r1)) { block = 83; continue; }
            r11 = r5[7];
          case 83:
            r12 = r8.top;
            if (!(r12 == r1)) { block = 96; continue; }
            r12 = r5[7];
          case 96:
            r18 = r8.right;
            if (!(r18 == r1)) { block = 109; continue; }
            r18 = r5[7];
          case 109:
            r17 = r8.bottom;
            if (!(r17 == r1)) { block = 122; continue; }
            r17 = r5[7];
          case 122:
            r8 = r6.touchableGetHitSlop;
            r16 = Reflect.apply(r8, r6, []);
            r9 = r17;
            r13 = r18;
            r14 = r12;
            r15 = r11;
            if (!r16) { block = 212; continue; }
            r8 = r16.left;
            if (r8) { block = 157; continue; }
            r8 = 0;
          case 157:
            r8 = r11 + r8;
            r11 = r16.top;
            if (r11) { block = 171; continue; }
            r11 = 0;
          case 171:
            r11 = r12 + r11;
            r12 = r16.right;
            if (r12) { block = 185; continue; }
            r12 = 0;
          case 185:
            r12 = r18 + r12;
            r16 = r16.bottom;
            if (r16) { block = 199; continue; }
            r16 = 0;
          case 199:
            r9 = r17 + r16;
            r13 = r12;
            r14 = r11;
            r15 = r8;
          case 212:
            r11 = r5[14];
            r8 = r4.nativeEvent;
            if (typeof r11 === "function") { block = 239; continue; }
            r22 = "Trying to call a non-function";
            r11 = H.invalid(r22);
          case 239:
            r12 = r8.touches;
            r11 = r8.changedTouches;
            r16 = r12;
            if (!r16) { block = 268; continue; }
            r17 = r12.length;
            r0 = 0;
            r16 = r17 > r0;
          case 268:
            r17 = r11;
            if (!r17) { block = 285; continue; }
            r18 = r11.length;
            r0 = 0;
            r17 = r18 > r0;
          case 285:
            if (r16) { block = 297; continue; }
            if (!r17) { block = 297; continue; }
            r11 = r11[0];
            block = 307; continue;
          case 297:
            if (!r16) { block = 304; continue; }
            r8 = r12[0];
          case 304:
            r11 = r8;
          case 307:
            r12 = r11;
            if (!r11) { block = 319; continue; }
            r12 = r11.pageX;
          case 319:
            r8 = r11;
            if (!r8) { block = 331; continue; }
            r8 = r11.pageY;
          case 331:
            r11 = r6.pressInLocation;
            if (!r11) { block = 401; continue; }
            r17 = r6._getDistanceBetweenPoints;
            r11 = r6.pressInLocation;
            r20 = r11.pageX;
            r11 = r6.pressInLocation;
            r19 = r11.pageY;
            r23 = r6;
            r22 = r12;
            r21 = r8;
            r11 = Reflect.apply(r17, r23, [r22, r21, r20, r19]);
            r1 = r5[6];
            if (!(r11 > r1)) { block = 401; continue; }
            r11 = r6._cancelLongPressDelayTimeout;
            r11 = Reflect.apply(r11, r6, []);
          case 401:
            r11 = r10.left;
            r11 = r11 - r15;
            r1 = r12 > r11;
            if (!r1) { block = 430; continue; }
            r11 = r10.top;
            r11 = r11 - r14;
            r1 = r8 > r11;
          case 430:
            if (!r1) { block = 455; continue; }
            r14 = r10.left;
            r11 = r7.width;
            r11 = r14 + r11;
            r11 = r11 + r13;
            r1 = r12 < r11;
          case 455:
            if (!r1) { block = 480; continue; }
            r10 = r10.top;
            r7 = r7.height;
            r7 = r10 + r7;
            r7 = r7 + r9;
            r1 = r8 < r7;
          case 480:
            if (r1) { block = 517; continue; }
            r7 = r6._cancelLongPressDelayTimeout;
            r7 = Reflect.apply(r7, r6, []);
            r8 = r6._receiveSignal;
            r7 = r5[12];
            r7 = r7.LEAVE_PRESS_RECT;
            r7 = Reflect.apply(r8, r6, [r7, r4]);
            block = 607; continue;
          case 517:
            r7 = r6.state;
            r7 = r7.touchable;
            r7 = r7.touchState;
            r9 = r6._receiveSignal;
            r8 = r5[12];
            r8 = r8.ENTER_PRESS_RECT;
            r8 = Reflect.apply(r9, r6, [r8, r4]);
            r8 = r6.state;
            r8 = r8.touchable;
            r9 = r8.touchState;
            r5 = r5[8];
            r8 = r5.RESPONDER_INACTIVE_PRESS_IN;
            if (!(r9 === r8)) { block = 607; continue; }
            r5 = r5.RESPONDER_INACTIVE_PRESS_IN;
            if (r7 === r5) { block = 607; continue; }
            r5 = r6._cancelLongPressDelayTimeout;
            r5 = Reflect.apply(r5, r6, []);
          case 607:
            r1 = void 0;
            return r1;
          case 611:
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r4]);
            return r3;
        }
      }
    }, env);
  }

  // F7851 · touchableHandleFocus
  function make7851(env) {
    return H.capture(function touchableHandleFocus(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.thisArg(this);
      r2 = r1.props;
      r2 = r2.onFocus;
      if (r2) {
        r3 = arg1;
        r2 = r1.props;
        r1 = r2.onFocus;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7852 · touchableHandleBlur
  function make7852(env) {
    return H.capture(function touchableHandleBlur(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.thisArg(this);
      r2 = r1.props;
      r2 = r2.onBlur;
      if (r2) {
        r3 = arg1;
        r2 = r1.props;
        r1 = r2.onBlur;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7853 · touchableHandlePress
  function make7853(env) {
    return H.capture(function touchableHandlePress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.thisArg(this);
      r1 = r1.props;
      r2 = r1.onPress;
      if (r2) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7854 · touchableHandleActivePressIn
  function make7854(env) {
    return H.capture(function touchableHandleActivePressIn(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.thisArg(this);
      r1 = r1.props;
      r2 = r1.onPressIn;
      if (r2) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7855 · touchableHandleActivePressOut
  function make7855(env) {
    return H.capture(function touchableHandleActivePressOut(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.thisArg(this);
      r1 = r1.props;
      r2 = r1.onPressOut;
      if (r2) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7856 · touchableHandleLongPress
  function make7856(env) {
    return H.capture(function touchableHandleLongPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.thisArg(this);
      r1 = r1.props;
      r2 = r1.onLongPress;
      if (r2) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7857 · touchableGetPressRectOffset
  function make7857(env) {
    return H.capture(function touchableGetPressRectOffset() {
      var r0, r1;
      r0 = H.thisArg(this);
      r0 = r0.props;
      r0 = r0.pressRetentionOffset;
      if (!(r0)) {
        r1 = env;
        r0 = r1[2];
      }
      return r0;
    }, env);
  }

  // F7858 · touchableGetHitSlop
  function make7858(env) {
    return H.capture(function touchableGetHitSlop() {
      const value = H.thisArg(this);
      const get_props = value.props;
      return get_props.hitSlop;
    }, env);
  }

  // F7859 · touchableGetHighlightDelayMS
  function make7859(env) {
    return H.capture(function touchableGetHighlightDelayMS() {
      var r0, r1;
      r1 = H.thisArg(this);
      r1 = r1.props;
      r1 = r1.delayPressIn;
      if (!(r1)) {
        r1 = 0;
      }
      return r1;
    }, env);
  }

  // F7860 · touchableGetLongPressDelayMS
  function make7860(env) {
    return H.capture(function touchableGetLongPressDelayMS() {
      var r0, r1, r2, r3;
      r1 = H.thisArg(this);
      r1 = r1.props;
      r2 = r1.delayLongPress;
      r1 = 0;
      if (!(r2 === r1)) {
        if (!(r2)) {
          r3 = env;
          r2 = r3[4];
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F7861 · touchableGetPressOutDelayMS
  function make7861(env) {
    return H.capture(function touchableGetPressOutDelayMS() {
      var r0, r1;
      r1 = H.thisArg(this);
      r1 = r1.props;
      r1 = r1.delayPressOut;
      if (!(r1)) {
        r1 = 0;
      }
      return r1;
    }, env);
  }

  // F7862 · _remeasureMetricsOnActivation
  function make7862(env) {
    return H.capture(function _remeasureMetricsOnActivation() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = H.thisArg(this);
            r4 = r3.state;
            r4 = r4.touchable;
            r5 = r4.responderID;
            r0 = null;
            if (r5 == r0) { block = 181; continue; }
            r4 = env;
            r6 = r4[15];
            if (typeof r6 === "function") { block = 53; continue; }
            r8 = "Trying to call a non-function";
            r4 = H.invalid(r8);
          case 53:
            r1 = r5 != r0;
            if (!r1) { block = 65; continue; }
            r1 = typeof r5 === "object";
          case 65:
            if (!r1) { block = 79; continue; }
            r4 = r5.measure;
            r1 = typeof r4 === "function";
          case 79:
            if (r1) { block = 160; continue; }
            r4 = r3.root;
            if (typeof r6 === "function") { block = 106; continue; }
            r8 = "Trying to call a non-function";
            r6 = H.invalid(r8);
          case 106:
            r0 = r4 != r0;
            if (!r0) { block = 118; continue; }
            r0 = typeof r4 === "object";
          case 118:
            if (!r0) { block = 132; continue; }
            r4 = r4.measure;
            r0 = typeof r4 === "function";
          case 132:
            if (!r0) { block = 177; continue; }
            r7 = r3.root;
            r6 = r7.measure;
            r4 = r3._handleQueryLayout;
            r4 = Reflect.apply(r6, r7, [r4]);
            block = 177; continue;
          case 160:
            r4 = r5.measure;
            r3 = r3._handleQueryLayout;
            r3 = Reflect.apply(r4, r5, [r3]);
          case 177:
            r0 = void 0;
            return r0;
          case 181:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F7863 · _handleQueryLayout
  function make7863(env) {
    return H.capture(function _handleQueryLayout(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r4 = arg3;
      r3 = arg4;
      r7 = arg5;
      r6 = arg6;
      r1 = arg1;
      if (!(r1)) {
        r1 = arg2;
        if (!(r1)) {
          if (!(r4)) {
            if (!(r3)) {
              if (!(r7)) {
                if (!(r6)) {
                  r0 = void 0;
                  return r0;
                }
              }
            }
          }
        }
      }
      r1 = H.thisArg(this);
      r2 = r1.state;
      r5 = r2.touchable;
      r2 = {left: null, top: null};
      r2.left = r7;
      r2.top = r6;
      r5.positionOnActivate = r2;
      r1 = r1.state;
      r2 = r1.touchable;
      r1 = {width: null, height: null};
      r1.width = r4;
      r1.height = r3;
      r2.dimensionsOnActivate = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7864 · _handleDelay
  function make7864(env) {
    return H.capture(function _handleDelay(arg1) {
      const value = H.thisArg(this);
      value.touchableDelayTimeout = null;
      const get__receiveSignal = value._receiveSignal;
      const value2 = env[12];
      const get_DELAY = value2.DELAY;
      Reflect.apply(get__receiveSignal, value, [get_DELAY, arg1]);
      return void 0;
    }, env);
  }

  // F7865 · _handleLongDelay
  function make7865(env) {
    return H.capture(function _handleLongDelay(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.thisArg(this);
            r1 = env;
            r0 = null;
            r4.longPressDelayTimeout = r0;
            r2 = r4.state;
            r2 = r2.touchable;
            r3 = r2.touchState;
            r2 = r1[8];
            r5 = r2.RESPONDER_ACTIVE_PRESS_IN;
            if (r3 === r5) { block = 54; continue; }
            r2 = r2.RESPONDER_ACTIVE_LONG_PRESS_IN;
            if (!(r3 === r2)) { block = 79; continue; }
          case 54:
            r3 = arg1;
            r2 = r4._receiveSignal;
            r1 = r1[12];
            r1 = r1.LONG_PRESS_DETECTED;
            r1 = Reflect.apply(r2, r4, [r1, r3]);
          case 79:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F7866 · _receiveSignal
  function make7866(env) {
    return H.capture(function _receiveSignal(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = H.thisArg(this);
      r3 = env;
      r7 = arg1;
      r2 = r1.state;
      r2 = r2.touchable;
      r4 = r2.responderID;
      r2 = r1.state;
      r2 = r2.touchable;
      r6 = r2.touchState;
      r2 = r6;
      if (r2) {
        r5 = r3[13];
        r5 = r5[r6];
        r2 = r5[r7];
      }
      if (!(r4)) {
        r4 = r3[12];
        r4 = r4.RESPONDER_RELEASE;
        if (!(!(r7 === r4))) {
          r0 = void 0;
          return r0;
        }
      }
      if (!(r2)) {
        r4 = globalThis;
        r8 = H.globalValue("Error");
        r4 = H.globalValue("HermesInternal");
        r10 = r4.concat;
        r11 = "` for responder";
        r13 = "` or state `";
        r15 = "Unrecognized signal `";
        r14 = r7;
        r12 = r6;
        r14 = Reflect.apply(r10, r15, [r14, r13, r12, r11]);
        r5 = void 0;
        r15 = r5;
        r4 = Reflect.construct(r8, [r14]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r3 = r3[8];
      r3 = r3.ERROR;
      if (!(r2 === r3)) {
        if (!(r6 === r2)) {
          r11 = arg2;
          r3 = r1._performSideEffectsForTransition;
          r15 = r1;
          r14 = r6;
          r13 = r2;
          r12 = r7;
          r3 = Reflect.apply(r3, r15, [r14, r13, r12, r11]);
          r1 = r1.state;
          r1 = r1.touchable;
          r1.touchState = r2;
        }
        r0 = void 0;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r11 = "` for responder";
      r13 = "` with signal `";
      r15 = "Cannot transition from `";
      r14 = r6;
      r12 = r7;
      r14 = Reflect.apply(r5, r15, [r14, r13, r12, r11]);
      r2 = void 0;
      r15 = r2;
      r1 = Reflect.construct(r3, [r14]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F7867 · _cancelLongPressDelayTimeout
  function make7867(env) {
    return H.capture(function _cancelLongPressDelayTimeout() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.thisArg(this);
      r2 = r1.longPressDelayTimeout;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.longPressDelayTimeout;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = null;
      r1.longPressDelayTimeout = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7868 · _isHighlight
  function make7868(env) {
    return H.capture(function _isHighlight(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r2 = env;
      r2 = r2[8];
      r4 = r2.RESPONDER_ACTIVE_PRESS_IN;
      r0 = r3 === r4;
      if (!(r0)) {
        r2 = r2.RESPONDER_ACTIVE_LONG_PRESS_IN;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F7869 · _savePressInLocation
  function make7869(env) {
    return H.capture(function _savePressInLocation(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r2 = r2[14];
            r3 = arg1;
            r3 = r3.nativeEvent;
            if (typeof r2 === "function") { block = 33; continue; }
            r8 = "Trying to call a non-function";
            r2 = H.invalid(r8);
          case 33:
            r4 = r3.touches;
            r2 = r3.changedTouches;
            r5 = r4;
            if (!r5) { block = 62; continue; }
            r6 = r4.length;
            r0 = 0;
            r5 = r6 > r0;
          case 62:
            r6 = r2;
            if (!r6) { block = 79; continue; }
            r7 = r2.length;
            r0 = 0;
            r6 = r7 > r0;
          case 79:
            if (r5) { block = 91; continue; }
            if (!r6) { block = 91; continue; }
            r2 = r2[0];
            block = 101; continue;
          case 91:
            if (!r5) { block = 98; continue; }
            r3 = r4[0];
          case 98:
            r2 = r3;
          case 101:
            r7 = r2;
            if (!r2) { block = 113; continue; }
            r7 = r2.pageX;
          case 113:
            r6 = r2;
            if (!r2) { block = 125; continue; }
            r6 = r2.pageY;
          case 125:
            r5 = r2;
            if (!r2) { block = 137; continue; }
            r5 = r2.locationX;
          case 137:
            r4 = r2;
            if (!r4) { block = 149; continue; }
            r4 = r2.locationY;
          case 149:
            r3 = H.thisArg(this);
            r2 = {pageX: null, pageY: null, locationX: null, locationY: null};
            r2.pageX = r7;
            r2.pageY = r6;
            r2.locationX = r5;
            r2.locationY = r4;
            r3.pressInLocation = r2;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F7870 · _getDistanceBetweenPoints
  function make7870(env) {
    return H.capture(function _getDistanceBetweenPoints(arg1, arg2, arg3, arg4) {
      const value = arg1 - arg3;
      const value2 = arg2 - arg4;
      const global_Math = H.globalValue("Math");
      const get_sqrt = global_Math.sqrt;
      const value3 = value * value;
      const value4 = value2 * value2;
      const value5 = value3 + value4;
      return Reflect.apply(get_sqrt, global_Math, [value5]);
    }, env);
  }

  // F7871 · _performSideEffectsForTransition
  function make7871(env) {
    return H.capture(function _performSideEffectsForTransition(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = H.thisArg(this);
            r4 = env;
            r9 = arg1;
            r12 = arg2;
            r10 = arg3;
            r5 = r3._isHighlight;
            r6 = Reflect.apply(r5, r3, [r9]);
            r5 = r3._isHighlight;
            r7 = Reflect.apply(r5, r3, [r12]);
            r8 = r4[12];
            r5 = r8.RESPONDER_TERMINATED;
            r0 = r10 === r5;
            if (r0) { block = 63; continue; }
            r5 = r8.RESPONDER_RELEASE;
            r0 = r10 === r5;
          case 63:
            if (!r0) { block = 76; continue; }
            r5 = r3._cancelLongPressDelayTimeout;
            r5 = Reflect.apply(r5, r3, []);
          case 76:
            r5 = r4[8];
            r11 = r5.NOT_RESPONDER;
            r0 = r9 === r11;
            if (!r0) { block = 103; continue; }
            r5 = r5.RESPONDER_INACTIVE_PRESS_IN;
            r0 = r12 === r5;
          case 103:
            r11 = r4[9];
            r13 = r11[r9];
            r5 = !r13;
            if (r13) { block = 121; continue; }
            r5 = r11[r12];
          case 121:
            if (r0) { block = 127; continue; }
            if (!r5) { block = 137; continue; }
          case 127:
            r5 = r3._remeasureMetricsOnActivation;
            r5 = Reflect.apply(r5, r3, []);
          case 137:
            r5 = arg4;
            r11 = r4[10];
            r12 = r11[r9];
            if (!r12) { block = 172; continue; }
            r12 = r8.LONG_PRESS_DETECTED;
            if (!(r10 === r12)) { block = 172; continue; }
            r12 = r3.touchableHandleLongPress;
            r12 = Reflect.apply(r12, r3, [r5]);
          case 172:
            if (!r7) { block = 191; continue; }
            if (r6) { block = 191; continue; }
            r12 = r3._startHighlight;
            r12 = Reflect.apply(r12, r3, [r5]);
            block = 208; continue;
          case 191:
            if (r7) { block = 208; continue; }
            if (!r6) { block = 208; continue; }
            r12 = r3._endHighlight;
            r12 = Reflect.apply(r12, r3, [r5]);
          case 208:
            r11 = r11[r9];
            if (!r11) { block = 385; continue; }
            r8 = r8.RESPONDER_RELEASE;
            if (!(r10 === r8)) { block = 385; continue; }
            r8 = r3.props;
            r8 = r8.onLongPress;
            r0 = !r8;
            r8 = r4[11];
            r10 = r8[r9];
            r1 = !r10;
            r1 = !r1;
            if (!r1) { block = 287; continue; }
            r2 = !r0;
            r0 = !r2;
            if (!r2) { block = 284; continue; }
            r10 = r3.touchableLongPressCancelsPress;
            r10 = Reflect.apply(r10, r3, []);
            r0 = !r10;
          case 284:
            r1 = r0;
          case 287:
            r8 = r8[r9];
            r0 = !r8;
            if (!r8) { block = 300; continue; }
            r0 = r1;
          case 300:
            if (!r0) { block = 385; continue; }
            if (r7) { block = 331; continue; }
            if (r6) { block = 331; continue; }
            r6 = r3._startHighlight;
            r6 = Reflect.apply(r6, r3, [r5]);
            r6 = r3._endHighlight;
            r6 = Reflect.apply(r6, r3, [r5]);
          case 331:
            r6 = r3.props;
            r6 = r6.touchSoundDisabled;
            if (r6) { block = 374; continue; }
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[1];
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.playTouchSound;
            r4 = Reflect.apply(r4, r0, []);
          case 374:
            r4 = r3.touchableHandlePress;
            r4 = Reflect.apply(r4, r3, [r5]);
          case 385:
            r4 = r3.touchableDelayTimeout;
            if (!r4) { block = 415; continue; }
            r4 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r4 = r3.touchableDelayTimeout;
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
          case 415:
            r0 = null;
            r3.touchableDelayTimeout = r0;
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F7872 · _startHighlight
  function make7872(env) {
    return H.capture(function _startHighlight(arg1) {
      const value = H.thisArg(this);
      const get__savePressInLocation = value._savePressInLocation;
      Reflect.apply(get__savePressInLocation, value, [arg1]);
      const get_touchableHandleActivePressIn = value.touchableHandleActivePressIn;
      Reflect.apply(get_touchableHandleActivePressIn, value, [arg1]);
      return void 0;
    }, env);
  }

  // F7873 · _endHighlight
  function make7873(env) {
    return H.capture(function _endHighlight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.thisArg(this);
      r1 = H.scope(env);
      r1[1] = r2;
      r5 = arg1;
      r1[0] = r5;
      r3 = r2.touchableGetPressOutDelayMS;
      r4 = Reflect.apply(r3, r2, []);
      if (!(r4)) {
        r3 = r2.touchableHandleActivePressOut;
        r3 = Reflect.apply(r3, r2, [r5]);
      } else {
        r3 = globalThis;
        r3 = H.globalValue("setTimeout");
        r0 = void 0;
        r1 = make21077(r1);
        r1 = Reflect.apply(r3, r0, [r1, r4]);
        r2.pressOutDelayTimeout = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7874 · _default
  function make7874(env) {
    return H.capture(function _default(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = arg1;
              r0 = void 0;
              r6 = void 0;
              r5 = void 0;
              r7 = r1[18];
              r3 = r7;
              r4 = H.begin(r3);
            case 22:
              handler = -1;
              r7 = r3;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 100; continue; }
              handler = 93;
              r6 = r8;
              r7 = r1[17];
              r7 = r7[r8];
              r5 = r7;
              if (typeof r7 === "function") { block = 70; continue; }
              r8 = r6;
              r7 = r5;
              r2[r8] = r7;
              block = 91; continue;
            case 70:
              handler = 93;
              r8 = r6;
              r9 = r5;
              r7 = r9.bind;
              r7 = Reflect.apply(r7, r9, [r2]);
              r2[r8] = r7;
            case 91:
              handler = 93;
              block = 22; continue;
            case 93:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 100:
              handler = -1;
              r1 = r1[16];
              r1 = Reflect.apply(r1, r0, []);
              r2.state = r1;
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

  // F21075
  function make21075(env) {
    return H.capture(function fn21075() {
      const value = env[1];
      const get__handleDelay = value._handleDelay;
      const value2 = env[0];
      return Reflect.apply(get__handleDelay, value, [value2]);
    }, env);
  }

  // F21076
  function make21076(env) {
    return H.capture(function fn21076() {
      const value = env[1];
      const get__handleLongDelay = value._handleLongDelay;
      const value2 = env[0];
      return Reflect.apply(get__handleLongDelay, value, [value2]);
    }, env);
  }

  // F21077
  function make21077(env) {
    return H.capture(function fn21077() {
      const value = env[1];
      const get_touchableHandleActivePressOut = value.touchableHandleActivePressOut;
      const value2 = env[0];
      Reflect.apply(get_touchableHandleActivePressOut, value, [value2]);
      return void 0;
    }, env);
  }

  return make1004(void 0);
};
