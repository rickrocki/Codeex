// Metro 1419 · NativePreviewView
module.exports = function(H) {
  // F1420
  function make1420(env) {
    return H.capture(function module1419(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NativePreviewView = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_getHostComponent = imported.getHostComponent;
      const value3 = make10007(scope);
      const value4 = get_getHostComponent("PreviewView", value3);
      exports.NativePreviewView = value4;
      return void 0;
    }, env);
  }

  // F10007
  function make10007(env) {
    return H.capture(function fn10007() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      return value(value3);
    }, env);
  }

  return make1420(void 0);
};
