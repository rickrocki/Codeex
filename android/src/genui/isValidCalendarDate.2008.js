// Metro 2008 · isValidCalendarDate
module.exports = function(H) {
  // F2009
  function make2009(env) {
    return H.capture(function module2008(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_isValidCalendarDate = make14185(scope);
      scope[3] = fn_isValidCalendarDate;
      scope[4] = make14189(scope);
      const fn_rangeFromValue = make14191(scope);
      scope[5] = fn_rangeFromValue;
      const fn_parseDateValue = make14193(scope);
      scope[6] = fn_parseDateValue;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DATE_YEAR_MAX = void 0;
      exports.DATE_YEAR_MIN = void 0;
      exports.checkDateValue = make14195(scope);
      exports.checkRange = make14194(void 0);
      exports.compareDates = make14188(void 0);
      exports.daysInMonth = make14184(void 0);
      exports.formatISODate = make14187(void 0);
      exports.formatRange = make14192(void 0);
      exports.isValidCalendarDate = fn_isValidCalendarDate;
      exports.parseDateValue = fn_parseDateValue;
      exports.parseISODate = make14186(scope);
      exports.rangeFromValue = fn_rangeFromValue;
      exports.shiftDatePart = make14190(scope);
      exports.DATE_YEAR_MIN = 1900;
      scope[0] = 1900;
      exports.DATE_YEAR_MAX = 2999;
      scope[1] = 2999;
      const value2 = new RegExp("^(\\d{4})-(\\d{2})-(\\d{2})$", "");
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F14184 · daysInMonth
  function make14184(env) {
    return H.capture(function daysInMonth(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg2;
      r5 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isInteger;
      r5 = Reflect.apply(r5, r6, [r4]);
      if (r5) {
        r0 = 1;
        if (!(r4 < r0)) {
          r0 = 12;
          if (!(r4 > r0)) {
            r0 = 2;
            if (!(r4 === r0)) {
              r0 = 4;
              if (!(r4 === r0)) {
                r0 = 6;
                if (!(r4 === r0)) {
                  r0 = 9;
                  if (!(r4 === r0)) {
                    r0 = 11;
                    if (!(r4 === r0)) {
                      r0 = 31;
                      return r0;
                    }
                  }
                }
              }
              r0 = 30;
              return r0;
            }
            r4 = arg1;
            r0 = 4;
            r0 = r4 % r0;
            r1 = 0;
            r2 = r0 === r1;
            if (!(!(r0 === r1))) {
              r0 = 100;
              r0 = r4 % r0;
              r2 = r0 !== r1;
            }
            if (!(r2)) {
              r0 = 400;
              r0 = r4 % r0;
              r2 = r0 === r1;
            }
            r0 = 28;
            if (r2) {
              r0 = 29;
            }
            return r0;
          }
        }
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F14185 · isValidCalendarDate
  function make14185(env) {
    return H.capture(function isValidCalendarDate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r10 = globalThis;
            r9 = H.globalValue("Number");
            r7 = r9.isInteger;
            r7 = Reflect.apply(r7, r9, [r8]);
            if (!r7) { block = 71; continue; }
            r9 = arg2;
            r11 = H.globalValue("Number");
            r7 = r11.isInteger;
            r7 = Reflect.apply(r7, r11, [r9]);
            if (!r7) { block = 71; continue; }
            r7 = arg3;
            r12 = H.globalValue("Number");
            r11 = r12.isInteger;
            r11 = Reflect.apply(r11, r12, [r7]);
            if (r11) { block = 75; continue; }
          case 71:
            r5 = false;
            return r5;
          case 75:
            r11 = env;
            r5 = r11[0];
            if (r8 < r5) { block = 280; continue; }
            r5 = r11[1];
            if (r8 > r5) { block = 280; continue; }
            r3 = 1;
            if (r9 < r3) { block = 276; continue; }
            r0 = 12;
            if (r9 > r0) { block = 276; continue; }
            r5 = r7 >= r3;
            if (!r5) { block = 274; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isInteger;
            r10 = Reflect.apply(r10, r11, [r9]);
            r2 = 0;
            r1 = 0;
            if (!r10) { block = 270; continue; }
            r4 = r9 < r3;
            r1 = 0;
            if (r4) { block = 270; continue; }
            r4 = r9 > r0;
            r1 = 0;
            if (r4) { block = 270; continue; }
            r0 = 2;
            if (r9 === r0) { block = 215; continue; }
            r0 = 4;
            if (r9 === r0) { block = 210; continue; }
            r0 = 6;
            if (r9 === r0) { block = 210; continue; }
            r0 = 9;
            if (r9 === r0) { block = 210; continue; }
            r1 = 31;
            r0 = 11;
            if (!(r9 === r0)) { block = 270; continue; }
          case 210:
            r1 = 30;
            block = 270; continue;
          case 215:
            r0 = 4;
            r0 = r8 % r0;
            r4 = r0 === r2;
            if (!(r0 === r2)) { block = 241; continue; }
            r0 = 100;
            r0 = r8 % r0;
            r4 = r0 !== r2;
          case 241:
            if (r4) { block = 258; continue; }
            r0 = 400;
            r0 = r8 % r0;
            r4 = r0 === r2;
          case 258:
            r0 = 28;
            if (!r4) { block = 267; continue; }
            r0 = 29;
          case 267:
            r1 = r0;
          case 270:
            r5 = r7 <= r1;
          case 274:
            return r5;
          case 276:
            r5 = false;
            return r5;
          case 280:
            r5 = false;
            return r5;
        }
      }
    }, env);
  }

  // F14186 · parseISODate
  function make14186(env) {
    return H.capture(function parseISODate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (!(!(typeof r5 === "string"))) {
        r1 = env;
        r4 = r1[2];
        r3 = r4.exec;
        r2 = r5.trim;
        r2 = Reflect.apply(r2, r5, []);
        r2 = Reflect.apply(r3, r4, [r2]);
        if (!(r2)) {
          r0 = null;
          return r0;
        }
        r5 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r2[1];
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r3]);
        r6 = H.globalValue("Number");
        r3 = r2[2];
        r3 = Reflect.apply(r6, r0, [r3]);
        r5 = H.globalValue("Number");
        r2 = r2[3];
        r2 = Reflect.apply(r5, r0, [r2]);
        r1 = r1[3];
        r0 = Reflect.apply(r1, r0, [r4, r3, r2]);
        if (!(r0)) {
          r0 = null;
          return r0;
        }
        r1 = {year: null, month: null, day: null};
        r1.year = r4;
        r1.month = r3;
        r1.day = r2;
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F14187 · formatISODate
  function make14187(env) {
    return H.capture(function formatISODate(arg1) {
      const get_year = arg1.year;
      const global_String = H.globalValue("String");
      const value = global_String(get_year);
      const get_padStart = value.padStart;
      const value2 = Reflect.apply(get_padStart, value, [4, "0"]);
      const get_month = arg1.month;
      const global_String2 = H.globalValue("String");
      const value3 = global_String2(get_month);
      const get_padStart2 = value3.padStart;
      const value4 = Reflect.apply(get_padStart2, value3, [2, "0"]);
      const get_day = arg1.day;
      const global_String3 = H.globalValue("String");
      const value5 = global_String3(get_day);
      const get_padStart3 = value5.padStart;
      const value6 = Reflect.apply(get_padStart3, value5, [2, "0"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value2, "-", value4, "-", value6]);
    }, env);
  }

  // F14188 · compareDates
  function make14188(env) {
    return H.capture(function compareDates(arg1, arg2) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r0 = arg2;
      r3 = r1.year;
      r2 = r0.year;
      if (!(!(r3 === r2))) {
        r3 = r1.month;
        r2 = r0.month;
        if (!(!(r3 === r2))) {
          r3 = r1.day;
          r2 = r0.day;
          r2 = r3 - r2;
          return r2;
        }
        r3 = r1.month;
        r2 = r0.month;
        r2 = r3 - r2;
        return r2;
      }
      r1 = r1.year;
      r0 = r0.year;
      r0 = r1 - r0;
      return r0;
    }, env);
  }

  // F14189 · serialOf
  function make14189(env) {
    return H.capture(function serialOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r25 = arg1;
            r26 = env;
            r21 = r26[0];
            r26 = r25.year;
            r23 = r21 < r26;
            r4 = 0;
            r7 = 1;
            r14 = 366;
            r5 = 365;
            r8 = 400;
            r9 = 100;
            r10 = 4;
            r1 = 0;
            r6 = 0;
            if (!r23) { block = 123; continue; }
          case 56:
            r2 = r21 % r10;
            r22 = r2 === r4;
            r23 = r21;
            r11 = r1;
            if (!(r2 === r4)) { block = 82; continue; }
            r2 = r23 % r9;
            r22 = r2 !== r4;
          case 82:
            if (r22) { block = 93; continue; }
            r2 = r23 % r8;
            r22 = r2 === r4;
          case 93:
            r2 = r5;
            if (!r22) { block = 102; continue; }
            r2 = r14;
          case 102:
            r1 = r11 + r2;
            r21 = r23 + r7;
            r26 = r25.year;
            r6 = r1;
            if (r21 < r26) { block = 56; continue; }
          case 123:
            r26 = r25.month;
            r21 = r7 < r26;
            r15 = 29;
            r16 = 28;
            r17 = 30;
            r19 = 11;
            r18 = 31;
            r20 = 9;
            r11 = 6;
            r2 = 2;
            r14 = 12;
            r27 = globalThis;
            r1 = r6;
            r5 = r7;
            r6 = r1;
            if (!r21) { block = 318; continue; }
          case 177:
            r26 = r25.year;
            r29 = H.globalValue("Number");
            r28 = r29.isInteger;
            r28 = Reflect.apply(r28, r29, [r5]);
            r13 = r5;
            r12 = r1;
            r0 = 0;
            if (!r28) { block = 294; continue; }
            r0 = 0;
            if (r13 < r7) { block = 294; continue; }
            r0 = 0;
            if (r14 < r13) { block = 294; continue; }
            if (r13 === r2) { block = 251; continue; }
            if (r13 === r10) { block = 246; continue; }
            if (r13 === r11) { block = 246; continue; }
            if (r13 === r20) { block = 246; continue; }
            r0 = r18;
            if (!(r13 === r19)) { block = 294; continue; }
          case 246:
            r0 = r17;
            block = 294; continue;
          case 251:
            r3 = r26 % r10;
            r21 = r3 === r4;
            if (!(r3 === r4)) { block = 271; continue; }
            r3 = r26 % r9;
            r21 = r3 !== r4;
          case 271:
            if (r21) { block = 282; continue; }
            r3 = r26 % r8;
            r21 = r3 === r4;
          case 282:
            r3 = r16;
            if (!r21) { block = 291; continue; }
            r3 = r15;
          case 291:
            r0 = r3;
          case 294:
            r1 = r12 + r0;
            r5 = r13 + r7;
            r26 = r25.month;
            r6 = r1;
            if (r5 < r26) { block = 177; continue; }
          case 318:
            r25 = r25.day;
            r25 = r6 + r25;
            return r25;
        }
      }
    }, env);
  }

  // F14190 · shiftDatePart
  function make14190(env) {
    return H.capture(function shiftDatePart(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r22 = env;
            r24 = arg1;
            r25 = arg2;
            r29 = arg3;
            r23 = "year";
            if (r25 === r23) { block = 877; continue; }
            r23 = "month";
            if (r25 === r23) { block = 570; continue; }
            r31 = globalThis;
            r27 = H.globalValue("Math");
            r26 = r27.max;
            r23 = r22[4];
            r25 = {year: null, month: 1, day: 1};
            r17 = r22[0];
            r25.year = r17;
            r20 = void 0;
            r25 = Reflect.apply(r23, r20, [r25]);
            r32 = H.globalValue("Math");
            r30 = r32.min;
            r28 = {year: null, month: 12, day: 31};
            r19 = r22[1];
            r28.year = r19;
            r28 = Reflect.apply(r23, r20, [r28]);
            r23 = Reflect.apply(r23, r20, [r24]);
            r23 = r23 + r29;
            r23 = Reflect.apply(r30, r32, [r28, r23]);
            r25 = Reflect.apply(r26, r27, [r25, r23]);
            r5 = 1;
            r9 = 366;
            r6 = 365;
            r4 = 0;
            r8 = 400;
            r0 = 100;
            r10 = 4;
            r20 = r17;
            r23 = r25;
            r21 = r20;
            if (!(r21 < r19)) { block = 247; continue; }
          case 169:
            r2 = r20 % r10;
            r17 = r2 === r4;
            r19 = r20;
            r26 = r25;
            if (!(r2 === r4)) { block = 195; continue; }
            r2 = r19 % r0;
            r17 = r2 !== r4;
          case 195:
            if (r17) { block = 206; continue; }
            r2 = r19 % r8;
            r17 = r2 === r4;
          case 206:
            r2 = r6;
            if (!r17) { block = 215; continue; }
            r2 = r9;
          case 215:
            r21 = r19;
            r23 = r26;
            if (r23 <= r2) { block = 247; continue; }
            r25 = r26 - r2;
            r20 = r19 + r5;
            r19 = r22[1];
            r23 = r25;
            r21 = r20;
            if (r21 < r19) { block = 169; continue; }
          case 247:
            r12 = 12;
            r9 = 29;
            r6 = 28;
            r8 = r21 % r8;
            r20 = r8 === r4;
            r0 = r21 % r0;
            r17 = r0 !== r4;
            r8 = r21 % r10;
            r19 = r8 === r4;
            r2 = 30;
            r16 = 11;
            r11 = 31;
            r15 = 9;
            r14 = 6;
            r13 = 2;
            r3 = r5;
          case 301:
            r26 = H.globalValue("Number");
            r25 = r26.isInteger;
            r26 = Reflect.apply(r25, r26, [r3]);
            r7 = r3;
            r25 = r23;
            r1 = 0;
            if (!r26) { block = 397; continue; }
            r1 = 0;
            if (r7 < r5) { block = 397; continue; }
            r1 = 0;
            if (r12 < r7) { block = 397; continue; }
            if (r7 === r13) { block = 369; continue; }
            if (r7 === r10) { block = 364; continue; }
            if (r7 === r14) { block = 364; continue; }
            if (r7 === r15) { block = 364; continue; }
            r1 = r11;
            if (!(r7 === r16)) { block = 397; continue; }
          case 364:
            r1 = r2;
            block = 397; continue;
          case 369:
            r18 = r19;
            if (!(r8 === r4)) { block = 379; continue; }
            r18 = r17;
          case 379:
            if (r18) { block = 385; continue; }
            r18 = r20;
          case 385:
            r0 = r6;
            if (!r18) { block = 394; continue; }
            r0 = r9;
          case 394:
            r1 = r0;
          case 397:
            r0 = r7;
            r30 = r25;
            if (r30 <= r1) { block = 425; continue; }
            r23 = r25 - r1;
            r3 = r7 + r5;
            r30 = r23;
            r0 = r3;
            if (r0 < r12) { block = 301; continue; }
          case 425:
            r23 = {year: null, month: null, day: null};
            r23.year = r21;
            r23.month = r0;
            r27 = H.globalValue("Math");
            r26 = r27.max;
            r28 = H.globalValue("Math");
            r25 = r28.min;
            r32 = H.globalValue("Number");
            r31 = r32.isInteger;
            r31 = Reflect.apply(r31, r32, [r0]);
            r3 = r0;
            r0 = 0;
            if (!r31) { block = 552; continue; }
            r0 = 0;
            if (r3 < r5) { block = 552; continue; }
            r0 = 0;
            if (r12 < r3) { block = 552; continue; }
            if (r3 === r13) { block = 530; continue; }
            if (r3 === r10) { block = 525; continue; }
            if (r3 === r14) { block = 525; continue; }
            if (r3 === r15) { block = 525; continue; }
            r0 = r11;
            if (!(r3 === r16)) { block = 552; continue; }
          case 525:
            r0 = r2;
            block = 552; continue;
          case 530:
            if (!(r8 === r4)) { block = 537; continue; }
            r19 = r17;
          case 537:
            if (r19) { block = 543; continue; }
            r19 = r20;
          case 543:
            if (!r19) { block = 549; continue; }
            r6 = r9;
          case 549:
            r0 = r6;
          case 552:
            r25 = Reflect.apply(r25, r28, [r0, r30]);
            r25 = Reflect.apply(r26, r27, [r5, r25]);
            r23.day = r25;
            return r23;
          case 570:
            r23 = r24.year;
            r19 = r22[0];
            r5 = r23 - r19;
            r23 = r24.month;
            r4 = 1;
            r0 = r23 - r4;
            r8 = 12;
            r5 = r5 * r8;
            r5 = r5 + r0;
            r28 = r5 + r29;
            r30 = globalThis;
            r26 = H.globalValue("Math");
            r25 = r26.max;
            r27 = H.globalValue("Math");
            r23 = r27.min;
            r20 = r22[1];
            r9 = 11;
            r5 = r20 - r19;
            r5 = r5 * r8;
            r5 = r5 + r9;
            r23 = Reflect.apply(r23, r27, [r5, r28]);
            r6 = 0;
            r23 = Reflect.apply(r25, r26, [r6, r23]);
            r26 = H.globalValue("Math");
            r25 = r26.floor;
            r5 = r23 / r8;
            r25 = Reflect.apply(r25, r26, [r5]);
            r28 = r19 + r25;
            r5 = r23 % r8;
            r0 = r5 + r4;
            r23 = {year: null, month: null, day: null};
            r23.year = r28;
            r23.month = r0;
            r27 = H.globalValue("Math");
            r26 = r27.min;
            r25 = r24.day;
            r31 = H.globalValue("Number");
            r30 = r31.isInteger;
            r30 = Reflect.apply(r30, r31, [r0]);
            r5 = 0;
            if (!r30) { block = 865; continue; }
            r5 = 0;
            if (r0 < r4) { block = 865; continue; }
            r5 = 0;
            if (r8 < r0) { block = 865; continue; }
            r8 = 2;
            if (r0 === r8) { block = 810; continue; }
            r8 = 4;
            if (r0 === r8) { block = 805; continue; }
            r8 = 6;
            if (r0 === r8) { block = 805; continue; }
            r8 = 9;
            if (r0 === r8) { block = 805; continue; }
            r5 = 31;
            if (!(r0 === r9)) { block = 865; continue; }
          case 805:
            r5 = 30;
            block = 865; continue;
          case 810:
            r0 = 4;
            r0 = r28 % r0;
            r19 = r0 === r6;
            if (!(r0 === r6)) { block = 836; continue; }
            r0 = 100;
            r0 = r28 % r0;
            r19 = r0 !== r6;
          case 836:
            if (r19) { block = 853; continue; }
            r0 = 400;
            r0 = r28 % r0;
            r19 = r0 === r6;
          case 853:
            r0 = 28;
            if (!r19) { block = 862; continue; }
            r0 = 29;
          case 862:
            r5 = r0;
          case 865:
            r25 = Reflect.apply(r26, r27, [r25, r5]);
            r23.day = r25;
            return r23;
          case 877:
            r28 = globalThis;
            r25 = H.globalValue("Math");
            r23 = r25.max;
            r19 = r22[0];
            r27 = H.globalValue("Math");
            r26 = r27.min;
            r20 = r22[1];
            r22 = r24.year;
            r22 = r22 + r29;
            r22 = Reflect.apply(r26, r27, [r20, r22]);
            r25 = Reflect.apply(r23, r25, [r19, r22]);
            r26 = H.globalValue("Math");
            r23 = r26.min;
            r22 = r24.day;
            r27 = r24.month;
            r29 = H.globalValue("Number");
            r28 = r29.isInteger;
            r28 = Reflect.apply(r28, r29, [r27]);
            r6 = 0;
            r5 = 0;
            if (!r28) { block = 1103; continue; }
            r0 = 1;
            r19 = r27 < r0;
            r5 = 0;
            if (r19) { block = 1103; continue; }
            r0 = 12;
            r19 = r27 > r0;
            r5 = 0;
            if (r19) { block = 1103; continue; }
            r0 = 2;
            if (r27 === r0) { block = 1048; continue; }
            r0 = 4;
            if (r27 === r0) { block = 1043; continue; }
            r0 = 6;
            if (r27 === r0) { block = 1043; continue; }
            r0 = 9;
            if (r27 === r0) { block = 1043; continue; }
            r5 = 31;
            r0 = 11;
            if (!(r27 === r0)) { block = 1103; continue; }
          case 1043:
            r5 = 30;
            block = 1103; continue;
          case 1048:
            r0 = 4;
            r0 = r25 % r0;
            r19 = r0 === r6;
            if (!(r0 === r6)) { block = 1074; continue; }
            r0 = 100;
            r0 = r25 % r0;
            r19 = r0 !== r6;
          case 1074:
            if (r19) { block = 1091; continue; }
            r0 = 400;
            r0 = r25 % r0;
            r19 = r0 === r6;
          case 1091:
            r0 = 28;
            if (!r19) { block = 1100; continue; }
            r0 = 29;
          case 1100:
            r5 = r0;
          case 1103:
            r23 = Reflect.apply(r23, r26, [r22, r5]);
            r22 = {year: null, month: null, day: null};
            r22.year = r25;
            r24 = r24.month;
            r22.month = r24;
            r22.day = r23;
            return r22;
        }
      }
    }, env);
  }

  // F14191 · rangeFromValue
  function make14191(env) {
    return H.capture(function rangeFromValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arg1;
      if (!(!(typeof r5 === "string"))) {
        r4 = r5.split;
        r3 = "/";
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.length;
        r0 = 2;
        if (!(!(r3 === r0))) {
          r5 = env;
          r9 = r4[0];
          r6 = null;
          if (!(!(typeof r9 === "string"))) {
            r8 = r5[2];
            r7 = r8.exec;
            r3 = r9.trim;
            r3 = Reflect.apply(r3, r9, []);
            r3 = Reflect.apply(r7, r8, [r3]);
            r6 = null;
            if (r3) {
              r7 = globalThis;
              r9 = H.globalValue("Number");
              r8 = r3[1];
              r1 = void 0;
              r9 = Reflect.apply(r9, r1, [r8]);
              r10 = H.globalValue("Number");
              r8 = r3[2];
              r8 = Reflect.apply(r10, r1, [r8]);
              r7 = H.globalValue("Number");
              r3 = r3[3];
              r7 = Reflect.apply(r7, r1, [r3]);
              r3 = r5[3];
              r1 = Reflect.apply(r3, r1, [r9, r8, r7]);
              r6 = null;
              if (r1) {
                r3 = {year: null, month: null, day: null};
                r3.year = r9;
                r3.month = r8;
                r3.day = r7;
                r6 = r3;
              }
            }
          }
          r3 = {start: null, end: null};
          r3.start = r6;
          r9 = r4[1];
          r4 = null;
          if (!(!(typeof r9 === "string"))) {
            r8 = r5[2];
            r7 = r8.exec;
            r6 = r9.trim;
            r6 = Reflect.apply(r6, r9, []);
            r6 = Reflect.apply(r7, r8, [r6]);
            r4 = null;
            if (r6) {
              r9 = globalThis;
              r8 = H.globalValue("Number");
              r7 = r6[1];
              r1 = void 0;
              r8 = Reflect.apply(r8, r1, [r7]);
              r10 = H.globalValue("Number");
              r7 = r6[2];
              r7 = Reflect.apply(r10, r1, [r7]);
              r9 = H.globalValue("Number");
              r6 = r6[3];
              r6 = Reflect.apply(r9, r1, [r6]);
              r5 = r5[3];
              r1 = Reflect.apply(r5, r1, [r8, r7, r6]);
              r4 = null;
              if (r1) {
                r5 = {year: null, month: null, day: null};
                r5.year = r8;
                r5.month = r7;
                r5.day = r6;
                r4 = r5;
              }
            }
          }
          r3.end = r4;
          return r3;
        }
        r3 = {start: null, end: null};
        return r3;
      }
      r3 = {start: null, end: null};
      return r3;
    }, env);
  }

  // F14192 · formatRange
  function make14192(env) {
    return H.capture(function formatRange(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 12; continue; }
            r4 = arg2;
            if (r4) { block = 18; continue; }
          case 12:
            r3 = "";
            return r3;
          case 18:
            r7 = r5.year;
            r3 = globalThis;
            r6 = H.globalValue("String");
            r2 = void 0;
            r7 = Reflect.apply(r6, r2, [r7]);
            r6 = r7.padStart;
            r11 = "0";
            r1 = 4;
            r9 = Reflect.apply(r6, r7, [r1, r11]);
            r7 = r5.month;
            r6 = H.globalValue("String");
            r7 = Reflect.apply(r6, r2, [r7]);
            r6 = r7.padStart;
            r0 = 2;
            r14 = Reflect.apply(r6, r7, [r0, r11]);
            r6 = r5.day;
            r5 = H.globalValue("String");
            r6 = Reflect.apply(r5, r2, [r6]);
            r5 = r6.padStart;
            r12 = Reflect.apply(r5, r6, [r0, r11]);
            r5 = H.globalValue("HermesInternal");
            r5 = r5.concat;
            r10 = "-";
            r7 = "";
            r17 = r7;
            r16 = r9;
            r15 = r10;
            r13 = r10;
            r6 = Reflect.apply(r5, r17, [r16, r15, r14, r13, r12]);
            r8 = r4.year;
            r5 = H.globalValue("String");
            r8 = Reflect.apply(r5, r2, [r8]);
            r5 = r8.padStart;
            r9 = Reflect.apply(r5, r8, [r1, r11]);
            r8 = r4.month;
            r5 = H.globalValue("String");
            r8 = Reflect.apply(r5, r2, [r8]);
            r5 = r8.padStart;
            r14 = Reflect.apply(r5, r8, [r0, r11]);
            r5 = r4.day;
            r4 = H.globalValue("String");
            r5 = Reflect.apply(r4, r2, [r5]);
            r4 = r5.padStart;
            r12 = Reflect.apply(r4, r5, [r0, r11]);
            r4 = H.globalValue("HermesInternal");
            r4 = r4.concat;
            r17 = r7;
            r16 = r9;
            r15 = r10;
            r5 = Reflect.apply(r4, r17, [r16, r15, r14, r13, r12]);
            r3 = H.globalValue("HermesInternal");
            r4 = r3.concat;
            r3 = "/";
            r3 = Reflect.apply(r4, r7, [r6, r3, r5]);
            return r3;
        }
      }
    }, env);
  }

  // F14193 · parseDateValue
  function make14193(env) {
    return H.capture(function parseDateValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r3 = void 0;
            r1 = r6 === r3;
            if (r1) { block = 18; continue; }
            r2 = null;
            r1 = r6 === r2;
          case 18:
            if (r1) { block = 54; continue; }
            r2 = typeof r6 === "string";
            if (!(typeof r6 === "string")) { block = 51; continue; }
            r5 = r6.trim;
            r7 = Reflect.apply(r5, r6, []);
            r5 = "";
            r2 = r7 === r5;
          case 51:
            r1 = r2;
          case 54:
            if (r1) { block = 385; continue; }
            r5 = env;
            r8 = arg2;
            r7 = "range";
            if (r8 === r7) { block = 230; continue; }
            r8 = null;
            if (!(typeof r6 === "string")) { block = 203; continue; }
            r10 = r5[2];
            r9 = r10.exec;
            r7 = r6.trim;
            r7 = Reflect.apply(r7, r6, []);
            r7 = Reflect.apply(r9, r10, [r7]);
            r8 = null;
            if (!r7) { block = 203; continue; }
            r9 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r7[1];
            r11 = Reflect.apply(r11, r3, [r10]);
            r12 = H.globalValue("Number");
            r10 = r7[2];
            r10 = Reflect.apply(r12, r3, [r10]);
            r9 = H.globalValue("Number");
            r7 = r7[3];
            r9 = Reflect.apply(r9, r3, [r7]);
            r7 = r5[3];
            r1 = Reflect.apply(r7, r3, [r11, r10, r9]);
            r8 = null;
            if (!r1) { block = 203; continue; }
            r7 = {year: null, month: null, day: null};
            r7.year = r11;
            r7.month = r10;
            r7.day = r9;
            r8 = r7;
          case 203:
            if (r8) { block = 218; continue; }
            r7 = {ok: false};
            return r7;
          case 218:
            r7 = {ok: true, start: null, end: null};
            r7.start = r8;
            return r7;
          case 230:
            r5 = r5[5];
            r5 = Reflect.apply(r5, r3, [r6]);
            r7 = r5.start;
            r6 = r5.end;
            if (!r7) { block = 255; continue; }
            if (r6) { block = 267; continue; }
          case 255:
            r5 = {ok: false};
            return r5;
          case 267:
            r8 = r7.year;
            r5 = r6.year;
            if (!(r8 === r5)) { block = 335; continue; }
            r8 = r7.month;
            r5 = r6.month;
            if (!(r8 === r5)) { block = 317; continue; }
            r8 = r7.day;
            r5 = r6.day;
            r5 = r8 - r5;
            block = 351; continue;
          case 317:
            r9 = r7.month;
            r8 = r6.month;
            r5 = r9 - r8;
            block = 351; continue;
          case 335:
            r9 = r7.year;
            r8 = r6.year;
            r5 = r9 - r8;
          case 351:
            r0 = 0;
            if (r5 > r0) { block = 373; continue; }
            r5 = {ok: true, start: null, end: null};
            r5.start = r7;
            r5.end = r6;
            return r5;
          case 373:
            r5 = {ok: false};
            return r5;
          case 385:
            r5 = {ok: true, start: null, end: null};
            return r5;
        }
      }
    }, env);
  }

  // F14194 · checkRange
  function make14194(env) {
    return H.capture(function checkRange(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (r4) { block = 10; continue; }
            r1 = null;
            return r1;
          case 10:
            r3 = arg2;
            if (!r3) { block = 106; continue; }
            r5 = r4.year;
            r2 = r3.year;
            if (!(r5 === r2)) { block = 84; continue; }
            r5 = r4.month;
            r2 = r3.month;
            if (!(r5 === r2)) { block = 66; continue; }
            r5 = r4.day;
            r2 = r3.day;
            r2 = r5 - r2;
            block = 100; continue;
          case 66:
            r6 = r4.month;
            r5 = r3.month;
            r2 = r6 - r5;
            block = 100; continue;
          case 84:
            r5 = r4.year;
            r3 = r3.year;
            r2 = r5 - r3;
          case 100:
            r0 = 0;
            if (r2 < r0) { block = 214; continue; }
          case 106:
            r3 = arg3;
            if (!r3) { block = 202; continue; }
            r5 = r4.year;
            r2 = r3.year;
            if (!(r5 === r2)) { block = 180; continue; }
            r5 = r4.month;
            r2 = r3.month;
            if (!(r5 === r2)) { block = 162; continue; }
            r5 = r4.day;
            r2 = r3.day;
            r2 = r5 - r2;
            block = 196; continue;
          case 162:
            r6 = r4.month;
            r5 = r3.month;
            r2 = r6 - r5;
            block = 196; continue;
          case 180:
            r4 = r4.year;
            r3 = r3.year;
            r2 = r4 - r3;
          case 196:
            r0 = 0;
            if (r2 > r0) { block = 206; continue; }
          case 202:
            r1 = null;
            return r1;
          case 206:
            r2 = "outOfRange";
            return r2;
          case 214:
            r2 = "outOfRange";
            return r2;
        }
      }
    }, env);
  }

  // F14195 · checkDateValue
  function make14195(env) {
    return H.capture(function checkDateValue(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[6];
            r1 = void 0;
            r3 = arg2;
            r2 = arg1;
            r3 = Reflect.apply(r4, r1, [r2, r3]);
            r2 = r3.ok;
            if (r2) { block = 37; continue; }
            r2 = "invalid";
            return r2;
          case 37:
            r2 = r3.start;
            r1 = null;
            if (r2) { block = 49; continue; }
            return r1;
          case 49:
            r7 = arg3;
            r8 = r3.start;
            r9 = r7;
            if (!(r7 == r1)) { block = 66; continue; }
            r9 = null;
          case 66:
            r5 = arg4;
            r6 = r5;
            if (!(r5 == r1)) { block = 78; continue; }
            r6 = null;
          case 78:
            r2 = null;
            if (!r8) { block = 288; continue; }
            if (!r9) { block = 185; continue; }
            r10 = r8.year;
            r4 = r9.year;
            if (!(r10 === r4)) { block = 157; continue; }
            r10 = r8.month;
            r4 = r9.month;
            if (!(r10 === r4)) { block = 139; continue; }
            r10 = r8.day;
            r4 = r9.day;
            r4 = r10 - r4;
            block = 173; continue;
          case 139:
            r11 = r8.month;
            r10 = r9.month;
            r4 = r11 - r10;
            block = 173; continue;
          case 157:
            r10 = r8.year;
            r9 = r9.year;
            r4 = r10 - r9;
          case 173:
            r2 = "outOfRange";
            r0 = 0;
            if (r4 < r0) { block = 288; continue; }
          case 185:
            r2 = null;
            if (!r6) { block = 288; continue; }
            r9 = r8.year;
            r4 = r6.year;
            if (!(r9 === r4)) { block = 258; continue; }
            r9 = r8.month;
            r4 = r6.month;
            if (!(r9 === r4)) { block = 240; continue; }
            r9 = r8.day;
            r4 = r6.day;
            r4 = r9 - r4;
            block = 274; continue;
          case 240:
            r10 = r8.month;
            r9 = r6.month;
            r4 = r10 - r9;
            block = 274; continue;
          case 258:
            r8 = r8.year;
            r6 = r6.year;
            r4 = r8 - r6;
          case 274:
            r0 = 0;
            r2 = null;
            if (!(r4 > r0)) { block = 288; continue; }
            r2 = "outOfRange";
          case 288:
            if (r2) { block = 529; continue; }
            r6 = r3.end;
            if (!(r6 == r1)) { block = 305; continue; }
            r6 = null;
          case 305:
            if (!(r7 == r1)) { block = 311; continue; }
            r7 = null;
          case 311:
            if (!(r5 == r1)) { block = 317; continue; }
            r5 = null;
          case 317:
            r3 = null;
            if (!r6) { block = 527; continue; }
            if (!r7) { block = 424; continue; }
            r8 = r6.year;
            r4 = r7.year;
            if (!(r8 === r4)) { block = 396; continue; }
            r8 = r6.month;
            r4 = r7.month;
            if (!(r8 === r4)) { block = 378; continue; }
            r8 = r6.day;
            r4 = r7.day;
            r4 = r8 - r4;
            block = 412; continue;
          case 378:
            r9 = r6.month;
            r8 = r7.month;
            r4 = r9 - r8;
            block = 412; continue;
          case 396:
            r8 = r6.year;
            r7 = r7.year;
            r4 = r8 - r7;
          case 412:
            r3 = "outOfRange";
            r0 = 0;
            if (r4 < r0) { block = 527; continue; }
          case 424:
            r3 = null;
            if (!r5) { block = 527; continue; }
            r7 = r6.year;
            r4 = r5.year;
            if (!(r7 === r4)) { block = 497; continue; }
            r7 = r6.month;
            r4 = r5.month;
            if (!(r7 === r4)) { block = 479; continue; }
            r7 = r6.day;
            r4 = r5.day;
            r4 = r7 - r4;
            block = 513; continue;
          case 479:
            r8 = r6.month;
            r7 = r5.month;
            r4 = r8 - r7;
            block = 513; continue;
          case 497:
            r6 = r6.year;
            r5 = r5.year;
            r4 = r6 - r5;
          case 513:
            r0 = 0;
            r3 = null;
            if (!(r4 > r0)) { block = 527; continue; }
            r3 = "outOfRange";
          case 527:
            return r3;
          case 529:
            return r2;
        }
      }
    }, env);
  }

  return make2009(void 0);
};
