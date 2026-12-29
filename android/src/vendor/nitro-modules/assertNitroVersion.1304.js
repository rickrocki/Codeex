// Metro 1304 · assertNitroVersion
module.exports = function(H) {
  // F1305
  function make1305(env) {
    return H.capture(function module1304(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.assertNitroVersion = make9955(scope);
      exports.warnIfNitroVersionMismatch = make9956(scope);
      return void 0;
    }, env);
  }

  // F9955 · assertNitroVersion
  function make9955(env) {
    return H.capture(function assertNitroVersion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r5 = arg1;
      r3 = r5.version;
      r4 = r1[0];
      r2 = r1[1];
      r1 = r2[0];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.version;
      if (!(!(r3 === r1))) {
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r7 = r5.version;
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r9 = r2.version;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r8 = ". ";
      r10 = " and once with JS version ";
      r12 = "Nitro was installed twice: once with native version ";
      r11 = r7;
      r2 = Reflect.apply(r5, r12, [r11, r10, r9, r8]);
      r1 = "This usually means different versions of Nitro exist in node_modules (e.g. in monorepos or double-linked setups).";
      r11 = r2 + r1;
      r2 = void 0;
      r12 = r2;
      r1 = Reflect.construct(r3, [r11]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F9956 · warnIfNitroVersionMismatch
  function make9956(env) {
    return H.capture(function warnIfNitroVersionMismatch(arg1) {
      arg1.version;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      value4.version;
      return void 0;
    }, env);
  }

  return make1305(void 0);
};
