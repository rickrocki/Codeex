// Metro 392 · getConstants
module.exports = function(H) {
  // F393
  function make393(env) {
    return H.capture(function module392(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r6 = metroRequire;
      r2 = exports;
      r1 = dependencies;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r7, r8, [r2, r5, r3]);
      r0 = void 0;
      r2.default = r0;
      r3 = r1[0];
      r5 = Reflect.apply(r6, r0, [r3]);
      r3 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r5, [r1]);
      r4[0] = r1;
      r3 = r1.default;
      if (!(r3)) {
        r3 = {isRTL: false, doLeftAndRightSwapInRTL: true};
      } else {
        r5 = r1.default;
        r1 = r5.getConstants;
        r1 = Reflect.apply(r1, r5, []);
        r7 = r1.isRTL;
        r6 = r1.doLeftAndRightSwapInRTL;
        r5 = r1.localeIdentifier;
        r1 = {isRTL: null, doLeftAndRightSwapInRTL: null, localeIdentifier: null};
        r1.isRTL = r7;
        r1.doLeftAndRightSwapInRTL = r6;
        r1.localeIdentifier = r5;
        r3 = r1;
      }
      r4[1] = r3;
      r1 = {getConstants: null, allowRTL: null, forceRTL: null, swapLeftAndRightInRTL: null, isRTL: null, doLeftAndRightSwapInRTL: null};
      r5 = make5361(r4);
      r1.getConstants = r5;
      r5 = make5362(r4);
      r1.allowRTL = r5;
      r5 = make5363(r4);
      r1.forceRTL = r5;
      r4 = make5364(r4);
      r1.swapLeftAndRightInRTL = r4;
      r4 = r3.isRTL;
      r1.isRTL = r4;
      r3 = r3.doLeftAndRightSwapInRTL;
      r1.doLeftAndRightSwapInRTL = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5361 · getConstants
  function make5361(env) {
    return H.capture(function getConstants() {
      return env[1];
    }, env);
  }

  // F5362 · allowRTL
  function make5362(env) {
    return H.capture(function allowRTL(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r2 = r1.default;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r3 = arg1;
      r2 = r1.default;
      r1 = r2.allowRTL;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r0;
    }, env);
  }

  // F5363 · forceRTL
  function make5363(env) {
    return H.capture(function forceRTL(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r2 = r1.default;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r3 = arg1;
      r2 = r1.default;
      r1 = r2.forceRTL;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r0;
    }, env);
  }

  // F5364 · swapLeftAndRightInRTL
  function make5364(env) {
    return H.capture(function swapLeftAndRightInRTL(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r2 = r1.default;
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r3 = arg1;
      r2 = r1.default;
      r1 = r2.swapLeftAndRightInRTL;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r0;
    }, env);
  }

  return make393(void 0);
};
