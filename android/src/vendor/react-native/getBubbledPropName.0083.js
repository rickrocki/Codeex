// Metro 83 · getBubbledPropName
module.exports = function(H) {
  // F84
  function make84(env) {
    return H.capture(function module83(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BUBBLED_PROP_NAME_KEY = void 0;
      exports.CAPTURED_PROP_NAME_KEY = void 0;
      exports.COMPOSED_PATH_KEY = void 0;
      exports.CURRENT_TARGET_KEY = void 0;
      exports.EVENT_INIT_TIMESTAMP_KEY = void 0;
      exports.EVENT_PHASE_KEY = void 0;
      exports.IN_PASSIVE_LISTENER_FLAG_KEY = void 0;
      exports.IS_TRUSTED_KEY = void 0;
      exports.STOP_IMMEDIATE_PROPAGATION_FLAG_KEY = void 0;
      exports.STOP_PROPAGATION_FLAG_KEY = void 0;
      exports.TARGET_KEY = void 0;
      exports.getBubbledPropName = make3846(scope);
      exports.getCapturedPropName = make3848(scope);
      exports.getComposedPath = make3852(scope);
      exports.getCurrentTarget = make3850(scope);
      exports.getEventPhase = make3854(scope);
      exports.getInPassiveListenerFlag = make3856(scope);
      exports.getIsTrusted = make3858(scope);
      exports.getStopImmediatePropagationFlag = make3860(scope);
      exports.getStopPropagationFlag = make3862(scope);
      exports.getTarget = make3864(scope);
      exports.setBubbledPropName = make3847(scope);
      exports.setCapturedPropName = make3849(scope);
      exports.setComposedPath = make3853(scope);
      exports.setCurrentTarget = make3851(scope);
      exports.setEventInitTimeStamp = make3866(scope);
      exports.setEventPhase = make3855(scope);
      exports.setInPassiveListenerFlag = make3857(scope);
      exports.setIsTrusted = make3859(scope);
      exports.setStopImmediatePropagationFlag = make3861(scope);
      exports.setStopPropagationFlag = make3863(scope);
      exports.setTarget = make3865(scope);
      const global_Symbol = H.globalValue("Symbol");
      const value2 = global_Symbol("composedPath");
      exports.COMPOSED_PATH_KEY = value2;
      scope[0] = value2;
      const global_Symbol2 = H.globalValue("Symbol");
      const value3 = global_Symbol2("currentTarget");
      exports.CURRENT_TARGET_KEY = value3;
      scope[1] = value3;
      const global_Symbol3 = H.globalValue("Symbol");
      const value4 = global_Symbol3("eventPhase");
      exports.EVENT_PHASE_KEY = value4;
      scope[2] = value4;
      const global_Symbol4 = H.globalValue("Symbol");
      const value5 = global_Symbol4("inPassiveListenerFlag");
      exports.IN_PASSIVE_LISTENER_FLAG_KEY = value5;
      scope[3] = value5;
      const global_Symbol5 = H.globalValue("Symbol");
      const value6 = global_Symbol5("isTrusted");
      exports.IS_TRUSTED_KEY = value6;
      scope[4] = value6;
      const global_Symbol6 = H.globalValue("Symbol");
      const value7 = global_Symbol6("stopPropagationFlag");
      exports.STOP_IMMEDIATE_PROPAGATION_FLAG_KEY = value7;
      scope[5] = value7;
      const global_Symbol7 = H.globalValue("Symbol");
      const value8 = global_Symbol7("stopPropagationFlag");
      exports.STOP_PROPAGATION_FLAG_KEY = value8;
      scope[6] = value8;
      const global_Symbol8 = H.globalValue("Symbol");
      const value9 = global_Symbol8("target");
      exports.TARGET_KEY = value9;
      scope[7] = value9;
      const global_Symbol9 = H.globalValue("Symbol");
      const value10 = global_Symbol9("eventInitTimestamp");
      exports.EVENT_INIT_TIMESTAMP_KEY = value10;
      scope[8] = value10;
      const global_Symbol10 = H.globalValue("Symbol");
      const value11 = global_Symbol10("bubbledPropName");
      exports.BUBBLED_PROP_NAME_KEY = value11;
      scope[9] = value11;
      const global_Symbol11 = H.globalValue("Symbol");
      const value12 = global_Symbol11("capturedPropName");
      exports.CAPTURED_PROP_NAME_KEY = value12;
      scope[10] = value12;
      return void 0;
    }, env);
  }

  // F3846 · getBubbledPropName
  function make3846(env) {
    return H.capture(function getBubbledPropName(arg1) {
      const value = env[9];
      return arg1[value];
    }, env);
  }

  // F3847 · setBubbledPropName
  function make3847(env) {
    return H.capture(function setBubbledPropName(arg1, arg2) {
      const value = env[9];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3848 · getCapturedPropName
  function make3848(env) {
    return H.capture(function getCapturedPropName(arg1) {
      const value = env[10];
      return arg1[value];
    }, env);
  }

  // F3849 · setCapturedPropName
  function make3849(env) {
    return H.capture(function setCapturedPropName(arg1, arg2) {
      const value = env[10];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3850 · getCurrentTarget
  function make3850(env) {
    return H.capture(function getCurrentTarget(arg1) {
      const value = env[1];
      return arg1[value];
    }, env);
  }

  // F3851 · setCurrentTarget
  function make3851(env) {
    return H.capture(function setCurrentTarget(arg1, arg2) {
      const value = env[1];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3852 · getComposedPath
  function make3852(env) {
    return H.capture(function getComposedPath(arg1) {
      const value = env[0];
      return arg1[value];
    }, env);
  }

  // F3853 · setComposedPath
  function make3853(env) {
    return H.capture(function setComposedPath(arg1, arg2) {
      const value = env[0];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3854 · getEventPhase
  function make3854(env) {
    return H.capture(function getEventPhase(arg1) {
      const value = env[2];
      return arg1[value];
    }, env);
  }

  // F3855 · setEventPhase
  function make3855(env) {
    return H.capture(function setEventPhase(arg1, arg2) {
      const value = env[2];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3856 · getInPassiveListenerFlag
  function make3856(env) {
    return H.capture(function getInPassiveListenerFlag(arg1) {
      const value = env[3];
      return arg1[value];
    }, env);
  }

  // F3857 · setInPassiveListenerFlag
  function make3857(env) {
    return H.capture(function setInPassiveListenerFlag(arg1, arg2) {
      const value = env[3];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3858 · getIsTrusted
  function make3858(env) {
    return H.capture(function getIsTrusted(arg1) {
      const value = env[4];
      return arg1[value];
    }, env);
  }

  // F3859 · setIsTrusted
  function make3859(env) {
    return H.capture(function setIsTrusted(arg1, arg2) {
      const value = env[4];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3860 · getStopImmediatePropagationFlag
  function make3860(env) {
    return H.capture(function getStopImmediatePropagationFlag(arg1) {
      const value = env[5];
      return arg1[value];
    }, env);
  }

  // F3861 · setStopImmediatePropagationFlag
  function make3861(env) {
    return H.capture(function setStopImmediatePropagationFlag(arg1, arg2) {
      const value = env[5];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3862 · getStopPropagationFlag
  function make3862(env) {
    return H.capture(function getStopPropagationFlag(arg1) {
      const value = env[6];
      return arg1[value];
    }, env);
  }

  // F3863 · setStopPropagationFlag
  function make3863(env) {
    return H.capture(function setStopPropagationFlag(arg1, arg2) {
      const value = env[6];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3864 · getTarget
  function make3864(env) {
    return H.capture(function getTarget(arg1) {
      const value = env[7];
      return arg1[value];
    }, env);
  }

  // F3865 · setTarget
  function make3865(env) {
    return H.capture(function setTarget(arg1, arg2) {
      const value = env[7];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F3866 · setEventInitTimeStamp
  function make3866(env) {
    return H.capture(function setEventInitTimeStamp(arg1, arg2) {
      var r0, r1, r2, r3;
      r3 = arg2;
      if (!(!(typeof r3 === "number"))) {
        r1 = env;
        r2 = arg1;
        r1 = r1[8];
        r2[r1] = r3;
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make84(void 0);
};
