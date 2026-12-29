// Metro 2039 · focus
module.exports = function(H) {
  // F2040
  function make2040(env) {
    return H.capture(function module2039(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.Commands = void 0;
      exports.__INTERNAL_VIEW_CONFIG = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_NativeComponentRegistry = imported.NativeComponentRegistry;
      const value4 = {uiViewClassName: "EnrichedMarkdownTextInput", directEventTypes: null, validAttributes: null};
      const value5 = {topChangeText: null, topChangeMarkdown: null, topChangeSelection: null, topInputKeyPress: null, topChangeState: null, topInputFocus: null, topInputBlur: null, topRequestMarkdownResult: null, topRequestCaretRectResult: null, topCaretRectChange: null, topContextMenuItemPress: null, topLinkDetected: null, topStartMention: null, topChangeMention: null, topEndMention: null, topChangeHistoryState: null};
      const value6 = {registrationName: "onChangeText"};
      value5.topChangeText = value6;
      const value7 = {registrationName: "onChangeMarkdown"};
      value5.topChangeMarkdown = value7;
      const value8 = {registrationName: "onChangeSelection"};
      value5.topChangeSelection = value8;
      const value9 = {registrationName: "onInputKeyPress"};
      value5.topInputKeyPress = value9;
      const value10 = {registrationName: "onChangeState"};
      value5.topChangeState = value10;
      const value11 = {registrationName: "onInputFocus"};
      value5.topInputFocus = value11;
      const value12 = {registrationName: "onInputBlur"};
      value5.topInputBlur = value12;
      const value13 = {registrationName: "onRequestMarkdownResult"};
      value5.topRequestMarkdownResult = value13;
      const value14 = {registrationName: "onRequestCaretRectResult"};
      value5.topRequestCaretRectResult = value14;
      const value15 = {registrationName: "onCaretRectChange"};
      value5.topCaretRectChange = value15;
      const value16 = {registrationName: "onContextMenuItemPress"};
      value5.topContextMenuItemPress = value16;
      const value17 = {registrationName: "onLinkDetected"};
      value5.topLinkDetected = value17;
      const value18 = {registrationName: "onStartMention"};
      value5.topStartMention = value18;
      const value19 = {registrationName: "onChangeMention"};
      value5.topChangeMention = value19;
      const value20 = {registrationName: "onEndMention"};
      value5.topEndMention = value20;
      const value21 = {registrationName: "onChangeHistoryState"};
      value5.topChangeHistoryState = value21;
      value4.directEventTypes = value5;
      const value22 = {defaultValue: true, placeholder: true, placeholderTextColor: null, editable: true, autoFocus: true, scrollEnabled: true, markdownShortcuts: true, autoCapitalize: true, multiline: true, cursorColor: null, selectionColor: null, markdownStyle: true, color: null, fontSize: true, lineHeight: true, fontFamily: true, fontWeight: true, isOnChangeMarkdownSet: true, contextMenuItems: true, selectionMenuConfig: true, formatMenuConfig: true, linkRegex: true, mentionIndicators: true, writingDirection: true};
      const value23 = dependencies[2];
      const imported2 = metroRequire(value23);
      const get_colorAttribute = imported2.colorAttribute;
      value22.placeholderTextColor = get_colorAttribute;
      const value24 = dependencies[2];
      const imported3 = metroRequire(value24);
      const get_colorAttribute2 = imported3.colorAttribute;
      value22.cursorColor = get_colorAttribute2;
      const value25 = dependencies[2];
      const imported4 = metroRequire(value25);
      const get_colorAttribute3 = imported4.colorAttribute;
      value22.selectionColor = get_colorAttribute3;
      const value26 = dependencies[2];
      const imported5 = metroRequire(value26);
      const get_colorAttribute4 = imported5.colorAttribute;
      value22.color = get_colorAttribute4;
      const value27 = dependencies[2];
      const imported6 = metroRequire(value27);
      const get_ConditionallyIgnoredEventHandlers = imported6.ConditionallyIgnoredEventHandlers;
      const value28 = {onChangeText: true, onChangeMarkdown: true, onChangeSelection: true, onInputKeyPress: true, onChangeState: true, onInputFocus: true, onInputBlur: true, onRequestMarkdownResult: true, onRequestCaretRectResult: true, onCaretRectChange: true, onContextMenuItemPress: true, onLinkDetected: true, onStartMention: true, onChangeMention: true, onEndMention: true, onChangeHistoryState: true};
      const value29 = Reflect.apply(get_ConditionallyIgnoredEventHandlers, imported6, [value28]);
      H.spread(value22, value29);
      value4.validAttributes = value22;
      exports.__INTERNAL_VIEW_CONFIG = value4;
      scope[2] = value4;
      const get_get = get_NativeComponentRegistry.get;
      const value30 = make14406(scope);
      const value31 = Reflect.apply(get_get, get_NativeComponentRegistry, ["EnrichedMarkdownTextInput", value30]);
      exports.default = value31;
      const value32 = {focus: null, blur: null, setValue: null, setSelection: null, toggleBold: null, toggleItalic: null, toggleUnderline: null, toggleStrikethrough: null, toggleSpoiler: null, toggleHeading: null, toggleUnorderedList: null, toggleOrderedList: null, indentList: null, outdentList: null, setLink: null, insertLink: null, insertText: null, insertMention: null, startMention: null, removeLink: null, copyToClipboard: null, undo: null, redo: null, requestMarkdown: null, requestCaretRect: null};
      value32.focus = make14407(scope);
      value32.blur = make14408(scope);
      value32.setValue = make14409(scope);
      value32.setSelection = make14410(scope);
      value32.toggleBold = make14411(scope);
      value32.toggleItalic = make14412(scope);
      value32.toggleUnderline = make14413(scope);
      value32.toggleStrikethrough = make14414(scope);
      value32.toggleSpoiler = make14415(scope);
      value32.toggleHeading = make14416(scope);
      value32.toggleUnorderedList = make14417(scope);
      value32.toggleOrderedList = make14418(scope);
      value32.indentList = make14419(scope);
      value32.outdentList = make14420(scope);
      value32.setLink = make14421(scope);
      value32.insertLink = make14422(scope);
      value32.insertText = make14423(scope);
      value32.insertMention = make14424(scope);
      value32.startMention = make14425(scope);
      value32.removeLink = make14426(scope);
      value32.copyToClipboard = make14427(scope);
      value32.undo = make14428(scope);
      value32.redo = make14429(scope);
      value32.requestMarkdown = make14430(scope);
      value32.requestCaretRect = make14431(scope);
      exports.Commands = value32;
      return void 0;
    }, env);
  }

  // F14406
  function make14406(env) {
    return H.capture(function fn14406() {
      return env[2];
    }, env);
  }

  // F14407 · focus
  function make14407(env) {
    return H.capture(function focus(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "focus", value5]);
      return void 0;
    }, env);
  }

  // F14408 · blur
  function make14408(env) {
    return H.capture(function blur(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "blur", value5]);
      return void 0;
    }, env);
  }

  // F14409 · setValue
  function make14409(env) {
    return H.capture(function setValue(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "setValue", value5]);
      return void 0;
    }, env);
  }

  // F14410 · setSelection
  function make14410(env) {
    return H.capture(function setSelection(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      value5[1] = arg3;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "setSelection", value5]);
      return void 0;
    }, env);
  }

  // F14411 · toggleBold
  function make14411(env) {
    return H.capture(function toggleBold(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "toggleBold", value5]);
      return void 0;
    }, env);
  }

  // F14412 · toggleItalic
  function make14412(env) {
    return H.capture(function toggleItalic(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "toggleItalic", value5]);
      return void 0;
    }, env);
  }

  // F14413 · toggleUnderline
  function make14413(env) {
    return H.capture(function toggleUnderline(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "toggleUnderline", value5]);
      return void 0;
    }, env);
  }

  // F14414 · toggleStrikethrough
  function make14414(env) {
    return H.capture(function toggleStrikethrough(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "toggleStrikethrough", value5]);
      return void 0;
    }, env);
  }

  // F14415 · toggleSpoiler
  function make14415(env) {
    return H.capture(function toggleSpoiler(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "toggleSpoiler", value5]);
      return void 0;
    }, env);
  }

  // F14416 · toggleHeading
  function make14416(env) {
    return H.capture(function toggleHeading(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "toggleHeading", value5]);
      return void 0;
    }, env);
  }

  // F14417 · toggleUnorderedList
  function make14417(env) {
    return H.capture(function toggleUnorderedList(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "toggleUnorderedList", value5]);
      return void 0;
    }, env);
  }

  // F14418 · toggleOrderedList
  function make14418(env) {
    return H.capture(function toggleOrderedList(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "toggleOrderedList", value5]);
      return void 0;
    }, env);
  }

  // F14419 · indentList
  function make14419(env) {
    return H.capture(function indentList(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "indentList", value5]);
      return void 0;
    }, env);
  }

  // F14420 · outdentList
  function make14420(env) {
    return H.capture(function outdentList(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "outdentList", value5]);
      return void 0;
    }, env);
  }

  // F14421 · setLink
  function make14421(env) {
    return H.capture(function setLink(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "setLink", value5]);
      return void 0;
    }, env);
  }

  // F14422 · insertLink
  function make14422(env) {
    return H.capture(function insertLink(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      value5[1] = arg3;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "insertLink", value5]);
      return void 0;
    }, env);
  }

  // F14423 · insertText
  function make14423(env) {
    return H.capture(function insertText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "insertText", value5]);
      return void 0;
    }, env);
  }

  // F14424 · insertMention
  function make14424(env) {
    return H.capture(function insertMention(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      value5[1] = arg3;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "insertMention", value5]);
      return void 0;
    }, env);
  }

  // F14425 · startMention
  function make14425(env) {
    return H.capture(function startMention(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "startMention", value5]);
      return void 0;
    }, env);
  }

  // F14426 · removeLink
  function make14426(env) {
    return H.capture(function removeLink(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "removeLink", value5]);
      return void 0;
    }, env);
  }

  // F14427 · copyToClipboard
  function make14427(env) {
    return H.capture(function copyToClipboard(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "copyToClipboard", value5]);
      return void 0;
    }, env);
  }

  // F14428 · undo
  function make14428(env) {
    return H.capture(function undo(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "undo", value5]);
      return void 0;
    }, env);
  }

  // F14429 · redo
  function make14429(env) {
    return H.capture(function redo(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      Reflect.apply(get_dispatchCommand, value4, [arg1, "redo", value5]);
      return void 0;
    }, env);
  }

  // F14430 · requestMarkdown
  function make14430(env) {
    return H.capture(function requestMarkdown(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "requestMarkdown", value5]);
      return void 0;
    }, env);
  }

  // F14431 · requestCaretRect
  function make14431(env) {
    return H.capture(function requestCaretRect(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_dispatchCommand = value4.dispatchCommand;
      const value5 = [];
      value5[0] = arg2;
      Reflect.apply(get_dispatchCommand, value4, [arg1, "requestCaretRect", value5]);
      return void 0;
    }, env);
  }

  return make2040(void 0);
};
