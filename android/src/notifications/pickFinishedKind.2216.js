// Metro 2216 · pickFinishedKind
module.exports = function(H) {
  // F2217
  function make2217(env) {
    return H.capture(function module2216(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DONE_WINDOW_MS = void 0;
      exports.FAILED_FRESH_MS = void 0;
      exports.ISLAND_STATUS_HEX = void 0;
      exports.pickFinishedKind = make15668(void 0);
      exports.pickIslandStatus = make15666(void 0);
      exports.pickSessionIslandKind = make15667(void 0);
      const value2 = {running: "#34C759", pending: "#FF9500", failed: "#FF453A", done: "#34C759", idle: "#FFFFFF"};
      exports.ISLAND_STATUS_HEX = value2;
      exports.DONE_WINDOW_MS = 300000;
      exports.FAILED_FRESH_MS = 600000;
      return void 0;
    }, env);
  }

  // F15666 · pickIslandStatus
  function make15666(env) {
    return H.capture(function pickIslandStatus(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.pendingCount;
      r0 = 0;
      if (!(r2 > r0)) {
        r2 = r1.failedRecently;
        if (!(r2)) {
          r2 = r1.runningCount;
          if (!(r2 > r0)) {
            r1 = r1.doneRecently;
            if (!(r1)) {
              r1 = "idle";
              return r1;
            }
            r1 = "done";
            return r1;
          }
          r1 = "running";
          return r1;
        }
        r1 = "failed";
        return r1;
      }
      r1 = "pending";
      return r1;
    }, env);
  }

  // F15667 · pickSessionIslandKind
  function make15667(env) {
    return H.capture(function pickSessionIslandKind(arg1) {
      var r0, r1;
      r0 = arg1;
      r1 = r0.pending;
      if (!(r1)) {
        r1 = r0.running;
        if (!(r1)) {
          r0 = r0.failed;
          if (!(r0)) {
            r0 = "idle";
            return r0;
          }
          r0 = "failed";
          return r0;
        }
        r0 = "running";
        return r0;
      }
      r0 = "pending";
      return r0;
    }, env);
  }

  // F15668 · pickFinishedKind
  function make15668(env) {
    return H.capture(function pickFinishedKind(arg1) {
      var r0, r1;
      r0 = arg1;
      r1 = r0.failed;
      r0 = "done";
      if (r1) {
        r0 = "failed";
      }
      return r0;
    }, env);
  }

  return make2217(void 0);
};
