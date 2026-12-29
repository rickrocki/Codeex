// Metro 1805 · deviceDisplayName
module.exports = function(H) {
  // F1806
  function make1806(env) {
    return H.capture(function module1805(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deviceDisplayName = make12595(void 0);
      return void 0;
    }, env);
  }

  // F12595 · deviceDisplayName
  function make12595(env) {
    return H.capture(function deviceDisplayName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = r4.label;
      if (!(r2)) {
        r2 = "";
      }
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      if (!(r1)) {
        r3 = r4.hostName;
        if (!(r3)) {
          r3 = "";
        }
        r2 = r3.trim;
        r2 = Reflect.apply(r2, r3, []);
        if (!(r2)) {
          r3 = r4.session;
          r0 = null;
          r0 = r3 == r0;
          r5 = void 0;
          if (!(r0)) {
            r5 = r3.name;
          }
          if (!(r5)) {
            r5 = "";
          }
          r3 = r5.trim;
          r3 = Reflect.apply(r3, r5, []);
          if (!(r3)) {
            r4 = r4.deviceId;
            return r4;
          }
          return r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  return make1806(void 0);
};
