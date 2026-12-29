// Metro 1275 · useShellCompact
module.exports = function(H) {
  // F1276
  function make1276(env) {
    return H.capture(function module1275(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ShellCompactProvider = void 0;
      exports.useShellCompact = make9794(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const get_createContext = imported.createContext;
      const value3 = get_createContext(true);
      scope[1] = value3;
      const get_Provider = value3.Provider;
      exports.ShellCompactProvider = get_Provider;
      return void 0;
    }, env);
  }

  // F9794 · useShellCompact
  function make9794(env) {
    return H.capture(function useShellCompact() {
      const value = env[0];
      const get_useContext = value.useContext;
      const value2 = env[1];
      return get_useContext(value2);
    }, env);
  }

  return make1276(void 0);
};
