// Metro 1181 · AssetRegistry
module.exports = function(H) {
  // F1182
  function make1182(env) {
    return H.capture(function module1181(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const value = {registerAsset: null, getAssetByID: null};
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_AssetRegistry = imported.AssetRegistry;
      const get_registerAsset = get_AssetRegistry.registerAsset;
      value.registerAsset = get_registerAsset;
      const value3 = dependencies[0];
      const imported2 = metroRequire(value3);
      const get_AssetRegistry2 = imported2.AssetRegistry;
      const get_getAssetByID = get_AssetRegistry2.getAssetByID;
      value.getAssetByID = get_getAssetByID;
      moduleRecord.exports = value;
      return void 0;
    }, env);
  }

  return make1182(void 0);
};
