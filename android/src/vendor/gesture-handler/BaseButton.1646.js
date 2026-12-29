// Metro 1646 · BaseButton
module.exports = function(H) {
  // F1647
  function make1647(env) {
    return H.capture(function module1646(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make11624(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "BaseButton", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11625(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "BorderlessButton", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make11626(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "FlatList", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make11627(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "GestureDetector", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make11628(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "GestureDetectorType", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make11629(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "GestureStateManager", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make11630(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "InterceptingGestureDetector", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make11631(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "Pressable", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make11632(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "RawButton", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make11633(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "RectButton", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make11634(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "RefreshControl", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make11635(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "ScrollView", value13]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make11636(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "Switch", value14]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make11637(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "TextInput", value15]);
      const global_Object16 = H.globalValue("Object");
      const get_defineProperty16 = global_Object16.defineProperty;
      const value16 = {enumerable: true, get: null};
      value16.get = make11638(scope);
      Reflect.apply(get_defineProperty16, global_Object16, [exports, "Touchable", value16]);
      const global_Object17 = H.globalValue("Object");
      const get_defineProperty17 = global_Object17.defineProperty;
      const value17 = {enumerable: true, get: null};
      value17.get = make11639(scope);
      Reflect.apply(get_defineProperty17, global_Object17, [exports, "VirtualGestureDetector", value17]);
      const global_Object18 = H.globalValue("Object");
      const get_defineProperty18 = global_Object18.defineProperty;
      const value18 = {enumerable: true, get: null};
      value18.get = make11640(scope);
      Reflect.apply(get_defineProperty18, global_Object18, [exports, "useCompetingGestures", value18]);
      const global_Object19 = H.globalValue("Object");
      const get_defineProperty19 = global_Object19.defineProperty;
      const value19 = {enumerable: true, get: null};
      value19.get = make11641(scope);
      Reflect.apply(get_defineProperty19, global_Object19, [exports, "useExclusiveGestures", value19]);
      const global_Object20 = H.globalValue("Object");
      const get_defineProperty20 = global_Object20.defineProperty;
      const value20 = {enumerable: true, get: null};
      value20.get = make11642(scope);
      Reflect.apply(get_defineProperty20, global_Object20, [exports, "useFlingGesture", value20]);
      const global_Object21 = H.globalValue("Object");
      const get_defineProperty21 = global_Object21.defineProperty;
      const value21 = {enumerable: true, get: null};
      value21.get = make11643(scope);
      Reflect.apply(get_defineProperty21, global_Object21, [exports, "useHoverGesture", value21]);
      const global_Object22 = H.globalValue("Object");
      const get_defineProperty22 = global_Object22.defineProperty;
      const value22 = {enumerable: true, get: null};
      value22.get = make11644(scope);
      Reflect.apply(get_defineProperty22, global_Object22, [exports, "useLongPressGesture", value22]);
      const global_Object23 = H.globalValue("Object");
      const get_defineProperty23 = global_Object23.defineProperty;
      const value23 = {enumerable: true, get: null};
      value23.get = make11645(scope);
      Reflect.apply(get_defineProperty23, global_Object23, [exports, "useManualGesture", value23]);
      const global_Object24 = H.globalValue("Object");
      const get_defineProperty24 = global_Object24.defineProperty;
      const value24 = {enumerable: true, get: null};
      value24.get = make11646(scope);
      Reflect.apply(get_defineProperty24, global_Object24, [exports, "useNativeGesture", value24]);
      const global_Object25 = H.globalValue("Object");
      const get_defineProperty25 = global_Object25.defineProperty;
      const value25 = {enumerable: true, get: null};
      value25.get = make11647(scope);
      Reflect.apply(get_defineProperty25, global_Object25, [exports, "usePanGesture", value25]);
      const global_Object26 = H.globalValue("Object");
      const get_defineProperty26 = global_Object26.defineProperty;
      const value26 = {enumerable: true, get: null};
      value26.get = make11648(scope);
      Reflect.apply(get_defineProperty26, global_Object26, [exports, "usePinchGesture", value26]);
      const global_Object27 = H.globalValue("Object");
      const get_defineProperty27 = global_Object27.defineProperty;
      const value27 = {enumerable: true, get: null};
      value27.get = make11649(scope);
      Reflect.apply(get_defineProperty27, global_Object27, [exports, "useRotationGesture", value27]);
      const global_Object28 = H.globalValue("Object");
      const get_defineProperty28 = global_Object28.defineProperty;
      const value28 = {enumerable: true, get: null};
      value28.get = make11650(scope);
      Reflect.apply(get_defineProperty28, global_Object28, [exports, "useSimultaneousGestures", value28]);
      const global_Object29 = H.globalValue("Object");
      const get_defineProperty29 = global_Object29.defineProperty;
      const value29 = {enumerable: true, get: null};
      value29.get = make11651(scope);
      Reflect.apply(get_defineProperty29, global_Object29, [exports, "useTapGesture", value29]);
      return void 0;
    }, env);
  }

  // F11624 · get
  function make11624(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.BaseButton;
    }, env);
  }

  // F11625 · get
  function make11625(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.BorderlessButton;
    }, env);
  }

  // F11626 · get
  function make11626(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.FlatList;
    }, env);
  }

  // F11627 · get
  function make11627(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.GestureDetector;
    }, env);
  }

  // F11628 · get
  function make11628(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.GestureDetectorType;
    }, env);
  }

  // F11629 · get
  function make11629(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.GestureStateManager;
    }, env);
  }

  // F11630 · get
  function make11630(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.InterceptingGestureDetector;
    }, env);
  }

  // F11631 · get
  function make11631(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.Pressable;
    }, env);
  }

  // F11632 · get
  function make11632(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.RawButton;
    }, env);
  }

  // F11633 · get
  function make11633(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.RectButton;
    }, env);
  }

  // F11634 · get
  function make11634(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.RefreshControl;
    }, env);
  }

  // F11635 · get
  function make11635(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.ScrollView;
    }, env);
  }

  // F11636 · get
  function make11636(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.Switch;
    }, env);
  }

  // F11637 · get
  function make11637(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.TextInput;
    }, env);
  }

  // F11638 · get
  function make11638(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.Touchable;
    }, env);
  }

  // F11639 · get
  function make11639(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.VirtualGestureDetector;
    }, env);
  }

  // F11640 · get
  function make11640(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useCompetingGestures;
    }, env);
  }

  // F11641 · get
  function make11641(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useExclusiveGestures;
    }, env);
  }

  // F11642 · get
  function make11642(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useFlingGesture;
    }, env);
  }

  // F11643 · get
  function make11643(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useHoverGesture;
    }, env);
  }

  // F11644 · get
  function make11644(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useLongPressGesture;
    }, env);
  }

  // F11645 · get
  function make11645(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useManualGesture;
    }, env);
  }

  // F11646 · get
  function make11646(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useNativeGesture;
    }, env);
  }

  // F11647 · get
  function make11647(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.usePanGesture;
    }, env);
  }

  // F11648 · get
  function make11648(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.usePinchGesture;
    }, env);
  }

  // F11649 · get
  function make11649(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useRotationGesture;
    }, env);
  }

  // F11650 · get
  function make11650(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useSimultaneousGestures;
    }, env);
  }

  // F11651 · get
  function make11651(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.useTapGesture;
    }, env);
  }

  return make1647(void 0);
};
