// Metro 1732 · aliyun-flow
module.exports = function(H) {
  // F1733
  function make1733(env) {
    return H.capture(function module1732(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get_registerAsset = imported.registerAsset;
      const value2 = {__packager_asset: true, httpServerLocation: "/assets/src/assets/network-setup", width: 1920, height: 819, scales: null, hash: "775aff992e649345efb93fa45b21de34", name: "aliyun-flow", type: "jpg"};
      const value3 = [1];
      value2.scales = value3;
      const value4 = Reflect.apply(get_registerAsset, imported, [value2]);
      moduleRecord.exports = value4;
      return void 0;
    }, env);
  }

  return make1733(void 0);
};
