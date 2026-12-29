// Metro 1216 · withDownloadRetry
module.exports = function(H) {
  // F1217
  function make1217(env) {
    return H.capture(function module1216(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.withDownloadRetry = make9302(scope);
      return void 0;
    }, env);
  }

  // F9302 · withDownloadRetry
  function make9302(env) {
    return H.capture(function withDownloadRetry(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_runDownloadWithRetry = value4.runDownloadWithRetry;
      const value5 = {signal: null, onWaiting: null, subscribeWake: null};
      value5.signal = arg2;
      value5.onWaiting = arg3;
      value5.subscribeWake = make21947(env);
      return get_runDownloadWithRetry(arg1, value5);
    }, env);
  }

  // F21947 · subscribeWake
  function make21947(env) {
    return H.capture(function subscribeWake(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_subscribeNetworkChange = value4.subscribeNetworkChange;
      const value5 = make31390(scope);
      return get_subscribeNetworkChange(value5);
    }, env);
  }

  // F31390
  function make31390(env) {
    return H.capture(function fn31390(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = "restored";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.isRecentFlapRestore;
        r1 = Reflect.apply(r1, r0, []);
        if (!(r1)) {
          r1 = env;
          r1 = r1[0];
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1217(void 0);
};
