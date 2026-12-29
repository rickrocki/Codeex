// Metro 491 · BoundingDimensions
module.exports = function(H) {
  // F492
  function make492(env) {
    return H.capture(function module491(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const fn_BoundingDimensions = make5598(void 0);
      scope[0] = fn_BoundingDimensions;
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
      const get_default2 = value4.default;
      const get_twoArgumentPooler = get_default2.twoArgumentPooler;
      const get_prototype = fn_BoundingDimensions.prototype;
      get_prototype.destructor = make5599(void 0);
      fn_BoundingDimensions.getPooledFromElement = make5600(scope);
      const get_default3 = value4.default;
      const get_addPoolingTo = get_default3.addPoolingTo;
      Reflect.apply(get_addPoolingTo, get_default3, [fn_BoundingDimensions, get_twoArgumentPooler]);
      exports.default = fn_BoundingDimensions;
      return void 0;
    }, env);
  }

  // F5598 · BoundingDimensions
  function make5598(env) {
    return H.capture(function BoundingDimensions(arg1, arg2) {
      "use strict";
      this.width = arg1;
      this.height = arg2;
      return void 0;
    }, env);
  }

  // F5599
  function make5599(env) {
    return H.capture(function fn5599() {
      "use strict";
      this.width = null;
      this.height = null;
      return void 0;
    }, env);
  }

  // F5600
  function make5600(env) {
    return H.capture(function fn5600(arg1) {
      "use strict";
      const value = env[0];
      const get_getPooled = value.getPooled;
      const get_offsetWidth = arg1.offsetWidth;
      const get_offsetHeight = arg1.offsetHeight;
      return Reflect.apply(get_getPooled, value, [get_offsetWidth, get_offsetHeight]);
    }, env);
  }

  return make492(void 0);
};
