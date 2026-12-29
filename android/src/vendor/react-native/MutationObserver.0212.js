// Metro 212 · MutationObserver
module.exports = function(H) {
  // F213
  function make213(env) {
    return H.capture(function module212(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2 = make4493(r0); r6 = r2.prototype;
      r7 = r6;
      r8 = "observe";
      r6 = make4494(r5);
      H.own(r7, r8, r6, false);
      r8 = "disconnect";
      r6 = make4495(r5);
      H.own(r7, r8, r6, false);
      r6 = "_getOrCreateMutationObserverId";
      r5 = make4496(r5);
      H.own(r7, r6, r5, false);
      r6 = "__getObserverID";
      r5 = make4497(r0);
      H.own(r7, r6, r5, false);
      r4.default = r2;
      r1 = r1[4];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.setPlatformObject;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F4493 · MutationObserver
  function make4493(env) {
    return H.capture(function MutationObserver(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = new.target;
      r1 = r1.prototype;
      r2 = Object.setPrototypeOf({_observationTargets: null}, r1);
      r1 = globalThis;
      r3 = H.globalValue("Set");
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
        r5 = "Failed to construct 'MutationObserver': parameter 1 is not of type 'Function'.";
        r6 = r3;
        r2 = Reflect.construct(r4, [r5]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r5 = "Failed to construct 'MutationObserver': 1 argument required, but only 0 present.";
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4494 · observe
  function make4494(env) {
    return H.capture(function observe(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r7 = arg1;
      r3 = r4[0];
      r3 = r3.default;
      r0 = r7 instanceof r3;
      r3 = globalThis;
      if (!(r0)) {
        r8 = H.globalValue("TypeError");
        r6 = void 0;
        r10 = "Failed to execute 'observe' on 'MutationObserver': parameter 1 is not of type 'ReactNativeElement'.";
        r11 = r6;
        r5 = Reflect.construct(r8, [r10]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r9 = arg2;
      r6 = H.globalValue("Boolean");
      r1 = null;
      r2 = r9 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r9.childList;
      }
      r5 = Reflect.apply(r6, r0, [r5]);
      r2 = true;
      if (!(!(r5 === r2))) {
        r2 = r9 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r9.attributes;
        }
        if (!(!(r5 == r1))) {
          r2 = r9 == r1;
          r5 = void 0;
          if (!(r2)) {
            r5 = r9.attributeFilter;
          }
          if (!(!(r5 == r1))) {
            r2 = r9 == r1;
            r5 = void 0;
            if (!(r2)) {
              r5 = r9.attributeOldValue;
            }
            if (!(!(r5 == r1))) {
              r2 = r9 == r1;
              r5 = void 0;
              if (!(r2)) {
                r5 = r9.characterData;
              }
              if (!(!(r5 == r1))) {
                r2 = r9 == r1;
                r5 = void 0;
                if (!(r2)) {
                  r5 = r9.characterDataOldValue;
                }
                if (!(!(r5 == r1))) {
                  r6 = this;
                  r5 = r6._getOrCreateMutationObserverId;
                  r8 = Reflect.apply(r5, r6, []);
                  r6 = r4[1];
                  r5 = r6.observe;
                  r4 = {mutationObserverId: null, target: null, subtree: null};
                  r4.mutationObserverId = r8;
                  r4.target = r7;
                  r8 = H.globalValue("Boolean");
                  r1 = r9 == r1;
                  r7 = void 0;
                  if (!(r1)) {
                    r7 = r9.subtree;
                  }
                  r7 = Reflect.apply(r8, r0, [r7]);
                  r4.subtree = r7;
                  r4 = Reflect.apply(r5, r6, [r4]);
                  return r0;
                }
                r6 = H.globalValue("Error");
                r5 = void 0;
                r10 = "Failed to execute 'observe' on 'MutationObserver': characterDataOldValue is not supported";
                r11 = r5;
                r4 = Reflect.construct(r6, [r10]);
                r4 = H.isObject(r4) ? r4 : r5;
                throw r4;
              }
              r6 = H.globalValue("Error");
              r5 = void 0;
              r10 = "Failed to execute 'observe' on 'MutationObserver': characterData is not supported";
              r11 = r5;
              r4 = Reflect.construct(r6, [r10]);
              r4 = H.isObject(r4) ? r4 : r5;
              throw r4;
            }
            r6 = H.globalValue("Error");
            r5 = void 0;
            r10 = "Failed to execute 'observe' on 'MutationObserver': attributeOldValue is not supported";
            r11 = r5;
            r4 = Reflect.construct(r6, [r10]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          }
          r6 = H.globalValue("Error");
          r5 = void 0;
          r10 = "Failed to execute 'observe' on 'MutationObserver': attributeFilter is not supported";
          r11 = r5;
          r4 = Reflect.construct(r6, [r10]);
          r4 = H.isObject(r4) ? r4 : r5;
          throw r4;
        }
        r6 = H.globalValue("Error");
        r5 = void 0;
        r10 = "Failed to execute 'observe' on 'MutationObserver': attributes is not supported";
        r11 = r5;
        r4 = Reflect.construct(r6, [r10]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r5 = H.globalValue("TypeError");
      r4 = void 0;
      r10 = "Failed to execute 'observe' on 'MutationObserver': The options object must set 'childList' to true.";
      r11 = r4;
      r3 = Reflect.construct(r5, [r10]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F4495 · disconnect
  function make4495(env) {
    return H.capture(function disconnect() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = this;
      r4 = r1._mutationObserverId;
      r0 = null;
      if (!(r4 == r0)) {
        r2 = env;
        r3 = r2[1];
        r2 = r3.unobserveAll;
        r2 = Reflect.apply(r2, r3, [r4]);
        r2 = r3.unregisterObserver;
        r2 = Reflect.apply(r2, r3, [r4]);
        r1._mutationObserverId = r0;
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4496 · _getOrCreateMutationObserverId
  function make4496(env) {
    return H.capture(function _getOrCreateMutationObserverId() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r1 = r3._mutationObserverId;
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = env;
        r5 = r2[1];
        r4 = r5.registerObserver;
        r2 = r3._callback;
        r2 = Reflect.apply(r4, r5, [r3, r2]);
        r3._mutationObserverId = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F4497 · __getObserverID
  function make4497(env) {
    return H.capture(function __getObserverID() {
      "use strict";
      return this._mutationObserverId;
    }, env);
  }

  return make213(void 0);
};
