// Metro 2518 · isSessionGone
module.exports = function(H) {
  // F2519
  function make2519(env) {
    return H.capture(function module2518(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isSessionGone = make17228(scope);
      const global_Set = H.globalValue("Set");
      const value2 = ["session-not-found", "subagent-not-found"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F17228 · isSessionGone
  function make17228(env) {
    return H.capture(function isSessionGone(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r2 = "code";
          r0 = r2 in r1;
          if (r0) {
            r4 = r1.code;
            r1 = typeof r4 === "string";
            if (!(!(typeof r4 === "string"))) {
              r2 = env;
              r3 = r2[0];
              r2 = r3.has;
              r2 = Reflect.apply(r2, r3, [r4]);
              if (!(r2)) {
                r3 = "http-404";
                r2 = r4 === r3;
              }
              r1 = r2;
            }
            return r1;
          }
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  return make2519(void 0);
};
