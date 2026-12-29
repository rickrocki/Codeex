// Metro 1655 · RNGestureHandlerDetector
module.exports = function(H) {
  // F1656
  function make1656(env) {
    return H.capture(function module1655(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_NativeComponentRegistry = imported.NativeComponentRegistry;
      const value4 = {uiViewClassName: "RNGestureHandlerDetector", directEventTypes: null, validAttributes: null};
      const value5 = {topGestureHandlerEvent: null, topGestureHandlerStateChange: null, topGestureHandlerTouchEvent: null, topGestureHandlerReanimatedEvent: null, topGestureHandlerReanimatedStateChange: null, topGestureHandlerReanimatedTouchEvent: null, topGestureHandlerAnimatedEvent: null};
      const value6 = {registrationName: "onGestureHandlerEvent"};
      value5.topGestureHandlerEvent = value6;
      const value7 = {registrationName: "onGestureHandlerStateChange"};
      value5.topGestureHandlerStateChange = value7;
      const value8 = {registrationName: "onGestureHandlerTouchEvent"};
      value5.topGestureHandlerTouchEvent = value8;
      const value9 = {registrationName: "onGestureHandlerReanimatedEvent"};
      value5.topGestureHandlerReanimatedEvent = value9;
      const value10 = {registrationName: "onGestureHandlerReanimatedStateChange"};
      value5.topGestureHandlerReanimatedStateChange = value10;
      const value11 = {registrationName: "onGestureHandlerReanimatedTouchEvent"};
      value5.topGestureHandlerReanimatedTouchEvent = value11;
      const value12 = {registrationName: "onGestureHandlerAnimatedEvent"};
      value5.topGestureHandlerAnimatedEvent = value12;
      value4.directEventTypes = value5;
      const value13 = {handlerTags: true, moduleId: true, virtualChildren: true, pointerEvents: true};
      const value14 = dependencies[2];
      const imported2 = metroRequire(value14);
      const get_ConditionallyIgnoredEventHandlers = imported2.ConditionallyIgnoredEventHandlers;
      const value15 = {onGestureHandlerEvent: true, onGestureHandlerStateChange: true, onGestureHandlerTouchEvent: true, onGestureHandlerReanimatedEvent: true, onGestureHandlerReanimatedStateChange: true, onGestureHandlerReanimatedTouchEvent: true, onGestureHandlerAnimatedEvent: true};
      const value16 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported2, [value15]);
      H.spread(value13, value16);
      value4.validAttributes = value13;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value17 = make11677(scope);
      const value18 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNGestureHandlerDetector", value17]);
      exports.default = value18;
      return void 0;
    }, env);
  }

  // F11677
  function make11677(env) {
    return H.capture(function fn11677() {
      return env[0];
    }, env);
  }

  return make1656(void 0);
};
