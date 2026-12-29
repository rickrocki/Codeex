// Metro 1 · quietNotice
module.exports = function(H) {
  // F2
  function make2(env) {
    return H.capture(function module1(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.QUIET_NOTICE_PATTERN = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = new RegExp("Open debugger to view warnings", "");
      exports.QUIET_NOTICE_PATTERN = value3;
      return void 0;
    }, env);
  }

  return make2(void 0);
};
