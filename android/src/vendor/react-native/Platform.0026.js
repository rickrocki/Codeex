// Metro 26 · Platform
module.exports = function(H) {
  // F27
  function make27(env) {
    return H.capture(function module26(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value5 = {__constants: null, OS: "android"};
      const fn_getVersion = make3223(void 0);
      H.accessors(value5, "Version", fn_getVersion, void 0, true);
      const fn_getconstants = make3224(scope);
      H.accessors(value5, "constants", fn_getconstants, void 0, true);
      const fn_getisTesting = make3225(void 0);
      H.accessors(value5, "isTesting", fn_getisTesting, void 0, true);
      const fn_getisDisableAnimations = make3226(void 0);
      H.accessors(value5, "isDisableAnimations", fn_getisDisableAnimations, void 0, true);
      const fn_getisTV = make3227(void 0);
      H.accessors(value5, "isTV", fn_getisTV, void 0, true);
      const fn_getisVision = make3228(void 0);
      H.accessors(value5, "isVision", fn_getisVision, void 0, true);
      const fn_select = make3229(void 0);
      H.own(value5, "select", fn_select);
      exports.default = value5;
      return void 0;
    }, env);
  }

  // F3223 · get Version
  function make3223(env) {
    return H.capture(function fn3223() {
      const value = H.thisArg(this);
      const get_constants = value.constants;
      return get_constants.Version;
    }, env);
  }

  // F3224 · get constants
  function make3224(env) {
    return H.capture(function fn3224() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.thisArg(this);
      r2 = r1.__constants;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = env;
        r2 = r2[0];
        r3 = r2.default;
        r2 = r3.getConstants;
        r2 = Reflect.apply(r2, r3, []);
        r1.__constants = r2;
      }
      r1 = r1.__constants;
      return r1;
    }, env);
  }

  // F3225 · get isTesting
  function make3225(env) {
    return H.capture(function fn3225() {
      return false;
    }, env);
  }

  // F3226 · get isDisableAnimations
  function make3226(env) {
    return H.capture(function fn3226() {
      var r0, r1, r2;
      r2 = H.thisArg(this);
      r1 = r2.constants;
      r1 = r1.isDisableAnimations;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2.isTesting;
      }
      return r1;
    }, env);
  }

  // F3227 · get isTV
  function make3227(env) {
    return H.capture(function fn3227() {
      const value = H.thisArg(this);
      const get_constants = value.constants;
      const get_uiMode = get_constants.uiMode;
      return get_uiMode === "tv";
    }, env);
  }

  // F3228 · get isVision
  function make3228(env) {
    return H.capture(function fn3228() {
      return false;
    }, env);
  }

  // F3229 · select
  function make3229(env) {
    return H.capture(function select(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = "android";
      r0 = r1 in r2;
      if (!(r0)) {
        r1 = "native";
        r0 = r1 in r2;
        if (!(r0)) {
          r1 = r2.default;
        } else {
          r1 = r2.native;
        }
      } else {
        r1 = r2.android;
      }
      return r1;
    }, env);
  }

  return make27(void 0);
};
