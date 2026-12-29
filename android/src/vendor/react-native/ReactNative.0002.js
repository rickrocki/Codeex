// Metro 2 · ReactNative
module.exports = function(H) {
  // F3
  function make3(env) {
    return H.capture(function module2(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const value = {};
      const fn_getActivityIndicator = make3065(scope);
      H.accessors(value, "ActivityIndicator", fn_getActivityIndicator, void 0, true);
      const fn_getButton = make3066(scope);
      H.accessors(value, "Button", fn_getButton, void 0, true);
      const fn_getDrawerLayoutAndroid = make3067(scope);
      H.accessors(value, "DrawerLayoutAndroid", fn_getDrawerLayoutAndroid, void 0, true);
      const fn_getEventEmitter = make3068(scope);
      H.accessors(value, "EventEmitter", fn_getEventEmitter, void 0, true);
      const fn_getFlatList = make3069(scope);
      H.accessors(value, "FlatList", fn_getFlatList, void 0, true);
      const fn_getImage = make3070(scope);
      H.accessors(value, "Image", fn_getImage, void 0, true);
      const fn_getImageBackground = make3071(scope);
      H.accessors(value, "ImageBackground", fn_getImageBackground, void 0, true);
      const fn_getInputAccessoryView = make3072(scope);
      H.accessors(value, "InputAccessoryView", fn_getInputAccessoryView, void 0, true);
      const fn_getKeyboardAvoidingView = make3073(scope);
      H.accessors(value, "KeyboardAvoidingView", fn_getKeyboardAvoidingView, void 0, true);
      const fn_getexperimental_LayoutConformance = make3074(scope);
      H.accessors(value, "experimental_LayoutConformance", fn_getexperimental_LayoutConformance, void 0, true);
      const fn_getModal = make3075(scope);
      H.accessors(value, "Modal", fn_getModal, void 0, true);
      const fn_getunstable_NativeText = make3076(scope);
      H.accessors(value, "unstable_NativeText", fn_getunstable_NativeText, void 0, true);
      const fn_getunstable_NativeView = make3077(scope);
      H.accessors(value, "unstable_NativeView", fn_getunstable_NativeView, void 0, true);
      const fn_getPressable = make3078(scope);
      H.accessors(value, "Pressable", fn_getPressable, void 0, true);
      const fn_getProgressBarAndroid = make3079(scope);
      H.accessors(value, "ProgressBarAndroid", fn_getProgressBarAndroid, void 0, true);
      const fn_getRefreshControl = make3080(scope);
      H.accessors(value, "RefreshControl", fn_getRefreshControl, void 0, true);
      const fn_getSafeAreaView = make3081(scope);
      H.accessors(value, "SafeAreaView", fn_getSafeAreaView, void 0, true);
      const fn_getScrollView = make3082(scope);
      H.accessors(value, "ScrollView", fn_getScrollView, void 0, true);
      const fn_getSectionList = make3083(scope);
      H.accessors(value, "SectionList", fn_getSectionList, void 0, true);
      const fn_getStatusBar = make3084(scope);
      H.accessors(value, "StatusBar", fn_getStatusBar, void 0, true);
      const fn_getSwitch = make3085(scope);
      H.accessors(value, "Switch", fn_getSwitch, void 0, true);
      const fn_getText = make3086(scope);
      H.accessors(value, "Text", fn_getText, void 0, true);
      const fn_getunstable_TextAncestorContext = make3087(scope);
      H.accessors(value, "unstable_TextAncestorContext", fn_getunstable_TextAncestorContext, void 0, true);
      const fn_getTextInput = make3088(scope);
      H.accessors(value, "TextInput", fn_getTextInput, void 0, true);
      const fn_getTouchableHighlight = make3089(scope);
      H.accessors(value, "TouchableHighlight", fn_getTouchableHighlight, void 0, true);
      const fn_getTouchableNativeFeedback = make3090(scope);
      H.accessors(value, "TouchableNativeFeedback", fn_getTouchableNativeFeedback, void 0, true);
      const fn_getTouchableOpacity = make3091(scope);
      H.accessors(value, "TouchableOpacity", fn_getTouchableOpacity, void 0, true);
      const fn_getTouchableWithoutFeedback = make3092(scope);
      H.accessors(value, "TouchableWithoutFeedback", fn_getTouchableWithoutFeedback, void 0, true);
      const fn_getView = make3093(scope);
      H.accessors(value, "View", fn_getView, void 0, true);
      const fn_getVirtualizedList = make3094(scope);
      H.accessors(value, "VirtualizedList", fn_getVirtualizedList, void 0, true);
      const fn_getVirtualizedSectionList = make3095(scope);
      H.accessors(value, "VirtualizedSectionList", fn_getVirtualizedSectionList, void 0, true);
      const fn_getunstable_VirtualView = make3096(scope);
      H.accessors(value, "unstable_VirtualView", fn_getunstable_VirtualView, void 0, true);
      const fn_getunstable_VirtualArray = make3097(scope);
      H.accessors(value, "unstable_VirtualArray", fn_getunstable_VirtualArray, void 0, true);
      const fn_getunstable_createVirtualCollectionView = make3098(scope);
      H.accessors(value, "unstable_createVirtualCollectionView", fn_getunstable_createVirtualCollectionView, void 0, true);
      const fn_getunstable_VirtualColumn = make3099(scope);
      H.accessors(value, "unstable_VirtualColumn", fn_getunstable_VirtualColumn, void 0, true);
      const fn_getunstable_VirtualColumnGenerator = make3100(scope);
      H.accessors(value, "unstable_VirtualColumnGenerator", fn_getunstable_VirtualColumnGenerator, void 0, true);
      const fn_getunstable_VirtualRow = make3101(scope);
      H.accessors(value, "unstable_VirtualRow", fn_getunstable_VirtualRow, void 0, true);
      const fn_getunstable_DEFAULT_INITIAL_NUM_TO_RENDER = make3102(scope);
      H.accessors(value, "unstable_DEFAULT_INITIAL_NUM_TO_RENDER", fn_getunstable_DEFAULT_INITIAL_NUM_TO_RENDER, void 0, true);
      const fn_getAccessibilityInfo = make3103(scope);
      H.accessors(value, "AccessibilityInfo", fn_getAccessibilityInfo, void 0, true);
      const fn_getActionSheetIOS = make3104(scope);
      H.accessors(value, "ActionSheetIOS", fn_getActionSheetIOS, void 0, true);
      const fn_getAlert = make3105(scope);
      H.accessors(value, "Alert", fn_getAlert, void 0, true);
      const fn_getAnimated = make3106(scope);
      H.accessors(value, "Animated", fn_getAnimated, void 0, true);
      const fn_getAppearance = make3107(scope);
      H.accessors(value, "Appearance", fn_getAppearance, void 0, true);
      const fn_getAppRegistry = make3108(scope);
      H.accessors(value, "AppRegistry", fn_getAppRegistry, void 0, true);
      const fn_getAppState = make3109(scope);
      H.accessors(value, "AppState", fn_getAppState, void 0, true);
      const fn_getAssetRegistry = make3110(scope);
      H.accessors(value, "AssetRegistry", fn_getAssetRegistry, void 0, true);
      const fn_getBackHandler = make3111(scope);
      H.accessors(value, "BackHandler", fn_getBackHandler, void 0, true);
      const fn_getClipboard = make3112(scope);
      H.accessors(value, "Clipboard", fn_getClipboard, void 0, true);
      const fn_getcodegenNativeCommands = make3113(scope);
      H.accessors(value, "codegenNativeCommands", fn_getcodegenNativeCommands, void 0, true);
      const fn_getcodegenNativeComponent = make3114(scope);
      H.accessors(value, "codegenNativeComponent", fn_getcodegenNativeComponent, void 0, true);
      const fn_getDeviceEventEmitter = make3115(scope);
      H.accessors(value, "DeviceEventEmitter", fn_getDeviceEventEmitter, void 0, true);
      const fn_getDeviceInfo = make3116(scope);
      H.accessors(value, "DeviceInfo", fn_getDeviceInfo, void 0, true);
      const fn_getDevMenu = make3117(scope);
      H.accessors(value, "DevMenu", fn_getDevMenu, void 0, true);
      const fn_getDevSettings = make3118(scope);
      H.accessors(value, "DevSettings", fn_getDevSettings, void 0, true);
      const fn_getDimensions = make3119(scope);
      H.accessors(value, "Dimensions", fn_getDimensions, void 0, true);
      const fn_getDynamicColorIOS = make3120(scope);
      H.accessors(value, "DynamicColorIOS", fn_getDynamicColorIOS, void 0, true);
      const fn_getEasing = make3121(scope);
      H.accessors(value, "Easing", fn_getEasing, void 0, true);
      const fn_getfindNodeHandle = make3122(scope);
      H.accessors(value, "findNodeHandle", fn_getfindNodeHandle, void 0, true);
      const fn_getI18nManager = make3123(scope);
      H.accessors(value, "I18nManager", fn_getI18nManager, void 0, true);
      const fn_getKeyboard = make3124(scope);
      H.accessors(value, "Keyboard", fn_getKeyboard, void 0, true);
      const fn_getLayoutAnimation = make3125(scope);
      H.accessors(value, "LayoutAnimation", fn_getLayoutAnimation, void 0, true);
      const fn_getLinking = make3126(scope);
      H.accessors(value, "Linking", fn_getLinking, void 0, true);
      const fn_getLogBox = make3127(scope);
      H.accessors(value, "LogBox", fn_getLogBox, void 0, true);
      const fn_getNativeAppEventEmitter = make3128(scope);
      H.accessors(value, "NativeAppEventEmitter", fn_getNativeAppEventEmitter, void 0, true);
      const fn_getNativeComponentRegistry = make3129(scope);
      H.accessors(value, "NativeComponentRegistry", fn_getNativeComponentRegistry, void 0, true);
      const fn_getNativeEventEmitter = make3130(scope);
      H.accessors(value, "NativeEventEmitter", fn_getNativeEventEmitter, void 0, true);
      const fn_getNativeModules = make3131(scope);
      H.accessors(value, "NativeModules", fn_getNativeModules, void 0, true);
      const fn_getNetworking = make3132(scope);
      H.accessors(value, "Networking", fn_getNetworking, void 0, true);
      const fn_getPanResponder = make3133(scope);
      H.accessors(value, "PanResponder", fn_getPanResponder, void 0, true);
      const fn_getPermissionsAndroid = make3134(scope);
      H.accessors(value, "PermissionsAndroid", fn_getPermissionsAndroid, void 0, true);
      const fn_getPixelRatio = make3135(scope);
      H.accessors(value, "PixelRatio", fn_getPixelRatio, void 0, true);
      const fn_getPlatform = make3136(scope);
      H.accessors(value, "Platform", fn_getPlatform, void 0, true);
      const fn_getPlatformColor = make3137(scope);
      H.accessors(value, "PlatformColor", fn_getPlatformColor, void 0, true);
      const fn_getPushNotificationIOS = make3138(scope);
      H.accessors(value, "PushNotificationIOS", fn_getPushNotificationIOS, void 0, true);
      const fn_getprocessColor = make3139(scope);
      H.accessors(value, "processColor", fn_getprocessColor, void 0, true);
      const fn_getregisterCallableModule = make3140(scope);
      H.accessors(value, "registerCallableModule", fn_getregisterCallableModule, void 0, true);
      const fn_getrequireNativeComponent = make3141(scope);
      H.accessors(value, "requireNativeComponent", fn_getrequireNativeComponent, void 0, true);
      const fn_getReactNativeVersion = make3142(scope);
      H.accessors(value, "ReactNativeVersion", fn_getReactNativeVersion, void 0, true);
      const fn_getRootTagContext = make3143(scope);
      H.accessors(value, "RootTagContext", fn_getRootTagContext, void 0, true);
      const fn_getSettings = make3144(scope);
      H.accessors(value, "Settings", fn_getSettings, void 0, true);
      const fn_getShare = make3145(scope);
      H.accessors(value, "Share", fn_getShare, void 0, true);
      const fn_getStyleSheet = make3146(scope);
      H.accessors(value, "StyleSheet", fn_getStyleSheet, void 0, true);
      const fn_getSystrace = make3147(scope);
      H.accessors(value, "Systrace", fn_getSystrace, void 0, true);
      const fn_getToastAndroid = make3148(scope);
      H.accessors(value, "ToastAndroid", fn_getToastAndroid, void 0, true);
      const fn_getTurboModuleRegistry = make3149(scope);
      H.accessors(value, "TurboModuleRegistry", fn_getTurboModuleRegistry, void 0, true);
      const fn_getUIManager = make3150(scope);
      H.accessors(value, "UIManager", fn_getUIManager, void 0, true);
      const fn_unstable_batchedUpdates = make3151(void 0);
      H.own(value, "unstable_batchedUpdates", fn_unstable_batchedUpdates);
      const fn_getuseAnimatedValue = make3152(scope);
      H.accessors(value, "useAnimatedValue", fn_getuseAnimatedValue, void 0, true);
      const fn_getuseAnimatedValueXY = make3153(scope);
      H.accessors(value, "useAnimatedValueXY", fn_getuseAnimatedValueXY, void 0, true);
      const fn_getuseAnimatedColor = make3154(scope);
      H.accessors(value, "useAnimatedColor", fn_getuseAnimatedColor, void 0, true);
      const fn_getuseAppState = make3155(scope);
      H.accessors(value, "useAppState", fn_getuseAppState, void 0, true);
      const fn_getuseColorScheme = make3156(scope);
      H.accessors(value, "useColorScheme", fn_getuseColorScheme, void 0, true);
      const fn_getusePressability = make3157(scope);
      H.accessors(value, "usePressability", fn_getusePressability, void 0, true);
      const fn_getuseVerticalBarEdgeIOS = make3158(scope);
      H.accessors(value, "useVerticalBarEdgeIOS", fn_getuseVerticalBarEdgeIOS, void 0, true);
      const fn_getuseWindowDimensions = make3159(scope);
      H.accessors(value, "useWindowDimensions", fn_getuseWindowDimensions, void 0, true);
      const fn_getUTFSequence = make3160(scope);
      H.accessors(value, "UTFSequence", fn_getUTFSequence, void 0, true);
      const fn_getVibration = make3161(scope);
      H.accessors(value, "Vibration", fn_getVibration, void 0, true);
      const fn_getVirtualViewMode = make3162(scope);
      H.accessors(value, "VirtualViewMode", fn_getVirtualViewMode, void 0, true);
      moduleRecord.exports = value;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const get_exports = moduleRecord.exports;
      const value2 = {configurable: true, get: null};
      value2.get = make3163(scope);
      Reflect.apply(get_defineProperty, global_Object, [get_exports, "Touchable", value2]);
      return void 0;
    }, env);
  }

  // F3065 · get ActivityIndicator
  function make3065(env) {
    return H.capture(function fn3065() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3066 · get Button
  function make3066(env) {
    return H.capture(function fn3066() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3067 · get DrawerLayoutAndroid
  function make3067(env) {
    return H.capture(function fn3067() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_default = value4.default;
      Reflect.apply(get_default, value4, ["drawer-layout-android-deprecated", "DrawerLayoutAndroid is deprecated and will be removed in a future release. Use 'react-native-drawer-layout' instead. See https://reactnavigation.org/docs/drawer-layout/"]);
      const value5 = value2[3];
      const value6 = value(value5);
      return value6.default;
    }, env);
  }

  // F3068 · get EventEmitter
  function make3068(env) {
    return H.capture(function fn3068() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3069 · get FlatList
  function make3069(env) {
    return H.capture(function fn3069() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3070 · get Image
  function make3070(env) {
    return H.capture(function fn3070() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3071 · get ImageBackground
  function make3071(env) {
    return H.capture(function fn3071() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_default = value4.default;
      Reflect.apply(get_default, value4, ["image-background-deprecated", "ImageBackground is deprecated and will be removed in a future release. Use a View with an absolutely positioned Image instead. See https://reactnative.dev/docs/imagebackground"]);
      const value5 = value2[7];
      const value6 = value(value5);
      return value6.default;
    }, env);
  }

  // F3072 · get InputAccessoryView
  function make3072(env) {
    return H.capture(function fn3072() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_default = value4.default;
      Reflect.apply(get_default, value4, ["input-accessory-view-deprecated", "InputAccessoryView is deprecated and will be removed in a future release."]);
      const value5 = value2[8];
      const value6 = value(value5);
      return value6.default;
    }, env);
  }

  // F3073 · get KeyboardAvoidingView
  function make3073(env) {
    return H.capture(function fn3073() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3074 · get experimental_LayoutConformance
  function make3074(env) {
    return H.capture(function fn3074() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3075 · get Modal
  function make3075(env) {
    return H.capture(function fn3075() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3076 · get unstable_NativeText
  function make3076(env) {
    return H.capture(function fn3076() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      return value4.NativeText;
    }, env);
  }

  // F3077 · get unstable_NativeView
  function make3077(env) {
    return H.capture(function fn3077() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3078 · get Pressable
  function make3078(env) {
    return H.capture(function fn3078() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3079 · get ProgressBarAndroid
  function make3079(env) {
    return H.capture(function fn3079() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_default = value4.default;
      Reflect.apply(get_default, value4, ["progress-bar-android-moved", "ProgressBarAndroid has been extracted from react-native core and will be removed in a future release. It can now be installed and imported from '@react-native-community/progress-bar-android' instead of 'react-native'. See https://github.com/react-native-progress-view/progress-bar-android"]);
      const value5 = value2[15];
      const value6 = value(value5);
      return value6.default;
    }, env);
  }

  // F3080 · get RefreshControl
  function make3080(env) {
    return H.capture(function fn3080() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[16];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3081 · get SafeAreaView
  function make3081(env) {
    return H.capture(function fn3081() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_default = value4.default;
      Reflect.apply(get_default, value4, ["safe-area-view-deprecated", "SafeAreaView has been deprecated and will be removed in a future release. Please use 'react-native-safe-area-context' instead. See https://github.com/AppAndFlow/react-native-safe-area-context"]);
      const value5 = value2[17];
      const value6 = value(value5);
      return value6.default;
    }, env);
  }

  // F3082 · get ScrollView
  function make3082(env) {
    return H.capture(function fn3082() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[18];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3083 · get SectionList
  function make3083(env) {
    return H.capture(function fn3083() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[19];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3084 · get StatusBar
  function make3084(env) {
    return H.capture(function fn3084() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[20];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3085 · get Switch
  function make3085(env) {
    return H.capture(function fn3085() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[21];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3086 · get Text
  function make3086(env) {
    return H.capture(function fn3086() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[22];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3087 · get unstable_TextAncestorContext
  function make3087(env) {
    return H.capture(function fn3087() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[23];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3088 · get TextInput
  function make3088(env) {
    return H.capture(function fn3088() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[24];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3089 · get TouchableHighlight
  function make3089(env) {
    return H.capture(function fn3089() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[25];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3090 · get TouchableNativeFeedback
  function make3090(env) {
    return H.capture(function fn3090() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[26];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3091 · get TouchableOpacity
  function make3091(env) {
    return H.capture(function fn3091() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[27];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3092 · get TouchableWithoutFeedback
  function make3092(env) {
    return H.capture(function fn3092() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[28];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3093 · get View
  function make3093(env) {
    return H.capture(function fn3093() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[29];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3094 · get VirtualizedList
  function make3094(env) {
    return H.capture(function fn3094() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[30];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3095 · get VirtualizedSectionList
  function make3095(env) {
    return H.capture(function fn3095() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[31];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3096 · get unstable_VirtualView
  function make3096(env) {
    return H.capture(function fn3096() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[32];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3097 · get unstable_VirtualArray
  function make3097(env) {
    return H.capture(function fn3097() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[33];
      const value4 = value(value3);
      return value4.VirtualArray;
    }, env);
  }

  // F3098 · get unstable_createVirtualCollectionView
  function make3098(env) {
    return H.capture(function fn3098() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[34];
      const value4 = value(value3);
      return value4.createVirtualCollectionView;
    }, env);
  }

  // F3099 · get unstable_VirtualColumn
  function make3099(env) {
    return H.capture(function fn3099() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[35];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3100 · get unstable_VirtualColumnGenerator
  function make3100(env) {
    return H.capture(function fn3100() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[36];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3101 · get unstable_VirtualRow
  function make3101(env) {
    return H.capture(function fn3101() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[37];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3102 · get unstable_DEFAULT_INITIAL_NUM_TO_RENDER
  function make3102(env) {
    return H.capture(function fn3102() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[38];
      const value4 = value(value3);
      return value4.DEFAULT_INITIAL_NUM_TO_RENDER;
    }, env);
  }

  // F3103 · get AccessibilityInfo
  function make3103(env) {
    return H.capture(function fn3103() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[39];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3104 · get ActionSheetIOS
  function make3104(env) {
    return H.capture(function fn3104() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[40];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3105 · get Alert
  function make3105(env) {
    return H.capture(function fn3105() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[41];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3106 · get Animated
  function make3106(env) {
    return H.capture(function fn3106() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[42];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3107 · get Appearance
  function make3107(env) {
    return H.capture(function fn3107() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[43];
      return value(value3);
    }, env);
  }

  // F3108 · get AppRegistry
  function make3108(env) {
    return H.capture(function fn3108() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[44];
      const value4 = value(value3);
      return value4.AppRegistry;
    }, env);
  }

  // F3109 · get AppState
  function make3109(env) {
    return H.capture(function fn3109() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[45];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3110 · get AssetRegistry
  function make3110(env) {
    return H.capture(function fn3110() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[46];
      const value4 = value(value3);
      return value4.AssetRegistry;
    }, env);
  }

  // F3111 · get BackHandler
  function make3111(env) {
    return H.capture(function fn3111() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[47];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3112 · get Clipboard
  function make3112(env) {
    return H.capture(function fn3112() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_default = value4.default;
      Reflect.apply(get_default, value4, ["clipboard-moved", "Clipboard has been extracted from react-native core and will be removed in a future release. It can now be installed and imported from '@react-native-clipboard/clipboard' instead of 'react-native'. See https://github.com/react-native-clipboard/clipboard"]);
      const value5 = value2[48];
      const value6 = value(value5);
      return value6.default;
    }, env);
  }

  // F3113 · get codegenNativeCommands
  function make3113(env) {
    return H.capture(function fn3113() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[49];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3114 · get codegenNativeComponent
  function make3114(env) {
    return H.capture(function fn3114() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[50];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3115 · get DeviceEventEmitter
  function make3115(env) {
    return H.capture(function fn3115() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[51];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3116 · get DeviceInfo
  function make3116(env) {
    return H.capture(function fn3116() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[52];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3117 · get DevMenu
  function make3117(env) {
    return H.capture(function fn3117() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[53];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3118 · get DevSettings
  function make3118(env) {
    return H.capture(function fn3118() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[54];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3119 · get Dimensions
  function make3119(env) {
    return H.capture(function fn3119() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[55];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3120 · get DynamicColorIOS
  function make3120(env) {
    return H.capture(function fn3120() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[56];
      const value4 = value(value3);
      return value4.DynamicColorIOS;
    }, env);
  }

  // F3121 · get Easing
  function make3121(env) {
    return H.capture(function fn3121() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[57];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3122 · get findNodeHandle
  function make3122(env) {
    return H.capture(function fn3122() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[58];
      const value4 = value(value3);
      return value4.findNodeHandle;
    }, env);
  }

  // F3123 · get I18nManager
  function make3123(env) {
    return H.capture(function fn3123() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[59];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3124 · get Keyboard
  function make3124(env) {
    return H.capture(function fn3124() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[60];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3125 · get LayoutAnimation
  function make3125(env) {
    return H.capture(function fn3125() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[61];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3126 · get Linking
  function make3126(env) {
    return H.capture(function fn3126() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[62];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3127 · get LogBox
  function make3127(env) {
    return H.capture(function fn3127() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[63];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3128 · get NativeAppEventEmitter
  function make3128(env) {
    return H.capture(function fn3128() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[64];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3129 · get NativeComponentRegistry
  function make3129(env) {
    return H.capture(function fn3129() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[65];
      return value(value3);
    }, env);
  }

  // F3130 · get NativeEventEmitter
  function make3130(env) {
    return H.capture(function fn3130() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[66];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3131 · get NativeModules
  function make3131(env) {
    return H.capture(function fn3131() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[67];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3132 · get Networking
  function make3132(env) {
    return H.capture(function fn3132() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[68];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3133 · get PanResponder
  function make3133(env) {
    return H.capture(function fn3133() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[69];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3134 · get PermissionsAndroid
  function make3134(env) {
    return H.capture(function fn3134() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[70];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3135 · get PixelRatio
  function make3135(env) {
    return H.capture(function fn3135() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[71];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3136 · get Platform
  function make3136(env) {
    return H.capture(function fn3136() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[72];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3137 · get PlatformColor
  function make3137(env) {
    return H.capture(function fn3137() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[73];
      const value4 = value(value3);
      return value4.PlatformColor;
    }, env);
  }

  // F3138 · get PushNotificationIOS
  function make3138(env) {
    return H.capture(function fn3138() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_default = value4.default;
      Reflect.apply(get_default, value4, ["pushNotificationIOS-moved", "PushNotificationIOS has been extracted from react-native core and will be removed in a future release. It can now be installed and imported from '@react-native-community/push-notification-ios' instead of 'react-native'. See https://github.com/react-native-push-notification/ios"]);
      const value5 = value2[74];
      const value6 = value(value5);
      return value6.default;
    }, env);
  }

  // F3139 · get processColor
  function make3139(env) {
    return H.capture(function fn3139() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[75];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3140 · get registerCallableModule
  function make3140(env) {
    return H.capture(function fn3140() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[76];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3141 · get requireNativeComponent
  function make3141(env) {
    return H.capture(function fn3141() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[77];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3142 · get ReactNativeVersion
  function make3142(env) {
    return H.capture(function fn3142() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[78];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3143 · get RootTagContext
  function make3143(env) {
    return H.capture(function fn3143() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[79];
      const value4 = value(value3);
      return value4.RootTagContext;
    }, env);
  }

  // F3144 · get Settings
  function make3144(env) {
    return H.capture(function fn3144() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[80];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3145 · get Share
  function make3145(env) {
    return H.capture(function fn3145() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[81];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3146 · get StyleSheet
  function make3146(env) {
    return H.capture(function fn3146() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[82];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3147 · get Systrace
  function make3147(env) {
    return H.capture(function fn3147() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[83];
      return value(value3);
    }, env);
  }

  // F3148 · get ToastAndroid
  function make3148(env) {
    return H.capture(function fn3148() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[84];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3149 · get TurboModuleRegistry
  function make3149(env) {
    return H.capture(function fn3149() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[85];
      return value(value3);
    }, env);
  }

  // F3150 · get UIManager
  function make3150(env) {
    return H.capture(function fn3150() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[86];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3151 · unstable_batchedUpdates
  function make3151(env) {
    return H.capture(function unstable_batchedUpdates(arg1, arg2) {
      "use strict";
      arg1(arg2);
      return void 0;
    }, env);
  }

  // F3152 · get useAnimatedValue
  function make3152(env) {
    return H.capture(function fn3152() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[87];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3153 · get useAnimatedValueXY
  function make3153(env) {
    return H.capture(function fn3153() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[88];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3154 · get useAnimatedColor
  function make3154(env) {
    return H.capture(function fn3154() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[89];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3155 · get useAppState
  function make3155(env) {
    return H.capture(function fn3155() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[90];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3156 · get useColorScheme
  function make3156(env) {
    return H.capture(function fn3156() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[91];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3157 · get usePressability
  function make3157(env) {
    return H.capture(function fn3157() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[92];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3158 · get useVerticalBarEdgeIOS
  function make3158(env) {
    return H.capture(function fn3158() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[93];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3159 · get useWindowDimensions
  function make3159(env) {
    return H.capture(function fn3159() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[94];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3160 · get UTFSequence
  function make3160(env) {
    return H.capture(function fn3160() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_default = value4.default;
      Reflect.apply(get_default, value4, ["utfsequence-deprecated", "UTFSequence has been deprecated and will be removed in a future release. Please insert Unicode escape sequences directly, e.g. `'\\ufeff'` (BOM)"]);
      const value5 = value2[95];
      const value6 = value(value5);
      return value6.default;
    }, env);
  }

  // F3161 · get Vibration
  function make3161(env) {
    return H.capture(function fn3161() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[96];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F3162 · get VirtualViewMode
  function make3162(env) {
    return H.capture(function fn3162() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[32];
      const value4 = value(value3);
      return value4.VirtualViewMode;
    }, env);
  }

  // F3163 · get
  function make3163(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[97];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  return make3(void 0);
};
