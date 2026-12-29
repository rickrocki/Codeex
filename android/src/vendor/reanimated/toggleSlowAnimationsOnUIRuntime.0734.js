// Metro 734 · toggleSlowAnimationsOnUIRuntime
module.exports = function(H) {
  // F735
  function make735(env) {
    return H.capture(function module734(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.toggleSlowAnimationsOnUIRuntime = make6621(scope);
      return void 0;
    }, env);
  }

  // F6621 · toggleSlowAnimationsOnUIRuntime
  function make6621(env) {
    return H.capture(function toggleSlowAnimationsOnUIRuntime() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_WorkletsModule = value4.WorkletsModule;
      const get_toggleSlowAnimationsOnUIRuntime = get_WorkletsModule.toggleSlowAnimationsOnUIRuntime;
      return Reflect.apply(get_toggleSlowAnimationsOnUIRuntime, get_WorkletsModule, []);
    }, env);
  }

  return make735(void 0);
};
