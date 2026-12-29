// Metro 1712 · useSimultaneousGestures
module.exports = function(H) {
  // F1713
  function make1713(env) {
    return H.capture(function module1712(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useSimultaneousGestures = make11789(scope);
      return void 0;
    }, env);
  }

  // F11789 · useSimultaneousGestures
  function make11789(env) {
    return H.capture(function useSimultaneousGestures() {
      const value = H.rest(arguments, 0);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_useComposedGesture = value5.useComposedGesture;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_ComposedGestureName = value7.ComposedGestureName;
      const get_Simultaneous = get_ComposedGestureName.Simultaneous;
      const value8 = [];
      value8[0] = get_Simultaneous;
      H.append(value8, value, 1);
      return Reflect.apply(get_useComposedGesture, void 0, value8);
    }, env);
  }

  return make1713(void 0);
};
