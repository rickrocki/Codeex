// Metro 2559 · consumeStreamBaseline
module.exports = function(H) {
  // F2560
  function make2560(env) {
    return H.capture(function module2559(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.consumeStreamBaseline = make17442(scope);
      return void 0;
    }, env);
  }

  // F17442 · consumeStreamBaseline
  function make17442(env) {
    return H.capture(function consumeStreamBaseline(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      if (r2) {
        r4 = arg2;
        r3 = "assistant/chunk";
        if (!(!(r4 === r3))) {
          r4 = env;
          r5 = arg3;
          r7 = arg4;
          r8 = arg5;
          r3 = arg6;
          r6 = r7.cancelPending;
          r6 = Reflect.apply(r6, r7, []);
          r6 = r4[0];
          r4 = r4[1];
          r7 = r4[0];
          r0 = void 0;
          r7 = Reflect.apply(r6, r0, [r7]);
          r7 = r7.dropFrozenDrafts;
          r7 = Reflect.apply(r7, r0, [r8]);
          r4 = r4[1];
          r4 = Reflect.apply(r6, r0, [r4]);
          r4 = r4.clearStreamDrafts;
          r1 = true;
          r4 = Reflect.apply(r4, r0, [r5, r1]);
          r1 = false;
          r3.current = r1;
          return r1;
        }
      }
      return r2;
    }, env);
  }

  return make2560(void 0);
};
