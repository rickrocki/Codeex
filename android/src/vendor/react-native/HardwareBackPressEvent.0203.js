// Metro 203 · HardwareBackPressEvent
module.exports = function(H) {
  // F204
  function make204(env) {
    return H.capture(function module203(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HardwareBackPressEvent = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_default2 = value4.default;
      const value5 = H.derived(make4456(scope), get_default2);
      scope[0] = value5;
      exports.HardwareBackPressEvent = value5;
      return void 0;
    }, env);
  }

  // F4456 · HardwareBackPressEvent
  function make4456(env) {
    return H.capture(function HardwareBackPressEvent(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[0];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, ["hardwareBackPress", arg1], get_target);
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  return make204(void 0);
};
