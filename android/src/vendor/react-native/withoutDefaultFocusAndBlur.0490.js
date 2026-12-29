// Metro 490 · withoutDefaultFocusAndBlur
module.exports = function(H) {
  // F491
  function make491(env) {
    return H.capture(function module490(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[3] = value13;
      const value14 = dependencies[0];
      const imported9 = metroRequire(value14);
      const get_default5 = imported9.default;
      const value15 = dependencies[5];
      const imported10 = metroRequire(value15);
      const value16 = Reflect.apply(get_default5, imported9, [imported10]);
      scope[4] = value16;
      const value17 = dependencies[6];
      const imported11 = metroRequire(value17);
      const get_default6 = imported11.default;
      const value18 = dependencies[7];
      const imported12 = metroRequire(value18);
      Reflect.apply(get_default6, imported11, [imported12]);
      const value19 = dependencies[8];
      metroRequire(value19);
      scope[5] = make5572(void 0);
      const value20 = {NOT_RESPONDER: "NOT_RESPONDER", RESPONDER_INACTIVE_PRESS_IN: "RESPONDER_INACTIVE_PRESS_IN", RESPONDER_INACTIVE_PRESS_OUT: "RESPONDER_INACTIVE_PRESS_OUT", RESPONDER_ACTIVE_PRESS_IN: "RESPONDER_ACTIVE_PRESS_IN", RESPONDER_ACTIVE_PRESS_OUT: "RESPONDER_ACTIVE_PRESS_OUT", RESPONDER_ACTIVE_LONG_PRESS_IN: "RESPONDER_ACTIVE_LONG_PRESS_IN", RESPONDER_ACTIVE_LONG_PRESS_OUT: "RESPONDER_ACTIVE_LONG_PRESS_OUT", ERROR: "ERROR"};
      scope[6] = value20;
      const value21 = {NOT_RESPONDER: false, RESPONDER_INACTIVE_PRESS_IN: false, RESPONDER_INACTIVE_PRESS_OUT: false, RESPONDER_ACTIVE_PRESS_IN: false, RESPONDER_ACTIVE_PRESS_OUT: false, RESPONDER_ACTIVE_LONG_PRESS_IN: false, RESPONDER_ACTIVE_LONG_PRESS_OUT: false, ERROR: false};
      const value22 = {};
      H.spread(value22, value21);
      H.own(value22, "RESPONDER_ACTIVE_PRESS_OUT", true);
      H.own(value22, "RESPONDER_ACTIVE_PRESS_IN", true);
      scope[7] = value22;
      const value23 = {};
      H.spread(value23, value21);
      H.own(value23, "RESPONDER_INACTIVE_PRESS_IN", true);
      H.own(value23, "RESPONDER_ACTIVE_PRESS_IN", true);
      H.own(value23, "RESPONDER_ACTIVE_LONG_PRESS_IN", true);
      scope[8] = value23;
      const value24 = {};
      H.spread(value24, value21);
      H.own(value24, "RESPONDER_ACTIVE_LONG_PRESS_IN", true);
      scope[9] = value24;
      const value25 = {DELAY: "DELAY", RESPONDER_GRANT: "RESPONDER_GRANT", RESPONDER_RELEASE: "RESPONDER_RELEASE", RESPONDER_TERMINATED: "RESPONDER_TERMINATED", ENTER_PRESS_RECT: "ENTER_PRESS_RECT", LEAVE_PRESS_RECT: "LEAVE_PRESS_RECT", LONG_PRESS_DETECTED: "LONG_PRESS_DETECTED"};
      scope[10] = value25;
      const value26 = {NOT_RESPONDER: null, RESPONDER_INACTIVE_PRESS_IN: null, RESPONDER_INACTIVE_PRESS_OUT: null, RESPONDER_ACTIVE_PRESS_IN: null, RESPONDER_ACTIVE_PRESS_OUT: null, RESPONDER_ACTIVE_LONG_PRESS_IN: null, RESPONDER_ACTIVE_LONG_PRESS_OUT: null, error: null};
      const value27 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_ERROR = value20.ERROR;
      value27.DELAY = get_ERROR;
      const get_RESPONDER_INACTIVE_PRESS_IN = value20.RESPONDER_INACTIVE_PRESS_IN;
      value27.RESPONDER_GRANT = get_RESPONDER_INACTIVE_PRESS_IN;
      const get_ERROR2 = value20.ERROR;
      value27.RESPONDER_RELEASE = get_ERROR2;
      const get_ERROR3 = value20.ERROR;
      value27.RESPONDER_TERMINATED = get_ERROR3;
      const get_ERROR4 = value20.ERROR;
      value27.ENTER_PRESS_RECT = get_ERROR4;
      const get_ERROR5 = value20.ERROR;
      value27.LEAVE_PRESS_RECT = get_ERROR5;
      const get_ERROR6 = value20.ERROR;
      value27.LONG_PRESS_DETECTED = get_ERROR6;
      value26.NOT_RESPONDER = value27;
      const value28 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_RESPONDER_ACTIVE_PRESS_IN = value20.RESPONDER_ACTIVE_PRESS_IN;
      value28.DELAY = get_RESPONDER_ACTIVE_PRESS_IN;
      const get_ERROR7 = value20.ERROR;
      value28.RESPONDER_GRANT = get_ERROR7;
      const get_NOT_RESPONDER = value20.NOT_RESPONDER;
      value28.RESPONDER_RELEASE = get_NOT_RESPONDER;
      const get_NOT_RESPONDER2 = value20.NOT_RESPONDER;
      value28.RESPONDER_TERMINATED = get_NOT_RESPONDER2;
      const get_RESPONDER_INACTIVE_PRESS_IN2 = value20.RESPONDER_INACTIVE_PRESS_IN;
      value28.ENTER_PRESS_RECT = get_RESPONDER_INACTIVE_PRESS_IN2;
      const get_RESPONDER_INACTIVE_PRESS_OUT = value20.RESPONDER_INACTIVE_PRESS_OUT;
      value28.LEAVE_PRESS_RECT = get_RESPONDER_INACTIVE_PRESS_OUT;
      const get_ERROR8 = value20.ERROR;
      value28.LONG_PRESS_DETECTED = get_ERROR8;
      value26.RESPONDER_INACTIVE_PRESS_IN = value28;
      const value29 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_RESPONDER_ACTIVE_PRESS_OUT = value20.RESPONDER_ACTIVE_PRESS_OUT;
      value29.DELAY = get_RESPONDER_ACTIVE_PRESS_OUT;
      const get_ERROR9 = value20.ERROR;
      value29.RESPONDER_GRANT = get_ERROR9;
      const get_NOT_RESPONDER3 = value20.NOT_RESPONDER;
      value29.RESPONDER_RELEASE = get_NOT_RESPONDER3;
      const get_NOT_RESPONDER4 = value20.NOT_RESPONDER;
      value29.RESPONDER_TERMINATED = get_NOT_RESPONDER4;
      const get_RESPONDER_INACTIVE_PRESS_IN3 = value20.RESPONDER_INACTIVE_PRESS_IN;
      value29.ENTER_PRESS_RECT = get_RESPONDER_INACTIVE_PRESS_IN3;
      const get_RESPONDER_INACTIVE_PRESS_OUT2 = value20.RESPONDER_INACTIVE_PRESS_OUT;
      value29.LEAVE_PRESS_RECT = get_RESPONDER_INACTIVE_PRESS_OUT2;
      const get_ERROR10 = value20.ERROR;
      value29.LONG_PRESS_DETECTED = get_ERROR10;
      value26.RESPONDER_INACTIVE_PRESS_OUT = value29;
      const value30 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_ERROR11 = value20.ERROR;
      value30.DELAY = get_ERROR11;
      const get_ERROR12 = value20.ERROR;
      value30.RESPONDER_GRANT = get_ERROR12;
      const get_NOT_RESPONDER5 = value20.NOT_RESPONDER;
      value30.RESPONDER_RELEASE = get_NOT_RESPONDER5;
      const get_NOT_RESPONDER6 = value20.NOT_RESPONDER;
      value30.RESPONDER_TERMINATED = get_NOT_RESPONDER6;
      const get_RESPONDER_ACTIVE_PRESS_IN2 = value20.RESPONDER_ACTIVE_PRESS_IN;
      value30.ENTER_PRESS_RECT = get_RESPONDER_ACTIVE_PRESS_IN2;
      const get_RESPONDER_ACTIVE_PRESS_OUT2 = value20.RESPONDER_ACTIVE_PRESS_OUT;
      value30.LEAVE_PRESS_RECT = get_RESPONDER_ACTIVE_PRESS_OUT2;
      const get_RESPONDER_ACTIVE_LONG_PRESS_IN = value20.RESPONDER_ACTIVE_LONG_PRESS_IN;
      value30.LONG_PRESS_DETECTED = get_RESPONDER_ACTIVE_LONG_PRESS_IN;
      value26.RESPONDER_ACTIVE_PRESS_IN = value30;
      const value31 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_ERROR13 = value20.ERROR;
      value31.DELAY = get_ERROR13;
      const get_ERROR14 = value20.ERROR;
      value31.RESPONDER_GRANT = get_ERROR14;
      const get_NOT_RESPONDER7 = value20.NOT_RESPONDER;
      value31.RESPONDER_RELEASE = get_NOT_RESPONDER7;
      const get_NOT_RESPONDER8 = value20.NOT_RESPONDER;
      value31.RESPONDER_TERMINATED = get_NOT_RESPONDER8;
      const get_RESPONDER_ACTIVE_PRESS_IN3 = value20.RESPONDER_ACTIVE_PRESS_IN;
      value31.ENTER_PRESS_RECT = get_RESPONDER_ACTIVE_PRESS_IN3;
      const get_RESPONDER_ACTIVE_PRESS_OUT3 = value20.RESPONDER_ACTIVE_PRESS_OUT;
      value31.LEAVE_PRESS_RECT = get_RESPONDER_ACTIVE_PRESS_OUT3;
      const get_ERROR15 = value20.ERROR;
      value31.LONG_PRESS_DETECTED = get_ERROR15;
      value26.RESPONDER_ACTIVE_PRESS_OUT = value31;
      const value32 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_ERROR16 = value20.ERROR;
      value32.DELAY = get_ERROR16;
      const get_ERROR17 = value20.ERROR;
      value32.RESPONDER_GRANT = get_ERROR17;
      const get_NOT_RESPONDER9 = value20.NOT_RESPONDER;
      value32.RESPONDER_RELEASE = get_NOT_RESPONDER9;
      const get_NOT_RESPONDER10 = value20.NOT_RESPONDER;
      value32.RESPONDER_TERMINATED = get_NOT_RESPONDER10;
      const get_RESPONDER_ACTIVE_LONG_PRESS_IN2 = value20.RESPONDER_ACTIVE_LONG_PRESS_IN;
      value32.ENTER_PRESS_RECT = get_RESPONDER_ACTIVE_LONG_PRESS_IN2;
      const get_RESPONDER_ACTIVE_LONG_PRESS_OUT = value20.RESPONDER_ACTIVE_LONG_PRESS_OUT;
      value32.LEAVE_PRESS_RECT = get_RESPONDER_ACTIVE_LONG_PRESS_OUT;
      const get_RESPONDER_ACTIVE_LONG_PRESS_IN3 = value20.RESPONDER_ACTIVE_LONG_PRESS_IN;
      value32.LONG_PRESS_DETECTED = get_RESPONDER_ACTIVE_LONG_PRESS_IN3;
      value26.RESPONDER_ACTIVE_LONG_PRESS_IN = value32;
      const value33 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_ERROR18 = value20.ERROR;
      value33.DELAY = get_ERROR18;
      const get_ERROR19 = value20.ERROR;
      value33.RESPONDER_GRANT = get_ERROR19;
      const get_NOT_RESPONDER11 = value20.NOT_RESPONDER;
      value33.RESPONDER_RELEASE = get_NOT_RESPONDER11;
      const get_NOT_RESPONDER12 = value20.NOT_RESPONDER;
      value33.RESPONDER_TERMINATED = get_NOT_RESPONDER12;
      const get_RESPONDER_ACTIVE_LONG_PRESS_IN4 = value20.RESPONDER_ACTIVE_LONG_PRESS_IN;
      value33.ENTER_PRESS_RECT = get_RESPONDER_ACTIVE_LONG_PRESS_IN4;
      const get_RESPONDER_ACTIVE_LONG_PRESS_OUT2 = value20.RESPONDER_ACTIVE_LONG_PRESS_OUT;
      value33.LEAVE_PRESS_RECT = get_RESPONDER_ACTIVE_LONG_PRESS_OUT2;
      const get_ERROR20 = value20.ERROR;
      value33.LONG_PRESS_DETECTED = get_ERROR20;
      value26.RESPONDER_ACTIVE_LONG_PRESS_OUT = value33;
      const value34 = {DELAY: null, RESPONDER_GRANT: null, RESPONDER_RELEASE: null, RESPONDER_TERMINATED: null, ENTER_PRESS_RECT: null, LEAVE_PRESS_RECT: null, LONG_PRESS_DETECTED: null};
      const get_NOT_RESPONDER13 = value20.NOT_RESPONDER;
      value34.DELAY = get_NOT_RESPONDER13;
      const get_RESPONDER_INACTIVE_PRESS_IN4 = value20.RESPONDER_INACTIVE_PRESS_IN;
      value34.RESPONDER_GRANT = get_RESPONDER_INACTIVE_PRESS_IN4;
      const get_NOT_RESPONDER14 = value20.NOT_RESPONDER;
      value34.RESPONDER_RELEASE = get_NOT_RESPONDER14;
      const get_NOT_RESPONDER15 = value20.NOT_RESPONDER;
      value34.RESPONDER_TERMINATED = get_NOT_RESPONDER15;
      const get_NOT_RESPONDER16 = value20.NOT_RESPONDER;
      value34.ENTER_PRESS_RECT = get_NOT_RESPONDER16;
      const get_NOT_RESPONDER17 = value20.NOT_RESPONDER;
      value34.LEAVE_PRESS_RECT = get_NOT_RESPONDER17;
      const get_NOT_RESPONDER18 = value20.NOT_RESPONDER;
      value34.LONG_PRESS_DETECTED = get_NOT_RESPONDER18;
      value26.error = value34;
      scope[11] = value26;
      scope[12] = 130;
      scope[13] = 20;
      scope[14] = 370;
      scope[15] = 10;
      const value35 = {componentDidMount: null, componentWillUnmount: null, touchableGetInitialState: null, touchableHandleResponderTerminationRequest: null, touchableHandleStartShouldSetResponder: null, touchableLongPressCancelsPress: null, touchableHandleResponderGrant: null, touchableHandleResponderRelease: null, touchableHandleResponderTerminate: null, touchableHandleResponderMove: null, touchableHandleFocus: null, touchableHandleBlur: null, _remeasureMetricsOnActivation: null, _handleQueryLayout: null, _handleDelay: null, _handleLongDelay: null, _receiveSignal: null, _cancelLongPressDelayTimeout: null, _isHighlight: null, _savePressInLocation: null, _getDistanceBetweenPoints: null, _performSideEffectsForTransition: null, _startHighlight: null, _endHighlight: null, withoutDefaultFocusAndBlur: null};
      value35.componentDidMount = make5573(scope);
      value35.componentWillUnmount = make5574(void 0);
      value35.touchableGetInitialState = make5575(void 0);
      value35.touchableHandleResponderTerminationRequest = make5576(void 0);
      value35.touchableHandleStartShouldSetResponder = make5577(void 0);
      value35.touchableLongPressCancelsPress = make5578(void 0);
      value35.touchableHandleResponderGrant = make5579(scope);
      value35.touchableHandleResponderRelease = make5580(scope);
      value35.touchableHandleResponderTerminate = make5581(scope);
      value35.touchableHandleResponderMove = make5582(scope);
      value35.touchableHandleFocus = make5583(void 0);
      value35.touchableHandleBlur = make5584(void 0);
      value35._remeasureMetricsOnActivation = make5585(scope);
      value35._handleQueryLayout = make5586(scope);
      value35._handleDelay = make5587(scope);
      value35._handleLongDelay = make5588(scope);
      value35._receiveSignal = make5589(scope);
      value35._cancelLongPressDelayTimeout = make5590(void 0);
      value35._isHighlight = make5591(scope);
      value35._savePressInLocation = make5592(scope);
      value35._getDistanceBetweenPoints = make5593(void 0);
      value35._performSideEffectsForTransition = make5594(scope);
      value35._startHighlight = make5595(void 0);
      value35._endHighlight = make5596(void 0);
      const value36 = {};
      value35.withoutDefaultFocusAndBlur = value36;
      value35.touchableHandleFocus;
      value35.touchableHandleBlur;
      const value37 = {};
      const value38 = Object.setPrototypeOf({touchableHandleFocus: 0, touchableHandleBlur: 0}, null);
      const value39 = H.spread(value37, value35, value38);
      value35.withoutDefaultFocusAndBlur = value39;
      const value40 = {Mixin: null, renderDebugView: null};
      value40.Mixin = value35;
      value40.renderDebugView = make5597(void 0);
      exports.default = value40;
      return void 0;
    }, env);
  }

  // F5572 · extractSingleTouch
  function make5572(env) {
    return H.capture(function extractSingleTouch(arg1) {
    }, env);
  }

  // F5573 · componentDidMount
  function make5573(env) {
    return H.capture(function componentDidMount() {
      var r0, r1;
      r1 = env;
      r1 = r1[1];
      r1 = r1.default;
      r1 = r1.isTV;
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      return r0;
    }, env);
  }

  // F5574 · componentWillUnmount
  function make5574(env) {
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

  // F5575 · touchableGetInitialState
  function make5575(env) {
    return H.capture(function touchableGetInitialState() {
      const value = {touchable: null};
      const value2 = {touchState: void 0, responderID: null};
      value.touchable = value2;
      return value;
    }, env);
  }

  // F5576 · touchableHandleResponderTerminationRequest
  function make5576(env) {
    return H.capture(function touchableHandleResponderTerminationRequest() {
      const value = H.thisArg(this);
      const get_props = value.props;
      const get_rejectResponderTermination = get_props.rejectResponderTermination;
      return !get_rejectResponderTermination;
    }, env);
  }

  // F5577 · touchableHandleStartShouldSetResponder
  function make5577(env) {
    return H.capture(function touchableHandleStartShouldSetResponder() {
      const value = H.thisArg(this);
      const get_props = value.props;
      const get_disabled = get_props.disabled;
      return !get_disabled;
    }, env);
  }

  // F5578 · touchableLongPressCancelsPress
  function make5578(env) {
    return H.capture(function touchableLongPressCancelsPress() {
      return true;
    }, env);
  }

  // F5579 · touchableHandleResponderGrant
  function make5579(env) {
    return H.capture(function touchableHandleResponderGrant(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.thisArg(this);
      r9 = arg1;
      r5 = r9.currentTarget;
      r3 = r9.persist;
      r3 = Reflect.apply(r3, r9, []);
      r3 = r4.pressOutDelayTimeout;
      if (r3) {
        r3 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r3 = r4.pressOutDelayTimeout;
        r1 = void 0;
        r3 = Reflect.apply(r6, r1, [r3]);
      }
      r6 = env;
      r1 = null;
      r4.pressOutDelayTimeout = r1;
      r3 = r4.state;
      r7 = r3.touchable;
      r3 = r6[6];
      r3 = r3.NOT_RESPONDER;
      r7.touchState = r3;
      r3 = r4.state;
      r3 = r3.touchable;
      r3.responderID = r5;
      r5 = r4._receiveSignal;
      r3 = r6[10];
      r3 = r3.RESPONDER_GRANT;
      r3 = Reflect.apply(r5, r4, [r3, r9]);
      r3 = r4.touchableGetHighlightDelayMS;
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r7 = r6[12];
      } else {
        r3 = globalThis;
        r8 = H.globalValue("Math");
        r5 = r8.max;
        r3 = r4.touchableGetHighlightDelayMS;
        r3 = Reflect.apply(r3, r4, []);
        r0 = 0;
        r7 = Reflect.apply(r5, r8, [r3, r0]);
      }
      r5 = globalThis;
      r3 = H.globalValue("isNaN");
      r3 = Reflect.apply(r3, r1, [r7]);
      if (r3) {
        r7 = r6[12];
      }
      r0 = 0;
      if (!(!(r7 === r0))) {
        r3 = r4._handleDelay;
        r3 = Reflect.apply(r3, r4, [r9]);
      } else {
        r8 = H.globalValue("setTimeout");
        r10 = r4._handleDelay;
        r3 = r10.bind;
        r3 = Reflect.apply(r3, r10, [r4, r9]);
        r3 = Reflect.apply(r8, r1, [r3, r7]);
        r4.touchableDelayTimeout = r3;
      }
      r3 = r4.touchableGetLongPressDelayMS;
      if (!(!(r3 === r1))) {
        r3 = r6[14];
      } else {
        r11 = H.globalValue("Math");
        r10 = r11.max;
        r8 = r4.touchableGetLongPressDelayMS;
        r8 = Reflect.apply(r8, r4, []);
        r0 = 10;
        r3 = Reflect.apply(r10, r11, [r8, r0]);
      }
      r8 = H.globalValue("isNaN");
      r8 = Reflect.apply(r8, r1, [r3]);
      if (r8) {
        r3 = r6[14];
      }
      r6 = H.globalValue("setTimeout");
      r8 = r4._handleLongDelay;
      r5 = r8.bind;
      r5 = Reflect.apply(r5, r8, [r4, r9]);
      r3 = r3 + r7;
      r3 = Reflect.apply(r6, r1, [r5, r3]);
      r4.longPressDelayTimeout = r3;
      return r1;
    }, env);
  }

  // F5580 · touchableHandleResponderRelease
  function make5580(env) {
    return H.capture(function touchableHandleResponderRelease(arg1) {
      const value = H.thisArg(this);
      value.pressInLocation = null;
      const get__receiveSignal = value._receiveSignal;
      const value2 = env[10];
      const get_RESPONDER_RELEASE = value2.RESPONDER_RELEASE;
      Reflect.apply(get__receiveSignal, value, [get_RESPONDER_RELEASE, arg1]);
      return void 0;
    }, env);
  }

  // F5581 · touchableHandleResponderTerminate
  function make5581(env) {
    return H.capture(function touchableHandleResponderTerminate(arg1) {
      const value = H.thisArg(this);
      value.pressInLocation = null;
      const get__receiveSignal = value._receiveSignal;
      const value2 = env[10];
      const get_RESPONDER_TERMINATED = value2.RESPONDER_TERMINATED;
      Reflect.apply(get__receiveSignal, value, [get_RESPONDER_TERMINATED, arg1]);
      return void 0;
    }, env);
  }

  // F5582 · touchableHandleResponderMove
  function make5582(env) {
    return H.capture(function touchableHandleResponderMove(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.thisArg(this);
            r3 = r4.state;
            r3 = r3.touchable;
            r3 = r3.positionOnActivate;
            if (r3) { block = 26; continue; }
            r1 = void 0;
            return r1;
          case 26:
            r3 = env;
            r5 = r4.state;
            r5 = r5.touchable;
            r9 = r5.positionOnActivate;
            r5 = r4.state;
            r5 = r5.touchable;
            r5 = r5.dimensionsOnActivate;
            r6 = r4.touchableGetPressRectOffset;
            if (r6) { block = 104; continue; }
            r6 = {left: null, right: null, top: null, bottom: null};
            r1 = r3[13];
            r6.left = r1;
            r6.right = r1;
            r6.top = r1;
            r6.bottom = r1;
            block = 114; continue;
          case 104:
            r7 = r4.touchableGetPressRectOffset;
            r6 = Reflect.apply(r7, r4, []);
          case 114:
            r8 = r6.left;
            r10 = r6.top;
            r16 = r6.right;
            r15 = r6.bottom;
            r6 = r4.touchableGetHitSlop;
            r11 = null;
            if (!r6) { block = 155; continue; }
            r6 = r4.touchableGetHitSlop;
            r11 = Reflect.apply(r6, r4, []);
          case 155:
            r7 = r15;
            r12 = r16;
            r13 = r10;
            r14 = r8;
            if (!r11) { block = 235; continue; }
            r6 = r11.left;
            if (r6) { block = 180; continue; }
            r6 = 0;
          case 180:
            r6 = r8 + r6;
            r8 = r11.top;
            if (r8) { block = 194; continue; }
            r8 = 0;
          case 194:
            r8 = r10 + r8;
            r10 = r11.right;
            if (r10) { block = 208; continue; }
            r10 = 0;
          case 208:
            r10 = r16 + r10;
            r11 = r11.bottom;
            if (r11) { block = 222; continue; }
            r11 = 0;
          case 222:
            r7 = r15 + r11;
            r12 = r10;
            r13 = r8;
            r14 = r6;
          case 235:
            r8 = arg1;
            r10 = r3[5];
            r6 = r8.nativeEvent;
            if (typeof r10 === "function") { block = 265; continue; }
            r21 = "Trying to call a non-function";
            r10 = H.invalid(r21);
          case 265:
            r11 = r6.touches;
            r10 = r6.changedTouches;
            r15 = r11;
            if (!r15) { block = 294; continue; }
            r16 = r11.length;
            r0 = 0;
            r15 = r16 > r0;
          case 294:
            r16 = r10;
            if (!r16) { block = 311; continue; }
            r17 = r10.length;
            r0 = 0;
            r16 = r17 > r0;
          case 311:
            if (r15) { block = 323; continue; }
            if (!r16) { block = 323; continue; }
            r10 = r10[0];
            block = 333; continue;
          case 323:
            if (!r15) { block = 330; continue; }
            r6 = r11[0];
          case 330:
            r10 = r6;
          case 333:
            r11 = r10;
            if (!r10) { block = 345; continue; }
            r11 = r10.pageX;
          case 345:
            r6 = r10;
            if (!r6) { block = 357; continue; }
            r6 = r10.pageY;
          case 357:
            r10 = r4.pressInLocation;
            if (!r10) { block = 427; continue; }
            r16 = r4._getDistanceBetweenPoints;
            r10 = r4.pressInLocation;
            r19 = r10.pageX;
            r10 = r4.pressInLocation;
            r18 = r10.pageY;
            r22 = r4;
            r21 = r11;
            r20 = r6;
            r10 = Reflect.apply(r16, r22, [r21, r20, r19, r18]);
            r1 = r3[15];
            if (!(r10 > r1)) { block = 427; continue; }
            r10 = r4._cancelLongPressDelayTimeout;
            r10 = Reflect.apply(r10, r4, []);
          case 427:
            r10 = r9.left;
            r10 = r10 - r14;
            r1 = r11 > r10;
            if (!r1) { block = 456; continue; }
            r10 = r9.top;
            r10 = r10 - r13;
            r1 = r6 > r10;
          case 456:
            if (!r1) { block = 481; continue; }
            r13 = r9.left;
            r10 = r5.width;
            r10 = r13 + r10;
            r10 = r10 + r12;
            r1 = r11 < r10;
          case 481:
            if (!r1) { block = 506; continue; }
            r9 = r9.top;
            r5 = r5.height;
            r5 = r9 + r5;
            r5 = r5 + r7;
            r1 = r6 < r5;
          case 506:
            if (r1) { block = 543; continue; }
            r5 = r4._cancelLongPressDelayTimeout;
            r5 = Reflect.apply(r5, r4, []);
            r6 = r4._receiveSignal;
            r5 = r3[10];
            r5 = r5.LEAVE_PRESS_RECT;
            r5 = Reflect.apply(r6, r4, [r5, r8]);
            block = 633; continue;
          case 543:
            r5 = r4.state;
            r5 = r5.touchable;
            r5 = r5.touchState;
            r7 = r4._receiveSignal;
            r6 = r3[10];
            r6 = r6.ENTER_PRESS_RECT;
            r6 = Reflect.apply(r7, r4, [r6, r8]);
            r6 = r4.state;
            r6 = r6.touchable;
            r7 = r6.touchState;
            r3 = r3[6];
            r6 = r3.RESPONDER_INACTIVE_PRESS_IN;
            if (!(r7 === r6)) { block = 633; continue; }
            r3 = r3.RESPONDER_INACTIVE_PRESS_IN;
            if (r5 === r3) { block = 633; continue; }
            r3 = r4._cancelLongPressDelayTimeout;
            r3 = Reflect.apply(r3, r4, []);
          case 633:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F5583 · touchableHandleFocus
  function make5583(env) {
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

  // F5584 · touchableHandleBlur
  function make5584(env) {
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

  // F5585 · _remeasureMetricsOnActivation
  function make5585(env) {
    return H.capture(function _remeasureMetricsOnActivation() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.thisArg(this);
      r2 = r1.state;
      r2 = r2.touchable;
      r4 = r2.responderID;
      r0 = null;
      if (!(r4 == r0)) {
        if (!(typeof r4 === "number")) {
          r3 = r4.measure;
          r2 = r1._handleQueryLayout;
          r2 = Reflect.apply(r3, r4, [r2]);
        } else {
          r2 = env;
          r2 = r2[0];
          r3 = r2.default;
          r2 = r3.measure;
          r1 = r1._handleQueryLayout;
          r1 = Reflect.apply(r2, r3, [r4, r1]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5586 · _handleQueryLayout
  function make5586(env) {
    return H.capture(function _handleQueryLayout(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg3;
      r4 = arg4;
      r9 = arg5;
      r8 = arg6;
      r1 = arg1;
      if (!(r1)) {
        r1 = arg2;
        if (!(r1)) {
          if (!(r5)) {
            if (!(r4)) {
              if (!(r9)) {
                if (!(r8)) {
                  r0 = void 0;
                  return r0;
                }
              }
            }
          }
        }
      }
      r2 = H.thisArg(this);
      r1 = env;
      r3 = r2.state;
      r3 = r3.touchable;
      r3 = r3.positionOnActivate;
      if (r3) {
        r3 = r1[4];
        r7 = r3.default;
        r6 = r7.release;
        r3 = r2.state;
        r3 = r3.touchable;
        r3 = r3.positionOnActivate;
        r3 = Reflect.apply(r6, r7, [r3]);
      }
      r3 = r2.state;
      r3 = r3.touchable;
      r3 = r3.dimensionsOnActivate;
      if (r3) {
        r3 = r1[3];
        r7 = r3.default;
        r6 = r7.release;
        r3 = r2.state;
        r3 = r3.touchable;
        r3 = r3.dimensionsOnActivate;
        r3 = Reflect.apply(r6, r7, [r3]);
      }
      r3 = r2.state;
      r6 = r3.touchable;
      r3 = r1[4];
      r7 = r3.default;
      r3 = r7.getPooled;
      r3 = Reflect.apply(r3, r7, [r9, r8]);
      r6.positionOnActivate = r3;
      r2 = r2.state;
      r2 = r2.touchable;
      r1 = r1[3];
      r3 = r1.default;
      r1 = r3.getPooled;
      r1 = Reflect.apply(r1, r3, [r5, r4]);
      r2.dimensionsOnActivate = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5587 · _handleDelay
  function make5587(env) {
    return H.capture(function _handleDelay(arg1) {
      const value = H.thisArg(this);
      value.touchableDelayTimeout = null;
      const get__receiveSignal = value._receiveSignal;
      const value2 = env[10];
      const get_DELAY = value2.DELAY;
      Reflect.apply(get__receiveSignal, value, [get_DELAY, arg1]);
      return void 0;
    }, env);
  }

  // F5588 · _handleLongDelay
  function make5588(env) {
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
            r2 = r1[6];
            r5 = r2.RESPONDER_ACTIVE_PRESS_IN;
            if (r3 === r5) { block = 54; continue; }
            r2 = r2.RESPONDER_ACTIVE_LONG_PRESS_IN;
            if (!(r3 === r2)) { block = 79; continue; }
          case 54:
            r3 = arg1;
            r2 = r4._receiveSignal;
            r1 = r1[10];
            r1 = r1.LONG_PRESS_DETECTED;
            r1 = Reflect.apply(r2, r4, [r1, r3]);
          case 79:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F5589 · _receiveSignal
  function make5589(env) {
    return H.capture(function _receiveSignal(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = H.thisArg(this);
      r1 = env;
      r5 = arg1;
      r3 = r2.state;
      r3 = r3.touchable;
      r4 = r3.responderID;
      r3 = r2.state;
      r3 = r3.touchable;
      r6 = r3.touchState;
      r7 = r1[11];
      r3 = r7[r6];
      if (r3) {
        r7 = r7[r6];
        r3 = r7[r5];
      }
      if (!(r4)) {
        r4 = r1[10];
        r4 = r4.RESPONDER_RELEASE;
        if (!(!(r5 === r4))) {
          r0 = void 0;
          return r0;
        }
      }
      if (!(r3)) {
        r7 = globalThis;
        r8 = H.globalValue("Error");
        r4 = "Unrecognized signal `";
        r9 = r4 + r5;
        r4 = "` or state `";
        r4 = r9 + r4;
        r10 = r4 + r6;
        r4 = r2.state;
        r4 = r4.touchable;
        r4 = r4.responderID;
        r7 = H.globalValue("HermesInternal");
        r9 = r7.concat;
        r7 = "` for Touchable responder `";
        r4 = typeof r4;
        r9 = Reflect.apply(r9, r10, [r7, r4]);
        r4 = "host component`";
        r7 = "number";
        if (!(!(r9 === r7))) {
          r7 = r2.state;
          r7 = r7.touchable;
          r4 = r7.responderID;
        }
        r7 = void 0;
        r15 = r7;
        r14 = r4;
        r4 = Reflect.construct(r8, [r14]);
        r4 = H.isObject(r4) ? r4 : r7;
        throw r4;
      }
      r1 = r1[6];
      r1 = r1.ERROR;
      if (!(r3 === r1)) {
        if (!(r6 === r3)) {
          r11 = arg2;
          r1 = r2._performSideEffectsForTransition;
          r15 = r2;
          r14 = r6;
          r13 = r3;
          r12 = r5;
          r1 = Reflect.apply(r1, r15, [r14, r13, r12, r11]);
          r1 = r2.state;
          r1 = r1.touchable;
          r1.touchState = r3;
        }
        r0 = void 0;
        return r0;
      }
      r4 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "Touchable cannot transition from `";
      r6 = r1 + r6;
      r1 = "` to `";
      r1 = r6 + r1;
      r6 = r1 + r5;
      r1 = r2.state;
      r1 = r1.touchable;
      r1 = r1.responderID;
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = "` for responder `";
      r1 = typeof r1;
      r5 = Reflect.apply(r5, r6, [r4, r1]);
      r1 = "<<host component>>`";
      r4 = "number";
      if (!(!(r5 === r4))) {
        r2 = r2.state;
        r2 = r2.touchable;
        r1 = r2.responderID;
      }
      r2 = void 0;
      r15 = r2;
      r14 = r1;
      r1 = Reflect.construct(r3, [r14]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F5590 · _cancelLongPressDelayTimeout
  function make5590(env) {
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

  // F5591 · _isHighlight
  function make5591(env) {
    return H.capture(function _isHighlight(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r2 = env;
      r2 = r2[6];
      r4 = r2.RESPONDER_ACTIVE_PRESS_IN;
      r0 = r3 === r4;
      if (!(r0)) {
        r2 = r2.RESPONDER_ACTIVE_LONG_PRESS_IN;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F5592 · _savePressInLocation
  function make5592(env) {
    return H.capture(function _savePressInLocation(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r2 = r2[5];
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

  // F5593 · _getDistanceBetweenPoints
  function make5593(env) {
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

  // F5594 · _performSideEffectsForTransition
  function make5594(env) {
    return H.capture(function _performSideEffectsForTransition(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.thisArg(this);
            r3 = env;
            r9 = arg1;
            r11 = arg2;
            r8 = arg3;
            r4 = r2._isHighlight;
            r5 = Reflect.apply(r4, r2, [r9]);
            r4 = r2._isHighlight;
            r6 = Reflect.apply(r4, r2, [r11]);
            r7 = r3[10];
            r4 = r7.RESPONDER_TERMINATED;
            r0 = r8 === r4;
            if (r0) { block = 63; continue; }
            r4 = r7.RESPONDER_RELEASE;
            r0 = r8 === r4;
          case 63:
            if (!r0) { block = 76; continue; }
            r4 = r2._cancelLongPressDelayTimeout;
            r4 = Reflect.apply(r4, r2, []);
          case 76:
            r4 = r3[6];
            r10 = r4.NOT_RESPONDER;
            r0 = r9 === r10;
            if (!r0) { block = 103; continue; }
            r4 = r4.RESPONDER_INACTIVE_PRESS_IN;
            r0 = r11 === r4;
          case 103:
            r10 = r3[7];
            r12 = r10[r9];
            r4 = !r12;
            if (r12) { block = 121; continue; }
            r4 = r10[r11];
          case 121:
            if (r0) { block = 127; continue; }
            if (!r4) { block = 137; continue; }
          case 127:
            r4 = r2._remeasureMetricsOnActivation;
            r4 = Reflect.apply(r4, r2, []);
          case 137:
            r4 = arg4;
            r10 = r3[8];
            r11 = r10[r9];
            if (!r11) { block = 181; continue; }
            r11 = r7.LONG_PRESS_DETECTED;
            if (!(r8 === r11)) { block = 181; continue; }
            r11 = r2.touchableHandleLongPress;
            if (!r11) { block = 181; continue; }
            r11 = r2.touchableHandleLongPress;
            r11 = Reflect.apply(r11, r2, [r4]);
          case 181:
            if (!r6) { block = 200; continue; }
            if (r5) { block = 200; continue; }
            r11 = r2._startHighlight;
            r11 = Reflect.apply(r11, r2, [r4]);
            block = 217; continue;
          case 200:
            if (r6) { block = 217; continue; }
            if (!r5) { block = 217; continue; }
            r11 = r2._endHighlight;
            r11 = Reflect.apply(r11, r2, [r4]);
          case 217:
            r10 = r10[r9];
            if (!r10) { block = 387; continue; }
            r7 = r7.RESPONDER_RELEASE;
            if (!(r8 === r7)) { block = 387; continue; }
            r7 = r2.props;
            r7 = r7.onLongPress;
            r0 = !r7;
            r7 = r3[9];
            r8 = r7[r9];
            if (!r8) { block = 290; continue; }
            r1 = !r0;
            r0 = !r1;
            if (!r1) { block = 287; continue; }
            r10 = r2.touchableLongPressCancelsPress;
            r10 = Reflect.apply(r10, r2, []);
            r0 = !r10;
          case 287:
            r8 = r0;
          case 290:
            r9 = r7[r9];
            r7 = !r9;
            if (!r9) { block = 303; continue; }
            r7 = r8;
          case 303:
            if (!r7) { block = 387; continue; }
            r7 = r2.touchableHandlePress;
            if (!r7) { block = 387; continue; }
            if (r6) { block = 343; continue; }
            if (r5) { block = 343; continue; }
            r5 = r2._startHighlight;
            r5 = Reflect.apply(r5, r2, [r4]);
            r5 = r2._endHighlight;
            r5 = Reflect.apply(r5, r2, [r4]);
          case 343:
            r5 = r2.props;
            r5 = r5.touchSoundDisabled;
            if (r5) { block = 376; continue; }
            r3 = r3[2];
            r5 = r3.default;
            r3 = r5.playTouchSound;
            r3 = Reflect.apply(r3, r5, []);
          case 376:
            r3 = r2.touchableHandlePress;
            r3 = Reflect.apply(r3, r2, [r4]);
          case 387:
            r3 = r2.touchableDelayTimeout;
            if (!r3) { block = 417; continue; }
            r3 = globalThis;
            r4 = H.globalValue("clearTimeout");
            r3 = r2.touchableDelayTimeout;
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
          case 417:
            r0 = null;
            r2.touchableDelayTimeout = r0;
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F5595 · _startHighlight
  function make5595(env) {
    return H.capture(function _startHighlight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = H.thisArg(this);
      r2 = arg1;
      r1 = r3._savePressInLocation;
      r1 = Reflect.apply(r1, r3, [r2]);
      r1 = r3.touchableHandleActivePressIn;
      if (r1) {
        r1 = r3.touchableHandleActivePressIn;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5596 · _endHighlight
  function make5596(env) {
    return H.capture(function _endHighlight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.thisArg(this);
            r1 = H.scope(env);
            r1[1] = r2;
            r4 = arg1;
            r1[0] = r4;
            r3 = r2.touchableHandleActivePressOut;
            if (!r3) { block = 97; continue; }
            r3 = r2.touchableGetPressOutDelayMS;
            if (!r3) { block = 47; continue; }
            r3 = r2.touchableGetPressOutDelayMS;
            r3 = Reflect.apply(r3, r2, []);
            if (r3) { block = 60; continue; }
          case 47:
            r3 = r2.touchableHandleActivePressOut;
            r3 = Reflect.apply(r3, r2, [r4]);
            block = 97; continue;
          case 60:
            r3 = globalThis;
            r4 = H.globalValue("setTimeout");
            r3 = r2.touchableGetPressOutDelayMS;
            r3 = Reflect.apply(r3, r2, []);
            r0 = void 0;
            r1 = make19944(r1);
            r1 = Reflect.apply(r4, r0, [r1, r3]);
            r2.pressOutDelayTimeout = r1;
          case 97:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F5597 · renderDebugView
  function make5597(env) {
    return H.capture(function renderDebugView(arg1) {
      arg1.color;
      arg1.hitSlop;
      return null;
    }, env);
  }

  // F19944
  function make19944(env) {
    return H.capture(function fn19944() {
      const value = env[1];
      const get_touchableHandleActivePressOut = value.touchableHandleActivePressOut;
      const value2 = env[0];
      Reflect.apply(get_touchableHandleActivePressOut, value, [value2]);
      return void 0;
    }, env);
  }

  return make491(void 0);
};
