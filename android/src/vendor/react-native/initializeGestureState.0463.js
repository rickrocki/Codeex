// Metro 463 · initializeGestureState
module.exports = function(H) {
  // F464
  function make464(env) {
    return H.capture(function module463(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const get_currentCentroidXOfTouchesChangedAfter = get_default.currentCentroidXOfTouchesChangedAfter;
      scope[0] = get_currentCentroidXOfTouchesChangedAfter;
      const value3 = dependencies[0];
      const imported2 = metroRequire(value3);
      const get_default2 = imported2.default;
      const get_currentCentroidYOfTouchesChangedAfter = get_default2.currentCentroidYOfTouchesChangedAfter;
      scope[1] = get_currentCentroidYOfTouchesChangedAfter;
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default3 = imported3.default;
      const get_previousCentroidXOfTouchesChangedAfter = get_default3.previousCentroidXOfTouchesChangedAfter;
      scope[2] = get_previousCentroidXOfTouchesChangedAfter;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default4 = imported4.default;
      const get_previousCentroidYOfTouchesChangedAfter = get_default4.previousCentroidYOfTouchesChangedAfter;
      scope[3] = get_previousCentroidYOfTouchesChangedAfter;
      const value6 = dependencies[0];
      const imported5 = metroRequire(value6);
      const get_default5 = imported5.default;
      const get_currentCentroidX = get_default5.currentCentroidX;
      scope[4] = get_currentCentroidX;
      const value7 = dependencies[0];
      const imported6 = metroRequire(value7);
      const get_default6 = imported6.default;
      const get_currentCentroidY = get_default6.currentCentroidY;
      scope[5] = get_currentCentroidY;
      const value8 = {_initializeGestureState: null, _updateGestureStateOnMove: null, create: null};
      value8._initializeGestureState = make5499(void 0);
      value8._updateGestureStateOnMove = make5500(scope);
      value8.create = make5501(scope);
      scope[6] = value8;
      exports.default = value8;
      return void 0;
    }, env);
  }

  // F5499 · _initializeGestureState
  function make5499(env) {
    return H.capture(function _initializeGestureState(arg1) {
      "use strict";
      arg1.moveX = 0;
      arg1.moveY = 0;
      arg1.x0 = 0;
      arg1.y0 = 0;
      arg1.dx = 0;
      arg1.dy = 0;
      arg1.vx = 0;
      arg1.vy = 0;
      arg1.numberActiveTouches = 0;
      arg1._accountsForMovesUpTo = 0;
      return void 0;
    }, env);
  }

  // F5500 · _updateGestureStateOnMove
  function make5500(env) {
    return H.capture(function _updateGestureStateOnMove(arg1, arg2) {
      "use strict";
      const get_numberActiveTouches = arg2.numberActiveTouches;
      arg1.numberActiveTouches = get_numberActiveTouches;
      const value = env[0];
      const get__accountsForMovesUpTo = arg1._accountsForMovesUpTo;
      const value2 = value(arg2, get__accountsForMovesUpTo);
      arg1.moveX = value2;
      const value3 = env[1];
      const get__accountsForMovesUpTo2 = arg1._accountsForMovesUpTo;
      const value4 = value3(arg2, get__accountsForMovesUpTo2);
      arg1.moveY = value4;
      const get__accountsForMovesUpTo3 = arg1._accountsForMovesUpTo;
      const value5 = env[2];
      const value6 = value5(arg2, get__accountsForMovesUpTo3);
      const value7 = value(arg2, get__accountsForMovesUpTo3);
      const value8 = env[3];
      const value9 = value8(arg2, get__accountsForMovesUpTo3);
      const value10 = value3(arg2, get__accountsForMovesUpTo3);
      const get_dx = arg1.dx;
      const value11 = value7 - value6;
      const value12 = get_dx + value11;
      const get_dy = arg1.dy;
      const value13 = value10 - value9;
      const value14 = get_dy + value13;
      const get_mostRecentTimeStamp = arg2.mostRecentTimeStamp;
      const get__accountsForMovesUpTo4 = arg1._accountsForMovesUpTo;
      const value15 = get_mostRecentTimeStamp - get__accountsForMovesUpTo4;
      const get_dx2 = arg1.dx;
      const value16 = value12 - get_dx2;
      const value17 = value16 / value15;
      arg1.vx = value17;
      const get_dy2 = arg1.dy;
      const value18 = value14 - get_dy2;
      const value19 = value18 / value15;
      arg1.vy = value19;
      arg1.dx = value12;
      arg1.dy = value14;
      const get_mostRecentTimeStamp2 = arg2.mostRecentTimeStamp;
      arg1._accountsForMovesUpTo = get_mostRecentTimeStamp2;
      return void 0;
    }, env);
  }

  // F5501 · create
  function make5501(env) {
    return H.capture(function create(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = {stateID: null, moveX: 0, moveY: 0, x0: 0, y0: 0, dx: 0, dy: 0, vx: 0, vy: 0, numberActiveTouches: 0, _accountsForMovesUpTo: 0};
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value2 = Reflect.apply(get_random, global_Math, []);
      value.stateID = value2;
      scope[1] = value;
      const value3 = {onStartShouldSetResponder: null, onMoveShouldSetResponder: null, onStartShouldSetResponderCapture: null, onMoveShouldSetResponderCapture: null, onResponderGrant: null, onResponderReject: null, onResponderRelease: null, onResponderStart: null, onResponderMove: null, onResponderEnd: null, onResponderTerminate: null, onResponderTerminationRequest: null};
      value3.onStartShouldSetResponder = make19914(scope);
      value3.onMoveShouldSetResponder = make19915(scope);
      value3.onStartShouldSetResponderCapture = make19916(scope);
      value3.onMoveShouldSetResponderCapture = make19917(scope);
      value3.onResponderGrant = make19918(scope);
      value3.onResponderReject = make19919(scope);
      value3.onResponderRelease = make19920(scope);
      value3.onResponderStart = make19921(scope);
      value3.onResponderMove = make19922(scope);
      value3.onResponderEnd = make19923(scope);
      value3.onResponderTerminate = make19924(scope);
      value3.onResponderTerminationRequest = make19925(scope);
      const value4 = {panHandlers: null, getInteractionHandle: null};
      value4.panHandlers = value3;
      value4.getInteractionHandle = make19926(void 0);
      return value4;
    }, env);
  }

  // F19914 · onStartShouldSetResponder
  function make19914(env) {
    return H.capture(function onStartShouldSetResponder(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[0];
      r1 = r5.onStartShouldSetPanResponder;
      r0 = null;
      r0 = r1 == r0;
      r1 = false;
      if (!(r0)) {
        r4 = arg1;
        r3 = r5.onStartShouldSetPanResponder;
        r2 = r2[1];
        r1 = Reflect.apply(r3, r5, [r4, r2]);
      }
      return r1;
    }, env);
  }

  // F19915 · onMoveShouldSetResponder
  function make19915(env) {
    return H.capture(function onMoveShouldSetResponder(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[0];
      r1 = r5.onMoveShouldSetPanResponder;
      r0 = null;
      r0 = r1 == r0;
      r1 = false;
      if (!(r0)) {
        r4 = arg1;
        r3 = r5.onMoveShouldSetPanResponder;
        r2 = r2[1];
        r1 = Reflect.apply(r3, r5, [r4, r2]);
      }
      return r1;
    }, env);
  }

  // F19916 · onStartShouldSetResponderCapture
  function make19916(env) {
    return H.capture(function onStartShouldSetResponderCapture(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = arg1;
      r3 = r6.nativeEvent;
      r3 = r3.touches;
      r3 = r3.length;
      r0 = 1;
      if (!(!(r3 === r0))) {
        r3 = env.p;
        r5 = r3[6];
        r4 = r5._initializeGestureState;
        r3 = r2[1];
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r5 = r2[1];
      r3 = r6.touchHistory;
      r3 = r3.numberActiveTouches;
      r5.numberActiveTouches = r3;
      r4 = r2[0];
      r2 = r4.onStartShouldSetPanResponderCapture;
      r1 = null;
      r1 = r2 != r1;
      r2 = false;
      if (r1) {
        r3 = r4.onStartShouldSetPanResponderCapture;
        r2 = Reflect.apply(r3, r4, [r6, r5]);
      }
      return r2;
    }, env);
  }

  // F19917 · onMoveShouldSetResponderCapture
  function make19917(env) {
    return H.capture(function onMoveShouldSetResponderCapture(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r5 = arg1;
      r6 = r5.touchHistory;
      r4 = r1[1];
      r3 = r4._accountsForMovesUpTo;
      r2 = r6.mostRecentTimeStamp;
      if (!(r3 === r2)) {
        r2 = env.p;
        r3 = r2[6];
        r2 = r3._updateGestureStateOnMove;
        r2 = Reflect.apply(r2, r3, [r4, r6]);
        r3 = r1[0];
        r2 = r3.onMoveShouldSetPanResponderCapture;
        r1 = false;
        if (r2) {
          r2 = r3.onMoveShouldSetPanResponderCapture;
          r1 = Reflect.apply(r2, r3, [r5, r4]);
        }
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F19918 · onResponderGrant
  function make19918(env) {
    return H.capture(function onResponderGrant(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = arg1;
      r5 = r2[1];
      r3 = env.p;
      r7 = r3[4];
      r4 = r6.touchHistory;
      r1 = void 0;
      r4 = Reflect.apply(r7, r1, [r4]);
      r5.x0 = r4;
      r4 = r3[5];
      r3 = r6.touchHistory;
      r3 = Reflect.apply(r4, r1, [r3]);
      r5.y0 = r3;
      r0 = 0;
      r5.dx = r0;
      r5.dy = r0;
      r4 = r2[0];
      r2 = r4.onPanResponderGrant;
      if (r2) {
        r2 = r4.onPanResponderGrant;
        r2 = Reflect.apply(r2, r4, [r6, r5]);
      }
      r2 = r4.onShouldBlockNativeResponder;
      r1 = null;
      r1 = r2 == r1;
      r2 = true;
      if (!(r1)) {
        r3 = r4.onShouldBlockNativeResponder;
        r2 = Reflect.apply(r3, r4, [r6, r5]);
      }
      return r2;
    }, env);
  }

  // F19919 · onResponderReject
  function make19919(env) {
    return H.capture(function onResponderReject(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[0];
      r3 = r2.onPanResponderReject;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r4 = r3.call;
        r1 = r1[1];
        if (!(r4 === Function.prototype.call)) {
          r0 = void 0;
          r4 = Reflect.apply(r4, r3, [r0, r2, r1]);
        } else {
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, [r2, r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19920 · onResponderRelease
  function make19920(env) {
    return H.capture(function onResponderRelease(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[0];
      r4 = r2.onPanResponderRelease;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = arg1;
        r5 = r4.call;
        r2 = r1[1];
        if (!(r5 === Function.prototype.call)) {
          r0 = void 0;
          r5 = Reflect.apply(r5, r4, [r0, r3, r2]);
        } else {
          r0 = void 0;
          r2 = Reflect.apply(r4, r0, [r3, r2]);
        }
      }
      r2 = env.p;
      r3 = r2[6];
      r2 = r3._initializeGestureState;
      r1 = r1[1];
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19921 · onResponderStart
  function make19921(env) {
    return H.capture(function onResponderStart(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = arg1;
      r2 = r4.touchHistory;
      r3 = r1[1];
      r2 = r2.numberActiveTouches;
      r3.numberActiveTouches = r2;
      r2 = r1[0];
      r1 = r2.onPanResponderStart;
      if (r1) {
        r1 = r2.onPanResponderStart;
        r1 = Reflect.apply(r1, r2, [r4, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19922 · onResponderMove
  function make19922(env) {
    return H.capture(function onResponderMove(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = arg1;
      r6 = r4.touchHistory;
      r3 = r1[1];
      r5 = r3._accountsForMovesUpTo;
      r2 = r6.mostRecentTimeStamp;
      if (!(r5 === r2)) {
        r2 = env.p;
        r5 = r2[6];
        r2 = r5._updateGestureStateOnMove;
        r2 = Reflect.apply(r2, r5, [r3, r6]);
        r2 = r1[0];
        r1 = r2.onPanResponderMove;
        if (r1) {
          r1 = r2.onPanResponderMove;
          r1 = Reflect.apply(r1, r2, [r4, r3]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19923 · onResponderEnd
  function make19923(env) {
    return H.capture(function onResponderEnd(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = arg1;
      r4 = r3.touchHistory;
      r2 = r1[1];
      r4 = r4.numberActiveTouches;
      r2.numberActiveTouches = r4;
      r1 = r1[0];
      r1 = r1.onPanResponderEnd;
      r0 = null;
      if (!(r1 == r0)) {
        r4 = r1.call;
        if (!(r4 === Function.prototype.call)) {
          r0 = void 0;
          r4 = Reflect.apply(r4, r1, [r0, r3, r2]);
        } else {
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, [r3, r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19924 · onResponderTerminate
  function make19924(env) {
    return H.capture(function onResponderTerminate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[0];
      r4 = r2.onPanResponderTerminate;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = arg1;
        r5 = r4.call;
        r2 = r1[1];
        if (!(r5 === Function.prototype.call)) {
          r0 = void 0;
          r5 = Reflect.apply(r5, r4, [r0, r3, r2]);
        } else {
          r0 = void 0;
          r2 = Reflect.apply(r4, r0, [r3, r2]);
        }
      }
      r2 = env.p;
      r3 = r2[6];
      r2 = r3._initializeGestureState;
      r1 = r1[1];
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19925 · onResponderTerminationRequest
  function make19925(env) {
    return H.capture(function onResponderTerminationRequest(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[0];
      r1 = r5.onPanResponderTerminationRequest;
      r0 = null;
      r0 = r1 == r0;
      r1 = true;
      if (!(r0)) {
        r4 = arg1;
        r3 = r5.onPanResponderTerminationRequest;
        r2 = r2[1];
        r1 = Reflect.apply(r3, r5, [r4, r2]);
      }
      return r1;
    }, env);
  }

  // F19926 · getInteractionHandle
  function make19926(env) {
    return H.capture(function getInteractionHandle() {
      "use strict";
      return null;
    }, env);
  }

  return make464(void 0);
};
