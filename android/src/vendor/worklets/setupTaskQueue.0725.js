// Metro 725 · setupTaskQueue
module.exports = function(H) {
  // F726
  function make726(env) {
    return H.capture(function module725(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.pushTask = r1;
      r4.setupTaskQueue = r1;
      r6 = [];
      r3 = {code: "(function setupTaskQueue_Pnpm_taskQueueTs1(){const queue={timeoutCallbacks:new Map()};globalThis._taskQueue=queue;globalThis.__runTimeoutCallback=function(handlerId){const task=queue.timeoutCallbacks.get(handlerId);queue.timeoutCallbacks.delete(handlerId);task===null||task===void 0||task();};})"};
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
      r3 = make20581(r1);
      r0 = 9674208445492.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.setupTaskQueue = r3;
      r6 = [];
      r3 = {code: "(function pushTask_Pnpm_taskQueueTs2(callback,handlerId,delay){const queue=globalThis._taskQueue;queue.timeoutCallbacks.set(handlerId,callback);globalThis._scheduleTimeoutCallback(delay,handlerId);})"};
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
      r3 = make20582(r1);
      r0 = 2906871399844.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.pushTask = r3;
      return r1;
    }, env);
  }

  // F20581 · setupTaskQueue
  function make20581(env) {
    return H.capture(function setupTaskQueue() {
      "use strict";
      const scope = H.scope(env);
      const value = {timeoutCallbacks: null};
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.timeoutCallbacks = value3;
      scope[0] = value;
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis._taskQueue = value;
      const global_globalThis2 = H.globalValue("globalThis");
      global_globalThis2.__runTimeoutCallback = make30919(scope);
      return void 0;
    }, env);
  }

  // F20582 · pushTask
  function make20582(env) {
    return H.capture(function pushTask(arg1, arg2, arg3) {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get__taskQueue = global_globalThis._taskQueue;
      const get_timeoutCallbacks = get__taskQueue.timeoutCallbacks;
      const get_set = get_timeoutCallbacks.set;
      Reflect.apply(get_set, get_timeoutCallbacks, [arg2, arg1]);
      const global_globalThis2 = H.globalValue("globalThis");
      const get__scheduleTimeoutCallback = global_globalThis2._scheduleTimeoutCallback;
      Reflect.apply(get__scheduleTimeoutCallback, global_globalThis2, [arg3, arg2]);
      return void 0;
    }, env);
  }

  // F30919
  function make30919(env) {
    return H.capture(function fn30919(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env;
      r2 = r1[0];
      r3 = r2.timeoutCallbacks;
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      r3 = r2.timeoutCallbacks;
      r2 = r3.delete;
      r2 = Reflect.apply(r2, r3, [r4]);
      r0 = null;
      if (!(r1 == r0)) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make726(void 0);
};
