// Metro 2163 · beginBodyCacheWrite
module.exports = function(H) {
  // F2164
  function make2164(env) {
    return H.capture(function module2163(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginBodyCacheWrite = make15257(scope);
      exports.isBodyCacheWriteInFlight = make15258(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F15257 · beginBodyCacheWrite
  function make15257(env) {
    return H.capture(function beginBodyCacheWrite(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = H.scope(env);
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[0];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.identitySegment;
      r4 = arg1;
      r5 = Reflect.apply(r5, r1, [r4]);
      r4 = "\u0000";
      r5 = r5 + r4;
      r4 = arg2;
      r6 = r5 + r4;
      r2[0] = r6;
      r5 = r3[2];
      r4 = r5.set;
      r3 = r5.get;
      r3 = Reflect.apply(r3, r5, [r6]);
      if (!(r3)) {
        r3 = 0;
      }
      r0 = 1;
      r3 = r3 + r0;
      r3 = Reflect.apply(r4, r5, [r6, r3]);
      r1 = false;
      r2[1] = r1;
      r2 = make25852(r2);
      return r2;
    }, env);
  }

  // F15258 · isBodyCacheWriteInFlight
  function make15258(env) {
    return H.capture(function isBodyCacheWriteInFlight(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[2];
      r3 = r4.get;
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r2]);
      r5 = r2.identitySegment;
      r2 = arg1;
      r5 = Reflect.apply(r5, r1, [r2]);
      r2 = "\u0000";
      r5 = r5 + r2;
      r2 = arg2;
      r2 = r5 + r2;
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r2 = 0;
      }
      r0 = 0;
      r1 = r2 > r0;
      return r1;
    }, env);
  }

  // F25852
  function make25852(env) {
    return H.capture(function fn25852() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r2 = r4[1];
      if (!(r2)) {
        r2 = true;
        r4[1] = r2;
        r3 = env.p;
        r5 = r3[2];
        r3 = r5.get;
        r4 = r4[0];
        r3 = Reflect.apply(r3, r5, [r4]);
        if (!(r3)) {
          r3 = 0;
        }
        r0 = 1;
        r0 = r3 - r0;
        r1 = 0;
        if (!(r1 < r0)) {
          r3 = r5.delete;
          r3 = Reflect.apply(r3, r5, [r4]);
        } else {
          r3 = r5.set;
          r3 = Reflect.apply(r3, r5, [r4, r0]);
        }
        r2 = void 0;
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  return make2164(void 0);
};
