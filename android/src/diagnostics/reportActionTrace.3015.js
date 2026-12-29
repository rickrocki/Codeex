// Metro 3015 · reportActionTrace
module.exports = function(H) {
  // F3016
  function make3016(env) {
    return H.capture(function module3015(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make19193(scope);
      scope[6] = make19194(void 0);
      scope[7] = make19196(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.reportActionTrace = make19195(scope);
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
      scope[4] = "dsh-action-trace";
      return void 0;
    }, env);
  }

  // F19193 · reportDir
  function make19193(env) {
    return H.capture(function reportDir() {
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

  // F19194 · reportName
  function make19194(env) {
    return H.capture(function reportName(arg1) {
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
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value11 = Reflect.apply(get_concat, "", [value3, value7, value10]);
      const get_getHours = value2.getHours;
      const value12 = Reflect.apply(get_getHours, value2, []);
      const global_String3 = H.globalValue("String");
      const value13 = global_String3(value12);
      const get_padStart3 = value13.padStart;
      const value14 = Reflect.apply(get_padStart3, value13, [2, "0"]);
      const get_getMinutes = value2.getMinutes;
      const value15 = Reflect.apply(get_getMinutes, value2, []);
      const global_String4 = H.globalValue("String");
      const value16 = global_String4(value15);
      const get_padStart4 = value16.padStart;
      const value17 = Reflect.apply(get_padStart4, value16, [2, "0"]);
      const get_getSeconds = value2.getSeconds;
      const value18 = Reflect.apply(get_getSeconds, value2, []);
      const global_String5 = H.globalValue("String");
      const value19 = global_String5(value18);
      const get_padStart5 = value19.padStart;
      const value20 = Reflect.apply(get_padStart5, value19, [2, "0"]);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value21 = Reflect.apply(get_concat2, "-", [value14, value17, value20]);
      const value22 = value11 + value21;
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      return Reflect.apply(get_concat3, "dsh-action-trace-", [value22, ".txt"]);
    }, env);
  }

  // F19195 · reportActionTrace
  function make19195(env) {
    return H.capture(function reportActionTrace(arg1) {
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

  // F19196 · _reportActionTrace
  function make19196(env) {
    return H.capture(function _reportActionTrace() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30355(r4);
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

  // F30355
  function make30355(env) {
    return H.capture(function fn30355(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make35852(scope));
    }, env);
  }

  // F35852 · ?anon_0_
  function make35852(env) {
    return H.capture(function fn35852(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1074; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r5 = 1;
              r15 = globalThis;
              r14 = "/";
              r13 = "";
              r12 = 4;
              r11 = "utf8";
              r10 = "file://";
              r9 = 6;
              r8 = 5;
              if (r6 === r7) { block = 1040; continue; }
            case 80:
              handler = 1012;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r18 === r6) { block = 880; continue; }
              if (r5 === r6) { block = 625; continue; }
              if (r4 === r6) { block = 551; continue; }
              if (r7 === r6) { block = 338; continue; }
              if (r12 === r6) { block = 222; continue; }
              if (r8 === r6) { block = 182; continue; }
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 154; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 154:
              handler = 1012;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 173:
              handler = 1012;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 182:
              handler = 1012;
              if (r3 === r5) { block = 213; continue; }
              if (!(r3 === r4)) { block = 297; continue; }
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 213:
              handler = 1012;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 222:
              handler = 1012;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 306; continue; }
              if (r0) { block = 297; continue; }
              r6 = r1[1];
              r19 = r1[2];
              r19 = r19[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.mkdir;
              r6 = r6[3];
              r19 = Reflect.apply(r19, r20, [r6]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 297:
              handler = 1012;
              r1[3] = r18;
              block = 555; continue;
            case 306:
              handler = 1012;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 329:
              handler = 1012;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 338:
              handler = 1012;
              if (r3 === r5) { block = 542; continue; }
              if (r3 === r4) { block = 523; continue; }
              r20 = r1[1];
              r22 = r1[2];
              r19 = r22[0];
              r6 = r22[1];
              r6 = r6[5];
              r6 = Reflect.apply(r19, r16, [r6]);
              r19 = r6.submitFeedback;
              r6 = {content: null, submitKind: "action", scene: "settings.actionTrace", attachments: null};
              r21 = r20[0];
              r6.content = r21;
              r21 = {uri: null, name: null, type: "text/plain", size: null};
              r24 = r20[5];
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r10, [r24]);
              r21.uri = r23;
              r23 = r20[4];
              r21.name = r23;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[4];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.diagnosticTextBytes;
              r20 = r20[1];
              r20 = Reflect.apply(r22, r16, [r20]);
              r21.size = r20;
              r20 = [];
              r20[0] = r21;
              r6.attachments = r20;
              r19 = Reflect.apply(r19, r16, [r6]);
              r1[4] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 523:
              handler = 1012;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 542:
              handler = 1012;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 551:
              handler = 1012;
              r1[3] = r18;
            case 555:
              handler = 1012;
              r6 = r1[1];
              r19 = r1[2];
              r19 = r19[3];
              r19 = r19.default;
              r21 = r19.fs;
              r20 = r21.writeFile;
              r19 = r6[5];
              r6 = r6[1];
              r19 = Reflect.apply(r20, r21, [r19, r6, r11]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 625:
              handler = 1012;
              if (r3 === r5) { block = 871; continue; }
              if (r3 === r4) { block = 852; continue; }
              r19 = r1[1];
              r6 = r1[2];
              r21 = r6[0];
              r20 = r6[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r16, [r20]);
              r21 = r20.scrubDiagnosticText;
              r22 = r6[0];
              r20 = r6[1];
              r20 = r20[3];
              r20 = Reflect.apply(r22, r16, [r20]);
              r20 = r20.actionTraceText;
              r20 = Reflect.apply(r20, r16, []);
              r20 = Reflect.apply(r21, r16, [r20]);
              r19[1] = r20;
              r21 = H.globalValue("Date");
              r20 = r21.now;
              r20 = Reflect.apply(r20, r21, []);
              r19[2] = r20;
              r20 = r6[5];
              r20 = Reflect.apply(r20, r16, []);
              r19[3] = r20;
              r20 = r6[6];
              r6 = r19[2];
              r6 = Reflect.apply(r20, r16, [r6]);
              r19[4] = r6;
              r21 = r19[3];
              r20 = r19[4];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r13, [r21, r14, r20]);
              r19[5] = r6;
              r6 = r1[1];
              r19 = r1[2];
              r1[3] = r5;
              r19 = r19[3];
              r19 = r19.default;
              r20 = r19.fs;
              r19 = r20.exists;
              r6 = r6[3];
              r19 = Reflect.apply(r19, r20, [r6]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 852:
              handler = 1012;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 871:
              handler = 1012;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 880:
              handler = 1012;
              if (r3 === r5) { block = 1003; continue; }
              if (r3 === r4) { block = 984; continue; }
              r1[2] = r17;
              r6 = H.scope(null);
              r1[1] = r6;
              r19 = r1[0];
              r6[0] = r19;
              r6[1] = r16;
              r6[2] = r16;
              r6[3] = r16;
              r6[4] = r16;
              r6[5] = r16;
              r19 = r17[0];
              r6 = r17[1];
              r6 = r6[3];
              r6 = Reflect.apply(r19, r16, [r6]);
              r6 = r6.flushActionTrace;
              r19 = Reflect.apply(r6, r16, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 984:
              handler = 1012;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1003:
              handler = 1012;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1012:
              handler = -1;
              r6 = caught;
              r19 = r1[3];
              if (r18 === r19) { block = 1031; continue; }
              r1[4] = r4;
              block = 80; continue;
            case 1031:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1040:
              handler = -1;
              if (r3 === r5) { block = 1072; continue; }
              if (r3 === r4) { block = 1060; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1060:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1072:
              handler = -1;
              throw r0;
            case 1074:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make3016(void 0);
};
