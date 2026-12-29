// Metro 1562 · DiagonalDirections
module.exports = function(H) {
  // F1563
  function make1563(env) {
    return H.capture(function module1562(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DiagonalDirections = void 0;
      exports.Directions = void 0;
      const value2 = {RIGHT: 1, LEFT: 2, UP: 4, DOWN: 8};
      exports.Directions = value2;
      const value3 = {UP_RIGHT: 5, DOWN_RIGHT: 9, UP_LEFT: 6, DOWN_LEFT: 10};
      exports.DiagonalDirections = value3;
      return void 0;
    }, env);
  }

  return make1563(void 0);
};
