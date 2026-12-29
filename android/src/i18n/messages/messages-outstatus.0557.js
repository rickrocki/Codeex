// Metro 557 · messages-outstatus
module.exports = function(H) {
  // F558
  function make558(env) {
    return H.capture(function module557(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MESSAGES = void 0;
      exports.PREFIXES = void 0;
      const value2 = ["outstatus."];
      exports.PREFIXES = value2;
      const value3 = {"zh-Hans": null, "zh-Hant": null, en: null, ja: null, ko: null, de: null, es: null, fr: null, pt: null, ru: null, tr: null};
      const value4 = {};
      value3["zh-Hans"] = value4;
      const value5 = {};
      value3["zh-Hant"] = value5;
      const value6 = {};
      value3.en = value6;
      const value7 = {};
      value3.ja = value7;
      const value8 = {};
      value3.ko = value8;
      const value9 = {};
      value3.de = value9;
      const value10 = {};
      value3.es = value10;
      const value11 = {};
      value3.fr = value11;
      const value12 = {};
      value3.pt = value12;
      const value13 = {};
      value3.ru = value13;
      const value14 = {};
      value3.tr = value14;
      exports.MESSAGES = value3;
      return void 0;
    }, env);
  }

  return make558(void 0);
};
