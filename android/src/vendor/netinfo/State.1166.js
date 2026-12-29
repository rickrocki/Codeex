// Metro 1166 · State
module.exports = function(H) {
  // F1167
  function make1167(env) {
    return H.capture(function module1166(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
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
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      const value11 = dependencies[4];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[3] = value13;
      exports.default = make8900(scope);
      return void 0;
    }, env);
  }

  // F8900 · State
  function make8900(env) {
    return H.capture(function State(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const scope = H.scope(env);
      scope[0] = value;
      H.own(value, "_nativeEventSubscription", null);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      H.own(value, "_subscriptions", value3);
      H.own(value, "_latestState", null);
      const fn__handleNativeStateUpdate = make21641(scope);
      H.own(value, "_handleNativeStateUpdate", fn__handleNativeStateUpdate);
      const fn__handleInternetReachabilityUpdate = make21642(scope);
      H.own(value, "_handleInternetReachabilityUpdate", fn__handleInternetReachabilityUpdate);
      const scope2 = H.scope(env);
      scope2[0] = value;
      const scope3 = H.scope(scope2);
      scope3[0] = void 0;
      const value4 = env[0];
      const get_default = value4.default;
      const value5 = make36286(scope3);
      const value6 = get_default(value5);
      scope3[0] = value6;
      const value7 = make36287(scope3);
      H.own(value, "_fetchCurrentState", value7);
      const fn__convertState = make21643(scope);
      H.own(value, "_convertState", fn__convertState);
      const fn_latest = make21644(scope);
      H.own(value, "latest", fn_latest);
      const fn_add = make21645(scope);
      H.own(value, "add", fn_add);
      const fn_remove = make21646(scope);
      H.own(value, "remove", fn_remove);
      const fn_tearDown = make21647(scope);
      H.own(value, "tearDown", fn_tearDown);
      const value8 = env[2];
      const get_default2 = value8.default;
      const get__handleInternetReachabilityUpdate = value._handleInternetReachabilityUpdate;
      const value9 = Reflect.construct(get_default2, [arg1, get__handleInternetReachabilityUpdate]);
      const value10 = H.isObject(value9) ? value9 : void 0;
      value._internetReachability = value10;
      const value11 = env[1];
      const get_default3 = value11.default;
      const get_eventEmitter = get_default3.eventEmitter;
      const get_addListener = get_eventEmitter.addListener;
      const value12 = env[3];
      const get_DEVICE_CONNECTIVITY_EVENT = value12.DEVICE_CONNECTIVITY_EVENT;
      const get__handleNativeStateUpdate = value._handleNativeStateUpdate;
      const value13 = Reflect.apply(get_addListener, get_eventEmitter, [get_DEVICE_CONNECTIVITY_EVENT, get__handleNativeStateUpdate]);
      value._nativeEventSubscription = value13;
      const get__fetchCurrentState = value._fetchCurrentState;
      Reflect.apply(get__fetchCurrentState, value, []);
      return value;
    }, env);
  }

  // F21641 · _handleNativeStateUpdate
  function make21641(env) {
    return H.capture(function _handleNativeStateUpdate(arg1) {
      "use strict";
      const scope = H.scope(null);
      const value = env[0];
      const get__internetReachability = value._internetReachability;
      const get_update = get__internetReachability.update;
      Reflect.apply(get_update, get__internetReachability, [arg1]);
      const get__convertState = value._convertState;
      const value2 = Reflect.apply(get__convertState, value, [arg1]);
      scope[0] = value2;
      value._latestState = value2;
      const get__subscriptions = value._subscriptions;
      const get_forEach = get__subscriptions.forEach;
      const value3 = make31226(scope);
      Reflect.apply(get_forEach, get__subscriptions, [value3]);
      return void 0;
    }, env);
  }

  // F21642 · _handleInternetReachabilityUpdate
  function make21642(env) {
    return H.capture(function _handleInternetReachabilityUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[0];
      r1 = r2._latestState;
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(null);
      r4 = arg1;
      r3 = {};
      r6 = r2._latestState;
      r7 = r3;
      r5 = H.spread(r7, r6);
      H.own(r3, "isInternetReachable", r4);
      r1[0] = r3;
      r2._latestState = r3;
      r3 = r2._subscriptions;
      r2 = r3.forEach;
      r1 = make31227(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21643 · _convertState
  function make21643(env) {
    return H.capture(function _convertState(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = arg1;
      r1 = r0.isInternetReachable;
      if (!(typeof r1 === "boolean")) {
        r2 = env;
        r1 = {};
        r5 = r1;
        r4 = r0;
        r3 = H.spread(r5, r4);
        r2 = r2[0];
        r3 = r2._internetReachability;
        r2 = r3.currentState;
        r2 = Reflect.apply(r2, r3, []);
        H.own(r1, "isInternetReachable", r2);
        return r1;
      }
      return r0;
    }, env);
  }

  // F21644 · latest
  function make21644(env) {
    return H.capture(function latest(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r0 = env;
      r1 = r0[0];
      if (!(r2)) {
        r0 = r1._latestState;
        if (!(r0)) {
          r0 = r1._fetchCurrentState;
          r0 = Reflect.apply(r0, r1, []);
          return r0;
        }
        r0 = globalThis;
        r4 = H.globalValue("Promise");
        r3 = r4.resolve;
        r0 = r1._latestState;
        r0 = Reflect.apply(r3, r4, [r0]);
        return r0;
      }
      r0 = r1._fetchCurrentState;
      r0 = Reflect.apply(r0, r1, [r2]);
      return r0;
    }, env);
  }

  // F21645 · add
  function make21645(env) {
    return H.capture(function add(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = env;
      r1 = r1[0];
      r4 = r1._subscriptions;
      r3 = r4.add;
      r3 = Reflect.apply(r3, r4, [r2]);
      r3 = r1._latestState;
      if (!(r3)) {
        r3 = r1.latest;
        r4 = Reflect.apply(r3, r1, []);
        r3 = r4.then;
        r3 = Reflect.apply(r3, r4, [r2]);
      } else {
        r1 = r1._latestState;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21646 · remove
  function make21646(env) {
    return H.capture(function remove(arg1) {
      "use strict";
      const value = env[0];
      const get__subscriptions = value._subscriptions;
      const get_delete = get__subscriptions.delete;
      Reflect.apply(get_delete, get__subscriptions, [arg1]);
      return void 0;
    }, env);
  }

  // F21647 · tearDown
  function make21647(env) {
    return H.capture(function tearDown() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[0];
      r2 = r1._internetReachability;
      if (r2) {
        r3 = r1._internetReachability;
        r2 = r3.tearDown;
        r2 = Reflect.apply(r2, r3, []);
      }
      r2 = r1._nativeEventSubscription;
      if (r2) {
        r3 = r1._nativeEventSubscription;
        r2 = r3.remove;
        r2 = Reflect.apply(r2, r3, []);
      }
      r2 = r1._subscriptions;
      r1 = r2.clear;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31226
  function make31226(env) {
    return H.capture(function fn31226(arg1) {
      "use strict";
      const value = env[0];
      return arg1(value);
    }, env);
  }

  // F31227
  function make31227(env) {
    return H.capture(function fn31227(arg1) {
      "use strict";
      const value = env[0];
      return arg1(value);
    }, env);
  }

  // F36286
  function make36286(env) {
    return H.capture(function fn36286(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38185(scope));
    }, env);
  }

  // F36287
  function make36287(env) {
    return H.capture(function fn36287(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F38185 · ?anon_0_
  function make38185(env) {
    return H.capture(function fn38185(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 426; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 389; continue; }
              handler = 378;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 253; continue; }
              r5 = 1;
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r5[1] = r0;
              r7 = r7.p;
              r8 = r7[0];
              r10 = r8._internetReachability;
              r9 = r10.update;
              r8 = r5[1];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r7[0];
              r8 = r9._convertState;
              r7 = r5[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r5[2] = r7;
              r5 = r5[0];
              if (r5) { block = 198; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r7 = r7.p;
              r9 = r7[0];
              r8 = r5[2];
              r9._latestState = r8;
              r7 = r7[0];
              r8 = r7._subscriptions;
              r7 = r8.forEach;
              r5 = make38841(r5);
              r5 = Reflect.apply(r7, r8, [r5]);
            case 198:
              handler = 378;
              r5 = r1[1];
              r7 = r5[2];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 225:
              handler = 378;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 244:
              handler = 378;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 253:
              handler = 378;
              r5 = 1;
              if (r3 === r5) { block = 369; continue; }
              if (r3 === r4) { block = 350; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(null);
              r1[1] = r10;
              r9 = r1[0];
              r10[0] = r9;
              r8 = void 0;
              r10[1] = r8;
              r10[2] = r8;
              r7 = r7.p.p;
              r7 = r7[1];
              r8 = r7.default;
              r7 = r8.getCurrentState;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 350:
              handler = 378;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 369:
              handler = 378;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 378:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 389:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 412; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 412:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 424:
              handler = -1;
              throw r0;
            case 426:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38841
  function make38841(env) {
    return H.capture(function fn38841(arg1) {
      "use strict";
      const value = env[2];
      return arg1(value);
    }, env);
  }

  return make1167(void 0);
};
