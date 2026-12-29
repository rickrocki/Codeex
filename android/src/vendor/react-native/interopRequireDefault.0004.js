// Metro 4 · interopRequireDefault
module.exports = function(H) {
  // F5
  function make5(env) {
    return H.capture(function module4(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      moduleRecord.exports = make3165(void 0);
      const get_exports = moduleRecord.exports;
      get_exports.__esModule = true;
      const get_exports2 = moduleRecord.exports;
      const get_exports3 = moduleRecord.exports;
      get_exports2.default = get_exports3;
      return void 0;
    }, env);
  }

  // F3165 · _interopRequireDefault
  function make3165(env) {
    return H.capture(function _interopRequireDefault(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 18; continue; }
            r1 = r2.__esModule;
            r0 = r2;
            if (r1) { block = 31; continue; }
          case 18:
            r1 = {default: null};
            r1.default = r2;
            r0 = r1;
          case 31:
            return r0;
        }
      }
    }, env);
  }

  return make5(void 0);
};
