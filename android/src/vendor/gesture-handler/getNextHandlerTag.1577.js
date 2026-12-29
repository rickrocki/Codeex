// Metro 1577 · getNextHandlerTag
module.exports = function(H) {
  // F1578
  function make1578(env) {
    return H.capture(function module1577(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getNextHandlerTag = make11416(scope);
      scope[0] = 1;
      return void 0;
    }, env);
  }

  // F11416 · getNextHandlerTag
  function make11416(env) {
    return H.capture(function getNextHandlerTag() {
      const value = env[0];
      const value2 = H.numeric(value);
      const value3 = H.inc(value2);
      env[0] = value3;
      return value2;
    }, env);
  }

  return make1578(void 0);
};
