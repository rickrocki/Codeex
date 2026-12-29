// Metro 1190 · feedbackFacts
module.exports = function(H) {
  // F1191
  function make1191(env) {
    return H.capture(function module1190(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_feedbackFacts = make8986(scope);
      scope[10] = fn_feedbackFacts;
      const fn_feedbackScene = make8987(scope);
      scope[11] = fn_feedbackScene;
      const fn_scrubDiagnosticText = make8990(scope);
      scope[15] = fn_scrubDiagnosticText;
      scope[16] = make8992(scope);
      scope[17] = make8993(scope);
      scope[18] = make8994(scope);
      scope[19] = make8995(scope);
      scope[20] = make8996(scope);
      scope[21] = make8997(void 0);
      scope[22] = make8998(scope);
      scope[23] = make8999(scope);
      scope[24] = make9000(scope);
      scope[25] = make9001(scope);
      scope[26] = make9002(scope);
      scope[27] = make9003(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DIAGNOSTIC_BUNDLE_CHANNEL_SEGMENTS = void 0;
      exports.DIAGNOSTIC_BUNDLE_ERROR_MAX = void 0;
      exports.DIAGNOSTIC_BUNDLE_FRAMES = void 0;
      exports.DIAGNOSTIC_BUNDLE_FRAME_MAX = void 0;
      exports.DIAGNOSTIC_BUNDLE_MAX_BYTES = void 0;
      exports.DIAGNOSTIC_BUNDLE_MESSAGE_MAX = void 0;
      exports.DIAGNOSTIC_BUNDLE_TRANSFER_MAX = void 0;
      exports.buildBundleText = make9004(scope);
      exports.diagnosticBundleName = make8989(void 0);
      exports.diagnosticTextBytes = make8991(void 0);
      exports.feedbackFacts = fn_feedbackFacts;
      exports.feedbackScene = fn_feedbackScene;
      exports.freezeFeedbackScene = make8988(scope);
      exports.scrubDiagnosticText = fn_scrubDiagnosticText;
      exports.DIAGNOSTIC_BUNDLE_MAX_BYTES = 65536;
      scope[2] = 65536;
      exports.DIAGNOSTIC_BUNDLE_ERROR_MAX = 20;
      scope[3] = 20;
      exports.DIAGNOSTIC_BUNDLE_MESSAGE_MAX = 200;
      scope[4] = 200;
      exports.DIAGNOSTIC_BUNDLE_FRAMES = 3;
      scope[5] = 3;
      exports.DIAGNOSTIC_BUNDLE_FRAME_MAX = 300;
      scope[6] = 300;
      exports.DIAGNOSTIC_BUNDLE_CHANNEL_SEGMENTS = 5;
      scope[7] = 5;
      exports.DIAGNOSTIC_BUNDLE_TRANSFER_MAX = 10;
      scope[8] = 10;
      const value2 = ["stage", "code", "http", "status", "at", "bytes", "capability", "network", "plugin"];
      scope[9] = value2;
      scope[12] = "-";
      const value3 = [];
      const value4 = new RegExp("\\bBearer[^\\S\\n]+[A-Za-z0-9._~+/=-]+", "gi");
      value3[0] = value4;
      value3[1] = "Bearer [redacted]";
      const value5 = [];
      value5[0] = value3;
      const value6 = [];
      const value7 = new RegExp("\\b(token|secret|key|password|passwd|lansecret|pairingcode|signingkey|registrykey)\\s*=\\s*[^\\s,;&\"'）)]+", "gi");
      value6[0] = value7;
      value6[1] = "$1=[redacted]";
      value5[1] = value6;
      const value8 = [];
      const value9 = new RegExp("(\\b[a-z][a-z0-9+.-]*:\\/\\/)[^/\\s@]+@", "gi");
      value8[0] = value9;
      value8[1] = "$1";
      value5[2] = value8;
      const value10 = [];
      const value11 = new RegExp("(^|[\\s\"'(=/])\\/(?:Users|home)\\/[^/\\s]+", "g");
      value10[0] = value11;
      value10[1] = "$1~";
      value5[3] = value10;
      const value12 = [];
      const value13 = new RegExp("(^|[\\s\"'(=])[A-Za-z]:\\\\Users\\\\[^\\\\\\s]+", "g");
      value12[0] = value13;
      value12[1] = "$1~";
      value5[4] = value12;
      const value14 = [];
      const value15 = new RegExp("\\bsk-[A-Za-z0-9_-]{8,}", "g");
      value14[0] = value15;
      value14[1] = "[redacted]";
      value5[5] = value14;
      const value16 = [];
      const value17 = new RegExp("\\bghp_[A-Za-z0-9]{20,}", "g");
      value16[0] = value17;
      value16[1] = "[redacted]";
      value5[6] = value16;
      const value18 = [];
      const value19 = new RegExp("\\bAKIA[0-9A-Z]{16}\\b", "g");
      value18[0] = value19;
      value18[1] = "[redacted]";
      value5[7] = value18;
      const value20 = [];
      const value21 = new RegExp("\\b[0-9a-fA-F]{32,}\\b", "g");
      value20[0] = value21;
      value20[1] = "[redacted]";
      value5[8] = value20;
      scope[13] = value5;
      const value22 = new RegExp("\\b[A-Za-z0-9+/_-]{40,}={0,2}\\b", "g");
      scope[14] = value22;
      return void 0;
    }, env);
  }

  // F8986 · feedbackFacts
  function make8986(env) {
    return H.capture(function feedbackFacts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = arg1;
              r7 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r0 = {};
              if (!r8) { block = 266; continue; }
              if (!(typeof r8 === "object")) { block = 266; continue; }
              r6 = env;
              r1 = r6[9];
              r5 = r1;
              r2 = H.begin(r5);
              r4 = globalThis;
              r3 = 0;
              r1 = 64;
            case 47:
              handler = -1;
              r12 = r5;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r13 = r2;
              if (r13 === r7) { block = 264; continue; }
              handler = 257;
              r11 = r12;
              r12 = r8[r12];
              r10 = r12;
              if (r12 === r7) { block = 252; continue; }
              r12 = r10;
              if (!(typeof r12 === "number")) { block = 114; continue; }
              r14 = H.globalValue("Number");
              r13 = r14.isFinite;
              r12 = r10;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (r12) { block = 138; continue; }
            case 114:
              handler = 257;
              r13 = r6[15];
              r14 = r6[19];
              r12 = r10;
              r12 = Reflect.apply(r14, r7, [r12, r1]);
              r12 = Reflect.apply(r13, r7, [r12]);
              block = 185; continue;
            case 138:
              handler = 257;
              r14 = H.globalValue("String");
              r16 = H.globalValue("Math");
              r15 = r16.max;
              r18 = H.globalValue("Math");
              r17 = r18.round;
              r13 = r10;
              r13 = Reflect.apply(r17, r18, [r13]);
              r13 = Reflect.apply(r15, r16, [r3, r13]);
              r12 = Reflect.apply(r14, r7, [r13]);
            case 185:
              handler = 257;
              r9 = r12;
              if (!r12) { block = 247; continue; }
              r13 = r9;
              r12 = r6[12];
              if (r13 === r12) { block = 247; continue; }
              r14 = new RegExp("^[A-Za-z0-9._:=-]{1,80}$", "");
              r13 = r14.test;
              r12 = r9;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (!r12) { block = 247; continue; }
              r13 = r11;
              r12 = r9;
              r0[r13] = r12;
              block = 47; continue;
            case 247:
              handler = 257;
              block = 47; continue;
            case 252:
              handler = 257;
              block = 47; continue;
            case 257:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 264:
              handler = -1;
              return r0;
            case 266:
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

  // F8987 · feedbackScene
  function make8987(env) {
    return H.capture(function feedbackScene(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r6 = globalThis;
            r4 = H.globalValue("String");
            if (r5) { block = 18; continue; }
            r5 = "";
          case 18:
            r2 = void 0;
            r8 = Reflect.apply(r4, r2, [r5]);
            r7 = r8.replace;
            r5 = "";
            r4 = new RegExp("[^A-Za-z0-9._-]", "g");
            r5 = Reflect.apply(r7, r8, [r4, r5]);
            r4 = r5.slice;
            r0 = 64;
            r1 = 0;
            r9 = Reflect.apply(r4, r5, [r1, r0]);
            if (r9) { block = 77; continue; }
            r9 = "unknown";
          case 77:
            r4 = arg2;
            if (!(typeof r4 === "number")) { block = 114; continue; }
            r7 = H.globalValue("Number");
            r5 = r7.isFinite;
            r5 = Reflect.apply(r5, r7, [r4]);
            if (!r5) { block = 114; continue; }
            r8 = r4;
            if (r8 > r1) { block = 129; continue; }
          case 114:
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r8 = Reflect.apply(r4, r5, []);
          case 129:
            r5 = env;
            r7 = arg3;
            r4 = r5[15];
            r7 = Reflect.apply(r4, r2, [r7]);
            r3 = r5[4];
            r10 = r5[0];
            r4 = r5[1];
            r4 = r4[0];
            r4 = Reflect.apply(r10, r2, [r4]);
            r4 = r4.trimText;
            r12 = Reflect.apply(r4, r2, [r7, r3]);
            if (r12) { block = 186; continue; }
            r7 = r5[12];
            block = 234; continue;
          case 186:
            r11 = r12.replace;
            r10 = " ";
            r4 = new RegExp("\\s+", "g");
            r10 = Reflect.apply(r11, r12, [r4, r10]);
            r4 = r10.trim;
            r4 = Reflect.apply(r4, r10, []);
            if (r4) { block = 231; continue; }
            r4 = r5[12];
          case 231:
            r7 = r4;
          case 234:
            r4 = {source: null, at: null};
            r4.source = r9;
            r4.at = r8;
            if (!r7) { block = 265; continue; }
            r8 = r5[12];
            if (r7 === r8) { block = 265; continue; }
            r4.summary = r7;
          case 265:
            r7 = arg4;
            r5 = r5[10];
            r5 = Reflect.apply(r5, r2, [r7]);
            r7 = H.globalValue("Object");
            r6 = r7.keys;
            r6 = Reflect.apply(r6, r7, [r5]);
            r6 = r6.length;
            if (!(r6 > r1)) { block = 308; continue; }
            r4.facts = r5;
          case 308:
            return r4;
        }
      }
    }, env);
  }

  // F8988 · freezeFeedbackScene
  function make8988(env) {
    return H.capture(function freezeFeedbackScene(arg1, arg2, arg3) {
      const value = env[11];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      return value(arg1, value2, arg2, arg3);
    }, env);
  }

  // F8989 · diagnosticBundleName
  function make8989(env) {
    return H.capture(function diagnosticBundleName(arg1) {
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
      return Reflect.apply(get_concat3, "dsh-diagnostics-", [value22, ".txt"]);
    }, env);
  }

  // F8990 · scrubDiagnosticText
  function make8990(env) {
    return H.capture(function scrubDiagnosticText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = void 0;
              r2 = void 0;
              r6 = void 0;
              r5 = void 0;
              if (!(typeof r3 === "string")) { block = 187; continue; }
              r4 = r3.length;
              r1 = 0;
              if (r4 === r1) { block = 187; continue; }
              r1 = env;
              r2 = r3;
              r7 = r1[13];
              r3 = r7;
              r4 = H.begin(r3);
            case 49:
              handler = -1;
              r7 = r3;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 162; continue; }
              handler = 155;
              r10 = r8;
              r7 = H.begin(r10);
              r8 = r10;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r8 = r7;
              r8 = r8 === r0;
              r9 = void 0;
              if (r8) { block = 91; continue; }
              r9 = r11;
            case 91:
              handler = 155;
              r6 = r9;
              r9 = void 0;
              if (r8) { block = 124; continue; }
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              r10 = r10 === r0;
              r9 = void 0;
              r8 = r10;
              if (r10) { block = 124; continue; }
              r9 = r11;
              r8 = r10;
            case 124:
              handler = 155;
              r5 = r9;
              if (r8) { block = 133; continue; }
              H.close(r7, false);
            case 133:
              handler = 155;
              r10 = r2;
              r9 = r10.replace;
              r8 = r6;
              r7 = r5;
              r2 = Reflect.apply(r9, r10, [r8, r7]);
              block = 49; continue;
            case 155:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 162:
              handler = -1;
              r3 = r2;
              r2 = r3.replace;
              r1 = r1[14];
              r0 = make21714(r0);
              r0 = Reflect.apply(r2, r3, [r1, r0]);
              return r0;
            case 187:
              handler = -1;
              r0 = "";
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

  // F8991 · diagnosticTextBytes
  function make8991(env) {
    return H.capture(function diagnosticTextBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = arg1;
            r18 = r19.length;
            r7 = 0;
            r17 = r7 < r18;
            r6 = 1;
            r8 = 2;
            r9 = 4;
            r10 = 3;
            r11 = 56319;
            r12 = 55296;
            r13 = 2048;
            r14 = 128;
            r2 = 0;
            r3 = 0;
            if (!r17) { block = 141; continue; }
          case 54:
            r18 = r19.charCodeAt;
            r18 = Reflect.apply(r18, r19, [r2]);
            r4 = r2;
            r5 = r3;
            if (r18 < r14) { block = 115; continue; }
            if (r18 < r13) { block = 106; continue; }
            if (!(r18 >= r12)) { block = 87; continue; }
            if (r18 <= r11) { block = 96; continue; }
          case 87:
            r0 = r5 + r10;
            r1 = r4;
            block = 122; continue;
          case 96:
            r0 = r5 + r9;
            r1 = r4 + r6;
            block = 122; continue;
          case 106:
            r0 = r5 + r8;
            r1 = r4;
            block = 122; continue;
          case 115:
            r0 = r5 + r6;
            r1 = r4;
          case 122:
            r2 = r1 + r6;
            r18 = r19.length;
            r3 = r0;
            r7 = r3;
            if (r2 < r18) { block = 54; continue; }
          case 141:
            return r7;
        }
      }
    }, env);
  }

  // F8992 · isoTime
  function make8992(env) {
    return H.capture(function isoTime(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              if (!(typeof r3 === "number")) { block = 85; continue; }
              r1 = globalThis;
              r4 = H.globalValue("Number");
              r2 = r4.isFinite;
              r2 = Reflect.apply(r2, r4, [r3]);
              if (!r2) { block = 85; continue; }
              r2 = 0;
              if (r3 <= r2) { block = 85; continue; }
              handler = 77;
              r1 = H.globalValue("Date");
              r2 = void 0;
              r6 = r2;
              r5 = r3;
              r1 = Reflect.construct(r1, [r5]);
              r2 = H.isObject(r1) ? r1 : r2;
              r1 = r2.toISOString;
              r1 = Reflect.apply(r1, r2, []);
              handler = -1;
              return r1;
            case 77:
              handler = -1;
              r1 = caught;
              r1 = r0[12];
              return r1;
            case 85:
              handler = -1;
              r0 = r0[12];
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

  // F8993 · clockTime
  function make8993(env) {
    return H.capture(function clockTime(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r6 = arg1;
      if (!(!(typeof r6 === "number"))) {
        r3 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r6]);
        if (r4) {
          r4 = H.globalValue("Date");
          r5 = void 0;
          r12 = r5;
          r11 = r6;
          r4 = Reflect.construct(r4, [r11]);
          r8 = H.isObject(r4) ? r4 : r5;
          r6 = H.globalValue("Number");
          r5 = r6.isNaN;
          r4 = r8.getTime;
          r4 = Reflect.apply(r4, r8, []);
          r4 = Reflect.apply(r5, r6, [r4]);
          if (!(r4)) {
            r5 = H.globalValue("String");
            r4 = r8.getHours;
            r4 = Reflect.apply(r4, r8, []);
            r1 = void 0;
            r5 = Reflect.apply(r5, r1, [r4]);
            r4 = r5.padStart;
            r6 = "0";
            r0 = 2;
            r7 = Reflect.apply(r4, r5, [r0, r6]);
            r5 = H.globalValue("String");
            r4 = r8.getMinutes;
            r4 = Reflect.apply(r4, r8, []);
            r5 = Reflect.apply(r5, r1, [r4]);
            r4 = r5.padStart;
            r6 = Reflect.apply(r4, r5, [r0, r6]);
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r4 = ":";
            r3 = "";
            r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
            return r3;
          }
          r3 = r2[12];
          return r3;
        }
      }
      r2 = r2[12];
      return r2;
    }, env);
  }

  // F8994 · ageText
  function make8994(env) {
    return H.capture(function ageText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      if (!(!(typeof r5 === "number"))) {
        r2 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isFinite;
        r3 = Reflect.apply(r3, r4, [r5]);
        if (r3) {
          r0 = 0;
          if (!(r5 < r0)) {
            r4 = H.globalValue("Math");
            r3 = r4.floor;
            r0 = 1000;
            r0 = r5 / r0;
            r5 = Reflect.apply(r3, r4, [r0]);
            r0 = 60;
            if (!(r5 < r0)) {
              r4 = H.globalValue("Math");
              r3 = r4.floor;
              r1 = r5 / r0;
              r7 = Reflect.apply(r3, r4, [r1]);
              if (!(r7 < r0)) {
                r4 = H.globalValue("Math");
                r3 = r4.floor;
                r0 = r7 / r0;
                r8 = Reflect.apply(r3, r4, [r0]);
                r0 = 24;
                if (!(r8 < r0)) {
                  r4 = H.globalValue("Math");
                  r3 = r4.floor;
                  r0 = r8 / r0;
                  r9 = Reflect.apply(r3, r4, [r0]);
                  r3 = H.globalValue("HermesInternal");
                  r6 = r3.concat;
                  r4 = "d";
                  r3 = "";
                  r3 = Reflect.apply(r6, r3, [r9, r4]);
                  return r3;
                }
                r3 = H.globalValue("HermesInternal");
                r6 = r3.concat;
                r4 = "h";
                r3 = "";
                r3 = Reflect.apply(r6, r3, [r8, r4]);
                return r3;
              }
              r3 = H.globalValue("HermesInternal");
              r6 = r3.concat;
              r4 = "m";
              r3 = "";
              r3 = Reflect.apply(r6, r3, [r7, r4]);
              return r3;
            }
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r3 = "s";
            r2 = "";
            r2 = Reflect.apply(r4, r2, [r5, r3]);
            return r2;
          }
        }
      }
      r2 = env;
      r2 = r2[12];
      return r2;
    }, env);
  }

  // F8995 · oneLine
  function make8995(env) {
    return H.capture(function oneLine(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      r1 = r2[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r4 = r1.trimText;
      r3 = arg2;
      r1 = arg1;
      r5 = Reflect.apply(r4, r0, [r1, r3]);
      if (!(r5)) {
        r1 = r2[12];
        return r1;
      }
      r4 = r5.replace;
      r3 = " ";
      r1 = new RegExp("\\s+", "g");
      r3 = Reflect.apply(r4, r5, [r1, r3]);
      r1 = r3.trim;
      r1 = Reflect.apply(r1, r3, []);
      if (!(r1)) {
        r1 = r2[12];
      }
      return r1;
    }, env);
  }

  // F8996 · stackLines
  function make8996(env) {
    return H.capture(function stackLines(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r9 = arg1;
              r6 = arg2;
              r5 = void 0;
              r7 = void 0;
              if (!(typeof r9 === "string")) { block = 263; continue; }
              r0 = r9.length;
              r3 = 0;
              if (r0 === r3) { block = 263; continue; }
              r0 = [];
              r1 = [];
              r4 = r9.split;
              r2 = "\n";
              r9 = Reflect.apply(r4, r9, [r2]);
              r2 = r9;
              r4 = H.begin(r2);
            case 63:
              handler = -1;
              r9 = r2;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r9 = r4;
              if (r9 === r5) { block = 249; continue; }
              handler = 242;
              r9 = r10.trim;
              r9 = Reflect.apply(r9, r10, []);
              r7 = r9;
              if (r9) { block = 97; continue; }
              block = 63; continue;
            case 97:
              handler = 242;
              r9 = r0.length;
              if (!(r9 < r6)) { block = 152; continue; }
              r10 = r0.push;
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[0];
              r9 = Reflect.apply(r11, r5, [r9]);
              r12 = r9.trimText;
              r11 = r7;
              r9 = r8[6];
              r9 = Reflect.apply(r12, r5, [r11, r9]);
              r9 = Reflect.apply(r10, r0, [r9]);
            case 152:
              handler = 242;
              r9 = r1.length;
              if (!(r9 < r6)) { block = 237; continue; }
              r11 = new RegExp("^at\\s", "");
              r10 = r11.test;
              r9 = r7;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (!r9) { block = 237; continue; }
              r10 = r1.push;
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[0];
              r9 = Reflect.apply(r11, r5, [r9]);
              r12 = r9.trimText;
              r11 = r7;
              r9 = r8[6];
              r9 = Reflect.apply(r12, r5, [r11, r9]);
              r9 = Reflect.apply(r10, r1, [r9]);
            case 237:
              handler = 242;
              block = 63; continue;
            case 242:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 249:
              handler = -1;
              r2 = r1.length;
              if (!(r2 > r3)) { block = 261; continue; }
              r0 = r1;
            case 261:
              handler = -1;
              return r0;
            case 263:
              handler = -1;
              r0 = [];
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

  // F8997 · buildLabels
  function make8997(env) {
    return H.capture(function buildLabels(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = H.scope(env);
              r0 = arg1;
              r7 = void 0;
              r8 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Map");
              r4 = void 0;
              r14 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              r3[0] = r2;
              r1 = H.globalValue("Map");
              r4 = void 0;
              r14 = r4;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r4;
              r3[1] = r1;
              r6 = make21715(r3);
              r5 = make21716(r3);
              r4 = null;
              r3 = r0 == r4;
              r10 = void 0;
              if (r3) { block = 89; continue; }
              r10 = r0.latency;
            case 89:
              handler = -1;
              if (r10) { block = 96; continue; }
              r10 = [];
            case 96:
              handler = -1;
              r3 = r10;
              r9 = H.begin(r3);
            case 102:
              handler = -1;
              r10 = r3;
              step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
              r10 = r9;
              if (r10 === r7) { block = 144; continue; }
              handler = 137;
              r12 = r11 == r4;
              r10 = void 0;
              if (r12) { block = 130; continue; }
              r10 = r11.deviceId;
            case 130:
              handler = 137;
              r10 = Reflect.apply(r6, r7, [r10]);
              block = 102; continue;
            case 137:
              handler = -1;
              r3 = caught;
              H.close(r9, true);
              throw r3;
            case 144:
              handler = -1;
              r3 = r0 == r4;
              r10 = void 0;
              if (r3) { block = 159; continue; }
              r10 = r0.routeChecks;
            case 159:
              handler = -1;
              if (r10) { block = 166; continue; }
              r10 = [];
            case 166:
              handler = -1;
              r3 = r10;
              r9 = H.begin(r3);
            case 172:
              handler = -1;
              r10 = r3;
              step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
              r10 = r9;
              if (r10 === r7) { block = 214; continue; }
              handler = 207;
              r12 = r11 == r4;
              r10 = void 0;
              if (r12) { block = 200; continue; }
              r10 = r11.deviceId;
            case 200:
              handler = 207;
              r10 = Reflect.apply(r6, r7, [r10]);
              block = 172; continue;
            case 207:
              handler = -1;
              r3 = caught;
              H.close(r9, true);
              throw r3;
            case 214:
              handler = -1;
              r3 = r0 == r4;
              r9 = void 0;
              if (r3) { block = 243; continue; }
              r0 = r0.queue;
              r3 = r0 == r4;
              r9 = void 0;
              if (r3) { block = 243; continue; }
              r9 = r0.entries;
            case 243:
              handler = -1;
              if (r9) { block = 250; continue; }
              r9 = [];
            case 250:
              handler = -1;
              r0 = r9;
              r3 = H.begin(r0);
            case 256:
              handler = -1;
              r9 = r0;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r9 = r3;
              if (r9 === r7) { block = 323; continue; }
              handler = 316;
              r8 = r10;
              r11 = r10 == r4;
              r9 = void 0;
              if (r11) { block = 287; continue; }
              r9 = r10.deviceId;
            case 287:
              handler = 316;
              r9 = Reflect.apply(r6, r7, [r9]);
              r10 = r8;
              r11 = r10 == r4;
              r9 = void 0;
              if (r11) { block = 309; continue; }
              r9 = r10.sessionId;
            case 309:
              handler = 316;
              r9 = Reflect.apply(r5, r7, [r9]);
              block = 256; continue;
            case 316:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 323:
              handler = -1;
              r0 = {devices: null, sessions: null};
              r0.devices = r2;
              r0.sessions = r1;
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

  // F8998 · labelOf
  function make8998(env) {
    return H.capture(function labelOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = arg2;
      if (!(typeof r4 === "string")) {
        r0 = r2[12];
      } else {
        r3 = arg1;
        r1 = r3.get;
        r1 = Reflect.apply(r1, r3, [r4]);
        if (!(r1)) {
          r1 = r2[12];
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F8999 · errorBlocks
  function make8999(env) {
    return H.capture(function errorBlocks(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r18 = env;
              r13 = arg2;
              r12 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r2 = [];
              r1 = 0;
              r11 = arg1;
              r3 = H.begin(r11);
              r10 = "\n";
              r9 = globalThis;
              r8 = " ";
              r7 = "";
              r6 = "  ";
              r5 = " fatal";
              r4 = true;
              r0 = 1;
            case 59:
              handler = -1;
              r19 = r11;
              step = H.next(r3); if (step) { r19 = step.value; } else { r3 = r19 = void 0; };
              r20 = r3;
              if (r20 === r12) { block = 356; continue; }
              handler = 349;
              r17 = r19;
              if (!r19) { block = 344; continue; }
              r19 = r17;
              if (!(typeof r19 === "object")) { block = 344; continue; }
              r21 = r18[19];
              r19 = r17;
              r20 = r19.message;
              r19 = r18[4];
              r20 = Reflect.apply(r21, r12, [r20, r19]);
              r16 = r20;
              r19 = r18[12];
              if (r20 === r19) { block = 339; continue; }
              r19 = r1;
              r1 = r19 + r0;
              r19 = r2.length;
              if (r19 >= r13) { block = 334; continue; }
              r21 = r18[16];
              r19 = r17;
              r20 = r19.at;
              r15 = Reflect.apply(r21, r12, [r20]);
              r19 = r19.fatal;
              r22 = r7;
              if (!(r19 === r4)) { block = 184; continue; }
              r22 = r5;
            case 184:
              handler = 349;
              r28 = r15;
              r25 = r16;
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r29 = r7;
              r27 = r22;
              r26 = r8;
              r20 = Reflect.apply(r19, r29, [r28, r27, r26, r25]);
              r19 = [];
              r19[0] = r20;
              r14 = r19;
              r21 = r18[20];
              r19 = r17;
              r20 = r19.stack;
              r19 = r18[5];
              r21 = Reflect.apply(r21, r12, [r20, r19]);
              r19 = r21;
              r20 = H.begin(r19);
            case 254:
              handler = 349;
              r21 = r19;
              step = H.next(r20); if (step) { r24 = step.value; } else { r20 = r24 = void 0; };
              r21 = r20;
              if (r21 === r12) { block = 306; continue; }
              handler = 299;
              r23 = r14;
              r22 = r23.push;
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r21 = Reflect.apply(r21, r6, [r24]);
              r21 = Reflect.apply(r22, r23, [r21]);
              block = 254; continue;
            case 299:
              handler = 349;
              r19 = caught;
              H.close(r20, true);
              throw r19;
            case 306:
              handler = 349;
              r20 = r2.push;
              r21 = r14;
              r19 = r21.join;
              r19 = Reflect.apply(r19, r21, [r10]);
              r19 = Reflect.apply(r20, r2, [r19]);
              block = 59; continue;
            case 334:
              handler = 349;
              block = 59; continue;
            case 339:
              handler = 349;
              block = 59; continue;
            case 344:
              handler = 349;
              block = 59; continue;
            case 349:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 356:
              handler = -1;
              r0 = {blocks: null, total: null};
              r0.blocks = r2;
              r0.total = r1;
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

  // F9000 · crashLines
  function make9000(env) {
    return H.capture(function crashLines(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              if (!r2) { block = 277; continue; }
              if (!(typeof r2 === "object")) { block = 277; continue; }
              r1 = env;
              r3 = r1[16];
              r0 = r2.at;
              r5 = void 0;
              r6 = Reflect.apply(r3, r5, [r0]);
              r0 = r1[12];
              if (r6 === r0) { block = 271; continue; }
              r4 = globalThis;
              r0 = H.globalValue("HermesInternal");
              r3 = r0.concat;
              r0 = "at: ";
              r3 = Reflect.apply(r3, r0, [r6]);
              r0 = [];
              r0[0] = r3;
              r3 = r2.kind;
              if (!(typeof r3 === "string")) { block = 137; continue; }
              r3 = r2.kind;
              if (!r3) { block = 137; continue; }
              r6 = r0.push;
              r8 = r2.kind;
              r3 = H.globalValue("HermesInternal");
              r7 = r3.concat;
              r3 = "kind: ";
              r3 = Reflect.apply(r7, r3, [r8]);
              r3 = Reflect.apply(r6, r0, [r3]);
            case 137:
              handler = -1;
              r6 = r0.push;
              r8 = r1[19];
              r7 = r2.message;
              r3 = r1[4];
              r8 = Reflect.apply(r8, r5, [r7, r3]);
              r3 = H.globalValue("HermesInternal");
              r7 = r3.concat;
              r3 = "message: ";
              r3 = Reflect.apply(r7, r3, [r8]);
              r3 = Reflect.apply(r6, r0, [r3]);
              r3 = r1[20];
              r2 = r2.stack;
              r1 = r1[5];
              r1 = Reflect.apply(r3, r5, [r2, r1]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "  ";
            case 220:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r5) { block = 269; continue; }
              handler = 262;
              r7 = r0.push;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r1, [r8]);
              r6 = Reflect.apply(r7, r0, [r6]);
              block = 220; continue;
            case 262:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 269:
              handler = -1;
              return r0;
            case 271:
              handler = -1;
              r0 = [];
              return r0;
            case 277:
              handler = -1;
              r0 = [];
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

  // F9001 · latencyLines
  function make9001(env) {
    return H.capture(function latencyLines(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r22 = env;
              r14 = arg2;
              r13 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r0 = [];
              r12 = arg1;
              r2 = H.begin(r12);
              r11 = " ";
              r10 = ", ";
              r9 = globalThis;
              r8 = "channels=";
              r7 = "fastest=";
              r6 = "avg=";
              r5 = "slowest=";
              r4 = "outages=";
              r3 = 0;
              r1 = "";
            case 78:
              handler = -1;
              r23 = r12;
              step = H.next(r2); if (step) { r23 = step.value; } else { r2 = r23 = void 0; };
              r24 = r2;
              if (r24 === r13) { block = 654; continue; }
              handler = 647;
              r21 = r23;
              if (!r23) { block = 642; continue; }
              r23 = r21;
              if (!(typeof r23 === "object")) { block = 642; continue; }
              r25 = r22[22];
              r24 = r14.devices;
              r23 = r21;
              r23 = r23.deviceId;
              r23 = Reflect.apply(r25, r13, [r24, r23]);
              r20 = r23;
              r25 = r22[12];
              if (r23 === r25) { block = 637; continue; }
              r19 = make21717(r22);
              r23 = r21;
              r24 = r23.outages;
              r23 = r25;
              if (!(typeof r24 === "number")) { block = 262; continue; }
              r27 = H.globalValue("Number");
              r26 = r27.isFinite;
              r24 = r21;
              r24 = r24.outages;
              r24 = Reflect.apply(r26, r27, [r24]);
              r23 = r25;
              if (!r24) { block = 262; continue; }
              r25 = H.globalValue("String");
              r27 = H.globalValue("Math");
              r26 = r27.max;
              r29 = H.globalValue("Math");
              r28 = r29.round;
              r24 = r21;
              r24 = r24.outages;
              r24 = Reflect.apply(r28, r29, [r24]);
              r24 = Reflect.apply(r26, r27, [r3, r24]);
              r23 = Reflect.apply(r25, r13, [r24]);
            case 262:
              handler = 647;
              r18 = r23;
              r17 = [];
              r23 = r21;
              r25 = r23.channels;
              if (r25) { block = 285; continue; }
              r25 = [];
            case 285:
              handler = 647;
              r24 = r25.slice;
              r23 = r22[7];
              r23 = -r23;
              r25 = Reflect.apply(r24, r25, [r23]);
              r23 = r25;
              r24 = H.begin(r23);
            case 308:
              handler = 647;
              r25 = r23;
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r26 = r24;
              if (r26 === r13) { block = 419; continue; }
              handler = 412;
              r16 = r25;
              if (!r25) { block = 410; continue; }
              r25 = r16;
              r25 = r25.channel;
              if (!(typeof r25 === "string")) { block = 410; continue; }
              r25 = r16;
              r25 = r25.channel;
              if (!r25) { block = 410; continue; }
              r27 = r17;
              r26 = r27.push;
              r29 = r22[17];
              r25 = r16;
              r28 = r25.at;
              r29 = Reflect.apply(r29, r13, [r28]);
              r28 = r25.channel;
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r1, [r29, r11, r28]);
              r25 = Reflect.apply(r26, r27, [r25]);
              block = 308; continue;
            case 410:
              handler = 412;
              block = 308; continue;
            case 412:
              handler = 647;
              r23 = caught;
              H.close(r24, true);
              throw r23;
            case 419:
              handler = 647;
              r24 = r20;
              r23 = [];
              r23[0] = r24;
              r25 = r19;
              r24 = r21;
              r26 = r24.fastest;
              r27 = Reflect.apply(r25, r13, [r26]);
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r26 = Reflect.apply(r26, r7, [r27]);
              r23[1] = r26;
              r26 = r24.average;
              r27 = Reflect.apply(r25, r13, [r26]);
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r26 = Reflect.apply(r26, r6, [r27]);
              r23[2] = r26;
              r24 = r24.slowest;
              r25 = Reflect.apply(r25, r13, [r24]);
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r5, [r25]);
              r23[3] = r24;
              r25 = r18;
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r4, [r25]);
              r23[4] = r24;
              r15 = r23;
              r23 = r17;
              r23 = r23.length;
              if (!(r23 > r3)) { block = 609; continue; }
              r25 = r15;
              r24 = r25.push;
              r26 = r17;
              r23 = r26.join;
              r26 = Reflect.apply(r23, r26, [r10]);
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r8, [r26]);
              r23 = Reflect.apply(r24, r25, [r23]);
            case 609:
              handler = 647;
              r24 = r0.push;
              r25 = r15;
              r23 = r25.join;
              r23 = Reflect.apply(r23, r25, [r11]);
              r23 = Reflect.apply(r24, r0, [r23]);
              block = 78; continue;
            case 637:
              handler = 647;
              block = 78; continue;
            case 642:
              handler = 647;
              block = 78; continue;
            case 647:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 654:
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

  // F9002 · queueLines
  function make9002(env) {
    return H.capture(function queueLines(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r10 = arg2;
              r9 = void 0;
              r12 = void 0;
              r11 = void 0;
              if (!r1) { block = 402; continue; }
              if (!(typeof r1 === "object")) { block = 402; continue; }
              r8 = env;
              r2 = make21718(r8);
              r0 = r1.pending;
              r13 = Reflect.apply(r2, r9, [r0]);
              r0 = r1.inflight;
              r22 = Reflect.apply(r2, r9, [r0]);
              r2 = r8[18];
              r0 = r1.oldestAgeMs;
              r20 = Reflect.apply(r2, r9, [r0]);
              r7 = globalThis;
              r0 = H.globalValue("HermesInternal");
              r4 = r0.concat;
              r21 = " oldest=";
              r23 = " inflight=";
              r25 = "pending=";
              r24 = r13;
              r2 = Reflect.apply(r4, r25, [r24, r23, r22, r21, r20]);
              r0 = [];
              r0[0] = r2;
              r1 = r1.entries;
              if (r1) { block = 128; continue; }
              r1 = [];
            case 128:
              handler = -1;
              r6 = r1;
              r2 = H.begin(r6);
              r5 = " state=";
              r4 = " created=";
              r3 = " ";
              r1 = "- ";
            case 156:
              handler = -1;
              r13 = r6;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r9) { block = 400; continue; }
              handler = 393;
              r12 = r13;
              if (!r13) { block = 388; continue; }
              r13 = r12;
              if (!(typeof r13 === "object")) { block = 388; continue; }
              r19 = r8[22];
              r14 = r10.devices;
              r13 = r12;
              r13 = r13.deviceId;
              r13 = Reflect.apply(r19, r9, [r14, r13]);
              r11 = r13;
              r17 = r8[12];
              if (r13 === r17) { block = 383; continue; }
              r14 = r0.push;
              r18 = r11;
              r16 = r10.sessions;
              r13 = r12;
              r15 = r13.sessionId;
              r16 = Reflect.apply(r19, r9, [r16, r15]);
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r1, [r18, r3, r16]);
              r13 = r13.state;
              r16 = r17;
              if (!(typeof r13 === "string")) { block = 315; continue; }
              r13 = r12;
              r13 = r13.state;
              r16 = r17;
              if (!r13) { block = 315; continue; }
              r13 = r12;
              r16 = r13.state;
            case 315:
              handler = 393;
              r13 = H.globalValue("HermesInternal");
              r13 = r13.concat;
              r13 = Reflect.apply(r13, r5, [r16]);
              r15 = r15 + r13;
              r16 = r8[16];
              r13 = r12;
              r13 = r13.createdAt;
              r16 = Reflect.apply(r16, r9, [r13]);
              r13 = H.globalValue("HermesInternal");
              r13 = r13.concat;
              r13 = Reflect.apply(r13, r4, [r16]);
              r13 = r15 + r13;
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 156; continue;
            case 383:
              handler = 393;
              block = 156; continue;
            case 388:
              handler = 393;
              block = 156; continue;
            case 393:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 400:
              handler = -1;
              return r0;
            case 402:
              handler = -1;
              r0 = [];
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

  // F9003 · transferLines
  function make9003(env) {
    return H.capture(function transferLines(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r17 = env;
              r13 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r0 = [];
              r12 = arg1;
              r2 = H.begin(r12);
              r11 = " ";
              r10 = 20;
              r9 = globalThis;
              r8 = "plugin=";
              r7 = "network=";
              r6 = 0;
              r5 = "bytes=";
              r4 = "http=";
              r3 = 40;
              r1 = "code=";
            case 65:
              handler = -1;
              r18 = r12;
              step = H.next(r2); if (step) { r18 = step.value; } else { r2 = r18 = void 0; };
              r19 = r2;
              if (r19 === r13) { block = 620; continue; }
              handler = 613;
              r16 = r18;
              if (!r18) { block = 608; continue; }
              r18 = r16;
              if (!(typeof r18 === "object")) { block = 608; continue; }
              r19 = r17[16];
              r18 = r16;
              r18 = r18.at;
              r19 = Reflect.apply(r19, r13, [r18]);
              r15 = r19;
              r18 = r17[12];
              if (r19 === r18) { block = 603; continue; }
              r18 = r15;
              r19 = [];
              r19[0] = r18;
              r21 = r17[19];
              r18 = r16;
              r20 = r18.operation;
              r20 = Reflect.apply(r21, r13, [r20, r10]);
              r19[1] = r20;
              r20 = r18.stage;
              r20 = Reflect.apply(r21, r13, [r20, r10]);
              r19[2] = r20;
              r14 = r19;
              r18 = r18.code;
              if (!r18) { block = 237; continue; }
              r20 = r14;
              r19 = r20.push;
              r18 = r16;
              r18 = r18.code;
              r22 = Reflect.apply(r21, r13, [r18, r3]);
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r1, [r22]);
              r18 = Reflect.apply(r19, r20, [r18]);
            case 237:
              handler = 613;
              r18 = r16;
              r18 = r18.status;
              if (!(typeof r18 === "number")) { block = 350; continue; }
              r20 = H.globalValue("Number");
              r19 = r20.isFinite;
              r18 = r16;
              r18 = r18.status;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (!r18) { block = 350; continue; }
              r20 = r14;
              r19 = r20.push;
              r23 = H.globalValue("Math");
              r22 = r23.max;
              r25 = H.globalValue("Math");
              r24 = r25.round;
              r18 = r16;
              r18 = r18.status;
              r18 = Reflect.apply(r24, r25, [r18]);
              r22 = Reflect.apply(r22, r23, [r6, r18]);
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r4, [r22]);
              r18 = Reflect.apply(r19, r20, [r18]);
            case 350:
              handler = 613;
              r18 = r16;
              r18 = r18.bytes;
              if (!(typeof r18 === "number")) { block = 463; continue; }
              r20 = H.globalValue("Number");
              r19 = r20.isFinite;
              r18 = r16;
              r18 = r18.bytes;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (!r18) { block = 463; continue; }
              r20 = r14;
              r19 = r20.push;
              r23 = H.globalValue("Math");
              r22 = r23.max;
              r25 = H.globalValue("Math");
              r24 = r25.round;
              r18 = r16;
              r18 = r18.bytes;
              r18 = Reflect.apply(r24, r25, [r18]);
              r22 = Reflect.apply(r22, r23, [r6, r18]);
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r5, [r22]);
              r18 = Reflect.apply(r19, r20, [r18]);
            case 463:
              handler = 613;
              r18 = r16;
              r18 = r18.network;
              if (!r18) { block = 519; continue; }
              r20 = r14;
              r19 = r20.push;
              r18 = r16;
              r18 = r18.network;
              r22 = Reflect.apply(r21, r13, [r18, r10]);
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r7, [r22]);
              r18 = Reflect.apply(r19, r20, [r18]);
            case 519:
              handler = 613;
              r18 = r16;
              r18 = r18.plugin;
              if (!r18) { block = 575; continue; }
              r20 = r14;
              r19 = r20.push;
              r18 = r16;
              r18 = r18.plugin;
              r21 = Reflect.apply(r21, r13, [r18, r10]);
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r8, [r21]);
              r18 = Reflect.apply(r19, r20, [r18]);
            case 575:
              handler = 613;
              r19 = r0.push;
              r20 = r14;
              r18 = r20.join;
              r18 = Reflect.apply(r18, r20, [r11]);
              r18 = Reflect.apply(r19, r0, [r18]);
              block = 65; continue;
            case 603:
              handler = 613;
              block = 65; continue;
            case 608:
              handler = 613;
              block = 65; continue;
            case 613:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 620:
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

  // F9004 · buildBundleText
  function make9004(env) {
    return H.capture(function buildBundleText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r27 = env;
            r34 = arg1;
            r38 = r27[16];
            r24 = null;
            r23 = r34 == r24;
            r22 = void 0;
            r25 = void 0;
            if (r23) { block = 28; continue; }
            r25 = r34.at;
          case 28:
            r33 = Reflect.apply(r38, r22, [r25]);
            r23 = r34 == r24;
            r30 = void 0;
            if (r23) { block = 48; continue; }
            r30 = r34.app;
          case 48:
            if (r30) { block = 53; continue; }
            r30 = {};
          case 53:
            r23 = r34 == r24;
            r28 = void 0;
            if (r23) { block = 68; continue; }
            r28 = r34.device;
          case 68:
            if (r28) { block = 73; continue; }
            r28 = {};
          case 73:
            r25 = H.scope(env);
            r26 = r27[21];
            r32 = Reflect.apply(r26, r22, [r34]);
            r25[0] = r32;
            r26 = globalThis;
            r29 = H.globalValue("HermesInternal");
            r31 = r29.concat;
            r29 = "at: ";
            r31 = Reflect.apply(r31, r29, [r33]);
            r29 = ["# dsh diagnostic bundle"];
            r29[1] = r31;
            r37 = r30.version;
            if (r37) { block = 139; continue; }
            r37 = r27[12];
          case 139:
            r36 = r30.buildNumber;
            if (r36) { block = 152; continue; }
            r36 = r27[12];
          case 152:
            r31 = H.globalValue("HermesInternal");
            r35 = r31.concat;
            r48 = ")";
            r46 = " (";
            r52 = "app: ";
            r51 = r37;
            r50 = r46;
            r49 = r36;
            r31 = Reflect.apply(r35, r52, [r51, r50, r49, r48]);
            r37 = r30.runtimeVersion;
            if (r37) { block = 207; continue; }
            r37 = r27[12];
          case 207:
            r36 = r30.packageId;
            if (r36) { block = 220; continue; }
            r36 = r27[12];
          case 220:
            r30 = H.globalValue("HermesInternal");
            r35 = r30.concat;
            r33 = " pkg ";
            r30 = " runtime ";
            r30 = Reflect.apply(r35, r30, [r37, r33, r36]);
            r30 = r31 + r30;
            r29[2] = r30;
            r35 = r28.model;
            if (r35) { block = 270; continue; }
            r35 = r27[12];
          case 270:
            r33 = r28.platform;
            if (r33) { block = 283; continue; }
            r33 = r27[12];
          case 283:
            r31 = r28.osVersion;
            if (r31) { block = 296; continue; }
            r31 = r27[12];
          case 296:
            r28 = H.globalValue("HermesInternal");
            r30 = r28.concat;
            r40 = " ";
            r52 = "device: ";
            r51 = r35;
            r50 = r40;
            r49 = r33;
            r48 = r40;
            r47 = r31;
            r28 = Reflect.apply(r30, r52, [r51, r50, r49, r48, r47]);
            r29[3] = r28;
            r23 = r34 == r24;
            r31 = void 0;
            if (r23) { block = 355; continue; }
            r31 = r34.lang;
          case 355:
            if (r31) { block = 362; continue; }
            r31 = r27[12];
          case 362:
            r28 = H.globalValue("HermesInternal");
            r30 = r28.concat;
            r28 = "lang: ";
            r28 = Reflect.apply(r30, r28, [r31]);
            r29[4] = r28;
            r23 = r34 == r24;
            r31 = void 0;
            if (r23) { block = 403; continue; }
            r31 = r34.flavor;
          case 403:
            if (r31) { block = 410; continue; }
            r31 = r27[12];
          case 410:
            r28 = H.globalValue("HermesInternal");
            r30 = r28.concat;
            r28 = "flavor: ";
            r28 = Reflect.apply(r30, r28, [r31]);
            r29[5] = r28;
            r28 = r29.join;
            r30 = "\n";
            r29 = Reflect.apply(r28, r29, [r30]);
            r31 = r27[24];
            r23 = r34 == r24;
            r28 = void 0;
            if (r23) { block = 469; continue; }
            r28 = r34.lastCrash;
          case 469:
            r31 = Reflect.apply(r31, r22, [r28]);
            r28 = r31.length;
            r15 = 0;
            if (r28 > r15) { block = 491; continue; }
            r33 = r27[12];
            block = 501; continue;
          case 491:
            r28 = r31.join;
            r33 = Reflect.apply(r28, r31, [r30]);
          case 501:
            r28 = H.globalValue("HermesInternal");
            r31 = r28.concat;
            r36 = "]\n";
            r28 = "last crash";
            r35 = "[";
            r31 = Reflect.apply(r31, r35, [r28, r36, r33]);
            r28 = [];
            r28[0] = r31;
            r23 = r34 == r24;
            r37 = void 0;
            if (r23) { block = 558; continue; }
            r37 = r34.lastExit;
          case 558:
            if (!r37) { block = 1400; continue; }
            if (!(typeof r37 === "object")) { block = 1400; continue; }
            r31 = r37.code;
            if (!(typeof r31 === "number")) { block = 618; continue; }
            r39 = H.globalValue("Number");
            r33 = r39.isFinite;
            r31 = r37.code;
            r31 = Reflect.apply(r33, r39, [r31]);
            if (!r31) { block = 618; continue; }
            r31 = r37.code;
            if (r31 > r15) { block = 624; continue; }
          case 618:
            r44 = r27[12];
            block = 656; continue;
          case 624:
            r33 = H.globalValue("String");
            r41 = H.globalValue("Math");
            r39 = r41.round;
            r31 = r37.code;
            r31 = Reflect.apply(r39, r41, [r31]);
            r44 = Reflect.apply(r33, r22, [r31]);
          case 656:
            r31 = r37.reason;
            if (!(typeof r31 === "string")) { block = 677; continue; }
            r31 = r37.reason;
            if (r31) { block = 683; continue; }
          case 677:
            r43 = r27[12];
            block = 776; continue;
          case 683:
            r33 = r37.reason;
            r39 = r27[0];
            r31 = r27[1];
            r31 = r31[0];
            r31 = Reflect.apply(r39, r22, [r31]);
            r31 = r31.trimText;
            r5 = 40;
            r41 = Reflect.apply(r31, r22, [r33, r5]);
            if (r41) { block = 729; continue; }
            r31 = r27[12];
            block = 773; continue;
          case 729:
            r39 = r41.replace;
            r33 = new RegExp("\\s+", "g");
            r39 = Reflect.apply(r39, r41, [r33, r40]);
            r33 = r39.trim;
            r33 = Reflect.apply(r33, r39, []);
            if (r33) { block = 770; continue; }
            r33 = r27[12];
          case 770:
            r31 = r33;
          case 773:
            r43 = r31;
          case 776:
            r31 = r37.at;
            r47 = Reflect.apply(r38, r22, [r31]);
            r31 = H.globalValue("HermesInternal");
            r41 = r31.concat;
            r48 = ") at ";
            r50 = "(";
            r52 = "previous run: ";
            r51 = r43;
            r49 = r44;
            r33 = Reflect.apply(r41, r52, [r51, r50, r49, r48, r47]);
            r31 = [];
            r31[0] = r33;
            r41 = [];
            r33 = r37.importance;
            if (!(typeof r33 === "string")) { block = 984; continue; }
            r33 = r37.importance;
            if (!r33) { block = 984; continue; }
            r39 = r41.push;
            r42 = r37.importance;
            r43 = r27[0];
            r33 = r27[1];
            r33 = r33[0];
            r33 = Reflect.apply(r43, r22, [r33]);
            r33 = r33.trimText;
            r5 = 30;
            r44 = Reflect.apply(r33, r22, [r42, r5]);
            if (r44) { block = 913; continue; }
            r43 = r27[12];
            block = 957; continue;
          case 913:
            r42 = r44.replace;
            r33 = new RegExp("\\s+", "g");
            r42 = Reflect.apply(r42, r44, [r33, r40]);
            r33 = r42.trim;
            r33 = Reflect.apply(r33, r42, []);
            if (r33) { block = 954; continue; }
            r33 = r27[12];
          case 954:
            r43 = r33;
          case 957:
            r33 = H.globalValue("HermesInternal");
            r42 = r33.concat;
            r33 = "importance: ";
            r33 = Reflect.apply(r42, r33, [r43]);
            r33 = Reflect.apply(r39, r41, [r33]);
          case 984:
            r33 = r37.pssKb;
            if (!(typeof r33 === "number")) { block = 1094; continue; }
            r42 = H.globalValue("Number");
            r39 = r42.isFinite;
            r33 = r37.pssKb;
            r33 = Reflect.apply(r39, r42, [r33]);
            if (!r33) { block = 1094; continue; }
            r33 = r37.pssKb;
            if (!(r33 > r15)) { block = 1094; continue; }
            r39 = r41.push;
            r43 = H.globalValue("Math");
            r42 = r43.round;
            r33 = r37.pssKb;
            r44 = Reflect.apply(r42, r43, [r33]);
            r33 = H.globalValue("HermesInternal");
            r43 = r33.concat;
            r42 = "KB";
            r33 = "pss: ";
            r33 = Reflect.apply(r43, r33, [r44, r42]);
            r33 = Reflect.apply(r39, r41, [r33]);
          case 1094:
            r33 = r37.rssKb;
            if (!(typeof r33 === "number")) { block = 1204; continue; }
            r42 = H.globalValue("Number");
            r39 = r42.isFinite;
            r33 = r37.rssKb;
            r33 = Reflect.apply(r39, r42, [r33]);
            if (!r33) { block = 1204; continue; }
            r33 = r37.rssKb;
            if (!(r33 > r15)) { block = 1204; continue; }
            r39 = r41.push;
            r43 = H.globalValue("Math");
            r42 = r43.round;
            r33 = r37.rssKb;
            r44 = Reflect.apply(r42, r43, [r33]);
            r33 = H.globalValue("HermesInternal");
            r43 = r33.concat;
            r42 = "KB";
            r33 = "rss: ";
            r33 = Reflect.apply(r43, r33, [r44, r42]);
            r33 = Reflect.apply(r39, r41, [r33]);
          case 1204:
            r33 = r41.length;
            if (!(r33 > r15)) { block = 1233; continue; }
            r39 = r31.push;
            r33 = r41.join;
            r33 = Reflect.apply(r33, r41, [r40]);
            r33 = Reflect.apply(r39, r31, [r33]);
          case 1233:
            r39 = r37.description;
            r33 = r31;
            if (!(typeof r39 === "string")) { block = 1404; continue; }
            r41 = r37.description;
            r39 = r41.trim;
            r39 = Reflect.apply(r39, r41, []);
            r33 = r31;
            if (!r39) { block = 1404; continue; }
            r39 = r31.push;
            r41 = r37.description;
            r23 = r27[4];
            r42 = r27[0];
            r37 = r27[1];
            r37 = r37[0];
            r37 = Reflect.apply(r42, r22, [r37]);
            r37 = r37.trimText;
            r43 = Reflect.apply(r37, r22, [r41, r23]);
            if (r43) { block = 1324; continue; }
            r42 = r27[12];
            block = 1368; continue;
          case 1324:
            r41 = r43.replace;
            r37 = new RegExp("\\s+", "g");
            r41 = Reflect.apply(r41, r43, [r37, r40]);
            r37 = r41.trim;
            r37 = Reflect.apply(r37, r41, []);
            if (r37) { block = 1365; continue; }
            r37 = r27[12];
          case 1365:
            r42 = r37;
          case 1368:
            r37 = H.globalValue("HermesInternal");
            r41 = r37.concat;
            r37 = "description: ";
            r37 = Reflect.apply(r41, r37, [r42]);
            r37 = Reflect.apply(r39, r31, [r37]);
            r33 = r31;
            block = 1404; continue;
          case 1400:
            r33 = [];
          case 1404:
            r31 = r33.length;
            if (r31 > r15) { block = 1419; continue; }
            r37 = r27[12];
            block = 1429; continue;
          case 1419:
            r31 = r33.join;
            r37 = Reflect.apply(r31, r33, [r30]);
          case 1429:
            r31 = H.globalValue("HermesInternal");
            r33 = r31.concat;
            r31 = "last exit";
            r31 = Reflect.apply(r33, r35, [r31, r36, r37]);
            r28[1] = r31;
            r23 = r34 == r24;
            r31 = void 0;
            if (r23) { block = 1471; continue; }
            r31 = r34.channel;
          case 1471:
            if (!(typeof r31 === "string")) { block = 1487; continue; }
            r31 = r34.channel;
            if (r31) { block = 1493; continue; }
          case 1487:
            r37 = r27[12];
            block = 1498; continue;
          case 1493:
            r37 = r34.channel;
          case 1498:
            r31 = H.globalValue("HermesInternal");
            r33 = r31.concat;
            r31 = "channel: ";
            r33 = Reflect.apply(r33, r31, [r37]);
            r31 = [];
            r31[0] = r33;
            r33 = "plugin: not queried (offline bundle)";
            r31[1] = r33;
            r33 = r34.network;
            if (r33) { block = 1556; continue; }
            r33 = [];
            block = 1737; continue;
          case 1556:
            r37 = r34.network;
            r37 = r37.at;
            r44 = Reflect.apply(r38, r22, [r37]);
            r37 = r34.network;
            r38 = r37.type;
            if (r38) { block = 1590; continue; }
            r38 = r27[12];
          case 1590:
            r39 = r27[0];
            r37 = r27[1];
            r37 = r37[0];
            r37 = Reflect.apply(r39, r22, [r37]);
            r37 = r37.trimText;
            r5 = 30;
            r39 = Reflect.apply(r37, r22, [r38, r5]);
            if (r39) { block = 1631; continue; }
            r43 = r27[12];
            block = 1675; continue;
          case 1631:
            r38 = r39.replace;
            r37 = new RegExp("\\s+", "g");
            r38 = Reflect.apply(r38, r39, [r37, r40]);
            r37 = r38.trim;
            r37 = Reflect.apply(r37, r38, []);
            if (r37) { block = 1672; continue; }
            r37 = r27[12];
          case 1672:
            r43 = r37;
          case 1675:
            r37 = r34.network;
            r47 = r37.expensive;
            r37 = H.globalValue("HermesInternal");
            r41 = r37.concat;
            r48 = " expensive=";
            r50 = " type=";
            r52 = "network_observed_at: ";
            r51 = r44;
            r49 = r43;
            r38 = Reflect.apply(r41, r52, [r51, r50, r49, r48, r47]);
            r37 = [];
            r37[0] = r38;
            r33 = r37;
          case 1737:
            r10 = 2;
            r51 = r31;
            r50 = r33;
            r49 = r10;
            r5 = H.append(r51, r50, r49);
            r37 = r34.routeChecks;
            if (r37) { block = 1766; continue; }
            r37 = [];
          case 1766:
            r33 = r37.slice;
            r8 = -32;
            r37 = Reflect.apply(r33, r37, [r8]);
            r33 = r37.flatMap;
            r25 = make21719(r25);
            r50 = Reflect.apply(r33, r37, [r25]);
            r51 = r31;
            r49 = r5;
            r5 = H.append(r51, r50, r49);
            r25 = r31.length;
            if (r25 > r15) { block = 1823; continue; }
            r33 = r27[12];
            block = 1833; continue;
          case 1823:
            r25 = r31.join;
            r33 = Reflect.apply(r25, r31, [r30]);
          case 1833:
            r25 = H.globalValue("HermesInternal");
            r31 = r25.concat;
            r25 = "connection";
            r25 = Reflect.apply(r31, r35, [r25, r36, r33]);
            r28[2] = r25;
            r23 = r34 == r24;
            r37 = void 0;
            if (r23) { block = 1874; continue; }
            r37 = r34.notifications;
          case 1874:
            if (r37) { block = 1916; continue; }
            r33 = r27[12];
            r25 = H.globalValue("HermesInternal");
            r31 = r25.concat;
            r25 = "permission: ";
            r25 = Reflect.apply(r31, r25, [r33]);
            r31 = [];
            r31[0] = r25;
            block = 2405; continue;
          case 1916:
            r39 = r37.events;
            if (r39) { block = 1927; continue; }
            r39 = {};
          case 1927:
            r41 = r37.permission;
            if (r41) { block = 1940; continue; }
            r41 = r27[12];
          case 1940:
            r38 = r27[0];
            r33 = r27[1];
            r25 = r33[0];
            r25 = Reflect.apply(r38, r22, [r25]);
            r25 = r25.trimText;
            r5 = 24;
            r43 = Reflect.apply(r25, r22, [r41, r5]);
            if (r43) { block = 1981; continue; }
            r42 = r27[12];
            block = 2025; continue;
          case 1981:
            r41 = r43.replace;
            r25 = new RegExp("\\s+", "g");
            r41 = Reflect.apply(r41, r43, [r25, r40]);
            r25 = r41.trim;
            r25 = Reflect.apply(r25, r41, []);
            if (r25) { block = 2022; continue; }
            r25 = r27[12];
          case 2022:
            r42 = r25;
          case 2025:
            r25 = H.globalValue("HermesInternal");
            r41 = r25.concat;
            r25 = "permission: ";
            r41 = Reflect.apply(r41, r25, [r42]);
            r25 = [];
            r25[0] = r41;
            r45 = r37.channels;
            if (!(r45 == r24)) { block = 2069; continue; }
            r45 = r27[12];
          case 2069:
            r44 = r37.alertingChannels;
            if (!(r44 == r24)) { block = 2083; continue; }
            r44 = r27[12];
          case 2083:
            r41 = H.globalValue("HermesInternal");
            r43 = r41.concat;
            r48 = " alerting)";
            r52 = "channels: ";
            r51 = r45;
            r50 = r46;
            r49 = r44;
            r41 = Reflect.apply(r43, r52, [r51, r50, r49, r48]);
            r25[1] = r41;
            r41 = r39.completed;
            if (r41 === r22) { block = 2146; continue; }
            r46 = "off";
            if (!r41) { block = 2144; continue; }
            r46 = "on";
          case 2144:
            block = 2150; continue;
          case 2146:
            r46 = r27[12];
          case 2150:
            r41 = r39.failed;
            if (r41 === r22) { block = 2173; continue; }
            r45 = "off";
            if (!r41) { block = 2171; continue; }
            r45 = "on";
          case 2171:
            block = 2177; continue;
          case 2173:
            r45 = r27[12];
          case 2177:
            r39 = r39.pending;
            if (r39 === r22) { block = 2199; continue; }
            r44 = "off";
            if (!r39) { block = 2197; continue; }
            r44 = "on";
          case 2197:
            block = 2203; continue;
          case 2199:
            r44 = r27[12];
          case 2203:
            r39 = H.globalValue("HermesInternal");
            r43 = r39.concat;
            r48 = " pending=";
            r50 = " failed=";
            r52 = "prefs: completed=";
            r51 = r46;
            r49 = r45;
            r47 = r44;
            r39 = Reflect.apply(r43, r52, [r51, r50, r49, r48, r47]);
            r25[2] = r39;
            r42 = r37.targets;
            if (!(r42 == r24)) { block = 2263; continue; }
            r42 = r27[12];
          case 2263:
            r39 = H.globalValue("HermesInternal");
            r41 = r39.concat;
            r39 = "targets: ";
            r39 = Reflect.apply(r41, r39, [r42]);
            r25[3] = r39;
            r37 = r37.liveActivity;
            if (r37) { block = 2302; continue; }
            r37 = r27[12];
          case 2302:
            r33 = r33[0];
            r33 = Reflect.apply(r38, r22, [r33]);
            r33 = r33.trimText;
            r39 = Reflect.apply(r33, r22, [r37, r5]);
            if (r39) { block = 2332; continue; }
            r38 = r27[12];
            block = 2376; continue;
          case 2332:
            r37 = r39.replace;
            r33 = new RegExp("\\s+", "g");
            r37 = Reflect.apply(r37, r39, [r33, r40]);
            r33 = r37.trim;
            r33 = Reflect.apply(r33, r37, []);
            if (r33) { block = 2373; continue; }
            r33 = r27[12];
          case 2373:
            r38 = r33;
          case 2376:
            r33 = H.globalValue("HermesInternal");
            r37 = r33.concat;
            r33 = "live_activity: ";
            r33 = Reflect.apply(r37, r33, [r38]);
            r25[4] = r33;
            r31 = r25;
          case 2405:
            r25 = r31.length;
            if (r25 > r15) { block = 2420; continue; }
            r33 = r27[12];
            block = 2430; continue;
          case 2420:
            r25 = r31.join;
            r33 = Reflect.apply(r25, r31, [r30]);
          case 2430:
            r25 = H.globalValue("HermesInternal");
            r31 = r25.concat;
            r25 = "notifications";
            r25 = Reflect.apply(r31, r35, [r25, r36, r33]);
            r28[3] = r25;
            r31 = r27[25];
            r23 = r34 == r24;
            r25 = void 0;
            if (r23) { block = 2475; continue; }
            r25 = r34.latency;
          case 2475:
            if (r25) { block = 2482; continue; }
            r25 = [];
          case 2482:
            r31 = Reflect.apply(r31, r22, [r25, r32]);
            r25 = r31.length;
            if (r25 > r15) { block = 2503; continue; }
            r33 = r27[12];
            block = 2513; continue;
          case 2503:
            r25 = r31.join;
            r33 = Reflect.apply(r25, r31, [r30]);
          case 2513:
            r25 = H.globalValue("HermesInternal");
            r31 = r25.concat;
            r25 = "latency";
            r25 = Reflect.apply(r31, r35, [r25, r36, r33]);
            r28[4] = r25;
            r31 = r27[26];
            r23 = r34 == r24;
            r25 = void 0;
            if (r23) { block = 2558; continue; }
            r25 = r34.queue;
          case 2558:
            r31 = Reflect.apply(r31, r22, [r25, r32]);
            r25 = r31.length;
            if (r25 > r15) { block = 2579; continue; }
            r32 = r27[12];
            block = 2589; continue;
          case 2579:
            r25 = r31.join;
            r32 = Reflect.apply(r25, r31, [r30]);
          case 2589:
            r25 = H.globalValue("HermesInternal");
            r31 = r25.concat;
            r25 = "send queue";
            r25 = Reflect.apply(r31, r35, [r25, r36, r32]);
            r28[5] = r25;
            r31 = r27[27];
            r23 = r34 == r24;
            r32 = void 0;
            if (r23) { block = 2636; continue; }
            r32 = r34.transfers;
          case 2636:
            if (r32) { block = 2643; continue; }
            r32 = [];
          case 2643:
            r25 = r32.slice;
            r23 = r27[8];
            r25 = Reflect.apply(r25, r32, [r15, r23]);
            r31 = Reflect.apply(r31, r22, [r25]);
            r25 = r31.length;
            if (r25 > r15) { block = 2678; continue; }
            r32 = r27[12];
            block = 2688; continue;
          case 2678:
            r25 = r31.join;
            r32 = Reflect.apply(r25, r31, [r30]);
          case 2688:
            r25 = H.globalValue("HermesInternal");
            r31 = r25.concat;
            r25 = "transfers";
            r25 = Reflect.apply(r31, r35, [r25, r36, r32]);
            r28[6] = r25;
            r25 = r28.join;
            r33 = "\n\n";
            r28 = Reflect.apply(r25, r28, [r33]);
            r25 = r27[15];
            r32 = Reflect.apply(r25, r22, [r29]);
            r31 = Reflect.apply(r25, r22, [r28]);
            r25 = H.globalValue("HermesInternal");
            r25 = r25.concat;
            r29 = "";
            r28 = Reflect.apply(r25, r29, [r32, r33]);
            r25 = r28.length;
            r23 = r15 < r25;
            r7 = 1;
            r11 = 4;
            r12 = 3;
            r16 = 56319;
            r17 = 55296;
            r18 = 2048;
            r19 = 128;
            r8 = 0;
            r5 = 0;
            r9 = 0;
            if (!r23) { block = 2900; continue; }
          case 2813:
            r25 = r28.charCodeAt;
            r25 = Reflect.apply(r25, r28, [r8]);
            r2 = r8;
            r0 = r5;
            if (r25 < r19) { block = 2874; continue; }
            if (r25 < r18) { block = 2865; continue; }
            if (!(r25 >= r17)) { block = 2846; continue; }
            if (r25 <= r16) { block = 2855; continue; }
          case 2846:
            r1 = r0 + r12;
            r3 = r2;
            block = 2881; continue;
          case 2855:
            r1 = r0 + r11;
            r3 = r2 + r7;
            block = 2881; continue;
          case 2865:
            r1 = r0 + r10;
            r3 = r2;
            block = 2881; continue;
          case 2874:
            r1 = r0 + r7;
            r3 = r2;
          case 2881:
            r8 = r3 + r7;
            r25 = r28.length;
            r5 = r1;
            r9 = r5;
            if (r8 < r25) { block = 2813; continue; }
          case 2900:
            r25 = H.globalValue("HermesInternal");
            r25 = r25.concat;
            r28 = Reflect.apply(r25, r33, [r31]);
            r25 = r28.length;
            r23 = r15 < r25;
            r3 = 0;
            r5 = 0;
            r8 = 0;
            if (!r23) { block = 3021; continue; }
          case 2934:
            r25 = r28.charCodeAt;
            r25 = Reflect.apply(r25, r28, [r3]);
            r4 = r3;
            r2 = r5;
            if (r25 < r19) { block = 2995; continue; }
            if (r25 < r18) { block = 2986; continue; }
            if (!(r25 >= r17)) { block = 2967; continue; }
            if (r25 <= r16) { block = 2976; continue; }
          case 2967:
            r0 = r2 + r12;
            r1 = r4;
            block = 3002; continue;
          case 2976:
            r0 = r2 + r11;
            r1 = r4 + r7;
            block = 3002; continue;
          case 2986:
            r0 = r2 + r10;
            r1 = r4;
            block = 3002; continue;
          case 2995:
            r0 = r2 + r7;
            r1 = r4;
          case 3002:
            r3 = r1 + r7;
            r25 = r28.length;
            r5 = r0;
            r8 = r5;
            if (r3 < r25) { block = 2934; continue; }
          case 3021:
            r28 = "[recent errors]\n";
            r25 = r28.length;
            r23 = r15 < r25;
            r1 = 0;
            r5 = 0;
            r3 = 0;
            if (!r23) { block = 3132; continue; }
          case 3045:
            r25 = r28.charCodeAt;
            r25 = Reflect.apply(r25, r28, [r1]);
            r6 = r1;
            r4 = r5;
            if (r25 < r19) { block = 3106; continue; }
            if (r25 < r18) { block = 3097; continue; }
            if (!(r25 >= r17)) { block = 3078; continue; }
            if (r25 <= r16) { block = 3087; continue; }
          case 3078:
            r2 = r4 + r12;
            r0 = r6;
            block = 3113; continue;
          case 3087:
            r2 = r4 + r11;
            r0 = r6 + r7;
            block = 3113; continue;
          case 3097:
            r2 = r4 + r10;
            r0 = r6;
            block = 3113; continue;
          case 3106:
            r2 = r4 + r7;
            r0 = r6;
          case 3113:
            r1 = r0 + r7;
            r25 = r28.length;
            r5 = r2;
            r3 = r5;
            if (r1 < r25) { block = 3045; continue; }
          case 3132:
            r28 = r27[23];
            r24 = r34 == r24;
            r25 = void 0;
            if (r24) { block = 3151; continue; }
            r25 = r34.errors;
          case 3151:
            if (r25) { block = 3158; continue; }
            r25 = [];
          case 3158:
            r24 = r27[3];
            r25 = Reflect.apply(r28, r22, [r25, r24]);
            r34 = r25.blocks;
            r39 = r25.total;
            r28 = r34.map;
            r25 = make21720(r27);
            r38 = Reflect.apply(r28, r34, [r25]);
            r28 = r38.map;
            r25 = make21721(r22);
            r43 = Reflect.apply(r28, r38, [r25]);
            r22 = r27[2];
            r25 = r38.length;
            r40 = r39 - r25;
            r34 = r29;
            if (!(r40 > r15)) { block = 3259; continue; }
            r25 = H.globalValue("HermesInternal");
            r37 = r25.concat;
            r28 = " older entries";
            r25 = "omitted: ";
            r34 = Reflect.apply(r37, r25, [r40, r28, r29]);
          case 3259:
            r5 = 0;
            if (!r34) { block = 3373; continue; }
            r25 = r34.length;
            r24 = r15 < r25;
            r2 = 0;
            r0 = 0;
            r1 = 0;
            if (!r24) { block = 3369; continue; }
          case 3282:
            r25 = r34.charCodeAt;
            r25 = Reflect.apply(r25, r34, [r2]);
            r13 = r2;
            r14 = r0;
            if (r25 < r19) { block = 3343; continue; }
            if (r25 < r18) { block = 3334; continue; }
            if (!(r25 >= r17)) { block = 3315; continue; }
            if (r25 <= r16) { block = 3324; continue; }
          case 3315:
            r6 = r14 + r12;
            r4 = r13;
            block = 3350; continue;
          case 3324:
            r6 = r14 + r11;
            r4 = r13 + r7;
            block = 3350; continue;
          case 3334:
            r6 = r14 + r10;
            r4 = r13;
            block = 3350; continue;
          case 3343:
            r6 = r14 + r7;
            r4 = r13;
          case 3350:
            r2 = r4 + r7;
            r25 = r34.length;
            r0 = r6;
            r1 = r0;
            if (r2 < r25) { block = 3282; continue; }
          case 3369:
            r5 = r1 + r7;
          case 3373:
            r8 = r9 + r8;
            r8 = r22 - r8;
            r8 = r8 - r3;
            r9 = r8 - r5;
            r25 = r38.length;
            r22 = r15 < r25;
            r3 = 0;
            r28 = 0;
            if (!r22) { block = 3444; continue; }
          case 3405:
            r25 = r43[r3];
            r25 = r28 + r25;
            r5 = r3;
            r37 = r28;
            if (r25 > r9) { block = 3465; continue; }
            r25 = r43[r5];
            r28 = r37 + r25;
            r3 = r5 + r7;
            r25 = r38.length;
            if (r3 < r25) { block = 3405; continue; }
          case 3444:
            r25 = {count: null, cut: false};
            r28 = r38.length;
            r25.count = r28;
            block = 3478; continue;
          case 3465:
            r28 = {count: null, cut: true};
            r28.count = r5;
            r25 = r28;
          case 3478:
            r28 = r25.cut;
            r37 = r34;
            if (!r28) { block = 3880; continue; }
            r28 = H.globalValue("HermesInternal");
            r28 = r28.concat;
            r42 = " (size cap)";
            r41 = " older entries";
            r40 = "omitted: ";
            r34 = Reflect.apply(r28, r40, [r39, r41, r42]);
            r28 = r34.length;
            r22 = r15 < r28;
            r9 = 0;
            r3 = 0;
            r5 = 0;
            if (!r22) { block = 3634; continue; }
          case 3547:
            r28 = r34.charCodeAt;
            r28 = Reflect.apply(r28, r34, [r9]);
            r4 = r9;
            r2 = r3;
            if (r28 < r19) { block = 3608; continue; }
            if (r28 < r18) { block = 3599; continue; }
            if (!(r28 >= r17)) { block = 3580; continue; }
            if (r28 <= r16) { block = 3589; continue; }
          case 3580:
            r0 = r2 + r12;
            r1 = r4;
            block = 3615; continue;
          case 3589:
            r0 = r2 + r11;
            r1 = r4 + r7;
            block = 3615; continue;
          case 3599:
            r0 = r2 + r10;
            r1 = r4;
            block = 3615; continue;
          case 3608:
            r0 = r2 + r7;
            r1 = r4;
          case 3615:
            r9 = r1 + r7;
            r28 = r34.length;
            r3 = r0;
            r5 = r3;
            if (r9 < r28) { block = 3547; continue; }
          case 3634:
            r34 = "truncated: yes";
            r28 = r34.length;
            r22 = r15 < r28;
            r1 = 0;
            r9 = 0;
            r3 = 0;
            if (!r22) { block = 3745; continue; }
          case 3658:
            r28 = r34.charCodeAt;
            r28 = Reflect.apply(r28, r34, [r1]);
            r6 = r1;
            r4 = r9;
            if (r28 < r19) { block = 3719; continue; }
            if (r28 < r18) { block = 3710; continue; }
            if (!(r28 >= r17)) { block = 3691; continue; }
            if (r28 <= r16) { block = 3700; continue; }
          case 3691:
            r2 = r4 + r12;
            r0 = r6;
            block = 3726; continue;
          case 3700:
            r2 = r4 + r11;
            r0 = r6 + r7;
            block = 3726; continue;
          case 3710:
            r2 = r4 + r10;
            r0 = r6;
            block = 3726; continue;
          case 3719:
            r2 = r4 + r7;
            r0 = r6;
          case 3726:
            r1 = r0 + r7;
            r28 = r34.length;
            r9 = r2;
            r3 = r9;
            if (r1 < r28) { block = 3658; continue; }
          case 3745:
            r5 = r5 + r7;
            r5 = r5 + r3;
            r5 = r5 + r7;
            r3 = r8 - r5;
            r28 = r38.length;
            r22 = r15 < r28;
            r8 = 0;
            r34 = 0;
            if (!r22) { block = 3816; continue; }
          case 3777:
            r28 = r43[r8];
            r28 = r34 + r28;
            r5 = r8;
            r44 = r34;
            if (r28 > r3) { block = 3837; continue; }
            r28 = r43[r5];
            r34 = r44 + r28;
            r8 = r5 + r7;
            r28 = r38.length;
            if (r8 < r28) { block = 3777; continue; }
          case 3816:
            r28 = {count: null, cut: false};
            r34 = r38.length;
            r28.count = r34;
            block = 3850; continue;
          case 3837:
            r34 = {count: null, cut: true};
            r34.count = r5;
            r28 = r34;
          case 3850:
            r34 = r28.count;
            r39 = r39 - r34;
            r34 = H.globalValue("HermesInternal");
            r34 = r34.concat;
            r37 = Reflect.apply(r34, r40, [r39, r41, r42]);
            r25 = r28;
          case 3880:
            r34 = r38.slice;
            r28 = r25.count;
            r28 = Reflect.apply(r34, r38, [r15, r28]);
            if (!r37) { block = 3909; continue; }
            r34 = r28.push;
            r34 = Reflect.apply(r34, r28, [r37]);
          case 3909:
            r34 = r28.length;
            if (r34 > r15) { block = 3924; continue; }
            r34 = r27[12];
            block = 3934; continue;
          case 3924:
            r27 = r28.join;
            r34 = Reflect.apply(r27, r28, [r30]);
          case 3934:
            r27 = H.globalValue("HermesInternal");
            r28 = r27.concat;
            r27 = "recent errors";
            r49 = Reflect.apply(r28, r35, [r27, r36, r34]);
            r27 = H.globalValue("HermesInternal");
            r27 = r27.concat;
            r52 = r29;
            r51 = r32;
            r50 = r33;
            r48 = r33;
            r47 = r31;
            r28 = Reflect.apply(r27, r52, [r51, r50, r49, r48, r47]);
            r27 = r25.cut;
            r25 = r28;
            if (!r27) { block = 4024; continue; }
            r26 = H.globalValue("HermesInternal");
            r27 = r26.concat;
            r26 = "truncated: yes";
            r25 = Reflect.apply(r27, r29, [r28, r30, r26]);
          case 4024:
            return r25;
        }
      }
    }, env);
  }

  // F21714
  function make21714(env) {
    return H.capture(function fn21714(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r2 = new RegExp("[./]", "");
      r0 = r2.test;
      r2 = Reflect.apply(r0, r2, [r1]);
      r0 = "[redacted]";
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F21715 · noteDevice
  function make21715(env) {
    return H.capture(function noteDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (!(!(typeof r5 === "string"))) {
        r2 = r5.length;
        r0 = 0;
        if (!(r2 === r0)) {
          r2 = env;
          r4 = r2[0];
          r2 = r4.has;
          r2 = Reflect.apply(r2, r4, [r5]);
          if (!(r2)) {
            r3 = r4.set;
            r2 = r4.size;
            r0 = 1;
            r7 = r2 + r0;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r6 = r2.concat;
            r2 = "dev#";
            r2 = Reflect.apply(r6, r2, [r7]);
            r2 = Reflect.apply(r3, r4, [r5, r2]);
            r1 = void 0;
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21716 · noteSession
  function make21716(env) {
    return H.capture(function noteSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (!(!(typeof r5 === "string"))) {
        r2 = r5.length;
        r0 = 0;
        if (!(r2 === r0)) {
          r2 = env;
          r4 = r2[1];
          r2 = r4.has;
          r2 = Reflect.apply(r2, r4, [r5]);
          if (!(r2)) {
            r3 = r4.set;
            r2 = r4.size;
            r0 = 1;
            r7 = r2 + r0;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r6 = r2.concat;
            r2 = "sess#";
            r2 = Reflect.apply(r6, r2, [r7]);
            r2 = Reflect.apply(r3, r4, [r5, r2]);
            r1 = void 0;
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21717 · ms
  function make21717(env) {
    return H.capture(function ms(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!(typeof r5 === "number")) { block = 38; continue; }
            r2 = globalThis;
            r3 = H.globalValue("Number");
            r1 = r3.isFinite;
            r1 = Reflect.apply(r1, r3, [r5]);
            if (!r1) { block = 38; continue; }
            r0 = 0;
            if (r5 >= r0) { block = 47; continue; }
          case 38:
            r1 = env;
            r1 = r1[12];
            block = 88; continue;
          case 47:
            r4 = H.globalValue("Math");
            r3 = r4.round;
            r5 = Reflect.apply(r3, r4, [r5]);
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r3 = "ms";
            r2 = "";
            r1 = Reflect.apply(r4, r2, [r5, r3]);
          case 88:
            return r1;
        }
      }
    }, env);
  }

  // F21718 · count
  function make21718(env) {
    return H.capture(function count(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            if (!(typeof r8 === "number")) { block = 32; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Number");
            r2 = r4.isFinite;
            r2 = Reflect.apply(r2, r4, [r8]);
            if (r2) { block = 41; continue; }
          case 32:
            r2 = env;
            r2 = r2[12];
            block = 89; continue;
          case 41:
            r4 = H.globalValue("String");
            r6 = H.globalValue("Math");
            r5 = r6.max;
            r7 = H.globalValue("Math");
            r3 = r7.round;
            r3 = Reflect.apply(r3, r7, [r8]);
            r0 = 0;
            r3 = Reflect.apply(r5, r6, [r0, r3]);
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r3]);
          case 89:
            return r2;
        }
      }
    }, env);
  }

  // F21719
  function make21719(env) {
    return H.capture(function fn21719(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
      r5 = H.scope(env);
      r9 = arg1;
      r5[0] = r9;
      r8 = env.p;
      r4 = env;
      r10 = r4[0];
      r7 = r10.devices;
      r6 = r9.deviceId;
      if (!(typeof r6 === "string")) {
        r25 = r8[12];
      } else {
        r4 = r7.get;
        r4 = Reflect.apply(r4, r7, [r6]);
        if (!(r4)) {
          r4 = r8[12];
        }
        r25 = r4;
      }
      r6 = r8[16];
      r4 = r9.startedAt;
      r2 = void 0;
      r24 = Reflect.apply(r6, r2, [r4]);
      r4 = r9.completedAt;
      if (!(r4)) {
        r23 = r8[12];
      } else {
        r4 = r9.completedAt;
        r23 = Reflect.apply(r6, r2, [r4]);
      }
      r6 = r9.networkType;
      if (!(r6)) {
        r6 = r8[12];
      }
      r13 = r8[0];
      r7 = r8[1];
      r4 = r7[0];
      r4 = Reflect.apply(r13, r2, [r4]);
      r4 = r4.trimText;
      r0 = 30;
      r12 = Reflect.apply(r4, r2, [r6, r0]);
      if (!(r12)) {
        r22 = r8[12];
      } else {
        r11 = r12.replace;
        r6 = " ";
        r4 = new RegExp("\\s+", "g");
        r6 = Reflect.apply(r11, r12, [r4, r6]);
        r4 = r6.trim;
        r4 = Reflect.apply(r4, r6, []);
        if (!(r4)) {
          r4 = r8[12];
        }
        r22 = r4;
      }
      r21 = r9.expensive;
      r6 = r9.channelMode;
      r4 = r7[0];
      r4 = Reflect.apply(r13, r2, [r4]);
      r4 = r4.trimText;
      r1 = 20;
      r12 = Reflect.apply(r4, r2, [r6, r1]);
      if (!(r12)) {
        r20 = r8[12];
      } else {
        r11 = r12.replace;
        r6 = " ";
        r4 = new RegExp("\\s+", "g");
        r6 = Reflect.apply(r11, r12, [r4, r6]);
        r4 = r6.trim;
        r4 = Reflect.apply(r4, r6, []);
        if (!(r4)) {
          r4 = r8[12];
        }
        r20 = r4;
      }
      r19 = r9.deviceReachable;
      r3 = null;
      if (!(!(r19 == r3))) {
        r19 = r8[12];
      }
      r6 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r18 = r4.concat;
      r27 = " device_reachable=";
      r29 = " mode=";
      r31 = " expensive=";
      r33 = " type=";
      r35 = " completed=";
      r37 = " route_check_started=";
      r12 = "";
      r39 = r12;
      r38 = r25;
      r36 = r24;
      r34 = r23;
      r32 = r22;
      r30 = r21;
      r28 = r20;
      r26 = r19;
      r11 = Reflect.apply(r18, r39, [r38, r37, r36, r35, r34, r33, r32, r31, r30, r29, r28, r27, r26]);
      r4 = [];
      r4[0] = r11;
      r14 = r9.routes;
      r11 = r14.map;
      r5 = make31274(r5);
      r37 = Reflect.apply(r11, r14, [r5]);
      r36 = 1;
      r38 = r4;
      r0 = H.append(r38, r37, r36);
      r5 = r9.p2p;
      if (!(r5)) {
        r5 = [];
      } else {
        r15 = r10.devices;
        r14 = r9.deviceId;
        if (!(typeof r14 === "string")) {
          r18 = r8[12];
        } else {
          r11 = r15.get;
          r11 = Reflect.apply(r11, r15, [r14]);
          if (!(r11)) {
            r11 = r8[12];
          }
          r18 = r11;
        }
        r11 = r9.p2p;
        r14 = r11.path;
        r11 = r7[0];
        r11 = Reflect.apply(r13, r2, [r11]);
        r11 = r11.trimText;
        r16 = Reflect.apply(r11, r2, [r14, r1]);
        if (!(r16)) {
          r17 = r8[12];
        } else {
          r15 = r16.replace;
          r14 = " ";
          r11 = new RegExp("\\s+", "g");
          r14 = Reflect.apply(r15, r16, [r11, r14]);
          r11 = r14.trim;
          r11 = Reflect.apply(r11, r14, []);
          if (!(r11)) {
            r11 = r8[12];
          }
          r17 = r11;
        }
        r11 = r9.p2p;
        r14 = r11.reason;
        r11 = r7[0];
        r11 = Reflect.apply(r13, r2, [r11]);
        r11 = r11.trimText;
        r1 = 40;
        r19 = Reflect.apply(r11, r2, [r14, r1]);
        if (!(r19)) {
          r16 = r8[12];
        } else {
          r15 = r19.replace;
          r14 = " ";
          r11 = new RegExp("\\s+", "g");
          r14 = Reflect.apply(r15, r19, [r11, r14]);
          r11 = r14.trim;
          r11 = Reflect.apply(r11, r14, []);
          if (!(r11)) {
            r11 = r8[12];
          }
          r16 = r11;
        }
        r11 = H.globalValue("HermesInternal");
        r15 = r11.concat;
        r35 = " reason=";
        r37 = " p2p=";
        r39 = r12;
        r38 = r18;
        r36 = r17;
        r34 = r16;
        r14 = Reflect.apply(r15, r39, [r38, r37, r36, r35, r34]);
        r11 = [];
        r11[0] = r14;
        r5 = r11;
      }
      r38 = r4;
      r37 = r5;
      r36 = r0;
      r0 = H.append(r38, r37, r36);
      r5 = r9.tunnel;
      if (!(r5)) {
        r5 = [];
      } else {
        r15 = r10.devices;
        r14 = r9.deviceId;
        if (!(typeof r14 === "string")) {
          r11 = r8[12];
        } else {
          r10 = r15.get;
          r10 = Reflect.apply(r10, r15, [r14]);
          if (!(r10)) {
            r10 = r8[12];
          }
          r11 = r10;
        }
        r10 = r9.tunnel;
        r10 = r10.route;
        r9 = r9.tunnel;
        r9 = r9.relay;
        if (!(r9)) {
          r9 = r8[12];
        }
        r7 = r7[0];
        r7 = Reflect.apply(r13, r2, [r7]);
        r7 = r7.trimText;
        r1 = 80;
        r15 = Reflect.apply(r7, r2, [r9, r1]);
        if (!(r15)) {
          r9 = r8[12];
        } else {
          r14 = r15.replace;
          r13 = " ";
          r7 = new RegExp("\\s+", "g");
          r13 = Reflect.apply(r14, r15, [r7, r13]);
          r7 = r13.trim;
          r7 = Reflect.apply(r7, r13, []);
          if (!(r7)) {
            r7 = r8[12];
          }
          r9 = r7;
        }
        r6 = H.globalValue("HermesInternal");
        r8 = r6.concat;
        r35 = " region=";
        r37 = " tunnel=";
        r39 = r12;
        r38 = r11;
        r36 = r10;
        r34 = r9;
        r7 = Reflect.apply(r8, r39, [r38, r37, r36, r35, r34]);
        r6 = [];
        r6[0] = r7;
        r5 = r6;
      }
      r38 = r4;
      r37 = r5;
      r36 = r0;
      r0 = H.append(r38, r37, r36);
      return r4;
    }, env);
  }

  // F21720
  function make21720(env) {
    return H.capture(function fn21720(arg1) {
      const value = env[15];
      return value(arg1);
    }, env);
  }

  // F21721
  function make21721(env) {
    return H.capture(function fn21721(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = arg1;
            r18 = r19.length;
            r7 = 0;
            r17 = r7 < r18;
            r6 = 1;
            r8 = 2;
            r9 = 4;
            r10 = 3;
            r11 = 56319;
            r12 = 55296;
            r13 = 2048;
            r14 = 128;
            r2 = 0;
            r3 = 0;
            if (!r17) { block = 141; continue; }
          case 54:
            r18 = r19.charCodeAt;
            r18 = Reflect.apply(r18, r19, [r2]);
            r4 = r2;
            r5 = r3;
            if (r18 < r14) { block = 115; continue; }
            if (r18 < r13) { block = 106; continue; }
            if (!(r18 >= r12)) { block = 87; continue; }
            if (r18 <= r11) { block = 96; continue; }
          case 87:
            r0 = r5 + r10;
            r1 = r4;
            block = 122; continue;
          case 96:
            r0 = r5 + r9;
            r1 = r4 + r6;
            block = 122; continue;
          case 106:
            r0 = r5 + r8;
            r1 = r4;
            block = 122; continue;
          case 115:
            r0 = r5 + r6;
            r1 = r4;
          case 122:
            r2 = r1 + r6;
            r18 = r19.length;
            r3 = r0;
            r7 = r3;
            if (r2 < r18) { block = 54; continue; }
          case 141:
            r7 = r7 + r6;
            return r7;
        }
      }
    }, env);
  }

  // F31274
  function make31274(env) {
    return H.capture(function fn31274(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      r1 = env.p.p;
      r2 = env.p;
      r2 = r2[0];
      r4 = r2.devices;
      r2 = env;
      r2 = r2[0];
      r3 = r2.deviceId;
      if (!(typeof r3 === "string")) {
        r15 = r1[12];
      } else {
        r2 = r4.get;
        r2 = Reflect.apply(r2, r4, [r3]);
        if (!(r2)) {
          r2 = r1[12];
        }
        r15 = r2;
      }
      r2 = arg1;
      r14 = r2.route;
      r13 = r2.state;
      r12 = r2.latencyMs;
      r0 = null;
      if (!(!(r12 == r0))) {
        r12 = r1[12];
      }
      r11 = r2.reason;
      if (!(r11)) {
        r11 = r1[12];
      }
      r10 = r2.succeeded;
      if (!(!(r10 == r0))) {
        r10 = r1[12];
      }
      r9 = r2.attempted;
      if (!(!(r9 == r0))) {
        r9 = r1[12];
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r8 = r1.concat;
      r17 = "/";
      r19 = " ok=";
      r21 = " reason=";
      r23 = " ms=";
      r25 = " state=";
      r27 = " route=";
      r29 = "";
      r28 = r15;
      r26 = r14;
      r24 = r13;
      r22 = r12;
      r20 = r11;
      r18 = r10;
      r16 = r9;
      r1 = Reflect.apply(r8, r29, [r28, r27, r26, r25, r24, r23, r22, r21, r20, r19, r18, r17, r16]);
      return r1;
    }, env);
  }

  return make1191(void 0);
};
