// Metro 2372 · heatMetrics
module.exports = function(H) {
  // F2373
  function make2373(env) {
    return H.capture(function module2372(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HEAT_CELL_MAX = void 0;
      exports.HEAT_CELL_MIN = void 0;
      exports.HEAT_GAP = void 0;
      exports.HEAT_GAP_MAX = void 0;
      exports.HEAT_LABEL_WIDTH = void 0;
      exports.HEAT_MONTH_HEIGHT = void 0;
      exports.HEAT_TIER_OPACITY = void 0;
      exports.HEAT_WEEKS_MAX = void 0;
      exports.HEAT_WEEKS_MIN = void 0;
      exports.heatMetrics = make16432(scope);
      exports.HEAT_CELL_MIN = 12;
      scope[0] = 12;
      exports.HEAT_CELL_MAX = 34;
      scope[1] = 34;
      exports.HEAT_GAP = 3;
      scope[2] = 3;
      exports.HEAT_GAP_MAX = 4;
      scope[3] = 4;
      exports.HEAT_WEEKS_MIN = 8;
      scope[4] = 8;
      exports.HEAT_WEEKS_MAX = 52;
      scope[5] = 52;
      exports.HEAT_LABEL_WIDTH = 14;
      scope[6] = 14;
      exports.HEAT_MONTH_HEIGHT = 14;
      scope[7] = 342;
      const value2 = [0.11, 0.28, 0.48, 0.7, 1];
      exports.HEAT_TIER_OPACITY = value2;
      return void 0;
    }, env);
  }

  // F16432 · heatMetrics
  function make16432(env) {
    return H.capture(function heatMetrics(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r12 = env;
      r6 = arg1;
      r0 = 0;
      if (!(r6 > r0)) {
        r6 = r12[7];
      }
      r3 = r12[6];
      r0 = r6 - r3;
      r6 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r2 = r12[4];
      r11 = H.globalValue("Math");
      r10 = r11.min;
      r5 = r12[5];
      r13 = H.globalValue("Math");
      r7 = r13.ceil;
      r4 = r12[1];
      r3 = r12[2];
      r1 = r4 + r3;
      r1 = r0 / r1;
      r7 = Reflect.apply(r7, r13, [r1]);
      r7 = Reflect.apply(r10, r11, [r5, r7]);
      r9 = Reflect.apply(r8, r9, [r2, r7]);
      r0 = r0 / r9;
      r10 = H.globalValue("Math");
      r8 = r10.max;
      r2 = r12[0];
      r13 = H.globalValue("Math");
      r11 = r13.min;
      r14 = H.globalValue("Math");
      r7 = r14.floor;
      r1 = r0 - r3;
      r7 = Reflect.apply(r7, r14, [r1]);
      r7 = Reflect.apply(r11, r13, [r4, r7]);
      r8 = Reflect.apply(r8, r10, [r2, r7]);
      r10 = H.globalValue("Math");
      r7 = r10.max;
      r11 = H.globalValue("Math");
      r6 = r11.min;
      r2 = r12[3];
      r0 = r0 - r8;
      r6 = Reflect.apply(r6, r11, [r2, r0]);
      r7 = Reflect.apply(r7, r10, [r3, r6]);
      r6 = {weeks: null, cellSize: null, gap: null};
      r6.weeks = r9;
      r6.cellSize = r8;
      r6.gap = r7;
      return r6;
    }, env);
  }

  return make2373(void 0);
};
