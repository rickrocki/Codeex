// Metro 1227 · allocMeterSnapshot
module.exports = function(H) {
  // F1228
  function make1228(env) {
    return H.capture(function module1227(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = global;
      scope[4] = make9381(scope);
      scope[5] = make9382(scope);
      scope[6] = make9385(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.allocMeterSnapshot = make9386(scope);
      exports.measureAsync = make9384(scope);
      exports.measureSync = make9383(scope);
      exports.resetAllocMeter = make9387(scope);
      exports.setAllocMeterEnabled = make9380(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[1] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[2] = value6;
      scope[3] = false;
      return void 0;
    }, env);
  }

  // F9380 · setAllocMeterEnabled
  function make9380(env) {
    return H.capture(function setAllocMeterEnabled(arg1) {
      env[3] = arg1;
      return void 0;
    }, env);
  }

  // F9381 · allocated
  function make9381(env) {
    return H.capture(function allocated() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = void 0;
              handler = 68;
              r0 = env;
              r0 = r0[0];
              r3 = r0.HermesInternal;
              r4 = null;
              r0 = r3 == r4;
              r2 = void 0;
              if (r0) { block = 50; continue; }
              r0 = r3.getInstrumentedStats;
              r4 = r0 == r4;
              r2 = void 0;
              if (r4) { block = 50; continue; }
              r0 = Reflect.apply(r0, r3, []);
              r2 = r0.js_totalAllocatedBytes;
            case 50:
              handler = 68;
              r1 = r2;
              r0 = 0;
              if (!(typeof r2 === "number")) { block = 66; continue; }
              r0 = r1;
            case 66:
              handler = -1;
              return r0;
            case 68:
              handler = -1;
              r0 = caught;
              r0 = 0;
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

  // F9382 · record
  function make9382(env) {
    return H.capture(function record(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r2 = env;
      r4 = r2[2];
      r2 = r4.get;
      r3 = Reflect.apply(r2, r4, [r5]);
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = {bytes: 0, calls: 0};
      }
      r7 = arg2;
      r6 = r3.bytes;
      r2 = 0;
      r1 = r7 > r2;
      if (r1) {
        r2 = r7;
      }
      r2 = r6 + r2;
      r3.bytes = r2;
      r2 = r3.calls;
      r0 = 1;
      r2 = r2 + r0;
      r3.calls = r2;
      r2 = r4.set;
      r2 = Reflect.apply(r2, r4, [r5, r3]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F9383 · measureSync
  function make9383(env) {
    return H.capture(function measureSync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = arg2;
              r1 = r2[3];
              r4 = void 0;
              if (r1) { block = 21; continue; }
              r1 = Reflect.apply(r0, r4, []);
              return r1;
            case 21:
              handler = -1;
              r3 = arg1;
              r1 = r2[4];
              r5 = Reflect.apply(r1, r4, []);
              handler = 56;
              r0 = Reflect.apply(r0, r4, []);
              handler = -1;
              r7 = r2[5];
              r6 = Reflect.apply(r1, r4, []);
              r6 = r6 - r5;
              r6 = Reflect.apply(r7, r4, [r3, r6]);
              return r0;
            case 56:
              handler = -1;
              r0 = caught;
              r2 = r2[5];
              r1 = Reflect.apply(r1, r4, []);
              r1 = r1 - r5;
              r1 = Reflect.apply(r2, r4, [r3, r1]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9384 · measureAsync
  function make9384(env) {
    return H.capture(function measureAsync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F9385 · _measureAsync
  function make9385(env) {
    return H.capture(function _measureAsync() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[1];
      r5 = r2.default;
      r2 = make21974(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F9386 · allocMeterSnapshot
  function make9386(env) {
    return H.capture(function allocMeterSnapshot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r5 = void 0;
              r4 = void 0;
              r0 = {};
              r1 = env;
              r6 = r1[2];
              r1 = r6;
              r2 = H.begin(r1);
            case 21:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 149; continue; }
              handler = 142;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r3;
              r8 = void 0;
              if (r7) { block = 63; continue; }
              r8 = r10;
            case 63:
              handler = 142;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 96; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r3;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 96; continue; }
              r8 = r10;
              r7 = r9;
            case 96:
              handler = 142;
              r4 = r8;
              if (r7) { block = 105; continue; }
              H.close(r6, false);
            case 105:
              handler = 142;
              r7 = r5;
              r6 = {bytes: null, calls: null};
              r8 = r4;
              r9 = r8.bytes;
              r6.bytes = r9;
              r8 = r8.calls;
              r6.calls = r8;
              r0[r7] = r6;
              block = 21; continue;
            case 142:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 149:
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

  // F9387 · resetAllocMeter
  function make9387(env) {
    return H.capture(function resetAllocMeter() {
      const value = env[2];
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      return void 0;
    }, env);
  }

  // F21974
  function make21974(env) {
    return H.capture(function fn21974(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31411(scope));
    }, env);
  }

  // F31411 · ?anon_0_
  function make31411(env) {
    return H.capture(function fn31411(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 482; continue; }
              r0 = arg2;
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 448; continue; }
            case 49:
              handler = 413;
              r2 = r4;
              r1[7] = r4;
              r11 = r1[6];
              if (r10 === r11) { block = 267; continue; }
              if (r5 === r11) { block = 216; continue; }
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 146; continue; }
              r1[5] = r10;
              r11 = r1[2];
              r14 = r1[3];
              r13 = r14[5];
              r12 = r11[0];
              r14 = r14[4];
              r14 = Reflect.apply(r14, r9, []);
              r11 = r11[1];
              r11 = r14 - r11;
              r11 = Reflect.apply(r13, r9, [r12, r11]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 146:
              handler = 413;
              r1[5] = r10;
              r11 = r1[2];
              r14 = r1[3];
              r13 = r14[5];
              r12 = r11[0];
              r14 = r14[4];
              r14 = Reflect.apply(r14, r9, []);
              r11 = r11[1];
              r11 = r14 - r11;
              r11 = Reflect.apply(r13, r9, [r12, r11]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 207:
              handler = 413;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 216:
              handler = 413;
              r12 = r1[2];
              r15 = r1[3];
              r11 = r1[4];
              r6 = r11;
              r1[5] = r10;
              r14 = r15[5];
              r13 = r12[0];
              r15 = r15[4];
              r15 = Reflect.apply(r15, r9, []);
              r12 = r12[1];
              r12 = r15 - r12;
              r12 = Reflect.apply(r14, r9, [r13, r12]);
              throw r11;
            case 267:
              handler = 413;
              if (r3 === r5) { block = 404; continue; }
              if (r3 === r4) { block = 385; continue; }
              r1[3] = r8;
              r13 = H.scope(null);
              r1[2] = r13;
              r11 = r1[0];
              r13[0] = r11;
              r11 = r1[1];
              r13[1] = r9;
              r12 = r8[3];
              if (r12) { block = 338; continue; }
              r14 = Reflect.apply(r11, r9, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r14;
              return r12;
            case 338:
              handler = 413;
              r12 = r8[4];
              r12 = Reflect.apply(r12, r9, []);
              r13[1] = r12;
              r1[5] = r5;
              r12 = Reflect.apply(r11, r9, []);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 385:
              handler = 413;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 404:
              handler = 413;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 413:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[4] = r11;
              r11 = r1[5];
              if (r10 === r11) { block = 439; continue; }
              r1[6] = r5;
              block = 49; continue;
            case 439:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 448:
              handler = -1;
              if (r3 === r5) { block = 480; continue; }
              if (r3 === r4) { block = 468; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 468:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 480:
              handler = -1;
              throw r0;
            case 482:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1228(void 0);
};
