// Metro 2054 · EnrichedMarkdown
module.exports = function(H) {
  // F2055
  function make2055(env) {
    return H.capture(function module2054(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value4 = {uiViewClassName: "EnrichedMarkdown", bubblingEventTypes: null, validAttributes: null};
      const value5 = {topLinkPress: null, topLinkLongPress: null, topImagePress: null, topTextPress: null, topTaskListItemPress: null, topCopyPress: null, topCodeBlockPress: null, topLatexError: null, topLinkContextMenuItemPress: null, topContextMenuItemPress: null, topSelectionCopy: null};
      const value6 = {phasedRegistrationNames: null};
      const value7 = {captured: "onLinkPressCapture", bubbled: "onLinkPress"};
      value6.phasedRegistrationNames = value7;
      value5.topLinkPress = value6;
      const value8 = {phasedRegistrationNames: null};
      const value9 = {captured: "onLinkLongPressCapture", bubbled: "onLinkLongPress"};
      value8.phasedRegistrationNames = value9;
      value5.topLinkLongPress = value8;
      const value10 = {phasedRegistrationNames: null};
      const value11 = {captured: "onImagePressCapture", bubbled: "onImagePress"};
      value10.phasedRegistrationNames = value11;
      value5.topImagePress = value10;
      const value12 = {phasedRegistrationNames: null};
      const value13 = {captured: "onTextPressCapture", bubbled: "onTextPress"};
      value12.phasedRegistrationNames = value13;
      value5.topTextPress = value12;
      const value14 = {phasedRegistrationNames: null};
      const value15 = {captured: "onTaskListItemPressCapture", bubbled: "onTaskListItemPress"};
      value14.phasedRegistrationNames = value15;
      value5.topTaskListItemPress = value14;
      const value16 = {phasedRegistrationNames: null};
      const value17 = {captured: "onCopyPressCapture", bubbled: "onCopyPress"};
      value16.phasedRegistrationNames = value17;
      value5.topCopyPress = value16;
      const value18 = {phasedRegistrationNames: null};
      const value19 = {captured: "onCodeBlockPressCapture", bubbled: "onCodeBlockPress"};
      value18.phasedRegistrationNames = value19;
      value5.topCodeBlockPress = value18;
      const value20 = {phasedRegistrationNames: null};
      const value21 = {captured: "onLatexErrorCapture", bubbled: "onLatexError"};
      value20.phasedRegistrationNames = value21;
      value5.topLatexError = value20;
      const value22 = {phasedRegistrationNames: null};
      const value23 = {captured: "onLinkContextMenuItemPressCapture", bubbled: "onLinkContextMenuItemPress"};
      value22.phasedRegistrationNames = value23;
      value5.topLinkContextMenuItemPress = value22;
      const value24 = {phasedRegistrationNames: null};
      const value25 = {captured: "onContextMenuItemPressCapture", bubbled: "onContextMenuItemPress"};
      value24.phasedRegistrationNames = value25;
      value5.topContextMenuItemPress = value24;
      const value26 = {phasedRegistrationNames: null};
      const value27 = {captured: "onSelectionCopyCapture", bubbled: "onSelectionCopy"};
      value26.phasedRegistrationNames = value27;
      value5.topSelectionCopy = value26;
      value4.bubblingEventTypes = value5;
      const value28 = {markdown: true, markdownStyle: true, enableImagePress: true, enableTextPress: true, enableTaskListItemToggle: true, enableCodeBlockPress: true, enableCodeBlockWrapToggle: true, enableBlockContextMenu: true, enableLinkPreview: true, selectable: true, selectionColor: null, selectionHandleColor: null, md4cFlags: true, isGFM: true, allowFontScaling: true, maxFontSizeMultiplier: true, allowTrailingMargin: true, streamingAnimation: true, streamingConfig: true, spoilerOverlay: true, contextMenuItems: true, imageRequestHeaders: true, imageSources: true, linkPillContent: true, linkRecognition: true, linkContextMenuItems: true, selectionMenuConfig: true, accessibilityLabels: true, textBreakStrategy: true, lineBreakStrategyIOS: true, writingDirection: true, numberOfLines: true, ellipsizeMode: true};
      const value29 = dependencies[2];
      const imported2 = metroRequire(value29);
      const get_colorAttribute = imported2.colorAttribute;
      value28.selectionColor = get_colorAttribute;
      const value30 = dependencies[2];
      const imported3 = metroRequire(value30);
      const get_colorAttribute2 = imported3.colorAttribute;
      value28.selectionHandleColor = get_colorAttribute2;
      const value31 = dependencies[2];
      const imported4 = metroRequire(value31);
      const get_ConditionallyIgnoredEventHandlers = imported4.ConditionallyIgnoredEventHandlers;
      const value32 = {onLinkPress: true, onLinkLongPress: true, onImagePress: true, onTextPress: true, onTaskListItemPress: true, onCopyPress: true, onCodeBlockPress: true, onLatexError: true, onLinkContextMenuItemPress: true, onContextMenuItemPress: true, onSelectionCopy: true};
      const value33 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported4, [value32]);
      H.spread(value28, value33);
      value4.validAttributes = value28;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[0] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value34 = make14458(scope);
      const value35 = Reflect.apply(get_get, get_NativeComponentRegistry, ["EnrichedMarkdown", value34]);
      exports.default = value35;
      return void 0;
    }, env);
  }

  // F14458
  function make14458(env) {
    return H.capture(function fn14458() {
      return env[0];
    }, env);
  }

  return make2055(void 0);
};
