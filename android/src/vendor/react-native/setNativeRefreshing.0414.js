// Metro 414 · setNativeRefreshing
module.exports = function(H) {
  // F415
  function make415(env) {
    return H.capture(function module414(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.Commands = void 0;
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const get_default3 = imported5.default;
      const value7 = dependencies[4];
      const imported6 = metroRequire(value7);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value8 = dependencies[5];
      const imported7 = metroRequire(value8);
      const get_NativeComponentRegistry = imported7.NativeComponentRegistry;
      const value9 = {uiViewClassName: "AndroidSwipeRefreshLayout", directEventTypes: null, validAttributes: null};
      const value10 = {topRefresh: null};
      const value11 = {registrationName: "onRefresh"};
      value10.topRefresh = value11;
      value9.directEventTypes = value10;
      const value12 = {enabled: true, colors: null, progressBackgroundColor: null, size: true, progressViewOffset: true, refreshing: true};
      const value13 = {process: null};
      const value14 = dependencies[6];
      const imported8 = metroRequire(value14);
      const get_processColorArray = imported8.processColorArray;
      value13.process = get_processColorArray;
      value12.colors = value13;
      const value15 = dependencies[6];
      const imported9 = metroRequire(value15);
      const get_colorAttribute = imported9.colorAttribute;
      value12.progressBackgroundColor = get_colorAttribute;
      const value16 = dependencies[6];
      const imported10 = metroRequire(value16);
      const get_ConditionallyIgnoredEventHandlers = imported10.ConditionallyIgnoredEventHandlers;
      const value17 = {onRefresh: true};
      const value18 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported10, [value17]);
      H.spread(value12, value18);
      value9.validAttributes = value12;
      exports.__INTERNAL_VIEW_CONFIG = value9;
      scope[2] = value9;
      const get_get = get_NativeComponentRegistry.get;
      const value19 = make5417(scope);
      const value20 = Reflect.apply(get_get, get_NativeComponentRegistry, ["AndroidSwipeRefreshLayout", value19]);
      exports.default = value20;
      const value21 = {setNativeRefreshing: null};
      value21.setNativeRefreshing = make5418(scope);
      exports.Commands = value21;
      return void 0;
    }, env);
  }

  // F5417
  function make5417(env) {
    return H.capture(function fn5417() {
      return env[2];
    }, env);
  }

  // F5418 · setNativeRefreshing
  function make5418(env) {
    return H.capture(function setNativeRefreshing(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "setNativeRefreshing", value5]);
      return void 0;
    }, env);
  }

  return make415(void 0);
};
