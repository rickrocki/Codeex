// Metro 1179 · bundledBrandLogo
module.exports = function(H) {
  // F1180
  function make1180(env) {
    return H.capture(function module1179(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OTA_LOGO_ASSET = void 0;
      exports.OTA_LOGO_ASSET_DARK = void 0;
      exports.bundledBrandLogo = make8970(scope);
      exports.otaBrandLogoPath = make8971(scope);
      exports.OTA_LOGO_ASSET = "drawable-mdpi/assets_aihublogo.png";
      scope[0] = "drawable-mdpi/assets_aihublogo.png";
      exports.OTA_LOGO_ASSET_DARK = "drawable-mdpi/assets_aihublogodark.png";
      scope[1] = "drawable-mdpi/assets_aihublogodark.png";
      const value2 = {light: null, dark: null};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      value2.light = imported;
      const value4 = dependencies[1];
      const imported2 = metroRequire(value4);
      value2.dark = imported2;
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F8970 · bundledBrandLogo
  function make8970(env) {
    return H.capture(function bundledBrandLogo(arg1) {
      const value = env[2];
      return value[arg1];
    }, env);
  }

  // F8971 · otaBrandLogoPath
  function make8971(env) {
    return H.capture(function otaBrandLogoPath(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = "dark";
      r0 = arg1;
      if (!(r0 === r2)) {
        r0 = r1[0];
      } else {
        r0 = r1[1];
      }
      return r0;
    }, env);
  }

  return make1180(void 0);
};
