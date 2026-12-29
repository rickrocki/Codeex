// Metro 1433 · useBarcodeScanner
module.exports = function(H) {
  // F1434
  function make1434(env) {
    return H.capture(function module1433(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useBarcodeScanner = make10023(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F10023 · useBarcodeScanner
  function make10023(env) {
    return H.capture(function useBarcodeScanner(arg1) {
      const scope = H.scope(env);
      const get_barcodeFormats = arg1.barcodeFormats;
      scope[0] = get_barcodeFormats;
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      value2[0] = get_barcodeFormats;
      const value3 = make22465(scope);
      return get_useMemo(value3, value2);
    }, env);
  }

  // F22465
  function make22465(env) {
    return H.capture(function fn22465() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_createBarcodeScanner = value4.createBarcodeScanner;
      const value5 = {barcodeFormats: null};
      const value6 = env[0];
      value5.barcodeFormats = value6;
      return get_createBarcodeScanner(value5);
    }, env);
  }

  return make1434(void 0);
};
