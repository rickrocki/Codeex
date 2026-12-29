// Metro 2680 · clearRowSizeCache
module.exports = function(H) {
  // F2681
  function make2681(env) {
    return H.capture(function module2680(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearRowSizeCache = make17935(scope);
      exports.forgetSessionRowSizes = make17933(scope);
      exports.recalledRowHeight = make17932(scope);
      exports.rememberRowHeight = make17931(scope);
      exports.rowSizeCacheSize = make17934(scope);
      scope[0] = 6000;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F17931 · rememberRowHeight
  function make17931(env) {
    return H.capture(function rememberRowHeight(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg2;
      if (r6) {
        r5 = arg3;
        r2 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isFinite;
        r3 = Reflect.apply(r3, r4, [r5]);
        if (r3) {
          r0 = 0;
          if (!(r5 <= r0)) {
            r7 = arg1;
            if (!(r7)) {
              r7 = "";
            }
            r4 = env;
            r9 = r4[1];
            r3 = r9.get;
            r3 = Reflect.apply(r3, r9, [r7]);
            r8 = r7;
            if (!(r3)) {
              r2 = H.globalValue("Map");
              r7 = void 0;
              r12 = r7;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r7;
              r7 = r9.set;
              r7 = Reflect.apply(r7, r9, [r8, r2]);
              r3 = r2;
            }
            r2 = r3.delete;
            r2 = Reflect.apply(r2, r3, [r6]);
            r2 = r3.set;
            r2 = Reflect.apply(r2, r3, [r6, r5]);
            r2 = r3.size;
            r1 = r4[0];
            r4 = r3;
            if (!(!(r2 > r1))) {
              r2 = r4.keys;
              r3 = Reflect.apply(r2, r4, []);
              r2 = r3.next;
              r2 = Reflect.apply(r2, r3, []);
              r3 = r2.value;
              r1 = void 0;
              if (!(r3 === r1)) {
                r2 = r4.delete;
                r2 = Reflect.apply(r2, r4, [r3]);
              }
            }
            r1 = void 0;
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17932 · recalledRowHeight
  function make17932(env) {
    return H.capture(function recalledRowHeight(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg2;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r3 = arg1;
      r2 = r1[1];
      r1 = r2.get;
      if (!(r3)) {
        r3 = "";
      }
      r3 = Reflect.apply(r1, r2, [r3]);
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r3.get;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F17933 · forgetSessionRowSizes
  function make17933(env) {
    return H.capture(function forgetSessionRowSizes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = env;
      r2 = r1[1];
      r1 = r2.delete;
      if (!(r3)) {
        r3 = "";
      }
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17934 · rowSizeCacheSize
  function make17934(env) {
    return H.capture(function rowSizeCacheSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r3 = env;
      r4 = r3[1];
      r3 = r4.get;
      if (!(r5)) {
        r5 = "";
      }
      r4 = Reflect.apply(r3, r4, [r5]);
      r1 = null;
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r4.size;
      }
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      return r3;
    }, env);
  }

  // F17935 · clearRowSizeCache
  function make17935(env) {
    return H.capture(function clearRowSizeCache() {
      const value = env[1];
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      return void 0;
    }, env);
  }

  return make2681(void 0);
};
