// Metro 1477 · toolResultState
module.exports = function(H) {
  // F1478
  function make1478(env) {
    return H.capture(function module1477(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.toolResultState = make10539(void 0);
      return void 0;
    }, env);
  }

  // F10539 · toolResultState
  function make10539(env) {
    return H.capture(function toolResultState(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.code;
            r3 = "interrupted";
            if (r2 === r3) { block = 61; continue; }
            r3 = "ABORTED";
            if (r2 === r3) { block = 61; continue; }
            r3 = "ABORTED_BEFORE_DISPATCH";
            if (r2 === r3) { block = 61; continue; }
            r1 = r1.isError;
            if (r1) { block = 55; continue; }
            r1 = "ok";
            r0 = void 0;
            if (r2 === r0) { block = 59; continue; }
          case 55:
            r1 = "error";
          case 59:
            return r1;
          case 61:
            r1 = "stopped";
            return r1;
        }
      }
    }, env);
  }

  return make1478(void 0);
};
