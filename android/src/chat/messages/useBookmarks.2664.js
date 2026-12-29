// Metro 2664 · useBookmarks
module.exports = function(H) {
  // F2665
  function make2665(env) {
    return H.capture(function module2664(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17858(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useBookmarks = make17857(scope);
      exports.useBookmarksLoadFailed = make17859(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17857 · useBookmarks
  function make17857(env) {
    return H.capture(function useBookmarks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r8 = r3[0];
      r2 = r3[1];
      r4 = r2[1];
      r1 = void 0;
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = r4.c;
      r0 = 1;
      r7 = Reflect.apply(r4, r1, [r0]);
      r4 = r3[2];
      r6 = r4.useSyncExternalStore;
      r5 = r2[2];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = r5.subscribeBookmarks;
      r2 = r2[2];
      r2 = Reflect.apply(r8, r1, [r2]);
      r2 = r2.getBookmarks;
      r2 = Reflect.apply(r6, r1, [r5, r2]);
      r6 = r7[0];
      r5 = globalThis;
      r9 = H.globalValue("Symbol");
      r8 = r9.for;
      r5 = "react.memo_cache_sentinel";
      r5 = Reflect.apply(r8, r9, [r5]);
      if (!(r6 === r5)) {
        r5 = r7[0];
      } else {
        r6 = [];
        r0 = 0;
        r7[r0] = r6;
        r5 = r6;
      }
      r4 = r4.useEffect;
      r3 = r3[3];
      r3 = Reflect.apply(r4, r1, [r3, r5]);
      return r2;
    }, env);
  }

  // F17858 · _temp
  function make17858(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_ensureBookmarksLoaded = value4.ensureBookmarksLoaded;
      get_ensureBookmarksLoaded();
      return void 0;
    }, env);
  }

  // F17859 · useBookmarksLoadFailed
  function make17859(env) {
    return H.capture(function useBookmarksLoadFailed() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_subscribeBookmarks = value5.subscribeBookmarks;
      const value6 = value3[2];
      const value7 = value2(value6);
      const get_bookmarksLoadFailed = value7.bookmarksLoadFailed;
      return get_useSyncExternalStore(get_subscribeBookmarks, get_bookmarksLoadFailed);
    }, env);
  }

  return make2665(void 0);
};
