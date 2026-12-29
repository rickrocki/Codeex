// Metro 2488 · consumeNetworkReportRequest
module.exports = function(H) {
  // F2489
  function make2489(env) {
    return H.capture(function module2488(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.consumeNetworkReportRequest = make17106(scope);
      exports.requestNetworkReport = make17105(scope);
      exports.subscribeNetworkReportRequest = make17107(scope);
      scope[0] = null;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F17105 · requestNetworkReport
  function make17105(env) {
    return H.capture(function requestNetworkReport(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r3 = arg2;
      r2 = {deviceId: null, deviceName: null};
      r2.deviceId = r4;
      r2.deviceName = r3;
      r1[0] = r2;
      r3 = r1[1];
      r2 = r3.forEach;
      r0 = void 0;
      r1 = make27452(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F17106 · consumeNetworkReportRequest
  function make17106(env) {
    return H.capture(function consumeNetworkReportRequest() {
      const value = env[0];
      env[0] = null;
      return value;
    }, env);
  }

  // F17107 · subscribeNetworkReportRequest
  function make17107(env) {
    return H.capture(function subscribeNetworkReportRequest(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27453(scope);
    }, env);
  }

  // F27452
  function make27452(env) {
    return H.capture(function fn27452(arg1) {
      return arg1();
    }, env);
  }

  // F27453
  function make27453(env) {
    return H.capture(function fn27453() {
      const get_p = env.p;
      const value = get_p[1];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2489(void 0);
};
