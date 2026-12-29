// Metro 2358 · autoScrollDrawerBy
module.exports = function(H) {
  // F2359
  function make2359(env) {
    return H.capture(function module2358(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.autoScrollDrawerBy = make16387(scope);
      exports.registerDrawerAutoScroll = make16386(scope);
      exports.resetDrawerAutoScroll = make16388(scope);
      scope[0] = null;
      return void 0;
    }, env);
  }

  // F16386 · registerDrawerAutoScroll
  function make16386(env) {
    return H.capture(function registerDrawerAutoScroll(arg1) {
      env[0] = arg1;
      return void 0;
    }, env);
  }

  // F16387 · autoScrollDrawerBy
  function make16387(env) {
    return H.capture(function autoScrollDrawerBy(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r3 = r0[0];
      r0 = 0;
      if (r3) {
        r2 = arg1;
        r1 = r3.by;
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F16388 · resetDrawerAutoScroll
  function make16388(env) {
    return H.capture(function resetDrawerAutoScroll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.reset;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2359(void 0);
};
