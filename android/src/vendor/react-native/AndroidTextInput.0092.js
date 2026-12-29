// Metro 92 · AndroidTextInput
module.exports = function(H) {
  // F93
  function make93(env) {
    return H.capture(function module92(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const get_default3 = value7.default;
      const value8 = {supportedCommands: null};
      const value9 = ["focus", "blur", "setTextAndSelection"];
      value8.supportedCommands = value9;
      const value10 = get_default3(value8);
      exports.Commands = value10;
      const value11 = {uiViewClassName: "AndroidTextInput", bubblingEventTypes: null, directEventTypes: null, validAttributes: null};
      const value12 = {topEndEditing: null, topKeyPress: null, topSubmitEditing: null};
      const value13 = {phasedRegistrationNames: null};
      const value14 = {bubbled: "onEndEditing", captured: "onEndEditingCapture"};
      value13.phasedRegistrationNames = value14;
      value12.topEndEditing = value13;
      const value15 = {phasedRegistrationNames: null};
      const value16 = {bubbled: "onKeyPress", captured: "onKeyPressCapture"};
      value15.phasedRegistrationNames = value16;
      value12.topKeyPress = value15;
      const value17 = {phasedRegistrationNames: null};
      const value18 = {bubbled: "onSubmitEditing", captured: "onSubmitEditingCapture"};
      value17.phasedRegistrationNames = value18;
      value12.topSubmitEditing = value17;
      value11.bubblingEventTypes = value12;
      const value19 = {topScroll: null};
      const value20 = {registrationName: "onScroll"};
      value19.topScroll = value20;
      value11.directEventTypes = value19;
      const value21 = {acceptDragAndDropTypes: true, maxFontSizeMultiplier: true, adjustsFontSizeToFit: true, minimumFontScale: true, autoFocus: true, placeholder: true, inlineImagePadding: true, contextMenuHidden: true, textShadowColor: null, maxLength: true, selectTextOnFocus: true, textShadowRadius: true, underlineColorAndroid: null, textDecorationLine: true, submitBehavior: true, textAlignVertical: true, fontStyle: true, textShadowOffset: true, selectionColor: null, selectionHandleColor: null, placeholderTextColor: null, importantForAutofill: true, lineHeight: true, textTransform: true, returnKeyType: true, keyboardType: true, multiline: true, color: null, autoComplete: true, numberOfLines: true, letterSpacing: true, returnKeyLabel: true, fontSize: true, onKeyPress: true, cursorColor: null, text: true, showSoftInputOnFocus: true, textAlign: true, autoCapitalize: true, autoCorrect: true, caretHidden: true, secureTextEntry: true, textBreakStrategy: true, onScroll: true, onContentSizeChange: true, disableFullscreenUI: true, includeFontPadding: true, fontWeight: true, fontFamily: true, fontVariationSettings: null, allowFontScaling: true, onSelectionChange: true, mostRecentEventCount: true, inlineImageLeft: true, editable: true, fontVariant: true, borderBottomRightRadius: true, borderBottomColor: null, borderRadius: true, borderRightColor: null, borderColor: null, borderTopRightRadius: true, borderStyle: true, borderBottomLeftRadius: true, borderLeftColor: null, borderTopLeftRadius: true, borderTopColor: null};
      const value22 = dependencies[4];
      const imported5 = metroRequire(value22);
      const get_colorAttribute = imported5.colorAttribute;
      value21.textShadowColor = get_colorAttribute;
      const value23 = dependencies[4];
      const imported6 = metroRequire(value23);
      const get_colorAttribute2 = imported6.colorAttribute;
      value21.underlineColorAndroid = get_colorAttribute2;
      const value24 = dependencies[4];
      const imported7 = metroRequire(value24);
      const get_colorAttribute3 = imported7.colorAttribute;
      value21.selectionColor = get_colorAttribute3;
      const value25 = dependencies[4];
      const imported8 = metroRequire(value25);
      const get_colorAttribute4 = imported8.colorAttribute;
      value21.selectionHandleColor = get_colorAttribute4;
      const value26 = dependencies[4];
      const imported9 = metroRequire(value26);
      const get_colorAttribute5 = imported9.colorAttribute;
      value21.placeholderTextColor = get_colorAttribute5;
      const value27 = dependencies[4];
      const imported10 = metroRequire(value27);
      const get_colorAttribute6 = imported10.colorAttribute;
      value21.color = get_colorAttribute6;
      const value28 = dependencies[4];
      const imported11 = metroRequire(value28);
      const get_colorAttribute7 = imported11.colorAttribute;
      value21.cursorColor = get_colorAttribute7;
      const value29 = dependencies[4];
      const imported12 = metroRequire(value29);
      const get_fontVariationSettingsAttribute = imported12.fontVariationSettingsAttribute;
      value21.fontVariationSettings = get_fontVariationSettingsAttribute;
      const value30 = dependencies[4];
      const imported13 = metroRequire(value30);
      const get_colorAttribute8 = imported13.colorAttribute;
      value21.borderBottomColor = get_colorAttribute8;
      const value31 = dependencies[4];
      const imported14 = metroRequire(value31);
      const get_colorAttribute9 = imported14.colorAttribute;
      value21.borderRightColor = get_colorAttribute9;
      const value32 = dependencies[4];
      const imported15 = metroRequire(value32);
      const get_colorAttribute10 = imported15.colorAttribute;
      value21.borderColor = get_colorAttribute10;
      const value33 = dependencies[4];
      const imported16 = metroRequire(value33);
      const get_colorAttribute11 = imported16.colorAttribute;
      value21.borderLeftColor = get_colorAttribute11;
      const value34 = dependencies[4];
      const imported17 = metroRequire(value34);
      const get_colorAttribute12 = imported17.colorAttribute;
      value21.borderTopColor = get_colorAttribute12;
      value11.validAttributes = value21;
      exports.__INTERNAL_VIEW_CONFIG = value11;
      scope[0] = value11;
      const get_get = value4.get;
      const value35 = make3928(scope);
      const value36 = Reflect.apply(get_get, value4, ["AndroidTextInput", value35]);
      exports.default = value36;
      return void 0;
    }, env);
  }

  // F3928
  function make3928(env) {
    return H.capture(function fn3928() {
      return env[0];
    }, env);
  }

  return make93(void 0);
};
