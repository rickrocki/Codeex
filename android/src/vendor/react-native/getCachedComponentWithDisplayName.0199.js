// Metro 199 · getCachedComponentWithDisplayName
module.exports = function(H) {
  // F200
  function make200(env) {
    return H.capture(function module199(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4451(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const global_Map = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[0] = value5;
      return void 0;
    }, env);
  }

  // F4451 · getCachedComponentWithDisplayName
  function make4451(env) {
    return H.capture(function getCachedComponentWithDisplayName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = env;
      r4 = r1[0];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      if (!(r1)) {
        r0 = void 0;
        r2 = make19526(r0);
        r2.displayName = r5;
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F19526 · ComponentWithDisplayName
  function make19526(env) {
    return H.capture(function ComponentWithDisplayName(arg1) {
      return arg1.children;
    }, env);
  }

  return make200(void 0);
};
