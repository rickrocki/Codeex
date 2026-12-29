// Metro 247 · AssetRegistry
module.exports = function(H) {
  // F248
  function make248(env) {
    return H.capture(function module247(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AssetRegistry = void 0;
      const value2 = [];
      scope[0] = value2;
      const value3 = {registerAsset: null, getAssetByID: null};
      value3.registerAsset = make4630(scope);
      value3.getAssetByID = make4631(scope);
      exports.AssetRegistry = value3;
      return void 0;
    }, env);
  }

  // F4630 · registerAsset
  function make4630(env) {
    return H.capture(function registerAsset(arg1) {
      const value = env[0];
      const get_push = value.push;
      return Reflect.apply(get_push, value, [arg1]);
    }, env);
  }

  // F4631 · getAssetByID
  function make4631(env) {
    return H.capture(function getAssetByID(arg1) {
      const value = env[0];
      const value2 = arg1 - 1;
      return value[value2];
    }, env);
  }

  return make248(void 0);
};
