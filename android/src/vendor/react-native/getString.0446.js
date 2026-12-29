// Metro 446 · getString
module.exports = function(H) {
  // F447
  function make447(env) {
    return H.capture(function module446(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = {getString: null, setString: null};
      value5.getString = make5469(scope);
      value5.setString = make5470(scope);
      exports.default = value5;
      return void 0;
    }, env);
  }

  // F5469 · getString
  function make5469(env) {
    return H.capture(function getString() {
      const value = env[0];
      const get_default = value.default;
      const get_getString = get_default.getString;
      return Reflect.apply(get_getString, get_default, []);
    }, env);
  }

  // F5470 · setString
  function make5470(env) {
    return H.capture(function setString(arg1) {
      const value = env[0];
      const get_default = value.default;
      const get_setString = get_default.setString;
      Reflect.apply(get_setString, get_default, [arg1]);
      return void 0;
    }, env);
  }

  return make447(void 0);
};
