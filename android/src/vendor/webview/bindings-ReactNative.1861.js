// Metro 1861 · bindings-ReactNative
module.exports = function(H) {
  // F1862
  function make1862(env) {
    return H.capture(function module1861(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value3 = {container: null, loadingOrErrorView: null, loadingProgressBar: null, errorText: null, errorTextTitle: null, webView: null, flexStart: null, colorRed: null};
      const value4 = {flex: 1, overflow: "hidden"};
      value3.container = value4;
      const value5 = {position: "absolute", flex: 1, justifyContent: "center", alignItems: "center", height: "100%", width: "100%", backgroundColor: "white"};
      value3.loadingOrErrorView = value5;
      const value6 = {height: 20};
      value3.loadingProgressBar = value6;
      const value7 = {fontSize: 14, textAlign: "center", marginBottom: 2};
      value3.errorText = value7;
      const value8 = {fontSize: 15, fontWeight: "500", marginBottom: 10};
      value3.errorTextTitle = value8;
      const value9 = {backgroundColor: "#ffffff"};
      value3.webView = value9;
      const value10 = {alignSelf: "flex-start"};
      value3.flexStart = value10;
      const value11 = {color: "red"};
      value3.colorRed = value11;
      const value12 = Reflect.apply(get_create, get_StyleSheet, [value3]);
      exports.default = value12;
      return void 0;
    }, env);
  }

  return make1862(void 0);
};
