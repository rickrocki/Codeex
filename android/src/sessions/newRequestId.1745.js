// Metro 1745 · newRequestId
module.exports = function(H) {
  // F1746
  function make1746(env) {
    return H.capture(function module1745(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.newRequestId = make12005(scope);
      scope[0] = 0;
      return void 0;
    }, env);
  }

  // F12005 · newRequestId
  function make12005(env) {
    return H.capture(function newRequestId() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r10 = arguments[0];
      r3 = void 0;
      if (!(!(r10 === r3))) {
        r10 = "req";
      }
      r5 = env;
      r3 = r5[0];
      r1 = 1000000;
      r0 = 1;
      r0 = r3 + r0;
      r0 = r0 % r1;
      r5[0] = r0;
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.random;
      r7 = Reflect.apply(r6, r7, []);
      r6 = r7.toString;
      r0 = 36;
      r7 = Reflect.apply(r6, r7, [r0]);
      r6 = r7.slice;
      r2 = 10;
      r1 = 2;
      r11 = Reflect.apply(r6, r7, [r1, r2]);
      r7 = H.globalValue("Date");
      r6 = r7.now;
      r7 = Reflect.apply(r6, r7, []);
      r6 = r7.toString;
      r15 = Reflect.apply(r6, r7, [r0]);
      r3 = r5[0];
      r5 = r3.toString;
      r13 = Reflect.apply(r5, r3, [r0]);
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = "-";
      r18 = "";
      r17 = r10;
      r16 = r5;
      r14 = r5;
      r12 = r5;
      r4 = Reflect.apply(r6, r18, [r17, r16, r15, r14, r13, r12, r11]);
      return r4;
    }, env);
  }

  return make1746(void 0);
};
