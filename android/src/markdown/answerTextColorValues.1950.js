// Metro 1950 · answerTextColorValues
module.exports = function(H) {
  // F1951
  function make1951(env) {
    return H.capture(function module1950(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.answerTextColorValues = void 0;
      const value2 = {nearBlack: null, darkGray: null, warmBrown: null, blueGray: null, darkGreen: null};
      const value3 = {light: "#1c1c1e", dark: "#f5f5f7"};
      value2.nearBlack = value3;
      const value4 = {light: "#3a3a3c", dark: "#d8d8dc"};
      value2.darkGray = value4;
      const value5 = {light: "#6b4a30", dark: "#e8c39e"};
      value2.warmBrown = value5;
      const value6 = {light: "#334155", dark: "#c3d4e8"};
      value2.blueGray = value6;
      const value7 = {light: "#24543c", dark: "#a8dcc0"};
      value2.darkGreen = value7;
      exports.answerTextColorValues = value2;
      return void 0;
    }, env);
  }

  return make1951(void 0);
};
