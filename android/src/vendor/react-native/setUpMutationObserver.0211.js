// Metro 211 · setUpMutationObserver
module.exports = function(H) {
  // F212
  function make212(env) {
    return H.capture(function module211(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4492(scope);
      scope[2] = false;
      return void 0;
    }, env);
  }

  // F4492 · setUpMutationObserver
  function make4492(env) {
    return H.capture(function setUpMutationObserver() {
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
        r5 = "MutationObserver";
        r4 = make19538(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r2 = r2[0];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.polyfillGlobal;
        r2 = "MutationRecord";
        r1 = make19539(r1);
        r1 = Reflect.apply(r3, r0, [r2, r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19538
  function make19538(env) {
    return H.capture(function fn19538() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F19539
  function make19539(env) {
    return H.capture(function fn19539() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.MutationRecord_public;
    }, env);
  }

  return make212(void 0);
};
