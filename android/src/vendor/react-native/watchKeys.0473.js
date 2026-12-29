// Metro 473 · watchKeys
module.exports = function(H) {
  // F474
  function make474(env) {
    return H.capture(function module473(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {get: null, set: null, watchKeys: null, clearWatch: null};
      value2.get = make5546(void 0);
      value2.set = make5547(void 0);
      value2.watchKeys = make5548(void 0);
      value2.clearWatch = make5549(void 0);
      exports.default = value2;
      return void 0;
    }, env);
  }

  // F5546 · get
  function make5546(env) {
    return H.capture(function get(arg1) {
      "use strict";
      return null;
    }, env);
  }

  // F5547 · set
  function make5547(env) {
    return H.capture(function set(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F5548 · watchKeys
  function make5548(env) {
    return H.capture(function watchKeys(arg1, arg2) {
      "use strict";
      return -1;
    }, env);
  }

  // F5549 · clearWatch
  function make5549(env) {
    return H.capture(function clearWatch(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  return make474(void 0);
};
