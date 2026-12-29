// Metro 1218 · DeliverableCancelledError
module.exports = function(H) {
  // F1219
  function make1219(env) {
    return H.capture(function module1218(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DeliverableCancelledError = void 0;
      exports.DeliverableRangeUnsupportedError = void 0;
      const global_Error = H.globalValue("Error");
      const value2 = H.derived(make9308(scope), global_Error);
      scope[0] = value2;
      exports.DeliverableCancelledError = value2;
      const global_Error2 = H.globalValue("Error");
      const value3 = H.derived(make9309(scope), global_Error2);
      scope[1] = value3;
      exports.DeliverableRangeUnsupportedError = value3;
      return void 0;
    }, env);
  }

  // F9308 · DeliverableCancelledError
  function make9308(env) {
    return H.capture(function DeliverableCancelledError() {
      "use strict";
      const get_target = new.target;
      const value = env[0];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, ["cancelled"], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.name = "DeliverableCancelledError";
      return value4;
    }, env);
  }

  // F9309 · DeliverableRangeUnsupportedError
  function make9309(env) {
    return H.capture(function DeliverableRangeUnsupportedError() {
      "use strict";
      const get_target = new.target;
      const value = env[1];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, ["range-unsupported"], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.name = "DeliverableRangeUnsupportedError";
      return value4;
    }, env);
  }

  return make1219(void 0);
};
