// Metro 309 · getCurrentAnimationTime
module.exports = function(H) {
  // F310
  function make310(env) {
    return H.capture(function module309(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getCurrentAnimationTime = make4975(scope);
      exports.setAnimationTimeProvider = make4976(scope);
      const fn_defaultAnimationTimeProvider = make4977(void 0);
      scope[0] = fn_defaultAnimationTimeProvider;
      scope[1] = fn_defaultAnimationTimeProvider;
      return void 0;
    }, env);
  }

  // F4975 · getCurrentAnimationTime
  function make4975(env) {
    return H.capture(function getCurrentAnimationTime() {
      "use strict";
      const value = env[1];
      return value();
    }, env);
  }

  // F4976 · setAnimationTimeProvider
  function make4976(env) {
    return H.capture(function setAnimationTimeProvider(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r2 = env;
      r1 = arg1;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[0];
      }
      r2[1] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4977 · defaultAnimationTimeProvider
  function make4977(env) {
    return H.capture(function defaultAnimationTimeProvider() {
      "use strict";
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      return Reflect.apply(get_now, global_Date, []);
    }, env);
  }

  return make310(void 0);
};
