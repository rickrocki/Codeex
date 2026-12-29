// Metro 44 · PixelRatio
module.exports = function(H) {
  // F45
  function make45(env) {
    return H.capture(function module44(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      scope[2] = void 0;
      const fn_PixelRatio = make3268(void 0);
      const fn_get = make3269(scope);
      H.own(fn_PixelRatio, "get", fn_get, false);
      const fn_getFontScale = make3270(scope);
      H.own(fn_PixelRatio, "getFontScale", fn_getFontScale, false);
      const fn_getPixelSizeForLayoutSize = make3271(scope);
      H.own(fn_PixelRatio, "getPixelSizeForLayoutSize", fn_getPixelSizeForLayoutSize, false);
      const fn_roundToNearestPixel = make3272(scope);
      H.own(fn_PixelRatio, "roundToNearestPixel", fn_roundToNearestPixel, false);
      const fn_startDetecting = make3273(void 0);
      H.own(fn_PixelRatio, "startDetecting", fn_startDetecting, false);
      scope[2] = fn_PixelRatio;
      exports.default = fn_PixelRatio;
      return void 0;
    }, env);
  }

  // F3268 · PixelRatio
  function make3268(env) {
    return H.capture(function PixelRatio() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F3269 · get
  function make3269(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_default = value4.default;
      const get_get = get_default.get;
      const value5 = Reflect.apply(get_get, get_default, ["window"]);
      return value5.scale;
    }, env);
  }

  // F3270 · getFontScale
  function make3270(env) {
    return H.capture(function getFontScale() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r1 = r2[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r4 = r1.default;
      r3 = r4.get;
      r1 = "window";
      r1 = Reflect.apply(r3, r4, [r1]);
      r1 = r1.fontScale;
      if (!(r1)) {
        r3 = r2[2];
        r2 = r3.get;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F3271 · getPixelSizeForLayoutSize
  function make3271(env) {
    return H.capture(function getPixelSizeForLayoutSize(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = env[2];
      const get_get = value.get;
      const value2 = Reflect.apply(get_get, value, []);
      const value3 = arg1 * value2;
      return Reflect.apply(get_round, global_Math, [value3]);
    }, env);
  }

  // F3272 · roundToNearestPixel
  function make3272(env) {
    return H.capture(function roundToNearestPixel(arg1) {
      "use strict";
      const value = env[2];
      const get_get = value.get;
      const value2 = Reflect.apply(get_get, value, []);
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value3 = arg1 * value2;
      const value4 = Reflect.apply(get_round, global_Math, [value3]);
      return value4 / value2;
    }, env);
  }

  // F3273 · startDetecting
  function make3273(env) {
    return H.capture(function startDetecting() {
      "use strict";
      return void 0;
    }, env);
  }

  return make45(void 0);
};
