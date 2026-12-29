// Metro 2092 · infistar
module.exports = function(H) {
  // F2093
  function make2093(env) {
    return H.capture(function module2092(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/assets", width: 256, height: 256, scales: null, hash: "7421836cdcd6f4d3c77e225112c0f29b", name: "infistar", type: "png"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make2093(void 0);
};
