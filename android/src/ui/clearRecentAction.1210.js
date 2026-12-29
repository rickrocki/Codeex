// Metro 1210 · clearRecentAction
module.exports = function(H) {
  // F1211
  function make1211(env) {
    return H.capture(function module1210(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RECENT_ACTION_TTL_MS = void 0;
      exports.clearRecentAction = make9255(scope);
      exports.noteRecentAction = make9253(scope);
      exports.recentAction = make9254(scope);
      exports.RECENT_ACTION_TTL_MS = 60000;
      scope[0] = 60000;
      scope[1] = null;
      return void 0;
    }, env);
  }

  // F9253 · noteRecentAction
  function make9253(env) {
    return H.capture(function noteRecentAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = globalThis;
        r2 = H.globalValue("Date");
        r1 = r2.now;
        r3 = Reflect.apply(r1, r2, []);
      }
      r2 = arg1;
      r4 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r4 = Reflect.apply(r1, r2, []);
      }
      if (!(r4)) {
        return r0;
      }
      r2 = env;
      r1 = {label: null, at: null};
      r1.label = r4;
      r1.at = r3;
      r2[1] = r1;
      return r0;
    }, env);
  }

  // F9254 · recentAction
  function make9254(env) {
    return H.capture(function recentAction() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[0];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r5 = Reflect.apply(r2, r3, []);
      }
      r3 = env;
      r4 = arguments[1];
      if (!(!(r4 === r1))) {
        r4 = r3[0];
      }
      r2 = r3[1];
      if (!(r2)) {
        r1 = null;
        return r1;
      }
      r2 = globalThis;
      r6 = H.globalValue("Number");
      r2 = r6.isFinite;
      r2 = Reflect.apply(r2, r6, [r4]);
      if (r2) {
        r0 = 0;
        if (!(r4 <= r0)) {
          r2 = r3[1];
          r2 = r2.at;
          r2 = r5 - r2;
          r1 = r2 <= r4;
          r2 = null;
          if (r1) {
            r2 = r3[1];
          }
          return r2;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F9255 · clearRecentAction
  function make9255(env) {
    return H.capture(function clearRecentAction() {
      env[1] = null;
      return void 0;
    }, env);
  }

  return make1211(void 0);
};
