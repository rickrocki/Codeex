// Metro 1182 · ai-hub-logo-dark
module.exports = function(H) {
  // F1183
  function make1183(env) {
    return H.capture(function module1182(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/assets", width: 384, height: 384, scales: null, hash: "2238ed3bbd967720c382eba880ac9676", name: "ai-hub-logo-dark", type: "png"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make1183(void 0);
};
