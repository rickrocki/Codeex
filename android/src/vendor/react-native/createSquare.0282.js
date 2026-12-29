// Metro 282 · createSquare
module.exports = function(H) {
  // F283
  function make283(env) {
    return H.capture(function module282(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createSquare = make4728(void 0);
      exports.normalizeRect = make4729(void 0);
      return void 0;
    }, env);
  }

  // F4728 · createSquare
  function make4728(env) {
    return H.capture(function createSquare(arg1) {
      const value = {bottom: null, left: null, right: null, top: null};
      value.bottom = arg1;
      value.left = arg1;
      value.right = arg1;
      value.top = arg1;
      return value;
    }, env);
  }

  // F4729 · normalizeRect
  function make4729(env) {
    return H.capture(function normalizeRect(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = r2;
      if (!(!(typeof r0 === "number"))) {
        r1 = {bottom: null, left: null, right: null, top: null};
        r1.bottom = r2;
        r1.left = r2;
        r1.right = r2;
        r1.top = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make283(void 0);
};
