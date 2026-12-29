// Metro 797 · getShadowNodeWrapperFromRef
module.exports = function(H) {
  // F798
  function make798(env) {
    return H.capture(function module797(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make7014(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getShadowNodeWrapperFromRef = make7016(scope);
      const fn_resolveGetNodeFromPublicInstance = make7015(scope);
      const value2 = Reflect.apply(fn_resolveGetNodeFromPublicInstance, 0, []);
      scope[3] = value2;
      return void 0;
    }, env);
  }

  // F7014 · getNodeFromPublicInstanceFallback
  function make7014(env) {
    return H.capture(function getNodeFromPublicInstanceFallback(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r0 = null;
      r2 = r4 == r0;
      r3 = void 0;
      if (!(r2)) {
        r4 = r4.__internalInstanceHandle;
        r2 = r4 == r0;
        r3 = void 0;
        if (!(r2)) {
          r4 = r4.stateNode;
          r0 = r4 == r0;
          r3 = void 0;
          if (!(r0)) {
            r3 = r4.node;
          }
        }
      }
      return r3;
    }, env);
  }

  // F7015 · resolveGetNodeFromPublicInstance
  function make7015(env) {
    return H.capture(function resolveGetNodeFromPublicInstance() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = void 0;
              r3 = void 0;
              handler = 93;
              r2 = r0[0];
              r1 = r0[1];
              r1 = r1[0];
              r4 = Reflect.apply(r2, r6, [r1]);
              r3 = r4;
              r2 = null;
              r5 = r4 == r2;
              r1 = void 0;
              if (r5) { block = 44; continue; }
              r1 = r4.getNodeFromPublicInstance;
            case 44:
              handler = 93;
              if (!(r1 == r2)) { block = 83; continue; }
              r4 = r3;
              r5 = r4 == r2;
              r3 = void 0;
              if (r5) { block = 80; continue; }
              r4 = r4.default;
              r5 = r4 == r2;
              r3 = void 0;
              if (r5) { block = 80; continue; }
              r3 = r4.getNodeFromPublicInstance;
            case 80:
              handler = 93;
              r1 = r3;
            case 83:
              handler = 93;
              if (!(r1 == r2)) { block = 91; continue; }
              r1 = r0[2];
            case 91:
              handler = -1;
              return r1;
            case 93:
              handler = -1;
              r1 = caught;
              r0 = r0[2];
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

  // F7016 · getShadowNodeWrapperFromRef
  function make7016(env) {
    return H.capture(function getShadowNodeWrapperFromRef(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg2;
      r1 = null;
      r2 = r4 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r4.__internalInstanceHandle;
      }
      r3 = env;
      if (!(r5)) {
        r6 = arg1;
        r2 = r6 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r6.__internalInstanceHandle;
        }
        r4 = r6;
        if (!(r5)) {
          r7 = r6.getNativeScrollRef;
          r1 = r7 == r1;
          r5 = void 0;
          if (!(r1)) {
            r5 = Reflect.apply(r7, r6, []);
          }
          r4 = r5;
          if (!(r4)) {
            r5 = r6._reactInternals;
            if (!(r5)) {
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r9 = "[Reanimated] Failed to find host instance for a ref.";
              r10 = r7;
              r5 = Reflect.construct(r8, [r9]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            }
            r7 = r3[0];
            r5 = r3[1];
            r5 = r5[1];
            r5 = Reflect.apply(r7, r0, [r5]);
            r5 = r5.findHostInstance;
            r4 = Reflect.apply(r5, r0, [r6]);
          }
        }
      }
      r3 = r3[3];
      r3 = Reflect.apply(r3, r0, [r4]);
      if (!(r3)) {
        r4 = globalThis;
        r6 = H.globalValue("Error");
        r5 = void 0;
        r9 = "[Reanimated] Failed to find shadow node for a ref.";
        r10 = r5;
        r4 = Reflect.construct(r6, [r9]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      return r3;
    }, env);
  }

  return make798(void 0);
};
