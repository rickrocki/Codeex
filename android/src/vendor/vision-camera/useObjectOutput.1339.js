// Metro 1339 · useObjectOutput
module.exports = function(H) {
  // F1340
  function make1340(env) {
    return H.capture(function module1339(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useObjectOutput = make9995(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9995 · useObjectOutput
  function make9995(env) {
    return H.capture(function useObjectOutput(arg1) {
      const scope = H.scope(env);
      const get_types = arg1.types;
      scope[0] = get_types;
      const get_onObjectsScanned = arg1.onObjectsScanned;
      scope[1] = get_onObjectsScanned;
      scope[2] = void 0;
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      value2[0] = get_types;
      const value3 = make22443(scope);
      const value4 = get_useMemo(value3, value2);
      scope[2] = value4;
      const get_useEffect = value.useEffect;
      const value5 = [];
      value5[0] = value4;
      value5[1] = get_onObjectsScanned;
      const value6 = make22444(scope);
      get_useEffect(value6, value5);
      return value4;
    }, env);
  }

  // F22443
  function make22443(env) {
    return H.capture(function fn22443() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_createObjectOutput = get_VisionCamera.createObjectOutput;
      const value5 = {enabledObjectTypes: null};
      const value6 = env[0];
      value5.enabledObjectTypes = value6;
      return Reflect.apply(get_createObjectOutput, get_VisionCamera, [value5]);
    }, env);
  }

  // F22444
  function make22444(env) {
    return H.capture(function fn22444() {
      const value = env[2];
      const get_setOnObjectsScannedCallback = value.setOnObjectsScannedCallback;
      const value2 = env[1];
      Reflect.apply(get_setOnObjectsScannedCallback, value, [value2]);
      return void 0;
    }, env);
  }

  return make1340(void 0);
};
