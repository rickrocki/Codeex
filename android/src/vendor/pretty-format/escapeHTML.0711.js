// Metro 711 · escapeHTML
module.exports = function(H) {
  // F712
  function make712(env) {
    return H.capture(function module711(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make6548(void 0);
      return void 0;
    }, env);
  }

  // F6548 · escapeHTML
  function make6548(env) {
    return H.capture(function escapeHTML(arg1) {
      "use strict";
      const get_replace = arg1.replace;
      const value = new RegExp("<", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, "&lt;"]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp(">", "g");
      return Reflect.apply(get_replace2, value2, [value3, "&gt;"]);
    }, env);
  }

  return make712(void 0);
};
