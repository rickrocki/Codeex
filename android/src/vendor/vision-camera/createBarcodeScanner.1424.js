// Metro 1424 · createBarcodeScanner
module.exports = function(H) {
  // F1425
  function make1425(env) {
    return H.capture(function module1424(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createBarcodeScanner = make10021(scope);
      exports.createBarcodeScannerOutput = make10022(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_NitroModules = imported.NitroModules;
      const get_createHybridObject = get_NitroModules.createHybridObject;
      const value3 = Reflect.apply(get_createHybridObject, get_NitroModules, ["BarcodeScannerFactory"]);
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F10021 · createBarcodeScanner
  function make10021(env) {
    return H.capture(function createBarcodeScanner(arg1) {
      const value = env[0];
      const get_createBarcodeScanner = value.createBarcodeScanner;
      return Reflect.apply(get_createBarcodeScanner, value, [arg1]);
    }, env);
  }

  // F10022 · createBarcodeScannerOutput
  function make10022(env) {
    return H.capture(function createBarcodeScannerOutput(arg1) {
      const value = env[0];
      const get_createBarcodeScannerOutput = value.createBarcodeScannerOutput;
      return Reflect.apply(get_createBarcodeScannerOutput, value, [arg1]);
    }, env);
  }

  return make1425(void 0);
};
