// Metro 2270 · settledHeightOf
module.exports = function(H) {
  // F2271
  function make2271(env) {
    return H.capture(function module2270(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ANIMATE_HEIGHT_MAX_VIEWPORTS = void 0;
      exports.settledHeightOf = make15957(void 0);
      exports.shouldAnimateHeight = make15956(scope);
      exports.ANIMATE_HEIGHT_MAX_VIEWPORTS = 1;
      scope[0] = 1;
      return void 0;
    }, env);
  }

  // F15956 · shouldAnimateHeight
  function make15956(env) {
    return H.capture(function shouldAnimateHeight(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r4 = globalThis;
      r5 = H.globalValue("Number");
      r3 = r5.isFinite;
      r3 = Reflect.apply(r3, r5, [r2]);
      if (r3) {
        r0 = 0;
        if (!(r2 <= r0)) {
          r3 = arg2;
          r5 = H.globalValue("Number");
          r4 = r5.isFinite;
          r4 = Reflect.apply(r4, r5, [r3]);
          if (r4) {
            if (!(r3 <= r0)) {
              r4 = env;
              r1 = r4[0];
              r0 = r3 * r1;
              r1 = r2 <= r0;
              return r1;
            }
          }
          r1 = true;
          return r1;
        }
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F15957 · settledHeightOf
  function make15957(env) {
    return H.capture(function settledHeightOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg2;
      r4 = globalThis;
      r5 = H.globalValue("Number");
      r2 = r5.isFinite;
      r2 = Reflect.apply(r2, r5, [r3]);
      if (r2) {
        r0 = 0;
        if (!(r3 <= r0)) {
          r2 = arg1;
          r6 = H.globalValue("Number");
          r5 = r6.isFinite;
          r5 = Reflect.apply(r5, r6, [r2]);
          if (!(r5)) {
            return r3;
          }
          r5 = H.globalValue("Math");
          r4 = r5.abs;
          r2 = r3 - r2;
          r2 = Reflect.apply(r4, r5, [r2]);
          r0 = 0.5;
          r1 = r2 >= r0;
          r2 = null;
          if (r1) {
            r2 = r3;
          }
          return r2;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  return make2271(void 0);
};
