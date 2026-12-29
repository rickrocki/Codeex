// Metro 1728 · server-pitch
module.exports = function(H) {
  // F1729
  function make1729(env) {
    return H.capture(function module1728(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/src/assets/network-setup", width: 1774, height: 887, scales: null, hash: "2150af4f9280f969567d2662db26b2f9", name: "server-pitch", type: "jpg"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make1729(void 0);
};
