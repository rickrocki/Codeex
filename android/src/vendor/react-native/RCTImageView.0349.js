// Metro 349 · RCTImageView
module.exports = function(H) {
  // F350
  function make350(env) {
    return H.capture(function module349(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.Commands = void 0;
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      const value8 = dependencies[2];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      Reflect.apply(get_default3, imported5, [imported6]);
      const get_default4 = value7.default;
      const value10 = {supportedCommands: null};
      const value11 = ["setIsVisible_EXPERIMENTAL"];
      value10.supportedCommands = value11;
      const value12 = get_default4(value10);
      exports.Commands = value12;
      const value13 = {uiViewClassName: "RCTImageView", bubblingEventTypes: null, directEventTypes: null, validAttributes: null};
      const value14 = {};
      value13.bubblingEventTypes = value14;
      const value15 = {topLoadStart: null, topProgress: null, topError: null, topLoad: null, topLoadEnd: null};
      const value16 = {registrationName: "onLoadStart"};
      value15.topLoadStart = value16;
      const value17 = {registrationName: "onProgress"};
      value15.topProgress = value17;
      const value18 = {registrationName: "onError"};
      value15.topError = value18;
      const value19 = {registrationName: "onLoad"};
      value15.topLoad = value19;
      const value20 = {registrationName: "onLoadEnd"};
      value15.topLoadEnd = value20;
      value13.directEventTypes = value15;
      const value21 = {blurRadius: true, defaultSource: true, internal_analyticTag: true, resizeMethod: true, resizeMode: true, resizeMultiplier: true, tintColor: null, borderBottomLeftRadius: true, borderTopLeftRadius: true, src: true, source: true, borderRadius: true, headers: true, shouldNotifyLoadEvents: true, overlayColor: null, borderColor: null, accessible: true, progressiveRenderingEnabled: true, fadeDuration: true, borderBottomRightRadius: true, borderTopRightRadius: true, loadingIndicatorSrc: true};
      const value22 = dependencies[5];
      const imported7 = metroRequire(value22);
      const get_colorAttribute = imported7.colorAttribute;
      value21.tintColor = get_colorAttribute;
      const value23 = dependencies[5];
      const imported8 = metroRequire(value23);
      const get_colorAttribute2 = imported8.colorAttribute;
      value21.overlayColor = get_colorAttribute2;
      const value24 = dependencies[5];
      const imported9 = metroRequire(value24);
      const get_colorAttribute3 = imported9.colorAttribute;
      value21.borderColor = get_colorAttribute3;
      value13.validAttributes = value21;
      exports.__INTERNAL_VIEW_CONFIG = value13;
      scope[0] = value13;
      const get_get = value4.get;
      const value25 = make5259(scope);
      const value26 = Reflect.apply(get_get, value4, ["RCTImageView", value25]);
      exports.default = value26;
      return void 0;
    }, env);
  }

  // F5259
  function make5259(env) {
    return H.capture(function fn5259() {
      return env[0];
    }, env);
  }

  return make350(void 0);
};
