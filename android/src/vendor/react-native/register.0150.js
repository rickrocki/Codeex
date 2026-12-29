// Metro 150 · register
module.exports = function(H) {
  // F151
  function make151(env) {
    return H.capture(function module150(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.has = void 0;
      exports.register = void 0;
      exports.unregister = void 0;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      exports.register = make4252(scope);
      exports.unregister = make4253(scope);
      exports.has = make4254(scope);
      return void 0;
    }, env);
  }

  // F4252 · register
  function make4252(env) {
    return H.capture(function register(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = env;
      r4 = r2[0];
      r2 = r4.get;
      r2 = Reflect.apply(r2, r4, [r5]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r3 = r4.set;
        r0 = 1;
        r3 = Reflect.apply(r3, r4, [r5, r0]);
      } else {
        r3 = r4.set;
        r0 = 1;
        r2 = r2 + r0;
        r2 = Reflect.apply(r3, r4, [r5, r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4253 · unregister
  function make4253(env) {
    return H.capture(function unregister(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r2 = env;
      r3 = r2[0];
      r2 = r3.get;
      r5 = Reflect.apply(r2, r3, [r4]);
      r1 = null;
      if (!(r5 == r1)) {
        r0 = 1;
        if (!(r5 <= r0)) {
          r2 = r3.set;
          r0 = r5 - r0;
          r2 = Reflect.apply(r2, r3, [r4, r0]);
        } else {
          r2 = r3.delete;
          r2 = Reflect.apply(r2, r3, [r4]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4254 · has
  function make4254(env) {
    return H.capture(function has(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = false;
      }
      return r1;
    }, env);
  }

  return make151(void 0);
};
