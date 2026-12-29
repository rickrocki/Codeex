// Metro 72 · getPlatformObjectClone
module.exports = function(H) {
  // F73
  function make73(env) {
    return H.capture(function module72(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getPlatformObjectClone = make3726(scope);
      exports.isPlatformObject = make3725(scope);
      exports.setPlatformObject = void 0;
      const global_Symbol = H.globalValue("Symbol");
      const value2 = global_Symbol("isPlatformObject");
      scope[0] = value2;
      const global_Symbol2 = H.globalValue("Symbol");
      const value3 = global_Symbol2("clonePlatformObject");
      scope[1] = value3;
      exports.setPlatformObject = make3727(scope);
      return void 0;
    }, env);
  }

  // F3725 · isPlatformObject
  function make3725(env) {
    return H.capture(function isPlatformObject(arg1) {
      const value = env[0];
      return value in arg1;
    }, env);
  }

  // F3726 · getPlatformObjectClone
  function make3726(env) {
    return H.capture(function getPlatformObjectClone(arg1) {
      const value = env[1];
      return arg1[value];
    }, env);
  }

  // F3727 · setPlatformObject
  function make3727(env) {
    return H.capture(function setPlatformObject(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r1 = arg2;
            if (typeof r3 === "function") { block = 46; continue; }
            r4 = r2[0];
            r0 = true;
            r3[r4] = r0;
            if (!r1) { block = 83; continue; }
            r5 = r2[1];
            r4 = r1.clone;
            r3[r5] = r4;
            block = 83; continue;
          case 46:
            r5 = r3.prototype;
            r4 = r2[0];
            r0 = true;
            r5[r4] = r0;
            if (!r1) { block = 83; continue; }
            r3 = r3.prototype;
            r2 = r2[1];
            r1 = r1.clone;
            r3[r2] = r1;
          case 83:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  return make73(void 0);
};
