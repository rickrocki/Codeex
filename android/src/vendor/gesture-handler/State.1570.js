// Metro 1570 · State
module.exports = function(H) {
  // F1571
  function make1571(env) {
    return H.capture(function module1570(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.State = void 0;
      const value2 = {UNDETERMINED: 0, FAILED: 1, BEGAN: 2, CANCELLED: 3, ACTIVE: 4, END: 5};
      exports.State = value2;
      return void 0;
    }, env);
  }

  return make1571(void 0);
};
