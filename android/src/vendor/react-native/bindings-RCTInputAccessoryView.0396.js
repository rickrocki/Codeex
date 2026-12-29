// Metro 396 · bindings-RCTInputAccessoryView
module.exports = function(H) {
  // F397
  function make397(env) {
    return H.capture(function module396(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = exports;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const value2 = {};
      scope[1] = value2;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make5367(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "default", value3]);
      const value4 = dependencies[0];
      const imported = metroRequire(value4);
      const get_default = imported.default;
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const value6 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value6;
      const global_Object3 = H.globalValue("Object");
      const get_keys = global_Object3.keys;
      const value7 = Reflect.apply(get_keys, global_Object3, [value6]);
      const get_forEach = value7.forEach;
      const value8 = make5368(scope);
      Reflect.apply(get_forEach, value7, [value8]);
      return void 0;
    }, env);
  }

  // F5367 · get
  function make5367(env) {
    return H.capture(function get() {
      const value = env[2];
      return value.default;
    }, env);
  }

  // F5368
  function make5368(env) {
    return H.capture(function fn5368(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = H.scope(env);
            r5 = arg1;
            r6[0] = r5;
            r1 = "default";
            if (r5 === r1) { block = 155; continue; }
            r1 = "__esModule";
            if (r5 === r1) { block = 155; continue; }
            r2 = env;
            r1 = globalThis;
            r3 = H.globalValue("Object");
            r3 = r3.prototype;
            r7 = r3.hasOwnProperty;
            r3 = r7.call;
            r4 = r2[1];
            if (r3 === Function.prototype.call) { block = 75; continue; }
            r3 = Reflect.apply(r3, r7, [r4, r5]);
            block = 80; continue;
          case 75:
            r3 = Reflect.apply(r7, r4, [r5]);
          case 80:
            if (r3) { block = 151; continue; }
            r4 = r2[0];
            r0 = r5 in r4;
            if (!r0) { block = 110; continue; }
            r3 = r4[r5];
            r2 = r2[2];
            r2 = r2[r5];
            if (r3 === r2) { block = 147; continue; }
          case 110:
            r3 = H.globalValue("Object");
            r2 = r3.defineProperty;
            r1 = {enumerable: true, get: null};
            r6 = make19853(r6);
            r1.get = r6;
            r1 = Reflect.apply(r2, r3, [r4, r5, r1]);
            r0 = void 0;
            return r0;
          case 147:
            r0 = void 0;
            return r0;
          case 151:
            r0 = void 0;
            return r0;
          case 155:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F19853 · get
  function make19853(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      return value[value2];
    }, env);
  }

  return make397(void 0);
};
