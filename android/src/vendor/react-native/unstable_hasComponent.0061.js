// Metro 61 · unstable_hasComponent
module.exports = function(H) {
  // F62
  function make62(env) {
    return H.capture(function module61(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = global;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.unstable_hasComponent = make3378(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F3378 · unstable_hasComponent
  function make3378(env) {
    return H.capture(function unstable_hasComponent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r5 = arg1;
      r4 = r2[1];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r3 = r2[0];
        r2 = r3.__nativeComponentRegistry__hasComponent;
        if (!(r2)) {
          r2 = globalThis;
          r7 = H.globalValue("Error");
          r2 = H.globalValue("HermesInternal");
          r8 = r2.concat;
          r6 = "'): Global function is not registered";
          r2 = "unstable_hasComponent('";
          r10 = Reflect.apply(r8, r2, [r5, r6]);
          r6 = void 0;
          r11 = r6;
          r2 = Reflect.construct(r7, [r10]);
          r2 = H.isObject(r2) ? r2 : r6;
          throw r2;
        }
        r2 = r3.__nativeComponentRegistry__hasComponent;
        r2 = Reflect.apply(r2, r3, [r5]);
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make62(void 0);
};
