// Metro 232 · recordTouchStart
module.exports = function(H) {
  // F233
  function make233(env) {
    return H.capture(function module232(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make4582(scope);
      scope[3] = make4583(scope);
      scope[4] = make4584(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = [];
      scope[0] = value2;
      const value3 = {touchBank: null, numberActiveTouches: 0, indexOfSingleActiveTouch: -1, mostRecentTimeStamp: 0};
      value3.touchBank = value2;
      scope[1] = value3;
      const value4 = {instrument: null, recordTouchTrack: null, touchHistory: null};
      value4.instrument = make4585(scope);
      value4.recordTouchTrack = make4586(scope);
      value4.touchHistory = value3;
      exports.default = value4;
      return void 0;
    }, env);
  }

  // F4582 · recordTouchStart
  function make4582(env) {
    return H.capture(function recordTouchStart(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r7 = r4.identifier;
      r0 = null;
      if (!(r7 == r0)) {
        r2 = r4.timeStamp;
        if (!(r2)) {
          r2 = r4.timestamp;
        }
        r1 = env;
        r6 = r1[0];
        r3 = r6[r7];
        if (!(r3)) {
          r5 = {touchActive: true, startPageX: null, startPageY: null, startTimeStamp: null, currentPageX: null, currentPageY: null, currentTimeStamp: null, previousPageX: null, previousPageY: null, previousTimeStamp: null};
          r8 = r4.pageX;
          r5.startPageX = r8;
          r8 = r4.pageY;
          r5.startPageY = r8;
          r5.startTimeStamp = r2;
          r8 = r4.pageX;
          r5.currentPageX = r8;
          r8 = r4.pageY;
          r5.currentPageY = r8;
          r5.currentTimeStamp = r2;
          r8 = r4.pageX;
          r5.previousPageX = r8;
          r8 = r4.pageY;
          r5.previousPageY = r8;
          r5.previousTimeStamp = r2;
          r6[r7] = r5;
        } else {
          r0 = true;
          r3.touchActive = r0;
          r5 = r4.pageX;
          r3.startPageX = r5;
          r5 = r4.pageY;
          r3.startPageY = r5;
          r3.startTimeStamp = r2;
          r5 = r4.pageX;
          r3.currentPageX = r5;
          r5 = r4.pageY;
          r3.currentPageY = r5;
          r3.currentTimeStamp = r2;
          r5 = r4.pageX;
          r3.previousPageX = r5;
          r4 = r4.pageY;
          r3.previousPageY = r4;
          r3.previousTimeStamp = r2;
        }
        r1 = r1[1];
        r1.mostRecentTimeStamp = r2;
        r0 = void 0;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r9 = "Touch object is missing identifier.";
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4583 · recordTouchMove
  function make4583(env) {
    return H.capture(function recordTouchMove(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = arg1;
      r3 = r1[0];
      r2 = r4.identifier;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = r3[r2];
        if (r3) {
          r0 = true;
          r3.touchActive = r0;
          r2 = r3.currentPageX;
          r3.previousPageX = r2;
          r2 = r3.currentPageY;
          r3.previousPageY = r2;
          r2 = r3.currentTimeStamp;
          r3.previousTimeStamp = r2;
          r2 = r4.pageX;
          r3.currentPageX = r2;
          r2 = r4.pageY;
          r3.currentPageY = r2;
          r2 = r4.timeStamp;
          if (!(r2)) {
            r2 = r4.timestamp;
          }
          r3.currentTimeStamp = r2;
          r1 = r1[1];
          r1.mostRecentTimeStamp = r2;
        }
        r0 = void 0;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r5 = "Touch object is missing identifier.";
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4584 · recordTouchEnd
  function make4584(env) {
    return H.capture(function recordTouchEnd(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = arg1;
      r3 = r1[0];
      r2 = r4.identifier;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = r3[r2];
        if (r3) {
          r0 = false;
          r3.touchActive = r0;
          r2 = r3.currentPageX;
          r3.previousPageX = r2;
          r2 = r3.currentPageY;
          r3.previousPageY = r2;
          r2 = r3.currentTimeStamp;
          r3.previousTimeStamp = r2;
          r2 = r4.pageX;
          r3.currentPageX = r2;
          r2 = r4.pageY;
          r3.currentPageY = r2;
          r2 = r4.timeStamp;
          if (!(r2)) {
            r2 = r4.timestamp;
          }
          r3.currentTimeStamp = r2;
          r1 = r1[1];
          r1.mostRecentTimeStamp = r2;
        }
        r0 = void 0;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r5 = "Touch object is missing identifier.";
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4585 · instrument
  function make4585(env) {
    return H.capture(function instrument(arg1) {
      env[5] = arg1;
      return void 0;
    }, env);
  }

  // F4586 · recordTouchTrack
  function make4586(env) {
    return H.capture(function recordTouchTrack(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r10 = arg1;
            r8 = arg2;
            r9 = r7[5];
            r5 = null;
            if (r9 == r5) { block = 31; continue; }
            r9 = r7[5];
            r4 = void 0;
            r9 = Reflect.apply(r9, r4, [r10, r8]);
          case 31:
            r9 = r8.changedTouches;
            if (r9 == r5) { block = 355; continue; }
            r9 = "topTouchMove";
            if (r10 === r9) { block = 331; continue; }
            r9 = "topTouchStart";
            if (r10 === r9) { block = 238; continue; }
            r9 = "topTouchEnd";
            r4 = r10 === r9;
            if (r4) { block = 85; continue; }
            r9 = "topTouchCancel";
            r4 = r10 === r9;
          case 85:
            if (!r4) { block = 351; continue; }
            r11 = r8.changedTouches;
            r10 = r11.forEach;
            r9 = r7[4];
            r9 = Reflect.apply(r10, r11, [r9]);
            r9 = r7[1];
            r11 = r8.touches;
            r4 = r11 == r5;
            r10 = void 0;
            if (r4) { block = 135; continue; }
            r10 = r11.length;
          case 135:
            if (!(r10 == r5)) { block = 141; continue; }
            r10 = 0;
          case 141:
            r9.numberActiveTouches = r10;
            r9 = r9.numberActiveTouches;
            r2 = 1;
            if (!(r9 === r2)) { block = 351; continue; }
            r9 = r7[0];
            r9 = r9.length;
            r0 = 0;
            r4 = r0 < r9;
            if (!r4) { block = 351; continue; }
          case 184:
            r9 = r7[0];
            r10 = r9[r0];
            r1 = r0;
            if (r10 == r5) { block = 208; continue; }
            r10 = r10.touchActive;
            if (r10) { block = 226; continue; }
          case 208:
            r0 = r1 + r2;
            r9 = r9.length;
            if (r0 < r9) { block = 184; continue; }
            block = 351; continue;
          case 226:
            r9 = r7[1];
            r9.indexOfSingleActiveTouch = r1;
            block = 351; continue;
          case 238:
            r11 = r8.changedTouches;
            r10 = r11.forEach;
            r9 = r7[2];
            r9 = Reflect.apply(r10, r11, [r9]);
            r10 = r7[1];
            r11 = r8.touches;
            r4 = r11 == r5;
            r9 = void 0;
            if (r4) { block = 282; continue; }
            r9 = r11.length;
          case 282:
            if (!(r9 == r5)) { block = 288; continue; }
            r9 = 0;
          case 288:
            r10.numberActiveTouches = r9;
            r9 = r10.numberActiveTouches;
            r1 = 1;
            if (!(r9 === r1)) { block = 351; continue; }
            r9 = r8.touches;
            r9 = r9[0];
            r9 = r9.identifier;
            r10.indexOfSingleActiveTouch = r9;
            block = 351; continue;
          case 331:
            r9 = r8.changedTouches;
            r8 = r9.forEach;
            r7 = r7[3];
            r7 = Reflect.apply(r8, r9, [r7]);
          case 351:
            r5 = void 0;
            return r5;
          case 355:
            r5 = void 0;
            return r5;
        }
      }
    }, env);
  }

  return make233(void 0);
};
