// Metro 2454 · emptyDeviceHistory
module.exports = function(H) {
  // F2455
  function make2455(env) {
    return H.capture(function module2454(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_emptyDeviceHistory = make16951(void 0);
      scope[6] = fn_emptyDeviceHistory;
      const fn_reportWindow = make16952(scope);
      scope[7] = fn_reportWindow;
      scope[8] = make16953(void 0);
      scope[9] = make16954(scope);
      scope[10] = make16955(void 0);
      scope[11] = make16956(void 0);
      scope[12] = make16961(void 0);
      scope[13] = make16962(void 0);
      scope[14] = make16963(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FALLBACK_KINDS = void 0;
      exports.REAL_ROUTE_KINDS = void 0;
      exports.REPORT_BUCKET_MS = void 0;
      exports.REPORT_MAX_AGE_MS = void 0;
      exports.REPORT_MAX_CHECKS = void 0;
      exports.REPORT_RANGES = void 0;
      exports.ROUTE_KINDS = void 0;
      exports.appendReportCheck = make16958(scope);
      exports.appendReportSample = make16957(scope);
      exports.buildNetworkReport = make16966(scope);
      exports.emptyDeviceHistory = fn_emptyDeviceHistory;
      exports.hasRealRoute = make16964(scope);
      exports.parseDeviceHistory = make16959(scope);
      exports.reportVerdict = make16965(scope);
      exports.reportWindow = fn_reportWindow;
      exports.serializeDeviceHistory = make16960(void 0);
      exports.REPORT_BUCKET_MS = 3600000;
      scope[0] = 3600000;
      const get_0 = 7776000000.0;
      exports.REPORT_MAX_AGE_MS = get_0;
      scope[1] = get_0;
      exports.REPORT_MAX_CHECKS = 500;
      scope[2] = 500;
      const value2 = [7, 30];
      exports.REPORT_RANGES = value2;
      const value3 = ["lan", "ipv6", "direct", "tcp", "relay", "tunnel", "p2p", "cloudflare", "custom", "mqtt", "public"];
      exports.ROUTE_KINDS = value3;
      scope[3] = value3;
      const value4 = ["tunnel", "p2p", "cloudflare", "mqtt", "public"];
      exports.FALLBACK_KINDS = value4;
      scope[4] = value4;
      const value5 = ["lan", "ipv6", "direct", "tcp", "relay", "custom"];
      exports.REAL_ROUTE_KINDS = value5;
      scope[5] = value5;
      return void 0;
    }, env);
  }

  // F16951 · emptyDeviceHistory
  function make16951(env) {
    return H.capture(function emptyDeviceHistory() {
      const value = {buckets: null, checks: null};
      const value2 = [];
      value.buckets = value2;
      const value3 = [];
      value.checks = value3;
      return value;
    }, env);
  }

  // F16952 · reportWindow
  function make16952(env) {
    return H.capture(function reportWindow(arg1, arg2) {
      const value = {fromAt: null, toAt: null};
      const value2 = arg1 * 24;
      const value3 = env[0];
      const value4 = value2 * value3;
      const value5 = arg2 - value4;
      value.fromAt = value5;
      value.toAt = arg2;
      return value;
    }, env);
  }

  // F16953 · finiteMs
  function make16953(env) {
    return H.capture(function finiteMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = null;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r4]);
        r3 = null;
        if (r5) {
          r0 = 0;
          r2 = r4 >= r0;
          r3 = null;
          if (r2) {
            r3 = r4;
          }
        }
      }
      return r3;
    }, env);
  }

  // F16954 · validChannel
  function make16954(env) {
    return H.capture(function validChannel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        if (r2) {
          r1 = "unknown";
          if (!(r2 === r1)) {
            r1 = env;
            r3 = r1[3];
            r1 = r3.includes;
            r3 = Reflect.apply(r1, r3, [r2]);
            r1 = null;
            if (r3) {
              r1 = r2;
            }
            return r1;
          }
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F16955 · validNetworkType
  function make16955(env) {
    return H.capture(function validNetworkType(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = "wifi";
            if (r1 === r0) { block = 29; continue; }
            r0 = "cellular";
            if (r1 === r0) { block = 29; continue; }
            r2 = "ethernet";
            r0 = null;
            if (!(r1 === r2)) { block = 32; continue; }
          case 29:
            r0 = r1;
          case 32:
            return r0;
        }
      }
    }, env);
  }

  // F16956 · counts
  function make16956(env) {
    return H.capture(function counts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r6 = arg2;
              r5 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = {};
              if (!r3) { block = 221; continue; }
              if (!(typeof r3 === "object")) { block = 221; continue; }
              r4 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r1 = Reflect.apply(r1, r2, [r3]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 56:
              handler = -1;
              r10 = r3;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 219; continue; }
              handler = 212;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r5;
              r12 = void 0;
              if (r11) { block = 101; continue; }
              r12 = r14;
            case 101:
              handler = 212;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 134; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r5;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 134; continue; }
              r12 = r14;
              r11 = r13;
            case 134:
              handler = 212;
              r8 = r12;
              if (r11) { block = 143; continue; }
              H.close(r10, false);
            case 143:
              handler = 212;
              r10 = r9;
              r10 = Reflect.apply(r6, r5, [r10]);
              r7 = r10;
              if (!r10) { block = 207; continue; }
              r10 = r8;
              if (!(typeof r10 === "number")) { block = 207; continue; }
              r12 = H.globalValue("Number");
              r11 = r12.isFinite;
              r10 = r8;
              r10 = Reflect.apply(r11, r12, [r10]);
              if (!r10) { block = 207; continue; }
              r10 = r8;
              if (!(r10 > r1)) { block = 207; continue; }
              r11 = r7;
              r10 = r8;
              r0[r11] = r10;
            case 207:
              handler = 212;
              block = 56; continue;
            case 212:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 219:
              handler = -1;
              return r0;
            case 221:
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

  // F16957 · appendReportSample
  function make16957(env) {
    return H.capture(function appendReportSample(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = arg2;
            r12 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r4]);
            if (r6) { block = 29; continue; }
            return r5;
          case 29:
            r7 = env;
            r6 = H.scope(null);
            r9 = H.globalValue("Math");
            r8 = r9.floor;
            r2 = r7[0];
            r1 = r4 / r2;
            r8 = Reflect.apply(r8, r9, [r1]);
            r0 = r8 * r2;
            r6[0] = r0;
            r9 = r5.buckets;
            r8 = r9.slice;
            r8 = Reflect.apply(r8, r9, []);
            r10 = r8.findIndex;
            r9 = make27367(r6);
            r10 = Reflect.apply(r10, r8, [r9]);
            r1 = 0;
            if (!(r10 < r1)) { block = 167; continue; }
            r11 = r8.push;
            r9 = {hour: null, ok: 0, fail: 0, sumMs: 0, channels: null, channelFail: null, channelMs: null, networkTypes: null, jitterSum: 0, jitterCount: 0};
            r9.hour = r0;
            r13 = {};
            r9.channels = r13;
            r13 = {};
            r9.channelFail = r13;
            r13 = {};
            r9.channelMs = r13;
            r13 = {};
            r9.networkTypes = r13;
            r9 = Reflect.apply(r11, r8, [r9]);
            r9 = r8.length;
            r0 = 1;
            r10 = r9 - r0;
          case 167:
            r11 = arg3;
            r14 = r8[r10];
            r9 = {};
            r19 = r9;
            r18 = r14;
            r13 = H.spread(r19, r18);
            r13 = {};
            r18 = r14.channels;
            r19 = r13;
            r15 = H.spread(r19, r18);
            H.own(r9, "channels", r13);
            r13 = {};
            r18 = r14.channelFail;
            r19 = r13;
            r15 = H.spread(r19, r18);
            H.own(r9, "channelFail", r13);
            r13 = {};
            r18 = r14.channelMs;
            r19 = r13;
            r15 = H.spread(r19, r18);
            H.own(r9, "channelMs", r13);
            r13 = {};
            r18 = r14.networkTypes;
            r19 = r13;
            r14 = H.spread(r19, r18);
            H.own(r9, "networkTypes", r13);
            r13 = null;
            r15 = null;
            if (!(typeof r11 === "number")) { block = 315; continue; }
            r16 = H.globalValue("Number");
            r14 = r16.isFinite;
            r14 = Reflect.apply(r14, r16, [r11]);
            r15 = null;
            if (!r14) { block = 315; continue; }
            r2 = r11 >= r1;
            r15 = null;
            if (!r2) { block = 315; continue; }
            r15 = r11;
          case 315:
            r2 = r15 === r13;
            if (r2) { block = 528; continue; }
            r11 = r9.lastMs;
            if (!(typeof r11 === "number")) { block = 400; continue; }
            r14 = r9.jitterSum;
            r17 = H.globalValue("Math");
            r16 = r17.abs;
            r11 = r9.lastMs;
            r11 = r15 - r11;
            r11 = Reflect.apply(r16, r17, [r11]);
            r11 = r14 + r11;
            r9.jitterSum = r11;
            r11 = r9.jitterCount;
            r0 = 1;
            r11 = r11 + r0;
            r9.jitterCount = r11;
          case 400:
            r9.lastMs = r15;
            r11 = r9.ok;
            r0 = 1;
            r11 = r11 + r0;
            r9.ok = r11;
            r11 = r9.sumMs;
            r11 = r11 + r15;
            r9.sumMs = r11;
            r14 = r9.minMs;
            r3 = void 0;
            r11 = r15;
            if (r14 === r3) { block = 478; continue; }
            r17 = H.globalValue("Math");
            r16 = r17.min;
            r14 = r9.minMs;
            r11 = Reflect.apply(r16, r17, [r14, r15]);
          case 478:
            r9.minMs = r11;
            r14 = r9.maxMs;
            r11 = r15;
            if (r14 === r3) { block = 520; continue; }
            r16 = H.globalValue("Math");
            r14 = r16.max;
            r12 = r9.maxMs;
            r11 = Reflect.apply(r14, r16, [r12, r15]);
          case 520:
            r9.maxMs = r11;
            block = 547; continue;
          case 528:
            r11 = r9.fail;
            r0 = 1;
            r11 = r11 + r0;
            r9.fail = r11;
          case 547:
            r12 = arg4;
            r14 = null;
            if (!(typeof r12 === "string")) { block = 600; continue; }
            r14 = null;
            if (!r12) { block = 600; continue; }
            r11 = "unknown";
            r14 = null;
            if (r12 === r11) { block = 600; continue; }
            r16 = r7[3];
            r11 = r16.includes;
            r16 = Reflect.apply(r11, r16, [r12]);
            r11 = null;
            if (!r16) { block = 597; continue; }
            r11 = r12;
          case 597:
            r14 = r11;
          case 600:
            if (!r14) { block = 698; continue; }
            r12 = r9.channels;
            r11 = r9.channels;
            r11 = r11[r14];
            if (r11) { block = 624; continue; }
            r11 = 0;
          case 624:
            r0 = 1;
            r11 = r11 + r0;
            r12[r14] = r11;
            if (r2) { block = 669; continue; }
            r12 = r9.channelMs;
            r11 = r9.channelMs;
            r11 = r11[r14];
            if (r11) { block = 659; continue; }
            r11 = 0;
          case 659:
            r11 = r11 + r15;
            r12[r14] = r11;
            block = 698; continue;
          case 669:
            r12 = r9.channelFail;
            r11 = r9.channelFail;
            r11 = r11[r14];
            if (r11) { block = 690; continue; }
            r11 = 0;
          case 690:
            r11 = r11 + r0;
            r12[r14] = r11;
          case 698:
            r11 = arg5;
            r12 = "wifi";
            if (r11 === r12) { block = 727; continue; }
            r12 = "cellular";
            if (r11 === r12) { block = 727; continue; }
            r12 = "ethernet";
            r13 = null;
            if (!(r11 === r12)) { block = 730; continue; }
          case 727:
            r13 = r11;
          case 730:
            if (!r13) { block = 765; continue; }
            r12 = r9.networkTypes;
            r11 = r9.networkTypes;
            r11 = r11[r13];
            if (r11) { block = 754; continue; }
            r11 = 0;
          case 754:
            r1 = 1;
            r11 = r11 + r1;
            r12[r13] = r11;
          case 765:
            r8[r10] = r9;
            r10 = r8.sort;
            r2 = void 0;
            r9 = make27368(r2);
            r9 = Reflect.apply(r10, r8, [r9]);
            r2 = r7[1];
            r1 = r4 - r2;
            r6[1] = r1;
            r4 = {buckets: null, checks: null};
            r7 = r8.filter;
            r6 = make27369(r6);
            r6 = Reflect.apply(r7, r8, [r6]);
            r4.buckets = r6;
            r5 = r5.checks;
            r4.checks = r5;
            return r4;
        }
      }
    }, env);
  }

  // F16958 · appendReportCheck
  function make16958(env) {
    return H.capture(function appendReportCheck(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r8 = arg2;
              r1 = void 0;
              r7 = void 0;
              r6 = globalThis;
              r4 = H.globalValue("Number");
              r3 = r4.isFinite;
              r2 = r8.at;
              r2 = Reflect.apply(r3, r4, [r2]);
              if (r2) { block = 38; continue; }
              return r0;
            case 38:
              handler = -1;
              r2 = env;
              r9 = {};
              r3 = r8.configured;
              if (!r3) { block = 125; continue; }
              r3 = r8.configured;
              if (!(typeof r3 === "object")) { block = 125; continue; }
              r3 = r2[3];
              r5 = r3;
              r4 = H.begin(r5);
              r3 = true;
            case 78:
              handler = -1;
              r10 = r5;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r10 = r4;
              if (r10 === r1) { block = 125; continue; }
              handler = 118;
              r7 = r11;
              r10 = r8.configured;
              r10 = r10[r11];
              if (!(r10 === r3)) { block = 116; continue; }
              r10 = r7;
              r9[r10] = r3;
            case 116:
              handler = 118;
              block = 78; continue;
            case 118:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 125:
              handler = -1;
              r3 = r8.kind;
              r5 = "snapshot";
              r12 = void 0;
              if (!(r3 === r5)) { block = 143; continue; }
              r12 = r5;
            case 143:
              handler = -1;
              if (!(r12 === r5)) { block = 217; continue; }
              r4 = r0.checks;
              r3 = r0.checks;
              r7 = r3.length;
              r3 = 1;
              r3 = r7 - r3;
              r3 = r4[r3];
              r4 = null;
              r7 = r3 == r4;
              r4 = void 0;
              if (r7) { block = 191; continue; }
              r4 = r3.kind;
            case 191:
              handler = -1;
              if (!(r4 === r5)) { block = 217; continue; }
              r4 = r2[14];
              r3 = r3.configured;
              r3 = Reflect.apply(r4, r1, [r3, r9]);
              if (r3) { block = 692; continue; }
            case 217:
              handler = -1;
              r15 = r0.checks;
              r4 = [];
              r7 = 0;
              r16 = r4;
              r14 = 0;
              r5 = H.append(r16, r15, r14);
              r3 = {at: null};
              r10 = r8.at;
              r3.at = r10;
              if (r12) { block = 260; continue; }
              r10 = {};
              block = 273; continue;
            case 260:
              handler = -1;
              r11 = {kind: null};
              r11.kind = r12;
              r10 = r11;
            case 273:
              handler = -1;
              r16 = r3;
              r15 = r10;
              r10 = H.spread(r16, r15);
              r11 = r8.show;
              r10 = true;
              r10 = r11 === r10;
              H.own(r3, "show", r10);
              r11 = r8.reason;
              r10 = "unknown";
              if (!(typeof r11 === "string")) { block = 323; continue; }
              r10 = r8.reason;
            case 323:
              handler = -1;
              H.own(r3, "reason", r10);
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r10 = r8.badRoutes;
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 360; continue; }
              r10 = [];
              block = 381; continue;
            case 360:
              handler = -1;
              r13 = r8.badRoutes;
              r12 = r13.filter;
              r11 = make27370(r1);
              r10 = Reflect.apply(r12, r13, [r11]);
            case 381:
              handler = -1;
              H.own(r3, "badRoutes", r10);
              r11 = r2[10];
              r10 = r8.networkType;
              r10 = Reflect.apply(r11, r1, [r10]);
              if (r10) { block = 409; continue; }
              r10 = {};
              block = 428; continue;
            case 409:
              handler = -1;
              r11 = {networkType: null};
              r12 = r8.networkType;
              r11.networkType = r12;
              r10 = r11;
            case 428:
              handler = -1;
              r16 = r3;
              r15 = r10;
              r10 = H.spread(r16, r15);
              r10 = r8.sameLan;
              if (typeof r10 === "boolean") { block = 456; continue; }
              r10 = {};
              block = 475; continue;
            case 456:
              handler = -1;
              r11 = {sameLan: null};
              r12 = r8.sameLan;
              r11.sameLan = r12;
              r10 = r11;
            case 475:
              handler = -1;
              r16 = r3;
              r15 = r10;
              r10 = H.spread(r16, r15);
              r10 = r8.deviceReachable;
              if (typeof r10 === "boolean") { block = 503; continue; }
              r10 = {};
              block = 522; continue;
            case 503:
              handler = -1;
              r11 = {deviceReachable: null};
              r12 = r8.deviceReachable;
              r11.deviceReachable = r12;
              r10 = r11;
            case 522:
              handler = -1;
              r16 = r3;
              r15 = r10;
              r10 = H.spread(r16, r15);
              r10 = H.globalValue("Object");
              r6 = r10.keys;
              r6 = Reflect.apply(r6, r10, [r9]);
              r6 = r6.length;
              if (r6 > r7) { block = 561; continue; }
              r6 = {};
              block = 574; continue;
            case 561:
              handler = -1;
              r7 = {configured: null};
              r7.configured = r9;
              r6 = r7;
            case 574:
              handler = -1;
              r16 = r3;
              r15 = r6;
              r6 = H.spread(r16, r15);
              r7 = r2[9];
              r6 = r8.channel;
              r6 = Reflect.apply(r7, r1, [r6]);
              if (r6) { block = 605; continue; }
              r6 = {};
              block = 623; continue;
            case 605:
              handler = -1;
              r7 = {channel: null};
              r8 = r8.channel;
              r7.channel = r8;
              r6 = r7;
            case 623:
              handler = -1;
              r16 = r3;
              r15 = r6;
              r6 = H.spread(r16, r15);
              H.own(r4, r5, r3, true);
              r3 = r4.sort;
              r1 = make27371(r1);
              r4 = Reflect.apply(r3, r4, [r1]);
              r1 = {buckets: null, checks: null};
              r3 = r0.buckets;
              r1.buckets = r3;
              r3 = r4.slice;
              r2 = r2[2];
              r2 = -r2;
              r2 = Reflect.apply(r3, r4, [r2]);
              r1.checks = r2;
              return r1;
            case 692:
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

  // F16959 · parseDeviceHistory
  function make16959(env) {
    return H.capture(function parseDeviceHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r9 = arg1;
              r1 = void 0;
              r6 = void 0;
              r2 = void 0;
              r5 = void 0;
              r26 = void 0;
              r25 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r11 = void 0;
              r10 = void 0;
              r3 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              if (r9) { block = 63; continue; }
              r4 = r0[6];
              r4 = Reflect.apply(r4, r1, []);
              return r4;
            case 63:
              handler = 1847;
              r4 = globalThis;
              r8 = H.globalValue("JSON");
              r7 = r8.parse;
              r7 = Reflect.apply(r7, r8, [r9]);
              r6 = r7;
              if (!r7) { block = 1837; continue; }
              r7 = r6;
              if (!(typeof r7 === "object")) { block = 1837; continue; }
              r2 = r6;
              r5 = [];
              r8 = H.globalValue("Array");
              r7 = r8.isArray;
              r6 = r6.buckets;
              r6 = Reflect.apply(r7, r8, [r6]);
              if (!r6) { block = 993; continue; }
              r6 = r2;
              r6 = r6.buckets;
              r9 = r6;
              r7 = H.begin(r9);
              r8 = null;
              r6 = 0;
            case 155:
              handler = 1847;
              r27 = r9;
              step = H.next(r7); if (step) { r27 = step.value; } else { r7 = r27 = void 0; };
              r28 = r7;
              if (r28 === r1) { block = 993; continue; }
              handler = 986;
              r26 = r27;
              if (!r27) { block = 981; continue; }
              r27 = r26;
              if (!(typeof r27 === "object")) { block = 981; continue; }
              r27 = r26;
              r25 = r27;
              r27 = r27.hour;
              if (!(typeof r27 === "number")) { block = 976; continue; }
              r29 = H.globalValue("Number");
              r28 = r29.isFinite;
              r27 = r25;
              r27 = r27.hour;
              r27 = Reflect.apply(r28, r29, [r27]);
              if (!r27) { block = 976; continue; }
              r27 = r25;
              r28 = r27.ok;
              r27 = 0;
              if (!(typeof r28 === "number")) { block = 331; continue; }
              r30 = H.globalValue("Number");
              r29 = r30.isFinite;
              r28 = r25;
              r28 = r28.ok;
              r28 = Reflect.apply(r29, r30, [r28]);
              r27 = 0;
              if (!r28) { block = 331; continue; }
              r28 = r25;
              r28 = r28.ok;
              r28 = r28 >= r6;
              r27 = 0;
              if (!r28) { block = 331; continue; }
              r30 = H.globalValue("Math");
              r29 = r30.floor;
              r28 = r25;
              r28 = r28.ok;
              r27 = Reflect.apply(r29, r30, [r28]);
            case 331:
              handler = 986;
              r24 = r27;
              r27 = r25;
              r28 = r27.fail;
              r27 = 0;
              if (!(typeof r28 === "number")) { block = 426; continue; }
              r30 = H.globalValue("Number");
              r29 = r30.isFinite;
              r28 = r25;
              r28 = r28.fail;
              r28 = Reflect.apply(r29, r30, [r28]);
              r27 = 0;
              if (!r28) { block = 426; continue; }
              r28 = r25;
              r28 = r28.fail;
              r28 = r28 >= r6;
              r27 = 0;
              if (!r28) { block = 426; continue; }
              r30 = H.globalValue("Math");
              r29 = r30.floor;
              r28 = r25;
              r28 = r28.fail;
              r27 = Reflect.apply(r29, r30, [r28]);
            case 426:
              handler = 986;
              r23 = r27;
              r27 = r25;
              r28 = r27.sumMs;
              r27 = 0;
              if (!(typeof r28 === "number")) { block = 505; continue; }
              r30 = H.globalValue("Number");
              r29 = r30.isFinite;
              r28 = r25;
              r28 = r28.sumMs;
              r28 = Reflect.apply(r29, r30, [r28]);
              r27 = 0;
              if (!r28) { block = 505; continue; }
              r28 = r25;
              r28 = r28.sumMs;
              r28 = r28 >= r6;
              r27 = 0;
              if (!r28) { block = 505; continue; }
              r28 = r25;
              r27 = r28.sumMs;
            case 505:
              handler = 986;
              r22 = r27;
              r27 = r25;
              r28 = r27.jitterSum;
              r27 = 0;
              if (!(typeof r28 === "number")) { block = 584; continue; }
              r30 = H.globalValue("Number");
              r29 = r30.isFinite;
              r28 = r25;
              r28 = r28.jitterSum;
              r28 = Reflect.apply(r29, r30, [r28]);
              r27 = 0;
              if (!r28) { block = 584; continue; }
              r28 = r25;
              r28 = r28.jitterSum;
              r28 = r28 >= r6;
              r27 = 0;
              if (!r28) { block = 584; continue; }
              r28 = r25;
              r27 = r28.jitterSum;
            case 584:
              handler = 986;
              r21 = r27;
              r27 = r25;
              r27 = r27.jitterCount;
              r31 = 0;
              if (!(typeof r27 === "number")) { block = 679; continue; }
              r29 = H.globalValue("Number");
              r28 = r29.isFinite;
              r27 = r25;
              r27 = r27.jitterCount;
              r27 = Reflect.apply(r28, r29, [r27]);
              r31 = 0;
              if (!r27) { block = 679; continue; }
              r27 = r25;
              r27 = r27.jitterCount;
              r27 = r27 >= r6;
              r31 = 0;
              if (!r27) { block = 679; continue; }
              r29 = H.globalValue("Math");
              r28 = r29.floor;
              r27 = r25;
              r27 = r27.jitterCount;
              r31 = Reflect.apply(r28, r29, [r27]);
            case 679:
              handler = 986;
              r28 = r0[8];
              r32 = r25;
              r27 = r32.minMs;
              r30 = Reflect.apply(r28, r1, [r27]);
              r20 = r30;
              r27 = r32.maxMs;
              r11 = Reflect.apply(r28, r1, [r27]);
              r27 = r32.lastMs;
              r10 = Reflect.apply(r28, r1, [r27]);
              r29 = r5;
              r28 = r29.push;
              r27 = {hour: null, ok: null, fail: null, sumMs: null, channels: null, channelFail: null, channelMs: null, networkTypes: null, jitterSum: null, jitterCount: null};
              r33 = r32.hour;
              r27.hour = r33;
              r33 = r24;
              r27.ok = r33;
              r33 = r23;
              r27.fail = r33;
              r33 = r22;
              r27.sumMs = r33;
              r34 = r0[11];
              r33 = r32.channels;
              r35 = r0[9];
              r33 = Reflect.apply(r34, r1, [r33, r35]);
              r27.channels = r33;
              r33 = r32.channelFail;
              r33 = Reflect.apply(r34, r1, [r33, r35]);
              r27.channelFail = r33;
              r33 = r32.channelMs;
              r33 = Reflect.apply(r34, r1, [r33, r35]);
              r27.channelMs = r33;
              r33 = r32.networkTypes;
              r32 = r0[10];
              r32 = Reflect.apply(r34, r1, [r33, r32]);
              r27.networkTypes = r32;
              r32 = r21;
              r27.jitterSum = r32;
              r27.jitterCount = r31;
              if (!(r30 === r8)) { block = 866; continue; }
              r30 = {};
              block = 882; continue;
            case 866:
              handler = 986;
              r31 = {minMs: null};
              r32 = r20;
              r31.minMs = r32;
              r30 = r31;
            case 882:
              handler = 986;
              r37 = r27;
              r36 = r30;
              r30 = H.spread(r37, r36);
              r30 = r11;
              if (!(r30 === r8)) { block = 903; continue; }
              r30 = {};
              block = 919; continue;
            case 903:
              handler = 986;
              r31 = {maxMs: null};
              r32 = r11;
              r31.maxMs = r32;
              r30 = r31;
            case 919:
              handler = 986;
              r37 = r27;
              r36 = r30;
              r30 = H.spread(r37, r36);
              r30 = r10;
              if (!(r30 === r8)) { block = 940; continue; }
              r30 = {};
              block = 956; continue;
            case 940:
              handler = 986;
              r31 = {lastMs: null};
              r32 = r10;
              r31.lastMs = r32;
              r30 = r31;
            case 956:
              handler = 986;
              r37 = r27;
              r36 = r30;
              r30 = H.spread(r37, r36);
              r27 = Reflect.apply(r28, r29, [r27]);
              block = 155; continue;
            case 976:
              handler = 986;
              block = 155; continue;
            case 981:
              handler = 986;
              block = 155; continue;
            case 986:
              handler = 1847;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 993:
              handler = 1847;
              r3 = [];
              r8 = H.globalValue("Array");
              r7 = r8.isArray;
              r6 = r2;
              r6 = r6.checks;
              r6 = Reflect.apply(r7, r8, [r6]);
              if (!r6) { block = 1726; continue; }
              r2 = r2.checks;
              r11 = r2;
              r6 = H.begin(r11);
              r10 = 0;
              r9 = null;
              r8 = "unknown";
              r7 = true;
              r2 = "snapshot";
            case 1054:
              handler = 1847;
              r20 = r11;
              step = H.next(r6); if (step) { r20 = step.value; } else { r6 = r20 = void 0; };
              r21 = r6;
              if (r21 === r1) { block = 1726; continue; }
              handler = 1719;
              r19 = r20;
              if (!r20) { block = 1714; continue; }
              r20 = r19;
              if (!(typeof r20 === "object")) { block = 1714; continue; }
              r20 = r19;
              r18 = r20;
              r20 = r20.at;
              if (!(typeof r20 === "number")) { block = 1709; continue; }
              r22 = H.globalValue("Number");
              r21 = r22.isFinite;
              r20 = r18;
              r20 = r20.at;
              r20 = Reflect.apply(r21, r22, [r20]);
              if (!r20) { block = 1709; continue; }
              r17 = {};
              r20 = r18;
              r20 = r20.configured;
              if (!r20) { block = 1234; continue; }
              r20 = r18;
              r20 = r20.configured;
              if (!(typeof r20 === "object")) { block = 1234; continue; }
              r22 = r0[3];
              r20 = r22;
              r21 = H.begin(r20);
            case 1181:
              handler = 1719;
              r22 = r20;
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r22 = r21;
              if (r22 === r1) { block = 1234; continue; }
              handler = 1227;
              r16 = r23;
              r22 = r18;
              r22 = r22.configured;
              r22 = r22[r23];
              if (!(r22 === r7)) { block = 1225; continue; }
              r23 = r17;
              r22 = r16;
              r23[r22] = r7;
            case 1225:
              handler = 1227;
              block = 1181; continue;
            case 1227:
              handler = 1719;
              r20 = caught;
              H.close(r21, true);
              throw r20;
            case 1234:
              handler = 1719;
              r20 = r18;
              r21 = r20.sameLan;
              r20 = null;
              if (!(typeof r21 === "boolean")) { block = 1262; continue; }
              r21 = r18;
              r20 = r21.sameLan;
            case 1262:
              handler = 1719;
              r15 = r20;
              r20 = r18;
              r21 = r20.deviceReachable;
              r20 = null;
              if (!(typeof r21 === "boolean")) { block = 1293; continue; }
              r21 = r18;
              r20 = r21.deviceReachable;
            case 1293:
              handler = 1719;
              r14 = r20;
              r21 = r0[10];
              r23 = r18;
              r20 = r23.networkType;
              r13 = Reflect.apply(r21, r1, [r20]);
              r21 = r0[9];
              r20 = r23.channel;
              r12 = Reflect.apply(r21, r1, [r20]);
              r22 = r3;
              r21 = r22.push;
              r20 = {at: null, show: null};
              r24 = r23.at;
              r20.at = r24;
              r24 = r23.show;
              r24 = r24 === r7;
              r20.show = r24;
              r23 = r23.kind;
              if (r23 === r2) { block = 1378; continue; }
              r23 = {};
              block = 1388; continue;
            case 1378:
              handler = 1719;
              r23 = {kind: "snapshot"};
            case 1388:
              handler = 1719;
              r37 = r20;
              r36 = r23;
              r23 = H.spread(r37, r36);
              r23 = r18;
              r24 = r23.reason;
              r23 = r8;
              if (!(typeof r24 === "string")) { block = 1425; continue; }
              r24 = r18;
              r23 = r24.reason;
            case 1425:
              handler = 1719;
              H.own(r20, "reason", r23);
              r25 = H.globalValue("Array");
              r24 = r25.isArray;
              r23 = r18;
              r23 = r23.badRoutes;
              r23 = Reflect.apply(r24, r25, [r23]);
              if (r23) { block = 1465; continue; }
              r23 = [];
              block = 1489; continue;
            case 1465:
              handler = 1719;
              r24 = r18;
              r26 = r24.badRoutes;
              r25 = r26.filter;
              r24 = make27372(r1);
              r23 = Reflect.apply(r25, r26, [r24]);
            case 1489:
              handler = 1719;
              H.own(r20, "badRoutes", r23);
              r23 = r13;
              if (r23) { block = 1505; continue; }
              r23 = {};
              block = 1521; continue;
            case 1505:
              handler = 1719;
              r24 = {networkType: null};
              r25 = r13;
              r24.networkType = r25;
              r23 = r24;
            case 1521:
              handler = 1719;
              r37 = r20;
              r36 = r23;
              r23 = H.spread(r37, r36);
              r23 = r15;
              if (!(r23 === r9)) { block = 1542; continue; }
              r23 = {};
              block = 1558; continue;
            case 1542:
              handler = 1719;
              r24 = {sameLan: null};
              r25 = r15;
              r24.sameLan = r25;
              r23 = r24;
            case 1558:
              handler = 1719;
              r37 = r20;
              r36 = r23;
              r23 = H.spread(r37, r36);
              r23 = r14;
              if (!(r23 === r9)) { block = 1579; continue; }
              r23 = {};
              block = 1595; continue;
            case 1579:
              handler = 1719;
              r24 = {deviceReachable: null};
              r25 = r14;
              r24.deviceReachable = r25;
              r23 = r24;
            case 1595:
              handler = 1719;
              r37 = r20;
              r36 = r23;
              r23 = H.spread(r37, r36);
              r25 = H.globalValue("Object");
              r24 = r25.keys;
              r23 = r17;
              r23 = Reflect.apply(r24, r25, [r23]);
              r23 = r23.length;
              if (r23 > r10) { block = 1637; continue; }
              r23 = {};
              block = 1653; continue;
            case 1637:
              handler = 1719;
              r24 = {configured: null};
              r25 = r17;
              r24.configured = r25;
              r23 = r24;
            case 1653:
              handler = 1719;
              r37 = r20;
              r36 = r23;
              r23 = H.spread(r37, r36);
              r23 = r12;
              if (r23) { block = 1673; continue; }
              r23 = {};
              block = 1689; continue;
            case 1673:
              handler = 1719;
              r24 = {channel: null};
              r25 = r12;
              r24.channel = r25;
              r23 = r24;
            case 1689:
              handler = 1719;
              r37 = r20;
              r36 = r23;
              r23 = H.spread(r37, r36);
              r20 = Reflect.apply(r21, r22, [r20]);
              block = 1054; continue;
            case 1709:
              handler = 1719;
              block = 1054; continue;
            case 1714:
              handler = 1719;
              block = 1054; continue;
            case 1719:
              handler = 1847;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 1726:
              handler = 1847;
              r2 = {buckets: null, checks: null};
              r7 = r5;
              r6 = r7.sort;
              r5 = make27373(r1);
              r6 = Reflect.apply(r6, r7, [r5]);
              r5 = r6.slice;
              r8 = H.globalValue("Math");
              r7 = r8.ceil;
              r9 = r0[1];
              r4 = r0[0];
              r4 = r9 / r4;
              r4 = Reflect.apply(r7, r8, [r4]);
              r4 = -r4;
              r4 = Reflect.apply(r5, r6, [r4]);
              r2.buckets = r4;
              r5 = r3;
              r4 = r5.sort;
              r3 = make27374(r1);
              r5 = Reflect.apply(r4, r5, [r3]);
              r4 = r5.slice;
              r3 = r0[2];
              r3 = -r3;
              r3 = Reflect.apply(r4, r5, [r3]);
              r2.checks = r3;
              handler = -1;
              return r2;
            case 1837:
              handler = 1847;
              r2 = r0[6];
              r2 = Reflect.apply(r2, r1, []);
              handler = -1;
              return r2;
            case 1847:
              handler = -1;
              r2 = caught;
              r0 = r0[6];
              r0 = Reflect.apply(r0, r1, []);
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

  // F16960 · serializeDeviceHistory
  function make16960(env) {
    return H.capture(function serializeDeviceHistory(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      return Reflect.apply(get_stringify, global_JSON, [arg1]);
    }, env);
  }

  // F16961 · dayStart
  function make16961(env) {
    return H.capture(function dayStart(arg1) {
      const global_Date = H.globalValue("Date");
      const value = Reflect.construct(global_Date, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const global_Date2 = H.globalValue("Date");
      const get_getFullYear = value2.getFullYear;
      const value3 = Reflect.apply(get_getFullYear, value2, []);
      const get_getMonth = value2.getMonth;
      const value4 = Reflect.apply(get_getMonth, value2, []);
      const get_getDate = value2.getDate;
      const value5 = Reflect.apply(get_getDate, value2, []);
      const value6 = Reflect.construct(global_Date2, [value3, value4, value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      const get_getTime = value7.getTime;
      return Reflect.apply(get_getTime, value7, []);
    }, env);
  }

  // F16962 · tally
  function make16962(env) {
    return H.capture(function tally(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = arg2;
              r9 = void 0;
              r11 = void 0;
              r0 = {yes: 0, no: 0, unknown: 0};
              r8 = arg1;
              r2 = H.begin(r8);
              r7 = 1;
              r6 = "no";
              r5 = "unknown";
              r4 = false;
              r3 = "yes";
              r1 = true;
            case 42:
              handler = -1;
              r12 = r8;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r13 = r2;
              if (r13 === r9) { block = 108; continue; }
              handler = 101;
              r12 = Reflect.apply(r10, r9, [r12]);
              r11 = r12;
              r13 = r3;
              if (r12 === r1) { block = 87; continue; }
              r14 = r11;
              r12 = r5;
              if (!(r14 === r4)) { block = 84; continue; }
              r12 = r6;
            case 84:
              handler = 101;
              r13 = r12;
            case 87:
              handler = 101;
              r12 = r0[r13];
              r12 = r12 + r7;
              r0[r13] = r12;
              block = 42; continue;
            case 101:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 108:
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

  // F16963 · sameConfigured
  function make16963(env) {
    return H.capture(function sameConfigured(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              if (r4) { block = 8; continue; }
              r4 = {};
            case 8:
              handler = -1;
              r0 = arg2;
              if (r0) { block = 16; continue; }
              r0 = {};
            case 16:
              handler = -1;
              r3 = globalThis;
              r2 = H.globalValue("Set");
              r5 = H.globalValue("Object");
              r1 = r5.keys;
              r8 = Reflect.apply(r1, r5, [r4]);
              r1 = [];
              r7 = 0;
              r9 = r1;
              r7 = H.append(r9, r8, r7);
              r6 = H.globalValue("Object");
              r3 = r6.keys;
              r8 = Reflect.apply(r3, r6, [r0]);
              r9 = r1;
              r3 = H.append(r9, r8, r7);
              r5 = void 0;
              r10 = r5;
              r9 = r1;
              r2 = Reflect.construct(r2, [r9]);
              r3 = H.isObject(r2) ? r2 : r5;
              r1 = H.begin(r3);
              r2 = void 0;
            case 99:
              handler = -1;
              r5 = r3;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r6 = r1;
              if (r6 === r2) { block = 144; continue; }
              handler = 137;
              r6 = r4[r5];
              r5 = r0[r5];
              if (!(r6 === r5)) { block = 127; continue; }
              block = 99; continue;
            case 127:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = false;
              return r0;
            case 137:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 144:
              handler = -1;
              r0 = true;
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

  // F16964 · hasRealRoute
  function make16964(env) {
    return H.capture(function hasRealRoute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r2 = r2.configured;
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r2 = env;
      r3 = r2[5];
      r2 = r3.some;
      r1 = make27375(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F16965 · reportVerdict
  function make16965(env) {
    return H.capture(function reportVerdict(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r5 = r4.total;
            r1 = 0;
            if (r5 === r1) { block = 238; continue; }
            r6 = H.scope(null);
            r6[0] = r4;
            r7 = r4.configured;
            r3 = null;
            r5 = null;
            if (!r7) { block = 62; continue; }
            r7 = env;
            r8 = r7[5];
            r7 = r8.some;
            r6 = make27375(r6);
            r5 = Reflect.apply(r7, r8, [r6]);
          case 62:
            r2 = false;
            r2 = r5 === r2;
            if (!r2) { block = 94; continue; }
            r5 = r4.fallbackShare;
            r0 = 0.6;
            if (r5 >= r0) { block = 230; continue; }
          case 94:
            if (r2) { block = 222; continue; }
            r5 = r4.sameLan;
            r5 = r5.no;
            if (r5 > r1) { block = 214; continue; }
            r5 = r4.reachable;
            r5 = r5.no;
            if (r5 > r1) { block = 206; continue; }
            r6 = r4.fail;
            r5 = r4.total;
            r5 = r6 / r5;
            r0 = 0.1;
            if (r5 > r0) { block = 198; continue; }
            r5 = r4.avgJitter;
            if (!(r5 == r3)) { block = 173; continue; }
            r5 = 0;
          case 173:
            r0 = 50;
            if (r5 > r0) { block = 198; continue; }
            r4 = r4.silentHours;
            if (r4 > r1) { block = 198; continue; }
            r4 = "stable";
            return r4;
          case 198:
            r4 = "unstable";
            return r4;
          case 206:
            r4 = "deviceUnreachable";
            return r4;
          case 214:
            r4 = "sameLanBlocked";
            return r4;
          case 222:
            r4 = "noRoute";
            return r4;
          case 230:
            r4 = "fallbackOnly";
            return r4;
          case 238:
            r4 = "noData";
            return r4;
        }
      }
    }, env);
  }

  // F16966 · buildNetworkReport
  function make16966(env) {
    return H.capture(function buildNetworkReport(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = H.scope(null);
              r6 = arg1;
              r20 = arg2;
              r10 = void 0;
              r11 = void 0;
              r25 = void 0;
              r19 = void 0;
              r26 = void 0;
              r22 = void 0;
              r21 = void 0;
              r24 = void 0;
              r23 = void 0;
              r1 = void 0;
              r36 = void 0;
              r35 = void 0;
              r34 = void 0;
              r33 = void 0;
              r32 = void 0;
              r31 = void 0;
              r30 = void 0;
              r29 = void 0;
              r18 = void 0;
              r15 = void 0;
              r4 = r3[7];
              r2 = arg3;
              r2 = Reflect.apply(r4, r10, [r20, r2]);
              r28 = r2.fromAt;
              r0[0] = r28;
              r27 = r2.toAt;
              r0[1] = r27;
              r5 = r6.buckets;
              r4 = r5.filter;
              r2 = make27376(r0);
              r5 = Reflect.apply(r4, r5, [r2]);
              r2 = globalThis;
              r4 = H.globalValue("Map");
              r7 = void 0;
              r46 = r7;
              r4 = Reflect.construct(r4, []);
              r13 = H.isObject(r4) ? r4 : r7;
              r4 = H.globalValue("Map");
              r7 = void 0;
              r46 = r7;
              r4 = Reflect.construct(r4, []);
              r17 = H.isObject(r4) ? r4 : r7;
              r0[2] = r17;
              r4 = H.globalValue("Map");
              r7 = void 0;
              r46 = r7;
              r4 = Reflect.construct(r4, []);
              r14 = H.isObject(r4) ? r4 : r7;
              r0[3] = r14;
              r4 = H.globalValue("Map");
              r7 = void 0;
              r46 = r7;
              r4 = Reflect.construct(r4, []);
              r12 = H.isObject(r4) ? r4 : r7;
              r0[4] = r12;
              r4 = H.globalValue("Map");
              r7 = void 0;
              r46 = r7;
              r4 = Reflect.construct(r4, []);
              r16 = H.isObject(r4) ? r4 : r7;
              r8 = 0;
              r11 = 0;
              r25 = 0;
              r19 = 0;
              r26 = 0;
              r22 = 0;
              r21 = 0;
              r1 = 0;
              r7 = r5;
              r9 = H.begin(r7);
              r4 = 1;
            case 253:
              handler = -1;
              r37 = r7;
              step = H.next(r9); if (step) { r37 = step.value; } else { r9 = r37 = void 0; };
              r38 = r9;
              if (r38 === r10) { block = 1328; continue; }
              handler = 1321;
              r36 = r37;
              r39 = r11;
              r40 = r37.ok;
              r38 = r37.fail;
              r38 = r40 + r38;
              r11 = r39 + r38;
              r39 = r25;
              r38 = r37.ok;
              r25 = r39 + r38;
              r39 = r19;
              r38 = r37.fail;
              r19 = r39 + r38;
              r39 = r26;
              r38 = r37.sumMs;
              r26 = r39 + r38;
              r39 = r22;
              r38 = r37.jitterSum;
              r22 = r39 + r38;
              r39 = r21;
              r38 = r37.jitterCount;
              r21 = r39 + r38;
              r37 = r37.minMs;
              if (r37 === r10) { block = 419; continue; }
              r37 = r24;
              if (r37 === r10) { block = 407; continue; }
              r40 = H.globalValue("Math");
              r39 = r40.min;
              r38 = r24;
              r37 = r36;
              r37 = r37.minMs;
              r37 = Reflect.apply(r39, r40, [r38, r37]);
              block = 416; continue;
            case 407:
              handler = 1321;
              r38 = r36;
              r37 = r38.minMs;
            case 416:
              handler = 1321;
              r24 = r37;
            case 419:
              handler = 1321;
              r37 = r36;
              r37 = r37.maxMs;
              if (r37 === r10) { block = 482; continue; }
              r37 = r23;
              if (r37 === r10) { block = 470; continue; }
              r40 = H.globalValue("Math");
              r39 = r40.max;
              r38 = r23;
              r37 = r36;
              r37 = r37.maxMs;
              r37 = Reflect.apply(r39, r40, [r38, r37]);
              block = 479; continue;
            case 470:
              handler = 1321;
              r38 = r36;
              r37 = r38.maxMs;
            case 479:
              handler = 1321;
              r23 = r37;
            case 482:
              handler = 1321;
              r37 = r36;
              r37 = r37.ok;
              if (!(r37 === r8)) { block = 501; continue; }
              r37 = r1;
              r1 = r37 + r4;
            case 501:
              handler = 1321;
              r39 = H.globalValue("Object");
              r38 = r39.entries;
              r37 = r36;
              r37 = r37.channels;
              r39 = Reflect.apply(r38, r39, [r37]);
              r37 = r39;
              r38 = H.begin(r37);
            case 532:
              handler = 1321;
              r39 = r37;
              step = H.next(r38); if (step) { r40 = step.value; } else { r38 = r40 = void 0; };
              r39 = r38;
              if (r39 === r10) { block = 661; continue; }
              handler = 654;
              r42 = r40;
              r39 = H.begin(r42);
              r40 = r42;
              step = H.next(r39); if (step) { r43 = step.value; } else { r39 = r43 = void 0; };
              r40 = r39;
              r40 = r40 === r10;
              r41 = void 0;
              if (r40) { block = 574; continue; }
              r41 = r43;
            case 574:
              handler = 654;
              r35 = r41;
              r41 = void 0;
              if (r40) { block = 607; continue; }
              step = H.next(r39); if (step) { r43 = step.value; } else { r39 = r43 = void 0; };
              r42 = r39;
              r42 = r42 === r10;
              r41 = void 0;
              r40 = r42;
              if (r42) { block = 607; continue; }
              r41 = r43;
              r40 = r42;
            case 607:
              handler = 654;
              r34 = r41;
              if (r40) { block = 616; continue; }
              H.close(r39, false);
            case 616:
              handler = 654;
              r41 = r17.set;
              r40 = r35;
              r39 = r17.get;
              r42 = Reflect.apply(r39, r17, [r40]);
              if (r42) { block = 639; continue; }
              r42 = 0;
            case 639:
              handler = 654;
              r39 = r34;
              r39 = r42 + r39;
              r39 = Reflect.apply(r41, r17, [r40, r39]);
              block = 532; continue;
            case 654:
              handler = 1321;
              r37 = caught;
              H.close(r38, true);
              throw r37;
            case 661:
              handler = 1321;
              r39 = H.globalValue("Object");
              r38 = r39.entries;
              r37 = r36;
              r37 = r37.channelFail;
              if (r37) { block = 686; continue; }
              r37 = {};
            case 686:
              handler = 1321;
              r39 = Reflect.apply(r38, r39, [r37]);
              r37 = r39;
              r38 = H.begin(r37);
            case 697:
              handler = 1321;
              r39 = r37;
              step = H.next(r38); if (step) { r40 = step.value; } else { r38 = r40 = void 0; };
              r39 = r38;
              if (r39 === r10) { block = 826; continue; }
              handler = 819;
              r42 = r40;
              r39 = H.begin(r42);
              r40 = r42;
              step = H.next(r39); if (step) { r43 = step.value; } else { r39 = r43 = void 0; };
              r40 = r39;
              r40 = r40 === r10;
              r41 = void 0;
              if (r40) { block = 739; continue; }
              r41 = r43;
            case 739:
              handler = 819;
              r33 = r41;
              r41 = void 0;
              if (r40) { block = 772; continue; }
              step = H.next(r39); if (step) { r43 = step.value; } else { r39 = r43 = void 0; };
              r42 = r39;
              r42 = r42 === r10;
              r41 = void 0;
              r40 = r42;
              if (r42) { block = 772; continue; }
              r41 = r43;
              r40 = r42;
            case 772:
              handler = 819;
              r32 = r41;
              if (r40) { block = 781; continue; }
              H.close(r39, false);
            case 781:
              handler = 819;
              r41 = r14.set;
              r40 = r33;
              r39 = r14.get;
              r42 = Reflect.apply(r39, r14, [r40]);
              if (r42) { block = 804; continue; }
              r42 = 0;
            case 804:
              handler = 819;
              r39 = r32;
              r39 = r42 + r39;
              r39 = Reflect.apply(r41, r14, [r40, r39]);
              block = 697; continue;
            case 819:
              handler = 1321;
              r37 = caught;
              H.close(r38, true);
              throw r37;
            case 826:
              handler = 1321;
              r39 = H.globalValue("Object");
              r38 = r39.entries;
              r37 = r36;
              r37 = r37.channelMs;
              if (r37) { block = 851; continue; }
              r37 = {};
            case 851:
              handler = 1321;
              r39 = Reflect.apply(r38, r39, [r37]);
              r37 = r39;
              r38 = H.begin(r37);
            case 862:
              handler = 1321;
              r39 = r37;
              step = H.next(r38); if (step) { r40 = step.value; } else { r38 = r40 = void 0; };
              r39 = r38;
              if (r39 === r10) { block = 991; continue; }
              handler = 984;
              r42 = r40;
              r39 = H.begin(r42);
              r40 = r42;
              step = H.next(r39); if (step) { r43 = step.value; } else { r39 = r43 = void 0; };
              r40 = r39;
              r40 = r40 === r10;
              r41 = void 0;
              if (r40) { block = 904; continue; }
              r41 = r43;
            case 904:
              handler = 984;
              r31 = r41;
              r41 = void 0;
              if (r40) { block = 937; continue; }
              step = H.next(r39); if (step) { r43 = step.value; } else { r39 = r43 = void 0; };
              r42 = r39;
              r42 = r42 === r10;
              r41 = void 0;
              r40 = r42;
              if (r42) { block = 937; continue; }
              r41 = r43;
              r40 = r42;
            case 937:
              handler = 984;
              r30 = r41;
              if (r40) { block = 946; continue; }
              H.close(r39, false);
            case 946:
              handler = 984;
              r41 = r12.set;
              r40 = r31;
              r39 = r12.get;
              r42 = Reflect.apply(r39, r12, [r40]);
              if (r42) { block = 969; continue; }
              r42 = 0;
            case 969:
              handler = 984;
              r39 = r30;
              r39 = r42 + r39;
              r39 = Reflect.apply(r41, r12, [r40, r39]);
              block = 862; continue;
            case 984:
              handler = 1321;
              r37 = caught;
              H.close(r38, true);
              throw r37;
            case 991:
              handler = 1321;
              r39 = H.globalValue("Object");
              r38 = r39.entries;
              r37 = r36;
              r37 = r37.networkTypes;
              r39 = Reflect.apply(r38, r39, [r37]);
              r37 = r39;
              r38 = H.begin(r37);
            case 1022:
              handler = 1321;
              r39 = r37;
              step = H.next(r38); if (step) { r40 = step.value; } else { r38 = r40 = void 0; };
              r39 = r38;
              if (r39 === r10) { block = 1151; continue; }
              handler = 1144;
              r42 = r40;
              r39 = H.begin(r42);
              r40 = r42;
              step = H.next(r39); if (step) { r43 = step.value; } else { r39 = r43 = void 0; };
              r40 = r39;
              r40 = r40 === r10;
              r41 = void 0;
              if (r40) { block = 1064; continue; }
              r41 = r43;
            case 1064:
              handler = 1144;
              r29 = r41;
              r41 = void 0;
              if (r40) { block = 1097; continue; }
              step = H.next(r39); if (step) { r43 = step.value; } else { r39 = r43 = void 0; };
              r42 = r39;
              r42 = r42 === r10;
              r41 = void 0;
              r40 = r42;
              if (r42) { block = 1097; continue; }
              r41 = r43;
              r40 = r42;
            case 1097:
              handler = 1144;
              r18 = r41;
              if (r40) { block = 1106; continue; }
              H.close(r39, false);
            case 1106:
              handler = 1144;
              r41 = r16.set;
              r40 = r29;
              r39 = r16.get;
              r42 = Reflect.apply(r39, r16, [r40]);
              if (r42) { block = 1129; continue; }
              r42 = 0;
            case 1129:
              handler = 1144;
              r39 = r18;
              r39 = r42 + r39;
              r39 = Reflect.apply(r41, r16, [r40, r39]);
              block = 1022; continue;
            case 1144:
              handler = 1321;
              r37 = caught;
              H.close(r38, true);
              throw r37;
            case 1151:
              handler = 1321;
              r38 = r3[12];
              r37 = r36;
              r37 = r37.hour;
              r38 = Reflect.apply(r38, r10, [r37]);
              r15 = r38;
              r37 = r13.get;
              r39 = Reflect.apply(r37, r13, [r38]);
              if (r39) { block = 1205; continue; }
              r37 = {day: null, total: 0, ok: 0, fail: 0, sumMs: 0};
              r38 = r15;
              r37.day = r38;
              r39 = r37;
            case 1205:
              handler = 1321;
              r40 = r39.total;
              r37 = r36;
              r41 = r37.ok;
              r38 = r37.fail;
              r38 = r41 + r38;
              r38 = r40 + r38;
              r39.total = r38;
              r40 = r39.ok;
              r38 = r37.ok;
              r38 = r40 + r38;
              r39.ok = r38;
              r40 = r39.fail;
              r38 = r37.fail;
              r38 = r40 + r38;
              r39.fail = r38;
              r38 = r39.sumMs;
              r37 = r37.sumMs;
              r37 = r38 + r37;
              r39.sumMs = r37;
              r38 = r13.set;
              r37 = r15;
              r37 = Reflect.apply(r38, r13, [r37, r39]);
              block = 253; continue;
            case 1321:
              handler = -1;
              r7 = caught;
              H.close(r9, true);
              throw r7;
            case 1328:
              handler = -1;
              r12 = H.globalValue("Array");
              r9 = r12.from;
              r7 = r13.values;
              r7 = Reflect.apply(r7, r13, []);
              r12 = Reflect.apply(r9, r12, [r7]);
              r9 = r12.sort;
              r7 = make27377(r10);
              r12 = Reflect.apply(r9, r12, [r7]);
              r9 = r12.map;
              r7 = make27378(r10);
              r18 = Reflect.apply(r9, r12, [r7]);
              r12 = r6.checks;
              r9 = r12.filter;
              r7 = make27379(r0);
              r9 = Reflect.apply(r9, r12, [r7]);
              r2 = H.globalValue("Map");
              r7 = void 0;
              r46 = r7;
              r2 = Reflect.construct(r2, []);
              r14 = H.isObject(r2) ? r2 : r7;
              r2 = r9;
              r7 = H.begin(r2);
            case 1431:
              handler = -1;
              r12 = r2;
              step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
              r13 = r7;
              if (r13 === r10) { block = 1519; continue; }
              handler = 1512;
              r15 = r12.badRoutes;
              r12 = r15;
              r13 = H.begin(r12);
            case 1457:
              handler = 1512;
              r15 = r12;
              step = H.next(r13); if (step) { r30 = step.value; } else { r13 = r30 = void 0; };
              r15 = r13;
              if (r15 === r10) { block = 1510; continue; }
              handler = 1503;
              r29 = r14.set;
              r15 = r14.get;
              r15 = Reflect.apply(r15, r14, [r30]);
              if (r15) { block = 1491; continue; }
              r15 = 0;
            case 1491:
              handler = 1503;
              r15 = r15 + r4;
              r15 = Reflect.apply(r29, r14, [r30, r15]);
              block = 1457; continue;
            case 1503:
              handler = 1512;
              r12 = caught;
              H.close(r13, true);
              throw r12;
            case 1510:
              handler = 1512;
              block = 1431; continue;
            case 1512:
              handler = -1;
              r2 = caught;
              H.close(r7, true);
              throw r2;
            case 1519:
              handler = -1;
              r7 = r6.checks;
              r2 = r6.checks;
              r2 = r2.length;
              r2 = r2 - r4;
              r2 = r7[r2];
              r7 = r6.checks;
              r7 = r7.length;
              r15 = r7 - r4;
              r13 = "snapshot";
              r7 = void 0;
              if (!(r8 <= r15)) { block = 1613; continue; }
            case 1569:
              handler = -1;
              r12 = r6.checks;
              r12 = r12[r15];
              r29 = r12.kind;
              r12 = r15;
              if (!(r29 === r13)) { block = 1603; continue; }
              r15 = r12 - r4;
              r7 = void 0;
              if (r8 <= r15) { block = 1569; continue; }
              block = 1613; continue;
            case 1603:
              handler = -1;
              r6 = r6.checks;
              r7 = r6[r12];
            case 1613:
              handler = -1;
              r13 = make27380(r10);
              r15 = Reflect.apply(r13, r10, [r17]);
              r12 = r15.map;
              r6 = make27381(r0);
              r15 = Reflect.apply(r12, r15, [r6]);
              r12 = r3[4];
              r6 = r12.reduce;
              r0 = make27382(r0);
              r12 = Reflect.apply(r6, r12, [r0, r8]);
              r6 = r5[0];
              r0 = r5.length;
              r0 = r0 - r4;
              r5 = r5[r0];
              r0 = {fromAt: null, toAt: null, days: null, total: null, ok: null, fail: null, successRate: null};
              r0.fromAt = r28;
              r0.toAt = r27;
              r0.days = r20;
              r20 = r11;
              r0.total = r20;
              r27 = r25;
              r0.ok = r27;
              r0.fail = r19;
              r19 = 0;
              if (!(r20 > r8)) { block = 1732; continue; }
              r27 = r25;
              r20 = r11;
              r19 = r27 / r20;
            case 1732:
              handler = -1;
              r0.successRate = r19;
              r19 = r25;
              if (r19 > r8) { block = 1747; continue; }
              r19 = {};
              block = 1776; continue;
            case 1747:
              handler = -1;
              r20 = {avgMs: null, fastest: null, slowest: null};
              r25 = r26 / r25;
              r20.avgMs = r25;
              r20.fastest = r24;
              r20.slowest = r23;
              r19 = r20;
            case 1776:
              handler = -1;
              r45 = r0;
              r44 = r19;
              r19 = H.spread(r45, r44);
              r19 = r21;
              if (r19 > r8) { block = 1797; continue; }
              r19 = {};
              block = 1814; continue;
            case 1797:
              handler = -1;
              r20 = {avgJitter: null};
              r21 = r22 / r21;
              r20.avgJitter = r21;
              r19 = r20;
            case 1814:
              handler = -1;
              r45 = r0;
              r44 = r19;
              r19 = H.spread(r45, r44);
              H.own(r0, "series", r18);
              H.own(r0, "daily", r18);
              r17 = Reflect.apply(r13, r10, [r17]);
              H.own(r0, "channels", r17);
              r16 = Reflect.apply(r13, r10, [r16]);
              H.own(r0, "networkTypes", r16);
              H.own(r0, "channelQuality", r15);
              r13 = Reflect.apply(r13, r10, [r14]);
              H.own(r0, "badRouteCounts", r13);
              H.own(r0, "fallbackCount", r12);
              r13 = r11;
              r8 = 0;
              if (!(r13 > r8)) { block = 1894; continue; }
              r8 = r12 / r11;
            case 1894:
              handler = -1;
              H.own(r0, "fallbackShare", r8);
              r8 = r9.length;
              H.own(r0, "checks", r8);
              r11 = r9.filter;
              r8 = make27383(r10);
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.length;
              H.own(r0, "badChecks", r8);
              H.own(r0, "silentHours", r1);
              r8 = r3[13];
              r1 = make27384(r10);
              r1 = Reflect.apply(r8, r10, [r9, r1]);
              H.own(r0, "sameLan", r1);
              r1 = make27385(r10);
              r1 = Reflect.apply(r8, r10, [r9, r1]);
              H.own(r0, "reachable", r1);
              if (r2) { block = 1988; continue; }
              r1 = {};
              block = 2012; continue;
            case 1988:
              handler = -1;
              r8 = r2.configured;
              if (r8) { block = 1999; continue; }
              r8 = {};
            case 1999:
              handler = -1;
              r2 = {configured: null};
              r2.configured = r8;
              r1 = r2;
            case 2012:
              handler = -1;
              r45 = r0;
              r44 = r1;
              r1 = H.spread(r45, r44);
              if (r7) { block = 2029; continue; }
              r1 = {};
              block = 2047; continue;
            case 2029:
              handler = -1;
              r2 = {lastCheckAt: null};
              r7 = r7.at;
              r2.lastCheckAt = r7;
              r1 = r2;
            case 2047:
              handler = -1;
              r45 = r0;
              r44 = r1;
              r1 = H.spread(r45, r44);
              if (r6) { block = 2064; continue; }
              r1 = {};
              block = 2083; continue;
            case 2064:
              handler = -1;
              r2 = {firstSampleAt: null};
              r6 = r6.hour;
              r2.firstSampleAt = r6;
              r1 = r2;
            case 2083:
              handler = -1;
              r45 = r0;
              r44 = r1;
              r1 = H.spread(r45, r44);
              if (r5) { block = 2100; continue; }
              r1 = {};
              block = 2131; continue;
            case 2100:
              handler = -1;
              r2 = {lastSampleAt: null};
              r5 = r5.hour;
              r3 = r3[0];
              r3 = r5 + r3;
              r3 = r3 - r4;
              r2.lastSampleAt = r3;
              r1 = r2;
            case 2131:
              handler = -1;
              r45 = r0;
              r44 = r1;
              r1 = H.spread(r45, r44);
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

  // F27367
  function make27367(env) {
    return H.capture(function fn27367(arg1) {
      const get_hour = arg1.hour;
      const value = env[0];
      return get_hour === value;
    }, env);
  }

  // F27368
  function make27368(env) {
    return H.capture(function fn27368(arg1, arg2) {
      const get_hour = arg1.hour;
      const get_hour2 = arg2.hour;
      return get_hour - get_hour2;
    }, env);
  }

  // F27369
  function make27369(env) {
    return H.capture(function fn27369(arg1) {
      const get_hour = arg1.hour;
      const value = env[1];
      return get_hour > value;
    }, env);
  }

  // F27370
  function make27370(env) {
    return H.capture(function fn27370(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F27371
  function make27371(env) {
    return H.capture(function fn27371(arg1, arg2) {
      const get_at = arg1.at;
      const get_at2 = arg2.at;
      return get_at - get_at2;
    }, env);
  }

  // F27372
  function make27372(env) {
    return H.capture(function fn27372(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F27373
  function make27373(env) {
    return H.capture(function fn27373(arg1, arg2) {
      const get_hour = arg1.hour;
      const get_hour2 = arg2.hour;
      return get_hour - get_hour2;
    }, env);
  }

  // F27374
  function make27374(env) {
    return H.capture(function fn27374(arg1, arg2) {
      const get_at = arg1.at;
      const get_at2 = arg2.at;
      return get_at - get_at2;
    }, env);
  }

  // F27375
  function make27375(env) {
    return H.capture(function fn27375(arg1) {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[0];
      r3 = r1.configured;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = arg1;
        r1 = r3[r2];
      }
      r0 = true;
      r0 = r1 === r0;
      return r0;
    }, env);
  }

  // F27376
  function make27376(env) {
    return H.capture(function fn27376(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.hour;
      r4 = r2[0];
      r0 = r5 >= r4;
      if (r0) {
        r3 = r3.hour;
        r2 = r2[1];
        r0 = r3 <= r2;
      }
      return r0;
    }, env);
  }

  // F27377
  function make27377(env) {
    return H.capture(function fn27377(arg1, arg2) {
      const get_day = arg1.day;
      const get_day2 = arg2.day;
      return get_day - get_day2;
    }, env);
  }

  // F27378
  function make27378(env) {
    return H.capture(function fn27378(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r6 = r1.day;
      r3 = r1.total;
      r5 = r1.ok;
      r2 = r1.fail;
      r4 = r1.sumMs;
      r1 = {day: null, total: null, ok: null, fail: null};
      r1.day = r6;
      r1.total = r3;
      r1.ok = r5;
      r1.fail = r2;
      r0 = 0;
      if (!(r5 > r0)) {
        r2 = {};
      } else {
        r3 = {avgMs: null};
        r4 = r4 / r5;
        r3.avgMs = r4;
        r2 = r3;
      }
      r8 = r1;
      r7 = r2;
      r2 = H.spread(r8, r7);
      return r1;
    }, env);
  }

  // F27379
  function make27379(env) {
    return H.capture(function fn27379(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.kind;
      r4 = "snapshot";
      r0 = r5 !== r4;
      if (r0) {
        r5 = r3.at;
        r4 = r2[0];
        r0 = r5 >= r4;
      }
      if (r0) {
        r3 = r3.at;
        r2 = r2[1];
        r0 = r3 <= r2;
      }
      return r0;
    }, env);
  }

  // F27380 · sortedChannels
  function make27380(env) {
    return H.capture(function sortedChannels(arg1) {
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const get_entries = arg1.entries;
      const value = Reflect.apply(get_entries, arg1, []);
      const value2 = Reflect.apply(get_from, global_Array, [value]);
      const get_map = value2.map;
      const value3 = make34261(void 0);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const get_sort = value4.sort;
      const value5 = make34262(void 0);
      return Reflect.apply(get_sort, value4, [value5]);
    }, env);
  }

  // F27381
  function make27381(env) {
    return H.capture(function fn27381(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            r6 = r1.channel;
            r4 = r1.count;
            r1 = globalThis;
            r5 = H.globalValue("Math");
            r3 = r5.min;
            r7 = r2[3];
            r1 = r7.get;
            r1 = Reflect.apply(r1, r7, [r6]);
            if (r1) { block = 48; continue; }
            r1 = 0;
          case 48:
            r3 = Reflect.apply(r3, r5, [r4, r1]);
            r5 = r4 - r3;
            r1 = {channel: null, count: null, fail: null};
            r1.channel = r6;
            r1.count = r4;
            r1.fail = r3;
            r0 = 0;
            if (!(r5 > r0)) { block = 103; continue; }
            r4 = r2[4];
            r2 = r4.has;
            r2 = Reflect.apply(r2, r4, [r6]);
            if (r2) { block = 107; continue; }
          case 103:
            r2 = {};
            block = 139; continue;
          case 107:
            r3 = r4.get;
            r4 = Reflect.apply(r3, r4, [r6]);
            if (r4) { block = 122; continue; }
            r4 = 0;
          case 122:
            r3 = {avgMs: null};
            r4 = r4 / r5;
            r3.avgMs = r4;
            r2 = r3;
          case 139:
            r9 = r1;
            r8 = r2;
            r2 = H.spread(r9, r8);
            return r1;
        }
      }
    }, env);
  }

  // F27382
  function make27382(env) {
    return H.capture(function fn27382(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[2];
      r2 = r3.get;
      r1 = arg2;
      r2 = Reflect.apply(r2, r3, [r1]);
      if (!(r2)) {
        r2 = 0;
      }
      r1 = arg1;
      r1 = r1 + r2;
      return r1;
    }, env);
  }

  // F27383
  function make27383(env) {
    return H.capture(function fn27383(arg1) {
      return arg1.show;
    }, env);
  }

  // F27384
  function make27384(env) {
    return H.capture(function fn27384(arg1) {
      return arg1.sameLan;
    }, env);
  }

  // F27385
  function make27385(env) {
    return H.capture(function fn27385(arg1) {
      return arg1.deviceReachable;
    }, env);
  }

  // F34261
  function make34261(env) {
    return H.capture(function fn34261(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {channel: null, count: null};
      r3.channel = r5;
      r3.count = r4;
      return r3;
    }, env);
  }

  // F34262
  function make34262(env) {
    return H.capture(function fn34262(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = arg2;
      r3 = r1.count;
      r0 = r2.count;
      r0 = r3 - r0;
      if (!(r0)) {
        r3 = r2.channel;
        r2 = r3.localeCompare;
        r1 = r1.channel;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  return make2455(void 0);
};
