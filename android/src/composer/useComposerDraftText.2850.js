// Metro 2850 · useComposerDraftText
module.exports = function(H) {
  // F2851
  function make2851(env) {
    return H.capture(function module2850(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposerDraftText = make18520(scope);
      return void 0;
    }, env);
  }

  // F18520 · useComposerDraftText
  function make18520(env) {
    return H.capture(function useComposerDraftText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = arg2;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.useDraftText;
      r2 = arg1;
      r2 = Reflect.apply(r3, r0, [r2]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make2851(void 0);
};
