// Metro 1335 · CommonResolutions
module.exports = function(H) {
  // F1336
  function make1336(env) {
    return H.capture(function module1335(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CommonResolutions = void 0;
      const value2 = {VGA_16_9: null, VGA_4_3: null, HD_16_9: null, HD_4_3: null, FHD_16_9: null, FHD_4_3: null, QHD_16_9: null, QHD_4_3: null, UHD_16_9: null, UHD_4_3: null, "8k_16_9": null, "8k_4_3": null, LOWEST_16_9: null, LOWEST_4_3: null, HIGHEST_16_9: null, HIGHEST_4_3: null};
      const value3 = {width: 480, height: 854};
      value2.VGA_16_9 = value3;
      const value4 = {width: 480, height: 640};
      value2.VGA_4_3 = value4;
      const value5 = {width: 720, height: 1280};
      value2.HD_16_9 = value5;
      const value6 = {width: 768, height: 1024};
      value2.HD_4_3 = value6;
      const value7 = {width: 1080, height: 1920};
      value2.FHD_16_9 = value7;
      const value8 = {width: 1440, height: 1920};
      value2.FHD_4_3 = value8;
      const value9 = {width: 1440, height: 2560};
      value2.QHD_16_9 = value9;
      const value10 = {width: 1944, height: 2592};
      value2.QHD_4_3 = value10;
      const value11 = {width: 2160, height: 3840};
      value2.UHD_16_9 = value11;
      const value12 = {width: 3024, height: 4032};
      value2.UHD_4_3 = value12;
      const value13 = {width: 4536, height: 8064};
      value2["8k_16_9"] = value13;
      const value14 = {width: 6048, height: 8064};
      value2["8k_4_3"] = value14;
      const value15 = {width: 9, height: 16};
      value2.LOWEST_16_9 = value15;
      const value16 = {width: 3, height: 4};
      value2.LOWEST_4_3 = value16;
      const value17 = {width: 9000, height: 16000};
      value2.HIGHEST_16_9 = value17;
      const value18 = {width: 30000, height: 40000};
      value2.HIGHEST_4_3 = value18;
      exports.CommonResolutions = value2;
      return void 0;
    }, env);
  }

  return make1336(void 0);
};
