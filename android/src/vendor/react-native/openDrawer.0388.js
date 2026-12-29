// Metro 388 · openDrawer
module.exports = function(H) {
  // F389
  function make389(env) {
    return H.capture(function module388(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value9 = {uiViewClassName: "AndroidDrawerLayout", directEventTypes: null, validAttributes: null};
      const value10 = {topDrawerSlide: null, topDrawerStateChanged: null, topDrawerOpen: null, topDrawerClose: null};
      const value11 = {registrationName: "onDrawerSlide"};
      value10.topDrawerSlide = value11;
      const value12 = {registrationName: "onDrawerStateChanged"};
      value10.topDrawerStateChanged = value12;
      const value13 = {registrationName: "onDrawerOpen"};
      value10.topDrawerOpen = value13;
      const value14 = {registrationName: "onDrawerClose"};
      value10.topDrawerClose = value14;
      value9.directEventTypes = value10;
      const value15 = {keyboardDismissMode: true, drawerBackgroundColor: null, drawerPosition: true, drawerWidth: true, drawerLockMode: true, statusBarBackgroundColor: null};
      const value16 = dependencies[6];
      const imported8 = metroRequire(value16);
      const get_colorAttribute = imported8.colorAttribute;
      value15.drawerBackgroundColor = get_colorAttribute;
      const value17 = dependencies[6];
      const imported9 = metroRequire(value17);
      const get_colorAttribute2 = imported9.colorAttribute;
      value15.statusBarBackgroundColor = get_colorAttribute2;
      const value18 = dependencies[6];
      const imported10 = metroRequire(value18);
      const get_ConditionallyIgnoredEventHandlers = imported10.ConditionallyIgnoredEventHandlers;
      const value19 = {onDrawerSlide: true, onDrawerStateChanged: true, onDrawerOpen: true, onDrawerClose: true};
      const value20 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported10, [value19]);
      H.spread(value15, value20);
      value9.validAttributes = value15;
      exports.__INTERNAL_VIEW_CONFIG = value9;
      scope[2] = value9;
      const get_get = get_NativeComponentRegistry.get;
      const value21 = make5353(scope);
      const value22 = Reflect.apply(get_get, get_NativeComponentRegistry, ["AndroidDrawerLayout", value21]);
      exports.default = value22;
      const value23 = {openDrawer: null, closeDrawer: null};
      value23.openDrawer = make5354(scope);
      value23.closeDrawer = make5355(scope);
      exports.Commands = value23;
      return void 0;
    }, env);
  }

  // F5353
  function make5353(env) {
    return H.capture(function fn5353() {
      return env[2];
    }, env);
  }

  // F5354 · openDrawer
  function make5354(env) {
    return H.capture(function openDrawer(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "openDrawer", value5]);
      return void 0;
    }, env);
  }

  // F5355 · closeDrawer
  function make5355(env) {
    return H.capture(function closeDrawer(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "closeDrawer", value5]);
      return void 0;
    }, env);
  }

  return make389(void 0);
};
