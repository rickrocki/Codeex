// Metro 1434 · useBarcodeScannerOutput
module.exports = function(H) {
  // F1435
  function make1435(env) {
    return H.capture(function module1434(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useBarcodeScannerOutput = make10024(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F10024 · useBarcodeScannerOutput
  function make10024(env) {
    return H.capture(function useBarcodeScannerOutput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(env);
      r3 = arg1;
      r5 = r3.barcodeFormats;
      r1[0] = r5;
      r4 = r3.outputResolution;
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "preview";
      }
      r2 = env;
      r1[1] = r4;
      r7 = r3.onBarcodeScanned;
      r6 = r3.onError;
      r1[2] = r0;
      r1[3] = r0;
      r2 = r2[2];
      r3 = r2.useRef;
      r3 = Reflect.apply(r3, r0, [r7]);
      r1[2] = r3;
      r3.current = r7;
      r3 = r2.useRef;
      r3 = Reflect.apply(r3, r0, [r6]);
      r1[3] = r3;
      r3.current = r6;
      r3 = r2.useMemo;
      r2 = [];
      r2[0] = r5;
      r2[1] = r4;
      r1 = make22466(r1);
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r1;
    }, env);
  }

  // F22466
  function make22466(env) {
    return H.capture(function fn22466() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_createBarcodeScannerOutput = value4.createBarcodeScannerOutput;
      const value5 = {barcodeFormats: null, outputResolution: null, onBarcodeScanned: null, onError: null};
      const value6 = env[0];
      value5.barcodeFormats = value6;
      const value7 = env[1];
      value5.outputResolution = value7;
      value5.onBarcodeScanned = make31635(env);
      value5.onError = make31636(env);
      return get_createBarcodeScannerOutput(value5);
    }, env);
  }

  // F31635 · onBarcodeScanned
  function make31635(env) {
    return H.capture(function onBarcodeScanned(arg1) {
      const value = env[2];
      const get_current = value.current;
      Reflect.apply(get_current, value, [arg1]);
      return void 0;
    }, env);
  }

  // F31636 · onError
  function make31636(env) {
    return H.capture(function onError(arg1) {
      const value = env[3];
      const get_current = value.current;
      Reflect.apply(get_current, value, [arg1]);
      return void 0;
    }, env);
  }

  return make1435(void 0);
};
