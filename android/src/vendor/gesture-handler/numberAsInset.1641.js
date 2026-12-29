// Metro 1641 · numberAsInset
module.exports = function(H) {
  // F1642
  function make1642(env) {
    return H.capture(function module1641(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.addInsets = void 0;
      exports.gestureToPressableEvent = void 0;
      exports.gestureTouchToPressableEvent = void 0;
      exports.isTouchWithinInset = void 0;
      exports.numberAsInset = void 0;
      exports.viewCenterToPressableEvent = void 0;
      exports.numberAsInset = make11608(void 0);
      exports.addInsets = make11609(void 0);
      scope[0] = make11610(void 0);
      scope[1] = make11611(void 0);
      exports.isTouchWithinInset = make11612(void 0);
      exports.gestureToPressableEvent = make11613(scope);
      exports.gestureTouchToPressableEvent = make11614(scope);
      exports.viewCenterToPressableEvent = make11615(void 0);
      return void 0;
    }, env);
  }

  // F11608 · numberAsInset
  function make11608(env) {
    return H.capture(function numberAsInset(arg1) {
      const value = {left: null, right: null, top: null, bottom: null};
      value.left = arg1;
      value.right = arg1;
      value.top = arg1;
      value.bottom = arg1;
      return value;
    }, env);
  }

  // F11609 · addInsets
  function make11609(env) {
    return H.capture(function addInsets(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      r6 = r4.left;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = 0;
      }
      r3 = arg2;
      r5 = r3.left;
      if (!(!(r5 == r1))) {
        r5 = 0;
      }
      r2 = {left: null, right: null, top: null, bottom: null};
      r5 = r6 + r5;
      r2.left = r5;
      r6 = r4.right;
      if (!(!(r6 == r1))) {
        r6 = 0;
      }
      r5 = r3.right;
      if (!(!(r5 == r1))) {
        r5 = 0;
      }
      r5 = r6 + r5;
      r2.right = r5;
      r6 = r4.top;
      if (!(!(r6 == r1))) {
        r6 = 0;
      }
      r5 = r3.top;
      if (!(!(r5 == r1))) {
        r5 = 0;
      }
      r5 = r6 + r5;
      r2.top = r5;
      r4 = r4.bottom;
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r3 = r3.bottom;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r3 = r4 + r3;
      r2.bottom = r3;
      return r2;
    }, env);
  }

  // F11610 · touchDataToPressEvent
  function make11610(env) {
    return H.capture(function touchDataToPressEvent(arg1, arg2, arg3) {
    }, env);
  }

  // F11611 · gestureToPressEvent
  function make11611(env) {
    return H.capture(function gestureToPressEvent(arg1, arg2, arg3) {
    }, env);
  }

  // F11612 · isTouchWithinInset
  function make11612(env) {
    return H.capture(function isTouchWithinInset(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r6 = arg3;
      r2 = null;
      r1 = r6 == r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r6.locationX;
      }
      if (!(!(r9 == r2))) {
        r9 = 0;
      }
      r4 = arg2;
      r10 = r4.right;
      if (!(!(r10 == r2))) {
        r10 = 0;
      }
      r7 = arg1;
      r8 = r7.width;
      r8 = r10 + r8;
      r1 = r9 < r8;
      if (r1) {
        r3 = r6 == r2;
        r8 = void 0;
        if (!(r3)) {
          r8 = r6.locationY;
        }
        if (!(!(r8 == r2))) {
          r8 = 0;
        }
        r9 = r4.bottom;
        if (!(!(r9 == r2))) {
          r9 = 0;
        }
        r7 = r7.height;
        r7 = r9 + r7;
        r1 = r8 < r7;
      }
      if (r1) {
        r3 = r6 == r2;
        r8 = void 0;
        if (!(r3)) {
          r8 = r6.locationX;
        }
        if (!(!(r8 == r2))) {
          r8 = 0;
        }
        r7 = r4.left;
        if (!(!(r7 == r2))) {
          r7 = 0;
        }
        r7 = -r7;
        r1 = r8 > r7;
      }
      if (r1) {
        r3 = r6 == r2;
        r5 = void 0;
        if (!(r3)) {
          r5 = r6.locationY;
        }
        if (!(!(r5 == r2))) {
          r5 = 0;
        }
        r4 = r4.top;
        if (!(!(r4 == r2))) {
          r4 = 0;
        }
        r4 = -r4;
        r1 = r5 > r4;
      }
      return r1;
    }, env);
  }

  // F11613 · gestureToPressableEvent
  function make11613(env) {
    return H.capture(function gestureToPressableEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = globalThis;
      r1 = H.globalValue("Date");
      r0 = r1.now;
      r2 = Reflect.apply(r0, r1, []);
      r0 = env;
      r0 = r0[1];
      if (!(typeof r0 === "function")) {
        r6 = "Trying to call a non-function";
        r0 = H.invalid(r6);
      }
      r3 = arg1;
      r4 = {identifier: null, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null};
      r0 = r3.handlerTag;
      r4.identifier = r0;
      r0 = r3.x;
      r4.locationX = r0;
      r0 = r3.y;
      r4.locationY = r0;
      r0 = r3.absoluteX;
      r4.pageX = r0;
      r0 = r3.absoluteY;
      r4.pageY = r0;
      r4.timestamp = r2;
      r0 = [];
      r4.touches = r0;
      r0 = [];
      r4.changedTouches = r0;
      r0 = {nativeEvent: null};
      r1 = {touches: null, changedTouches: null, identifier: null, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, force: void 0};
      r5 = [];
      r5[0] = r4;
      r1.touches = r5;
      r5 = [];
      r5[0] = r4;
      r1.changedTouches = r5;
      r4 = r4.identifier;
      r1.identifier = r4;
      r4 = r3.x;
      r1.locationX = r4;
      r4 = r3.y;
      r1.locationY = r4;
      r4 = r3.absoluteX;
      r1.pageX = r4;
      r3 = r3.absoluteY;
      r1.pageY = r3;
      r1.timestamp = r2;
      r0.nativeEvent = r1;
      return r0;
    }, env);
  }

  // F11614 · gestureTouchToPressableEvent
  function make11614(env) {
    return H.capture(function gestureTouchToPressableEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = H.scope(env);
      r4 = arg1;
      r6 = globalThis;
      r7 = H.globalValue("Date");
      r6 = r7.now;
      r6 = Reflect.apply(r6, r7, []);
      r5[0] = r6;
      r0 = 0;
      r5[1] = r0;
      r9 = r4.allTouches;
      r8 = r9.map;
      r7 = make23225(r5);
      r8 = Reflect.apply(r8, r9, [r7]);
      r9 = r4.changedTouches;
      r7 = r9.map;
      r5 = make23226(r5);
      r7 = Reflect.apply(r7, r9, [r5]);
      r5 = {touches: null, changedTouches: null, identifier: null, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, force: void 0};
      r5.touches = r8;
      r5.changedTouches = r7;
      r7 = r4.handlerTag;
      r5.identifier = r7;
      r8 = r4.allTouches;
      r7 = r8.at;
      r9 = Reflect.apply(r7, r8, [r0]);
      r2 = null;
      r3 = r9 == r2;
      r8 = void 0;
      if (!(r3)) {
        r8 = r9.x;
      }
      if (!(!(r8 == r2))) {
        r8 = -1;
      }
      r5.locationX = r8;
      r9 = r4.allTouches;
      r8 = r9.at;
      r9 = Reflect.apply(r8, r9, [r0]);
      r3 = r9 == r2;
      r8 = void 0;
      if (!(r3)) {
        r8 = r9.y;
      }
      if (!(!(r8 == r2))) {
        r8 = -1;
      }
      r5.locationY = r8;
      r9 = r4.allTouches;
      r8 = r9.at;
      r9 = Reflect.apply(r8, r9, [r0]);
      r3 = r9 == r2;
      r8 = void 0;
      if (!(r3)) {
        r8 = r9.absoluteX;
      }
      if (!(!(r8 == r2))) {
        r8 = -1;
      }
      r5.pageX = r8;
      r8 = r4.allTouches;
      r4 = r8.at;
      r4 = Reflect.apply(r4, r8, [r0]);
      r3 = r4 == r2;
      r7 = void 0;
      if (!(r3)) {
        r7 = r4.absoluteY;
      }
      if (!(!(r7 == r2))) {
        r7 = -1;
      }
      r4 = {nativeEvent: null};
      r5.pageY = r7;
      r5.timestamp = r6;
      r4.nativeEvent = r5;
      return r4;
    }, env);
  }

  // F11615 · viewCenterToPressableEvent
  function make11615(env) {
    return H.capture(function viewCenterToPressableEvent(arg1) {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const get_width = arg1.width;
      const value2 = get_width / 2;
      const get_height = arg1.height;
      const value3 = get_height / 2;
      const value4 = {identifier: 0, locationX: null, locationY: null, pageX: -1, pageY: -1, target: 0, timestamp: null, touches: null, changedTouches: null};
      value4.locationX = value2;
      value4.locationY = value3;
      value4.timestamp = value;
      const value5 = [];
      value4.touches = value5;
      const value6 = [];
      value4.changedTouches = value6;
      const value7 = {nativeEvent: null};
      const value8 = {touches: null, changedTouches: null, identifier: 0, locationX: null, locationY: null, pageX: -1, pageY: -1, target: 0, timestamp: null, force: void 0};
      const value9 = [];
      value9[0] = value4;
      value8.touches = value9;
      const value10 = [];
      value10[0] = value4;
      value8.changedTouches = value10;
      value8.locationX = value2;
      value8.locationY = value3;
      value8.timestamp = value;
      value7.nativeEvent = value8;
      return value7;
    }, env);
  }

  // F23225
  function make23225(env) {
    return H.capture(function fn23225(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = env.p;
      r1 = r1[0];
      r2 = r3[0];
      r0 = r3[1];
      if (!(typeof r1 === "function")) {
        r5 = "Trying to call a non-function";
        r1 = H.invalid(r5);
      }
      r3 = arg1;
      r1 = {identifier: null, locationX: null, locationY: null, pageX: null, pageY: null, target: null, timestamp: null, touches: null, changedTouches: null};
      r4 = r3.id;
      r1.identifier = r4;
      r4 = r3.x;
      r1.locationX = r4;
      r4 = r3.y;
      r1.locationY = r4;
      r4 = r3.absoluteX;
      r1.pageX = r4;
      r3 = r3.absoluteY;
      r1.pageY = r3;
      r1.target = r0;
      r1.timestamp = r2;
      r2 = [];
      r1.touches = r2;
      r2 = [];
      r1.changedTouches = r2;
      return r1;
    }, env);
  }

  // F23226
  function make23226(env) {
    return H.capture(function fn23226(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = env.p;
      r1 = r1[0];
      r2 = r3[0];
      r0 = r3[1];
      if (!(typeof r1 === "function")) {
        r5 = "Trying to call a non-function";
        r1 = H.invalid(r5);
      }
      r3 = arg1;
      r1 = {identifier: null, locationX: null, locationY: null, pageX: null, pageY: null, target: null, timestamp: null, touches: null, changedTouches: null};
      r4 = r3.id;
      r1.identifier = r4;
      r4 = r3.x;
      r1.locationX = r4;
      r4 = r3.y;
      r1.locationY = r4;
      r4 = r3.absoluteX;
      r1.pageX = r4;
      r3 = r3.absoluteY;
      r1.pageY = r3;
      r1.target = r0;
      r1.timestamp = r2;
      r2 = [];
      r1.touches = r2;
      r2 = [];
      r1.changedTouches = r2;
      return r1;
    }, env);
  }

  return make1642(void 0);
};
