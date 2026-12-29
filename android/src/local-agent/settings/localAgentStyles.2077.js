// Metro 2077 · localAgentStyles
module.exports = function(H) {
  // F2078
  function make2078(env) {
    return H.capture(function module2077(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.localAgentStyles = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value3 = {card: null, groupTitle: null, pressedDim: null, outlineButton: null, outlineButtonText: null};
      const value4 = {borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 14, paddingVertical: 2};
      value3.card = value4;
      const value5 = {fontSize: 13, lineHeight: 18, marginTop: 18, marginBottom: 8, marginLeft: 4};
      value3.groupTitle = value5;
      const value6 = {opacity: 0.7};
      value3.pressedDim = value6;
      const value7 = {borderWidth: null, borderRadius: 10, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 8};
      const get_StyleSheet2 = imported.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value7.borderWidth = get_hairlineWidth;
      value3.outlineButton = value7;
      const value8 = {fontSize: 13, lineHeight: 18, fontWeight: "600"};
      value3.outlineButtonText = value8;
      const value9 = Reflect.apply(get_create, get_StyleSheet, [value3]);
      exports.localAgentStyles = value9;
      return void 0;
    }, env);
  }

  return make2078(void 0);
};
