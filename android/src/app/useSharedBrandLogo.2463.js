// Metro 2463 · useSharedBrandLogo
module.exports = function(H) {
  // F2464
  function make2464(env) {
    return H.capture(function module2463(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make16993(scope);
      scope[4] = make16994(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useSharedBrandLogo = make16992(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F16992 · useSharedBrandLogo
  function make16992(env) {
    return H.capture(function useSharedBrandLogo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[1];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 1;
      r5 = Reflect.apply(r3, r1, [r0]);
      r4 = r5[0];
      r3 = globalThis;
      r7 = H.globalValue("Symbol");
      r6 = r7.for;
      r3 = "react.memo_cache_sentinel";
      r3 = Reflect.apply(r6, r7, [r3]);
      if (!(r4 === r3)) {
        r4 = r5[0];
      } else {
        r3 = [];
        r0 = 0;
        r5[r0] = r3;
        r4 = r3;
      }
      r3 = r2[2];
      r3 = r3.useEffect;
      r2 = r2[3];
      r2 = Reflect.apply(r3, r1, [r2, r4]);
      return r1;
    }, env);
  }

  // F16993 · _temp2
  function make16993(env) {
    return H.capture(function _temp2() {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_getBrand = value5.getBrand;
      const value6 = get_getBrand();
      const value7 = value3[3];
      const value8 = value2(value7);
      const get_syncSharedBrandLogo = value8.syncSharedBrandLogo;
      const get_logoUri = value6.logoUri;
      get_syncSharedBrandLogo(get_logoUri);
      const value9 = value3[3];
      const value10 = value2(value9);
      const get_syncSharedCardLogo = value10.syncSharedCardLogo;
      const get_cardLogoUri = value6.cardLogoUri;
      get_syncSharedCardLogo(get_cardLogoUri);
      const value11 = value3[2];
      const value12 = value2(value11);
      const get_subscribeBrand = value12.subscribeBrand;
      return get_subscribeBrand(value);
    }, env);
  }

  // F16994 · _temp
  function make16994(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_getBrand = value4.getBrand;
      const value5 = get_getBrand();
      const value6 = value2[3];
      const value7 = value(value6);
      const get_syncSharedBrandLogo = value7.syncSharedBrandLogo;
      const get_logoUri = value5.logoUri;
      get_syncSharedBrandLogo(get_logoUri);
      const value8 = value2[3];
      const value9 = value(value8);
      const get_syncSharedCardLogo = value9.syncSharedCardLogo;
      const get_cardLogoUri = value5.cardLogoUri;
      get_syncSharedCardLogo(get_cardLogoUri);
      return void 0;
    }, env);
  }

  return make2464(void 0);
};
