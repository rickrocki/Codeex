// Metro 497 · compilerRuntimeProduction
module.exports = function(H) {
  // F498
  function make498(env) {
    return H.capture(function module497(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const value = dependencies[0];
      const imported = metroRequire(value);
      const get___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USER = imported.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
      scope[0] = get___CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USER;
      const value2 = make5635(scope);
      exports.c = value2;
      return void 0;
    }, env);
  }

  // F5635
  function make5635(env) {
    return H.capture(function fn5635(arg1) {
      "use strict";
      const value = env[0];
      const get_H = value.H;
      const get_useMemoCache = get_H.useMemoCache;
      return Reflect.apply(get_useMemoCache, get_H, [arg1]);
    }, env);
  }

  return make498(void 0);
};
