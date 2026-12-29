// Metro 684 · bundleValueUnpacker
module.exports = function(H) {
  // F685
  function make685(env) {
    return H.capture(function module684(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.bundleValueUnpacker = make6374(scope);
      const global_globalThis = H.globalValue("globalThis");
      const get___r = global_globalThis.__r;
      scope[0] = get___r;
      return void 0;
    }, env);
  }

  // F6374 · bundleValueUnpacker
  function make6374(env) {
    return H.capture(function bundleValueUnpacker(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r2 = r3.__workletHash;
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = globalThis;
        r5 = H.globalValue("Error");
        r6 = H.globalValue("globalThis");
        r4 = r6._toString;
        r7 = Reflect.apply(r4, r6, [r3]);
        r1 = H.globalValue("HermesInternal");
        r6 = r1.concat;
        r4 = "\".";
        r1 = "[Worklets] Data type not recognized by value unpacker: \"";
        r9 = Reflect.apply(r6, r1, [r7, r4]);
        r4 = void 0;
        r10 = r4;
        r1 = Reflect.construct(r5, [r9]);
        r1 = H.isObject(r1) ? r1 : r4;
        throw r1;
      }
      r1 = env;
      r3 = r3.__closure;
      r1 = r1[0];
      r1 = Reflect.apply(r1, r0, [r2]);
      r2 = r1.default;
      r1 = r2;
      if (!(r3 === r0)) {
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  return make685(void 0);
};
