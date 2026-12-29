// Metro 957 · SVG_TEXT_PROPERTIES_CONFIG
module.exports = function(H) {
  // F958
  function make958(env) {
    return H.capture(function module957(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SVG_TEXT_PROPERTIES_CONFIG = void 0;
      const value2 = {};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_SVG_COMMON_PROPERTIES_CONFIG = imported.SVG_COMMON_PROPERTIES_CONFIG;
      H.spread(value2, get_SVG_COMMON_PROPERTIES_CONFIG);
      const value4 = {process: null};
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const get_processNumberArray = imported2.processNumberArray;
      value4.process = get_processNumberArray;
      H.own(value2, "x", value4);
      const value6 = {process: null};
      const value7 = dependencies[1];
      const imported3 = metroRequire(value7);
      const get_processNumberArray2 = imported3.processNumberArray;
      value6.process = get_processNumberArray2;
      H.own(value2, "y", value6);
      const value8 = {process: null};
      const value9 = dependencies[1];
      const imported4 = metroRequire(value9);
      const get_processNumberArray3 = imported4.processNumberArray;
      value8.process = get_processNumberArray3;
      H.own(value2, "dx", value8);
      const value10 = {process: null};
      const value11 = dependencies[1];
      const imported5 = metroRequire(value11);
      const get_processNumberArray4 = imported5.processNumberArray;
      value10.process = get_processNumberArray4;
      H.own(value2, "dy", value10);
      const value12 = {process: null};
      const value13 = dependencies[1];
      const imported6 = metroRequire(value13);
      const get_processNumberArray5 = imported6.processNumberArray;
      value12.process = get_processNumberArray5;
      H.own(value2, "rotate", value12);
      H.own(value2, "lengthAdjust", false);
      H.own(value2, "textLength", false);
      H.own(value2, "children", false);
      H.own(value2, "inlineSize", false);
      H.own(value2, "alignmentBaseline", false);
      H.own(value2, "baselineShift", false);
      H.own(value2, "verticalAlign", false);
      H.own(value2, "fontData", false);
      H.own(value2, "fontFeatureSettings", false);
      H.own(value2, "font", false);
      H.own(value2, "fontStyle", false);
      H.own(value2, "fontVariant", false);
      H.own(value2, "fontWeight", false);
      H.own(value2, "fontStretch", false);
      H.own(value2, "fontSize", false);
      H.own(value2, "fontFamily", false);
      H.own(value2, "textAnchor", false);
      H.own(value2, "textDecoration", false);
      H.own(value2, "letterSpacing", false);
      H.own(value2, "wordSpacing", false);
      H.own(value2, "kerning", false);
      H.own(value2, "fontVariantLigatures", false);
      H.own(value2, "fontVariationSettings", false);
      exports.SVG_TEXT_PROPERTIES_CONFIG = value2;
      return void 0;
    }, env);
  }

  return make958(void 0);
};
