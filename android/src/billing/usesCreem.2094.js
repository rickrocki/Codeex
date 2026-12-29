// Metro 2094 · usesCreem
module.exports = function(H) {
  // F2095
  function make2095(env) {
    return H.capture(function module2094(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isPaidMode = make14673(scope);
      exports.usesCreem = make14674(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      return void 0;
    }, env);
  }

  // F14673 · isPaidMode
  function make14673(env) {
    return H.capture(function isPaidMode() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_paidModeOf = value4.paidModeOf;
      const value5 = {platform: null, channel: null, language: null};
      const value6 = value2[2];
      const value7 = value(value6);
      const get_runtimePlatform = value7.runtimePlatform;
      const value8 = get_runtimePlatform("android");
      value5.platform = value8;
      const value9 = value2[3];
      const value10 = value(value9);
      const get_buildChannel = value10.buildChannel;
      const value11 = get_buildChannel();
      value5.channel = value11;
      const value12 = value2[4];
      const value13 = value(value12);
      const get_getLanguage = value13.getLanguage;
      const value14 = get_getLanguage();
      value5.language = value14;
      return get_paidModeOf(value5);
    }, env);
  }

  // F14674 · usesCreem
  function make14674(env) {
    return H.capture(function usesCreem() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_runtimePlatform = value4.runtimePlatform;
      const value5 = get_runtimePlatform("android");
      return value5 === "android";
    }, env);
  }

  return make2095(void 0);
};
