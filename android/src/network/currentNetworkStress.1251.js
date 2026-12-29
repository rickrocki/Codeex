// Metro 1251 · currentNetworkStress
module.exports = function(H) {
  // F1252
  function make1252(env) {
    return H.capture(function module1251(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make9614(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.currentNetworkStress = make9617(scope);
      exports.recentMedianMs = make9619(scope);
      exports.recordNetworkRequestFailure = make9616(scope);
      exports.recordNetworkRequestMs = make9615(scope);
      exports.subscribeNetworkStress = make9618(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = [];
      scope[3] = value5;
      const global_Set = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      scope[5] = "good";
      scope[6] = null;
      return void 0;
    }, env);
  }

  // F9614 · notifyTier
  function make9614(env) {
    return H.capture(function notifyTier() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = void 0;
              r3 = void 0;
              r8 = r4[4];
              r5 = [];
              r7 = 0;
              r9 = r5;
              r1 = H.append(r9, r8, r7);
              r1 = r5;
              r2 = H.begin(r1);
            case 30:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 72; continue; }
              handler = 65;
              r3 = r5;
              handler = 61;
              r6 = r3;
              r5 = r4[5];
              r5 = Reflect.apply(r6, r0, [r5]);
              block = 63; continue;
            case 61:
              handler = 65;
              r5 = caught;
            case 63:
              handler = 65;
              block = 30; continue;
            case 65:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 72:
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

  // F9615 · recordNetworkRequestMs
  function make9615(env) {
    return H.capture(function recordNetworkRequestMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (r3) {
        r0 = 0;
        if (!(r5 < r0)) {
          r3 = env;
          r6 = r3[3];
          r4 = r6.push;
          r4 = Reflect.apply(r4, r6, [r5]);
          r8 = r6.length;
          r5 = r3[0];
          r4 = r3[1];
          r7 = r4[2];
          r1 = void 0;
          r7 = Reflect.apply(r5, r1, [r7]);
          r7 = r7.STRESS_BUFFER;
          if (!(!(r8 > r7))) {
            r8 = r6.splice;
            r9 = r6.length;
            r7 = r4[2];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.STRESS_BUFFER;
            r7 = r9 - r7;
            r7 = Reflect.apply(r8, r6, [r0, r7]);
          }
          r4 = r4[2];
          r4 = Reflect.apply(r5, r1, [r4]);
          r5 = r4.networkStressTier;
          r4 = {previous: null, samples: null, type: null, expensive: null};
          r7 = r3[5];
          r4.previous = r7;
          r4.samples = r6;
          r7 = r3[2];
          r6 = r7.currentNetworkType;
          r6 = Reflect.apply(r6, r7, []);
          r4.type = r6;
          r6 = r7.isExpensiveNetwork;
          r6 = Reflect.apply(r6, r7, []);
          r4.expensive = r6;
          r4 = Reflect.apply(r5, r1, [r4]);
          r5 = r3[5];
          if (!(r4 === r5)) {
            r3[5] = r4;
            r3 = r3[7];
            r2 = Reflect.apply(r3, r1, []);
          }
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F9616 · recordNetworkRequestFailure
  function make9616(env) {
    return H.capture(function recordNetworkRequestFailure() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r6 = r3[3];
      r4 = r6.push;
      r1 = null;
      r4 = Reflect.apply(r4, r6, [r1]);
      r8 = r6.length;
      r5 = r3[0];
      r4 = r3[1];
      r7 = r4[2];
      r1 = void 0;
      r7 = Reflect.apply(r5, r1, [r7]);
      r7 = r7.STRESS_BUFFER;
      if (!(!(r8 > r7))) {
        r8 = r6.splice;
        r9 = r6.length;
        r7 = r4[2];
        r7 = Reflect.apply(r5, r1, [r7]);
        r7 = r7.STRESS_BUFFER;
        r7 = r9 - r7;
        r0 = 0;
        r7 = Reflect.apply(r8, r6, [r0, r7]);
      }
      r4 = r4[2];
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.networkStressTier;
      r4 = {previous: null, samples: null, type: null, expensive: null};
      r7 = r3[5];
      r4.previous = r7;
      r4.samples = r6;
      r7 = r3[2];
      r6 = r7.currentNetworkType;
      r6 = Reflect.apply(r6, r7, []);
      r4.type = r6;
      r6 = r7.isExpensiveNetwork;
      r6 = Reflect.apply(r6, r7, []);
      r4.expensive = r6;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r3[5];
      if (!(r4 === r5)) {
        r3[5] = r4;
        r3 = r3[7];
        r2 = Reflect.apply(r3, r1, []);
      }
      return r1;
    }, env);
  }

  // F9617 · currentNetworkStress
  function make9617(env) {
    return H.capture(function currentNetworkStress() {
      return env[5];
    }, env);
  }

  // F9618 · subscribeNetworkStress
  function make9618(env) {
    return H.capture(function subscribeNetworkStress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r1 = H.scope(env);
      r5 = arg1;
      r1[0] = r5;
      r4 = r3[4];
      r2 = r4.add;
      r2 = Reflect.apply(r2, r4, [r5]);
      r2 = r3[6];
      r0 = null;
      if (!(!(r2 === r0))) {
        r6 = r3[2];
        r5 = r6.subscribeNetworkChange;
        r0 = r5 == r0;
        r2 = void 0;
        if (!(r0)) {
          r4 = make22079(r3);
          r2 = Reflect.apply(r5, r6, [r4]);
        }
        r3[6] = r2;
      }
      r1 = make22080(r1);
      return r1;
    }, env);
  }

  // F9619 · recentMedianMs
  function make9619(env) {
    return H.capture(function recentMedianMs() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_successMedianMs = value4.successMedianMs;
      const value5 = env[3];
      return get_successMedianMs(value5);
    }, env);
  }

  // F22079
  function make22079(env) {
    return H.capture(function fn22079() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r6 = r3[3];
      r0 = 0;
      r6.length = r0;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[2];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.networkStressTier;
      r4 = {previous: null, samples: null, type: null, expensive: null};
      r7 = r3[5];
      r4.previous = r7;
      r4.samples = r6;
      r7 = r3[2];
      r6 = r7.currentNetworkType;
      r6 = Reflect.apply(r6, r7, []);
      r4.type = r6;
      r6 = r7.isExpensiveNetwork;
      r6 = Reflect.apply(r6, r7, []);
      r4.expensive = r6;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r3[5];
      if (!(r4 === r5)) {
        r3[5] = r4;
        r3 = r3[7];
        r2 = Reflect.apply(r3, r1, []);
      }
      return r1;
    }, env);
  }

  // F22080
  function make22080(env) {
    return H.capture(function fn22080() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env.p;
      r4 = r3[4];
      r6 = r4.delete;
      r5 = env;
      r5 = r5[0];
      r5 = Reflect.apply(r6, r4, [r5]);
      if (!(r5)) {
        r1 = void 0;
        return r1;
      }
      r4 = r4.size;
      r0 = 0;
      if (!(r4 > r0)) {
        r4 = r3[6];
        r1 = null;
        if (!(r4 == r1)) {
          r2 = void 0;
          r4 = Reflect.apply(r4, r2, []);
        }
        r3[6] = r1;
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1252(void 0);
};
