// Metro 1729 · server-spec
module.exports = function(H) {
  // F1730
  function make1730(env) {
    return H.capture(function module1729(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/src/assets/network-setup", width: 1438, height: 253, scales: null, hash: "d5a787bb36f15d998b93e5e5a75fe0e1", name: "server-spec", type: "jpg"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make1730(void 0);
};
