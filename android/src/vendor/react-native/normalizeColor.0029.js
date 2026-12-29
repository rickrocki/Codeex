// Metro 29 · normalizeColor
module.exports = function(H) {
  // F30
  function make30(env) {
    return H.capture(function module29(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.default = make3231(scope);
      return void 0;
    }, env);
  }

  // F3231 · normalizeColor
  function make3231(env) {
    return H.capture(function normalizeColor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            if (!(typeof r4 === "object")) { block = 54; continue; }
            r0 = null;
            if (r4 == r0) { block = 54; continue; }
            r5 = r3[0];
            r2 = r3[1];
            r2 = r2[2];
            r1 = void 0;
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.normalizeColorObject;
            r2 = Reflect.apply(r2, r1, [r4]);
            if (!(r2 == r0)) { block = 92; continue; }
          case 54:
            if (typeof r4 === "string") { block = 74; continue; }
            if (typeof r4 === "number") { block = 74; continue; }
            r0 = void 0;
            return r0;
          case 74:
            r3 = r3[2];
            r3 = r3.default;
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r4]);
            return r3;
          case 92:
            return r2;
        }
      }
    }, env);
  }

  return make30(void 0);
};
