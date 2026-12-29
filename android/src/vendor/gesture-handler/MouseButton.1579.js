// Metro 1579 · MouseButton
module.exports = function(H) {
  // F1580
  function make1580(env) {
    return H.capture(function module1579(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MouseButton = void 0;
      exports.baseGestureHandlerProps = void 0;
      exports.baseGestureHandlerWithDetectorProps = void 0;
      const value2 = ["id", "enabled", "shouldCancelWhenOutside", "hitSlop", "cancelsTouchesInView", "userSelect", "activeCursor", "mouseButton", "enableContextMenu", "touchAction"];
      const value3 = [];
      const value4 = H.append(value3, value2, 0);
      const value5 = ["waitFor", "simultaneousHandlers", "blocksHandlers"];
      const value6 = H.append(value3, value5, value4);
      H.own(value3, value6, "onBegan", true);
      const value7 = value6 + 1;
      H.own(value3, value7, "onFailed", true);
      const value8 = value7 + 1;
      H.own(value3, value8, "onCancelled", true);
      const value9 = value8 + 1;
      H.own(value3, value9, "onActivated", true);
      const value10 = value9 + 1;
      H.own(value3, value10, "onEnded", true);
      const value11 = value10 + 1;
      H.own(value3, value11, "onGestureEvent", true);
      const value12 = value11 + 1;
      H.own(value3, value12, "onHandlerStateChange", true);
      exports.baseGestureHandlerProps = value3;
      const value13 = [];
      const value14 = H.append(value13, value2, 0);
      H.own(value13, value14, "needsPointerData", true);
      const value15 = value14 + 1;
      H.own(value13, value15, "manualActivation", true);
      exports.baseGestureHandlerWithDetectorProps = value13;
      const value16 = {};
      value16.LEFT = 1;
      value16[1] = "LEFT";
      value16.RIGHT = 2;
      value16[2] = "RIGHT";
      value16.MIDDLE = 4;
      value16[4] = "MIDDLE";
      value16.BUTTON_4 = 8;
      value16[8] = "BUTTON_4";
      value16.BUTTON_5 = 16;
      value16[16] = "BUTTON_5";
      value16.ALL = 31;
      value16[31] = "ALL";
      exports.MouseButton = value16;
      return void 0;
    }, env);
  }

  return make1580(void 0);
};
