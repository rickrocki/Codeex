// Metro 1507 · deviceIdentity
module.exports = function(H) {
  // F1508
  function make1508(env) {
    return H.capture(function module1507(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_deviceIdentity = make10894(scope);
      scope[3] = fn_deviceIdentity;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deviceIdentity = fn_deviceIdentity;
      exports.deviceIdentityHeaders = make10895(scope);
      exports.deviceModel = make10893(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F10893 · deviceModel
  function make10893(env) {
    return H.capture(function deviceModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r3 = r3[2];
      r3 = r3.Platform;
      r6 = r3.constants;
      r4 = globalThis;
      r5 = H.globalValue("String");
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r6.Brand;
      }
      if (!(r3)) {
        r3 = "";
      }
      r5 = Reflect.apply(r5, r0, [r3]);
      r3 = r5.trim;
      r7 = Reflect.apply(r3, r5, []);
      r5 = H.globalValue("String");
      r1 = r6 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r6.Model;
      }
      if (!(r3)) {
        r3 = "";
      }
      r5 = Reflect.apply(r5, r0, [r3]);
      r3 = r5.trim;
      r3 = Reflect.apply(r3, r5, []);
      if (!(r3)) {
        return r7;
      }
      if (r7) {
        r5 = r3.toLowerCase;
        r8 = Reflect.apply(r5, r3, []);
        r6 = r8.startsWith;
        r5 = r7.toLowerCase;
        r5 = Reflect.apply(r5, r7, []);
        r5 = Reflect.apply(r6, r8, [r5]);
        if (!(r5)) {
          r4 = H.globalValue("HermesInternal");
          r6 = r4.concat;
          r5 = " ";
          r4 = "";
          r4 = Reflect.apply(r6, r4, [r7, r5, r3]);
          return r4;
        }
      }
      return r3;
    }, env);
  }

  // F10894 · deviceIdentity
  function make10894(env) {
    return H.capture(function deviceIdentity() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r3 = r4[2];
      r5 = r3.Platform;
      r7 = r5.Version;
      r3 = r3.Platform;
      r8 = r3.constants;
      r6 = globalThis;
      r5 = H.globalValue("String");
      r1 = null;
      r2 = r8 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r8.Brand;
      }
      if (!(r3)) {
        r3 = "";
      }
      r5 = Reflect.apply(r5, r0, [r3]);
      r3 = r5.trim;
      r11 = Reflect.apply(r3, r5, []);
      r5 = H.globalValue("String");
      r2 = r8 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r8.Model;
      }
      if (!(r3)) {
        r3 = "";
      }
      r5 = Reflect.apply(r5, r0, [r3]);
      r3 = r5.trim;
      r10 = Reflect.apply(r3, r5, []);
      r5 = r11;
      if (r10) {
        r5 = r10;
        if (r11) {
          r3 = r10.toLowerCase;
          r9 = Reflect.apply(r3, r10, []);
          r8 = r9.startsWith;
          r3 = r11.toLowerCase;
          r3 = Reflect.apply(r3, r11, []);
          r3 = Reflect.apply(r8, r9, [r3]);
          r5 = r10;
          if (!(r3)) {
            r3 = H.globalValue("HermesInternal");
            r9 = r3.concat;
            r8 = " ";
            r3 = "";
            r5 = Reflect.apply(r9, r3, [r11, r8, r10]);
          }
        }
      }
      r3 = {model: null, platform: null, osVersion: null, appVersion: null, packageId: null, buildNumber: null, channel: null};
      r3.model = r5;
      r8 = H.globalValue("String");
      r5 = "android";
      r5 = Reflect.apply(r8, r0, [r5]);
      r3.platform = r5;
      r8 = "";
      r5 = r8;
      if (!(r7 === r0)) {
        r5 = r8;
        if (!(r7 === r1)) {
          r6 = H.globalValue("String");
          r5 = Reflect.apply(r6, r0, [r7]);
        }
      }
      r3.osVersion = r5;
      r5 = r4[0];
      r4 = r4[1];
      r6 = r4[1];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.APP_VERSION;
      r3.appVersion = r6;
      r6 = r4[2];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.buildPackageName;
      r6 = Reflect.apply(r6, r0, []);
      if (!(r6)) {
        r7 = r4[1];
        r7 = Reflect.apply(r5, r0, [r7]);
        r6 = r7.PACKAGE_ID;
      }
      r3.packageId = r6;
      r6 = r4[1];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.APP_BUILD_NUMBER;
      r3.buildNumber = r6;
      r4 = r4[3];
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.buildChannel;
      r4 = Reflect.apply(r4, r0, []);
      r3.channel = r4;
      return r3;
    }, env);
  }

  // F10895 · deviceIdentityHeaders
  function make10895(env) {
    return H.capture(function deviceIdentityHeaders() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[3];
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, []);
      r1 = {};
      r3 = r2.model;
      if (r3) {
        r3 = r2.model;
        r1["X-Dsh-Device-Model"] = r3;
      }
      r3 = r2.platform;
      if (r3) {
        r3 = r2.platform;
        r1["X-Dsh-Platform"] = r3;
      }
      r3 = r2.osVersion;
      if (r3) {
        r3 = r2.osVersion;
        r1["X-Dsh-Os-Version"] = r3;
      }
      r3 = r2.appVersion;
      if (r3) {
        r3 = r2.appVersion;
        r1["X-Dsh-App-Version"] = r3;
      }
      r3 = r2.packageId;
      if (r3) {
        r3 = r2.packageId;
        r1["X-Dsh-Package-Id"] = r3;
      }
      r3 = r2.buildNumber;
      if (r3) {
        r3 = r2.buildNumber;
        r1["X-Dsh-Build-Number"] = r3;
      }
      r3 = r2.channel;
      if (r3) {
        r2 = r2.channel;
        r1["X-Dsh-Channel"] = r2;
      }
      return r1;
    }, env);
  }

  return make1508(void 0);
};
