// Metro 160 · Headers
module.exports = function(H) {
  // F161
  function make161(env) {
    return H.capture(function module160(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.Headers = void 0;
      exports.Request = void 0;
      exports.Response = void 0;
      exports.fetch = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const get_fetch = global.fetch;
      exports.fetch = get_fetch;
      const get_Headers = global.Headers;
      exports.Headers = get_Headers;
      const get_Request = global.Request;
      exports.Request = get_Request;
      const get_Response = global.Response;
      exports.Response = get_Response;
      return void 0;
    }, env);
  }

  return make161(void 0);
};
