// Metro 2747 · archivedCleanupMessage
module.exports = function(H) {
  // F2748
  function make2748(env) {
    return H.capture(function module2747(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.archivedCleanupMessage = make18189(scope);
      return void 0;
    }, env);
  }

  // F18189 · archivedCleanupMessage
  function make18189(env) {
    return H.capture(function archivedCleanupMessage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r3 = env;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r3 = Reflect.apply(r4, r1, [r3]);
        r5 = r3.sourceErrorText;
      }
      r6 = arg1;
      r3 = r6.failedDevices;
      r2 = null;
      if (!(!(r3 == r2))) {
        r3 = 0;
      }
      r0 = 0;
      if (!(r3 > r0)) {
        r7 = {deleted: null};
        r4 = r6.deleted;
        r7.deleted = r4;
        r4 = "err.archive.deleted";
        r4 = Reflect.apply(r5, r1, [r4, r7]);
        return r4;
      }
      r4 = {deleted: null, devices: null};
      r6 = r6.deleted;
      r4.deleted = r6;
      r4.devices = r3;
      r3 = "err.archive.deletedWithDevices";
      r3 = Reflect.apply(r5, r1, [r3, r4]);
      return r3;
    }, env);
  }

  return make2748(void 0);
};
