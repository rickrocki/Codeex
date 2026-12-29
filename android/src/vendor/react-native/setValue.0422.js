// Metro 422 · setValue
module.exports = function(H) {
  // F423
  function make423(env) {
    return H.capture(function module422(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value9 = {uiViewClassName: "RCTSwitch", bubblingEventTypes: null, validAttributes: null};
      const value10 = {topChange: null};
      const value11 = {phasedRegistrationNames: null};
      const value12 = {captured: "onChangeCapture", bubbled: "onChange"};
      value11.phasedRegistrationNames = value12;
      value10.topChange = value11;
      value9.bubblingEventTypes = value10;
      const value13 = {disabled: true, value: true, tintColor: null, onTintColor: null, thumbTintColor: null, thumbColor: null, trackColorForFalse: null, trackColorForTrue: null};
      const value14 = dependencies[6];
      const imported8 = metroRequire(value14);
      const get_colorAttribute = imported8.colorAttribute;
      value13.tintColor = get_colorAttribute;
      const value15 = dependencies[6];
      const imported9 = metroRequire(value15);
      const get_colorAttribute2 = imported9.colorAttribute;
      value13.onTintColor = get_colorAttribute2;
      const value16 = dependencies[6];
      const imported10 = metroRequire(value16);
      const get_colorAttribute3 = imported10.colorAttribute;
      value13.thumbTintColor = get_colorAttribute3;
      const value17 = dependencies[6];
      const imported11 = metroRequire(value17);
      const get_colorAttribute4 = imported11.colorAttribute;
      value13.thumbColor = get_colorAttribute4;
      const value18 = dependencies[6];
      const imported12 = metroRequire(value18);
      const get_colorAttribute5 = imported12.colorAttribute;
      value13.trackColorForFalse = get_colorAttribute5;
      const value19 = dependencies[6];
      const imported13 = metroRequire(value19);
      const get_colorAttribute6 = imported13.colorAttribute;
      value13.trackColorForTrue = get_colorAttribute6;
      const value20 = dependencies[6];
      const imported14 = metroRequire(value20);
      const get_ConditionallyIgnoredEventHandlers = imported14.ConditionallyIgnoredEventHandlers;
      const value21 = {onChange: true};
      const value22 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported14, [value21]);
      H.spread(value13, value22);
      value9.validAttributes = value13;
      exports.__INTERNAL_VIEW_CONFIG = value9;
      scope[2] = value9;
      const get_get = get_NativeComponentRegistry.get;
      const value23 = make5431(scope);
      const value24 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RCTSwitch", value23]);
      exports.default = value24;
      const value25 = {setValue: null};
      value25.setValue = make5432(scope);
      exports.Commands = value25;
      return void 0;
    }, env);
  }

  // F5431
  function make5431(env) {
    return H.capture(function fn5431() {
      return env[2];
    }, env);
  }

  // F5432 · setValue
  function make5432(env) {
    return H.capture(function setValue(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "setValue", value5]);
      return void 0;
    }, env);
  }

  return make423(void 0);
};
