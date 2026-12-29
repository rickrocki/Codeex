// Metro 278 · playTouchSound
module.exports = function(H) {
  // F279
  function make279(env) {
    return H.capture(function module278(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = {playTouchSound: null};
      value5.playTouchSound = make4721(scope);
      exports.default = value5;
      return void 0;
    }, env);
  }

  // F4721 · playTouchSound
  function make4721(env) {
    return H.capture(function playTouchSound() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[0];
      r2 = r1.default;
      if (r2) {
        r2 = r1.default;
        r1 = r2.playTouchSound;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make279(void 0);
};
