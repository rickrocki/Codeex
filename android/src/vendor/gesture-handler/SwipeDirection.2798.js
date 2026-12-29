// Metro 2798 · SwipeDirection
module.exports = function(H) {
  // F2799
  function make2799(env) {
    return H.capture(function module2798(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SwipeDirection = void 0;
      const value2 = {};
      value2.LEFT = "left";
      value2.RIGHT = "right";
      exports.SwipeDirection = value2;
      return void 0;
    }, env);
  }

  return make2799(void 0);
};
