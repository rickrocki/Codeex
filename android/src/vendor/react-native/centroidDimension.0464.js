// Metro 464 · centroidDimension
module.exports = function(H) {
  // F465
  function make465(env) {
    return H.capture(function module464(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {centroidDimension: null, currentCentroidXOfTouchesChangedAfter: null, currentCentroidYOfTouchesChangedAfter: null, previousCentroidXOfTouchesChangedAfter: null, previousCentroidYOfTouchesChangedAfter: null, currentCentroidX: null, currentCentroidY: null, noCentroid: -1};
      value2.centroidDimension = make5502(scope);
      value2.currentCentroidXOfTouchesChangedAfter = make5503(scope);
      value2.currentCentroidYOfTouchesChangedAfter = make5504(scope);
      value2.previousCentroidXOfTouchesChangedAfter = make5505(scope);
      value2.previousCentroidYOfTouchesChangedAfter = make5506(scope);
      value2.currentCentroidX = make5507(scope);
      value2.currentCentroidY = make5508(scope);
      scope[0] = value2;
      exports.default = value2;
      return void 0;
    }, env);
  }

  // F5502 · centroidDimension
  function make5502(env) {
    return H.capture(function centroidDimension(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r17 = r10.touchBank;
            r11 = r10.numberActiveTouches;
            r7 = null;
            r6 = 1;
            r12 = null;
            if (!(r11 === r6)) { block = 42; continue; }
            r11 = r10.touchBank;
            r10 = r10.indexOfSingleActiveTouch;
            r12 = r11[r10];
          case 42:
            r15 = arg2;
            r13 = arg3;
            r14 = arg4;
            if (!(r12 === r7)) { block = 237; continue; }
            r10 = r17.length;
            r5 = 0;
            r9 = r5 < r10;
            r8 = void 0;
            r2 = 0;
            r1 = 0;
            r16 = 0;
            r4 = 0;
            r11 = 0;
            if (!r9) { block = 327; continue; }
          case 87:
            r20 = r17[r2];
            r5 = r2;
            r3 = r1;
            r19 = r16;
            r0 = r3;
            r18 = r19;
            if (r20 === r7) { block = 207; continue; }
            r0 = r3;
            r18 = r19;
            if (r20 === r8) { block = 207; continue; }
            r10 = r20.touchActive;
            r0 = r3;
            r18 = r19;
            if (!r10) { block = 207; continue; }
            r10 = r20.currentTimeStamp;
            r0 = r3;
            r18 = r19;
            if (!(r10 >= r15)) { block = 207; continue; }
            if (!r14) { block = 157; continue; }
            if (r13) { block = 193; continue; }
          case 157:
            if (!r14) { block = 171; continue; }
            if (r13) { block = 171; continue; }
            r10 = r20.currentPageY;
            block = 199; continue;
          case 171:
            if (r14) { block = 185; continue; }
            if (!r13) { block = 185; continue; }
            r10 = r20.previousPageX;
            block = 199; continue;
          case 185:
            r10 = r20.previousPageY;
            block = 199; continue;
          case 193:
            r10 = r20.currentPageX;
          case 199:
            r18 = r19 + r10;
            r0 = r3 + r6;
          case 207:
            r2 = r5 + r6;
            r10 = r17.length;
            r1 = r0;
            r16 = r18;
            r4 = r1;
            r11 = r16;
            if (r2 < r10) { block = 87; continue; }
            block = 327; continue;
          case 237:
            r10 = r12.touchActive;
            r1 = 0;
            r4 = 0;
            r11 = 0;
            if (!r10) { block = 327; continue; }
            r10 = r12.currentTimeStamp;
            r8 = r10 > r15;
            r4 = 0;
            r11 = 0;
            if (!r8) { block = 327; continue; }
            if (!r14) { block = 275; continue; }
            if (r13) { block = 314; continue; }
          case 275:
            if (!r14) { block = 289; continue; }
            if (r13) { block = 289; continue; }
            r10 = r12.currentPageY;
            block = 312; continue;
          case 289:
            if (r14) { block = 303; continue; }
            if (!r13) { block = 303; continue; }
            r13 = r12.previousPageX;
            block = 309; continue;
          case 303:
            r13 = r12.previousPageY;
          case 309:
            r10 = r13;
          case 312:
            block = 320; continue;
          case 314:
            r10 = r12.currentPageX;
          case 320:
            r11 = r1 + r10;
            r4 = r6;
          case 327:
            r6 = 0;
            if (r6 < r4) { block = 348; continue; }
            r10 = env;
            r10 = r10[0];
            r10 = r10.noCentroid;
            block = 352; continue;
          case 348:
            r10 = r11 / r4;
          case 352:
            return r10;
        }
      }
    }, env);
  }

  // F5503 · currentCentroidXOfTouchesChangedAfter
  function make5503(env) {
    return H.capture(function currentCentroidXOfTouchesChangedAfter(arg1, arg2) {
      const value = env[0];
      const get_centroidDimension = value.centroidDimension;
      return Reflect.apply(get_centroidDimension, value, [arg1, arg2, true, true]);
    }, env);
  }

  // F5504 · currentCentroidYOfTouchesChangedAfter
  function make5504(env) {
    return H.capture(function currentCentroidYOfTouchesChangedAfter(arg1, arg2) {
      const value = env[0];
      const get_centroidDimension = value.centroidDimension;
      return Reflect.apply(get_centroidDimension, value, [arg1, arg2, false, true]);
    }, env);
  }

  // F5505 · previousCentroidXOfTouchesChangedAfter
  function make5505(env) {
    return H.capture(function previousCentroidXOfTouchesChangedAfter(arg1, arg2) {
      const value = env[0];
      const get_centroidDimension = value.centroidDimension;
      return Reflect.apply(get_centroidDimension, value, [arg1, arg2, true, false]);
    }, env);
  }

  // F5506 · previousCentroidYOfTouchesChangedAfter
  function make5506(env) {
    return H.capture(function previousCentroidYOfTouchesChangedAfter(arg1, arg2) {
      const value = env[0];
      const get_centroidDimension = value.centroidDimension;
      return Reflect.apply(get_centroidDimension, value, [arg1, arg2, false, false]);
    }, env);
  }

  // F5507 · currentCentroidX
  function make5507(env) {
    return H.capture(function currentCentroidX(arg1) {
      const value = env[0];
      const get_centroidDimension = value.centroidDimension;
      return Reflect.apply(get_centroidDimension, value, [arg1, 0, true, true]);
    }, env);
  }

  // F5508 · currentCentroidY
  function make5508(env) {
    return H.capture(function currentCentroidY(arg1) {
      const value = env[0];
      const get_centroidDimension = value.centroidDimension;
      return Reflect.apply(get_centroidDimension, value, [arg1, 0, false, true]);
    }, env);
  }

  return make465(void 0);
};
