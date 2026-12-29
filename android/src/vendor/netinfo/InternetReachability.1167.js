// Metro 1167 · InternetReachability
module.exports = function(H) {
  // F1168
  function make1168(env) {
    return H.capture(function module1167(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make8901(void 0);
      return void 0;
    }, env);
  }

  // F8901 · InternetReachability
  function make8901(env) {
    return H.capture(function InternetReachability(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const scope = H.scope(env);
      scope[0] = value;
      H.own(value, "_isInternetReachable", void 0);
      H.own(value, "_currentInternetReachabilityCheckHandler", null);
      H.own(value, "_currentTimeoutHandle", null);
      const fn__setIsInternetReachable = make21648(scope);
      H.own(value, "_setIsInternetReachable", fn__setIsInternetReachable);
      const fn__setExpectsConnection = make21649(scope);
      H.own(value, "_setExpectsConnection", fn__setExpectsConnection);
      const fn__checkInternetReachability = make21650(scope);
      H.own(value, "_checkInternetReachability", fn__checkInternetReachability);
      const fn_update = make21651(scope);
      H.own(value, "update", fn_update);
      const fn_currentState = make21652(scope);
      H.own(value, "currentState", fn_currentState);
      const fn_tearDown = make21653(scope);
      H.own(value, "tearDown", fn_tearDown);
      value._configuration = arg1;
      value._listener = arg2;
      return value;
    }, env);
  }

  // F21648 · _setIsInternetReachable
  function make21648(env) {
    return H.capture(function _setIsInternetReachable(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = env;
      r3 = r2[0];
      r2 = r3._isInternetReachable;
      if (!(r2 === r1)) {
        r3._isInternetReachable = r1;
        r2 = r3._listener;
        r1 = r3._isInternetReachable;
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21649 · _setExpectsConnection
  function make21649(env) {
    return H.capture(function _setExpectsConnection(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            r2 = r3._currentInternetReachabilityCheckHandler;
            r1 = null;
            if (r2 === r1) { block = 41; continue; }
            r4 = r3._currentInternetReachabilityCheckHandler;
            r2 = r4.cancel;
            r2 = Reflect.apply(r2, r4, []);
            r3._currentInternetReachabilityCheckHandler = r1;
          case 41:
            r2 = r3._currentTimeoutHandle;
            if (r2 === r1) { block = 78; continue; }
            r2 = globalThis;
            r4 = H.globalValue("clearTimeout");
            r2 = r3._currentTimeoutHandle;
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r3._currentTimeoutHandle = r1;
          case 78:
            r2 = arg1;
            if (!r2) { block = 103; continue; }
            r4 = r3._configuration;
            r2 = r4.reachabilityShouldRun;
            r2 = Reflect.apply(r2, r4, []);
            if (r2) { block = 118; continue; }
          case 103:
            r2 = r3._setIsInternetReachable;
            r0 = false;
            r2 = Reflect.apply(r2, r3, [r0]);
            block = 154; continue;
          case 118:
            r2 = r3._isInternetReachable;
            if (r2) { block = 138; continue; }
            r2 = r3._setIsInternetReachable;
            r2 = Reflect.apply(r2, r3, [r1]);
          case 138:
            r2 = r3._checkInternetReachability;
            r2 = Reflect.apply(r2, r3, []);
            r3._currentInternetReachabilityCheckHandler = r2;
          case 154:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F21650 · _checkInternetReachability
  function make21650(env) {
    return H.capture(function _checkInternetReachability() {
      "use strict";
      const scope = H.scope(env);
      const global_AbortController = H.globalValue("AbortController");
      const value = Reflect.construct(global_AbortController, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const global_fetch = H.globalValue("fetch");
      const value3 = env[0];
      const get__configuration = value3._configuration;
      const get_reachabilityUrl = get__configuration.reachabilityUrl;
      const value4 = {headers: null, method: null, cache: "no-cache", signal: null};
      const get__configuration2 = value3._configuration;
      const get_reachabilityHeaders = get__configuration2.reachabilityHeaders;
      value4.headers = get_reachabilityHeaders;
      const get__configuration3 = value3._configuration;
      const get_reachabilityMethod = get__configuration3.reachabilityMethod;
      value4.method = get_reachabilityMethod;
      const get_signal = value2.signal;
      value4.signal = get_signal;
      const value5 = global_fetch(get_reachabilityUrl, value4);
      const global_Promise = H.globalValue("Promise");
      const value6 = make31228(scope);
      const value7 = Reflect.construct(global_Promise, [value6]);
      scope[2] = make31229(void 0);
      const global_Promise2 = H.globalValue("Promise");
      const value8 = make31230(scope);
      const value9 = Reflect.construct(global_Promise2, [value8]);
      const global_Promise3 = H.globalValue("Promise");
      const get_race = global_Promise3.race;
      const value10 = [];
      value10[0] = value5;
      const value11 = H.isObject(value7) ? value7 : void 0;
      value10[1] = value11;
      const value12 = H.isObject(value9) ? value9 : void 0;
      value10[2] = value12;
      const value13 = Reflect.apply(get_race, global_Promise3, [value10]);
      const get_then = value13.then;
      const value14 = make31231(env);
      const value15 = Reflect.apply(get_then, value13, [value14]);
      const get_then2 = value15.then;
      const value16 = make31232(env);
      const value17 = Reflect.apply(get_then2, value15, [value16]);
      const get_catch = value17.catch;
      const value18 = make31233(scope);
      const value19 = Reflect.apply(get_catch, value17, [value18]);
      const get_then3 = value19.then;
      const value20 = make31235(scope);
      const value21 = make31234(scope);
      const value22 = Reflect.apply(get_then3, value19, [value21, value20]);
      const value23 = {promise: null, cancel: null};
      value23.promise = value22;
      const value24 = scope[2];
      value23.cancel = value24;
      return value23;
    }, env);
  }

  // F21651 · update
  function make21651(env) {
    return H.capture(function update(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            r3 = r1.isInternetReachable;
            if (!(typeof r3 === "boolean")) { block = 39; continue; }
            r3 = r2[0];
            r4 = r3._configuration;
            r4 = r4.useNativeReachability;
            if (r4) { block = 62; continue; }
          case 39:
            r5 = r2[0];
            r4 = r5._setExpectsConnection;
            r2 = r1.isConnected;
            r2 = Reflect.apply(r4, r5, [r2]);
            block = 79; continue;
          case 62:
            r2 = r3._setIsInternetReachable;
            r1 = r1.isInternetReachable;
            r1 = Reflect.apply(r2, r3, [r1]);
          case 79:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F21652 · currentState
  function make21652(env) {
    return H.capture(function currentState() {
      "use strict";
      const value = env[0];
      return value._isInternetReachable;
    }, env);
  }

  // F21653 · tearDown
  function make21653(env) {
    return H.capture(function tearDown() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[0];
      r3 = r2._currentInternetReachabilityCheckHandler;
      r1 = null;
      if (!(r3 === r1)) {
        r4 = r2._currentInternetReachabilityCheckHandler;
        r3 = r4.cancel;
        r3 = Reflect.apply(r3, r4, []);
        r2._currentInternetReachabilityCheckHandler = r1;
      }
      r3 = r2._currentTimeoutHandle;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2._currentTimeoutHandle;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2._currentTimeoutHandle = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31228
  function make31228(env) {
    return H.capture(function fn31228(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg2;
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value = get_p[0];
      const get__configuration = value._configuration;
      const get_reachabilityRequestTimeout = get__configuration.reachabilityRequestTimeout;
      const value2 = make36288(scope);
      const value3 = global_setTimeout(value2, get_reachabilityRequestTimeout);
      env[1] = value3;
      return void 0;
    }, env);
  }

  // F31229 · cancel
  function make31229(env) {
    return H.capture(function cancel() {
      "use strict";
      return void 0;
    }, env);
  }

  // F31230
  function make31230(env) {
    return H.capture(function fn31230(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg2;
      const fn_cancel = make36289(scope);
      env[2] = fn_cancel;
      return void 0;
    }, env);
  }

  // F31231
  function make31231(env) {
    return H.capture(function fn31231(arg1) {
      "use strict";
      const value = env[0];
      const get__configuration = value._configuration;
      const get_reachabilityTest = get__configuration.reachabilityTest;
      return Reflect.apply(get_reachabilityTest, get__configuration, [arg1]);
    }, env);
  }

  // F31232
  function make31232(env) {
    return H.capture(function fn31232(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[0];
      r3 = r2._setIsInternetReachable;
      r1 = arg1;
      r1 = Reflect.apply(r3, r2, [r1]);
      r3 = r2._isInternetReachable;
      r1 = r2._configuration;
      if (!(r3)) {
        r4 = r1.reachabilityShortTimeout;
      } else {
        r4 = r1.reachabilityLongTimeout;
      }
      r1 = globalThis;
      r3 = H.globalValue("setTimeout");
      r1 = r2._checkInternetReachability;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1, r4]);
      r2._currentTimeoutHandle = r1;
      return r0;
    }, env);
  }

  // F31233
  function make31233(env) {
    return H.capture(function fn31233(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = arg1;
      r2 = "canceled";
      if (!(r2 === r3)) {
        r2 = "timedout";
        if (!(!(r2 === r3))) {
          r3 = r1[0];
          r2 = r3.abort;
          r2 = Reflect.apply(r2, r3, []);
        }
        r2 = env.p;
        r3 = r2[0];
        r2 = r3._setIsInternetReachable;
        r0 = false;
        r2 = Reflect.apply(r2, r3, [r0]);
        r2 = globalThis;
        r5 = H.globalValue("setTimeout");
        r4 = r3._checkInternetReachability;
        r2 = r3._configuration;
        r2 = r2.reachabilityShortTimeout;
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r4, r2]);
        r3._currentTimeoutHandle = r2;
      } else {
        r2 = r1[0];
        r1 = r2.abort;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31234
  function make31234(env) {
    return H.capture(function fn31234() {
      "use strict";
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[1];
      global_clearTimeout(value);
      return void 0;
    }, env);
  }

  // F31235
  function make31235(env) {
    return H.capture(function fn31235(arg1) {
      "use strict";
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[1];
      global_clearTimeout(value);
      throw arg1;
    }, env);
  }

  // F36288
  function make36288(env) {
    return H.capture(function fn36288() {
      "use strict";
      const value = env[0];
      return value("timedout");
    }, env);
  }

  // F36289 · cancel
  function make36289(env) {
    return H.capture(function cancel() {
      "use strict";
      const value = env[0];
      return value("canceled");
    }, env);
  }

  return make1168(void 0);
};
