// Metro 2773 · deviceNetCellWidth
module.exports = function(H) {
  // F2774
  function make2774(env) {
    return H.capture(function module2773(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEVICE_NET_CELL_WIDTH = void 0;
      exports.deviceNetCellWidth = make18273(scope);
      exports.DEVICE_NET_CELL_WIDTH = 39;
      scope[0] = 39;
      return void 0;
    }, env);
  }

  // F18273 · deviceNetCellWidth
  function make18273(env) {
    return H.capture(function deviceNetCellWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r6 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.round;
      r8 = env;
      r2 = r8[0];
      r8 = H.globalValue("Number");
      r6 = r8.isFinite;
      r8 = Reflect.apply(r6, r8, [r7]);
      r0 = 1;
      r6 = r0;
      if (r8) {
        r1 = 0;
        r3 = r7 > r1;
        r6 = r0;
        if (r3) {
          r6 = r7;
        }
      }
      r0 = r2 * r6;
      r4 = Reflect.apply(r4, r5, [r0]);
      return r4;
    }, env);
  }

  return make2774(void 0);
};
