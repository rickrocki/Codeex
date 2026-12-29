// Metro 18 · MessageQueue
module.exports = function(H) {
  // F19
  function make19(env) {
    return H.capture(function module18(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = H.scope(env);
      r3 = global;
      r5[0] = r3;
      r3 = metroRequire;
      r5[1] = r3;
      r4 = exports;
      r3 = dependencies;
      r5[2] = r3;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r7, r8, [r4, r6, r3]);
      r2 = void 0;
      r4.default = r2;
      r1 = 0;
      r5[3] = r1;
      r0 = 1;
      r5[4] = r0;
      r5[5] = r1;
      r5[6] = r0;
      r0 = 2;
      r5[7] = r0;
      r0 = 5;
      r5[8] = r0;
      r5[9] = r2;
      r3 = make3182(r2); r6 = r3.prototype;
      r8 = r6;
      r7 = "spy";
      r6 = make3183(r5);
      H.own(r3, r7, r6, false);
      r7 = "callFunctionReturnFlushedQueue";
      r6 = make3184(r2);
      H.own(r8, r7, r6, false);
      r7 = "invokeCallbackAndReturnFlushedQueue";
      r6 = make3185(r2);
      H.own(r8, r7, r6, false);
      r7 = "flushedQueue";
      r6 = make3186(r2);
      H.own(r8, r7, r6, false);
      r7 = "getEventLoopRunningTime";
      r6 = make3187(r2);
      H.own(r8, r7, r6, false);
      r7 = "registerCallableModule";
      r6 = make3188(r2);
      H.own(r8, r7, r6, false);
      r7 = "registerLazyCallableModule";
      r6 = make3189(r2);
      H.own(r8, r7, r6, false);
      r7 = "getCallableModule";
      r6 = make3190(r2);
      H.own(r8, r7, r6, false);
      r7 = "callNativeSyncHook";
      r6 = make3191(r5);
      H.own(r8, r7, r6, false);
      r7 = "processCallbacks";
      r6 = make3192(r2);
      H.own(r8, r7, r6, false);
      r7 = "enqueueNativeCall";
      r6 = make3193(r5);
      H.own(r8, r7, r6, false);
      r7 = "createDebugLookup";
      r6 = make3194(r2);
      H.own(r8, r7, r6, false);
      r7 = "setReactNativeMicrotasksCallback";
      r6 = make3195(r2);
      H.own(r8, r7, r6, false);
      r7 = "__guard";
      r6 = make3196(r5);
      H.own(r8, r7, r6, false);
      r7 = "__shouldPauseOnThrow";
      r6 = make3197(r2);
      H.own(r8, r7, r6, false);
      r7 = "__callReactNativeMicrotasks";
      r6 = make3198(r5);
      H.own(r8, r7, r6, false);
      r7 = "__callFunction";
      r6 = make3199(r5);
      H.own(r8, r7, r6, false);
      r7 = "__invokeCallback";
      r6 = make3200(r2);
      H.own(r8, r7, r6, false);
      r5[9] = r3;
      r4.default = r3;
      return r2;
    }, env);
  }

  // F3182 · MessageQueue
  function make3182(env) {
    return H.capture(function MessageQueue() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const value2 = {};
      value._lazyCallableModules = value2;
      const value3 = [];
      const value4 = [];
      value3[0] = value4;
      const value5 = [];
      value3[1] = value5;
      const value6 = [];
      value3[2] = value6;
      value3[3] = 0;
      value._queue = value3;
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      value._successCallbacks = value8;
      const global_Map2 = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map2, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      value._failureCallbacks = value10;
      value._callID = 0;
      value._lastFlush = 0;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value11 = Reflect.apply(get_now, global_Date, []);
      value._eventLoopStartTime = value11;
      value._reactNativeMicrotasksCallback = null;
      const get_callFunctionReturnFlushedQueue = value.callFunctionReturnFlushedQueue;
      const get_bind = get_callFunctionReturnFlushedQueue.bind;
      const value12 = Reflect.apply(get_bind, get_callFunctionReturnFlushedQueue, [value]);
      value.callFunctionReturnFlushedQueue = value12;
      const get_flushedQueue = value.flushedQueue;
      const get_bind2 = get_flushedQueue.bind;
      const value13 = Reflect.apply(get_bind2, get_flushedQueue, [value]);
      value.flushedQueue = value13;
      const get_invokeCallbackAndReturnFlushedQueue = value.invokeCallbackAndReturnFlushedQueue;
      const get_bind3 = get_invokeCallbackAndReturnFlushedQueue.bind;
      const value14 = Reflect.apply(get_bind3, get_invokeCallbackAndReturnFlushedQueue, [value]);
      value.invokeCallbackAndReturnFlushedQueue = value14;
      return value;
    }, env);
  }

  // F3183 · spy
  function make3183(env) {
    return H.capture(function spy(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg1;
            r0 = true;
            if (r3 === r0) { block = 54; continue; }
            r0 = false;
            if (r3 === r0) { block = 35; continue; }
            r2 = r1[9];
            r2 = r2.prototype;
            r2.__spy = r3;
            block = 76; continue;
          case 35:
            r2 = r1[9];
            r2 = r2.prototype;
            r0 = null;
            r2.__spy = r0;
            block = 76; continue;
          case 54:
            r1 = r1[9];
            r2 = r1.prototype;
            r0 = void 0;
            r1 = make19250(r0);
            r2.__spy = r1;
          case 76:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F3184 · callFunctionReturnFlushedQueue
  function make3184(env) {
    return H.capture(function callFunctionReturnFlushedQueue(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(env);
      scope[3] = this;
      scope[1] = arg1;
      scope[2] = arg2;
      scope[0] = arg3;
      const get___guard = this.__guard;
      const value = make19251(scope);
      Reflect.apply(get___guard, this, [value]);
      const get_flushedQueue = this.flushedQueue;
      return Reflect.apply(get_flushedQueue, this, []);
    }, env);
  }

  // F3185 · invokeCallbackAndReturnFlushedQueue
  function make3185(env) {
    return H.capture(function invokeCallbackAndReturnFlushedQueue(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[2] = this;
      scope[1] = arg1;
      scope[0] = arg2;
      const get___guard = this.__guard;
      const value = make19252(scope);
      Reflect.apply(get___guard, this, [value]);
      const get_flushedQueue = this.flushedQueue;
      return Reflect.apply(get_flushedQueue, this, []);
    }, env);
  }

  // F3186 · flushedQueue
  function make3186(env) {
    return H.capture(function flushedQueue() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = this;
      r0 = H.scope(env);
      r0[0] = r2;
      r1 = r2.__guard;
      r0 = make19253(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      r1 = r2._queue;
      r0 = [];
      r3 = [];
      r0[0] = r3;
      r3 = [];
      r0[1] = r3;
      r3 = [];
      r0[2] = r3;
      r3 = r2._callID;
      r0[3] = r3;
      r2._queue = r0;
      r0 = r1[0];
      r2 = r0.length;
      r0 = null;
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F3187 · getEventLoopRunningTime
  function make3187(env) {
    return H.capture(function getEventLoopRunningTime() {
      "use strict";
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const get__eventLoopStartTime = this._eventLoopStartTime;
      return value - get__eventLoopStartTime;
    }, env);
  }

  // F3188 · registerCallableModule
  function make3188(env) {
    return H.capture(function registerCallableModule(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      const get__lazyCallableModules = this._lazyCallableModules;
      const value = make19254(scope);
      get__lazyCallableModules[arg1] = value;
      return void 0;
    }, env);
  }

  // F3189 · registerLazyCallableModule
  function make3189(env) {
    return H.capture(function registerLazyCallableModule(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[1] = arg2;
      const get__lazyCallableModules = this._lazyCallableModules;
      const value = make19255(scope);
      get__lazyCallableModules[arg1] = value;
      return void 0;
    }, env);
  }

  // F3190 · getCallableModule
  function make3190(env) {
    return H.capture(function getCallableModule(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = this;
      r2 = r1._lazyCallableModules;
      r1 = arg1;
      r2 = r2[r1];
      r1 = null;
      if (r2) {
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
      }
      return r1;
    }, env);
  }

  // F3191 · callNativeSyncHook
  function make3191(env) {
    return H.capture(function callNativeSyncHook(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      const get_processCallbacks = this.processCallbacks;
      Reflect.apply(get_processCallbacks, this, [arg1, arg2, arg3, arg4, arg5]);
      const value = env[0];
      const get_nativeCallSyncHook = value.nativeCallSyncHook;
      return Reflect.apply(get_nativeCallSyncHook, value, [arg1, arg2, arg3]);
    }, env);
  }

  // F3192 · processCallbacks
  function make3192(env) {
    return H.capture(function processCallbacks(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r7 = arg4;
            r8 = arg5;
            if (r7) { block = 15; continue; }
            if (!r8) { block = 120; continue; }
          case 15:
            r5 = arg3;
            if (!r7) { block = 44; continue; }
            r3 = r5.push;
            r6 = r4._callID;
            r0 = 1;
            r0 = r6 << r0;
            r3 = Reflect.apply(r3, r5, [r0]);
          case 44:
            if (!r8) { block = 74; continue; }
            r3 = r5.push;
            r6 = r4._callID;
            r1 = 1;
            r0 = r6 << r1;
            r0 = r0 | r1;
            r3 = Reflect.apply(r3, r5, [r0]);
          case 74:
            r6 = r4._successCallbacks;
            r5 = r6.set;
            r3 = r4._callID;
            r3 = Reflect.apply(r5, r6, [r3, r8]);
            r6 = r4._failureCallbacks;
            r5 = r6.set;
            r3 = r4._callID;
            r3 = Reflect.apply(r5, r6, [r3, r7]);
          case 120:
            r3 = r4._callID;
            r3 = H.inc(r3);
            r4._callID = r3;
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F3193 · enqueueNativeCall
  function make3193(env) {
    return H.capture(function enqueueNativeCall(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = this;
      r8 = env;
      r7 = arg1;
      r6 = arg2;
      r5 = arg3;
      r9 = r4.processCallbacks;
      r12 = arg5;
      r13 = arg4;
      r17 = r4;
      r16 = r7;
      r15 = r6;
      r14 = r5;
      r2 = Reflect.apply(r9, r17, [r16, r15, r14, r13, r12]);
      r2 = r4._queue;
      r0 = r8[5];
      r3 = r2[r0];
      r2 = r3.push;
      r2 = Reflect.apply(r2, r3, [r7]);
      r2 = r4._queue;
      r0 = r8[6];
      r3 = r2[r0];
      r2 = r3.push;
      r2 = Reflect.apply(r2, r3, [r6]);
      r2 = r4._queue;
      r0 = r8[7];
      r3 = r2[r0];
      r2 = r3.push;
      r2 = Reflect.apply(r2, r3, [r5]);
      r2 = globalThis;
      r3 = H.globalValue("Date");
      r2 = r3.now;
      r2 = Reflect.apply(r2, r3, []);
      r9 = r8[0];
      r3 = r9.nativeFlushQueueImmediate;
      if (r3) {
        r3 = r4._lastFlush;
        r3 = r2 - r3;
        r0 = r8[8];
        if (!(!(r3 >= r0))) {
          r3 = r4._queue;
          r10 = [];
          r11 = [];
          r10[0] = r11;
          r11 = [];
          r10[1] = r11;
          r11 = [];
          r10[2] = r11;
          r11 = r4._callID;
          r10[3] = r11;
          r4._queue = r10;
          r4._lastFlush = r2;
          r2 = r9.nativeFlushQueueImmediate;
          r2 = Reflect.apply(r2, r9, [r3]);
        }
      }
      r3 = r8[1];
      r2 = r8[2];
      r2 = r2[0];
      r0 = void 0;
      r10 = Reflect.apply(r3, r0, [r2]);
      r9 = r10.counterEvent;
      r2 = r4._queue;
      r2 = r2[0];
      r3 = r2.length;
      r2 = "pending_js_to_native_queue";
      r2 = Reflect.apply(r9, r10, [r2, r3]);
      r2 = r4.__spy;
      if (r2) {
        r3 = r4.__spy;
        r2 = {type: null, module: null, method: null, args: null};
        r1 = r8[4];
        r2.type = r1;
        r7 = r7 + "";
        r2.module = r7;
        r2.method = r6;
        r2.args = r5;
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F3194 · createDebugLookup
  function make3194(env) {
    return H.capture(function createDebugLookup(arg1, arg2, arg3) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3195 · setReactNativeMicrotasksCallback
  function make3195(env) {
    return H.capture(function setReactNativeMicrotasksCallback(arg1) {
      "use strict";
      this._reactNativeMicrotasksCallback = arg1;
      return void 0;
    }, env);
  }

  // F3196 · __guard
  function make3196(env) {
    return H.capture(function __guard(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r1 = arg1;
              r0 = r2.__shouldPauseOnThrow;
              r0 = Reflect.apply(r0, r2, []);
              if (r0) { block = 69; continue; }
              handler = 27;
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, []);
              block = 75; continue;
            case 27:
              handler = -1;
              r3 = caught;
              r0 = env;
              r4 = r0[1];
              r0 = r0[2];
              r2 = r0[1];
              r0 = void 0;
              r0 = Reflect.apply(r4, r0, [r2]);
              r2 = r0.default;
              r0 = r2.reportFatalError;
              r0 = Reflect.apply(r0, r2, [r3]);
              block = 75; continue;
            case 69:
              handler = -1;
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, []);
            case 75:
              handler = -1;
              r0 = void 0;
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

  // F3197 · __shouldPauseOnThrow
  function make3197(env) {
    return H.capture(function __shouldPauseOnThrow() {
      "use strict";
      var r0, r1, r2, r3;
      r2 = globalThis;
      r3 = r2.DebuggerInternal;
      r0 = !(typeof r3 === "undefined");
      if (!(typeof r3 === "undefined")) {
        r2 = H.globalValue("DebuggerInternal");
        r2 = r2.shouldPauseOnThrow;
        r1 = true;
        r0 = r2 === r1;
      }
      return r0;
    }, env);
  }

  // F3198 · __callReactNativeMicrotasks
  function make3198(env) {
    return H.capture(function __callReactNativeMicrotasks() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = this;
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_trace = value4.trace;
      const value5 = make19256(scope);
      Reflect.apply(get_trace, value4, ["JSTimers.callReactNativeMicrotasks()", value5]);
      return void 0;
    }, env);
  }

  // F3199 · __callFunction
  function make3199(env) {
    return H.capture(function __callFunction(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r2 = this;
      r3 = env;
      r1 = H.scope(env);
      r1[3] = r2;
      r12 = arg1;
      r1[1] = r12;
      r11 = arg2;
      r1[2] = r11;
      r8 = arg3;
      r1[0] = r8;
      r5 = globalThis;
      r6 = H.globalValue("Date");
      r4 = r6.now;
      r4 = Reflect.apply(r4, r6, []);
      r2._lastFlush = r4;
      r4 = r2._lastFlush;
      r2._eventLoopStartTime = r4;
      r7 = r3[1];
      r6 = r3[2];
      r3 = r6[0];
      r0 = void 0;
      r4 = Reflect.apply(r7, r0, [r3]);
      r3 = r4.trace;
      r2 = r2.__spy;
      if (!(r2)) {
        r2 = H.globalValue("HermesInternal");
        r13 = r2.concat;
        r16 = "(...)";
        r18 = ".";
        r20 = "";
        r19 = r12;
        r17 = r11;
        r2 = Reflect.apply(r13, r20, [r19, r18, r17, r16]);
      } else {
        r6 = r6[2];
        r7 = Reflect.apply(r7, r0, [r6]);
        r6 = r7.default;
        r15 = Reflect.apply(r6, r7, [r8]);
        r5 = H.globalValue("HermesInternal");
        r9 = r5.concat;
        r14 = ")";
        r16 = "(";
        r18 = ".";
        r20 = "";
        r19 = r12;
        r17 = r11;
        r2 = Reflect.apply(r9, r20, [r19, r18, r17, r16, r15, r14]);
      }
      r1 = make19257(r1);
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      return r0;
    }, env);
  }

  // F3200 · __invokeCallback
  function make3200(env) {
    return H.capture(function __invokeCallback(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = this;
      r4 = arg1;
      r5 = globalThis;
      r6 = H.globalValue("Date");
      r5 = r6.now;
      r5 = Reflect.apply(r5, r6, []);
      r3._lastFlush = r5;
      r5 = r3._lastFlush;
      r3._eventLoopStartTime = r5;
      r1 = 1;
      r0 = r4 >>> r1;
      r1 = r4 & r1;
      if (!(r1)) {
        r5 = r3._failureCallbacks;
        r4 = r5.get;
        r4 = Reflect.apply(r4, r5, [r0]);
      } else {
        r6 = r3._successCallbacks;
        r5 = r6.get;
        r4 = Reflect.apply(r5, r6, [r0]);
      }
      if (!(r4)) {
        r2 = void 0;
        return r2;
      }
      r9 = arg2;
      r7 = r3._successCallbacks;
      r6 = r7.delete;
      r6 = Reflect.apply(r6, r7, [r0]);
      r6 = r3._failureCallbacks;
      r3 = r6.delete;
      r3 = Reflect.apply(r3, r6, [r0]);
      r3 = [];
      r8 = 0;
      r10 = r3;
      r0 = H.append(r10, r9, r8);
      r2 = void 0;
      r10 = r4;
      r9 = r3;
      r8 = void 0;
      r3 = Reflect.apply(r10, r8, r9);
      return r2;
    }, env);
  }

  // F19250
  function make19250(env) {
    return H.capture(function fn19250(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F19251
  function make19251(env) {
    return H.capture(function fn19251() {
      "use strict";
      const value = env[3];
      const get___callFunction = value.__callFunction;
      const value2 = env[1];
      const value3 = env[2];
      const value4 = env[0];
      Reflect.apply(get___callFunction, value, [value2, value3, value4]);
      return void 0;
    }, env);
  }

  // F19252
  function make19252(env) {
    return H.capture(function fn19252() {
      "use strict";
      const value = env[2];
      const get___invokeCallback = value.__invokeCallback;
      const value2 = env[1];
      const value3 = env[0];
      Reflect.apply(get___invokeCallback, value, [value2, value3]);
      return void 0;
    }, env);
  }

  // F19253
  function make19253(env) {
    return H.capture(function fn19253() {
      "use strict";
      const value = env[0];
      const get___callReactNativeMicrotasks = value.__callReactNativeMicrotasks;
      Reflect.apply(get___callReactNativeMicrotasks, value, []);
      return void 0;
    }, env);
  }

  // F19254
  function make19254(env) {
    return H.capture(function fn19254() {
      "use strict";
      return env[0];
    }, env);
  }

  // F19255
  function make19255(env) {
    return H.capture(function fn19255() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[1];
      if (r2) {
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        r1[0] = r2;
        r0 = null;
        r1[1] = r0;
      }
      r1 = r1[0];
      return r1;
    }, env);
  }

  // F19256
  function make19256(env) {
    return H.capture(function fn19256() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r1 = r2._reactNativeMicrotasksCallback;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = r2._reactNativeMicrotasksCallback;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19257
  function make19257(env) {
    return H.capture(function fn19257() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r2 = env;
      r4 = r2[3];
      r3 = r4.__spy;
      if (r3) {
        r5 = r4.__spy;
        r3 = {type: null, module: null, method: null, args: null};
        r6 = env.p;
        r0 = r6[3];
        r3.type = r0;
        r6 = r2[1];
        r3.module = r6;
        r6 = r2[2];
        r3.method = r6;
        r6 = r2[0];
        r3.args = r6;
        r3 = Reflect.apply(r5, r4, [r3]);
      }
      r3 = r4.getCallableModule;
      r10 = r2[1];
      r5 = Reflect.apply(r3, r4, [r10]);
      if (!(r5)) {
        r3 = globalThis;
        r7 = H.globalValue("Object");
        r6 = r7.keys;
        r4 = r4._lazyCallableModules;
        r7 = Reflect.apply(r6, r7, [r4]);
        r16 = r7.length;
        r6 = r7.join;
        r4 = ", ";
        r15 = Reflect.apply(r6, r7, [r4]);
        r4 = env.p;
        r6 = r4[0];
        r6 = r6.RN$Bridgeless;
        r14 = "false";
        r0 = true;
        if (!(!(r6 === r0))) {
          r14 = "true";
        }
        r6 = r4[1];
        r4 = r4[2];
        r4 = r4[3];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r24 = r2[2];
        r3 = H.globalValue("HermesInternal");
        r12 = r3.concat;
        r17 = ".\n          A frequent cause of the error is that the application entry file path is incorrect. This can also happen when the JS bundle is corrupt or there is an early initialization error when loading React Native.";
        r19 = "): ";
        r21 = ". Registered callable JavaScript modules (n = ";
        r23 = "(). Module has not been registered as callable. Bridgeless Mode: ";
        r25 = ".";
        r27 = "Failed to call into JavaScript module method ";
        r26 = r10;
        r22 = r14;
        r20 = r16;
        r18 = r15;
        r3 = Reflect.apply(r12, r27, [r26, r25, r24, r23, r22, r21, r20, r19, r18, r17]);
        r0 = false;
        r3 = Reflect.apply(r4, r1, [r0, r3]);
      }
      r3 = r2[2];
      r4 = r5[r3];
      if (!(r4)) {
        r4 = env.p;
        r6 = r4[1];
        r4 = r4[2];
        r4 = r4[3];
        r1 = void 0;
        r6 = Reflect.apply(r6, r1, [r4]);
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r9 = r4.concat;
        r23 = "(). Module exists, but the method is undefined.";
        r25 = ".";
        r27 = "Failed to call into JavaScript module method ";
        r26 = r10;
        r24 = r3;
        r4 = Reflect.apply(r9, r27, [r26, r25, r24, r23]);
        r0 = false;
        r4 = Reflect.apply(r6, r1, [r0, r4]);
      }
      r4 = r5[r3];
      r3 = r4.apply;
      r2 = r2[0];
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      r0 = void 0;
      return r0;
    }, env);
  }

  return make19(void 0);
};
