// Metro 2169 · paintedPending
module.exports = function(H) {
  // F2170
  function make2170(env) {
    return H.capture(function module2169(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.paintedPending = make15286(void 0);
      return void 0;
    }, env);
  }

  // F15286 · paintedPending
  function make15286(env) {
    return H.capture(function paintedPending(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.listed;
            r5 = r1.listedAt;
            r3 = r1.claim;
            r4 = r1.now;
            r0 = 0;
            if (!(r5 > r0)) { block = 41; continue; }
            r1 = r3.at;
            if (r5 > r1) { block = 85; continue; }
          case 41:
            r1 = r3.expiresAt;
            if (r1 > r4) { block = 63; continue; }
            r1 = {pendingInteraction: null, settled: true};
            r1.pendingInteraction = r2;
            return r1;
          case 63:
            r1 = {pendingInteraction: null, settled: false};
            r3 = r3.pendingInteraction;
            r1.pendingInteraction = r3;
            return r1;
          case 85:
            r1 = {pendingInteraction: null, settled: true};
            r1.pendingInteraction = r2;
            return r1;
        }
      }
    }, env);
  }

  return make2170(void 0);
};
