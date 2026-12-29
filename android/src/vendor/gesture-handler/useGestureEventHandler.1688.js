// Metro 1688 · useGestureEventHandler
module.exports = function(H) {
  // F1689
  function make1689(env) {
    return H.capture(function module1688(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useGestureEventHandler = make11753(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F11753 · useGestureEventHandler
  function make11753(env) {
    return H.capture(function useGestureEventHandler(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      const value3 = make23290(void 0);
      const value4 = get_useMemo(value3, value2);
      scope[3] = value4;
      const get_useMemo2 = value.useMemo;
      const value5 = [];
      value5[0] = arg1;
      value5[1] = arg2;
      const get_changeEventCalculator = arg3.changeEventCalculator;
      value5[2] = get_changeEventCalculator;
      const get_dispatchesAnimatedEvents = arg3.dispatchesAnimatedEvents;
      value5[3] = get_dispatchesAnimatedEvents;
      const get_fillInDefaultValues = arg3.fillInDefaultValues;
      value5[4] = get_fillInDefaultValues;
      value5[5] = value4;
      const value6 = make23291(scope);
      return get_useMemo2(value6, value5);
    }, env);
  }

  // F23290
  function make23290(env) {
    return H.capture(function fn23290() {
      return {lastUpdateEvent: void 0};
    }, env);
  }

  // F23291
  function make23291(env) {
    return H.capture(function fn23291() {
      return make32053(env);
    }, env);
  }

  // F32053
  function make32053(env) {
    return H.capture(function fn32053(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_eventHandler = value4.eventHandler;
      const value5 = env[0];
      const value6 = env[1];
      const value7 = env[2];
      const get_changeEventCalculator = value7.changeEventCalculator;
      const value8 = env[3];
      const get_dispatchesAnimatedEvents = value7.dispatchesAnimatedEvents;
      const value9 = !get_dispatchesAnimatedEvents;
      const get_fillInDefaultValues = value7.fillInDefaultValues;
      const value10 = !value9;
      get_eventHandler(value5, arg1, value6, get_changeEventCalculator, value8, value10, get_fillInDefaultValues);
      return void 0;
    }, env);
  }

  return make1689(void 0);
};
