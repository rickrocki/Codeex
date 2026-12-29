// Metro 493 · Position
module.exports = function(H) {
  // F494
  function make494(env) {
    return H.capture(function module493(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const fn_Position = make5607(void 0);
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
      const get_prototype = fn_Position.prototype;
      get_prototype.destructor = make5608(void 0);
      const get_default3 = value4.default;
      const get_addPoolingTo = get_default3.addPoolingTo;
      Reflect.apply(get_addPoolingTo, get_default3, [fn_Position, get_twoArgumentPooler]);
      exports.default = fn_Position;
      return void 0;
    }, env);
  }

  // F5607 · Position
  function make5607(env) {
    return H.capture(function Position(arg1, arg2) {
      "use strict";
      this.left = arg1;
      this.top = arg2;
      return void 0;
    }, env);
  }

  // F5608
  function make5608(env) {
    return H.capture(function fn5608() {
      "use strict";
      this.left = null;
      this.top = null;
      return void 0;
    }, env);
  }

  return make494(void 0);
};
