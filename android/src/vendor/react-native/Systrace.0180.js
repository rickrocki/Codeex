// Metro 180 · Systrace
module.exports = function(H) {
  // F181
  function make181(env) {
    return H.capture(function module180(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = H.scope(env);
      r6 = metroRequire;
      r2[0] = r6;
      r3 = dependencies;
      r2[1] = r3;
      r4 = r3[0];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r3 = r3[1];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      r6 = r3.default;
      r5 = "Systrace";
      r4 = make4389(r2);
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r4 = global;
      r4 = r4.RN$Bridgeless;
      r1 = true;
      if (!(r4 === r1)) {
        r6 = r3.default;
        r5 = "JSTimers";
        r4 = make4390(r2);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
      }
      r6 = r3.default;
      r5 = "RCTLog";
      r4 = make4391(r2);
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r6 = r3.default;
      r5 = "RCTDeviceEventEmitter";
      r4 = make4392(r2);
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r6 = r3.default;
      r5 = "RCTNativeAppEventEmitter";
      r4 = make4393(r2);
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r6 = r3.default;
      r5 = "GlobalPerformanceLogger";
      r4 = make4394(r2);
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r4 = r3.default;
      r3 = "HMRClient";
      r2 = make4395(r2);
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r0;
    }, env);
  }

  // F4389
  function make4389(env) {
    return H.capture(function fn4389() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      return value(value3);
    }, env);
  }

  // F4390
  function make4390(env) {
    return H.capture(function fn4390() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4391
  function make4391(env) {
    return H.capture(function fn4391() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4392
  function make4392(env) {
    return H.capture(function fn4392() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4393
  function make4393(env) {
    return H.capture(function fn4393() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4394
  function make4394(env) {
    return H.capture(function fn4394() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4395
  function make4395(env) {
    return H.capture(function fn4395() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  return make181(void 0);
};
