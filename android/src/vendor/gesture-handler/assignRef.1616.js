// Metro 1616 · assignRef
module.exports = function(H) {
  // F1617
  function make1617(env) {
    return H.capture(function module1616(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.assignRef = make11559(void 0);
      exports.isHostInstance = make11560(void 0);
      exports.preferHostInstance = make11561(void 0);
      exports.resolveHostInstance = make11562(void 0);
      return void 0;
    }, env);
  }

  // F11559 · assignRef
  function make11559(env) {
    return H.capture(function assignRef(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = arg2;
      if (!(typeof r2 === "function")) {
        if (r2) {
          r2.current = r1;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r1 = void 0;
      if (!(!(typeof r2 === "function"))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F11560 · isHostInstance
  function make11560(env) {
    return H.capture(function isHostInstance(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.__internalInstanceHandle;
      }
      r0 = r2 !== r0;
      return r0;
    }, env);
  }

  // F11561 · preferHostInstance
  function make11561(env) {
    return H.capture(function preferHostInstance(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = null;
      if (!(r3 === r0)) {
        r1 = void 0;
        if (!(r3 === r1)) {
          r2 = r3 == r0;
          r4 = void 0;
          if (!(r2)) {
            r4 = r3.__internalInstanceHandle;
          }
          if (!(!(r4 === r1))) {
            r4 = r3.getNativeScrollRef;
            r2 = r4 == r0;
            r5 = void 0;
            if (!(r2)) {
              r5 = Reflect.apply(r4, r3, []);
            }
            r0 = r5 == r0;
            r6 = void 0;
            if (!(r0)) {
              r6 = r5.__internalInstanceHandle;
            }
            r4 = r3;
            if (!(r6 === r1)) {
              r4 = r5;
            }
            return r4;
          }
        }
      }
      return r3;
    }, env);
  }

  // F11562 · resolveHostInstance
  function make11562(env) {
    return H.capture(function resolveHostInstance(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.getHostInstance;
      }
      if (!(typeof r2 === "function")) {
        return r3;
      }
      r2 = r3.getHostInstance;
      r2 = Reflect.apply(r2, r3, []);
      if (!(!(r2 == r0))) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  return make1617(void 0);
};
