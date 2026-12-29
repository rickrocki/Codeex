// Metro 2997 · buildNetworkReportText
module.exports = function(H) {
  // F2998
  function make2998(env) {
    return H.capture(function module2997(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make19125(scope);
      scope[6] = make19126(void 0);
      scope[7] = make19130(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildNetworkReportText = make19127(scope);
      exports.buildTransferSummaryText = make19128(scope);
      exports.networkReportDraft = make19129(scope);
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
      scope[4] = "dsh-network-report";
      return void 0;
    }, env);
  }

  // F19125 · dir
  function make19125(env) {
    return H.capture(function dir() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const value2 = env[4];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/", value2]);
    }, env);
  }

  // F19126 · stamp
  function make19126(env) {
    return H.capture(function stamp(arg1) {
      const global_Date = H.globalValue("Date");
      const value = Reflect.construct(global_Date, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_getFullYear = value2.getFullYear;
      const value3 = Reflect.apply(get_getFullYear, value2, []);
      const get_getMonth = value2.getMonth;
      const value4 = Reflect.apply(get_getMonth, value2, []);
      const value5 = value4 + 1;
      const global_String = H.globalValue("String");
      const value6 = global_String(value5);
      const get_padStart = value6.padStart;
      const value7 = Reflect.apply(get_padStart, value6, [2, "0"]);
      const get_getDate = value2.getDate;
      const value8 = Reflect.apply(get_getDate, value2, []);
      const global_String2 = H.globalValue("String");
      const value9 = global_String2(value8);
      const get_padStart2 = value9.padStart;
      const value10 = Reflect.apply(get_padStart2, value9, [2, "0"]);
      const get_getHours = value2.getHours;
      const value11 = Reflect.apply(get_getHours, value2, []);
      const global_String3 = H.globalValue("String");
      const value12 = global_String3(value11);
      const get_padStart3 = value12.padStart;
      const value13 = Reflect.apply(get_padStart3, value12, [2, "0"]);
      const get_getMinutes = value2.getMinutes;
      const value14 = Reflect.apply(get_getMinutes, value2, []);
      const global_String4 = H.globalValue("String");
      const value15 = global_String4(value14);
      const get_padStart4 = value15.padStart;
      const value16 = Reflect.apply(get_padStart4, value15, [2, "0"]);
      const get_getSeconds = value2.getSeconds;
      const value17 = Reflect.apply(get_getSeconds, value2, []);
      const global_String5 = H.globalValue("String");
      const value18 = global_String5(value17);
      const get_padStart5 = value18.padStart;
      const value19 = Reflect.apply(get_padStart5, value18, [2, "0"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value3, value7, value10, "-", value13, value16, value19]);
    }, env);
  }

  // F19127 · buildNetworkReportText
  function make19127(env) {
    return H.capture(function buildNetworkReportText(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r6 = arguments[3];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = "";
      }
      r4 = arg1;
      r11 = arg2;
      r3 = globalThis;
      r7 = H.globalValue("Math");
      r5 = r7.round;
      r8 = r4.successRate;
      r0 = 100;
      r1 = r8 * r0;
      r9 = Reflect.apply(r5, r7, [r1]);
      r5 = H.globalValue("HermesInternal");
      r8 = r5.concat;
      r7 = "%";
      r5 = "";
      r15 = Reflect.apply(r8, r5, [r9, r7]);
      r7 = "-";
      r9 = r7;
      if (!(!(typeof r11 === "string"))) {
        r9 = r7;
        if (r11) {
          r10 = r11.replace;
          r8 = " ";
          r5 = new RegExp("\\s+", "g");
          r8 = Reflect.apply(r10, r11, [r5, r8]);
          r5 = r8.trim;
          r9 = Reflect.apply(r5, r8, []);
        }
      }
      r5 = H.globalValue("HermesInternal");
      r8 = r5.concat;
      r5 = "device=";
      r8 = Reflect.apply(r8, r5, [r9]);
      r5 = ["# dsh network report"];
      r5[1] = r8;
      r11 = r4.days;
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r9 = "d";
      r8 = "range=";
      r8 = Reflect.apply(r10, r8, [r11, r9]);
      r5[2] = r8;
      r23 = r4.ok;
      r21 = r4.total;
      r17 = r4.fail;
      r8 = H.globalValue("HermesInternal");
      r11 = r8.concat;
      r18 = " failed=";
      r20 = " success=";
      r16 = "/";
      r24 = "samples=";
      r22 = r16;
      r19 = r15;
      r8 = Reflect.apply(r11, r24, [r23, r22, r21, r20, r19, r18, r17]);
      r5[3] = r8;
      r8 = r4.avgMs;
      r10 = r7;
      if (!(r8 === r2)) {
        r11 = H.globalValue("Math");
        r9 = r11.round;
        r8 = r4.avgMs;
        r10 = Reflect.apply(r9, r11, [r8]);
      }
      r8 = H.globalValue("HermesInternal");
      r9 = r8.concat;
      r12 = "ms";
      r8 = "latency_avg=";
      r9 = Reflect.apply(r9, r8, [r10, r12]);
      r8 = r4.fastest;
      r11 = r7;
      if (!(r8 === r2)) {
        r13 = H.globalValue("Math");
        r10 = r13.round;
        r8 = r4.fastest;
        r11 = Reflect.apply(r10, r13, [r8]);
      }
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r8 = " fastest=";
      r8 = Reflect.apply(r10, r8, [r11, r12]);
      r9 = r9 + r8;
      r8 = r4.slowest;
      r11 = r7;
      if (!(r8 === r2)) {
        r13 = H.globalValue("Math");
        r10 = r13.round;
        r8 = r4.slowest;
        r11 = Reflect.apply(r10, r13, [r8]);
      }
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r8 = " slowest=";
      r8 = Reflect.apply(r10, r8, [r11, r12]);
      r8 = r9 + r8;
      r5[4] = r8;
      r8 = r4.avgJitter;
      r11 = r7;
      if (!(r8 === r2)) {
        r10 = H.globalValue("Math");
        r9 = r10.round;
        r8 = r4.avgJitter;
        r11 = Reflect.apply(r9, r10, [r8]);
      }
      r8 = env;
      r9 = H.globalValue("HermesInternal");
      r10 = r9.concat;
      r9 = "jitter_avg=";
      r9 = Reflect.apply(r10, r9, [r11, r12]);
      r5[5] = r9;
      r11 = r4.silentHours;
      r9 = H.globalValue("HermesInternal");
      r10 = r9.concat;
      r9 = "silent_hours=";
      r9 = Reflect.apply(r10, r9, [r11]);
      r5[6] = r9;
      r9 = r8[0];
      r8 = r8[1];
      r8 = r8[3];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.reportVerdict;
      r10 = Reflect.apply(r8, r2, [r4]);
      r8 = H.globalValue("HermesInternal");
      r9 = r8.concat;
      r8 = "verdict=";
      r8 = Reflect.apply(r9, r8, [r10]);
      r5[7] = r8;
      r10 = r4.channels;
      r9 = r10.map;
      r8 = make30197(r2);
      r10 = Reflect.apply(r9, r10, [r8]);
      r8 = r10.join;
      r9 = ",";
      r11 = Reflect.apply(r8, r10, [r9]);
      if (!(r11)) {
        r11 = r7;
      }
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r8 = "channels=";
      r8 = Reflect.apply(r10, r8, [r11]);
      r5[8] = r8;
      r11 = r4.channelQuality;
      r10 = r11.map;
      r8 = make30198(r2);
      r10 = Reflect.apply(r10, r11, [r8]);
      r8 = r10.join;
      r11 = Reflect.apply(r8, r10, [r9]);
      if (!(r11)) {
        r11 = r7;
      }
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r8 = "channel_quality=";
      r8 = Reflect.apply(r10, r8, [r11]);
      r5[9] = r8;
      r15 = r4.fallbackCount;
      r21 = r4.total;
      r10 = H.globalValue("Math");
      r8 = r10.round;
      r11 = r4.fallbackShare;
      r0 = r11 * r0;
      r19 = Reflect.apply(r8, r10, [r0]);
      r8 = H.globalValue("HermesInternal");
      r12 = r8.concat;
      r18 = "%)";
      r20 = " (";
      r24 = "fallback=";
      r23 = r15;
      r22 = r16;
      r8 = Reflect.apply(r12, r24, [r23, r22, r21, r20, r19, r18]);
      r5[10] = r8;
      r11 = r4.networkTypes;
      r10 = r11.map;
      r8 = make30199(r2);
      r10 = Reflect.apply(r10, r11, [r8]);
      r8 = r10.join;
      r11 = Reflect.apply(r8, r10, [r9]);
      if (!(r11)) {
        r11 = r7;
      }
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r8 = "network_types=";
      r8 = Reflect.apply(r10, r8, [r11]);
      r5[11] = r8;
      r11 = r4.badRouteCounts;
      r10 = r11.map;
      r8 = make30200(r2);
      r10 = Reflect.apply(r10, r11, [r8]);
      r8 = r10.join;
      r10 = Reflect.apply(r8, r10, [r9]);
      if (!(r10)) {
        r10 = r7;
      }
      r7 = H.globalValue("HermesInternal");
      r8 = r7.concat;
      r7 = "bad_routes=";
      r7 = Reflect.apply(r8, r7, [r10]);
      r5[12] = r7;
      r7 = r4.sameLan;
      r23 = r7.yes;
      r21 = r7.no;
      r19 = r7.unknown;
      r7 = H.globalValue("HermesInternal");
      r7 = r7.concat;
      r14 = " unknown=";
      r13 = " no=";
      r12 = "yes=";
      r24 = r12;
      r22 = r13;
      r20 = r14;
      r10 = Reflect.apply(r7, r24, [r23, r22, r21, r20, r19]);
      r7 = H.globalValue("HermesInternal");
      r8 = r7.concat;
      r7 = "same_lan=";
      r7 = Reflect.apply(r8, r7, [r10]);
      r5[13] = r7;
      r7 = r4.reachable;
      r23 = r7.yes;
      r21 = r7.no;
      r19 = r7.unknown;
      r7 = H.globalValue("HermesInternal");
      r7 = r7.concat;
      r24 = r12;
      r10 = Reflect.apply(r7, r24, [r23, r22, r21, r20, r19]);
      r7 = H.globalValue("HermesInternal");
      r8 = r7.concat;
      r7 = "device_reachable=";
      r7 = Reflect.apply(r8, r7, [r10]);
      r5[14] = r7;
      r12 = r4.checks;
      r11 = r4.badChecks;
      r7 = H.globalValue("HermesInternal");
      r10 = r7.concat;
      r8 = " bad=";
      r7 = "health_checks=";
      r7 = Reflect.apply(r10, r7, [r12, r8, r11]);
      r5[15] = r7;
      r8 = r4.configured;
      r7 = "not checked";
      if (r8) {
        r10 = H.globalValue("Object");
        r8 = r10.keys;
        r4 = r4.configured;
        r8 = Reflect.apply(r8, r10, [r4]);
        r4 = r8.sort;
        r8 = Reflect.apply(r4, r8, []);
        r4 = r8.join;
        r4 = Reflect.apply(r4, r8, [r9]);
        if (!(r4)) {
          r4 = "none";
        }
        r7 = r4;
      }
      r3 = H.globalValue("HermesInternal");
      r4 = r3.concat;
      r3 = "routes_configured=";
      r3 = Reflect.apply(r4, r3, [r7]);
      r5[16] = r3;
      if (!(r6)) {
        r3 = [];
      } else {
        r4 = [];
        r4[0] = r6;
        r3 = r4;
      }
      r4 = arg3;
      r21 = 17;
      r23 = r5;
      r22 = r3;
      r0 = H.append(r23, r22, r21);
      r3 = "netdiag.report.privacy";
      r3 = Reflect.apply(r4, r2, [r3]);
      H.own(r5, r0, r3, true);
      r4 = r5.join;
      r3 = "\n";
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F19128 · buildTransferSummaryText
  function make19128(env) {
    return H.capture(function buildTransferSummaryText(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r4 = r7[0];
      r2 = r7[1];
      r3 = r2[4];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r8 = r3.buildTransferReport;
      r6 = arg3;
      r5 = arg2;
      r3 = arg1;
      r5 = Reflect.apply(r8, r1, [r3, r5, r6]);
      r3 = r5.totalBytes;
      r0 = 0;
      if (!(r3 <= r0)) {
        r3 = H.scope(env);
        r6 = make30201(r1);
        r3[0] = r6;
        r2 = r2[5];
        r2 = Reflect.apply(r4, r1, [r2]);
        r4 = r2.formatBytesMB;
        r2 = r5.totalBytes;
        r8 = Reflect.apply(r4, r1, [r2]);
        r2 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r4 = "transfer_total=";
        r6 = Reflect.apply(r6, r4, [r8]);
        r4 = ["# transfer ledger (plain-text estimate, phone<->computer)"];
        r4[1] = r6;
        r9 = r5.nets;
        r8 = r9.map;
        r6 = make35746(r7);
        r9 = Reflect.apply(r8, r9, [r6]);
        r8 = r9.join;
        r6 = ",";
        r10 = Reflect.apply(r8, r9, [r6]);
        if (!(r10)) {
          r10 = "-";
        }
        r8 = H.globalValue("HermesInternal");
        r9 = r8.concat;
        r8 = "transfer_net=";
        r8 = Reflect.apply(r9, r8, [r10]);
        r4[2] = r8;
        r10 = r5.lines;
        r9 = r10.map;
        r8 = make35746(r7);
        r9 = Reflect.apply(r9, r10, [r8]);
        r8 = r9.join;
        r10 = Reflect.apply(r8, r9, [r6]);
        if (!(r10)) {
          r10 = "-";
        }
        r8 = H.globalValue("HermesInternal");
        r9 = r8.concat;
        r8 = "transfer_lines=";
        r8 = Reflect.apply(r9, r8, [r10]);
        r4[3] = r8;
        r10 = r5.categories;
        r9 = r10.map;
        r8 = make35746(r7);
        r9 = Reflect.apply(r9, r10, [r8]);
        r8 = r9.join;
        r10 = Reflect.apply(r8, r9, [r6]);
        if (!(r10)) {
          r10 = "-";
        }
        r8 = H.globalValue("HermesInternal");
        r9 = r8.concat;
        r8 = "transfer_categories=";
        r8 = Reflect.apply(r9, r8, [r10]);
        r4[4] = r8;
        r9 = r5.details;
        r8 = r9.map;
        r7 = make35746(r7);
        r8 = Reflect.apply(r8, r9, [r7]);
        r7 = r8.join;
        r9 = Reflect.apply(r7, r8, [r6]);
        if (!(r9)) {
          r9 = "-";
        }
        r7 = H.globalValue("HermesInternal");
        r8 = r7.concat;
        r7 = "transfer_details=";
        r7 = Reflect.apply(r8, r7, [r9]);
        r4[5] = r7;
        r7 = r5.daily;
        r5 = r7.map;
        r3 = make30202(r3);
        r5 = Reflect.apply(r5, r7, [r3]);
        r3 = r5.join;
        r5 = Reflect.apply(r3, r5, [r6]);
        if (!(r5)) {
          r5 = "-";
        }
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "transfer_days=";
        r2 = Reflect.apply(r3, r2, [r5]);
        r4[6] = r2;
        r3 = r4.join;
        r2 = "\n";
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F19129 · networkReportDraft
  function make19129(env) {
    return H.capture(function networkReportDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F19130 · _networkReportDraft
  function make19130(env) {
    return H.capture(function _networkReportDraft() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30203(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F30197
  function make30197(env) {
    return H.capture(function fn30197(arg1) {
      const get_channel = arg1.channel;
      const get_count = arg1.count;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_channel, ":", get_count]);
    }, env);
  }

  // F30198
  function make30198(env) {
    return H.capture(function fn30198(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r1 = arg1;
      r9 = r1.channel;
      r8 = r1.count;
      r7 = r1.fail;
      r2 = r1.avgMs;
      r6 = "-";
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r3 = H.globalValue("Math");
        r2 = r3.round;
        r1 = r1.avgMs;
        r6 = Reflect.apply(r2, r3, [r1]);
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r10 = "ms";
      r3 = "/";
      r16 = ":";
      r18 = "";
      r17 = r9;
      r15 = r8;
      r14 = r3;
      r13 = r7;
      r12 = r3;
      r11 = r6;
      r1 = Reflect.apply(r5, r18, [r17, r16, r15, r14, r13, r12, r11, r10]);
      return r1;
    }, env);
  }

  // F30199
  function make30199(env) {
    return H.capture(function fn30199(arg1) {
      const get_channel = arg1.channel;
      const get_count = arg1.count;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_channel, ":", get_count]);
    }, env);
  }

  // F30200
  function make30200(env) {
    return H.capture(function fn30200(arg1) {
      const get_channel = arg1.channel;
      const get_count = arg1.count;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_channel, ":", get_count]);
    }, env);
  }

  // F30201 · day
  function make30201(env) {
    return H.capture(function day(arg1) {
    }, env);
  }

  // F30202
  function make30202(env) {
    return H.capture(function fn30202(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = arg1;
      r2 = env;
      r2 = r2[0];
      r6 = r3.day;
      if (!(typeof r2 === "function")) {
        r14 = "Trying to call a non-function";
        r2 = H.invalid(r14);
      }
      r2 = globalThis;
      r4 = H.globalValue("Date");
      r5 = void 0;
      r15 = r5;
      r14 = r6;
      r4 = Reflect.construct(r4, [r14]);
      r5 = H.isObject(r4) ? r4 : r5;
      r4 = r5.getFullYear;
      r9 = Reflect.apply(r4, r5, []);
      r4 = r5.getMonth;
      r4 = Reflect.apply(r4, r5, []);
      r0 = 1;
      r6 = r4 + r0;
      r4 = H.globalValue("String");
      r1 = void 0;
      r7 = Reflect.apply(r4, r1, [r6]);
      r4 = r7.padStart;
      r6 = "0";
      r0 = 2;
      r12 = Reflect.apply(r4, r7, [r0, r6]);
      r4 = r5.getDate;
      r5 = Reflect.apply(r4, r5, []);
      r4 = H.globalValue("String");
      r5 = Reflect.apply(r4, r1, [r5]);
      r4 = r5.padStart;
      r10 = Reflect.apply(r4, r5, [r0, r6]);
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = "-";
      r6 = "";
      r15 = r6;
      r14 = r9;
      r13 = r4;
      r11 = r4;
      r5 = Reflect.apply(r5, r15, [r14, r13, r12, r11, r10]);
      r4 = env.p;
      r7 = r4[0];
      r4 = r4[1];
      r4 = r4[5];
      r4 = Reflect.apply(r7, r1, [r4]);
      r4 = r4.formatBytesMB;
      r3 = r3.bytes;
      r4 = Reflect.apply(r4, r1, [r3]);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = ":";
      r2 = Reflect.apply(r3, r6, [r5, r2, r4]);
      return r2;
    }, env);
  }

  // F30203
  function make30203(env) {
    return H.capture(function fn30203(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make35747(scope));
    }, env);
  }

  // F35746
  function make35746(env) {
    return H.capture(function fn35746(arg1) {
      const get_key = arg1.key;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_formatBytesMB = value4.formatBytesMB;
      const get_bytes = arg1.bytes;
      const value5 = get_formatBytesMB(get_bytes);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_key, ":", value5]);
    }, env);
  }

  // F35747 · ?anon_0_
  function make35747(env) {
    return H.capture(function fn35747(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 921; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = env.p;
              r17 = void 0;
              r16 = globalThis;
              r15 = ".txt";
              r14 = "dsh-network-report-";
              r13 = "/";
              r12 = "";
              r11 = "utf8";
              r10 = 5;
              r9 = 4;
              r8 = "file://";
              if (r6 === r7) { block = 887; continue; }
            case 89:
              handler = 859;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r19 === r6) { block = 714; continue; }
              if (r5 === r6) { block = 572; continue; }
              if (r4 === r6) { block = 462; continue; }
              if (r7 === r6) { block = 346; continue; }
              if (r9 === r6) { block = 306; continue; }
              if (r3 === r5) { block = 297; continue; }
              if (r3 === r4) { block = 278; continue; }
              r21 = r1[2];
              r6 = r1[3];
              r20 = r0.size;
              r20 = Reflect.apply(r21, r17, [r20]);
              r6[4] = r20;
              r20 = {uri: null, name: null, type: "text/plain", size: null};
              r22 = r6[3];
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r21 = Reflect.apply(r21, r8, [r22]);
              r20.uri = r21;
              r21 = r6[2];
              r20.name = r21;
              r22 = H.globalValue("Number");
              r21 = r22.isFinite;
              r6 = r6[4];
              r6 = Reflect.apply(r21, r22, [r6]);
              r21 = r1[3];
              if (r6) { block = 251; continue; }
              r6 = r21[0];
              r6 = r6.length;
              block = 255; continue;
            case 251:
              handler = 859;
              r6 = r21[4];
            case 255:
              handler = 859;
              r20.size = r6;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 278:
              handler = 859;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 297:
              handler = 859;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 306:
              handler = 859;
              if (r3 === r5) { block = 337; continue; }
              if (!(r3 === r4)) { block = 421; continue; }
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 337:
              handler = 859;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 346:
              handler = 859;
              if (r3 === r5) { block = 453; continue; }
              if (r3 === r4) { block = 430; continue; }
              if (r0) { block = 421; continue; }
              r6 = r1[4];
              r20 = r6[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.mkdir;
              r6 = r6[5];
              r6 = Reflect.apply(r6, r17, []);
              r20 = Reflect.apply(r20, r21, [r6]);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 421:
              handler = 859;
              r1[5] = r19;
              block = 576; continue;
            case 430:
              handler = 859;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 453:
              handler = 859;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 462:
              handler = 859;
              if (r3 === r5) { block = 563; continue; }
              if (r3 === r4) { block = 544; continue; }
              r6 = r1[3];
              r20 = r1[4];
              r21 = H.globalValue("Number");
              r1[2] = r21;
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.stat;
              r6 = r6[3];
              r20 = Reflect.apply(r20, r21, [r6]);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 544:
              handler = 859;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 563:
              handler = 859;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 572:
              handler = 859;
              r1[5] = r19;
            case 576:
              handler = 859;
              r6 = r1[3];
              r20 = r1[4];
              r22 = r20[6];
              r21 = r6[1];
              r22 = Reflect.apply(r22, r17, [r21]);
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r21 = Reflect.apply(r21, r14, [r22, r15]);
              r6[2] = r21;
              r21 = r20[5];
              r23 = Reflect.apply(r21, r17, []);
              r22 = r6[2];
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r21 = Reflect.apply(r21, r12, [r23, r13, r22]);
              r6[3] = r21;
              r20 = r20[3];
              r20 = r20.default;
              r22 = r20.fs;
              r21 = r22.writeFile;
              r20 = r6[3];
              r6 = r6[0];
              r20 = Reflect.apply(r21, r22, [r20, r6, r11]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 714:
              handler = 859;
              if (r3 === r5) { block = 850; continue; }
              if (r3 === r4) { block = 831; continue; }
              r1[4] = r18;
              r6 = H.scope(null);
              r1[3] = r6;
              r20 = r1[0];
              r6[0] = r20;
              r20 = r1[1];
              r6[1] = r20;
              r6[2] = r17;
              r6[3] = r17;
              r6[4] = r17;
              r1[5] = r5;
              r6 = r18[3];
              r6 = r6.default;
              r21 = r6.fs;
              r20 = r21.exists;
              r6 = r18[5];
              r6 = Reflect.apply(r6, r17, []);
              r20 = Reflect.apply(r20, r21, [r6]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 831:
              handler = 859;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 850:
              handler = 859;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 859:
              handler = -1;
              r6 = caught;
              r20 = r1[5];
              if (r19 === r20) { block = 878; continue; }
              r1[6] = r5;
              block = 89; continue;
            case 878:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 887:
              handler = -1;
              if (r3 === r5) { block = 919; continue; }
              if (r3 === r4) { block = 907; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 907:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 919:
              handler = -1;
              throw r0;
            case 921:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2998(void 0);
};
