// Metro 1197 · normalizeNotes
module.exports = function(H) {
  // F1198
  function make1198(env) {
    return H.capture(function module1197(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make9103(scope);
      const fn_normalizeNotes = make9104(scope);
      scope[5] = fn_normalizeNotes;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.UPDATE_HISTORY_LIMIT = void 0;
      exports.appendUpdateHistory = make9102(scope);
      exports.historyDate = make9100(void 0);
      exports.normalizeNotes = fn_normalizeNotes;
      exports.parseUpdateHistory = make9101(scope);
      exports.UPDATE_HISTORY_LIMIT = 8;
      scope[2] = 8;
      scope[3] = 2000;
      return void 0;
    }, env);
  }

  // F9100 · historyDate
  function make9100(env) {
    return H.capture(function historyDate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r5 = Reflect.apply(r2, r3, []);
      }
      r13 = arg1;
      r3 = globalThis;
      r2 = H.globalValue("Date");
      r4 = void 0;
      r14 = r4;
      r2 = Reflect.construct(r2, [r13]);
      r8 = H.isObject(r2) ? r2 : r4;
      r2 = H.globalValue("Date");
      r4 = void 0;
      r14 = r4;
      r13 = r5;
      r2 = Reflect.construct(r2, [r13]);
      r5 = r8.getMonth;
      r5 = Reflect.apply(r5, r8, []);
      r0 = 1;
      r7 = r5 + r0;
      r0 = 10;
      if (!(r7 < r0)) {
        r5 = H.globalValue("String");
        r9 = Reflect.apply(r5, r1, [r7]);
      } else {
        r5 = H.globalValue("HermesInternal");
        r6 = r5.concat;
        r5 = "0";
        r9 = Reflect.apply(r6, r5, [r7]);
      }
      r5 = r8.getDate;
      r10 = Reflect.apply(r5, r8, []);
      if (!(r10 < r0)) {
        r5 = H.globalValue("String");
        r5 = Reflect.apply(r5, r1, [r10]);
      } else {
        r6 = H.globalValue("HermesInternal");
        r7 = r6.concat;
        r6 = "0";
        r5 = Reflect.apply(r7, r6, [r10]);
      }
      r4 = H.isObject(r2) ? r2 : r4;
      r2 = H.globalValue("HermesInternal");
      r2 = r2.concat;
      r7 = "-";
      r6 = "";
      r5 = Reflect.apply(r2, r6, [r9, r7, r5]);
      r2 = r8.getFullYear;
      r9 = Reflect.apply(r2, r8, []);
      r2 = r4.getFullYear;
      r4 = Reflect.apply(r2, r4, []);
      r2 = r5;
      if (!(r9 === r4)) {
        r4 = r8.getFullYear;
        r4 = Reflect.apply(r4, r8, []);
        r3 = H.globalValue("HermesInternal");
        r3 = r3.concat;
        r2 = Reflect.apply(r3, r6, [r4, r7, r5]);
      }
      return r2;
    }, env);
  }

  // F9101 · parseUpdateHistory
  function make9101(env) {
    return H.capture(function parseUpdateHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r5 = arg1;
              r2 = void 0;
              r3 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              if (r5) { block = 31; continue; }
              r1 = [];
              return r1;
            case 31:
              handler = 539;
              r10 = globalThis;
              r4 = H.globalValue("JSON");
              r1 = r4.parse;
              r3 = Reflect.apply(r1, r4, [r5]);
              handler = -1;
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r1 = r3;
              r4 = Reflect.apply(r4, r5, [r1]);
              r1 = [];
              if (r4) { block = 77; continue; }
              return r1;
            case 77:
              handler = -1;
              r9 = r3;
              r4 = H.begin(r9);
              r8 = 0;
              r6 = "";
              r5 = "full";
              r3 = "ota";
            case 97:
              handler = -1;
              r17 = r9;
              step = H.next(r4); if (step) { r17 = step.value; } else { r4 = r17 = void 0; };
              r18 = r4;
              if (r18 === r2) { block = 528; continue; }
              handler = 521;
              r16 = r17;
              if (!r17) { block = 516; continue; }
              r17 = r16;
              if (!(typeof r17 === "object")) { block = 516; continue; }
              r17 = r16;
              r15 = r17;
              r17 = r17.kind;
              if (r17 === r3) { block = 163; continue; }
              r17 = r15;
              r18 = r17.kind;
              r17 = null;
              if (!(r18 === r5)) { block = 171; continue; }
            case 163:
              handler = 521;
              r18 = r15;
              r17 = r18.kind;
            case 171:
              handler = 521;
              r14 = r17;
              r17 = r15;
              r18 = r17.versionName;
              r17 = r6;
              if (!(typeof r18 === "string")) { block = 212; continue; }
              r18 = r15;
              r19 = r18.versionName;
              r18 = r19.trim;
              r17 = Reflect.apply(r18, r19, []);
            case 212:
              handler = 521;
              r13 = r17;
              r17 = r15;
              r18 = r17.buildNumber;
              r17 = r6;
              if (!(typeof r18 === "string")) { block = 253; continue; }
              r18 = r15;
              r19 = r18.buildNumber;
              r18 = r19.trim;
              r17 = Reflect.apply(r18, r19, []);
            case 253:
              handler = 521;
              r12 = r17;
              r17 = r15;
              r18 = r17.at;
              r17 = 0;
              if (!(typeof r18 === "number")) { block = 328; continue; }
              r20 = H.globalValue("Number");
              r19 = r20.isFinite;
              r18 = r15;
              r18 = r18.at;
              r18 = Reflect.apply(r19, r20, [r18]);
              r17 = 0;
              if (!r18) { block = 328; continue; }
              r18 = r15;
              r18 = r18.at;
              r18 = r18 > r8;
              r17 = 0;
              if (!r18) { block = 328; continue; }
              r18 = r15;
              r17 = r18.at;
            case 328:
              handler = 521;
              r11 = r17;
              r17 = r14;
              if (!r17) { block = 355; continue; }
              r17 = r13;
              if (!r17) { block = 355; continue; }
              r17 = r12;
              if (!r17) { block = 355; continue; }
              r17 = r11;
              if (r17) { block = 360; continue; }
            case 355:
              handler = 521;
              block = 97; continue;
            case 360:
              handler = 521;
              r18 = r1.push;
              r17 = {kind: null, versionName: null, buildNumber: null, otaId: null, at: null, notes: null};
              r19 = r14;
              r17.kind = r19;
              r19 = r13;
              r17.versionName = r19;
              r19 = r12;
              r17.buildNumber = r19;
              r19 = r15;
              r20 = r19.otaId;
              r19 = null;
              if (!(typeof r20 === "number")) { block = 473; continue; }
              r22 = H.globalValue("Number");
              r21 = r22.isSafeInteger;
              r20 = r15;
              r20 = r20.otaId;
              r20 = Reflect.apply(r21, r22, [r20]);
              r19 = null;
              if (!r20) { block = 473; continue; }
              r20 = r15;
              r20 = r20.otaId;
              r20 = r20 > r8;
              r19 = null;
              if (!r20) { block = 473; continue; }
              r20 = r15;
              r19 = r20.otaId;
            case 473:
              handler = 521;
              r17.otaId = r19;
              r19 = r11;
              r17.at = r19;
              r20 = r0[5];
              r19 = r15;
              r19 = r19.notes;
              r19 = Reflect.apply(r20, r2, [r19]);
              r17.notes = r19;
              r17 = Reflect.apply(r18, r1, [r17]);
              block = 97; continue;
            case 516:
              handler = 521;
              block = 97; continue;
            case 521:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 528:
              handler = -1;
              r0 = r0[4];
              r0 = Reflect.apply(r0, r2, [r1]);
              return r0;
            case 539:
              handler = -1;
              r0 = caught;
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

  // F9102 · appendUpdateHistory
  function make9102(env) {
    return H.capture(function appendUpdateHistory(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(null);
      r6 = arg1;
      r3 = arg2;
      r2[0] = r3;
      r5 = r6.find;
      r4 = make21783(r2);
      r7 = Reflect.apply(r5, r6, [r4]);
      r5 = {};
      r9 = r5;
      r8 = r3;
      r4 = H.spread(r9, r8);
      r4 = r3.notes;
      r0 = null;
      if (!(!(r4 == r0))) {
        r1 = r7 == r0;
        r3 = void 0;
        if (!(r1)) {
          r3 = r7.notes;
        }
        r4 = r3;
      }
      if (!(!(r4 == r0))) {
        r4 = null;
      }
      r3 = env;
      H.own(r5, "notes", r4);
      r3 = r3[4];
      r4 = r6.filter;
      r2 = make21784(r2);
      r4 = Reflect.apply(r4, r6, [r2]);
      r2 = r4.concat;
      r2 = Reflect.apply(r2, r4, [r5]);
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F9103 · sortAndTrim
  function make9103(env) {
    return H.capture(function sortAndTrim(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r2 = arg1;
              r4 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r11 = r1;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r1 = r2.slice;
              r7 = Reflect.apply(r1, r2, []);
              r2 = r7.sort;
              r1 = make21785(r4);
              r7 = Reflect.apply(r2, r7, [r1]);
              r1 = r7;
              r2 = H.begin(r1);
            case 67:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 164; continue; }
              handler = 157;
              r5 = r7;
              r8 = r3.has;
              r7 = r7.buildNumber;
              r7 = Reflect.apply(r8, r3, [r7]);
              if (r7) { block = 155; continue; }
              r9 = r3.add;
              r8 = r5;
              r7 = r8.buildNumber;
              r7 = Reflect.apply(r9, r3, [r7]);
              r7 = r0.push;
              r7 = Reflect.apply(r7, r0, [r8]);
              r8 = r0.length;
              r7 = r6[2];
              if (r8 >= r7) { block = 147; continue; }
              block = 67; continue;
            case 147:
              handler = -1;
              r7 = r2;
              H.close(r7, false);
              block = 164; continue;
            case 155:
              handler = 157;
              block = 67; continue;
            case 157:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 164:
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

  // F9104 · normalizeNotes
  function make9104(env) {
    return H.capture(function normalizeNotes(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_toReleaseNotes = value4.toReleaseNotes;
      const value5 = env[3];
      return get_toReleaseNotes(arg1, value5);
    }, env);
  }

  // F21783
  function make21783(env) {
    return H.capture(function fn21783(arg1) {
      const get_buildNumber = arg1.buildNumber;
      const value = env[0];
      const get_buildNumber2 = value.buildNumber;
      return get_buildNumber === get_buildNumber2;
    }, env);
  }

  // F21784
  function make21784(env) {
    return H.capture(function fn21784(arg1) {
      const get_buildNumber = arg1.buildNumber;
      const value = env[0];
      const get_buildNumber2 = value.buildNumber;
      return get_buildNumber !== get_buildNumber2;
    }, env);
  }

  // F21785
  function make21785(env) {
    return H.capture(function fn21785(arg1, arg2) {
      const get_at = arg2.at;
      const get_at2 = arg1.at;
      return get_at - get_at2;
    }, env);
  }

  return make1198(void 0);
};
