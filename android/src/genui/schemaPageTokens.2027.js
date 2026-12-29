// Metro 2027 · schemaPageTokens
module.exports = function(H) {
  // F2028
  function make2028(env) {
    return H.capture(function module2027(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.schemaPageTokens = make14354(void 0);
      return void 0;
    }, env);
  }

  // F14354 · schemaPageTokens
  function make14354(env) {
    return H.capture(function schemaPageTokens(arg1, arg2) {
      const value = {background: null, text: null, textSecondary: null, border: null, mode: null};
      const get_cardBg = arg1.cardBg;
      value.background = get_cardBg;
      const get_text = arg1.text;
      value.text = get_text;
      const get_textSecondary = arg1.textSecondary;
      value.textSecondary = get_textSecondary;
      const get_border = arg1.border;
      value.border = get_border;
      value.mode = arg2;
      return value;
    }, env);
  }

  return make2028(void 0);
};
