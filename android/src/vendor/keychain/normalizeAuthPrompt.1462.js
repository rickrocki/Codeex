// Metro 1462 · normalizeAuthPrompt
module.exports = function(H) {
  // F1463
  function make1463(env) {
    return H.capture(function module1462(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AUTH_PROMPT_DEFAULTS = void 0;
      exports.normalizeAuthPrompt = make10402(scope);
      const value2 = {title: "Authenticate to retrieve secret", cancel: "Cancel"};
      exports.AUTH_PROMPT_DEFAULTS = value2;
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F10402 · normalizeAuthPrompt
  function make10402(env) {
    return H.capture(function normalizeAuthPrompt() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arguments[0];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = {};
      }
      r3 = r6.authenticationPrompt;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = {};
      }
      r2 = env;
      r5 = r3.title;
      if (!(!(r5 === r1))) {
        r4 = r2[0];
        r5 = r4.title;
      }
      r4 = r3.cancel;
      if (!(!(r4 === r1))) {
        r2 = r2[0];
        r4 = r2.cancel;
      }
      r2 = {};
      r8 = r2;
      r7 = r6;
      r3 = H.spread(r8, r7);
      r3 = {};
      r7 = r6.authenticationPrompt;
      r8 = r3;
      r6 = H.spread(r8, r7);
      H.own(r3, "title", r5);
      H.own(r3, "cancel", r4);
      H.own(r2, "authenticationPrompt", r3);
      return r2;
    }, env);
  }

  return make1463(void 0);
};
