// Metro 341 · horizontalOrDefault
module.exports = function(H) {
  // F342
  function make342(env) {
    return H.capture(function module341(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.horizontalOrDefault = make5226(void 0);
      exports.initialNumToRenderOrDefault = make5227(void 0);
      exports.maxToRenderPerBatchOrDefault = make5228(void 0);
      exports.onEndReachedThresholdOrDefault = make5230(void 0);
      exports.onStartReachedThresholdOrDefault = make5229(void 0);
      exports.windowSizeOrDefault = make5231(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      return void 0;
    }, env);
  }

  // F5226 · horizontalOrDefault
  function make5226(env) {
    return H.capture(function horizontalOrDefault(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = false;
      }
      return r1;
    }, env);
  }

  // F5227 · initialNumToRenderOrDefault
  function make5227(env) {
    return H.capture(function initialNumToRenderOrDefault(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 10;
      }
      return r2;
    }, env);
  }

  // F5228 · maxToRenderPerBatchOrDefault
  function make5228(env) {
    return H.capture(function maxToRenderPerBatchOrDefault(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 10;
      }
      return r2;
    }, env);
  }

  // F5229 · onStartReachedThresholdOrDefault
  function make5229(env) {
    return H.capture(function onStartReachedThresholdOrDefault(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 2;
      }
      return r2;
    }, env);
  }

  // F5230 · onEndReachedThresholdOrDefault
  function make5230(env) {
    return H.capture(function onEndReachedThresholdOrDefault(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 2;
      }
      return r2;
    }, env);
  }

  // F5231 · windowSizeOrDefault
  function make5231(env) {
    return H.capture(function windowSizeOrDefault(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 21;
      }
      return r2;
    }, env);
  }

  return make342(void 0);
};
