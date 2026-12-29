// Metro 726 · setupSetTimeout
module.exports = function(H) {
  // F727
  function make727(env) {
    return H.capture(function module726(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.setupSetTimeout = r2;
      r6 = [];
      r4 = {code: "(function setupSetTimeout_Pnpm_setTimeoutTs1(){let[pushTask]=this.__closure;const pendingHandlers=new Set();let ID=0;const setTimeoutPolyfill=function(callback,delay=0,...args){const handlerId=ID++;const timeoutCallback=function(){if(!pendingHandlers.has(handlerId)){return;}pendingHandlers.delete(handlerId);callback(...args);};pendingHandlers.add(handlerId);pushTask(timeoutCallback,handlerId,delay);return handlerId;};const clearTimeoutPolyfill=function(timeoutHandle){pendingHandlers.delete(timeoutHandle);};globalThis.setTimeout=setTimeoutPolyfill;globalThis.clearTimeout=clearTimeoutPolyfill;})"};
      r6[0] = r4;
      r4 = dependencies;
      r7 = r4[0];
      r4 = metroRequire;
      r4 = Reflect.apply(r4, r2, [r7]);
      r4 = r4.pushTask;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20583(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 6886529426572.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.setupSetTimeout = r4;
      return r2;
    }, env);
  }

  // F20583 · setupSetTimeout
  function make20583(env) {
    return H.capture(function setupSetTimeout() {
      "use strict";
      const scope = H.scope(env);
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      scope[1] = 0;
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.setTimeout = make30920(scope);
      const global_globalThis2 = H.globalValue("globalThis");
      global_globalThis2.clearTimeout = make30921(scope);
      return void 0;
    }, env);
  }

  // F30920 · setTimeoutPolyfill
  function make30920(env) {
    return H.capture(function setTimeoutPolyfill(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = 0;
      }
      r4 = env;
      r9 = 2;
      r2 = H.rest(arguments, r9);
      r3[1] = r2;
      r3[2] = r1;
      r2 = r4[1];
      r2 = H.numeric(r2);
      r6 = H.inc(r2);
      r4[1] = r6;
      r3[2] = r2;
      r6 = r4[0];
      r4 = r6.add;
      r4 = Reflect.apply(r4, r6, [r2]);
      r4 = env.p;
      r4 = r4[0];
      r3 = make36069(r3);
      r3 = Reflect.apply(r4, r1, [r3, r2, r5]);
      return r2;
    }, env);
  }

  // F30921 · clearTimeoutPolyfill
  function make30921(env) {
    return H.capture(function clearTimeoutPolyfill(arg1) {
      "use strict";
      const value = env[0];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F36069 · timeoutCallback
  function make36069(env) {
    return H.capture(function timeoutCallback() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = env.p;
      r5 = r3[0];
      r3 = r5.has;
      r4 = r2[2];
      r3 = Reflect.apply(r3, r5, [r4]);
      if (!(r3)) {
        r1 = void 0;
        return r1;
      }
      r3 = r5.delete;
      r3 = Reflect.apply(r3, r5, [r4]);
      r3 = r2[0];
      r7 = r2[1];
      r2 = [];
      r6 = 0;
      r8 = r2;
      r0 = H.append(r8, r7, r6);
      r1 = void 0;
      r8 = r3;
      r7 = r2;
      r6 = void 0;
      r2 = Reflect.apply(r8, r6, r7);
      return r1;
    }, env);
  }

  return make727(void 0);
};
