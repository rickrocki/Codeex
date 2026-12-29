// Metro 2247 · mailtoUrl
module.exports = function(H) {
  // F2248
  function make2248(env) {
    return H.capture(function module2247(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEVELOPER_EMAILS = void 0;
      exports.mailtoUrl = make15796(scope);
      const value2 = ["admin@wnluo.com", "wnluo2@gmail.com"];
      exports.DEVELOPER_EMAILS = value2;
      scope[0] = value2;
      scope[1] = 1500;
      return void 0;
    }, env);
  }

  // F15796 · mailtoUrl
  function make15796(env) {
    return H.capture(function mailtoUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r5 = arg2;
      r3 = r5.length;
      r1 = r2[1];
      r4 = r5;
      if (!(!(r3 > r1))) {
        r3 = r5.slice;
        r0 = 0;
        r7 = Reflect.apply(r3, r5, [r0, r1]);
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r6 = r3.concat;
        r5 = "…";
        r3 = "";
        r4 = Reflect.apply(r6, r3, [r7, r5]);
      }
      r5 = arg1;
      r6 = r2[0];
      r3 = r6.join;
      r2 = ",";
      r8 = Reflect.apply(r3, r6, [r2]);
      r2 = globalThis;
      r3 = H.globalValue("encodeURIComponent");
      r1 = void 0;
      r11 = Reflect.apply(r3, r1, [r5]);
      r3 = H.globalValue("encodeURIComponent");
      r9 = Reflect.apply(r3, r1, [r4]);
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r10 = "&body=";
      r12 = "?subject=";
      r14 = "mailto:";
      r13 = r8;
      r2 = Reflect.apply(r5, r14, [r13, r12, r11, r10, r9]);
      return r2;
    }, env);
  }

  return make2248(void 0);
};
