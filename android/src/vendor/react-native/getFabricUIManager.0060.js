// Metro 60 · getFabricUIManager
module.exports = function(H) {
  // F61
  function make61(env) {
    return H.capture(function module60(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = global;
      scope[4] = make3377(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getFabricUIManager = make3376(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[1] = value4;
      const value5 = ["createNode", "cloneNodeWithNewChildren", "cloneNodeWithNewProps", "cloneNodeWithNewChildrenAndProps", "createChildSet", "appendChild", "appendChildToSet", "completeRoot", "registerEventHandler", "getRelativeLayoutMetrics", "measure", "measureInstance", "measureInWindow", "measureLayout", "configureNextLayoutAnimation", "sendAccessibilityEvent", "findShadowNodeByTag_DEPRECATED", "setNativeProps", "dispatchCommand", "findNodeAtPoint", "compareDocumentPosition", "getBoundingClientRect", "setIsJSResponder", "applyViewTransitionName", "createViewTransitionInstance", "cancelViewTransitionName", "restoreViewTransitionName", "suspendOnActiveViewTransition", "startViewTransitionReadyFinished", "startViewTransition", "unstable_DefaultEventPriority", "unstable_DiscreteEventPriority", "unstable_ContinuousEventPriority", "unstable_IdleEventPriority", "unstable_getCurrentEventPriority"];
      scope[3] = value5;
      return void 0;
    }, env);
  }

  // F3376 · getFabricUIManager
  function make3376(env) {
    return H.capture(function getFabricUIManager() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[2];
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = r2[0];
        r4 = r3.nativeFabricUIManager;
        if (!(r4 == r1)) {
          r5 = r2[4];
          r4 = r3.nativeFabricUIManager;
          r3 = r2[3];
          r0 = 0;
          r3 = Reflect.apply(r5, r0, [r4, r3]);
          r2[2] = r3;
        }
      }
      r2 = r2[2];
      return r2;
    }, env);
  }

  // F3377 · createProxyWithCachedProperties
  function make3377(env) {
    return H.capture(function createProxyWithCachedProperties(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r3 = arg1;
              r1[0] = r3;
              r0 = globalThis;
              r2 = H.globalValue("Object");
              r0 = r2.create;
              r0 = Reflect.apply(r0, r2, [r3]);
              r1[1] = r0;
              r5 = make19295(r1);
              r4 = arg2;
              r2 = H.begin(r4);
              r3 = 0;
              r1 = void 0;
            case 47:
              handler = -1;
              r6 = r4;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r1) { block = 75; continue; }
              handler = 68;
              r6 = Reflect.apply(r5, r3, [r6]);
              block = 47; continue;
            case 68:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 75:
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

  // F19295 · _loop
  function make19295(env) {
    return H.capture(function _loop(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[1];
      const get_default = value.default;
      const value2 = env[1];
      const value3 = {get: null};
      value3.get = make30432(scope);
      get_default(value2, arg1, value3);
      return void 0;
    }, env);
  }

  // F30432 · get
  function make30432(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      return value[value2];
    }, env);
  }

  return make61(void 0);
};
