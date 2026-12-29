// Metro 1538 · useHardwareBack
module.exports = function(H) {
  // F1539
  function make1539(env) {
    return H.capture(function module1538(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HardwareBackActiveContext = void 0;
      exports.hasHardwareBack = make11165(scope);
      exports.runHardwareBack = make11164(scope);
      exports.useHardwareBack = make11166(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const get_createContext = imported.createContext;
      const value3 = get_createContext(true);
      exports.HardwareBackActiveContext = value3;
      scope[3] = value3;
      const value4 = [];
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F11164 · runHardwareBack
  function make11164(env) {
    return H.capture(function runHardwareBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[1];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.closeTopInnerOverlay;
      r4 = Reflect.apply(r4, r1, []);
      if (!(r4)) {
        r3 = r3[4];
        r4 = r3.length;
        r0 = 1;
        r0 = r4 - r0;
        r3 = r3[r0];
        if (!(r3)) {
          r2 = false;
          return r2;
        }
        r3 = Reflect.apply(r3, r1, []);
        r1 = true;
        return r1;
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F11165 · hasHardwareBack
  function make11165(env) {
    return H.capture(function hasHardwareBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[1];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.hasInnerOverlay;
      r2 = Reflect.apply(r2, r1, []);
      if (!(r2)) {
        r3 = r3[4];
        r3 = r3.length;
        r0 = 0;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F11166 · useHardwareBack
  function make11166(env) {
    return H.capture(function useHardwareBack(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r5 = H.scope(env);
      r10 = arg1;
      r5[0] = r10;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[2];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 6;
      r7 = Reflect.apply(r2, r1, [r0]);
      r2 = r3[2];
      r4 = r2.useRef;
      r4 = Reflect.apply(r4, r1, [r10]);
      r5[1] = r4;
      r4 = r2.useContext;
      r3 = r3[3];
      r3 = Reflect.apply(r4, r1, [r3]);
      r8 = typeof r10 === "function";
      if (!(!(typeof r10 === "function"))) {
        r8 = r3;
      }
      r5[2] = r8;
      r3 = r7[0];
      if (!(!(r3 === r10))) {
        r6 = r7[1];
        r4 = r7[2];
      } else {
        r3 = make22985(r5);
        r9 = [];
        r9[0] = r10;
        r0 = 0;
        r7[r0] = r10;
        r0 = 1;
        r7[r0] = r3;
        r0 = 2;
        r7[r0] = r9;
        r4 = r9;
        r6 = r3;
      }
      r3 = r2.useEffect;
      r3 = Reflect.apply(r3, r1, [r6, r4]);
      r3 = r7[3];
      if (!(!(r3 === r8))) {
        r4 = r7[4];
        r3 = r7[5];
      } else {
        r5 = make22986(r5);
        r6 = [];
        r6[0] = r8;
        r0 = 3;
        r7[r0] = r8;
        r0 = 4;
        r7[r0] = r5;
        r0 = 5;
        r7[r0] = r6;
        r3 = r6;
        r4 = r5;
      }
      r2 = r2.useEffect;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r1;
    }, env);
  }

  // F22985 · t0
  function make22985(env) {
    return H.capture(function t0() {
      const value = env[1];
      const value2 = env[0];
      value.current = value2;
      return void 0;
    }, env);
  }

  // F22986 · t2
  function make22986(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = r2[2];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r5 = make31903(r2);
      r1[0] = r5;
      r2 = env.p;
      r4 = r2[4];
      r3 = r4.push;
      r3 = Reflect.apply(r3, r4, [r5]);
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.refreshSystemBack;
      r2 = Reflect.apply(r2, r0, []);
      r1 = make31904(r1);
      return r1;
    }, env);
  }

  // F31903 · entry
  function make31903(env) {
    return H.capture(function entry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[1];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31904
  function make31904(env) {
    return H.capture(function fn31904() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env.p.p;
      r5 = r2[4];
      r4 = r5.lastIndexOf;
      r3 = env;
      r3 = r3[0];
      r4 = Reflect.apply(r4, r5, [r3]);
      r0 = 0;
      if (!(!(r4 >= r0))) {
        r3 = r5.splice;
        r0 = 1;
        r3 = Reflect.apply(r3, r5, [r4, r0]);
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r2.refreshSystemBack;
      r2 = Reflect.apply(r2, r1, []);
      return r1;
    }, env);
  }

  return make1539(void 0);
};
