// Metro 1322 · useMemoizedConstraints
module.exports = function(H) {
  // F1323
  function make1323(env) {
    return H.capture(function module1322(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make9978(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useMemoizedConstraints = make9979(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F9978 · isEqual
  function make9978(env) {
    return H.capture(function isEqual(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r6 = arg1;
            r4[0] = r6;
            r5 = arg2;
            r4[1] = r5;
            r7 = globalThis;
            r9 = H.globalValue("Object");
            r8 = r9.is;
            r8 = Reflect.apply(r8, r9, [r6, r5]);
            if (r8) { block = 361; continue; }
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (r8) { block = 283; continue; }
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r8 = Reflect.apply(r8, r9, [r5]);
            if (r8) { block = 283; continue; }
            r2 = false;
            r0 = false;
            if (!(typeof r6 === "object")) { block = 149; continue; }
            r3 = null;
            r0 = false;
            if (r6 === r3) { block = 149; continue; }
            r9 = H.globalValue("Object");
            r8 = r9.getPrototypeOf;
            r8 = Reflect.apply(r8, r9, [r6]);
            r9 = H.globalValue("Object");
            r9 = r9.prototype;
            r1 = r8 === r9;
            if (r1) { block = 146; continue; }
            r1 = r8 === r3;
          case 146:
            r0 = r1;
          case 149:
            if (!r0) { block = 215; continue; }
            r0 = false;
            if (!(typeof r5 === "object")) { block = 212; continue; }
            r3 = null;
            r0 = false;
            if (r5 === r3) { block = 212; continue; }
            r9 = H.globalValue("Object");
            r8 = r9.getPrototypeOf;
            r8 = Reflect.apply(r8, r9, [r5]);
            r9 = H.globalValue("Object");
            r9 = r9.prototype;
            r1 = r8 === r9;
            if (r1) { block = 209; continue; }
            r1 = r8 === r3;
          case 209:
            r0 = r1;
          case 212:
            if (r0) { block = 217; continue; }
          case 215:
            return r2;
          case 217:
            r9 = H.globalValue("Object");
            r8 = r9.keys;
            r10 = Reflect.apply(r8, r9, [r6]);
            r9 = H.globalValue("Object");
            r8 = r9.keys;
            r8 = Reflect.apply(r8, r9, [r5]);
            r9 = r10.length;
            r8 = r8.length;
            if (!(r9 === r8)) { block = 281; continue; }
            r9 = r10.every;
            r8 = make22414(r4);
            r8 = Reflect.apply(r9, r10, [r8]);
            return r8;
          case 281:
            return r2;
          case 283:
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r8 = Reflect.apply(r8, r9, [r6]);
            if (!r8) { block = 321; continue; }
            r8 = H.globalValue("Array");
            r7 = r8.isArray;
            r7 = Reflect.apply(r7, r8, [r5]);
            if (r7) { block = 325; continue; }
          case 321:
            r2 = false;
            return r2;
          case 325:
            r7 = r6.length;
            r5 = r5.length;
            if (!(r7 === r5)) { block = 357; continue; }
            r5 = r6.every;
            r4 = make22413(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            return r4;
          case 357:
            r2 = false;
            return r2;
          case 361:
            r2 = true;
            return r2;
        }
      }
    }, env);
  }

  // F9979 · useMemoizedConstraints
  function make9979(env) {
    return H.capture(function useMemoizedConstraints(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = arg1;
      r1 = r3[0];
      r1 = r1.useRef;
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      r4 = r3[1];
      r3 = r1.current;
      r3 = Reflect.apply(r4, r0, [r3, r2]);
      if (!(r3)) {
        r1.current = r2;
      }
      r1 = r1.current;
      return r1;
    }, env);
  }

  // F22413
  function make22413(env) {
    return H.capture(function fn22413(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[1];
      const value3 = value2[arg2];
      return value(arg1, value3);
    }, env);
  }

  // F22414
  function make22414(env) {
    return H.capture(function fn22414(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = arg1;
      r2 = r3[1];
      r1 = r5 in r2;
      if (r1) {
        r4 = env.p;
        r4 = r4[1];
        r3 = r3[0];
        r3 = r3[r5];
        r2 = r2[r5];
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r2]);
      }
      return r1;
    }, env);
  }

  return make1323(void 0);
};
