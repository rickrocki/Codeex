// Metro 1203 · reportRetryResult
module.exports = function(H) {
  // F1204
  function make1204(env) {
    return H.capture(function module1203(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.reportRetryResult = make9229(scope);
      return void 0;
    }, env);
  }

  // F9229 · reportRetryResult
  function make9229(env) {
    return H.capture(function reportRetryResult(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r4 = arg1;
      r3 = arg2;
      r5 = r1[0];
      r1 = r1[1];
      r2 = r1[0];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.showToast;
      if (!(r3)) {
        r6 = r1[1];
        r6 = Reflect.apply(r5, r0, [r6]);
        r7 = r6.translate;
        r6 = r1[2];
        r6 = Reflect.apply(r5, r0, [r6]);
        r6 = r6.MESSAGES;
        r1 = r1[3];
        r1 = Reflect.apply(r5, r0, [r1]);
        r5 = r1.SOURCE_LANGUAGE;
        r1 = "common.retryFailed";
        if (r4) {
          r1 = "common.retryDone";
        }
        r3 = Reflect.apply(r7, r0, [r6, r5, r1]);
      }
      r1 = {text: null, tone: null};
      r1.text = r3;
      r3 = "warn";
      if (r4) {
        r3 = "success";
      }
      r1.tone = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  return make1204(void 0);
};
