// Metro 864 · svgHitTestResponder
module.exports = function(H) {
  // F865
  function make865(env) {
    return H.capture(function module864(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.svgHitTestResponder = void 0;
      exports.svgHitTestResponder = make7328(void 0);
      return void 0;
    }, env);
  }

  // F7328 · svgHitTestResponder
  function make7328(env) {
    return H.capture(function svgHitTestResponder() {
      "use strict";
      return false;
    }, env);
  }

  return make865(void 0);
};
