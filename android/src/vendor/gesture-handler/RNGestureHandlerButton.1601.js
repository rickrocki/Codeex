// Metro 1601 · RNGestureHandlerButton
module.exports = function(H) {
  // F1602
  function make1602(env) {
    return H.capture(function module1601(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_NativeComponentRegistry = imported.NativeComponentRegistry;
      const value4 = {uiViewClassName: "RNGestureHandlerButton", directEventTypes: null, validAttributes: null};
      const value5 = {topButtonPress: null, topButtonPressIn: null, topButtonPressOut: null, topButtonLongPress: null, topButtonHoverIn: null, topButtonHoverOut: null, topButtonInteractionFinished: null};
      const value6 = {registrationName: "onButtonPress"};
      value5.topButtonPress = value6;
      const value7 = {registrationName: "onButtonPressIn"};
      value5.topButtonPressIn = value7;
      const value8 = {registrationName: "onButtonPressOut"};
      value5.topButtonPressOut = value8;
      const value9 = {registrationName: "onButtonLongPress"};
      value5.topButtonLongPress = value9;
      const value10 = {registrationName: "onButtonHoverIn"};
      value5.topButtonHoverIn = value10;
      const value11 = {registrationName: "onButtonHoverOut"};
      value5.topButtonHoverOut = value11;
      const value12 = {registrationName: "onButtonInteractionFinished"};
      value5.topButtonInteractionFinished = value12;
      value4.directEventTypes = value5;
      const value13 = {hasLongPressHandler: true, moduleId: true, handlerTag: true, cancelOnLeave: true, gestureTestID: true, gestureHitSlop: true, exclusive: true, foreground: true, borderless: true, enabled: true, rippleColor: null, rippleRadius: true, touchSoundDisabled: true, pointerEvents: true, tapAnimationInDuration: true, tapAnimationOutDuration: true, longPressDuration: true, immediatePressOut: true, longPressAnimationOutDuration: true, needsOffscreenAlphaCompositing: true, activeOpacity: true, activeScale: true, activeUnderlayOpacity: true, hoverOpacity: true, hoverScale: true, hoverUnderlayOpacity: true, hoverAnimationInDuration: true, hoverAnimationOutDuration: true, defaultOpacity: true, defaultScale: true, defaultUnderlayOpacity: true, underlayColor: null, borderWidth: true, borderColor: null, borderStyle: true, overflow: true, borderLeftWidth: true, borderRightWidth: true, borderTopWidth: true, borderBottomWidth: true, borderStartWidth: true, borderEndWidth: true, borderLeftColor: null, borderRightColor: null, borderTopColor: null, borderBottomColor: null, borderStartColor: null, borderEndColor: null, borderBlockColor: null, borderBlockEndColor: null, borderBlockStartColor: null, borderRadius: true, borderTopLeftRadius: true, borderTopRightRadius: true, borderBottomLeftRadius: true, borderBottomRightRadius: true, borderTopStartRadius: true, borderTopEndRadius: true, borderBottomStartRadius: true, borderBottomEndRadius: true, borderEndEndRadius: true, borderEndStartRadius: true, borderStartEndRadius: true, borderStartStartRadius: true};
      const value14 = dependencies[2];
      const imported2 = metroRequire(value14);
      const get_colorAttribute = imported2.colorAttribute;
      value13.rippleColor = get_colorAttribute;
      const value15 = dependencies[2];
      const imported3 = metroRequire(value15);
      const get_colorAttribute2 = imported3.colorAttribute;
      value13.underlayColor = get_colorAttribute2;
      const value16 = dependencies[2];
      const imported4 = metroRequire(value16);
      const get_colorAttribute3 = imported4.colorAttribute;
      value13.borderColor = get_colorAttribute3;
      const value17 = dependencies[2];
      const imported5 = metroRequire(value17);
      const get_colorAttribute4 = imported5.colorAttribute;
      value13.borderLeftColor = get_colorAttribute4;
      const value18 = dependencies[2];
      const imported6 = metroRequire(value18);
      const get_colorAttribute5 = imported6.colorAttribute;
      value13.borderRightColor = get_colorAttribute5;
      const value19 = dependencies[2];
      const imported7 = metroRequire(value19);
      const get_colorAttribute6 = imported7.colorAttribute;
      value13.borderTopColor = get_colorAttribute6;
      const value20 = dependencies[2];
      const imported8 = metroRequire(value20);
      const get_colorAttribute7 = imported8.colorAttribute;
      value13.borderBottomColor = get_colorAttribute7;
      const value21 = dependencies[2];
      const imported9 = metroRequire(value21);
      const get_colorAttribute8 = imported9.colorAttribute;
      value13.borderStartColor = get_colorAttribute8;
      const value22 = dependencies[2];
      const imported10 = metroRequire(value22);
      const get_colorAttribute9 = imported10.colorAttribute;
      value13.borderEndColor = get_colorAttribute9;
      const value23 = dependencies[2];
      const imported11 = metroRequire(value23);
      const get_colorAttribute10 = imported11.colorAttribute;
      value13.borderBlockColor = get_colorAttribute10;
      const value24 = dependencies[2];
      const imported12 = metroRequire(value24);
      const get_colorAttribute11 = imported12.colorAttribute;
      value13.borderBlockEndColor = get_colorAttribute11;
      const value25 = dependencies[2];
      const imported13 = metroRequire(value25);
      const get_colorAttribute12 = imported13.colorAttribute;
      value13.borderBlockStartColor = get_colorAttribute12;
      const value26 = dependencies[2];
      const imported14 = metroRequire(value26);
      const get_ConditionallyIgnoredEventHandlers = imported14.ConditionallyIgnoredEventHandlers;
      const value27 = {onButtonPress: true, onButtonPressIn: true, onButtonPressOut: true, onButtonLongPress: true, onButtonHoverIn: true, onButtonHoverOut: true, onButtonInteractionFinished: true};
      const value28 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported14, [value27]);
      H.spread(value13, value28);
      value4.validAttributes = value13;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value29 = make11534(scope);
      const value30 = Reflect.apply(get_get, get_NativeComponentRegistry, ["RNGestureHandlerButton", value29]);
      exports.default = value30;
      return void 0;
    }, env);
  }

  // F11534
  function make11534(env) {
    return H.capture(function fn11534() {
      return env[0];
    }, env);
  }

  return make1602(void 0);
};
