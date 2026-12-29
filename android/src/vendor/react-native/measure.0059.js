// Metro 59 · measure
module.exports = function(H) {
  // F60
  function make60(env) {
    return H.capture(function module59(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r2 = global;
      r9 = metroRequire;
      r4[0] = r9;
      r3 = exports;
      r5 = dependencies;
      r4[1] = r5;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r10, r11, [r3, r8, r7]);
      r0 = void 0;
      r3.default = r0;
      r7 = r5[0];
      r10 = Reflect.apply(r9, r0, [r7]);
      r8 = r10.default;
      r7 = r5[1];
      r7 = Reflect.apply(r9, r0, [r7]);
      r7 = Reflect.apply(r8, r10, [r7]);
      r4[2] = r7;
      r7 = r5[0];
      r10 = Reflect.apply(r9, r0, [r7]);
      r8 = r10.default;
      r7 = r5[2];
      r7 = Reflect.apply(r9, r0, [r7]);
      r7 = Reflect.apply(r8, r10, [r7]);
      r7 = r5[0];
      r8 = Reflect.apply(r9, r0, [r7]);
      r7 = r8.default;
      r5 = r5[3];
      r5 = Reflect.apply(r9, r0, [r5]);
      r8 = Reflect.apply(r7, r8, [r5]);
      r4[3] = r8;
      r9 = r2.RN$LegacyInterop_UIManager_getConstants;
      r4[4] = r9;
      r5 = H.scope(r4);
      r1 = false;
      r5[0] = r1;
      r7 = {};
      r5[1] = r7;
      r7 = make19291(r5);
      r4[5] = r7;
      r7 = r2.RN$LegacyInterop_UIManager_getConstantsForViewManager;
      r4[6] = r7;
      r2 = r2.RN$LegacyInterop_UIManager_getDefaultEventTypes;
      r4[7] = r2;
      r2 = H.scope(r4);
      r2[0] = r1;
      r1 = null;
      r2[1] = r1;
      r2 = make19292(r2);
      r4[8] = r2;
      r11 = {measure: null, measureInWindow: null, measureLayout: null, measureLayoutRelativeToParent: null, dispatchViewManagerCommand: null};
      r2 = make3353(r0);
      r11.measure = r2;
      r2 = make3354(r0);
      r11.measureInWindow = r2;
      r2 = make3355(r0);
      r11.measureLayout = r2;
      r2 = make3356(r0);
      r11.measureLayoutRelativeToParent = r2;
      r2 = make3357(r0);
      r11.dispatchViewManagerCommand = r2;
      r7 = {createView: null, updateView: null, setChildren: null, manageChildren: null, setJSResponder: null, clearJSResponder: null};
      r2 = make3358(r0);
      r7.createView = r2;
      r2 = make3359(r0);
      r7.updateView = r2;
      r2 = make3360(r0);
      r7.setChildren = r2;
      r2 = make3361(r0);
      r7.manageChildren = r2;
      r2 = make3362(r0);
      r7.setJSResponder = r2;
      r2 = make3363(r0);
      r7.clearJSResponder = r2;
      r10 = {getConstantsForViewManager: null, getDefaultEventTypes: null, setLayoutAnimationEnabledExperimental: null, sendAccessibilityEvent: null};
      r2 = make3364(r4);
      r10.getConstantsForViewManager = r2;
      r2 = make3365(r4);
      r10.getDefaultEventTypes = r2;
      r2 = make3366(r0);
      r10.setLayoutAnimationEnabledExperimental = r2;
      r2 = make3367(r4);
      r10.sendAccessibilityEvent = r2;
      r2 = {};
      r14 = r2;
      r13 = r11;
      r11 = H.spread(r14, r13);
      r13 = {};
      r14 = r2;
      r11 = H.spread(r14, r13);
      r14 = r2;
      r13 = r10;
      r10 = H.spread(r14, r13);
      r14 = r2;
      r13 = r7;
      r7 = H.spread(r14, r13);
      r7 = make3368(r4);
      H.own(r2, "getViewManagerConfig", r7);
      r7 = make3369(r4);
      H.own(r2, "hasViewManagerConfig", r7);
      r7 = make3370(r4);
      H.own(r2, "getConstants", r7);
      r7 = make3371(r4);
      H.own(r2, "findSubviewIn", r7);
      r7 = make3372(r4);
      H.own(r2, "viewIsDescendantOf", r7);
      r7 = make3373(r4);
      H.own(r2, "configureNextLayoutAnimation", r7);
      r4[9] = r2;
      if (r9) {
        r7 = H.globalValue("Object");
        r6 = r7.keys;
        r1 = r5[0];
        if (!(r1)) {
          r8 = r8.default;
          r8 = Reflect.apply(r8, r0, [r9]);
          r8 = Reflect.apply(r8, r0, []);
          r5[1] = r8;
          r1 = true;
          r5[0] = r1;
        }
        r5 = r5[1];
        r7 = Reflect.apply(r6, r7, [r5]);
        r6 = r7.forEach;
        r5 = make3374(r4);
        r5 = Reflect.apply(r6, r7, [r5]);
        r5 = r2.getConstants;
        r5 = Reflect.apply(r5, r2, []);
        r5 = r5.ViewManagerNames;
        if (r5) {
          r5 = r2.getConstants;
          r5 = Reflect.apply(r5, r2, []);
          r6 = r5.ViewManagerNames;
          r5 = r6.forEach;
          r4 = make3375(r4);
          r4 = Reflect.apply(r5, r6, [r4]);
        }
      }
      r3.default = r2;
      return r0;
    }, env);
  }

  // F3353 · measure
  function make3353(env) {
    return H.capture(function measure(arg1, arg2) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3354 · measureInWindow
  function make3354(env) {
    return H.capture(function measureInWindow(arg1, arg2) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3355 · measureLayout
  function make3355(env) {
    return H.capture(function measureLayout(arg1, arg2, arg3, arg4) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3356 · measureLayoutRelativeToParent
  function make3356(env) {
    return H.capture(function measureLayoutRelativeToParent(arg1, arg2, arg3) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3357 · dispatchViewManagerCommand
  function make3357(env) {
    return H.capture(function dispatchViewManagerCommand(arg1, arg2, arg3) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3358 · createView
  function make3358(env) {
    return H.capture(function createView(arg1, arg2, arg3, arg4) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3359 · updateView
  function make3359(env) {
    return H.capture(function updateView(arg1, arg2, arg3) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3360 · setChildren
  function make3360(env) {
    return H.capture(function setChildren(arg1, arg2) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3361 · manageChildren
  function make3361(env) {
    return H.capture(function manageChildren(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3362 · setJSResponder
  function make3362(env) {
    return H.capture(function setJSResponder(arg1, arg2) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3363 · clearJSResponder
  function make3363(env) {
    return H.capture(function clearJSResponder() {
      "use strict";
      return void 0;
    }, env);
  }

  // F3364 · getConstantsForViewManager
  function make3364(env) {
    return H.capture(function getConstantsForViewManager(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[6];
      if (!(r2)) {
        r1 = {};
        return r1;
      }
      r1 = arg1;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F3365 · getDefaultEventTypes
  function make3365(env) {
    return H.capture(function getDefaultEventTypes() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[7];
      if (!(r2)) {
        r2 = {};
        return r2;
      }
      r1 = r1[8];
      if (!(typeof r1 === "function")) {
        r4 = "Trying to call a non-function";
        r2 = H.invalid(r4);
      }
      r1 = H.enclosing(r1);
      r0 = r1[0];
      if (!(r0)) {
        r2 = r1.p;
        r3 = r2[3];
        r3 = r3.default;
        r2 = r2[7];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r1[1] = r2;
        r0 = true;
        r1[0] = r0;
      }
      r1 = r1[1];
      return r1;
    }, env);
  }

  // F3366 · setLayoutAnimationEnabledExperimental
  function make3366(env) {
    return H.capture(function setLayoutAnimationEnabledExperimental(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3367 · sendAccessibilityEvent
  function make3367(env) {
    return H.capture(function sendAccessibilityEvent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg2;
      r6 = "focus";
      r0 = 8;
      if (!(r3 === r0)) {
        r6 = "windowStateChange";
        r0 = 32;
        if (!(r3 === r0)) {
          r6 = "click";
          r0 = 1;
          if (!(r3 === r0)) {
            r6 = "viewHoverEnter";
            r0 = 128;
            if (!(r3 === r0)) {
              r1 = void 0;
              return r1;
            }
          }
        }
      }
      r3 = env;
      r4 = arg1;
      r5 = r3[3];
      r5 = r5.default;
      r7 = r3[0];
      r3 = r3[1];
      r3 = r3[4];
      r1 = void 0;
      r3 = Reflect.apply(r7, r1, [r3]);
      r3 = r3.getFabricUIManager;
      r3 = Reflect.apply(r3, r1, []);
      r5 = Reflect.apply(r5, r1, [r3]);
      r3 = r5.findShadowNodeByTag_DEPRECATED;
      r4 = Reflect.apply(r3, r5, [r4]);
      r2 = null;
      if (!(r4 == r2)) {
        r3 = r5.sendAccessibilityEvent;
        r3 = Reflect.apply(r3, r5, [r4, r6]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F3368 · getViewManagerConfig
  function make3368(env) {
    return H.capture(function getViewManagerConfig(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r2 = arg1;
      r1 = r3[4];
      if (!(r1)) {
        r1 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r5 = "')";
        r4 = "getViewManagerConfig('";
        r4 = Reflect.apply(r6, r4, [r2, r5]);
        r1 = H.globalValue("HermesInternal");
        r6 = r1.concat;
        r7 = "') instead.";
        r9 = "' has a ViewManager and you want to retrieve its native ViewConfig, please turn on the native ViewConfig interop layer. If you want to see if this component is registered with React Native, please call hasViewManagerConfig('";
        r11 = "If '";
        r10 = r2;
        r8 = r2;
        r1 = Reflect.apply(r6, r11, [r10, r9, r8, r7]);
        r0 = null;
        return r0;
      }
      r1 = r3[5];
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r4 = H.invalid(r10);
      }
      r1 = H.enclosing(r1);
      r0 = r1[0];
      if (!(r0)) {
        r4 = r1.p;
        r5 = r4[3];
        r5 = r5.default;
        r4 = r4[4];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = Reflect.apply(r4, r0, []);
        r1[1] = r4;
        r0 = true;
        r1[0] = r0;
      }
      r1 = r1[1];
      r4 = r1[r2];
      if (!(r4)) {
        r4 = r3[9];
        r3 = r4.getConstantsForViewManager;
        if (r3) {
          r3 = r4.getConstantsForViewManager;
          r3 = Reflect.apply(r3, r4, [r2]);
          r1[r2] = r3;
        }
      }
      r1 = r1[r2];
      return r1;
    }, env);
  }

  // F3369 · hasViewManagerConfig
  function make3369(env) {
    return H.capture(function hasViewManagerConfig(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_unstable_hasComponent = value4.unstable_hasComponent;
      return get_unstable_hasComponent(arg1);
    }, env);
  }

  // F3370 · getConstants
  function make3370(env) {
    return H.capture(function getConstants() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[4];
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r1 = r1[5];
      if (!(typeof r1 === "function")) {
        r4 = "Trying to call a non-function";
        r2 = H.invalid(r4);
      }
      r1 = H.enclosing(r1);
      r0 = r1[0];
      if (!(r0)) {
        r2 = r1.p;
        r3 = r2[3];
        r3 = r3.default;
        r2 = r2[4];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r1[1] = r2;
        r0 = true;
        r1[0] = r0;
      }
      r1 = r1[1];
      return r1;
    }, env);
  }

  // F3371 · findSubviewIn
  function make3371(env) {
    return H.capture(function findSubviewIn(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r2 = H.scope(env);
      r4 = arg3;
      r2[0] = r4;
      r4 = r3[3];
      r4 = r4.default;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[4];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.getFabricUIManager;
      r3 = Reflect.apply(r3, r0, []);
      r7 = Reflect.apply(r4, r0, [r3]);
      r2[1] = r7;
      r4 = r7.findShadowNodeByTag_DEPRECATED;
      r3 = arg1;
      r6 = Reflect.apply(r4, r7, [r3]);
      r1 = null;
      if (!(r6 == r1)) {
        r3 = arg2;
        r5 = r7.findNodeAtPoint;
        r10 = r3[0];
        r9 = r3[1];
        r8 = make19293(r2);
        r12 = r7;
        r11 = r6;
        r2 = Reflect.apply(r5, r12, [r11, r10, r9, r8]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F3372 · viewIsDescendantOf
  function make3372(env) {
    return H.capture(function viewIsDescendantOf(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = r4[3];
      r5 = r5.default;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[4];
      r2 = void 0;
      r4 = Reflect.apply(r6, r2, [r4]);
      r4 = r4.getFabricUIManager;
      r4 = Reflect.apply(r4, r2, []);
      r8 = Reflect.apply(r5, r2, [r4]);
      r5 = r8.findShadowNodeByTag_DEPRECATED;
      r4 = arg1;
      r7 = Reflect.apply(r5, r8, [r4]);
      r3 = null;
      if (!(r7 == r3)) {
        r5 = arg2;
        r4 = r8.findShadowNodeByTag_DEPRECATED;
        r6 = Reflect.apply(r4, r8, [r5]);
        if (!(r6 == r3)) {
          r5 = arg3;
          r4 = r8.compareDocumentPosition;
          r4 = Reflect.apply(r4, r8, [r6, r7]);
          r0 = 16;
          r1 = r4 & r0;
          r4 = [];
          r0 = 0;
          r3 = r1 !== r0;
          r4[0] = r3;
          r4 = Reflect.apply(r5, r2, [r4]);
          return r2;
        }
        return r2;
      }
      return r2;
    }, env);
  }

  // F3373 · configureNextLayoutAnimation
  function make3373(env) {
    return H.capture(function configureNextLayoutAnimation(arg1, arg2, arg3) {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[4];
      const value5 = value2(value4);
      const get_getFabricUIManager = value5.getFabricUIManager;
      const value6 = get_getFabricUIManager();
      const value7 = get_default(value6);
      const get_configureNextLayoutAnimation = value7.configureNextLayoutAnimation;
      Reflect.apply(get_configureNextLayoutAnimation, value7, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F3374
  function make3374(env) {
    return H.capture(function fn3374(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[9];
      r1 = r1[5];
      if (!(typeof r1 === "function")) {
        r5 = "Trying to call a non-function";
        r2 = H.invalid(r5);
      }
      r1 = H.enclosing(r1);
      r0 = r1[0];
      if (!(r0)) {
        r2 = r1.p;
        r4 = r2[3];
        r4 = r4.default;
        r2 = r2[4];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r1[1] = r2;
        r0 = true;
        r1[0] = r0;
      }
      r2 = arg1;
      r1 = r1[1];
      r1 = r1[r2];
      r3[r2] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3375
  function make3375(env) {
    return H.capture(function fn3375(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_default = value.default;
      const value2 = env[9];
      const value3 = {get: null};
      value3.get = make19294(scope);
      get_default(value2, arg1, value3);
      return void 0;
    }, env);
  }

  // F19291
  function make19291(env) {
    return H.capture(function fn19291() {
      "use strict";
    }, env);
  }

  // F19292
  function make19292(env) {
    return H.capture(function fn19292() {
      "use strict";
    }, env);
  }

  // F19293
  function make19293(env) {
    return H.capture(function fn19293(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r0 = null;
      if (!(r3 == r0)) {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[6];
        r2 = void 0;
        r4 = Reflect.apply(r5, r2, [r4]);
        r4 = r4.getNodeFromInternalInstanceHandle;
        r6 = Reflect.apply(r4, r2, [r3]);
        if (!(r6 == r0)) {
          r1 = r3 == r0;
          r4 = null;
          if (!(r1)) {
            r4 = null;
            if (!(!(typeof r3 === "object"))) {
              r5 = "stateNode";
              r1 = r5 in r3;
              r4 = null;
              if (r1) {
                r3 = r3.stateNode;
                r1 = r3 == r0;
                r4 = null;
                if (!(r1)) {
                  r4 = null;
                  if (!(!(typeof r3 === "object"))) {
                    r5 = "canonical";
                    r1 = r5 in r3;
                    r4 = null;
                    if (r1) {
                      r3 = r3.canonical;
                      r1 = r3 == r0;
                      r4 = null;
                      if (!(r1)) {
                        r4 = null;
                        if (!(!(typeof r3 === "object"))) {
                          r5 = "nativeTag";
                          r1 = r5 in r3;
                          r4 = null;
                          if (r1) {
                            r5 = r3.nativeTag;
                            r3 = null;
                            if (!(!(typeof r5 === "number"))) {
                              r3 = r5;
                            }
                            r4 = r3;
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          r3 = H.scope(env);
          r3[0] = r4;
          if (!(r4 == r0)) {
            r4 = env;
            r5 = r4[1];
            r4 = r5.measure;
            r3 = make30431(r3);
            r3 = Reflect.apply(r4, r5, [r6, r3]);
            return r2;
          }
          return r2;
        }
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F19294 · get
  function make19294(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const value2 = get_p[9];
      const get_getConstantsForViewManager = value2.getConstantsForViewManager;
      const value3 = get_default(get_getConstantsForViewManager);
      const value4 = env[0];
      return value3(value4);
    }, env);
  }

  // F30431
  function make30431(env) {
    return H.capture(function fn30431(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      value(value2, arg5, arg6, arg3, arg4);
      return void 0;
    }, env);
  }

  return make60(void 0);
};
