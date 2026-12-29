// Metro 723 · setupSetInterval
module.exports = function(H) {
  // F724
  function make724(env) {
    return H.capture(function module723(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r1 = void 0;
      r4.setupSetInterval = r1;
      r6 = [];
      r3 = {code: "(function setupSetInterval_Pnpm_setIntervalPolyfillTs1(){const intervalHandleToTimeoutHandle=new Map();const setIntervalPolyfill=function(callback,delay=0,...args){let intervalHandle=0;const repeatingCallback=function(){const timeoutHandle=setTimeout(repeatingCallback,delay);intervalHandleToTimeoutHandle.set(intervalHandle,timeoutHandle);callback(...args);};intervalHandle=setTimeout(repeatingCallback,delay);intervalHandleToTimeoutHandle.set(intervalHandle,intervalHandle);return intervalHandle;};const clearIntervalPolyfill=function(intervalHandle){const timeoutHandle=intervalHandleToTimeoutHandle.get(intervalHandle);clearTimeout(timeoutHandle);intervalHandleToTimeoutHandle.delete(intervalHandle);};globalThis.setInterval=setIntervalPolyfill;globalThis.clearInterval=clearIntervalPolyfill;})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20579(r1);
      r0 = 1529762171661.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.setupSetInterval = r3;
      return r1;
    }, env);
  }

  // F20579 · setupSetInterval
  function make20579(env) {
    return H.capture(function setupSetInterval() {
      "use strict";
      const scope = H.scope(env);
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.setInterval = make30917(scope);
      const global_globalThis2 = H.globalValue("globalThis");
      global_globalThis2.clearInterval = make30918(scope);
      return void 0;
    }, env);
  }

  // F30917 · setIntervalPolyfill
  function make30917(env) {
    return H.capture(function setIntervalPolyfill(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = H.scope(env);
      r2 = arg1;
      r4[0] = r2;
      r6 = arguments[1];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = 0;
      }
      r3 = env;
      r4[1] = r6;
      r8 = 2;
      r2 = H.rest(arguments, r8);
      r4[2] = r2;
      r0 = 0;
      r4[3] = r0;
      r5 = make36068(r4);
      r4[4] = r5;
      r2 = globalThis;
      r2 = H.globalValue("setTimeout");
      r2 = Reflect.apply(r2, r1, [r5, r6]);
      r4[3] = r2;
      r4 = r3[0];
      r3 = r4.set;
      r3 = Reflect.apply(r3, r4, [r2, r2]);
      return r2;
    }, env);
  }

  // F30918 · clearIntervalPolyfill
  function make30918(env) {
    return H.capture(function clearIntervalPolyfill(arg1) {
      "use strict";
      const value = env[0];
      const get_get = value.get;
      const value2 = Reflect.apply(get_get, value, [arg1]);
      const global_clearTimeout = H.globalValue("clearTimeout");
      global_clearTimeout(value2);
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F36068 · repeatingCallback
  function make36068(env) {
    return H.capture(function repeatingCallback() {
      "use strict";
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[4];
      const value2 = env[1];
      const value3 = global_setTimeout(value, value2);
      const get_p = env.p;
      const value4 = get_p[0];
      const get_set = value4.set;
      const value5 = env[3];
      Reflect.apply(get_set, value4, [value5, value3]);
      const value6 = env[0];
      const value7 = env[2];
      const value8 = [];
      H.append(value8, value7, 0);
      Reflect.apply(value6, void 0, value8);
      return void 0;
    }, env);
  }

  return make724(void 0);
};
