// Metro 1657 · EMPTY_WHITE_LIST
module.exports = function(H) {
  // F1658
  function make1658(env) {
    return H.capture(function module1657(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make11681(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "EMPTY_WHITE_LIST", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11682(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "HandlerCallbacks", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make11683(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "NativeWrapperProps", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make11684(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "PropsToFilter", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make11685(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "PropsWhiteLists", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make11686(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "allowedNativeProps", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make11687(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "bindSharedValues", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make11688(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "checkMappingForChangeProperties", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make11689(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "containsDuplicates", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make11690(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "flattenAndFilterEvent", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make11691(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "getChangeEventCalculator", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make11692(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "hasWorkletEventHandlers", value13]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make11693(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "isComposedGesture", value14]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make11694(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "isEventForHandlerWithTag", value15]);
      const global_Object16 = H.globalValue("Object");
      const get_defineProperty16 = global_Object16.defineProperty;
      const value16 = {enumerable: true, get: null};
      value16.get = make11695(scope);
      Reflect.apply(get_defineProperty16, global_Object16, [exports, "isNativeAnimatedEvent", value16]);
      const global_Object17 = H.globalValue("Object");
      const get_defineProperty17 = global_Object17.defineProperty;
      const value17 = {enumerable: true, get: null};
      value17.get = make11696(scope);
      Reflect.apply(get_defineProperty17, global_Object17, [exports, "maybeExtractNativeEvent", value17]);
      const global_Object18 = H.globalValue("Object");
      const get_defineProperty18 = global_Object18.defineProperty;
      const value18 = {enumerable: true, get: null};
      value18.get = make11697(scope);
      Reflect.apply(get_defineProperty18, global_Object18, [exports, "maybeUnpackValue", value18]);
      const global_Object19 = H.globalValue("Object");
      const get_defineProperty19 = global_Object19.defineProperty;
      const value19 = {enumerable: true, get: null};
      value19.get = make11698(scope);
      Reflect.apply(get_defineProperty19, global_Object19, [exports, "prepareConfigForNativeSide", value19]);
      const global_Object20 = H.globalValue("Object");
      const get_defineProperty20 = global_Object20.defineProperty;
      const value20 = {enumerable: true, get: null};
      value20.get = make11699(scope);
      Reflect.apply(get_defineProperty20, global_Object20, [exports, "prepareRelations", value20]);
      const global_Object21 = H.globalValue("Object");
      const get_defineProperty21 = global_Object21.defineProperty;
      const value21 = {enumerable: true, get: null};
      value21.get = make11700(scope);
      Reflect.apply(get_defineProperty21, global_Object21, [exports, "runCallback", value21]);
      const global_Object22 = H.globalValue("Object");
      const get_defineProperty22 = global_Object22.defineProperty;
      const value22 = {enumerable: true, get: null};
      value22.get = make11701(scope);
      Reflect.apply(get_defineProperty22, global_Object22, [exports, "shouldHandleTouchEvents", value22]);
      const global_Object23 = H.globalValue("Object");
      const get_defineProperty23 = global_Object23.defineProperty;
      const value23 = {enumerable: true, get: null};
      value23.get = make11702(scope);
      Reflect.apply(get_defineProperty23, global_Object23, [exports, "splitSingleOffset", value23]);
      const global_Object24 = H.globalValue("Object");
      const get_defineProperty24 = global_Object24.defineProperty;
      const value24 = {enumerable: true, get: null};
      value24.get = make11703(scope);
      Reflect.apply(get_defineProperty24, global_Object24, [exports, "touchEventTypeToCallbackType", value24]);
      const global_Object25 = H.globalValue("Object");
      const get_defineProperty25 = global_Object25.defineProperty;
      const value25 = {enumerable: true, get: null};
      value25.get = make11704(scope);
      Reflect.apply(get_defineProperty25, global_Object25, [exports, "unbindSharedValues", value25]);
      const global_Object26 = H.globalValue("Object");
      const get_defineProperty26 = global_Object26.defineProperty;
      const value26 = {enumerable: true, get: null};
      value26.get = make11705(scope);
      Reflect.apply(get_defineProperty26, global_Object26, [exports, "useClonedAndRemappedConfig", value26]);
      const global_Object27 = H.globalValue("Object");
      const get_defineProperty27 = global_Object27.defineProperty;
      const value27 = {enumerable: true, get: null};
      value27.get = make11706(scope);
      Reflect.apply(get_defineProperty27, global_Object27, [exports, "useMemoizedGestureCallbacks", value27]);
      return void 0;
    }, env);
  }

  // F11681 · get
  function make11681(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.EMPTY_WHITE_LIST;
    }, env);
  }

  // F11682 · get
  function make11682(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.HandlerCallbacks;
    }, env);
  }

  // F11683 · get
  function make11683(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.NativeWrapperProps;
    }, env);
  }

  // F11684 · get
  function make11684(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.PropsToFilter;
    }, env);
  }

  // F11685 · get
  function make11685(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.PropsWhiteLists;
    }, env);
  }

  // F11686 · get
  function make11686(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.allowedNativeProps;
    }, env);
  }

  // F11687 · get
  function make11687(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.bindSharedValues;
    }, env);
  }

  // F11688 · get
  function make11688(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.checkMappingForChangeProperties;
    }, env);
  }

  // F11689 · get
  function make11689(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.containsDuplicates;
    }, env);
  }

  // F11690 · get
  function make11690(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.flattenAndFilterEvent;
    }, env);
  }

  // F11691 · get
  function make11691(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.getChangeEventCalculator;
    }, env);
  }

  // F11692 · get
  function make11692(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.hasWorkletEventHandlers;
    }, env);
  }

  // F11693 · get
  function make11693(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.isComposedGesture;
    }, env);
  }

  // F11694 · get
  function make11694(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.isEventForHandlerWithTag;
    }, env);
  }

  // F11695 · get
  function make11695(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.isNativeAnimatedEvent;
    }, env);
  }

  // F11696 · get
  function make11696(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.maybeExtractNativeEvent;
    }, env);
  }

  // F11697 · get
  function make11697(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.maybeUnpackValue;
    }, env);
  }

  // F11698 · get
  function make11698(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.prepareConfigForNativeSide;
    }, env);
  }

  // F11699 · get
  function make11699(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.prepareRelations;
    }, env);
  }

  // F11700 · get
  function make11700(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.runCallback;
    }, env);
  }

  // F11701 · get
  function make11701(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.shouldHandleTouchEvents;
    }, env);
  }

  // F11702 · get
  function make11702(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.splitSingleOffset;
    }, env);
  }

  // F11703 · get
  function make11703(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.touchEventTypeToCallbackType;
    }, env);
  }

  // F11704 · get
  function make11704(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.unbindSharedValues;
    }, env);
  }

  // F11705 · get
  function make11705(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.useClonedAndRemappedConfig;
    }, env);
  }

  // F11706 · get
  function make11706(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.useMemoizedGestureCallbacks;
    }, env);
  }

  return make1658(void 0);
};
