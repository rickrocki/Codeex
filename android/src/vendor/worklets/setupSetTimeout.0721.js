// Metro 721 · setupSetTimeout
module.exports = function(H) {
  // F722
  function make722(env) {
    return H.capture(function module721(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.setupSetTimeout = r1;
      r6 = [];
      r3 = {code: "(function setupSetTimeout_Pnpm_setTimeoutPolyfillTs1(){const timeoutHandleToRafHandle=new Map();const setTimeoutPolyfill=function(callback,delay=0,...args){const start=globalThis._getTimerTimestamp();let timeoutHandle=0;const rafCallback=function(){const now=globalThis._getTimerTimestamp();if(now-start>=delay){timeoutHandleToRafHandle.delete(timeoutHandle);callback(...args);}else{const rafHandle=requestAnimationFrame(rafCallback);timeoutHandleToRafHandle.set(timeoutHandle,rafHandle);}};timeoutHandle=requestAnimationFrame(rafCallback);timeoutHandleToRafHandle.set(timeoutHandle,timeoutHandle);return timeoutHandle;};const clearTimeoutPolyfill=function(timeoutHandle){const rafHandle=timeoutHandleToRafHandle.get(timeoutHandle);timeoutHandleToRafHandle.delete(timeoutHandle);cancelAnimationFrame(rafHandle);};globalThis.setTimeout=setTimeoutPolyfill;globalThis.clearTimeout=clearTimeoutPolyfill;})"};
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
      r3 = make20577(r1);
      r0 = 12391722609133.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.setupSetTimeout = r3;
      return r1;
    }, env);
  }

  // F20577 · setupSetTimeout
  function make20577(env) {
    return H.capture(function setupSetTimeout() {
      "use strict";
      const scope = H.scope(env);
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.setTimeout = make30913(scope);
      const global_globalThis2 = H.globalValue("globalThis");
      global_globalThis2.clearTimeout = make30914(scope);
      return void 0;
    }, env);
  }

  // F30913 · setTimeoutPolyfill
  function make30913(env) {
    return H.capture(function setTimeoutPolyfill(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = H.scope(env);
      r2 = arg1;
      r4[0] = r2;
      r2 = arguments[1];
      r1 = void 0;
      if (!(!(r2 === r1))) {
        r2 = 0;
      }
      r3 = env;
      r4[1] = r2;
      r8 = 2;
      r2 = H.rest(arguments, r8);
      r4[2] = r2;
      r4[3] = r1;
      r4[4] = r1;
      r4[5] = r1;
      r2 = globalThis;
      r6 = H.globalValue("globalThis");
      r5 = r6._getTimerTimestamp;
      r5 = Reflect.apply(r5, r6, []);
      r4[3] = r5;
      r0 = 0;
      r4[4] = r0;
      r5 = make36067(r4);
      r4[5] = r5;
      r2 = H.globalValue("requestAnimationFrame");
      r2 = Reflect.apply(r2, r1, [r5]);
      r4[4] = r2;
      r4 = r3[0];
      r3 = r4.set;
      r3 = Reflect.apply(r3, r4, [r2, r2]);
      return r2;
    }, env);
  }

  // F30914 · clearTimeoutPolyfill
  function make30914(env) {
    return H.capture(function clearTimeoutPolyfill(arg1) {
      "use strict";
      const value = env[0];
      const get_get = value.get;
      const value2 = Reflect.apply(get_get, value, [arg1]);
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      const global_cancelAnimationFrame = H.globalValue("cancelAnimationFrame");
      global_cancelAnimationFrame(value2);
      return void 0;
    }, env);
  }

  // F36067 · rafCallback
  function make36067(env) {
    return H.capture(function rafCallback() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = globalThis;
      r5 = H.globalValue("globalThis");
      r4 = r5._getTimerTimestamp;
      r5 = Reflect.apply(r4, r5, []);
      r4 = r2[3];
      r5 = r5 - r4;
      r4 = r2[1];
      if (!(r5 >= r4)) {
        r4 = H.globalValue("requestAnimationFrame");
        r3 = r2[5];
        r1 = void 0;
        r6 = Reflect.apply(r4, r1, [r3]);
        r3 = env.p;
        r5 = r3[0];
        r4 = r5.set;
        r3 = r2[4];
        r3 = Reflect.apply(r4, r5, [r3, r6]);
      } else {
        r3 = env.p;
        r5 = r3[0];
        r4 = r5.delete;
        r3 = r2[4];
        r3 = Reflect.apply(r4, r5, [r3]);
        r3 = r2[0];
        r8 = r2[2];
        r2 = [];
        r7 = 0;
        r9 = r2;
        r0 = H.append(r9, r8, r7);
        r7 = void 0;
        r9 = r3;
        r8 = r2;
        r2 = Reflect.apply(r9, r7, r8);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make722(void 0);
};
