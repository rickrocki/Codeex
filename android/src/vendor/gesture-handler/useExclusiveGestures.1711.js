// Metro 1711 · useExclusiveGestures
module.exports = function(H) {
  // F1712
  function make1712(env) {
    return H.capture(function module1711(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useExclusiveGestures = make11788(scope);
      return void 0;
    }, env);
  }

  // F11788 · useExclusiveGestures
  function make11788(env) {
    return H.capture(function useExclusiveGestures() {
      const value = H.rest(arguments, 0);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_useComposedGesture = value5.useComposedGesture;
      const value6 = value3[1];
      const value7 = value2(value6);
      const get_ComposedGestureName = value7.ComposedGestureName;
      const get_Exclusive = get_ComposedGestureName.Exclusive;
      const value8 = [];
      value8[0] = get_Exclusive;
      H.append(value8, value, 1);
      const value9 = Reflect.apply(get_useComposedGesture, void 0, value8);
      const value10 = value3[1];
      const value11 = value2(value10);
      const get_ComposedGestureName2 = value11.ComposedGestureName;
      const get_Exclusive2 = get_ComposedGestureName2.Exclusive;
      value9.type = get_Exclusive2;
      return value9;
    }, env);
  }

  return make1712(void 0);
};
