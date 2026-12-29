// Metro 477 · show
module.exports = function(H) {
  // F478
  function make478(env) {
    return H.capture(function module477(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const get_default2 = value4.default;
      const get_getConstants = get_default2.getConstants;
      const value5 = Reflect.apply(get_getConstants, get_default2, []);
      const value6 = {SHORT: null, LONG: null, TOP: null, BOTTOM: null, CENTER: null, show: null, showWithGravity: null, showWithGravityAndOffset: null};
      const get_SHORT = value5.SHORT;
      value6.SHORT = get_SHORT;
      const get_LONG = value5.LONG;
      value6.LONG = get_LONG;
      const get_TOP = value5.TOP;
      value6.TOP = get_TOP;
      const get_BOTTOM = value5.BOTTOM;
      value6.BOTTOM = get_BOTTOM;
      const get_CENTER = value5.CENTER;
      value6.CENTER = get_CENTER;
      value6.show = make5553(scope);
      value6.showWithGravity = make5554(scope);
      value6.showWithGravityAndOffset = make5555(scope);
      exports.default = value6;
      return void 0;
    }, env);
  }

  // F5553 · show
  function make5553(env) {
    return H.capture(function show(arg1, arg2) {
      const value = env[0];
      const get_default = value.default;
      const get_show = get_default.show;
      Reflect.apply(get_show, get_default, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F5554 · showWithGravity
  function make5554(env) {
    return H.capture(function showWithGravity(arg1, arg2, arg3) {
      const value = env[0];
      const get_default = value.default;
      const get_showWithGravity = get_default.showWithGravity;
      Reflect.apply(get_showWithGravity, get_default, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F5555 · showWithGravityAndOffset
  function make5555(env) {
    return H.capture(function showWithGravityAndOffset(arg1, arg2, arg3, arg4, arg5) {
      const value = env[0];
      const get_default = value.default;
      const get_showWithGravityAndOffset = get_default.showWithGravityAndOffset;
      Reflect.apply(get_showWithGravityAndOffset, get_default, [arg1, arg2, arg3, arg4, arg5]);
      return void 0;
    }, env);
  }

  return make478(void 0);
};
