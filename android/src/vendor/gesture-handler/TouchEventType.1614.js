// Metro 1614 · TouchEventType
module.exports = function(H) {
  // F1615
  function make1615(env) {
    return H.capture(function module1614(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TouchEventType = void 0;
      const value2 = {UNDETERMINED: 0, TOUCHES_DOWN: 1, TOUCHES_MOVE: 2, TOUCHES_UP: 3, TOUCHES_CANCEL: 4};
      exports.TouchEventType = value2;
      return void 0;
    }, env);
  }

  return make1615(void 0);
};
