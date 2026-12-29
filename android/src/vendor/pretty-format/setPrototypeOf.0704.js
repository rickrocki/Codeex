// Metro 704 · setPrototypeOf
module.exports = function(H) {
  // F705
  function make705(env) {
    return H.capture(function module704(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = moduleRecord;
      const fn__setPrototypeOf = make6525(scope);
      scope[1] = fn__setPrototypeOf;
      moduleRecord.exports = fn__setPrototypeOf;
      const get_exports = moduleRecord.exports;
      get_exports.__esModule = true;
      const get_exports2 = moduleRecord.exports;
      const get_exports3 = moduleRecord.exports;
      get_exports2.default = get_exports3;
      return void 0;
    }, env);
  }

  // F6525 · _setPrototypeOf
  function make6525(env) {
    return H.capture(function _setPrototypeOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = r1[0];
      r2 = globalThis;
      r3 = H.globalValue("Object");
      r3 = r3.setPrototypeOf;
      if (!(r3)) {
        r0 = void 0;
        r5 = make20552(r0);
      } else {
        r2 = H.globalValue("Object");
        r3 = r2.setPrototypeOf;
        r2 = r3.bind;
        r5 = Reflect.apply(r2, r3, []);
      }
      r3 = arg1;
      r2 = arg2;
      r1[1] = r5;
      r4.exports = r5;
      r5 = r4.exports;
      r0 = true;
      r5.__esModule = r0;
      r5 = r4.exports;
      r4 = r4.exports;
      r5.default = r4;
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r3, r2]);
      return r1;
    }, env);
  }

  // F20552
  function make20552(env) {
    return H.capture(function fn20552(arg1, arg2) {
      arg1.__proto__ = arg2;
      return arg1;
    }, env);
  }

  return make705(void 0);
};
