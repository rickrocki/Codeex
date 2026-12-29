// Metro 185 · setup
module.exports = function(H) {
  // F186
  function make186(env) {
    return H.capture(function module185(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {setup: null, enable: null, disable: null, registerBundle: null, log: null};
      value2.setup = make4417(void 0);
      value2.enable = make4418(void 0);
      value2.disable = make4419(void 0);
      value2.registerBundle = make4420(void 0);
      value2.log = make4421(void 0);
      exports.default = value2;
      return void 0;
    }, env);
  }

  // F4417 · setup
  function make4417(env) {
    return H.capture(function setup() {
      "use strict";
      return void 0;
    }, env);
  }

  // F4418 · enable
  function make4418(env) {
    return H.capture(function enable() {
      "use strict";
      return void 0;
    }, env);
  }

  // F4419 · disable
  function make4419(env) {
    return H.capture(function disable() {
      "use strict";
      return void 0;
    }, env);
  }

  // F4420 · registerBundle
  function make4420(env) {
    return H.capture(function registerBundle() {
      "use strict";
      return void 0;
    }, env);
  }

  // F4421 · log
  function make4421(env) {
    return H.capture(function log() {
      "use strict";
      return void 0;
    }, env);
  }

  return make186(void 0);
};
