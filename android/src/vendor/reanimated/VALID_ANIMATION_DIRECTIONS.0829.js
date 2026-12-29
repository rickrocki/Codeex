// Metro 829 · VALID_ANIMATION_DIRECTIONS
module.exports = function(H) {
  // F830
  function make830(env) {
    return H.capture(function module829(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VALID_ANIMATION_DIRECTIONS = void 0;
      exports.VALID_FILL_MODES = void 0;
      exports.VALID_PLAY_STATES = void 0;
      const global_Set = H.globalValue("Set");
      const value2 = ["normal", "reverse", "alternate", "alternate-reverse"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.VALID_ANIMATION_DIRECTIONS = value4;
      const global_Set2 = H.globalValue("Set");
      const value5 = ["none", "forwards", "backwards", "both"];
      const value6 = Reflect.construct(global_Set2, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      exports.VALID_FILL_MODES = value7;
      const global_Set3 = H.globalValue("Set");
      const value8 = ["running", "paused"];
      const value9 = Reflect.construct(global_Set3, [value8]);
      const value10 = H.isObject(value9) ? value9 : void 0;
      exports.VALID_PLAY_STATES = value10;
      return void 0;
    }, env);
  }

  return make830(void 0);
};
