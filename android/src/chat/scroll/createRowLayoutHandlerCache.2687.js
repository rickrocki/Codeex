// Metro 2687 · createRowLayoutHandlerCache
module.exports = function(H) {
  // F2688
  function make2688(env) {
    return H.capture(function module2687(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createRowLayoutHandlerCache = make17949(void 0);
      return void 0;
    }, env);
  }

  // F17949 · createRowLayoutHandlerCache
  function make17949(env) {
    return H.capture(function createRowLayoutHandlerCache() {
      const scope = H.scope(env);
      const global_WeakMap = H.globalValue("WeakMap");
      const value = Reflect.construct(global_WeakMap, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      return make28437(scope);
    }, env);
  }

  // F28437 · handlerFor
  function make28437(env) {
    return H.capture(function handlerFor(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = H.scope(null);
            r7 = arg1;
            r6 = arg2;
            r3[0] = r6;
            r5 = arg3;
            r3[1] = r5;
            r4 = arg4;
            r3[2] = r4;
            r12 = r7.id;
            r3[3] = r12;
            r11 = r7.kind;
            r3[4] = r11;
            r2 = r7.item;
            r0 = null;
            r1 = r2 == r0;
            r10 = void 0;
            if (r1) { block = 69; continue; }
            r10 = r2.role;
          case 69:
            r3[5] = r10;
            r2 = r7.item;
            r0 = r2 == r0;
            r9 = void 0;
            if (r0) { block = 92; continue; }
            r9 = r2.text;
          case 92:
            r2 = env;
            r3[6] = r9;
            r8 = [];
            r8[0] = r12;
            r8[1] = r11;
            r8[2] = r10;
            r8[3] = r9;
            r8[4] = r6;
            r8[5] = r5;
            r8[6] = r4;
            r6 = r2[0];
            r2 = r6.get;
            r2 = Reflect.apply(r2, r6, [r7]);
            r3[7] = r2;
            if (!r2) { block = 191; continue; }
            r4 = r2.deps;
            r5 = r4.length;
            r4 = r8.length;
            if (!(r5 === r4)) { block = 191; continue; }
            r5 = r8.every;
            r4 = make34806(r3);
            r4 = Reflect.apply(r5, r8, [r4]);
            if (r4) { block = 223; continue; }
          case 191:
            r3 = make34807(r3);
            r5 = r6.set;
            r4 = {deps: null, handler: null};
            r4.deps = r8;
            r4.handler = r3;
            r4 = Reflect.apply(r5, r6, [r7, r4]);
            return r3;
          case 223:
            r2 = r2.handler;
            return r2;
        }
      }
    }, env);
  }

  // F34806
  function make34806(env) {
    return H.capture(function fn34806(arg1, arg2) {
      const global_Object = H.globalValue("Object");
      const get_is = global_Object.is;
      const value = env[7];
      const get_deps = value.deps;
      const value2 = get_deps[arg2];
      return Reflect.apply(get_is, global_Object, [arg1, value2]);
    }, env);
  }

  // F34807 · handler
  function make34807(env) {
    return H.capture(function handler(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r4 = r1[0];
            r3 = r1[3];
            r2 = arg1;
            r2 = r2.nativeEvent;
            r2 = r2.layout;
            r2 = r2.height;
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r3, r2]);
            r2 = r1[2];
            if (!r2) { block = 76; continue; }
            r3 = r1[4];
            r2 = "message";
            if (!(r3 === r2)) { block = 76; continue; }
            r3 = r1[5];
            r2 = "assistant";
            if (!(r3 === r2)) { block = 76; continue; }
            r2 = r1[6];
            if (r2) { block = 84; continue; }
          case 76:
            r1 = r1[1];
            r1 = Reflect.apply(r1, r0, []);
          case 84:
            return r0;
        }
      }
    }, env);
  }

  return make2688(void 0);
};
