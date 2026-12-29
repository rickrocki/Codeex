// Metro 1415 · CommonDynamicRanges
module.exports = function(H) {
  // F1416
  function make1416(env) {
    return H.capture(function module1415(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CommonDynamicRanges = void 0;
      const value2 = {ANY_SDR: null, ANY_HDR: null};
      const value3 = {bitDepth: "sdr-8-bit", colorSpace: "srgb", colorRange: "full"};
      value2.ANY_SDR = value3;
      const value4 = {bitDepth: "hdr-10-bit", colorSpace: "hlg-bt2020", colorRange: "full"};
      value2.ANY_HDR = value4;
      exports.CommonDynamicRanges = value2;
      return void 0;
    }, env);
  }

  return make1416(void 0);
};
