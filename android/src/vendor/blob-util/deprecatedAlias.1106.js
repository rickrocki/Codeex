// Metro 1106 · deprecatedAlias
module.exports = function(H) {
  // F1107
  function make1107(env) {
    return H.capture(function module1106(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deprecatedAlias = make8239(scope);
      exports.warnOnce = make8238(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F8238 · warnOnce
  function make8238(env) {
    return H.capture(function warnOnce(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = env;
      r2 = r1[0];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      if (!(r1)) {
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F8239 · deprecatedAlias
  function make8239(env) {
    return H.capture(function deprecatedAlias(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      return make21299(scope);
    }, env);
  }

  // F21299
  function make21299(env) {
    return H.capture(function fn21299() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r11 = 0;
      r4 = H.rest(arguments, r11);
      r6 = r2[0];
      r8 = r2[1];
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r7 = r3.concat;
      r5 = " is deprecated and will be removed; use ReactNativeBlobUtil.";
      r3 = "ReactNativeBlobUtil.";
      r3 = Reflect.apply(r7, r3, [r6, r5, r8]);
      r3 = env.p;
      r5 = r3[0];
      r3 = r5.has;
      r3 = Reflect.apply(r3, r5, [r6]);
      if (!(r3)) {
        r3 = r5.add;
        r3 = Reflect.apply(r3, r5, [r6]);
      }
      r3 = r2[2];
      r2 = [];
      r11 = r2;
      r10 = r4;
      r9 = 0;
      r0 = H.append(r11, r10, r9);
      r9 = void 0;
      r11 = r3;
      r10 = r2;
      r2 = Reflect.apply(r11, r9, r10);
      return r2;
    }, env);
  }

  return make1107(void 0);
};
