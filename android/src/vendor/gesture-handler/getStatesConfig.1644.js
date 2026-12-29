// Metro 1644 · getStatesConfig
module.exports = function(H) {
  // F1645
  function make1645(env) {
    return H.capture(function module1644(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.StateMachineEvent = void 0;
      exports.getStatesConfig = make11621(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = {};
      value3.NATIVE_BEGIN = "nativeBegin";
      value3.NATIVE_START = "nativeStart";
      value3.FINALIZE = "finalize";
      value3.LONG_PRESS_TOUCHES_DOWN = "longPressTouchesDown";
      value3.CANCEL = "cancel";
      exports.StateMachineEvent = value3;
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F11621 · getStatesConfig
  function make11621(env) {
    return H.capture(function getStatesConfig(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r1 = arg1;
      r3 = arg2;
      r0 = arg3;
      if (!(r0)) {
        r2 = {eventName: null};
        r5 = r4[0];
        r0 = r5.NATIVE_BEGIN;
        r2.eventName = r0;
        r0 = [];
        r0[0] = r2;
        r2 = {eventName: null, callback: null};
        r6 = r5.LONG_PRESS_TOUCHES_DOWN;
        r2.eventName = r6;
        r2.callback = r1;
        r0[1] = r2;
        r2 = {eventName: null, callback: null};
        r5 = r5.FINALIZE;
        r2.eventName = r5;
        r2.callback = r3;
        r0[2] = r2;
      } else {
        r2 = {eventName: null, callback: null};
        r4 = r4[0];
        r5 = r4.NATIVE_BEGIN;
        r2.eventName = r5;
        r2.callback = r1;
        r1 = [];
        r1[0] = r2;
        r2 = {eventName: null, optional: true};
        r5 = r4.LONG_PRESS_TOUCHES_DOWN;
        r2.eventName = r5;
        r1[1] = r2;
        r2 = {eventName: null, callback: null};
        r4 = r4.FINALIZE;
        r2.eventName = r4;
        r2.callback = r3;
        r1[2] = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make1645(void 0);
};
