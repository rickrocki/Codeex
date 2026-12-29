// Metro 705 · inherits
module.exports = function(H) {
  // F706
  function make706(env) {
    return H.capture(function module705(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      moduleRecord.exports = make6526(scope);
      const get_exports = moduleRecord.exports;
      get_exports.__esModule = true;
      const get_exports2 = moduleRecord.exports;
      const get_exports3 = moduleRecord.exports;
      get_exports2.default = get_exports3;
      return void 0;
    }, env);
  }

  // F6526 · _inherits
  function make6526(env) {
    return H.capture(function _inherits(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg2;
            if (typeof r3 === "function") { block = 20; continue; }
            r0 = null;
            if (!(r0 === r3)) { block = 150; continue; }
          case 20:
            r1 = globalThis;
            r7 = H.globalValue("Object");
            r6 = r7.create;
            r5 = r3;
            if (!r5) { block = 44; continue; }
            r5 = r3.prototype;
          case 44:
            r2 = arg1;
            r4 = {constructor: null};
            r8 = {value: null, writable: true, configurable: true};
            r8.value = r2;
            r4.constructor = r8;
            r4 = Reflect.apply(r6, r7, [r5, r4]);
            r2.prototype = r4;
            r6 = H.globalValue("Object");
            r5 = r6.defineProperty;
            r4 = "prototype";
            r1 = {writable: false};
            r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
            if (!r3) { block = 146; continue; }
            r1 = env;
            r4 = r1[0];
            r1 = r1[1];
            r1 = r1[0];
            r0 = void 0;
            r1 = Reflect.apply(r4, r0, [r1]);
            r1 = Reflect.apply(r1, r0, [r2, r3]);
          case 146:
            r0 = void 0;
            return r0;
          case 150:
            r1 = globalThis;
            r3 = H.globalValue("TypeError");
            r2 = void 0;
            r11 = "Super expression must either be null or a function";
            r12 = r2;
            r1 = Reflect.construct(r3, [r11]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  return make706(void 0);
};
