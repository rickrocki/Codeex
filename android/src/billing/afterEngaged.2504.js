// Metro 2504 · afterEngaged
module.exports = function(H) {
  // F2505
  function make2505(env) {
    return H.capture(function module2504(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BASE_GAP_DAYS = void 0;
      exports.DAY_MS = void 0;
      exports.FIRST_DELAY_MS = void 0;
      exports.MAX_GAP_DAYS = void 0;
      exports.afterEngaged = make17172(void 0);
      exports.afterShown = make17171(void 0);
      exports.createSponsorState = make17167(void 0);
      exports.dayKeyOf = make17166(void 0);
      exports.gapDaysAfter = make17168(scope);
      exports.parseSponsorState = make17173(void 0);
      exports.shouldShowSponsorNotice = make17170(scope);
      exports.withOpenDay = make17169(void 0);
      exports.DAY_MS = 86400000;
      scope[0] = 86400000;
      exports.FIRST_DELAY_MS = 86400000;
      scope[1] = 86400000;
      exports.BASE_GAP_DAYS = 7;
      scope[2] = 7;
      exports.MAX_GAP_DAYS = 180;
      scope[3] = 180;
      return void 0;
    }, env);
  }

  // F17166 · dayKeyOf
  function make17166(env) {
    return H.capture(function dayKeyOf(arg1) {
      const global_Date = H.globalValue("Date");
      const value = Reflect.construct(global_Date, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_getFullYear = value2.getFullYear;
      const value3 = Reflect.apply(get_getFullYear, value2, []);
      const get_getMonth = value2.getMonth;
      const value4 = Reflect.apply(get_getMonth, value2, []);
      const value5 = value4 + 1;
      const get_getDate = value2.getDate;
      const value6 = Reflect.apply(get_getDate, value2, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value3, "-", value5, "-", value6]);
    }, env);
  }

  // F17167 · createSponsorState
  function make17167(env) {
    return H.capture(function createSponsorState(arg1) {
      const value = {firstSeenAt: null, lastShownAt: null, stage: 0, engaged: false, openDays: null};
      value.firstSeenAt = arg1;
      const value2 = [];
      value.openDays = value2;
      return value;
    }, env);
  }

  // F17168 · gapDaysAfter
  function make17168(env) {
    return H.capture(function gapDaysAfter(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r0 = 0;
      if (!(r4 <= r0)) {
        r6 = env;
        r2 = r6[2];
        r0 = 1;
        r7 = r4 - r0;
        r8 = 2;
        r0 = r8 ** r7;
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.min;
        r3 = r6[3];
        r0 = r2 * r0;
        r4 = Reflect.apply(r4, r5, [r0, r3]);
        return r4;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F17169 · withOpenDay
  function make17169(env) {
    return H.capture(function withOpenDay(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Date");
      r4 = void 0;
      r12 = arg2;
      r13 = r4;
      r3 = Reflect.construct(r5, [r12]);
      r4 = H.isObject(r3) ? r3 : r4;
      r3 = r4.getFullYear;
      r12 = Reflect.apply(r3, r4, []);
      r3 = r4.getMonth;
      r3 = Reflect.apply(r3, r4, []);
      r0 = 1;
      r10 = r3 + r0;
      r3 = r4.getDate;
      r8 = Reflect.apply(r3, r4, []);
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = "-";
      r13 = "";
      r11 = r3;
      r9 = r3;
      r2 = Reflect.apply(r4, r13, [r12, r11, r10, r9, r8]);
      r4 = r1.openDays;
      r3 = r4.includes;
      r3 = Reflect.apply(r3, r4, [r2]);
      if (!(r3)) {
        r11 = r1.openDays;
        r3 = [];
        r10 = 0;
        r12 = r3;
        r0 = H.append(r12, r11, r10);
        H.own(r3, r0, r2, true);
        r2 = r3.slice;
        r0 = -400;
        r3 = Reflect.apply(r2, r3, [r0]);
        r2 = {};
        r12 = r2;
        r11 = r1;
        r4 = H.spread(r12, r11);
        H.own(r2, "openDays", r3);
        return r2;
      }
      return r1;
    }, env);
  }

  // F17170 · shouldShowSponsorNotice
  function make17170(env) {
    return H.capture(function shouldShowSponsorNotice(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r0 = false;
      return r0;
    }, env);
  }

  // F17171 · afterShown
  function make17171(env) {
    return H.capture(function afterShown(arg1, arg2) {
      const value = {};
      H.spread(value, arg1);
      H.own(value, "lastShownAt", arg2);
      const get_stage = arg1.stage;
      const value2 = get_stage + 1;
      H.own(value, "stage", value2);
      const global_Date = H.globalValue("Date");
      const value3 = Reflect.construct(global_Date, [arg2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_getFullYear = value4.getFullYear;
      const value5 = Reflect.apply(get_getFullYear, value4, []);
      const get_getMonth = value4.getMonth;
      const value6 = Reflect.apply(get_getMonth, value4, []);
      const value7 = value6 + 1;
      const get_getDate = value4.getDate;
      const value8 = Reflect.apply(get_getDate, value4, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "", [value5, "-", value7, "-", value8]);
      const value10 = [];
      value10[0] = value9;
      H.own(value, "openDays", value10);
      return value;
    }, env);
  }

  // F17172 · afterEngaged
  function make17172(env) {
    return H.capture(function afterEngaged(arg1) {
      const value = {};
      H.spread(value, arg1);
      H.own(value, "engaged", true);
      return value;
    }, env);
  }

  // F17173 · parseSponsorState
  function make17173(env) {
    return H.capture(function parseSponsorState(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arg1;
      r4 = arg2;
      if (r6) {
        if (!(!(typeof r6 === "object"))) {
          r3 = r6.firstSeenAt;
          r9 = r4;
          if (!(!(typeof r3 === "number"))) {
            r3 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isFinite;
            r3 = r6.firstSeenAt;
            r3 = Reflect.apply(r5, r7, [r3]);
            r9 = r4;
            if (r3) {
              r3 = r6.firstSeenAt;
              r0 = 0;
              r9 = r4;
              if (!(!(r3 > r0))) {
                r9 = r6.firstSeenAt;
              }
            }
          }
          r3 = r6.lastShownAt;
          r8 = null;
          if (!(!(typeof r3 === "number"))) {
            r3 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isFinite;
            r3 = r6.lastShownAt;
            r3 = Reflect.apply(r5, r7, [r3]);
            r8 = null;
            if (r3) {
              r3 = r6.lastShownAt;
              r0 = 0;
              r1 = r3 > r0;
              r8 = null;
              if (r1) {
                r8 = r6.lastShownAt;
              }
            }
          }
          r3 = r6.stage;
          r0 = 0;
          r7 = 0;
          if (!(!(typeof r3 === "number"))) {
            r3 = globalThis;
            r10 = H.globalValue("Number");
            r5 = r10.isInteger;
            r3 = r6.stage;
            r3 = Reflect.apply(r5, r10, [r3]);
            r7 = 0;
            if (r3) {
              r3 = r6.stage;
              r1 = r3 >= r0;
              r7 = 0;
              if (r1) {
                r7 = r6.stage;
              }
            }
          }
          r3 = H.scope(env);
          r5 = new RegExp("^\\d{4}-\\d{1,2}-\\d{1,2}$", "");
          r3[0] = r5;
          r5 = globalThis;
          r11 = H.globalValue("Array");
          r10 = r11.isArray;
          r5 = r6.openDays;
          r5 = Reflect.apply(r10, r11, [r5]);
          if (!(r5)) {
            r5 = [];
          } else {
            r11 = r6.openDays;
            r10 = r11.filter;
            r3 = make27481(r3);
            r10 = Reflect.apply(r10, r11, [r3]);
            r3 = r10.slice;
            r0 = -400;
            r5 = Reflect.apply(r3, r10, [r0]);
          }
          r3 = {firstSeenAt: null, lastShownAt: null, stage: null, engaged: null, openDays: null};
          r3.firstSeenAt = r9;
          r3.lastShownAt = r8;
          r3.stage = r7;
          r6 = r6.engaged;
          r1 = true;
          r1 = r6 === r1;
          r3.engaged = r1;
          r3.openDays = r5;
          return r3;
        }
      }
      r3 = {firstSeenAt: null, lastShownAt: null, stage: 0, engaged: false, openDays: null};
      r3.firstSeenAt = r4;
      r4 = [];
      r3.openDays = r4;
      return r3;
    }, env);
  }

  // F27481
  function make27481(env) {
    return H.capture(function fn27481(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r1[0];
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  return make2505(void 0);
};
