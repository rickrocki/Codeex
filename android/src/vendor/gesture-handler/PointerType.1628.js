// Metro 1628 · PointerType
module.exports = function(H) {
  // F1629
  function make1629(env) {
    return H.capture(function module1628(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PointerType = void 0;
      const value2 = {};
      value2.TOUCH = 0;
      value2[0] = "TOUCH";
      value2.STYLUS = 1;
      value2[1] = "STYLUS";
      value2.MOUSE = 2;
      value2[2] = "MOUSE";
      value2.KEY = 3;
      value2[3] = "KEY";
      value2.OTHER = 4;
      value2[4] = "OTHER";
      exports.PointerType = value2;
      return void 0;
    }, env);
  }

  return make1629(void 0);
};
