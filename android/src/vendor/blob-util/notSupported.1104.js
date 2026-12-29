// Metro 1104 · notSupported
module.exports = function(H) {
  // F1105
  function make1105(env) {
    return H.capture(function module1104(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.notSupported = make8234(scope);
      exports.platformOnly = make8235(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = {android: "Android", ios: "iOS", windows: "Windows"};
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F8234 · notSupported
  function make8234(env) {
    return H.capture(function notSupported(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r4 = arg1;
      r2 = r5[0];
      r1 = r5[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = r1.addCode;
      r1 = globalThis;
      r2 = H.globalValue("Error");
      r5 = r5[2];
      r7 = r5[r4];
      if (!(r7)) {
        r7 = r4;
      }
      r6 = arg2;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = " is only available on ";
      r1 = "";
      r10 = Reflect.apply(r5, r1, [r6, r4, r7]);
      r4 = void 0;
      r11 = r4;
      r1 = Reflect.construct(r2, [r10]);
      r2 = "ENOTSUP";
      r1 = H.isObject(r1) ? r1 : r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F8235 · platformOnly
  function make8235(env) {
    return H.capture(function platformOnly(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      return make21297(scope);
    }, env);
  }

  // F21297
  function make21297(env) {
    return H.capture(function fn21297() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r15 = 0;
      r5 = H.rest(arguments, r15);
      r9 = r3[0];
      r2 = "android";
      if (!(r2 === r9)) {
        r2 = globalThis;
        r6 = H.globalValue("Promise");
        r4 = r6.reject;
        r10 = env.p;
        r12 = r3[1];
        r8 = r10[0];
        r7 = r10[1];
        r7 = r7[1];
        r1 = void 0;
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = r7.addCode;
        r7 = H.globalValue("Error");
        r10 = r10[2];
        r11 = r10[r9];
        if (!(r11)) {
          r11 = r9;
        }
        r2 = H.globalValue("HermesInternal");
        r10 = r2.concat;
        r9 = " is only available on ";
        r2 = "";
        r15 = Reflect.apply(r10, r2, [r12, r9, r11]);
        r9 = void 0;
        r16 = r9;
        r2 = Reflect.construct(r7, [r15]);
        r7 = "ENOTSUP";
        r2 = H.isObject(r2) ? r2 : r9;
        r2 = Reflect.apply(r8, r1, [r7, r2]);
        r2 = Reflect.apply(r4, r6, [r2]);
      } else {
        r4 = r3[2];
        r3 = [];
        r15 = r3;
        r14 = r5;
        r13 = 0;
        r0 = H.append(r15, r14, r13);
        r13 = void 0;
        r15 = r4;
        r14 = r3;
        r2 = Reflect.apply(r15, r13, r14);
      }
      return r2;
    }, env);
  }

  return make1105(void 0);
};
