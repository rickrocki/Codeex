// Metro 409 · ModalHostView
module.exports = function(H) {
  // F410
  function make410(env) {
    return H.capture(function module409(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_NativeComponentRegistry = imported3.NativeComponentRegistry;
      const value5 = {uiViewClassName: "ModalHostView", directEventTypes: null, validAttributes: null};
      const value6 = {topRequestClose: null, topShow: null, topDismiss: null, topOrientationChange: null};
      const value7 = {registrationName: "onRequestClose"};
      value6.topRequestClose = value7;
      const value8 = {registrationName: "onShow"};
      value6.topShow = value8;
      const value9 = {registrationName: "onDismiss"};
      value6.topDismiss = value9;
      const value10 = {registrationName: "onOrientationChange"};
      value6.topOrientationChange = value10;
      value5.directEventTypes = value6;
      const value11 = {animationType: true, presentationStyle: true, transparent: true, statusBarTranslucent: true, navigationBarTranslucent: true, hardwareAccelerated: true, visible: true, allowSwipeDismissal: true, supportedOrientations: true, identifier: true};
      const value12 = dependencies[3];
      const imported4 = metroRequire(value12);
      const get_ConditionallyIgnoredEventHandlers = imported4.ConditionallyIgnoredEventHandlers;
      const value13 = {onRequestClose: true, onShow: true, onDismiss: true, onOrientationChange: true};
      const value14 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported4, [value13]);
      H.spread(value11, value14);
      value5.validAttributes = value11;
      exports.__INTERNAL_VIEW_CONFIG = value5;
      scope[0] = value5;
      const get_get = get_NativeComponentRegistry.get;
      const value15 = make5408(scope);
      const value16 = Reflect.apply(get_get, get_NativeComponentRegistry, ["ModalHostView", value15]);
      exports.default = value16;
      return void 0;
    }, env);
  }

  // F5408
  function make5408(env) {
    return H.capture(function fn5408() {
      return env[0];
    }, env);
  }

  return make410(void 0);
};
