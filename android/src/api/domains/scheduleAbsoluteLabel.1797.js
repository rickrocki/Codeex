// Metro 1797 · scheduleAbsoluteLabel
module.exports = function(H) {
  // F1798
  function make1798(env) {
    return H.capture(function module1797(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_scheduleAbsoluteLabel = make12486(scope);
      scope[4] = fn_scheduleAbsoluteLabel;
      const fn_scheduleRelativeLabel = make12487(scope);
      scope[5] = fn_scheduleRelativeLabel;
      const fn_scheduleTaskDraft = make12502(void 0);
      scope[6] = fn_scheduleTaskDraft;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SCHEDULE_FILTERS = void 0;
      exports.SCHEDULE_FILTER_KEYS = void 0;
      exports.deliveryTimeLabel = make12494(scope);
      exports.filterScheduleEntries = make12492(scope);
      exports.isScheduleOverdue = make12489(void 0);
      exports.parseTime = make12490(void 0);
      exports.readScheduleEntry = make12501(void 0);
      exports.retentionNote = make12495(scope);
      exports.scheduleAbsoluteLabel = fn_scheduleAbsoluteLabel;
      exports.scheduleDraftPatch = make12504(scope);
      exports.scheduleDraftTarget = make12503(void 0);
      exports.scheduleEmptyTitle = make12493(scope);
      exports.scheduleEntryTarget = make12499(void 0);
      exports.scheduleFilterLabel = make12483(scope);
      exports.scheduleFrequencyLabel = make12484(scope);
      exports.scheduleNextRunLabel = make12488(scope);
      exports.scheduleReapplyDraft = make12505(scope);
      exports.scheduleRelativeLabel = fn_scheduleRelativeLabel;
      exports.scheduleRuleRows = make12496(scope);
      exports.scheduleSessionIds = make12498(void 0);
      exports.scheduleStateLabel = make12485(scope);
      exports.scheduleStatus = make12497(void 0);
      exports.scheduleTargetLabel = make12500(scope);
      exports.scheduleTaskDraft = fn_scheduleTaskDraft;
      exports.sortScheduleEntries = make12491(void 0);
      exports.sourceScheduleText = void 0;
      const value2 = {};
      const value3 = dependencies[0];
      const imported = metroRequire(value3);
      const get_SOURCE_LANGUAGE = imported.SOURCE_LANGUAGE;
      const value4 = {};
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const get_MESSAGES = imported2.MESSAGES;
      const value6 = dependencies[0];
      const imported3 = metroRequire(value6);
      const get_SOURCE_LANGUAGE2 = imported3.SOURCE_LANGUAGE;
      const value7 = get_MESSAGES[get_SOURCE_LANGUAGE2];
      H.spread(value4, value7);
      const value8 = dependencies[2];
      const imported4 = metroRequire(value8);
      const get_MESSAGES2 = imported4.MESSAGES;
      const value9 = dependencies[0];
      const imported5 = metroRequire(value9);
      const get_SOURCE_LANGUAGE3 = imported5.SOURCE_LANGUAGE;
      const value10 = get_MESSAGES2[get_SOURCE_LANGUAGE3];
      H.spread(value4, value10);
      const value11 = dependencies[3];
      const imported6 = metroRequire(value11);
      const get_MESSAGES3 = imported6.MESSAGES;
      const value12 = dependencies[0];
      const imported7 = metroRequire(value12);
      const get_SOURCE_LANGUAGE4 = imported7.SOURCE_LANGUAGE;
      const value13 = get_MESSAGES3[get_SOURCE_LANGUAGE4];
      H.spread(value4, value13);
      const value14 = dependencies[4];
      const imported8 = metroRequire(value14);
      const get_MESSAGES4 = imported8.MESSAGES;
      const value15 = dependencies[0];
      const imported9 = metroRequire(value15);
      const get_SOURCE_LANGUAGE5 = imported9.SOURCE_LANGUAGE;
      const value16 = get_MESSAGES4[get_SOURCE_LANGUAGE5];
      H.spread(value4, value16);
      H.own(value2, get_SOURCE_LANGUAGE, value4, true);
      scope[2] = value2;
      const fn_sourceScheduleText = make12506(scope);
      scope[3] = fn_sourceScheduleText;
      exports.sourceScheduleText = fn_sourceScheduleText;
      const value17 = ["all", "active", "paused", "ended"];
      exports.SCHEDULE_FILTER_KEYS = value17;
      const get_map = value17.map;
      const value18 = make12507(scope);
      const value19 = Reflect.apply(get_map, value17, [value18]);
      exports.SCHEDULE_FILTERS = value19;
      return void 0;
    }, env);
  }

  // F12483 · scheduleFilterLabel
  function make12483(env) {
    return H.capture(function scheduleFilterLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[3];
      }
      r5 = arg1;
      r1 = "all";
      if (!(r5 === r1)) {
        r1 = "agentTeamSchedule.filter.inactive";
        r3 = "inactive";
        if (!(r5 === r3)) {
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r4 = r3.concat;
          r3 = "agentTeamSchedule.";
          r1 = Reflect.apply(r4, r3, [r5]);
        }
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = "common.all";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12484 · scheduleFrequencyLabel
  function make12484(env) {
    return H.capture(function scheduleFrequencyLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r1[3];
      }
      r2 = arg1;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[6];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.scheduleFrequency;
      r1 = Reflect.apply(r1, r0, [r2, r3]);
      return r1;
    }, env);
  }

  // F12485 · scheduleStateLabel
  function make12485(env) {
    return H.capture(function scheduleStateLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arguments[1];
            r0 = void 0;
            if (!(r3 === r0)) { block = 16; continue; }
            r1 = env;
            r3 = r1[3];
          case 16:
            r1 = arg1;
            r2 = r1.status;
            r5 = "paused";
            if (r2 === r5) { block = 74; continue; }
            r2 = r1.status;
            r4 = "ended";
            if (r2 === r4) { block = 74; continue; }
            r6 = r1.status;
            r2 = "active";
            if (r6 === r2) { block = 74; continue; }
            r6 = r1.state;
            if (!(r6 === r2)) { block = 72; continue; }
            r4 = r2;
          case 72:
            block = 79; continue;
          case 74:
            r4 = r1.status;
          case 79:
            r2 = "active";
            r1 = null;
            if (r4 === r2) { block = 106; continue; }
            r2 = "misc.schedule.state.inactive";
            if (!(r4 === r5)) { block = 101; continue; }
            r2 = "agentTeamSchedule.paused";
          case 101:
            r1 = Reflect.apply(r3, r0, [r2]);
          case 106:
            return r1;
        }
      }
    }, env);
  }

  // F12486 · scheduleAbsoluteLabel
  function make12486(env) {
    return H.capture(function scheduleAbsoluteLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arguments[2];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r2 = env;
        r7 = r2[3];
      }
      r6 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r6]);
      if (!(r3)) {
        r3 = "";
        return r3;
      }
      r5 = arg2;
      r3 = H.globalValue("Date");
      r4 = void 0;
      r15 = r4;
      r14 = r6;
      r3 = Reflect.construct(r3, [r14]);
      r9 = H.isObject(r3) ? r3 : r4;
      r3 = H.globalValue("Date");
      r4 = void 0;
      r15 = r4;
      r14 = r5;
      r3 = Reflect.construct(r3, [r14]);
      r5 = r9.getHours;
      r8 = Reflect.apply(r5, r9, []);
      r0 = 10;
      if (!(r8 < r0)) {
        r5 = H.globalValue("String");
        r10 = Reflect.apply(r5, r1, [r8]);
      } else {
        r5 = H.globalValue("HermesInternal");
        r6 = r5.concat;
        r5 = "0";
        r10 = Reflect.apply(r6, r5, [r8]);
      }
      r5 = r9.getMinutes;
      r11 = Reflect.apply(r5, r9, []);
      if (!(r11 < r0)) {
        r5 = H.globalValue("String");
        r8 = Reflect.apply(r5, r1, [r11]);
      } else {
        r5 = H.globalValue("HermesInternal");
        r6 = r5.concat;
        r5 = "0";
        r8 = Reflect.apply(r6, r5, [r11]);
      }
      r4 = H.isObject(r3) ? r3 : r4;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r3 = ":";
      r6 = "";
      r5 = Reflect.apply(r5, r6, [r10, r3, r8]);
      r3 = r9.getFullYear;
      r8 = Reflect.apply(r3, r9, []);
      r3 = r4.getFullYear;
      r3 = Reflect.apply(r3, r4, []);
      r4 = "misc.schedule.date.ymd";
      if (!(!(r8 === r3))) {
        r4 = "misc.schedule.date.md";
      }
      r3 = {year: null, month: null, day: null};
      r8 = r9.getFullYear;
      r8 = Reflect.apply(r8, r9, []);
      r3.year = r8;
      r8 = r9.getMonth;
      r8 = Reflect.apply(r8, r9, []);
      r0 = 1;
      r8 = r8 + r0;
      r3.month = r8;
      r8 = r9.getDate;
      r8 = Reflect.apply(r8, r9, []);
      r3.day = r8;
      r4 = Reflect.apply(r7, r1, [r4, r3]);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = " ";
      r2 = Reflect.apply(r3, r6, [r4, r2, r5]);
      return r2;
    }, env);
  }

  // F12487 · scheduleRelativeLabel
  function make12487(env) {
    return H.capture(function scheduleRelativeLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arguments[2];
      r2 = void 0;
      if (!(!(r7 === r2))) {
        r4 = env;
        r7 = r4[3];
      }
      r6 = arg1;
      r5 = globalThis;
      r8 = H.globalValue("Number");
      r4 = r8.isFinite;
      r4 = Reflect.apply(r4, r8, [r6]);
      if (!(r4)) {
        r4 = "";
        return r4;
      }
      r4 = arg2;
      r8 = r6 - r4;
      r0 = 0;
      r3 = r8 < r0;
      r6 = H.globalValue("Math");
      r4 = r6.abs;
      r11 = Reflect.apply(r4, r6, [r8]);
      if (!(r3)) {
        r0 = 60000;
        if (!(!(r11 < r0))) {
          r4 = "misc.schedule.rel.now";
          r4 = Reflect.apply(r7, r2, [r4]);
          return r4;
        }
      }
      r0 = 3600000;
      if (!(r11 < r0)) {
        r1 = 86400000;
        if (!(r11 < r1)) {
          r6 = {count: null};
          r9 = H.globalValue("Math");
          r8 = r9.max;
          r10 = H.globalValue("Math");
          r4 = r10.floor;
          r1 = r11 / r1;
          r4 = Reflect.apply(r4, r10, [r1]);
          r1 = 1;
          r4 = Reflect.apply(r8, r9, [r1, r4]);
          r6.count = r4;
          r4 = "misc.schedule.rel.days";
          r4 = Reflect.apply(r7, r2, [r4, r6]);
        } else {
          r8 = {count: null};
          r10 = H.globalValue("Math");
          r9 = r10.max;
          r12 = H.globalValue("Math");
          r6 = r12.floor;
          r0 = r11 / r0;
          r6 = Reflect.apply(r6, r12, [r0]);
          r0 = 1;
          r6 = Reflect.apply(r9, r10, [r0, r6]);
          r8.count = r6;
          r6 = "misc.schedule.rel.hours";
          r4 = Reflect.apply(r7, r2, [r6, r8]);
        }
      } else {
        r6 = {count: null};
        r9 = H.globalValue("Math");
        r8 = r9.max;
        r10 = H.globalValue("Math");
        r5 = r10.floor;
        r0 = 60000;
        r0 = r11 / r0;
        r5 = Reflect.apply(r5, r10, [r0]);
        r0 = 1;
        r5 = Reflect.apply(r8, r9, [r0, r5]);
        r6.count = r5;
        r5 = "misc.schedule.rel.minutes";
        r4 = Reflect.apply(r7, r2, [r5, r6]);
      }
      r6 = {text: null};
      r6.text = r4;
      if (!(r3)) {
        r4 = "misc.schedule.rel.after";
        r4 = Reflect.apply(r7, r2, [r4, r6]);
      } else {
        r5 = "misc.schedule.rel.overdue";
        r4 = Reflect.apply(r7, r2, [r5, r6]);
      }
      return r4;
    }, env);
  }

  // F12488 · scheduleNextRunLabel
  function make12488(env) {
    return H.capture(function scheduleNextRunLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arguments[2];
            r0 = void 0;
            if (!(r3 === r0)) { block = 16; continue; }
            r3 = r1[3];
          case 16:
            r2 = arg1;
            r5 = r2.status;
            r4 = "paused";
            if (r5 === r4) { block = 74; continue; }
            r4 = r2.status;
            r5 = "ended";
            if (r4 === r5) { block = 74; continue; }
            r6 = r2.status;
            r4 = "active";
            if (r6 === r4) { block = 74; continue; }
            r6 = r2.state;
            if (!(r6 === r4)) { block = 72; continue; }
            r5 = r4;
          case 72:
            block = 79; continue;
          case 74:
            r5 = r2.status;
          case 79:
            r4 = "active";
            if (!(r5 === r4)) { block = 220; continue; }
            r7 = r2.scheduledAt;
            r5 = void 0;
            if (!(typeof r7 === "string")) { block = 161; continue; }
            r2 = "";
            r5 = void 0;
            if (r7 === r2) { block = 161; continue; }
            r2 = globalThis;
            r6 = H.globalValue("Date");
            r4 = r6.parse;
            r4 = Reflect.apply(r4, r6, [r7]);
            r6 = H.globalValue("Number");
            r2 = r6.isFinite;
            r6 = Reflect.apply(r2, r6, [r4]);
            r2 = void 0;
            if (!r6) { block = 158; continue; }
            r2 = r4;
          case 158:
            r5 = r2;
          case 161:
            if (r5 === r0) { block = 216; continue; }
            r4 = arg2;
            r2 = {absolute: null, relative: null};
            r6 = r1[4];
            r6 = Reflect.apply(r6, r0, [r5, r4, r3]);
            r2.absolute = r6;
            r1 = r1[5];
            r1 = Reflect.apply(r1, r0, [r5, r4, r3]);
            r2.relative = r1;
            r1 = "misc.schedule.nextRun.label";
            r1 = Reflect.apply(r3, r0, [r1, r2]);
            return r1;
          case 216:
            r0 = null;
            return r0;
          case 220:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F12489 · isScheduleOverdue
  function make12489(env) {
    return H.capture(function isScheduleOverdue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = r2.status;
            r3 = "paused";
            if (r4 === r3) { block = 58; continue; }
            r3 = r2.status;
            r4 = "ended";
            if (r3 === r4) { block = 58; continue; }
            r5 = r2.status;
            r3 = "active";
            if (r5 === r3) { block = 58; continue; }
            r5 = r2.state;
            if (!(r5 === r3)) { block = 56; continue; }
            r4 = r3;
          case 56:
            block = 63; continue;
          case 58:
            r4 = r2.status;
          case 63:
            r3 = "active";
            if (!(r4 === r3)) { block = 160; continue; }
            r6 = r2.scheduledAt;
            r0 = void 0;
            r3 = void 0;
            if (!(typeof r6 === "string")) { block = 144; continue; }
            r2 = "";
            r3 = void 0;
            if (r6 === r2) { block = 144; continue; }
            r2 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.parse;
            r4 = Reflect.apply(r4, r5, [r6]);
            r5 = H.globalValue("Number");
            r2 = r5.isFinite;
            r5 = Reflect.apply(r2, r5, [r4]);
            r2 = void 0;
            if (!r5) { block = 141; continue; }
            r2 = r4;
          case 141:
            r3 = r2;
          case 144:
            r0 = r3 !== r0;
            if (!r0) { block = 158; continue; }
            r2 = arg2;
            r0 = r3 < r2;
          case 158:
            return r0;
          case 160:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  // F12490 · parseTime
  function make12490(env) {
    return H.capture(function parseTime(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (!(!(typeof r4 === "string"))) {
        r1 = "";
        if (!(r4 === r1)) {
          r1 = globalThis;
          r3 = H.globalValue("Date");
          r2 = r3.parse;
          r2 = Reflect.apply(r2, r3, [r4]);
          r3 = H.globalValue("Number");
          r1 = r3.isFinite;
          r3 = Reflect.apply(r1, r3, [r2]);
          r1 = void 0;
          if (r3) {
            r1 = r2;
          }
          return r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F12491 · sortScheduleEntries
  function make12491(env) {
    return H.capture(function sortScheduleEntries(arg1) {
      const value = [];
      H.append(value, arg1, 0);
      const get_sort = value.sort;
      const value2 = make23759(void 0);
      return Reflect.apply(get_sort, value, [value2]);
    }, env);
  }

  // F12492 · filterScheduleEntries
  function make12492(env) {
    return H.capture(function filterScheduleEntries(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg3;
      const get_trim = arg2.trim;
      const value = Reflect.apply(get_trim, arg2, []);
      const get_toLowerCase = value.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, value, []);
      scope[1] = value2;
      const get_filter = arg1.filter;
      const value3 = make23760(scope);
      return Reflect.apply(get_filter, arg1, [value3]);
    }, env);
  }

  // F12493 · scheduleEmptyTitle
  function make12493(env) {
    return H.capture(function scheduleEmptyTitle(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arguments[3];
            r1 = void 0;
            if (!(r3 === r1)) { block = 16; continue; }
            r2 = env;
            r3 = r2[3];
          case 16:
            r2 = arg1;
            r0 = 0;
            if (r2 === r0) { block = 78; continue; }
            r4 = arg2;
            r2 = "inactive";
            if (!(r4 === r2)) { block = 56; continue; }
            r4 = arg3;
            r2 = r4.trim;
            r4 = Reflect.apply(r2, r4, []);
            r2 = "";
            if (r4 === r2) { block = 67; continue; }
          case 56:
            r2 = "misc.schedule.empty.noMatch";
            r2 = Reflect.apply(r3, r1, [r2]);
            return r2;
          case 67:
            r2 = "misc.schedule.empty.inactive";
            r2 = Reflect.apply(r3, r1, [r2]);
            return r2;
          case 78:
            r2 = "misc.schedule.empty.none";
            r2 = Reflect.apply(r3, r1, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F12494 · deliveryTimeLabel
  function make12494(env) {
    return H.capture(function deliveryTimeLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r4 = arguments[2];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r2[3];
      }
      r3 = arg1;
      r9 = r3.deliveredAt;
      r5 = void 0;
      if (!(!(typeof r9 === "string"))) {
        r6 = "";
        r5 = void 0;
        if (!(r9 === r6)) {
          r6 = globalThis;
          r8 = H.globalValue("Date");
          r7 = r8.parse;
          r7 = Reflect.apply(r7, r8, [r9]);
          r8 = H.globalValue("Number");
          r6 = r8.isFinite;
          r8 = Reflect.apply(r6, r8, [r7]);
          r6 = void 0;
          if (r8) {
            r6 = r7;
          }
          r5 = r6;
        }
      }
      r1 = null;
      if (!(!(r5 == r1))) {
        r9 = r3.scheduledAt;
        r3 = void 0;
        if (!(!(typeof r9 === "string"))) {
          r6 = "";
          r3 = void 0;
          if (!(r9 === r6)) {
            r6 = globalThis;
            r8 = H.globalValue("Date");
            r7 = r8.parse;
            r7 = Reflect.apply(r7, r8, [r9]);
            r8 = H.globalValue("Number");
            r6 = r8.isFinite;
            r8 = Reflect.apply(r6, r8, [r7]);
            r6 = void 0;
            if (r8) {
              r6 = r7;
            }
            r3 = r6;
          }
        }
        r5 = r3;
      }
      if (!(r5 === r0)) {
        r3 = arg2;
        r2 = r2[4];
        r2 = Reflect.apply(r2, r0, [r5, r3, r4]);
      } else {
        r3 = "misc.schedule.delivery.timeUnknown";
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F12495 · retentionNote
  function make12495(env) {
    return H.capture(function retentionNote(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r3 = env;
        r5 = r3[3];
      }
      r4 = arg1;
      r1 = null;
      r2 = r4 == r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r4.days;
      }
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r4.records;
      }
      if (!(!(typeof r6 === "number"))) {
        if (!(!(typeof r3 === "number"))) {
          r4 = {days: null, records: null};
          r4.days = r6;
          r4.records = r3;
          r3 = "misc.schedule.retention";
          r3 = Reflect.apply(r5, r0, [r3, r4]);
          return r3;
        }
      }
      return r1;
    }, env);
  }

  // F12496 · scheduleRuleRows
  function make12496(env) {
    return H.capture(function scheduleRuleRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = arguments[1];
            r1 = void 0;
            if (!(r8 === r1)) { block = 16; continue; }
            r8 = r4[3];
          case 16:
            r6 = H.scope(null);
            r7 = arg1;
            r6[0] = r8;
            r5 = {label: null, value: null};
            r3 = "misc.schedule.ruleLabel.state";
            r3 = Reflect.apply(r8, r1, [r3]);
            r5.label = r3;
            r3 = r7.status;
            r9 = "paused";
            r10 = r8;
            if (r3 === r9) { block = 106; continue; }
            r3 = r7.status;
            r8 = "ended";
            if (r3 === r8) { block = 106; continue; }
            r11 = r7.status;
            r3 = "active";
            if (r11 === r3) { block = 106; continue; }
            r11 = r7.state;
            if (!(r11 === r3)) { block = 104; continue; }
            r8 = r3;
          case 104:
            block = 111; continue;
          case 106:
            r8 = r7.status;
          case 111:
            r3 = "agentTeamSchedule.paused";
            if (r8 === r9) { block = 194; continue; }
            r8 = r7.status;
            if (r8 === r9) { block = 170; continue; }
            r8 = r7.status;
            r11 = "ended";
            if (r8 === r11) { block = 170; continue; }
            r9 = r7.status;
            r8 = "active";
            if (r9 === r8) { block = 170; continue; }
            r9 = r7.state;
            if (!(r9 === r8)) { block = 168; continue; }
            r11 = r8;
          case 168:
            block = 175; continue;
          case 170:
            r11 = r7.status;
          case 175:
            r8 = "misc.schedule.state.inactive";
            r9 = "active";
            if (!(r11 === r9)) { block = 191; continue; }
            r8 = "misc.schedule.state.active";
          case 191:
            r3 = r8;
          case 194:
            r3 = Reflect.apply(r10, r1, [r3]);
            r5.value = r3;
            r3 = [];
            r3[0] = r5;
            r12 = r7.target;
            r2 = null;
            if (!(r12 == r2)) { block = 257; continue; }
            r8 = r7.sessionId;
            r5 = void 0;
            if (!r8) { block = 254; continue; }
            r8 = {kind: "session", sessionId: null};
            r9 = r7.sessionId;
            r8.sessionId = r9;
            r5 = r8;
          case 254:
            r12 = r5;
          case 257:
            if (!r12) { block = 388; continue; }
            r8 = r3.push;
            r5 = {label: null, value: null};
            r9 = "agentTeamSchedule.target";
            r9 = Reflect.apply(r10, r1, [r9]);
            r5.label = r9;
            r13 = r10;
            if (!(r10 === r1)) { block = 298; continue; }
            r13 = r4[3];
          case 298:
            r15 = r12.kind;
            r11 = globalThis;
            r9 = H.globalValue("HermesInternal");
            r14 = r9.concat;
            r9 = "agentTeamSchedule.target.";
            r9 = Reflect.apply(r14, r9, [r15]);
            r15 = Reflect.apply(r13, r1, [r9]);
            r14 = r12.kind;
            r13 = "session";
            r9 = r15;
            if (!(r14 === r13)) { block = 379; continue; }
            r14 = r12.sessionId;
            r11 = H.globalValue("HermesInternal");
            r13 = r11.concat;
            r12 = " · ";
            r11 = "";
            r9 = Reflect.apply(r13, r11, [r15, r12, r14]);
          case 379:
            r5.value = r9;
            r5 = Reflect.apply(r8, r3, [r5]);
          case 388:
            r5 = r10;
            if (!(r5 === r1)) { block = 399; continue; }
            r5 = r4[3];
          case 399:
            r8 = r4[0];
            r4 = r4[1];
            r4 = r4[6];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.scheduleFrequency;
            r8 = Reflect.apply(r4, r1, [r7, r5]);
            r4 = "";
            if (r8 === r4) { block = 469; continue; }
            r5 = r3.push;
            r4 = {label: null, value: null};
            r9 = "misc.schedule.ruleLabel.repeat";
            r9 = Reflect.apply(r10, r1, [r9]);
            r4.label = r9;
            r4.value = r8;
            r4 = Reflect.apply(r5, r3, [r4]);
          case 469:
            r4 = r7.timeZone;
            if (r4 === r1) { block = 518; continue; }
            r5 = r3.push;
            r4 = {label: null, value: null};
            r8 = "misc.schedule.ruleLabel.timeZone";
            r8 = Reflect.apply(r10, r1, [r8]);
            r4.label = r8;
            r8 = r7.timeZone;
            r4.value = r8;
            r4 = Reflect.apply(r5, r3, [r4]);
          case 518:
            r4 = r7.weekdays;
            if (r4 === r1) { block = 618; continue; }
            r4 = r7.weekdays;
            r4 = r4.length;
            r0 = 0;
            if (!(r4 > r0)) { block = 618; continue; }
            r4 = "misc.schedule.weekdayJoin";
            r8 = Reflect.apply(r10, r1, [r4]);
            r5 = r3.push;
            r4 = {label: null, value: null};
            r9 = "misc.schedule.ruleLabel.weekdays";
            r9 = Reflect.apply(r10, r1, [r9]);
            r4.label = r9;
            r9 = r7.weekdays;
            r7 = r9.map;
            r6 = make23761(r6);
            r7 = Reflect.apply(r7, r9, [r6]);
            r6 = r7.join;
            r6 = Reflect.apply(r6, r7, [r8]);
            r4.value = r6;
            r4 = Reflect.apply(r5, r3, [r4]);
          case 618:
            return r3;
        }
      }
    }, env);
  }

  // F12497 · scheduleStatus
  function make12497(env) {
    return H.capture(function scheduleStatus(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.status;
            r0 = "paused";
            if (r2 === r0) { block = 58; continue; }
            r2 = r1.status;
            r0 = "ended";
            if (r2 === r0) { block = 58; continue; }
            r3 = r1.status;
            r2 = "active";
            if (r3 === r2) { block = 58; continue; }
            r3 = r1.state;
            if (!(r3 === r2)) { block = 56; continue; }
            r0 = r2;
          case 56:
            block = 63; continue;
          case 58:
            r0 = r1.status;
          case 63:
            return r0;
        }
      }
    }, env);
  }

  // F12498 · scheduleSessionIds
  function make12498(env) {
    return H.capture(function scheduleSessionIds(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r6 = globalThis;
            r6 = H.globalValue("Set");
            r7 = r5.sessionId;
            r8 = [];
            r8[0] = r7;
            r7 = r5.involvedSessionIds;
            r3 = null;
            if (!(r7 == r3)) { block = 40; continue; }
            r7 = [];
          case 40:
            r1 = 1;
            r13 = r8;
            r12 = r7;
            r11 = r1;
            r0 = H.append(r13, r12, r11);
            r7 = r5.targetSessionId;
            H.own(r8, r0, r7, true);
            r7 = r5.target;
            r4 = r7 == r3;
            r2 = void 0;
            r9 = void 0;
            if (r4) { block = 88; continue; }
            r9 = r7.kind;
          case 88:
            r7 = "session";
            if (r9 === r7) { block = 127; continue; }
            r7 = r5.target;
            r4 = r7 == r3;
            r10 = void 0;
            if (r4) { block = 115; continue; }
            r10 = r7.kind;
          case 115:
            r9 = "new_once";
            r7 = void 0;
            if (!(r10 === r9)) { block = 137; continue; }
          case 127:
            r9 = r5.target;
            r7 = r9.sessionId;
          case 137:
            r0 = r0 + r1;
            H.own(r8, r0, r7, true);
            r7 = r5.lastDelivery;
            r3 = r7 == r3;
            r5 = void 0;
            if (r3) { block = 167; continue; }
            r5 = r7.targetSessionId;
          case 167:
            r0 = r0 + r1;
            H.own(r8, r0, r5, true);
            r7 = r8.filter;
            r5 = make23762(r2);
            r13 = Reflect.apply(r7, r8, [r5]);
            r7 = void 0;
            r14 = r7;
            r6 = Reflect.construct(r6, [r13]);
            r5 = [];
            r11 = 0;
            r12 = H.isObject(r6) ? r6 : r7;
            r13 = r5;
            r0 = H.append(r13, r12, r11);
            return r5;
        }
      }
    }, env);
  }

  // F12499 · scheduleEntryTarget
  function make12499(env) {
    return H.capture(function scheduleEntryTarget(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r1 = r4.target;
      r0 = null;
      if (!(!(r1 == r0))) {
        r3 = r4.sessionId;
        r2 = void 0;
        if (r3) {
          r3 = {kind: "session", sessionId: null};
          r4 = r4.sessionId;
          r3.sessionId = r4;
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F12500 · scheduleTargetLabel
  function make12500(env) {
    return H.capture(function scheduleTargetLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env;
        r4 = r1[3];
      }
      r3 = arg1;
      r6 = r3.kind;
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "agentTeamSchedule.target.";
      r1 = Reflect.apply(r5, r1, [r6]);
      r6 = Reflect.apply(r4, r0, [r1]);
      r5 = r3.kind;
      r4 = "session";
      r1 = r6;
      if (!(!(r5 === r4))) {
        r5 = r3.sessionId;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r3 = " · ";
        r2 = "";
        r1 = Reflect.apply(r4, r2, [r6, r3, r5]);
      }
      return r1;
    }, env);
  }

  // F12501 · readScheduleEntry
  function make12501(env) {
    return H.capture(function readScheduleEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = {};
            r14 = r5;
            r13 = r6;
            r7 = H.spread(r14, r13);
            r8 = r6.status;
            r7 = "paused";
            if (r8 === r7) { block = 70; continue; }
            r8 = r6.status;
            r7 = "ended";
            if (r8 === r7) { block = 70; continue; }
            r9 = r6.status;
            r8 = "active";
            if (r9 === r8) { block = 70; continue; }
            r9 = r6.state;
            if (!(r9 === r8)) { block = 68; continue; }
            r7 = r8;
          case 68:
            block = 75; continue;
          case 70:
            r7 = r6.status;
          case 75:
            H.own(r5, "status", r7);
            r7 = globalThis;
            r7 = H.globalValue("Set");
            r8 = r6.sessionId;
            r9 = [];
            r9[0] = r8;
            r8 = r6.involvedSessionIds;
            r3 = null;
            if (!(r8 == r3)) { block = 118; continue; }
            r8 = [];
          case 118:
            r1 = 1;
            r14 = r9;
            r13 = r8;
            r12 = r1;
            r0 = H.append(r14, r13, r12);
            r8 = r6.targetSessionId;
            H.own(r9, r0, r8, true);
            r8 = r6.target;
            r4 = r8 == r3;
            r2 = void 0;
            r10 = void 0;
            if (r4) { block = 166; continue; }
            r10 = r8.kind;
          case 166:
            r8 = "session";
            if (r10 === r8) { block = 205; continue; }
            r8 = r6.target;
            r4 = r8 == r3;
            r11 = void 0;
            if (r4) { block = 193; continue; }
            r11 = r8.kind;
          case 193:
            r10 = "new_once";
            r8 = void 0;
            if (!(r11 === r10)) { block = 215; continue; }
          case 205:
            r10 = r6.target;
            r8 = r10.sessionId;
          case 215:
            r0 = r0 + r1;
            H.own(r9, r0, r8, true);
            r8 = r6.lastDelivery;
            r3 = r8 == r3;
            r6 = void 0;
            if (r3) { block = 245; continue; }
            r6 = r8.targetSessionId;
          case 245:
            r0 = r0 + r1;
            H.own(r9, r0, r6, true);
            r8 = r9.filter;
            r6 = make23762(r2);
            r14 = Reflect.apply(r8, r9, [r6]);
            r8 = void 0;
            r15 = r8;
            r7 = Reflect.construct(r7, [r14]);
            r6 = [];
            r12 = 0;
            r13 = H.isObject(r7) ? r7 : r8;
            r14 = r6;
            r0 = H.append(r14, r13, r12);
            H.own(r5, "involvedSessionIds", r6);
            return r5;
        }
      }
    }, env);
  }

  // F12502 · scheduleTaskDraft
  function make12502(env) {
    return H.capture(function scheduleTaskDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r6 = r3.target;
      r0 = null;
      if (!(!(r6 == r0))) {
        r2 = r3.sessionId;
        r1 = void 0;
        if (r2) {
          r2 = {kind: "session", sessionId: null};
          r4 = r3.sessionId;
          r2.sessionId = r4;
          r1 = r2;
        }
        r6 = r1;
      }
      r1 = {title: null, prompt: null, rrule: null};
      r2 = r3.title;
      r1.title = r2;
      r2 = r3.prompt;
      r1.prompt = r2;
      r7 = r3.kind;
      r4 = "";
      r5 = "rrule";
      r2 = r4;
      if (!(!(r7 === r5))) {
        r3 = r3.rrule;
        if (!(!(r3 == r0))) {
          r3 = r4;
        }
        r2 = r3;
      }
      r1.rrule = r2;
      if (!(r6)) {
        r2 = {};
      } else {
        r3 = {targetKind: null};
        r4 = r6.kind;
        r3.targetKind = r4;
        r5 = r6.kind;
        r4 = "session";
        if (!(r5 === r4)) {
          r4 = {targetCreate: null};
          r5 = r6.create;
          r4.targetCreate = r5;
        } else {
          r5 = {targetSessionId: null};
          r6 = r6.sessionId;
          r5.targetSessionId = r6;
          r4 = r5;
        }
        r9 = r3;
        r8 = r4;
        r4 = H.spread(r9, r8);
        r2 = r3;
      }
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      return r1;
    }, env);
  }

  // F12503 · scheduleDraftTarget
  function make12503(env) {
    return H.capture(function scheduleDraftTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = r3.targetKind;
      r1 = "session";
      if (!(r2 === r1)) {
        r2 = r3.targetKind;
        r1 = "new";
        if (!(r2 === r1)) {
          r2 = r3.targetKind;
          r1 = "new_once";
          if (!(r2 === r1)) {
            r0 = void 0;
            return r0;
          }
        }
        r1 = {kind: null};
        r2 = r3.targetKind;
        r1.kind = r2;
        r2 = r3.targetCreate;
        if (!(r2)) {
          r2 = {};
        } else {
          r4 = {create: null};
          r5 = r3.targetCreate;
          r4.create = r5;
          r2 = r4;
        }
        r7 = r1;
        r6 = r2;
        r2 = H.spread(r7, r6);
        return r1;
      }
      r5 = r3.targetSessionId;
      r0 = null;
      r0 = r5 == r0;
      r2 = void 0;
      if (!(r0)) {
        r4 = r5.trim;
        r2 = Reflect.apply(r4, r5, []);
      }
      r1 = void 0;
      if (r2) {
        r2 = {kind: "session", sessionId: null};
        r4 = r3.targetSessionId;
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r2.sessionId = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F12504 · scheduleDraftPatch
  function make12504(env) {
    return H.capture(function scheduleDraftPatch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r7 = arg2;
            r3 = {};
            r5 = r8.title;
            r4 = r5.trim;
            r5 = Reflect.apply(r4, r5, []);
            r6 = r7.title;
            r4 = r6.trim;
            r4 = Reflect.apply(r4, r6, []);
            if (r5 === r4) { block = 60; continue; }
            r5 = r8.title;
            r4 = r5.trim;
            r4 = Reflect.apply(r4, r5, []);
            r3.title = r4;
          case 60:
            r5 = r8.prompt;
            r4 = r7.prompt;
            if (r5 === r4) { block = 88; continue; }
            r4 = r8.prompt;
            r3.prompt = r4;
          case 88:
            r5 = r8.rrule;
            r4 = r5.trim;
            r5 = Reflect.apply(r4, r5, []);
            r13 = "";
            if (r5 === r13) { block = 178; continue; }
            r9 = r7.kind;
            r4 = "rrule";
            r6 = r13;
            if (!(r9 === r4)) { block = 145; continue; }
            r4 = r7.rrule;
            r0 = null;
            if (!(r4 == r0)) { block = 142; continue; }
            r4 = r13;
          case 142:
            r6 = r4;
          case 145:
            r4 = r6.trim;
            r4 = Reflect.apply(r4, r6, []);
            if (r5 === r4) { block = 178; continue; }
            r4 = {kind: "rrule", rrule: null};
            r4.rrule = r5;
            r3.timing = r4;
          case 178:
            r4 = r8.targetKind;
            r9 = "session";
            if (r4 === r9) { block = 290; continue; }
            r5 = r8.targetKind;
            r4 = "new";
            if (r5 === r4) { block = 227; continue; }
            r6 = r8.targetKind;
            r5 = "new_once";
            r4 = void 0;
            if (!(r6 === r5)) { block = 356; continue; }
          case 227:
            r5 = {kind: null};
            r6 = r8.targetKind;
            r5.kind = r6;
            r6 = r8.targetCreate;
            if (r6) { block = 256; continue; }
            r6 = {};
            block = 275; continue;
          case 256:
            r10 = {create: null};
            r11 = r8.targetCreate;
            r10.create = r11;
            r6 = r10;
          case 275:
            r18 = r5;
            r17 = r6;
            r6 = H.spread(r18, r17);
            r4 = r5;
            block = 356; continue;
          case 290:
            r11 = r8.targetSessionId;
            r0 = null;
            r0 = r11 == r0;
            r6 = void 0;
            if (r0) { block = 316; continue; }
            r10 = r11.trim;
            r6 = Reflect.apply(r10, r11, []);
          case 316:
            r5 = void 0;
            if (!r6) { block = 353; continue; }
            r6 = {kind: "session", sessionId: null};
            r10 = r8.targetSessionId;
            r8 = r10.trim;
            r8 = Reflect.apply(r8, r10, []);
            r6.sessionId = r8;
            r5 = r6;
          case 353:
            r4 = r5;
          case 356:
            if (!r4) { block = 858; continue; }
            r6 = r13;
            if (!r4) { block = 511; continue; }
            r5 = r4.kind;
            if (r5 === r9) { block = 482; continue; }
            r12 = r4.kind;
            r5 = r4.create;
            r0 = null;
            r2 = r5 == r0;
            r10 = void 0;
            if (r2) { block = 407; continue; }
            r10 = r5.cwd;
          case 407:
            if (!(r10 == r0)) { block = 414; continue; }
            r10 = r13;
          case 414:
            r5 = r4.create;
            r2 = r5 == r0;
            r11 = void 0;
            if (r2) { block = 434; continue; }
            r11 = r5.agentPreset;
          case 434:
            if (!(r11 == r0)) { block = 441; continue; }
            r11 = r13;
          case 441:
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r5 = ":";
            r19 = r13;
            r18 = r12;
            r17 = r5;
            r16 = r10;
            r15 = r5;
            r14 = r11;
            r6 = Reflect.apply(r8, r19, [r18, r17, r16, r15, r14]);
            block = 511; continue;
          case 482:
            r10 = r4.sessionId;
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r5 = "session:";
            r6 = Reflect.apply(r8, r5, [r10]);
          case 511:
            r5 = env;
            r5 = r5[6];
            r1 = void 0;
            r10 = Reflect.apply(r5, r1, [r7]);
            r5 = r10.targetKind;
            if (r5 === r9) { block = 633; continue; }
            r7 = r10.targetKind;
            r5 = "new";
            if (r7 === r5) { block = 570; continue; }
            r8 = r10.targetKind;
            r5 = "new_once";
            r7 = void 0;
            if (!(r8 === r5)) { block = 699; continue; }
          case 570:
            r5 = {kind: null};
            r8 = r10.targetKind;
            r5.kind = r8;
            r8 = r10.targetCreate;
            if (r8) { block = 599; continue; }
            r8 = {};
            block = 618; continue;
          case 599:
            r11 = {create: null};
            r12 = r10.targetCreate;
            r11.create = r12;
            r8 = r11;
          case 618:
            r18 = r5;
            r17 = r8;
            r8 = H.spread(r18, r17);
            r7 = r5;
            block = 699; continue;
          case 633:
            r11 = r10.targetSessionId;
            r0 = null;
            r0 = r11 == r0;
            r8 = void 0;
            if (r0) { block = 659; continue; }
            r5 = r11.trim;
            r8 = Reflect.apply(r5, r11, []);
          case 659:
            r5 = void 0;
            if (!r8) { block = 696; continue; }
            r8 = {kind: "session", sessionId: null};
            r11 = r10.targetSessionId;
            r10 = r11.trim;
            r10 = Reflect.apply(r10, r11, []);
            r8.sessionId = r10;
            r5 = r8;
          case 696:
            r7 = r5;
          case 699:
            r5 = r13;
            if (!r7) { block = 848; continue; }
            r8 = r7.kind;
            if (r8 === r9) { block = 819; continue; }
            r12 = r7.kind;
            r8 = r7.create;
            r0 = null;
            r2 = r8 == r0;
            r11 = void 0;
            if (r2) { block = 744; continue; }
            r11 = r8.cwd;
          case 744:
            if (!(r11 == r0)) { block = 751; continue; }
            r11 = r13;
          case 751:
            r8 = r7.create;
            r2 = r8 == r0;
            r10 = void 0;
            if (r2) { block = 771; continue; }
            r10 = r8.agentPreset;
          case 771:
            if (!(r10 == r0)) { block = 778; continue; }
            r10 = r13;
          case 778:
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r9 = r8.concat;
            r8 = ":";
            r19 = r13;
            r18 = r12;
            r17 = r8;
            r16 = r11;
            r15 = r8;
            r14 = r10;
            r5 = Reflect.apply(r9, r19, [r18, r17, r16, r15, r14]);
            block = 848; continue;
          case 819:
            r9 = r7.sessionId;
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r8 = r7.concat;
            r7 = "session:";
            r5 = Reflect.apply(r8, r7, [r9]);
          case 848:
            if (r6 === r5) { block = 858; continue; }
            r3.target = r4;
          case 858:
            return r3;
        }
      }
    }, env);
  }

  // F12505 · scheduleReapplyDraft
  function make12505(env) {
    return H.capture(function scheduleReapplyDraft(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r2 = arg3;
      r1 = env;
      r4 = r1[6];
      r0 = void 0;
      r1 = arg2;
      r5 = Reflect.apply(r4, r0, [r1]);
      r1 = {};
      r8 = r1;
      r7 = r5;
      r4 = H.spread(r8, r7);
      r4 = r2.title;
      if (!(r4 === r0)) {
        r4 = r3.title;
      } else {
        r4 = r5.title;
      }
      H.own(r1, "title", r4);
      r4 = r2.prompt;
      if (!(r4 === r0)) {
        r4 = r3.prompt;
      } else {
        r4 = r5.prompt;
      }
      H.own(r1, "prompt", r4);
      r4 = r2.timing;
      if (!(r4 === r0)) {
        r4 = r3.rrule;
      } else {
        r4 = r5.rrule;
      }
      H.own(r1, "rrule", r4);
      r2 = r2.target;
      if (!(r2 === r0)) {
        r2 = {targetKind: null, targetSessionId: null, targetCreate: null};
        r4 = r3.targetKind;
        r2.targetKind = r4;
        r4 = r3.targetSessionId;
        r2.targetSessionId = r4;
        r3 = r3.targetCreate;
        r2.targetCreate = r3;
      } else {
        r2 = {};
      }
      r8 = r1;
      r7 = r2;
      r2 = H.spread(r8, r7);
      return r1;
    }, env);
  }

  // F12506 · sourceScheduleText
  function make12506(env) {
    return H.capture(function sourceScheduleText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = env[2];
      const value6 = value2[0];
      const value7 = value(value6);
      const get_SOURCE_LANGUAGE = value7.SOURCE_LANGUAGE;
      return get_translate(value5, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F12507
  function make12507(env) {
    return H.capture(function fn12507(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r1 = {key: null, label: null};
      r1.key = r6;
      r2 = env;
      r4 = r2[3];
      r2 = "all";
      if (!(r6 === r2)) {
        r2 = "agentTeamSchedule.filter.inactive";
        r3 = "inactive";
        if (!(r6 === r3)) {
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r3 = "agentTeamSchedule.";
          r2 = Reflect.apply(r5, r3, [r6]);
        }
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
      } else {
        r3 = "common.all";
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      r1.label = r2;
      return r1;
    }, env);
  }

  // F23759
  function make23759(env) {
    return H.capture(function fn23759(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r8 = r4.scheduledAt;
      r5 = void 0;
      if (!(!(typeof r8 === "string"))) {
        r2 = "";
        r5 = void 0;
        if (!(r8 === r2)) {
          r2 = globalThis;
          r7 = H.globalValue("Date");
          r3 = r7.parse;
          r3 = Reflect.apply(r3, r7, [r8]);
          r7 = H.globalValue("Number");
          r2 = r7.isFinite;
          r7 = Reflect.apply(r2, r7, [r3]);
          r2 = void 0;
          if (r7) {
            r2 = r3;
          }
          r5 = r2;
        }
      }
      r1 = null;
      if (!(!(r5 == r1))) {
        r2 = globalThis;
        r2 = H.globalValue("Number");
        r5 = r2.POSITIVE_INFINITY;
      }
      r3 = arg2;
      r10 = r3.scheduledAt;
      r2 = void 0;
      if (!(!(typeof r10 === "string"))) {
        r7 = "";
        r2 = void 0;
        if (!(r10 === r7)) {
          r8 = globalThis;
          r9 = H.globalValue("Date");
          r7 = r9.parse;
          r7 = Reflect.apply(r7, r9, [r10]);
          r9 = H.globalValue("Number");
          r8 = r9.isFinite;
          r8 = Reflect.apply(r8, r9, [r7]);
          r6 = void 0;
          if (r8) {
            r6 = r7;
          }
          r2 = r6;
        }
      }
      if (!(!(r2 == r1))) {
        r6 = globalThis;
        r6 = H.globalValue("Number");
        r2 = r6.POSITIVE_INFINITY;
      }
      r2 = r5 - r2;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r5 = r4.id;
        r4 = r5.localeCompare;
        r3 = r3.id;
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F23760
  function make23760(env) {
    return H.capture(function fn23760(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r6 = r7.status;
            r5 = "paused";
            if (r6 === r5) { block = 58; continue; }
            r5 = r7.status;
            r8 = "ended";
            if (r5 === r8) { block = 58; continue; }
            r6 = r7.status;
            r5 = "active";
            if (r6 === r5) { block = 58; continue; }
            r6 = r7.state;
            if (!(r6 === r5)) { block = 56; continue; }
            r8 = r5;
          case 56:
            block = 63; continue;
          case 58:
            r8 = r7.status;
          case 63:
            r6 = env;
            r5 = r6[0];
            r9 = "inactive";
            if (r5 === r9) { block = 95; continue; }
            r9 = "all";
            r2 = r5 !== r9;
            if (!r2) { block = 93; continue; }
            r2 = r8 !== r5;
          case 93:
            block = 103; continue;
          case 95:
            r5 = "active";
            r2 = r8 === r5;
          case 103:
            if (r2) { block = 419; continue; }
            r10 = r6[1];
            r5 = "";
            if (r10 === r5) { block = 415; continue; }
            r8 = r7.title;
            r5 = r8.toLowerCase;
            r8 = Reflect.apply(r5, r8, []);
            r5 = r8.includes;
            r5 = Reflect.apply(r5, r8, [r10]);
            if (r5) { block = 176; continue; }
            r9 = r7.prompt;
            r8 = r9.toLowerCase;
            r9 = Reflect.apply(r8, r9, []);
            r8 = r9.includes;
            r5 = Reflect.apply(r8, r9, [r10]);
          case 176:
            if (r5) { block = 413; continue; }
            r8 = globalThis;
            r8 = H.globalValue("Set");
            r9 = r7.sessionId;
            r10 = [];
            r10[0] = r9;
            r9 = r7.involvedSessionIds;
            r3 = null;
            if (!(r9 == r3)) { block = 219; continue; }
            r9 = [];
          case 219:
            r1 = 1;
            r15 = r10;
            r14 = r9;
            r13 = r1;
            r0 = H.append(r15, r14, r13);
            r9 = r7.targetSessionId;
            H.own(r10, r0, r9, true);
            r9 = r7.target;
            r4 = r9 == r3;
            r2 = void 0;
            r11 = void 0;
            if (r4) { block = 267; continue; }
            r11 = r9.kind;
          case 267:
            r9 = "session";
            if (r11 === r9) { block = 306; continue; }
            r9 = r7.target;
            r4 = r9 == r3;
            r12 = void 0;
            if (r4) { block = 294; continue; }
            r12 = r9.kind;
          case 294:
            r11 = "new_once";
            r9 = void 0;
            if (!(r12 === r11)) { block = 316; continue; }
          case 306:
            r11 = r7.target;
            r9 = r11.sessionId;
          case 316:
            r0 = r0 + r1;
            H.own(r10, r0, r9, true);
            r9 = r7.lastDelivery;
            r3 = r9 == r3;
            r7 = void 0;
            if (r3) { block = 346; continue; }
            r7 = r9.targetSessionId;
          case 346:
            r0 = r0 + r1;
            H.own(r10, r0, r7, true);
            r9 = r10.filter;
            r7 = make23762(r2);
            r15 = Reflect.apply(r9, r10, [r7]);
            r9 = void 0;
            r16 = r9;
            r7 = Reflect.construct(r8, [r15]);
            r8 = [];
            r13 = 0;
            r14 = H.isObject(r7) ? r7 : r9;
            r15 = r8;
            r0 = H.append(r15, r14, r13);
            r7 = r8.some;
            r6 = make32337(r6);
            r5 = Reflect.apply(r7, r8, [r6]);
          case 413:
            return r5;
          case 415:
            r2 = true;
            return r2;
          case 419:
            r2 = false;
            return r2;
        }
      }
    }, env);
  }

  // F23761
  function make23761(env) {
    return H.capture(function fn23761(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r0 = 1;
            if (!(r6 >= r0)) { block = 17; continue; }
            r0 = 7;
            if (r6 <= r0) { block = 34; continue; }
          case 17:
            r2 = globalThis;
            r2 = H.globalValue("String");
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, [r6]);
            block = 72; continue;
          case 34:
            r3 = env;
            r4 = r3[0];
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r3 = "misc.schedule.weekdayName.";
            r3 = Reflect.apply(r5, r3, [r6]);
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r3]);
          case 72:
            return r2;
        }
      }
    }, env);
  }

  // F23762
  function make23762(env) {
    return H.capture(function fn23762(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F32337
  function make32337(env) {
    return H.capture(function fn32337(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      const get_includes = value.includes;
      const value2 = env[1];
      return Reflect.apply(get_includes, value, [value2]);
    }, env);
  }

  return make1798(void 0);
};
