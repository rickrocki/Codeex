// Metro 2132 · localAgentText
module.exports = function(H) {
  // F2133
  function make2133(env) {
    return H.capture(function module2132(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.localAgentText = make14996(scope);
      exports.setLocalAgentText = make14995(scope);
      exports.sourceLocalAgentText = void 0;
      const fn_sourceLocalAgentText = make14997(scope);
      exports.sourceLocalAgentText = fn_sourceLocalAgentText;
      scope[2] = fn_sourceLocalAgentText;
      return void 0;
    }, env);
  }

  // F14995 · setLocalAgentText
  function make14995(env) {
    return H.capture(function setLocalAgentText(arg1) {
      env[2] = arg1;
      return void 0;
    }, env);
  }

  // F14996 · localAgentText
  function make14996(env) {
    return H.capture(function localAgentText() {
      return env[2];
    }, env);
  }

  // F14997 · sourceLocalAgentText
  function make14997(env) {
    return H.capture(function sourceLocalAgentText(arg1, arg2) {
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
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  return make2133(void 0);
};
