// Metro 2261 · SponsorNotice
module.exports = function(H) {
  // F2262
  function make2262(env) {
    return H.capture(function module2261(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15936(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      const value8 = ["paywall.sponsorNotice.point1", "paywall.sponsorNotice.point2", "paywall.sponsorNotice.point3"];
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F15936 · SponsorNotice
  function make15936(env) {
    return H.capture(function SponsorNotice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r0 = null;
      return r0;
    }, env);
  }

  // F26276
  function make26276(env) {
    return H.capture(function fn26276(arg1) {
      const value = env[0];
      return value(arg1);
    }, env);
  }

  return make2262(void 0);
};
