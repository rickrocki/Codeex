// Metro 218 · ResizeObserver
module.exports = function(H) {
  // F219
  function make219(env) {
    return H.capture(function module218(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = H.scope(env);
      r3 = metroRequire;
      r4 = exports;
      r1 = dependencies;
      r2 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r7, r8, [r4, r6, r2]);
      r0 = void 0;
      r4.default = r0;
      r2 = r1[0];
      r7 = Reflect.apply(r3, r0, [r2]);
      r6 = r7.default;
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r5[0] = r2;
      r2 = r1[2];
      r7 = Reflect.apply(r3, r0, [r2]);
      r6 = r7.default;
      r2 = r1[3];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r5[1] = r2;
      r2 = make4518(r0); r6 = r2.prototype;
      r7 = r6;
      r8 = "observe";
      r6 = make4519(r5);
      H.own(r7, r8, r6, false);
      r8 = "unobserve";
      r6 = make4520(r5);
      H.own(r7, r8, r6, false);
      r8 = "disconnect";
      r6 = make4521(r0);
      H.own(r7, r8, r6, false);
      r6 = "_getOrCreateResizeObserverId";
      r5 = make4522(r5);
      H.own(r7, r6, r5, false);
      r6 = "__getObserverID";
      r5 = make4523(r0);
      H.own(r7, r6, r5, false);
      r4.default = r2;
      r1 = r1[4];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.setPlatformObject;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F4518 · ResizeObserver
  function make4518(env) {
    return H.capture(function ResizeObserver(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = new.target;
      r1 = r1.prototype;
      r2 = Object.setPrototypeOf({_observationTargets: null}, r1);
      r1 = globalThis;
      r3 = H.globalValue("Map");
      r4 = void 0;
      r6 = r4;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r4;
      r2._observationTargets = r3;
      r3 = arg1;
      r0 = null;
      if (!(r3 == r0)) {
        if (!(!(typeof r3 === "function"))) {
          r2._callback = r3;
          return r2;
        }
        r4 = H.globalValue("TypeError");
        r3 = void 0;
        r5 = "Failed to construct 'ResizeObserver': parameter 1 is not of type 'Function'.";
        r6 = r3;
        r2 = Reflect.construct(r4, [r5]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r5 = "Failed to construct 'ResizeObserver': 1 argument required, but only 0 present.";
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4519 · observe
  function make4519(env) {
    return H.capture(function observe(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r2 = null;
            if (r7 == r2) { block = 384; continue; }
            r5 = env;
            r4 = r5[0];
            r4 = r4.default;
            r1 = r7 instanceof r4;
            if (r1) { block = 62; continue; }
            r4 = globalThis;
            r8 = H.globalValue("TypeError");
            r6 = void 0;
            r13 = "Failed to execute 'observe' on 'ResizeObserver': parameter 1 is not of type 'ReactNativeElement'.";
            r14 = r6;
            r4 = Reflect.construct(r8, [r13]);
            r4 = H.isObject(r4) ? r4 : r6;
            throw r4;
          case 62:
            r4 = arg2;
            r3 = r4 == r2;
            r1 = void 0;
            r10 = void 0;
            if (r3) { block = 82; continue; }
            r10 = r4.box;
          case 82:
            r3 = r10 == r2;
            r4 = "content-box";
            r6 = r4;
            if (r3) { block = 196; continue; }
            r6 = r10;
            if (r10 === r4) { block = 196; continue; }
            r4 = "border-box";
            r6 = r10;
            if (r10 === r4) { block = 196; continue; }
            r4 = "device-pixel-content-box";
            r6 = r10;
            if (r6 === r4) { block = 196; continue; }
            r4 = globalThis;
            r9 = H.globalValue("TypeError");
            r8 = H.globalValue("String");
            r11 = Reflect.apply(r8, r1, [r10]);
            r4 = H.globalValue("HermesInternal");
            r10 = r4.concat;
            r8 = "' is not a valid enum value of type ResizeObserverBoxOptions.";
            r4 = "Failed to execute 'observe' on 'ResizeObserver': Failed to read the 'box' property from 'ResizeObserverOptions': The provided value '";
            r13 = Reflect.apply(r10, r4, [r11, r8]);
            r8 = void 0;
            r14 = r8;
            r4 = Reflect.construct(r9, [r13]);
            r4 = H.isObject(r4) ? r4 : r8;
            throw r4;
          case 196:
            r4 = this;
            r9 = r4._observationTargets;
            r8 = r9.has;
            r8 = Reflect.apply(r8, r9, [r7]);
            if (!r8) { block = 283; continue; }
            r9 = r4._observationTargets;
            r8 = r9.get;
            r8 = Reflect.apply(r8, r9, [r7]);
            if (r8 === r6) { block = 382; continue; }
            r10 = r5[1];
            r9 = r10.unobserve;
            r8 = r4._getOrCreateResizeObserverId;
            r8 = Reflect.apply(r8, r4, []);
            r8 = Reflect.apply(r9, r10, [r8, r7]);
            r9 = r4._observationTargets;
            r8 = r9.delete;
            r8 = Reflect.apply(r8, r9, [r7]);
          case 283:
            r8 = r4._getOrCreateResizeObserverId;
            r10 = Reflect.apply(r8, r4, []);
            r9 = r5[1];
            r8 = r9.observe;
            r5 = {resizeObserverId: null, target: null, box: null};
            r5.resizeObserverId = r10;
            r5.target = r7;
            r5.box = r6;
            r8 = Reflect.apply(r8, r9, [r5]);
            r5 = r4._observationTargets;
            if (r8) { block = 369; continue; }
            r8 = r5.size;
            r0 = 0;
            if (!(r8 === r0)) { block = 380; continue; }
            r8 = r9.unregisterObserver;
            r8 = Reflect.apply(r8, r9, [r10]);
            r4._resizeObserverId = r2;
            block = 380; continue;
          case 369:
            r4 = r5.set;
            r4 = Reflect.apply(r4, r5, [r7, r6]);
          case 380:
            return r1;
          case 382:
            return r1;
          case 384:
            r4 = globalThis;
            r6 = H.globalValue("TypeError");
            r5 = void 0;
            r13 = "Failed to execute 'observe' on 'ResizeObserver': parameter 1 is null or undefined.";
            r14 = r5;
            r4 = Reflect.construct(r6, [r13]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F4520 · unobserve
  function make4520(env) {
    return H.capture(function unobserve(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r7 = arg1;
      r2 = r3[0];
      r2 = r2.default;
      r1 = r7 instanceof r2;
      if (!(r1)) {
        r2 = globalThis;
        r5 = H.globalValue("TypeError");
        r4 = void 0;
        r9 = "Failed to execute 'unobserve' on 'ResizeObserver': parameter 1 is not of type 'ReactNativeElement'.";
        r10 = r4;
        r2 = Reflect.construct(r5, [r9]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = this;
      r5 = r2._observationTargets;
      r4 = r5.has;
      r4 = Reflect.apply(r4, r5, [r7]);
      if (!(r4)) {
        r1 = void 0;
        return r1;
      }
      r5 = r2._resizeObserverId;
      r1 = null;
      if (!(r5 == r1)) {
        r4 = r3[1];
        r3 = r4.unobserve;
        r3 = Reflect.apply(r3, r4, [r5, r7]);
        r6 = r2._observationTargets;
        r3 = r6.delete;
        r3 = Reflect.apply(r3, r6, [r7]);
        r3 = r2._observationTargets;
        r3 = r3.size;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r3 = r4.unregisterObserver;
          r3 = Reflect.apply(r3, r4, [r5]);
          r2._resizeObserverId = r1;
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4521 · disconnect
  function make4521(env) {
    return H.capture(function disconnect() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r1 = r3._observationTargets;
              r0 = r1.keys;
              r0 = Reflect.apply(r0, r1, []);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 26:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r4 = r3.unobserve;
              r4 = Reflect.apply(r4, r3, [r5]);
              block = 26; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F4522 · _getOrCreateResizeObserverId
  function make4522(env) {
    return H.capture(function _getOrCreateResizeObserverId() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r1 = r3._resizeObserverId;
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = env;
        r5 = r2[1];
        r4 = r5.registerObserver;
        r2 = r3._callback;
        r2 = Reflect.apply(r4, r5, [r3, r2]);
        r3._resizeObserverId = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F4523 · __getObserverID
  function make4523(env) {
    return H.capture(function __getObserverID() {
      "use strict";
      return this._resizeObserverId;
    }, env);
  }

  return make219(void 0);
};
