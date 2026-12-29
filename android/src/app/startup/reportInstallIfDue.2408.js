// Metro 2408 · reportInstallIfDue
module.exports = function(H) {
  // F2409
  function make2409(env) {
    return H.capture(function module2408(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make16623(scope);
      scope[9] = make16624(scope);
      scope[10] = make16625(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.reportInstallIfDue = make16622(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = "dsh.mobile.install-report.v1";
      scope[5] = 8000;
      scope[6] = 300000;
      scope[7] = 0;
      return void 0;
    }, env);
  }

  // F16622 · reportInstallIfDue
  function make16622(env) {
    return H.capture(function reportInstallIfDue() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16623 · _reportInstallIfDue
  function make16623(env) {
    return H.capture(function _reportInstallIfDue() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27190(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16624 · postReport
  function make16624(env) {
    return H.capture(function postReport(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16625 · _postReport
  function make16625(env) {
    return H.capture(function _postReport() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27191(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F27190
  function make27190(env) {
    return H.capture(function fn27190() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make34122(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27191
  function make27191(env) {
    return H.capture(function fn27191(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make34123(scope));
    }, env);
  }

  // F34122 · ?anon_0_
  function make34122(env) {
    return H.capture(function fn34122() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1351; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r14 = 0;
              r13 = void 0;
              r5 = 1;
              r12 = globalThis;
              r11 = env.p;
              r10 = 4;
              r9 = 5;
              r8 = 6;
              if (r6 === r7) { block = 1317; continue; }
            case 60:
              handler = 1289;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r14 === r6) { block = 1169; continue; }
              if (r5 === r6) { block = 978; continue; }
              if (r4 === r6) { block = 939; continue; }
              if (r7 === r6) { block = 683; continue; }
              if (r10 === r6) { block = 325; continue; }
              if (r9 === r6) { block = 150; continue; }
              if (r3 === r5) { block = 141; continue; }
              if (!(r3 === r4)) { block = 191; continue; }
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 141:
              handler = 1289;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 150:
              handler = 1289;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 293; continue; }
              r6 = r1[5];
              r6[4] = r0;
              r16 = r6[4];
              r15 = r1[4];
              if (r16) { block = 222; continue; }
              r16 = r6[0];
              r15[7] = r16;
            case 191:
              handler = 1289;
              r16 = r1[5];
              r17 = r16[4];
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 222:
              handler = 1289;
              r15[7] = r14;
              r16 = r15[3];
              r17 = r16.default;
              r16 = r17.setItem;
              r15 = r15[4];
              r18 = H.globalValue("String");
              r6 = r6[0];
              r6 = Reflect.apply(r18, r13, [r6]);
              r15 = Reflect.apply(r16, r17, [r15, r6]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 293:
              handler = 1289;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 316:
              handler = 1289;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 325:
              handler = 1289;
              if (r3 === r5) { block = 674; continue; }
              if (r3 === r4) { block = 651; continue; }
              r16 = r1[1];
              r15 = r1[5];
              r6 = r1[4];
              H.own(r16, "deviceId", r0);
              r18 = r6[0];
              r17 = r6[1];
              r17 = r17[6];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.reportPlatform;
              r17 = r15[2];
              r17 = r17.platform;
              r17 = Reflect.apply(r18, r13, [r17]);
              H.own(r16, "platform", r17);
              r17 = r15[2];
              r17 = r17.model;
              H.own(r16, "model", r17);
              r15 = r15[2];
              r15 = r15.osVersion;
              H.own(r16, "systemVersion", r15);
              r17 = r6[0];
              r15 = r6[1];
              r15 = r15[7];
              r15 = Reflect.apply(r17, r13, [r15]);
              r15 = r15.APP_VERSION;
              H.own(r16, "appVersion", r15);
              r17 = r6[0];
              r15 = r6[1];
              r15 = r15[7];
              r15 = Reflect.apply(r17, r13, [r15]);
              r15 = r15.APP_BUILD_NUMBER;
              H.own(r16, "buildNumber", r15);
              r17 = r6[0];
              r15 = r6[1];
              r15 = r15[8];
              r15 = Reflect.apply(r17, r13, [r15]);
              r15 = r15.buildChannel;
              r15 = Reflect.apply(r15, r13, []);
              H.own(r16, "channel", r15);
              r15 = r6[0];
              r6 = r6[1];
              r6 = r6[9];
              r6 = Reflect.apply(r15, r13, [r6]);
              r6 = r6.buildPackageName;
              r18 = Reflect.apply(r6, r13, []);
              if (r18) { block = 580; continue; }
              r6 = r1[4];
              r15 = r6[0];
              r6 = r6[1];
              r6 = r6[7];
              r6 = Reflect.apply(r15, r13, [r6]);
              r18 = r6.PACKAGE_ID;
            case 580:
              handler = 1289;
              r17 = r1[1];
              r16 = r1[2];
              r6 = r1[5];
              r15 = r1[4];
              H.own(r17, "packageId", r18);
              r16 = Reflect.apply(r16, r13, [r17]);
              r6[3] = r16;
              r15 = r15[9];
              r6 = r6[3];
              r15 = Reflect.apply(r15, r13, [r6]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 651:
              handler = 1289;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 674:
              handler = 1289;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 683:
              handler = 1289;
              if (r3 === r5) { block = 930; continue; }
              if (r3 === r4) { block = 907; continue; }
              r16 = r1[3];
              r6 = r1[5];
              r15 = r1[4];
              r16 = Reflect.apply(r16, r13, [r0]);
              r6[1] = r16;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r13, [r15]);
              r16 = r15.installReportDue;
              r15 = r6[1];
              r6 = r6[0];
              r6 = Reflect.apply(r16, r13, [r15, r6]);
              if (r6) { block = 781; continue; }
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 781:
              handler = 1289;
              r16 = r1[5];
              r6 = r1[4];
              r17 = r6[0];
              r15 = r6[1];
              r15 = r15[4];
              r15 = Reflect.apply(r17, r13, [r15]);
              r15 = r15.deviceIdentity;
              r15 = Reflect.apply(r15, r13, []);
              r16[2] = r15;
              r16 = r6[0];
              r15 = r6[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r13, [r15]);
              r15 = r15.buildInstallReportBody;
              r1[2] = r15;
              r15 = {};
              r1[1] = r15;
              r15 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r15, r13, [r6]);
              r6 = r6.getMobileDeviceId;
              r15 = Reflect.apply(r6, r13, []);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 907:
              handler = 1289;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 930:
              handler = 1289;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 939:
              handler = 1289;
              r6 = r1[5];
              r15 = r1[4];
              r1[6] = r14;
              r6 = r6[0];
              r15[7] = r6;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 978:
              handler = 1289;
              if (r3 === r5) { block = 1160; continue; }
              if (r3 === r4) { block = 1141; continue; }
              r6 = r1[4];
              r1[6] = r5;
              r6 = r6[7];
              if (!(r6 > r14)) { block = 1036; continue; }
              r15 = r1[5];
              r6 = r1[4];
              r16 = r15[0];
              r15 = r6[7];
              r15 = r16 - r15;
              r6 = r6[6];
              if (r15 < r6) { block = 1118; continue; }
            case 1036:
              handler = 1289;
              r6 = r1[4];
              r16 = r6[0];
              r15 = r6[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r13, [r15]);
              r15 = r15.parseLastReportAt;
              r1[3] = r15;
              r15 = r6[3];
              r16 = r15.default;
              r15 = r16.getItem;
              r6 = r6[4];
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 1118:
              handler = 1289;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 1141:
              handler = 1289;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1160:
              handler = 1289;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1169:
              handler = 1289;
              if (r3 === r5) { block = 1280; continue; }
              if (r3 === r4) { block = 1261; continue; }
              r1[4] = r11;
              r6 = H.scope(null);
              r1[5] = r6;
              r6[0] = r13;
              r15 = r1[0];
              if (!(r15 === r13)) { block = 1218; continue; }
              r17 = H.globalValue("Date");
              r16 = r17.now;
              r15 = Reflect.apply(r16, r17, []);
            case 1218:
              handler = 1289;
              r6[0] = r15;
              r6[1] = r13;
              r6[2] = r13;
              r6[3] = r13;
              r6[4] = r13;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 1261:
              handler = 1289;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1280:
              handler = 1289;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1289:
              handler = -1;
              r6 = caught;
              r15 = r1[6];
              if (r14 === r15) { block = 1308; continue; }
              r1[7] = r4;
              block = 60; continue;
            case 1308:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1317:
              handler = -1;
              if (r3 === r5) { block = 1349; continue; }
              if (r3 === r4) { block = 1337; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1337:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1349:
              handler = -1;
              throw r0;
            case 1351:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34123 · ?anon_0_
  function make34123(env) {
    return H.capture(function fn34123(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 405; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 368; continue; }
              handler = 357;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 131; continue; }
              r5 = 1;
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 103; continue; }
              r5 = r1[1];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.ok;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 103:
              handler = 357;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 122:
              handler = 357;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 131:
              handler = 357;
              r5 = 1;
              if (r3 === r5) { block = 348; continue; }
              if (r3 === r4) { block = 329; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[1] = r8;
              r14 = r1[0];
              r11 = void 0;
              r8[0] = r11;
              r9 = r7[0];
              r8 = r7[1];
              r10 = r8[10];
              r10 = Reflect.apply(r9, r11, [r10]);
              r10 = r10.requestWithTimeout;
              r12 = r8[11];
              r12 = Reflect.apply(r9, r11, [r12]);
              r15 = r12.PLATFORM_ORIGIN;
              r8 = r8[3];
              r8 = Reflect.apply(r9, r11, [r8]);
              r13 = r8.INSTALL_REPORT_PATH;
              r12 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "";
              r9 = Reflect.apply(r9, r8, [r15, r13]);
              r8 = {method: "POST", headers: null, body: null};
              r13 = {"content-type": "application/json"};
              r8.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r12 = Reflect.apply(r12, r13, [r14]);
              r8.body = r12;
              r7 = r7[5];
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 329:
              handler = 357;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 348:
              handler = 357;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 357:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 368:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 391; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 391:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 403:
              handler = -1;
              throw r0;
            case 405:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2409(void 0);
};
