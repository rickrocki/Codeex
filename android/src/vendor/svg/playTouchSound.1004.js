// Metro 1004 · playTouchSound
module.exports = function(H) {
  // F1005
  function make1005(env) {
    return H.capture(function module1004(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.playTouchSound = make7875(scope);
      return void 0;
    }, env);
  }

  // F7875 · playTouchSound
  function make7875(env) {
    return H.capture(function playTouchSound() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_default = value4.default;
      const get_playTouchSound = get_default.playTouchSound;
      Reflect.apply(get_playTouchSound, get_default, []);
      return void 0;
    }, env);
  }

  return make1005(void 0);
};
