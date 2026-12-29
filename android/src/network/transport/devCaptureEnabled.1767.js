// Metro 1767 · devCaptureEnabled
module.exports = function(H) {
  // F1768
  function make1768(env) {
    return H.capture(function module1767(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.devCaptureEnabled = make12198(scope);
      exports.noteDevCapture = make12197(scope);
      scope[0] = false;
      return void 0;
    }, env);
  }

  // F12197 · noteDevCapture
  function make12197(env) {
    return H.capture(function noteDevCapture(arg1) {
      env[0] = arg1;
      return void 0;
    }, env);
  }

  // F12198 · devCaptureEnabled
  function make12198(env) {
    return H.capture(function devCaptureEnabled() {
      return env[0];
    }, env);
  }

  return make1768(void 0);
};
