// Metro 93 · codegenNativeCommands
module.exports = function(H) {
  // F94
  function make94(env) {
    return H.capture(function module93(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make3929(scope);
      return void 0;
    }, env);
  }

  // F3929 · codegenNativeCommands
  function make3929(env) {
    return H.capture(function codegenNativeCommands(arg1) {
      const scope = H.scope(env);
      const value = {};
      scope[0] = value;
      const get_supportedCommands = arg1.supportedCommands;
      const get_forEach = get_supportedCommands.forEach;
      const value2 = make19367(scope);
      Reflect.apply(get_forEach, get_supportedCommands, [value2]);
      return value;
    }, env);
  }

  // F19367
  function make19367(env) {
    return H.capture(function fn19367(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const value = env[0];
      const value2 = make30440(scope);
      value[arg1] = value2;
      return void 0;
    }, env);
  }

  // F30440
  function make30440(env) {
    return H.capture(function fn30440(arg1) {
      const value = H.rest(arguments, 1);
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_dispatchCommand = value5.dispatchCommand;
      const value6 = env[0];
      Reflect.apply(get_dispatchCommand, value5, [arg1, value6, value]);
      return void 0;
    }, env);
  }

  return make94(void 0);
};
