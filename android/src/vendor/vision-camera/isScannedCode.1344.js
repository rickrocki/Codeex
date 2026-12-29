// Metro 1344 · isScannedCode
module.exports = function(H) {
  // F1345
  function make1345(env) {
    return H.capture(function module1344(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isScannedCode = make10003(void 0);
      exports.isScannedFace = make10004(void 0);
      return void 0;
    }, env);
  }

  // F10003 · isScannedCode
  function make10003(env) {
    return H.capture(function isScannedCode(arg1) {
      return "value" in arg1;
    }, env);
  }

  // F10004 · isScannedFace
  function make10004(env) {
    return H.capture(function isScannedFace(arg1) {
      return "faceID" in arg1;
    }, env);
  }

  return make1345(void 0);
};
