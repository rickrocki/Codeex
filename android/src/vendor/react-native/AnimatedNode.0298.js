// Metro 298 · AnimatedNode
module.exports = function(H) {
  // F299
  function make299(env) {
    return H.capture(function module298(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r7 = metroRequire;
      r3 = exports;
      r2 = dependencies;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r9, [r3, r6, r5]);
      r1 = void 0;
      r3.default = r1;
      r5 = r2[0];
      r8 = Reflect.apply(r7, r1, [r5]);
      r6 = r8.default;
      r5 = r2[1];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r4[0] = r5;
      r5 = r2[2];
      r8 = Reflect.apply(r7, r1, [r5]);
      r6 = r8.default;
      r5 = r2[3];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r4[1] = r5;
      r5 = r2[0];
      r6 = Reflect.apply(r7, r1, [r5]);
      r5 = r6.default;
      r2 = r2[4];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r5, r6, [r2]);
      r4[2] = r2;
      r0 = 1;
      r4[3] = r0;
      r2 = make4844(r4);
      r4[4] = r2;
      r2 = make4845(r1); r5 = r2.prototype;
      r6 = r5;
      r7 = "__attach";
      r5 = make4846(r1);
      H.own(r6, r7, r5, false);
      r7 = "__detach";
      r5 = make4847(r4);
      H.own(r6, r7, r5, false);
      r7 = "__getValue";
      r5 = make4848(r1);
      H.own(r6, r7, r5, false);
      r7 = "__getAnimatedValue";
      r5 = make4849(r1);
      H.own(r6, r7, r5, false);
      r7 = "__addChild";
      r5 = make4850(r1);
      H.own(r6, r7, r5, false);
      r7 = "__removeChild";
      r5 = make4851(r1);
      H.own(r6, r7, r5, false);
      r7 = "__getChildren";
      r5 = make4852(r1);
      H.own(r6, r7, r5, false);
      r7 = "__makeNative";
      r5 = make4853(r4);
      H.own(r6, r7, r5, false);
      r7 = "addListener";
      r5 = make4854(r4);
      H.own(r6, r7, r5, false);
      r7 = "removeListener";
      r5 = make4855(r1);
      H.own(r6, r7, r5, false);
      r7 = "removeAllListeners";
      r5 = make4856(r1);
      H.own(r6, r7, r5, false);
      r7 = "hasListeners";
      r5 = make4857(r1);
      H.own(r6, r7, r5, false);
      r7 = "__ensureUpdateSubscriptionExists";
      r5 = make4858(r4);
      H.own(r6, r7, r5, false);
      r7 = "__onAnimatedValueUpdateReceived";
      r5 = make4859(r1);
      H.own(r6, r7, r5, false);
      r7 = "__callListeners";
      r5 = make4860(r1);
      H.own(r6, r7, r5, false);
      r5 = "__getNativeTag";
      r4 = make4861(r4);
      H.own(r6, r5, r4, false);
      r5 = "__getNativeConfig";
      r4 = make4862(r1);
      H.own(r6, r5, r4, false);
      r5 = "__getPlatformConfig";
      r4 = make4863(r1);
      H.own(r6, r5, r4, false);
      r5 = "__setPlatformConfig";
      r4 = make4864(r1);
      H.own(r6, r5, r4, false);
      r5 = "toJSON";
      r4 = make4865(r1);
      H.own(r6, r5, r4, false);
      r5 = "__getDebugID";
      r4 = make4866(r1);
      H.own(r6, r5, r4, false);
      r3.default = r2;
      return r1;
    }, env);
  }

  // F4844 · _assertNativeAnimatedModule
  function make4844(env) {
    return H.capture(function _assertNativeAnimatedModule() {
      const value = env[0];
      const get_default = value.default;
      const get_assertNativeAnimatedModule = get_default.assertNativeAnimatedModule;
      Reflect.apply(get_assertNativeAnimatedModule, get_default, []);
      env[4] = null;
      return void 0;
    }, env);
  }

  // F4845 · AnimatedNode
  function make4845(env) {
    return H.capture(function AnimatedNode(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = Object.setPrototypeOf({_platformConfig: void 0, __isNative: false, __nativeTag: void 0, __disableBatchingForNativeCreate: void 0, __isNativeValueNode: false, __updateSubscription: null, __debugID: void 0}, r1);
      r3 = arg1;
      r2 = globalThis;
      r2 = H.globalValue("Map");
      r4 = void 0;
      r5 = r4;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r4;
      r1._listeners = r2;
      r0 = null;
      r0 = r3 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r3.unstable_disableBatchingForNativeCreate;
      }
      r1.__disableBatchingForNativeCreate = r2;
      return r1;
    }, env);
  }

  // F4846 · __attach
  function make4846(env) {
    return H.capture(function __attach() {
      "use strict";
      return void 0;
    }, env);
  }

  // F4847 · __detach
  function make4847(env) {
    return H.capture(function __detach() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = this;
      r2 = env;
      r4 = r2[1];
      r3 = r4.animatedKeepListenersOnDetach;
      r3 = Reflect.apply(r3, r4, []);
      if (!(r3)) {
        r3 = r1.removeAllListeners;
        r3 = Reflect.apply(r3, r1, []);
      }
      r3 = r1.__isNative;
      if (r3) {
        r3 = r1.__nativeTag;
        r0 = null;
        if (!(r3 == r0)) {
          r4 = r1.__nativeTag;
          r5 = r1.__updateSubscription;
          if (!(r5 == r0)) {
            r3 = r5.remove;
            r3 = Reflect.apply(r3, r5, []);
          }
          r2 = r2[0];
          r2 = r2.default;
          r3 = r2.API;
          r2 = r3.dropAnimatedNode;
          r2 = Reflect.apply(r2, r3, [r4]);
          r0 = void 0;
          r1.__nativeTag = r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4848 · __getValue
  function make4848(env) {
    return H.capture(function __getValue() {
      "use strict";
      return void 0;
    }, env);
  }

  // F4849 · __getAnimatedValue
  function make4849(env) {
    return H.capture(function __getAnimatedValue() {
      "use strict";
      const get___getValue = this.__getValue;
      return Reflect.apply(get___getValue, this, []);
    }, env);
  }

  // F4850 · __addChild
  function make4850(env) {
    return H.capture(function __addChild(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F4851 · __removeChild
  function make4851(env) {
    return H.capture(function __removeChild(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F4852 · __getChildren
  function make4852(env) {
    return H.capture(function __getChildren() {
      "use strict";
      return [];
    }, env);
  }

  // F4853 · __makeNative
  function make4853(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r2 = env;
      r2 = r2[2];
      r5 = r2.default;
      r4 = r3.__isNative;
      r2 = "This node cannot be made a \"native\" animated node";
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r4, r2]);
      r2 = arg1;
      r3._platformConfig = r2;
      r2 = r3._listeners;
      r2 = r2.size;
      r0 = 0;
      if (!(!(r2 > r0))) {
        r2 = r3.__ensureUpdateSubscriptionExists;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F4854 · addListener
  function make4854(env) {
    return H.capture(function addListener(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r5 = env;
      r1 = globalThis;
      r2 = H.globalValue("String");
      r1 = r5[3];
      r1 = H.numeric(r1);
      r4 = H.inc(r1);
      r5[3] = r4;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r5 = r3._listeners;
      r4 = r5.set;
      r2 = arg1;
      r2 = Reflect.apply(r4, r5, [r1, r2]);
      r2 = r3.__isNative;
      if (r2) {
        r2 = r3.__ensureUpdateSubscriptionExists;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F4855 · removeListener
  function make4855(env) {
    return H.capture(function removeListener(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r5 = r2._listeners;
      r4 = r5.delete;
      r3 = arg1;
      r3 = Reflect.apply(r4, r5, [r3]);
      r3 = r2.__isNative;
      if (r3) {
        r3 = r2._listeners;
        r3 = r3.size;
        r0 = 0;
        if (!(!(r3 === r0))) {
          r3 = r2.__updateSubscription;
          r1 = null;
          if (!(r3 == r1)) {
            r2 = r3.remove;
            r2 = Reflect.apply(r2, r3, []);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4856 · removeAllListeners
  function make4856(env) {
    return H.capture(function removeAllListeners() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r3 = r1._listeners;
      r2 = r3.clear;
      r2 = Reflect.apply(r2, r3, []);
      r2 = r1.__isNative;
      if (r2) {
        r2 = r1.__updateSubscription;
        r0 = null;
        if (!(r2 == r0)) {
          r1 = r2.remove;
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4857 · hasListeners
  function make4857(env) {
    return H.capture(function hasListeners() {
      "use strict";
      const get__listeners = this._listeners;
      const get_size = get__listeners.size;
      return get_size > 0;
    }, env);
  }

  // F4858 · __ensureUpdateSubscriptionExists
  function make4858(env) {
    return H.capture(function __ensureUpdateSubscriptionExists() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r3 = H.scope(env);
      r3[2] = r2;
      r1 = r2.__isNativeValueNode;
      if (r1) {
        r1 = r2.__updateSubscription;
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = env;
          r4 = r2.__getNativeTag;
          r6 = Reflect.apply(r4, r2, []);
          r3[1] = r6;
          r1 = r1[0];
          r4 = r1.default;
          r5 = r4.API;
          r4 = r5.startListeningToAnimatedNodeValue;
          r4 = Reflect.apply(r4, r5, [r6]);
          r1 = r1.default;
          r6 = r1.nativeEventEmitter;
          r5 = r6.addListener;
          r4 = "onAnimatedValueUpdate";
          r1 = make19629(r3);
          r1 = Reflect.apply(r5, r6, [r4, r1]);
          r3[0] = r1;
          r1 = {remove: null};
          r3 = make19630(r3);
          r1.remove = r3;
          r2.__updateSubscription = r1;
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4859 · __onAnimatedValueUpdateReceived
  function make4859(env) {
    return H.capture(function __onAnimatedValueUpdateReceived(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r5 = arg2;
      r3 = r4.__callListeners;
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = 0;
      }
      r2 = arg1;
      r2 = r2 + r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4860 · __callListeners
  function make4860(env) {
    return H.capture(function __callListeners(arg1) {
      "use strict";
      const scope = H.scope(env);
      const value = {value: null};
      value.value = arg1;
      scope[0] = value;
      const get__listeners = this._listeners;
      const get_forEach = get__listeners.forEach;
      const value2 = make19631(scope);
      Reflect.apply(get_forEach, get__listeners, [value2]);
      return void 0;
    }, env);
  }

  // F4861 · __getNativeTag
  function make4861(env) {
    return H.capture(function __getNativeTag() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = this;
      r1 = r4.__nativeTag;
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = env;
        r3 = r2[4];
        if (!(r3 == r0)) {
          if (!(typeof r3 === "function")) {
            r8 = "Trying to call a non-function";
            r3 = H.invalid(r8);
          }
          r3 = r2[0];
          r5 = r3.default;
          r3 = r5.assertNativeAnimatedModule;
          r3 = Reflect.apply(r3, r5, []);
          r2[4] = r0;
        }
        r3 = r2[2];
        r6 = r3.default;
        r5 = r4.__isNative;
        r3 = "Attempt to get native tag from node not marked as \"native\"";
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r5, r3]);
        r3 = r2[0];
        r5 = r3.default;
        r2 = r5.generateNewNodeTag;
        r2 = Reflect.apply(r2, r5, []);
        r4.__nativeTag = r2;
        r5 = r4.__getNativeConfig;
        r5 = Reflect.apply(r5, r4, []);
        r6 = r4._platformConfig;
        if (r6) {
          r6 = r4._platformConfig;
          r5.platformConfig = r6;
        }
        r4 = r4.__disableBatchingForNativeCreate;
        r0 = true;
        if (!(!(r4 === r0))) {
          r5.disableBatchingForNativeCreate = r0;
        }
        r3 = r3.default;
        r4 = r3.API;
        r3 = r4.createAnimatedNode;
        r3 = Reflect.apply(r3, r4, [r2, r5]);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F4862 · __getNativeConfig
  function make4862(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["This JS animated node type cannot be used as native animated node"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F4863 · __getPlatformConfig
  function make4863(env) {
    return H.capture(function __getPlatformConfig() {
      "use strict";
      return this._platformConfig;
    }, env);
  }

  // F4864 · __setPlatformConfig
  function make4864(env) {
    return H.capture(function __setPlatformConfig(arg1) {
      "use strict";
      this._platformConfig = arg1;
      return void 0;
    }, env);
  }

  // F4865 · toJSON
  function make4865(env) {
    return H.capture(function toJSON() {
      "use strict";
      const get___getValue = this.__getValue;
      return Reflect.apply(get___getValue, this, []);
    }, env);
  }

  // F4866 · __getDebugID
  function make4866(env) {
    return H.capture(function __getDebugID() {
      "use strict";
      return void 0;
    }, env);
  }

  // F19629
  function make19629(env) {
    return H.capture(function fn19629(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = arg1;
      r4 = r1.tag;
      r3 = r2[1];
      if (!(!(r4 === r3))) {
        r4 = r2[2];
        r3 = r4.__onAnimatedValueUpdateReceived;
        r2 = r1.value;
        r1 = r1.offset;
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19630 · remove
  function make19630(env) {
    return H.capture(function remove() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[2];
      r3 = r2.__updateSubscription;
      r0 = null;
      if (!(r3 == r0)) {
        r2.__updateSubscription = r0;
        r3 = r1[0];
        r2 = r3.remove;
        r2 = Reflect.apply(r2, r3, []);
        r2 = env.p;
        r2 = r2[0];
        r2 = r2.default;
        r3 = r2.API;
        r2 = r3.stopListeningToAnimatedNodeValue;
        r1 = r1[1];
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19631
  function make19631(env) {
    return H.capture(function fn19631(arg1) {
      "use strict";
      const value = env[0];
      arg1(value);
      return void 0;
    }, env);
  }

  return make299(void 0);
};
