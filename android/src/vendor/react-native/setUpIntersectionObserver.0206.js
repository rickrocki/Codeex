// Metro 206 · setUpIntersectionObserver
module.exports = function(H) {
  // F207
  function make207(env) {
    return H.capture(function module206(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4458(scope);
      scope[2] = false;
      return void 0;
    }, env);
  }

  // F4458 · setUpIntersectionObserver
  function make4458(env) {
    return H.capture(function setUpIntersectionObserver() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[2];
      if (!(r0)) {
        r0 = true;
        r1[2] = r0;
        r3 = r1[0];
        r2 = r1[1];
        r4 = r2[0];
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "IntersectionObserver";
        r4 = make19530(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r2 = r2[0];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.polyfillGlobal;
        r2 = "IntersectionObserverEntry";
        r1 = make19531(r1);
        r1 = Reflect.apply(r3, r0, [r2, r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19530
  function make19530(env) {
    return H.capture(function fn19530() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F19531
  function make19531(env) {
    return H.capture(function fn19531() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.IntersectionObserverEntry_public;
    }, env);
  }

  return make207(void 0);
};
