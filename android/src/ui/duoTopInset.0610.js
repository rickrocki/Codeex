// Metro 610 · duoTopInset
module.exports = function(H) {
  // F611
  function make611(env) {
    return H.capture(function module610(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DUO_CORNER_INSET = void 0;
      exports.duoTopInset = make5842(void 0);
      exports.getTopBarInset = make5843(void 0);
      exports.DUO_CORNER_INSET = 12;
      return void 0;
    }, env);
  }

  // F5842 · duoTopInset
  function make5842(env) {
    return H.capture(function duoTopInset(arg1, arg2) {
      var r0, r1;
      r1 = arg2;
      r0 = 0;
      if (!(r1)) {
        r0 = arg1;
      }
      return r0;
    }, env);
  }

  // F5843 · getTopBarInset
  function make5843(env) {
    return H.capture(function getTopBarInset(arg1) {
      return arg1;
    }, env);
  }

  return make611(void 0);
};
