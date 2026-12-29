// Metro 2918 · effortForModelSwitch
module.exports = function(H) {
  // F2919
  function make2919(env) {
    return H.capture(function module2918(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.effortForModelSwitch = make18769(void 0);
      return void 0;
    }, env);
  }

  // F18769 · effortForModelSwitch
  function make18769(env) {
    return H.capture(function effortForModelSwitch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r0 = void 0;
      if (!(r2 === r0)) {
        r0 = null;
        if (!(r2 === r0)) {
          r3 = arg2;
          if (r3) {
            r4 = r3.efforts;
            r3 = r4.some;
            r1 = make29659(r1);
            r1 = Reflect.apply(r3, r4, [r1]);
            if (!(r1)) {
              r1 = {forget: true};
              return r1;
            }
            r1 = {effort: null, forget: false};
            r1.effort = r2;
            return r1;
          }
        }
      }
      r1 = {forget: false};
      return r1;
    }, env);
  }

  // F29659
  function make29659(env) {
    return H.capture(function fn29659(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  return make2919(void 0);
};
