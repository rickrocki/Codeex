// Metro 1525 · SYNC_NOTICE_SHOW_DELAY_MS
module.exports = function(H) {
  // F1526
  function make1526(env) {
    return H.capture(function module1525(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SYNC_NOTICE_SHOW_DELAY_MS = void 0;
      exports.SYNC_NOTICE_SHOW_DELAY_MS = 800;
      return void 0;
    }, env);
  }

  return make1526(void 0);
};
