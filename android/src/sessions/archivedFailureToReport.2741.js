// Metro 2741 · archivedFailureToReport
module.exports = function(H) {
  // F2742
  function make2742(env) {
    return H.capture(function module2741(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.archivedFailureToReport = make18155(scope);
      exports.archivedTargetsKey = make18153(void 0);
      exports.shouldHoldArchivedItems = make18154(void 0);
      return void 0;
    }, env);
  }

  // F18153 · archivedTargetsKey
  function make18153(env) {
    return H.capture(function archivedTargetsKey(arg1) {
      const get_map = arg1.map;
      const value = make28752(void 0);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_slice = value2.slice;
      const value3 = Reflect.apply(get_slice, value2, []);
      const get_sort = value3.sort;
      const value4 = Reflect.apply(get_sort, value3, []);
      const get_join = value4.join;
      return Reflect.apply(get_join, value4, ["|"]);
    }, env);
  }

  // F18154 · shouldHoldArchivedItems
  function make18154(env) {
    return H.capture(function shouldHoldArchivedItems(arg1, arg2) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = null;
      r0 = r3 !== r0;
      if (r0) {
        r2 = arg2;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F18155 · archivedFailureToReport
  function make18155(env) {
    return H.capture(function archivedFailureToReport(arg1) {
      const get_find = arg1.find;
      const value = make28753(env);
      return Reflect.apply(get_find, arg1, [value]);
    }, env);
  }

  // F28752
  function make28752(env) {
    return H.capture(function fn28752(arg1) {
      var r0, r1, r2, r3, r4, step;
      r1 = arg1;
      r2 = H.begin(r1);
      step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
      r4 = r2;
      r1 = void 0;
      r0 = r4 === r1;
      if (!(r0)) {
        r1 = r3;
      }
      if (!(r0)) {
        H.close(r2, false);
      }
      return r1;
    }, env);
  }

  // F28753
  function make28753(env) {
    return H.capture(function fn28753(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_shouldSurfaceRefreshError = value4.shouldSurfaceRefreshError;
      return get_shouldSurfaceRefreshError(arg1, false);
    }, env);
  }

  return make2742(void 0);
};
