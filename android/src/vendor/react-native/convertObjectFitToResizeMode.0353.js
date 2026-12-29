// Metro 353 · convertObjectFitToResizeMode
module.exports = function(H) {
  // F354
  function make354(env) {
    return H.capture(function module353(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.convertObjectFitToResizeMode = make5262(scope);
      const value2 = {contain: "contain", cover: "cover", fill: "stretch", "scale-down": "contain", none: "none"};
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F5262 · convertObjectFitToResizeMode
  function make5262(env) {
    return H.capture(function convertObjectFitToResizeMode(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = null;
      r0 = r3 != r0;
      r1 = void 0;
      if (r0) {
        r2 = env;
        r2 = r2[0];
        r1 = r2[r3];
      }
      return r1;
    }, env);
  }

  return make354(void 0);
};
