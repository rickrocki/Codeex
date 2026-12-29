// Metro 1126 · translate
module.exports = function(H) {
  // F1127
  function make1127(env) {
    return H.capture(function module1126(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.t = make8351(scope);
      return void 0;
    }, env);
  }

  // F8351 · t
  function make8351(env) {
    return H.capture(function t(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_getLanguage = value8.getLanguage;
      const value9 = get_getLanguage();
      return get_translate(get_MESSAGES, value9, arg1, arg2);
    }, env);
  }

  return make1127(void 0);
};
