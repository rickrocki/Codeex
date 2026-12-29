// Metro 2409 · buildInstallReportBody
module.exports = function(H) {
  // F2410
  function make2410(env) {
    return H.capture(function module2409(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CN_TZ_OFFSET_MS = void 0;
      exports.INSTALL_REPORT_PATH = void 0;
      exports.INSTALL_REPORT_STARTUP_DELAY_MS = void 0;
      exports.buildInstallReportBody = make16628(void 0);
      exports.installReportDue = make16626(scope);
      exports.parseLastReportAt = make16627(void 0);
      exports.CN_TZ_OFFSET_MS = 28800000;
      scope[0] = 28800000;
      exports.INSTALL_REPORT_STARTUP_DELAY_MS = 5000;
      exports.INSTALL_REPORT_PATH = "/api/sdk/device-report";
      return void 0;
    }, env);
  }

  // F16626 · installReportDue
  function make16626(env) {
    return H.capture(function installReportDue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r2 = null;
      if (!(r7 === r2)) {
        r3 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r7]);
        if (r4) {
          r0 = 0;
          if (!(r7 <= r0)) {
            r8 = env;
            r6 = arg2;
            r5 = H.globalValue("Math");
            r4 = r5.floor;
            r2 = r8[0];
            r7 = r7 + r2;
            r0 = 86400000;
            r1 = r7 / r0;
            r4 = Reflect.apply(r4, r5, [r1]);
            r5 = H.globalValue("Math");
            r3 = r5.floor;
            r6 = r6 + r2;
            r0 = r6 / r0;
            r3 = Reflect.apply(r3, r5, [r0]);
            r2 = r4 !== r3;
            return r2;
          }
        }
      }
      r2 = true;
      return r2;
    }, env);
  }

  // F16627 · parseLastReportAt
  function make16627(env) {
    return H.capture(function parseLastReportAt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r2 = null;
      if (!(r6 === r2)) {
        r1 = void 0;
        if (!(r6 === r1)) {
          r3 = globalThis;
          r5 = H.globalValue("Number");
          r4 = H.globalValue("String");
          r6 = Reflect.apply(r4, r1, [r6]);
          r4 = r6.trim;
          r4 = Reflect.apply(r4, r6, []);
          r4 = Reflect.apply(r5, r1, [r4]);
          r5 = H.globalValue("Number");
          r3 = r5.isFinite;
          r5 = Reflect.apply(r3, r5, [r4]);
          r3 = null;
          if (r5) {
            r0 = 0;
            r1 = r4 > r0;
            r3 = null;
            if (r1) {
              r3 = r4;
            }
          }
          return r3;
        }
      }
      return r2;
    }, env);
  }

  // F16628 · buildInstallReportBody
  function make16628(env) {
    return H.capture(function buildInstallReportBody(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = {package_id: null, platform: null, device_id: null};
      r2 = r1.packageId;
      r0.package_id = r2;
      r2 = r1.platform;
      r0.platform = r2;
      r2 = r1.deviceId;
      r0.device_id = r2;
      r2 = r1.appVersion;
      if (r2) {
        r2 = r1.appVersion;
        r0.version_name = r2;
      }
      r2 = r1.buildNumber;
      if (r2) {
        r2 = r1.buildNumber;
        r0.build_number = r2;
      }
      r2 = r1.model;
      if (r2) {
        r2 = r1.model;
        r0.model = r2;
      }
      r2 = r1.systemVersion;
      if (r2) {
        r2 = r1.systemVersion;
        r0.system_version = r2;
      }
      r2 = r1.channel;
      if (r2) {
        r1 = r1.channel;
        r0.channel = r1;
      }
      return r0;
    }, env);
  }

  return make2410(void 0);
};
