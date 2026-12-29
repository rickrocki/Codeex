// Metro 1778 · normalizeCredentialTiming
module.exports = function(H) {
  // F1779
  function make1779(env) {
    return H.capture(function module1778(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_normalizeCredentialTiming = make12245(void 0);
      scope[3] = fn_normalizeCredentialTiming;
      const fn_normalizePairedDevice = make12247(scope);
      scope[4] = fn_normalizePairedDevice;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CREDENTIAL_EXPIRING_MS = void 0;
      exports.CREDENTIAL_TTL_MS = void 0;
      exports.credentialExpiringIn = make12253(scope);
      exports.credentialLines = make12252(void 0);
      exports.credentialOfStatus = make12244(scope);
      exports.formatDay = make12249(void 0);
      exports.normalizeCredentialTiming = fn_normalizeCredentialTiming;
      exports.normalizePairedDevice = fn_normalizePairedDevice;
      exports.normalizePairedDevices = make12248(scope);
      exports.pairedDeviceTitle = make12251(void 0);
      exports.platformLabelKey = make12250(void 0);
      exports.timingFromExpiresAt = make12246(scope);
      const get_0 = 31536000000.0;
      exports.CREDENTIAL_TTL_MS = get_0;
      scope[0] = get_0;
      const get_02 = 2592000000.0;
      exports.CREDENTIAL_EXPIRING_MS = get_02;
      scope[1] = get_02;
      scope[2] = 86400000;
      return void 0;
    }, env);
  }

  // F12244 · credentialOfStatus
  function make12244(env) {
    return H.capture(function credentialOfStatus(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r2 = env;
          r2 = r2[3];
          r1 = r1.credential;
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
          return r1;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F12245 · normalizeCredentialTiming
  function make12245(env) {
    return H.capture(function normalizeCredentialTiming(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r6 = r3.authorizedAt;
          r5 = r6;
          if (!(typeof r5 === "number")) {
            r4 = globalThis;
            r4 = H.globalValue("Number");
            r1 = void 0;
            r5 = Reflect.apply(r4, r1, [r6]);
          }
          r4 = globalThis;
          r7 = H.globalValue("Number");
          r6 = r7.isFinite;
          r7 = Reflect.apply(r6, r7, [r5]);
          r1 = null;
          r6 = null;
          if (r7) {
            r0 = 0;
            r2 = r5 > r0;
            r6 = null;
            if (r2) {
              r6 = r5;
            }
          }
          r8 = r3.renewedAt;
          r5 = r8;
          if (!(typeof r5 === "number")) {
            r7 = H.globalValue("Number");
            r2 = void 0;
            r5 = Reflect.apply(r7, r2, [r8]);
          }
          r8 = H.globalValue("Number");
          r7 = r8.isFinite;
          r8 = Reflect.apply(r7, r8, [r5]);
          r7 = r5;
          r5 = null;
          if (r8) {
            r0 = 0;
            r2 = r7 > r0;
            r5 = null;
            if (r2) {
              r5 = r7;
            }
          }
          r8 = r3.expiresAt;
          r3 = r8;
          if (!(typeof r3 === "number")) {
            r7 = H.globalValue("Number");
            r2 = void 0;
            r3 = Reflect.apply(r7, r2, [r8]);
          }
          r7 = H.globalValue("Number");
          r4 = r7.isFinite;
          r7 = Reflect.apply(r4, r7, [r3]);
          r4 = null;
          if (r7) {
            r0 = 0;
            r2 = r3 > r0;
            r4 = null;
            if (r2) {
              r4 = r3;
            }
          }
          if (!(r6)) {
            if (!(r5)) {
              if (!(r4)) {
                return r1;
              }
            }
          }
          r3 = {authorizedAt: null, renewedAt: null, expiresAt: null};
          r3.authorizedAt = r6;
          r3.renewedAt = r5;
          r3.expiresAt = r4;
          return r3;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F12246 · timingFromExpiresAt
  function make12246(env) {
    return H.capture(function timingFromExpiresAt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arguments[1];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r4 = env;
        r3 = r4[0];
      }
      r6 = arg1;
      r4 = r6;
      if (!(typeof r4 === "number")) {
        r5 = globalThis;
        r5 = H.globalValue("Number");
        r4 = Reflect.apply(r5, r1, [r6]);
      }
      r5 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r7 = Reflect.apply(r5, r6, [r4]);
      r5 = null;
      r6 = r4;
      r4 = null;
      if (r7) {
        r0 = 0;
        r1 = r6 > r0;
        r4 = null;
        if (r1) {
          r4 = r6;
        }
      }
      if (!(r4)) {
        return r5;
      }
      r3 = r4 - r3;
      r0 = 0;
      r5 = null;
      if (!(!(r3 > r0))) {
        r5 = r3;
      }
      r3 = {authorizedAt: null, renewedAt: null, expiresAt: null};
      r3.authorizedAt = r5;
      r3.expiresAt = r4;
      return r3;
    }, env);
  }

  // F12247 · normalizePairedDevice
  function make12247(env) {
    return H.capture(function normalizePairedDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      if (r4) {
        if (!(!(typeof r4 === "object"))) {
          r3 = r4.deviceId;
          r5 = "";
          r6 = r5;
          if (!(!(typeof r3 === "string"))) {
            r7 = r4.deviceId;
            r3 = r7.trim;
            r6 = Reflect.apply(r3, r7, []);
          }
          if (!(r6)) {
            r1 = null;
            return r1;
          }
          r3 = {deviceId: null, name: null, model: null, platform: null, osVersion: null, appVersion: null, boundAt: null, lastSeenAt: null, bindings: null, legacy: null, encrypted: null, credential: null};
          r3.deviceId = r6;
          r7 = r4.name;
          r6 = r5;
          if (!(!(typeof r7 === "string"))) {
            r6 = r7;
          }
          r3.name = r6;
          r7 = r4.model;
          r6 = r5;
          if (!(!(typeof r7 === "string"))) {
            r6 = r7;
          }
          r3.model = r6;
          r7 = r4.platform;
          r6 = r5;
          if (!(!(typeof r7 === "string"))) {
            r6 = r7;
          }
          r3.platform = r6;
          r7 = r4.osVersion;
          r6 = r5;
          if (!(!(typeof r7 === "string"))) {
            r6 = r7;
          }
          r3.osVersion = r6;
          r6 = r4.appVersion;
          if (!(!(typeof r6 === "string"))) {
            r5 = r6;
          }
          r3.appVersion = r5;
          r7 = r4.boundAt;
          r5 = r7;
          if (!(typeof r5 === "number")) {
            r6 = globalThis;
            r6 = H.globalValue("Number");
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r7]);
          }
          r6 = globalThis;
          r8 = H.globalValue("Number");
          r7 = r8.isFinite;
          r8 = Reflect.apply(r7, r8, [r5]);
          r1 = null;
          r7 = r5;
          r5 = null;
          if (r8) {
            r0 = 0;
            r2 = r7 > r0;
            r5 = null;
            if (r2) {
              r5 = r7;
            }
          }
          if (!(!(r5 == r1))) {
            r5 = 0;
          }
          r3.boundAt = r5;
          r8 = r4.lastSeenAt;
          r5 = r8;
          if (!(typeof r5 === "number")) {
            r7 = H.globalValue("Number");
            r2 = void 0;
            r5 = Reflect.apply(r7, r2, [r8]);
          }
          r8 = H.globalValue("Number");
          r7 = r8.isFinite;
          r8 = Reflect.apply(r7, r8, [r5]);
          r7 = r5;
          r5 = null;
          if (r8) {
            r0 = 0;
            r2 = r7 > r0;
            r5 = null;
            if (r2) {
              r5 = r7;
            }
          }
          if (!(!(r5 == r1))) {
            r5 = 0;
          }
          r3.lastSeenAt = r5;
          r8 = r4.bindings;
          r5 = r8;
          if (!(typeof r5 === "number")) {
            r7 = H.globalValue("Number");
            r2 = void 0;
            r5 = Reflect.apply(r7, r2, [r8]);
          }
          r7 = H.globalValue("Number");
          r6 = r7.isFinite;
          r7 = Reflect.apply(r6, r7, [r5]);
          r6 = null;
          if (r7) {
            r0 = 0;
            r2 = r5 > r0;
            r6 = null;
            if (r2) {
              r6 = r5;
            }
          }
          if (!(!(r6 == r1))) {
            r6 = 0;
          }
          r5 = env;
          r3.bindings = r6;
          r6 = r4.legacy;
          r1 = true;
          r2 = r6 === r1;
          r3.legacy = r2;
          r6 = r4.encrypted;
          r1 = r6 === r1;
          r3.encrypted = r1;
          r5 = r5[3];
          r4 = r4.credential;
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r3.credential = r4;
          return r3;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F12248 · normalizePairedDevices
  function make12248(env) {
    return H.capture(function normalizePairedDevices(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = arg1;
              r3 = void 0;
              r4 = void 0;
              if (!r0) { block = 21; continue; }
              if (typeof r0 === "object") { block = 23; continue; }
            case 21:
              handler = -1;
              r0 = {};
            case 23:
              handler = -1;
              r1 = globalThis;
              r6 = H.globalValue("Array");
              r2 = r6.isArray;
              r1 = r0.devices;
              r1 = Reflect.apply(r2, r6, [r1]);
              if (r1) { block = 56; continue; }
              r6 = [];
              block = 62; continue;
            case 56:
              handler = -1;
              r6 = r0.devices;
            case 62:
              handler = -1;
              r0 = [];
              r1 = r6;
              r2 = H.begin(r1);
            case 72:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 123; continue; }
              handler = 116;
              r6 = r5[4];
              r6 = Reflect.apply(r6, r3, [r7]);
              r4 = r6;
              if (!r6) { block = 114; continue; }
              r7 = r0.push;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
            case 114:
              handler = 116;
              block = 72; continue;
            case 116:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 123:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F12249 · formatDay
  function make12249(env) {
    return H.capture(function formatDay(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 27; continue; }
            r2 = globalThis;
            r4 = H.globalValue("Number");
            r3 = r4.isFinite;
            r3 = Reflect.apply(r3, r4, [r5]);
            if (r3) { block = 33; continue; }
          case 27:
            r3 = "";
            return r3;
          case 33:
            r3 = H.globalValue("Date");
            r4 = void 0;
            r13 = r4;
            r12 = r5;
            r3 = Reflect.construct(r3, [r12]);
            r4 = H.isObject(r3) ? r3 : r4;
            r6 = H.globalValue("Number");
            r5 = r6.isNaN;
            r3 = r4.getTime;
            r3 = Reflect.apply(r3, r4, []);
            r3 = Reflect.apply(r5, r6, [r3]);
            if (r3) { block = 218; continue; }
            r3 = r4.getFullYear;
            r7 = Reflect.apply(r3, r4, []);
            r3 = r4.getMonth;
            r3 = Reflect.apply(r3, r4, []);
            r0 = 1;
            r5 = r3 + r0;
            r3 = H.globalValue("String");
            r1 = void 0;
            r6 = Reflect.apply(r3, r1, [r5]);
            r3 = r6.padStart;
            r5 = "0";
            r0 = 2;
            r10 = Reflect.apply(r3, r6, [r0, r5]);
            r3 = r4.getDate;
            r4 = Reflect.apply(r3, r4, []);
            r3 = H.globalValue("String");
            r4 = Reflect.apply(r3, r1, [r4]);
            r3 = r4.padStart;
            r8 = Reflect.apply(r3, r4, [r0, r5]);
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r3 = "-";
            r13 = "";
            r12 = r7;
            r11 = r3;
            r9 = r3;
            r2 = Reflect.apply(r4, r13, [r12, r11, r10, r9, r8]);
            return r2;
          case 218:
            r2 = "";
            return r2;
        }
      }
    }, env);
  }

  // F12250 · platformLabelKey
  function make12250(env) {
    return H.capture(function platformLabelKey(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "ios";
      if (!(r1 === r0)) {
        r0 = "android";
        if (!(r1 === r0)) {
          r0 = "";
          return r0;
        }
        r0 = "trust.devices.platformAndroid";
        return r0;
      }
      r0 = "trust.devices.platformIos";
      return r0;
    }, env);
  }

  // F12251 · pairedDeviceTitle
  function make12251(env) {
    return H.capture(function pairedDeviceTitle(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = r1.name;
      if (!(r0)) {
        r0 = r1.model;
      }
      if (!(r0)) {
        r0 = "";
      }
      return r0;
    }, env);
  }

  // F12252 · credentialLines
  function make12252(env) {
    return H.capture(function credentialLines(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = arg1;
      r2 = [];
      if (!(r3)) {
        return r2;
      }
      r8 = r3.authorizedAt;
      r10 = "";
      r4 = r10;
      if (r8) {
        r5 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isFinite;
        r6 = Reflect.apply(r6, r7, [r8]);
        r4 = r10;
        if (r6) {
          r6 = H.globalValue("Date");
          r7 = void 0;
          r18 = r7;
          r17 = r8;
          r6 = Reflect.construct(r6, [r17]);
          r7 = H.isObject(r6) ? r6 : r7;
          r9 = H.globalValue("Number");
          r8 = r9.isNaN;
          r6 = r7.getTime;
          r6 = Reflect.apply(r6, r7, []);
          r6 = Reflect.apply(r8, r9, [r6]);
          r4 = r10;
          if (!(r6)) {
            r6 = r7.getFullYear;
            r9 = Reflect.apply(r6, r7, []);
            r6 = r7.getMonth;
            r6 = Reflect.apply(r6, r7, []);
            r0 = 1;
            r8 = r6 + r0;
            r6 = H.globalValue("String");
            r1 = void 0;
            r8 = Reflect.apply(r6, r1, [r8]);
            r6 = r8.padStart;
            r11 = "0";
            r0 = 2;
            r15 = Reflect.apply(r6, r8, [r0, r11]);
            r6 = r7.getDate;
            r7 = Reflect.apply(r6, r7, []);
            r6 = H.globalValue("String");
            r7 = Reflect.apply(r6, r1, [r7]);
            r6 = r7.padStart;
            r13 = Reflect.apply(r6, r7, [r0, r11]);
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "-";
            r18 = r10;
            r17 = r9;
            r16 = r5;
            r14 = r5;
            r4 = Reflect.apply(r6, r18, [r17, r16, r15, r14, r13]);
          }
        }
      }
      r6 = arg2;
      if (r4) {
        r5 = r2.push;
        r7 = {date: null};
        r7.date = r4;
        r4 = "trust.credential.authorizedAt";
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4, r7]);
        r4 = Reflect.apply(r5, r2, [r4]);
      }
      r9 = r3.renewedAt;
      r4 = r10;
      if (r9) {
        r5 = globalThis;
        r8 = H.globalValue("Number");
        r7 = r8.isFinite;
        r7 = Reflect.apply(r7, r8, [r9]);
        r4 = r10;
        if (r7) {
          r7 = H.globalValue("Date");
          r8 = void 0;
          r18 = r8;
          r17 = r9;
          r7 = Reflect.construct(r7, [r17]);
          r8 = H.isObject(r7) ? r7 : r8;
          r11 = H.globalValue("Number");
          r9 = r11.isNaN;
          r7 = r8.getTime;
          r7 = Reflect.apply(r7, r8, []);
          r7 = Reflect.apply(r9, r11, [r7]);
          r4 = r10;
          if (!(r7)) {
            r7 = r8.getFullYear;
            r11 = Reflect.apply(r7, r8, []);
            r7 = r8.getMonth;
            r7 = Reflect.apply(r7, r8, []);
            r0 = 1;
            r9 = r7 + r0;
            r7 = H.globalValue("String");
            r1 = void 0;
            r9 = Reflect.apply(r7, r1, [r9]);
            r7 = r9.padStart;
            r12 = "0";
            r0 = 2;
            r15 = Reflect.apply(r7, r9, [r0, r12]);
            r7 = r8.getDate;
            r8 = Reflect.apply(r7, r8, []);
            r7 = H.globalValue("String");
            r8 = Reflect.apply(r7, r1, [r8]);
            r7 = r8.padStart;
            r13 = Reflect.apply(r7, r8, [r0, r12]);
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "-";
            r18 = r10;
            r17 = r11;
            r16 = r5;
            r14 = r5;
            r4 = Reflect.apply(r7, r18, [r17, r16, r15, r14, r13]);
          }
        }
      }
      if (r4) {
        r5 = r2.push;
        r7 = {date: null};
        r7.date = r4;
        r4 = "trust.credential.renewedAt";
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4, r7]);
        r4 = Reflect.apply(r5, r2, [r4]);
      }
      r8 = r3.expiresAt;
      r3 = r10;
      if (r8) {
        r4 = globalThis;
        r7 = H.globalValue("Number");
        r5 = r7.isFinite;
        r5 = Reflect.apply(r5, r7, [r8]);
        r3 = r10;
        if (r5) {
          r5 = H.globalValue("Date");
          r7 = void 0;
          r18 = r7;
          r17 = r8;
          r5 = Reflect.construct(r5, [r17]);
          r7 = H.isObject(r5) ? r5 : r7;
          r9 = H.globalValue("Number");
          r8 = r9.isNaN;
          r5 = r7.getTime;
          r5 = Reflect.apply(r5, r7, []);
          r5 = Reflect.apply(r8, r9, [r5]);
          r3 = r10;
          if (!(r5)) {
            r5 = r7.getFullYear;
            r9 = Reflect.apply(r5, r7, []);
            r5 = r7.getMonth;
            r5 = Reflect.apply(r5, r7, []);
            r0 = 1;
            r8 = r5 + r0;
            r5 = H.globalValue("String");
            r1 = void 0;
            r8 = Reflect.apply(r5, r1, [r8]);
            r5 = r8.padStart;
            r11 = "0";
            r0 = 2;
            r15 = Reflect.apply(r5, r8, [r0, r11]);
            r5 = r7.getDate;
            r7 = Reflect.apply(r5, r7, []);
            r5 = H.globalValue("String");
            r7 = Reflect.apply(r5, r1, [r7]);
            r5 = r7.padStart;
            r13 = Reflect.apply(r5, r7, [r0, r11]);
            r4 = H.globalValue("HermesInternal");
            r5 = r4.concat;
            r4 = "-";
            r18 = r10;
            r17 = r9;
            r16 = r4;
            r14 = r4;
            r3 = Reflect.apply(r5, r18, [r17, r16, r15, r14, r13]);
          }
        }
      }
      if (r3) {
        r4 = r2.push;
        r5 = {date: null};
        r5.date = r3;
        r3 = "trust.credential.expiresAt";
        r1 = void 0;
        r3 = Reflect.apply(r6, r1, [r3, r5]);
        r3 = Reflect.apply(r4, r2, [r3]);
      }
      return r2;
    }, env);
  }

  // F12253 · credentialExpiringIn
  function make12253(env) {
    return H.capture(function credentialExpiringIn(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 15; continue; }
            r3 = r2.expiresAt;
            if (r3) { block = 19; continue; }
          case 15:
            r1 = null;
            return r1;
          case 19:
            r7 = env;
            r3 = arg2;
            r2 = r2.expiresAt;
            r6 = r2 - r3;
            r1 = r7[1];
            if (r6 > r1) { block = 91; continue; }
            r2 = globalThis;
            r4 = H.globalValue("Math");
            r3 = r4.max;
            r5 = H.globalValue("Math");
            r2 = r5.ceil;
            r1 = r7[2];
            r0 = r6 / r1;
            r2 = Reflect.apply(r2, r5, [r0]);
            r0 = 0;
            r2 = Reflect.apply(r3, r4, [r0, r2]);
            return r2;
          case 91:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  return make1779(void 0);
};
