// Metro 647 · DynamicColorIOS
module.exports = function(H) {
  // F648
  function make648(env) {
    return H.capture(function module647(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make6162(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "DynamicColorIOS", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make6163(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "PlatformColor", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make6164(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "processAspectRatio", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make6165(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "processBackgroundImage", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make6166(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "processBoxShadow", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make6167(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "processColor", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make6168(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "processColorNumber", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make6169(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "processColorsInProps", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make6170(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "processFilter", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make6171(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "processFontWeight", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make6172(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "processGap", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make6173(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "processInset", value13]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make6174(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "processInsetBlock", value14]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make6175(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "processInsetInline", value15]);
      const global_Object16 = H.globalValue("Object");
      const get_defineProperty16 = global_Object16.defineProperty;
      const value16 = {enumerable: true, get: null};
      value16.get = make6176(scope);
      Reflect.apply(get_defineProperty16, global_Object16, [exports, "processObjectFit", value16]);
      const global_Object17 = H.globalValue("Object");
      const get_defineProperty17 = global_Object17.defineProperty;
      const value17 = {enumerable: true, get: null};
      value17.get = make6177(scope);
      Reflect.apply(get_defineProperty17, global_Object17, [exports, "processTransform", value17]);
      const global_Object18 = H.globalValue("Object");
      const get_defineProperty18 = global_Object18.defineProperty;
      const value18 = {enumerable: true, get: null};
      value18.get = make6178(scope);
      Reflect.apply(get_defineProperty18, global_Object18, [exports, "processTransformOrigin", value18]);
      const global_Object19 = H.globalValue("Object");
      const get_defineProperty19 = global_Object19.defineProperty;
      const value19 = {enumerable: true, get: null};
      value19.get = make6179(scope);
      Reflect.apply(get_defineProperty19, global_Object19, [exports, "processVerticalAlign", value19]);
      return void 0;
    }, env);
  }

  // F6162 · get
  function make6162(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.DynamicColorIOS;
    }, env);
  }

  // F6163 · get
  function make6163(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.PlatformColor;
    }, env);
  }

  // F6164 · get
  function make6164(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.processAspectRatio;
    }, env);
  }

  // F6165 · get
  function make6165(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.processBackgroundImage;
    }, env);
  }

  // F6166 · get
  function make6166(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.processBoxShadow;
    }, env);
  }

  // F6167 · get
  function make6167(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.processColor;
    }, env);
  }

  // F6168 · get
  function make6168(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.processColorNumber;
    }, env);
  }

  // F6169 · get
  function make6169(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.processColorsInProps;
    }, env);
  }

  // F6170 · get
  function make6170(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.processFilter;
    }, env);
  }

  // F6171 · get
  function make6171(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.processFontWeight;
    }, env);
  }

  // F6172 · get
  function make6172(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.processGap;
    }, env);
  }

  // F6173 · get
  function make6173(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.processInset;
    }, env);
  }

  // F6174 · get
  function make6174(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.processInsetBlock;
    }, env);
  }

  // F6175 · get
  function make6175(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.processInsetInline;
    }, env);
  }

  // F6176 · get
  function make6176(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.processObjectFit;
    }, env);
  }

  // F6177 · get
  function make6177(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.processTransform;
    }, env);
  }

  // F6178 · get
  function make6178(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.processTransformOrigin;
    }, env);
  }

  // F6179 · get
  function make6179(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.processVerticalAlign;
    }, env);
  }

  return make648(void 0);
};
