// Metro 1731 · network-plans
module.exports = function(H) {
  // F1732
  function make1732(env) {
    return H.capture(function module1731(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/src/assets/network-setup", width: 2172, height: 724, scales: null, hash: "074ab570eed4db857e4b27b098c9fa41", name: "network-plans", type: "jpg"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make1732(void 0);
};
