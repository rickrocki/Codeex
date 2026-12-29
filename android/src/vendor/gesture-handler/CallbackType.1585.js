// Metro 1585 · CallbackType
module.exports = function(H) {
  // F1586
  function make1586(env) {
    return H.capture(function module1585(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CallbackType = void 0;
      const value2 = {UNDEFINED: 0, BEGAN: 1, START: 2, UPDATE: 3, CHANGE: 4, END: 5, FINALIZE: 6, TOUCHES_DOWN: 7, TOUCHES_MOVE: 8, TOUCHES_UP: 9, TOUCHES_CANCEL: 10};
      exports.CallbackType = value2;
      return void 0;
    }, env);
  }

  return make1586(void 0);
};
