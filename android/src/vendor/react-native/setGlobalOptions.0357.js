// Metro 357 · setGlobalOptions
module.exports = function(H) {
  // F358
  function make358(env) {
    return H.capture(function module357(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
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
      scope[2] = value4;
      const value5 = {setGlobalOptions: null, setContext: null, beginScroll: null, endScroll: null};
      value5.setGlobalOptions = make5281(scope);
      value5.setContext = make5282(scope);
      value5.beginScroll = make5283(scope);
      value5.endScroll = make5284(scope);
      exports.default = value5;
      return void 0;
    }, env);
  }

  // F5281 · setGlobalOptions
  function make5281(env) {
    return H.capture(function setGlobalOptions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r5 = arg1;
      r3 = r5.debug;
      r1 = void 0;
      if (!(r3 === r1)) {
        r4 = r2[0];
        r3 = r2[1];
        r3 = r3[2];
        r6 = Reflect.apply(r4, r1, [r3]);
        r3 = r2[2];
        r4 = r3.default;
        r3 = "Trying to debug FrameRateLogger without the native module!";
        r3 = Reflect.apply(r6, r1, [r4, r3]);
      }
      r2 = r2[2];
      r4 = r2.default;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.setGlobalOptions;
        r2 = {debug: null};
        r5 = r5.debug;
        r0 = !r5;
        r0 = !r0;
        r2.debug = r0;
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F5282 · setContext
  function make5282(env) {
    return H.capture(function setContext(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[2];
      r3 = r1.default;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r1 = r3.setContext;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5283 · beginScroll
  function make5283(env) {
    return H.capture(function beginScroll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[2];
      r2 = r1.default;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.beginScroll;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5284 · endScroll
  function make5284(env) {
    return H.capture(function endScroll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[2];
      r2 = r1.default;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.endScroll;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make358(void 0);
};
