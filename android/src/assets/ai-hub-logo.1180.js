// Metro 1180 · ai-hub-logo
module.exports = function(H) {
  // F1181
  function make1181(env) {
    return H.capture(function module1180(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/assets", width: 384, height: 384, scales: null, hash: "9b3866b7edbb45b85e852792689564c2", name: "ai-hub-logo", type: "png"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make1181(void 0);
};
