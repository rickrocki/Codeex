// Metro 2093 · modelgo
module.exports = function(H) {
  // F2094
  function make2094(env) {
    return H.capture(function module2093(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/assets", width: 96, height: 96, scales: null, hash: "89c87778b0ecbdaab4152c70414b4b7d", name: "modelgo", type: "png"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make2094(void 0);
};
