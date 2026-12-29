// Metro 1298 · getHybridObjectConstructor
module.exports = function(H) {
  // F1299
  function make1299(env) {
    return H.capture(function module1298(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getHybridObjectConstructor = make9951(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F9951 · getHybridObjectConstructor
  function make9951(env) {
    return H.capture(function getHybridObjectConstructor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = H.scope(env);
      r3 = arg1;
      r8[0] = r3;
      r1 = env;
      r2 = r1[2];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = make22384(r8);
        r8[1] = r1;
        r0 = false;
        r1.prototypeInitialized = r0;
        r4 = globalThis;
        r7 = H.globalValue("Object");
        r6 = r7.defineProperty;
        r4 = H.globalValue("Symbol");
        r5 = r4.hasInstance;
        r4 = {value: null};
        r8 = make22385(r8);
        r4.value = r8;
        r4 = Reflect.apply(r6, r7, [r1, r5, r4]);
        r4 = r2.set;
        r4 = Reflect.apply(r4, r2, [r3, r1]);
        return r1;
      }
      r1 = r2.get;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F22384 · constructorFunc
  function make22384(env) {
    return H.capture(function constructorFunc() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.getNitroModules;
      r4 = Reflect.apply(r1, r0, []);
      r3 = r4.createHybridObject;
      r1 = r2[0];
      r1 = Reflect.apply(r3, r4, [r1]);
      r3 = globalThis;
      r4 = H.globalValue("Object");
      r3 = r4.getPrototypeOf;
      r3 = Reflect.apply(r3, r4, [r1]);
      r2 = r2[1];
      r4 = r2.prototype;
      if (!(r4 === r3)) {
        r2.prototype = r3;
        r0 = true;
        r2.prototypeInitialized = r0;
      }
      return r1;
    }, env);
  }

  // F22385 · value
  function make22385(env) {
    return H.capture(function value(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r1 = r3[1];
            r2 = r1.prototypeInitialized;
            if (r2) { block = 96; continue; }
            r2 = env.p;
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[0];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.getNitroModules;
            r5 = Reflect.apply(r2, r0, []);
            r4 = r5.createHybridObject;
            r2 = r3[0];
            r5 = Reflect.apply(r4, r5, [r2]);
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r2 = r4.getPrototypeOf;
            r2 = Reflect.apply(r2, r4, [r5]);
            r1.prototype = r2;
            r0 = true;
            r1.prototypeInitialized = r0;
          case 96:
            r5 = arg1;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r1 = r4.getPrototypeOf;
            r1 = Reflect.apply(r1, r4, [r5]);
            r0 = null;
            if (r1 == r0) { block = 161; continue; }
          case 124:
            r4 = r3[1];
            r4 = r4.prototype;
            r6 = r1;
            if (r6 === r4) { block = 165; continue; }
            r5 = H.globalValue("Object");
            r4 = r5.getPrototypeOf;
            r1 = Reflect.apply(r4, r5, [r6]);
            if (!(r1 == r0)) { block = 124; continue; }
          case 161:
            r0 = false;
            return r0;
          case 165:
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  return make1299(void 0);
};
