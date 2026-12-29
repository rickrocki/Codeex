// Metro 1820 · deviceIconKind
module.exports = function(H) {
  // F1821
  function make1821(env) {
    return H.capture(function module1820(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deviceIconKind = make12668(void 0);
      exports.platformLabel = make12667(void 0);
      return void 0;
    }, env);
  }

  // F12667 · platformLabel
  function make12667(env) {
    return H.capture(function platformLabel(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r1 = {darwin: "macOS", win32: "Windows", linux: "Linux"};
      r1 = r1[r2];
      if (!(r1)) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F12668 · deviceIconKind
  function make12668(env) {
    return H.capture(function deviceIconKind(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "darwin";
      if (!(r0 === r1)) {
        r0 = "win32";
        if (!(r0 === r1)) {
          r0 = "linux";
          if (!(r0 === r1)) {
            r1 = "generic";
            return r1;
          }
          return r0;
        }
        r0 = "windows";
        return r0;
      }
      r0 = "apple";
      return r0;
    }, env);
  }

  return make1821(void 0);
};
