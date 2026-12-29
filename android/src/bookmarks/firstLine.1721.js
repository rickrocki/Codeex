// Metro 1721 · firstLine
module.exports = function(H) {
  // F1722
  function make1722(env) {
    return H.capture(function module1721(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make11839(void 0);
      const fn_firstLine = make11840(void 0);
      scope[7] = fn_firstLine;
      const fn_narrowScheduleRecord = make11842(scope);
      scope[8] = fn_narrowScheduleRecord;
      const fn_weekdayLabel = make11843(scope);
      scope[9] = fn_weekdayLabel;
      scope[11] = make11845(scope);
      scope[12] = make11846(void 0);
      const fn_scheduleFrequency = make11847(scope);
      scope[13] = fn_scheduleFrequency;
      const fn_scheduleTailCard = make11848(scope);
      scope[14] = fn_scheduleTailCard;
      const fn_extensionTailCard = make11850(scope);
      scope[15] = fn_extensionTailCard;
      const fn_planTailCard = make11851(scope);
      scope[16] = fn_planTailCard;
      const fn_deliverableFileLabel = make11852(void 0);
      scope[17] = fn_deliverableFileLabel;
      const fn_deliverableRows = make11853(scope);
      scope[18] = fn_deliverableRows;
      const fn_formatDeliverableDuration = make11854(void 0);
      scope[19] = fn_formatDeliverableDuration;
      const fn_deliverableKindOf = make11859(scope);
      scope[24] = fn_deliverableKindOf;
      const fn_fileTypeLabel = make11861(scope);
      scope[25] = fn_fileTypeLabel;
      const fn_outlistExtraRows = make11865(scope);
      scope[27] = fn_outlistExtraRows;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DELIVERABLE_MAX_COLUMNS = void 0;
      exports.DELIVERABLE_TILE_GAP = void 0;
      exports.DELIVERABLE_TILE_MIN_WIDTH = void 0;
      exports.OUTLIST_MAX_ITEMS = void 0;
      exports.clockLabel = make11841(void 0);
      exports.deliverableColumns = make11858(scope);
      exports.deliverableFileLabel = fn_deliverableFileLabel;
      exports.deliverableKindOf = fn_deliverableKindOf;
      exports.deliverableLocalSaved = make11869(void 0);
      exports.deliverableMeta = make11855(scope);
      exports.deliverableNewerVersions = make11868(void 0);
      exports.deliverableOpenable = make11860(void 0);
      exports.deliverableRows = fn_deliverableRows;
      exports.deliverableVersionMenu = make11857(scope);
      exports.deliverableVersionOf = make11856(void 0);
      exports.extensionTailCard = fn_extensionTailCard;
      exports.fileTypeLabel = fn_fileTypeLabel;
      exports.firstLine = fn_firstLine;
      exports.formatDeliverableDuration = fn_formatDeliverableDuration;
      exports.narrowScheduleRecord = fn_narrowScheduleRecord;
      exports.outlistExtraRows = fn_outlistExtraRows;
      exports.outlistHiddenNote = make11867(scope);
      exports.outlistImageOf = make11864(void 0);
      exports.outlistPageOfCall = make11863(scope);
      exports.outlistRows = make11866(scope);
      exports.planTailCard = fn_planTailCard;
      exports.planTitle = make11849(void 0);
      exports.scheduleFrequency = fn_scheduleFrequency;
      exports.scheduleTailCard = fn_scheduleTailCard;
      exports.sourceTailText = void 0;
      exports.turnTailCardsOf = make11862(scope);
      exports.weekdayLabel = fn_weekdayLabel;
      exports.zoneLabel = make11844(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_mergeDomains = imported.mergeDomains;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_MESSAGES = imported2.MESSAGES;
      const value4 = [];
      value4[0] = get_MESSAGES;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_MESSAGES2 = imported3.MESSAGES;
      value4[1] = get_MESSAGES2;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_MESSAGES3 = imported4.MESSAGES;
      value4[2] = get_MESSAGES3;
      const value7 = get_mergeDomains(value4);
      scope[2] = value7;
      const fn_sourceTailText = make11870(scope);
      scope[3] = fn_sourceTailText;
      exports.sourceTailText = fn_sourceTailText;
      const value8 = [];
      const value9 = {key: "chat.schedule.unit.day", pluralKey: "chat.schedule.unitPlural.day", seconds: 86400};
      value8[0] = value9;
      const value10 = {key: "chat.schedule.unit.hour", pluralKey: "chat.schedule.unitPlural.hour", seconds: 3600};
      value8[1] = value10;
      const value11 = {key: "chat.schedule.unit.minute", pluralKey: "chat.schedule.unitPlural.minute", seconds: 60};
      value8[2] = value11;
      const value12 = {key: "chat.schedule.unit.second", pluralKey: "chat.schedule.unitPlural.second", seconds: 1};
      value8[3] = value12;
      scope[4] = value8;
      const value13 = ["chat.schedule.weekday.1", "chat.schedule.weekday.2", "chat.schedule.weekday.3", "chat.schedule.weekday.4", "chat.schedule.weekday.5", "chat.schedule.weekday.6", "chat.schedule.weekday.7"];
      scope[5] = value13;
      const value14 = {"Asia/Shanghai": "chat.schedule.zoneShanghai", UTC: "UTC+00:00"};
      scope[10] = value14;
      exports.DELIVERABLE_TILE_MIN_WIDTH = 330;
      scope[20] = 330;
      exports.DELIVERABLE_MAX_COLUMNS = 2;
      scope[21] = 2;
      exports.DELIVERABLE_TILE_GAP = 10;
      scope[22] = 10;
      const value15 = {png: "image", jpg: "image", jpeg: "image", gif: "image", webp: "image", heic: "image", bmp: "image", svg: "svg", mp4: "video", m4v: "video", mov: "video", webm: "video", mp3: "audio", m4a: "audio", wav: "audio", ogg: "audio", flac: "audio", docx: "docx", xlsx: "xlsx", pptx: "pptx", pdf: "pdf", txt: "text", md: "text", markdown: "text", log: "text", json: "text", csv: "text", tsv: "text", yml: "text", yaml: "text", toml: "text", ini: "text", conf: "text", xml: "text", html: "web", htm: "web", srt: "text", vtt: "text", ts: "text", tsx: "text", js: "text", jsx: "text", mjs: "text", cjs: "text", py: "text", rb: "text", go: "text", rs: "text", java: "text", kt: "text", swift: "text", c: "text", h: "text", cpp: "text", cs: "text", sh: "text", sql: "text", zip: "archive", rar: "archive", "7z": "archive", tar: "archive", gz: "archive", bz2: "archive"};
      scope[23] = value15;
      exports.OUTLIST_MAX_ITEMS = 20;
      scope[26] = 20;
      return void 0;
    }, env);
  }

  // F11839 · parseJson
  function make11839(env) {
    return H.capture(function parseJson(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              if (!(typeof r2 === "string")) { block = 54; continue; }
              r0 = r2.trim;
              r1 = Reflect.apply(r0, r2, []);
              r0 = "";
              if (r1 === r0) { block = 54; continue; }
              handler = 48;
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r0 = Reflect.apply(r0, r1, [r2]);
              handler = -1;
              return r0;
            case 48:
              handler = -1;
              r0 = caught;
              r0 = void 0;
              return r0;
            case 54:
              handler = -1;
              r0 = void 0;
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

  // F11840 · firstLine
  function make11840(env) {
    return H.capture(function firstLine(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r4 = void 0;
              r1 = void 0;
              r2 = r3.split;
              r0 = new RegExp("\\r?\\n", "u");
              r0 = Reflect.apply(r2, r3, [r0]);
              r3 = r0;
              r2 = H.begin(r3);
              r0 = "";
            case 41:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r5 = r2;
              if (r5 === r4) { block = 88; continue; }
              handler = 81;
              r5 = r6.trim;
              r5 = Reflect.apply(r5, r6, []);
              r1 = r5;
              if (!(r5 === r0)) { block = 73; continue; }
              block = 41; continue;
            case 73:
              handler = -1;
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 81:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 88:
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

  // F11841 · clockLabel
  function make11841(env) {
    return H.capture(function clockLabel(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\.\\d+$", "u");
      const value2 = Reflect.apply(get_replace, arg1, [value, ""]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp(":00$", "u");
      return Reflect.apply(get_replace2, value2, [value3, ""]);
    }, env);
  }

  // F11842 · narrowScheduleRecord
  function make11842(env) {
    return H.capture(function narrowScheduleRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r2 = r4.id;
      r13 = "";
      r8 = r13;
      if (!(!(typeof r2 === "string"))) {
        r8 = r4.id;
      }
      r2 = r4.kind;
      r3 = r4.title;
      r0 = void 0;
      r7 = void 0;
      if (!(!(typeof r3 === "string"))) {
        r5 = r4.title;
        r3 = r5.trim;
        r3 = Reflect.apply(r3, r5, []);
        r7 = void 0;
        if (!(r3 === r13)) {
          r5 = r4.title;
          r3 = r5.trim;
          r7 = Reflect.apply(r3, r5, []);
        }
      }
      r5 = r4.prompt;
      r3 = r13;
      if (!(!(typeof r5 === "string"))) {
        r3 = r4.prompt;
      }
      r6 = r4.scheduledAt;
      r5 = void 0;
      if (!(!(typeof r6 === "string"))) {
        r5 = r4.scheduledAt;
      }
      if (!(r8 === r13)) {
        r6 = {id: null, title: null, prompt: null};
        r6.id = r8;
        r1 = null;
        if (!(!(r7 == r1))) {
          r8 = env;
          r8 = r8[7];
          r7 = Reflect.apply(r8, r0, [r3]);
        }
        r6.title = r7;
        r6.prompt = r3;
        if (!(r5 === r0)) {
          r3 = {scheduledAt: null};
          r3.scheduledAt = r5;
        } else {
          r3 = {};
        }
        r16 = r6;
        r15 = r3;
        r3 = H.spread(r16, r15);
        r3 = r6.title;
        if (!(r3 === r13)) {
          r5 = "after";
          if (!(r5 === r2)) {
            r3 = "at";
            if (!(r3 === r2)) {
              r8 = "every";
              if (!(r8 === r2)) {
                r9 = "daily";
                if (!(r9 === r2)) {
                  r10 = "weekly";
                  if (!(r10 === r2)) {
                    r11 = "cron";
                    if (!(r11 === r2)) {
                      r12 = "rrule";
                      if (!(r12 === r2)) {
                        return r0;
                      }
                      r7 = r4.rrule;
                      r2 = void 0;
                      if (!(!(typeof r7 === "string"))) {
                        r14 = r4.rrule;
                        r7 = r14.trim;
                        r7 = Reflect.apply(r7, r14, []);
                        r2 = void 0;
                        if (!(r7 === r13)) {
                          r7 = {};
                          r16 = r7;
                          r15 = r6;
                          r13 = H.spread(r16, r15);
                          H.own(r7, "kind", r12);
                          r12 = r4.rrule;
                          H.own(r7, "rrule", r12);
                          r14 = r4.rrule;
                          r13 = new RegExp("^DTSTART;TZID=([^:]+):", "m");
                          r12 = r13.exec;
                          r13 = Reflect.apply(r12, r13, [r14]);
                          r12 = void 0;
                          if (!(r13 === r1)) {
                            r14 = r13[1];
                            r13 = r14.trim;
                            r12 = Reflect.apply(r13, r14, []);
                          }
                          if (!(r12 === r0)) {
                            r14 = r4.rrule;
                            r13 = new RegExp("^DTSTART;TZID=([^:]+):", "m");
                            r12 = r13.exec;
                            r12 = Reflect.apply(r12, r13, [r14]);
                            r13 = void 0;
                            if (!(r12 === r1)) {
                              r14 = r12[1];
                              r12 = r14.trim;
                              r13 = Reflect.apply(r12, r14, []);
                            }
                            r12 = {timeZone: null};
                            r12.timeZone = r13;
                          } else {
                            r12 = {};
                          }
                          r16 = r7;
                          r15 = r12;
                          r12 = H.spread(r16, r15);
                          r2 = r7;
                        }
                      }
                      return r2;
                    }
                    r7 = r4.expression;
                    r2 = void 0;
                    if (!(!(typeof r7 === "string"))) {
                      r7 = r4.timeZone;
                      r2 = void 0;
                      if (!(!(typeof r7 === "string"))) {
                        r7 = {};
                        r16 = r7;
                        r15 = r6;
                        r12 = H.spread(r16, r15);
                        H.own(r7, "kind", r11);
                        r11 = r4.expression;
                        H.own(r7, "expression", r11);
                        r11 = r4.timeZone;
                        H.own(r7, "timeZone", r11);
                        r2 = r7;
                      }
                    }
                    return r2;
                  }
                  r7 = r4.time;
                  r2 = void 0;
                  if (!(!(typeof r7 === "string"))) {
                    r7 = r4.timeZone;
                    r2 = void 0;
                    if (!(!(typeof r7 === "string"))) {
                      r7 = globalThis;
                      r12 = H.globalValue("Array");
                      r11 = r12.isArray;
                      r7 = r4.weekdays;
                      r7 = Reflect.apply(r11, r12, [r7]);
                      r2 = void 0;
                      if (r7) {
                        r12 = r4.weekdays;
                        r11 = r12.every;
                        r7 = make23397(r0);
                        r7 = Reflect.apply(r11, r12, [r7]);
                        r2 = void 0;
                        if (r7) {
                          r7 = {};
                          r16 = r7;
                          r15 = r6;
                          r11 = H.spread(r16, r15);
                          H.own(r7, "kind", r10);
                          r10 = r4.time;
                          H.own(r7, "time", r10);
                          r10 = r4.timeZone;
                          H.own(r7, "timeZone", r10);
                          r10 = r4.weekdays;
                          H.own(r7, "weekdays", r10);
                          r2 = r7;
                        }
                      }
                    }
                  }
                  return r2;
                }
                r7 = r4.time;
                r2 = void 0;
                if (!(!(typeof r7 === "string"))) {
                  r7 = r4.timeZone;
                  r2 = void 0;
                  if (!(!(typeof r7 === "string"))) {
                    r7 = {};
                    r16 = r7;
                    r15 = r6;
                    r10 = H.spread(r16, r15);
                    H.own(r7, "kind", r9);
                    r9 = r4.time;
                    H.own(r7, "time", r9);
                    r9 = r4.timeZone;
                    H.own(r7, "timeZone", r9);
                    r2 = r7;
                  }
                }
                return r2;
              }
              r7 = r4.everySeconds;
              r2 = void 0;
              if (!(!(typeof r7 === "number"))) {
                r7 = {};
                r16 = r7;
                r15 = r6;
                r9 = H.spread(r16, r15);
                H.own(r7, "kind", r8);
                r8 = r4.everySeconds;
                H.own(r7, "everySeconds", r8);
                r2 = r7;
              }
              return r2;
            }
            r2 = {};
            r16 = r2;
            r15 = r6;
            r7 = H.spread(r16, r15);
            H.own(r2, "kind", r3);
            return r2;
          }
          r3 = r4.afterSeconds;
          r2 = void 0;
          if (!(!(typeof r3 === "number"))) {
            r3 = {};
            r16 = r3;
            r15 = r6;
            r6 = H.spread(r16, r15);
            H.own(r3, "kind", r5);
            r4 = r4.afterSeconds;
            H.own(r3, "afterSeconds", r4);
            r2 = r3;
          }
          return r2;
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F11843 · weekdayLabel
  function make11843(env) {
    return H.capture(function weekdayLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arguments[1];
              r3 = void 0;
              if (!(r4 === r3)) { block = 16; continue; }
              r0 = env;
              r4 = r0[3];
            case 16:
              handler = -1;
              r0 = H.scope(env);
              r1 = arg1;
              r0[0] = r4;
              r9 = void 0;
              r8 = globalThis;
              r2 = H.globalValue("Set");
              r5 = void 0;
              r16 = r5;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r5;
              r7 = r1;
              r5 = H.begin(r7);
              r6 = 7;
              r1 = 1;
            case 63:
              handler = -1;
              r10 = r7;
              step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
              r10 = r5;
              if (r10 === r3) { block = 136; continue; }
              handler = 129;
              r9 = r12;
              r11 = H.globalValue("Number");
              r10 = r11.isInteger;
              r10 = Reflect.apply(r10, r11, [r12]);
              if (!r10) { block = 127; continue; }
              r10 = r9;
              if (!(r10 >= r1)) { block = 127; continue; }
              r10 = r9;
              if (!(r10 <= r6)) { block = 127; continue; }
              r11 = r2.add;
              r10 = r9;
              r10 = Reflect.apply(r11, r2, [r10]);
            case 127:
              handler = 129;
              block = 63; continue;
            case 129:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 136:
              handler = -1;
              r5 = [];
              r13 = 0;
              r15 = r5;
              r14 = r2;
              r1 = H.append(r15, r14, r13);
              r2 = r5.sort;
              r1 = make23398(r3);
              r2 = Reflect.apply(r2, r5, [r1]);
              r1 = r2.map;
              r0 = make23399(r0);
              r2 = Reflect.apply(r1, r2, [r0]);
              r1 = r2.join;
              r0 = "chat.schedule.weekdayJoin";
              r0 = Reflect.apply(r4, r3, [r0]);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F11844 · zoneLabel
  function make11844(env) {
    return H.capture(function zoneLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r2[3];
      }
      r1 = arg1;
      r2 = r2[10];
      r3 = r2[r1];
      if (!(r3 === r0)) {
        r5 = r3.startsWith;
        r2 = "chat.";
        r5 = Reflect.apply(r5, r3, [r2]);
        r2 = r3;
        if (r5) {
          r2 = Reflect.apply(r4, r0, [r3]);
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F11845 · rruleFrequencyRule
  function make11845(env) {
    return H.capture(function rruleFrequencyRule(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r2 = new RegExp("^DTSTART(?:;TZID=[^:]+)?:(\\d{8})T(\\d{2})(\\d{2})(\\d{2})Z?$", "m");
              r1 = r2.exec;
              r1 = Reflect.apply(r1, r2, [r5]);
              r3 = null;
              if (r1 === r3) { block = 683; continue; }
              r4 = new RegExp("^RRULE:(.+)$", "m");
              r2 = r4.exec;
              r4 = Reflect.apply(r2, r4, [r5]);
              if (r4 === r3) { block = 681; continue; }
              r2 = globalThis;
              r5 = H.globalValue("Map");
              r6 = void 0;
              r20 = r6;
              r5 = Reflect.construct(r5, []);
              r6 = H.isObject(r5) ? r5 : r6;
              r7 = r4[1];
              r5 = r7.split;
              r4 = ";";
              r4 = Reflect.apply(r5, r7, [r4]);
              r7 = r4;
              r5 = H.begin(r7);
              r4 = "=";
            case 126:
              handler = -1;
              r10 = r7;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r10 = r5;
              if (r10 === r0) { block = 304; continue; }
              handler = 297;
              r10 = r11.split;
              r11 = Reflect.apply(r10, r11, [r4]);
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r0;
              r12 = void 0;
              if (r11) { block = 181; continue; }
              r12 = r14;
            case 181:
              handler = 297;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 214; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r0;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 214; continue; }
              r12 = r14;
              r11 = r13;
            case 214:
              handler = 297;
              r8 = r12;
              if (r11) { block = 223; continue; }
              H.close(r10, false);
            case 223:
              handler = 297;
              r10 = r9;
              if (r10 === r0) { block = 292; continue; }
              r10 = r8;
              if (r10 === r0) { block = 292; continue; }
              r12 = r6.set;
              r11 = r9;
              r10 = r11.trim;
              r11 = Reflect.apply(r10, r11, []);
              r10 = r11.toUpperCase;
              r11 = Reflect.apply(r10, r11, []);
              r13 = r8;
              r10 = r13.trim;
              r13 = Reflect.apply(r10, r13, []);
              r10 = r13.toUpperCase;
              r10 = Reflect.apply(r10, r13, []);
              r10 = Reflect.apply(r12, r6, [r11, r10]);
            case 292:
              handler = 297;
              block = 126; continue;
            case 297:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 304:
              handler = -1;
              r5 = r6.has;
              r4 = "COUNT";
              r4 = Reflect.apply(r5, r6, [r4]);
              if (r4) { block = 679; continue; }
              r5 = r6.has;
              r4 = "UNTIL";
              r4 = Reflect.apply(r5, r6, [r4]);
              if (r4) { block = 679; continue; }
              r5 = r6.has;
              r4 = "BYSECOND";
              r4 = Reflect.apply(r5, r6, [r4]);
              if (r4) { block = 679; continue; }
              r5 = r6.get;
              r4 = "FREQ";
              r4 = Reflect.apply(r5, r6, [r4]);
              r7 = r6.get;
              r5 = "BYHOUR";
              r9 = Reflect.apply(r7, r6, [r5]);
              if (!(r9 == r3)) { block = 410; continue; }
              r9 = r1[2];
            case 410:
              handler = -1;
              r5 = r9.padStart;
              r8 = "0";
              r7 = 2;
              r9 = Reflect.apply(r5, r9, [r7, r8]);
              r10 = r6.get;
              r5 = "BYMINUTE";
              r5 = Reflect.apply(r10, r6, [r5]);
              if (!(r5 == r3)) { block = 455; continue; }
              r5 = r1[3];
            case 455:
              handler = -1;
              r3 = r5.padStart;
              r17 = Reflect.apply(r3, r5, [r7, r8]);
              r15 = r1[4];
              r2 = H.globalValue("HermesInternal");
              r5 = r2.concat;
              r3 = ":";
              r20 = "";
              r19 = r9;
              r18 = r3;
              r16 = r3;
              r2 = Reflect.apply(r5, r20, [r19, r18, r17, r16, r15]);
              r3 = "DAILY";
              if (r4 === r3) { block = 663; continue; }
              r3 = "WEEKLY";
              if (r4 === r3) { block = 528; continue; }
              return r0;
            case 528:
              handler = -1;
              r3 = H.scope(null);
              r4 = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
              r3[0] = r4;
              r5 = r6.get;
              r4 = "BYDAY";
              r6 = Reflect.apply(r5, r6, [r4]);
              if (r6 === r0) { block = 616; continue; }
              r5 = r6.split;
              r4 = ",";
              r5 = Reflect.apply(r5, r6, [r4]);
              r4 = r5.map;
              r3 = make23400(r3);
              r5 = Reflect.apply(r4, r5, [r3]);
              r4 = r5.filter;
              r3 = make23401(r0);
              r3 = Reflect.apply(r4, r5, [r3]);
              block = 643; continue;
            case 616:
              handler = -1;
              r4 = env;
              r4 = r4[12];
              r1 = r1[1];
              r4 = Reflect.apply(r4, r0, [r1]);
              r1 = [];
              r1[0] = r4;
              r3 = r1;
            case 643:
              handler = -1;
              r1 = {kind: "weekly", time: null, weekdays: null};
              r1.time = r2;
              r1.weekdays = r3;
              return r1;
            case 663:
              handler = -1;
              r1 = {kind: "daily", time: null};
              r1.time = r2;
              return r1;
            case 679:
              handler = -1;
              return r0;
            case 681:
              handler = -1;
              return r0;
            case 683:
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

  // F11846 · weekdayOfDate
  function make11846(env) {
    return H.capture(function weekdayOfDate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r11 = arg1;
      r5 = globalThis;
      r7 = H.globalValue("Date");
      r9 = H.globalValue("Date");
      r8 = r9.UTC;
      r10 = H.globalValue("Number");
      r6 = r11.slice;
      r0 = 4;
      r3 = 0;
      r6 = Reflect.apply(r6, r11, [r3, r0]);
      r4 = void 0;
      r6 = Reflect.apply(r10, r4, [r6]);
      r12 = H.globalValue("Number");
      r10 = r11.slice;
      r1 = 6;
      r10 = Reflect.apply(r10, r11, [r0, r1]);
      r10 = Reflect.apply(r12, r4, [r10]);
      r0 = 1;
      r0 = r10 - r0;
      r10 = H.globalValue("Number");
      r5 = r11.slice;
      r2 = 8;
      r5 = Reflect.apply(r5, r11, [r1, r2]);
      r5 = Reflect.apply(r10, r4, [r5]);
      r15 = Reflect.apply(r8, r9, [r6, r0, r5]);
      r6 = void 0;
      r16 = r6;
      r5 = Reflect.construct(r7, [r15]);
      r6 = H.isObject(r5) ? r5 : r6;
      r5 = r6.getUTCDay;
      r6 = Reflect.apply(r5, r6, []);
      r5 = 7;
      if (!(r6 === r3)) {
        r5 = r6;
      }
      return r5;
    }, env);
  }

  // F11847 · scheduleFrequency
  function make11847(env) {
    return H.capture(function scheduleFrequency(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r4 = env;
      r5 = arguments[1];
      r2 = void 0;
      if (!(!(r5 === r2))) {
        r5 = r4[3];
      }
      r7 = H.scope(null);
      r6 = arg1;
      r7[0] = r2;
      r9 = r6.kind;
      r8 = "after";
      if (!(r8 === r9)) {
        r8 = "at";
        if (!(r8 === r9)) {
          r8 = "every";
          if (!(r8 === r9)) {
            r11 = "daily";
            if (!(r11 === r9)) {
              r8 = "weekly";
              if (!(r8 === r9)) {
                r8 = "cron";
                if (!(r8 === r9)) {
                  r8 = "rrule";
                  if (!(r8 === r9)) {
                    r8 = "";
                    return r8;
                  }
                  r8 = r6.rrule;
                  r10 = void 0;
                  if (!(r8 === r10)) {
                    r9 = r4[11];
                    r8 = r6.rrule;
                    r10 = Reflect.apply(r9, r2, [r8]);
                  }
                  if (!(r10 === r2)) {
                    r9 = r6.timeZone;
                    r13 = "";
                    r8 = r13;
                    if (!(r9 === r2)) {
                      r15 = r5;
                      if (!(!(r5 === r2))) {
                        r15 = r4[3];
                      }
                      r12 = r4[10];
                      r14 = r12[r9];
                      if (!(r14 === r2)) {
                        r16 = r14.startsWith;
                        r12 = "chat.";
                        r16 = Reflect.apply(r16, r14, [r12]);
                        r12 = r14;
                        if (r16) {
                          r12 = Reflect.apply(r15, r2, [r14]);
                        }
                        r9 = r12;
                      }
                      r12 = {zone: null};
                      r12.zone = r9;
                      r9 = "chat.schedule.zoneSuffix";
                      r8 = Reflect.apply(r5, r2, [r9, r12]);
                    }
                    r9 = r10.kind;
                    if (!(r9 === r11)) {
                      r11 = r4[9];
                      r9 = r10.weekdays;
                      r9 = Reflect.apply(r11, r2, [r9, r5]);
                      r14 = r10.time;
                      r12 = r14.replace;
                      r11 = new RegExp("\\.\\d+$", "u");
                      r14 = Reflect.apply(r12, r14, [r11, r13]);
                      r12 = r14.replace;
                      r11 = new RegExp(":00$", "u");
                      r11 = Reflect.apply(r12, r14, [r11, r13]);
                      if (!(r9 === r13)) {
                        r12 = {days: null, time: null, zone: null};
                        r12.days = r9;
                        r12.time = r11;
                        r12.zone = r8;
                        r9 = "chat.schedule.weeklyDays";
                        r9 = Reflect.apply(r5, r2, [r9, r12]);
                      } else {
                        r12 = {time: null, zone: null};
                        r12.time = r11;
                        r12.zone = r8;
                        r11 = "chat.schedule.weekly";
                        r9 = Reflect.apply(r5, r2, [r11, r12]);
                      }
                      return r9;
                    }
                    r9 = {time: null, zone: null};
                    r12 = r10.time;
                    r11 = r12.replace;
                    r10 = new RegExp("\\.\\d+$", "u");
                    r12 = Reflect.apply(r11, r12, [r10, r13]);
                    r11 = r12.replace;
                    r10 = new RegExp(":00$", "u");
                    r10 = Reflect.apply(r11, r12, [r10, r13]);
                    r9.time = r10;
                    r9.zone = r8;
                    r8 = "chat.schedule.daily";
                    r8 = Reflect.apply(r5, r2, [r8, r9]);
                    return r8;
                  }
                  r8 = "chat.schedule.custom";
                  r8 = Reflect.apply(r5, r2, [r8]);
                  return r8;
                }
                r10 = r6.expression;
                r9 = "";
                r8 = r9;
                if (!(r10 === r2)) {
                  r10 = {expression: null, zone: null};
                  r11 = r6.expression;
                  r10.expression = r11;
                  r11 = r6.timeZone;
                  if (!(r11 === r2)) {
                    r14 = r5;
                    if (!(!(r5 === r2))) {
                      r14 = r4[3];
                    }
                    r12 = r4[10];
                    r13 = r12[r11];
                    if (!(r13 === r2)) {
                      r15 = r13.startsWith;
                      r12 = "chat.";
                      r15 = Reflect.apply(r15, r13, [r12]);
                      r12 = r13;
                      if (r15) {
                        r12 = Reflect.apply(r14, r2, [r13]);
                      }
                      r11 = r12;
                    }
                    r12 = {zone: null};
                    r12.zone = r11;
                    r11 = "chat.schedule.zoneSuffix";
                    r9 = Reflect.apply(r5, r2, [r11, r12]);
                  }
                  r10.zone = r9;
                  r9 = "chat.schedule.cron";
                  r8 = Reflect.apply(r5, r2, [r9, r10]);
                }
                return r8;
              }
              r8 = r6.time;
              if (!(r8 === r2)) {
                r9 = r4[9];
                r8 = r6.weekdays;
                r3 = null;
                if (!(!(r8 == r3))) {
                  r8 = [];
                }
                r8 = Reflect.apply(r9, r2, [r8, r5]);
                r12 = r6.time;
                r11 = r12.replace;
                r10 = "";
                r9 = new RegExp("\\.\\d+$", "u");
                r12 = Reflect.apply(r11, r12, [r9, r10]);
                r11 = r12.replace;
                r9 = new RegExp(":00$", "u");
                r11 = Reflect.apply(r11, r12, [r9, r10]);
                r12 = r6.timeZone;
                r9 = r10;
                if (!(r12 === r2)) {
                  r15 = r5;
                  if (!(!(r5 === r2))) {
                    r15 = r4[3];
                  }
                  r13 = r4[10];
                  r14 = r13[r12];
                  if (!(r14 === r2)) {
                    r16 = r14.startsWith;
                    r13 = "chat.";
                    r16 = Reflect.apply(r16, r14, [r13]);
                    r13 = r14;
                    if (r16) {
                      r13 = Reflect.apply(r15, r2, [r14]);
                    }
                    r12 = r13;
                  }
                  r13 = {zone: null};
                  r13.zone = r12;
                  r12 = "chat.schedule.zoneSuffix";
                  r9 = Reflect.apply(r5, r2, [r12, r13]);
                }
                if (!(r8 === r10)) {
                  r10 = {days: null, time: null, zone: null};
                  r10.days = r8;
                  r10.time = r11;
                  r10.zone = r9;
                  r8 = "chat.schedule.weeklyDays";
                  r8 = Reflect.apply(r5, r2, [r8, r10]);
                } else {
                  r10 = {time: null, zone: null};
                  r10.time = r11;
                  r10.zone = r9;
                  r9 = "chat.schedule.weekly";
                  r8 = Reflect.apply(r5, r2, [r9, r10]);
                }
                return r8;
              }
              r8 = "";
              return r8;
            }
            r10 = r6.time;
            r9 = "";
            r8 = r9;
            if (!(r10 === r2)) {
              r10 = {time: null, zone: null};
              r13 = r6.time;
              r12 = r13.replace;
              r11 = new RegExp("\\.\\d+$", "u");
              r13 = Reflect.apply(r12, r13, [r11, r9]);
              r12 = r13.replace;
              r11 = new RegExp(":00$", "u");
              r11 = Reflect.apply(r12, r13, [r11, r9]);
              r10.time = r11;
              r11 = r6.timeZone;
              if (!(r11 === r2)) {
                r14 = r5;
                if (!(!(r14 === r2))) {
                  r14 = r4[3];
                }
                r12 = r4[10];
                r13 = r12[r11];
                if (!(r13 === r2)) {
                  r15 = r13.startsWith;
                  r12 = "chat.";
                  r15 = Reflect.apply(r15, r13, [r12]);
                  r12 = r13;
                  if (r15) {
                    r12 = Reflect.apply(r14, r2, [r13]);
                  }
                  r11 = r12;
                }
                r12 = {zone: null};
                r12.zone = r11;
                r11 = "chat.schedule.zoneSuffix";
                r9 = Reflect.apply(r5, r2, [r11, r12]);
              }
              r10.zone = r9;
              r9 = "chat.schedule.daily";
              r8 = Reflect.apply(r5, r2, [r9, r10]);
            }
            return r8;
          }
          r6 = r6.everySeconds;
          r3 = null;
          if (!(!(r6 == r3))) {
            r6 = 0;
          }
          r7[0] = r6;
          r8 = globalThis;
          r9 = H.globalValue("Number");
          r8 = r9.isFinite;
          r8 = Reflect.apply(r8, r9, [r6]);
          if (r8) {
            r1 = 1;
            if (!(r6 < r1)) {
              r4 = r4[4];
              r8 = r4.find;
              r7 = make23402(r7);
              r7 = Reflect.apply(r8, r4, [r7]);
              if (!(!(r7 == r3))) {
                r8 = r4.length;
                r0 = r8 - r1;
                r7 = r4[r0];
              }
              r4 = r7.seconds;
              r4 = r6 / r4;
              r6 = {count: null, unit: null};
              r6.count = r4;
              if (!(r4 === r1)) {
                r4 = r7.pluralKey;
              } else {
                r4 = r7.key;
              }
              r4 = Reflect.apply(r5, r2, [r4]);
              r6.unit = r4;
              r4 = "chat.schedule.every";
              r4 = Reflect.apply(r5, r2, [r4, r6]);
              return r4;
            }
          }
          r4 = "";
          return r4;
        }
      }
      r4 = "chat.schedule.once";
      r4 = Reflect.apply(r5, r2, [r4]);
      return r4;
    }, env);
  }

  // F11848 · scheduleTailCard
  function make11848(env) {
    return H.capture(function scheduleTailCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r2[3];
      }
      r1 = arg1;
      r5 = r1.name;
      r3 = "schedule_create";
      if (!(!(r5 === r3))) {
        r5 = r1.state;
        r3 = "ok";
        if (!(!(r5 === r3))) {
          r5 = r2[8];
          r6 = r2[6];
          r3 = r1.output;
          r3 = Reflect.apply(r6, r0, [r3]);
          r3 = Reflect.apply(r5, r0, [r3]);
          if (!(r3 === r0)) {
            r2 = r2[13];
            r2 = Reflect.apply(r2, r0, [r3, r4]);
            r4 = "";
            if (!(r2 === r4)) {
              r4 = r1.callId;
              r0 = null;
              if (!(!(r4 == r0))) {
                r6 = r3.id;
                r1 = globalThis;
                r1 = H.globalValue("HermesInternal");
                r5 = r1.concat;
                r1 = "schedule-";
                r4 = Reflect.apply(r5, r1, [r6]);
              }
              r1 = {kind: "schedule", id: null, taskId: null, title: null, frequency: null};
              r1.id = r4;
              r4 = r3.id;
              r1.taskId = r4;
              r3 = r3.title;
              r1.title = r3;
              r1.frequency = r2;
              return r1;
            }
            r0 = null;
            return r0;
          }
          r0 = null;
          return r0;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F11849 · planTitle
  function make11849(env) {
    return H.capture(function planTitle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r5 = new RegExp("^#\\s+(\\S[^\\r\\n]*)", "u");
      r4 = r5.exec;
      r3 = r6.trim;
      r3 = Reflect.apply(r3, r6, []);
      r3 = Reflect.apply(r4, r5, [r3]);
      r1 = null;
      r2 = r3 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r5 = r3[1];
        r1 = r5 == r1;
        r4 = void 0;
        if (!(r1)) {
          r3 = r5.trim;
          r4 = Reflect.apply(r3, r5, []);
        }
      }
      r3 = void 0;
      if (!(r4 === r0)) {
        r5 = "";
        r3 = void 0;
        if (!(r4 === r5)) {
          r3 = r4;
        }
      }
      return r3;
    }, env);
  }

  // F11850 · extensionTailCard
  function make11850(env) {
    return H.capture(function extensionTailCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = arg1;
      r5 = r3.name;
      r4 = "extension_present";
      if (!(!(r5 === r4))) {
        r4 = env;
        r5 = r4[6];
        r4 = r3.argsRaw;
        r1 = void 0;
        r7 = Reflect.apply(r5, r1, [r4]);
        r0 = typeof r7 === "object";
        if (!(!(typeof r7 === "object"))) {
          r2 = null;
          r0 = r7 !== r2;
        }
        if (r0) {
          r4 = globalThis;
          r5 = H.globalValue("Array");
          r4 = r5.isArray;
          r4 = Reflect.apply(r4, r5, [r7]);
          r0 = !r4;
        }
        if (!(r0)) {
          r0 = null;
          return r0;
        }
        r4 = r7.extension;
        r9 = "";
        r6 = r9;
        if (!(!(typeof r4 === "string"))) {
          r5 = r7.extension;
          r4 = r5.trim;
          r6 = Reflect.apply(r4, r5, []);
        }
        r5 = r7.title;
        r4 = r9;
        if (!(!(typeof r5 === "string"))) {
          r8 = r7.title;
          r5 = r8.trim;
          r4 = Reflect.apply(r5, r8, []);
        }
        if (!(r6 === r9)) {
          if (!(r4 === r9)) {
            r8 = r7.detail;
            r5 = void 0;
            if (!(!(typeof r8 === "string"))) {
              r10 = r7.detail;
              r8 = r10.trim;
              r8 = Reflect.apply(r8, r10, []);
              r5 = void 0;
              if (!(r8 === r9)) {
                r8 = r7.detail;
                r7 = r8.trim;
                r5 = Reflect.apply(r7, r8, []);
              }
            }
            r7 = r3.callId;
            r0 = null;
            if (!(!(r7 == r0))) {
              r3 = globalThis;
              r3 = H.globalValue("HermesInternal");
              r9 = r3.concat;
              r8 = "-";
              r3 = "extension-";
              r7 = Reflect.apply(r9, r3, [r6, r8, r4]);
            }
            r3 = {kind: "extension", id: null, extension: null, title: null};
            r3.id = r7;
            r3.extension = r6;
            r3.title = r4;
            if (!(r5 === r1)) {
              r4 = {detail: null};
              r4.detail = r5;
            } else {
              r4 = {};
            }
            r13 = r3;
            r12 = r4;
            r4 = H.spread(r13, r12);
            return r3;
          }
        }
        r1 = null;
        return r1;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F11851 · planTailCard
  function make11851(env) {
    return H.capture(function planTailCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r5 = r3.name;
      r4 = "exit_plan_mode";
      if (!(!(r5 === r4))) {
        r4 = env;
        r5 = r4[6];
        r4 = r3.argsRaw;
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r0 = typeof r4 === "object";
        if (!(!(typeof r4 === "object"))) {
          r2 = null;
          r0 = r4 !== r2;
        }
        if (r0) {
          r5 = globalThis;
          r6 = H.globalValue("Array");
          r5 = r6.isArray;
          r5 = Reflect.apply(r5, r6, [r4]);
          r0 = !r5;
        }
        if (r0) {
          r5 = r4.plan;
          if (!(!(typeof r5 === "string"))) {
            r8 = r4.plan;
            r7 = new RegExp("^#\\s+(\\S[^\\r\\n]*)", "u");
            r6 = r7.exec;
            r5 = r8.trim;
            r5 = Reflect.apply(r5, r8, []);
            r5 = Reflect.apply(r6, r7, [r5]);
            r0 = null;
            r2 = r5 == r0;
            r6 = void 0;
            if (!(r2)) {
              r7 = r5[1];
              r2 = r7 == r0;
              r6 = void 0;
              if (!(r2)) {
                r5 = r7.trim;
                r6 = Reflect.apply(r5, r7, []);
              }
            }
            r5 = void 0;
            if (!(r6 === r1)) {
              r7 = "";
              r5 = void 0;
              if (!(r6 === r7)) {
                r5 = r6;
              }
            }
            if (!(r5 === r1)) {
              r6 = r3.callId;
              if (!(!(r6 == r0))) {
                r3 = globalThis;
                r3 = H.globalValue("HermesInternal");
                r7 = r3.concat;
                r3 = "plan-";
                r6 = Reflect.apply(r7, r3, [r5]);
              }
              r3 = {kind: "plan", id: null, title: null, markdown: null};
              r3.id = r6;
              r3.title = r5;
              r4 = r4.plan;
              r3.markdown = r4;
              return r3;
            }
            return r0;
          }
        }
        r0 = null;
        return r0;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F11852 · deliverableFileLabel
  function make11852(env) {
    return H.capture(function deliverableFileLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r3 = r4.split;
      r2 = new RegExp("[/\\\\]", "u");
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.filter;
      r1 = void 0;
      r2 = make23403(r1);
      r3 = Reflect.apply(r3, r4, [r2]);
      r4 = r3.length;
      r2 = "";
      r0 = 0;
      if (!(r4 === r0)) {
        r4 = r3.length;
        r0 = 1;
        r0 = r4 - r0;
        r2 = r3[r0];
      }
      return r2;
    }, env);
  }

  // F11853 · deliverableRows
  function make11853(env) {
    return H.capture(function deliverableRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arguments[1];
              r16 = void 0;
              if (!(r3 === r16)) { block = 12; continue; }
              r3 = 4;
            case 12:
              handler = -1;
              r15 = env;
              r14 = arguments[2];
              if (!(r14 === r16)) { block = 26; continue; }
              r14 = r15[3];
            case 26:
              handler = -1;
              r0 = arg1;
              r9 = arguments[3];
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r1 = globalThis;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r24 = r2;
              r1 = Reflect.construct(r1, []);
              r8 = H.isObject(r1) ? r1 : r2;
              r1 = [];
              r7 = r0;
              r2 = H.begin(r7);
              r6 = null;
              r5 = "audio";
              r4 = "video";
              r0 = "";
            case 87:
              handler = -1;
              r17 = r7;
              step = H.next(r2); if (step) { r17 = step.value; } else { r2 = r17 = void 0; };
              r18 = r2;
              if (r18 === r16) { block = 474; continue; }
              handler = 467;
              r13 = r17;
              r18 = r17.path;
              r17 = r18.trim;
              r17 = Reflect.apply(r17, r18, []);
              if (r17 === r0) { block = 462; continue; }
              r18 = r8.has;
              r17 = r13;
              r17 = r17.path;
              r17 = Reflect.apply(r18, r8, [r17]);
              if (r17) { block = 462; continue; }
              r19 = r8.add;
              r17 = r13;
              r18 = r17.path;
              r18 = Reflect.apply(r19, r8, [r18]);
              r18 = r15[17];
              r17 = r17.path;
              r17 = Reflect.apply(r18, r16, [r17]);
              r12 = r17;
              if (r17 === r0) { block = 457; continue; }
              r18 = r15[24];
              r17 = r12;
              r17 = Reflect.apply(r18, r16, [r17]);
              r11 = r17;
              if (r17 === r4) { block = 222; continue; }
              r18 = r11;
              r17 = void 0;
              if (!(r18 === r5)) { block = 246; continue; }
            case 222:
              handler = 467;
              r19 = r9 == r6;
              r18 = void 0;
              if (r19) { block = 243; continue; }
              r19 = r13;
              r19 = r19.path;
              r18 = r9[r19];
            case 243:
              handler = 467;
              r17 = r18;
            case 246:
              handler = 467;
              r10 = r17;
              r18 = r1.push;
              r17 = {path: null, name: null, detail: null, kind: null};
              r19 = r13;
              r20 = r19.path;
              r17.path = r20;
              r20 = r12;
              r17.name = r20;
              r19 = r19.description;
              if (!(r19 == r6)) { block = 305; continue; }
              r21 = r15[25];
              r20 = r12;
              r19 = Reflect.apply(r21, r16, [r20, r14]);
            case 305:
              handler = 467;
              r17.detail = r19;
              r19 = r11;
              r17.kind = r19;
              r19 = r13;
              r19 = r19.size;
              if (r19 === r16) { block = 348; continue; }
              r19 = {size: null};
              r20 = r13;
              r20 = r20.size;
              r19.size = r20;
              block = 350; continue;
            case 348:
              handler = 467;
              r19 = {};
            case 350:
              handler = 467;
              r23 = r17;
              r22 = r19;
              r19 = H.spread(r23, r22);
              r19 = r13;
              r19 = r19.mtime;
              if (r19 === r16) { block = 394; continue; }
              r19 = {mtime: null};
              r20 = r13;
              r20 = r20.mtime;
              r19.mtime = r20;
              block = 396; continue;
            case 394:
              handler = 467;
              r19 = {};
            case 396:
              handler = 467;
              r23 = r17;
              r22 = r19;
              r19 = H.spread(r23, r22);
              r19 = r10;
              if (typeof r19 === "number") { block = 421; continue; }
              r19 = {};
              block = 437; continue;
            case 421:
              handler = 467;
              r20 = {duration: null};
              r21 = r10;
              r20.duration = r21;
              r19 = r20;
            case 437:
              handler = 467;
              r23 = r17;
              r22 = r19;
              r19 = H.spread(r23, r22);
              r17 = Reflect.apply(r18, r1, [r17]);
              block = 87; continue;
            case 457:
              handler = 467;
              block = 87; continue;
            case 462:
              handler = 467;
              block = 87; continue;
            case 467:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 474:
              handler = -1;
              r0 = r1.length;
              if (r0 <= r3) { block = 521; continue; }
              r0 = {rows: null, hidden: null};
              r4 = r1.slice;
              r2 = 0;
              r2 = Reflect.apply(r4, r1, [r2, r3]);
              r0.rows = r2;
              r2 = r1.length;
              r2 = r2 - r3;
              r0.hidden = r2;
              return r0;
            case 521:
              handler = -1;
              r0 = {rows: null, hidden: 0};
              r0.rows = r1;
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

  // F11854 · formatDeliverableDuration
  function make11854(env) {
    return H.capture(function formatDeliverableDuration(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = arg1;
      if (!(!(typeof r9 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r4 = r6.isFinite;
        r4 = Reflect.apply(r4, r6, [r9]);
        if (r4) {
          r2 = 0;
          if (!(r9 <= r2)) {
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r8 = H.globalValue("Math");
            r4 = r8.round;
            r0 = 1000;
            r0 = r9 / r0;
            r4 = Reflect.apply(r4, r8, [r0]);
            r0 = 1;
            r4 = Reflect.apply(r6, r7, [r0, r4]);
            r7 = H.globalValue("Math");
            r6 = r7.floor;
            r0 = 3600;
            r0 = r4 / r0;
            r10 = Reflect.apply(r6, r7, [r0]);
            r7 = H.globalValue("Math");
            r6 = r7.floor;
            r1 = 60;
            r0 = r4 / r1;
            r6 = Reflect.apply(r6, r7, [r0]);
            r0 = r6 % r1;
            r1 = r4 % r1;
            if (!(r10 > r2)) {
              r4 = H.globalValue("String");
              r3 = void 0;
              r7 = Reflect.apply(r4, r3, [r1]);
              r6 = r7.padStart;
              r4 = "0";
              r2 = 2;
              r8 = Reflect.apply(r6, r7, [r2, r4]);
              r4 = H.globalValue("HermesInternal");
              r7 = r4.concat;
              r6 = ":";
              r4 = "";
              r4 = Reflect.apply(r7, r4, [r0, r6, r8]);
            } else {
              r6 = H.globalValue("String");
              r3 = void 0;
              r7 = Reflect.apply(r6, r3, [r0]);
              r6 = r7.padStart;
              r8 = "0";
              r0 = 2;
              r13 = Reflect.apply(r6, r7, [r0, r8]);
              r6 = H.globalValue("String");
              r7 = Reflect.apply(r6, r3, [r1]);
              r6 = r7.padStart;
              r11 = Reflect.apply(r6, r7, [r0, r8]);
              r5 = H.globalValue("HermesInternal");
              r7 = r5.concat;
              r6 = ":";
              r16 = "";
              r15 = r10;
              r14 = r6;
              r12 = r6;
              r4 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
            }
            return r4;
          }
        }
      }
      r4 = "";
      return r4;
    }, env);
  }

  // F11855 · deliverableMeta
  function make11855(env) {
    return H.capture(function deliverableMeta(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = arguments[1];
            r3 = void 0;
            if (!(r9 === r3)) { block = 16; continue; }
            r9 = r6[3];
          case 16:
            r13 = arguments[2];
            if (!(r13 === r3)) { block = 40; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Date");
            r5 = r7.now;
            r13 = Reflect.apply(r5, r7, []);
          case 40:
            r5 = arg1;
            r8 = r6[0];
            r7 = r6[1];
            r7 = r7[6];
            r7 = Reflect.apply(r8, r3, [r7]);
            r10 = r7.formatDeliverableSize;
            r8 = r5.size;
            r4 = null;
            if (!(r8 == r4)) { block = 79; continue; }
            r8 = 0;
          case 79:
            r7 = [];
            r10 = Reflect.apply(r10, r3, [r8]);
            r18 = "";
            if (r10 === r18) { block = 106; continue; }
            r8 = r7.push;
            r8 = Reflect.apply(r8, r7, [r10]);
          case 106:
            r8 = r6[19];
            r6 = r5.duration;
            r8 = Reflect.apply(r8, r3, [r6]);
            if (r8 === r18) { block = 134; continue; }
            r6 = r7.push;
            r6 = Reflect.apply(r6, r7, [r8]);
          case 134:
            r6 = r5.mtime;
            r11 = void 0;
            if (!(typeof r6 === "number")) { block = 204; continue; }
            r5 = globalThis;
            r8 = H.globalValue("Number");
            r5 = r8.isInteger;
            r5 = Reflect.apply(r5, r8, [r6]);
            r11 = void 0;
            if (!r5) { block = 204; continue; }
            r0 = 0;
            r4 = r6 <= r0;
            r11 = void 0;
            if (r4) { block = 204; continue; }
            r0 = 60000;
            r5 = r13 + r0;
            r11 = r6;
            if (!(r11 > r5)) { block = 204; continue; }
            r11 = void 0;
          case 204:
            if (r11 === r3) { block = 1030; continue; }
            r8 = globalThis;
            r5 = H.globalValue("Date");
            r6 = void 0;
            r25 = r6;
            r24 = r11;
            r5 = Reflect.construct(r5, [r24]);
            r12 = H.isObject(r5) ? r5 : r6;
            r6 = H.globalValue("String");
            r5 = r12.getHours;
            r5 = Reflect.apply(r5, r12, []);
            r6 = Reflect.apply(r6, r3, [r5]);
            r5 = r6.padStart;
            r19 = "0";
            r0 = 2;
            r14 = Reflect.apply(r5, r6, [r0, r19]);
            r6 = H.globalValue("String");
            r5 = r12.getMinutes;
            r5 = Reflect.apply(r5, r12, []);
            r6 = Reflect.apply(r6, r3, [r5]);
            r5 = r6.padStart;
            r10 = Reflect.apply(r5, r6, [r0, r19]);
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = ":";
            r5 = Reflect.apply(r6, r18, [r14, r5, r10]);
            r6 = H.globalValue("Date");
            r10 = void 0;
            r25 = r10;
            r24 = r11;
            r6 = Reflect.construct(r6, [r24]);
            r10 = H.isObject(r6) ? r6 : r10;
            r11 = H.globalValue("String");
            r6 = r10.getMonth;
            r6 = Reflect.apply(r6, r10, []);
            r1 = 1;
            r6 = r6 + r1;
            r11 = Reflect.apply(r11, r3, [r6]);
            r6 = r11.padStart;
            r22 = Reflect.apply(r6, r11, [r0, r19]);
            r11 = H.globalValue("String");
            r6 = r10.getDate;
            r6 = Reflect.apply(r6, r10, []);
            r11 = Reflect.apply(r11, r3, [r6]);
            r6 = r11.padStart;
            r20 = Reflect.apply(r6, r11, [r0, r19]);
            r6 = r10.getFullYear;
            r24 = Reflect.apply(r6, r10, []);
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r17 = "-";
            r25 = r18;
            r23 = r17;
            r21 = r17;
            r11 = Reflect.apply(r6, r25, [r24, r23, r22, r21, r20]);
            r6 = H.globalValue("Date");
            r10 = void 0;
            r25 = r10;
            r24 = r13;
            r6 = Reflect.construct(r6, [r24]);
            r10 = H.isObject(r6) ? r6 : r10;
            r14 = H.globalValue("String");
            r6 = r10.getMonth;
            r6 = Reflect.apply(r6, r10, []);
            r6 = r6 + r1;
            r14 = Reflect.apply(r14, r3, [r6]);
            r6 = r14.padStart;
            r22 = Reflect.apply(r6, r14, [r0, r19]);
            r14 = H.globalValue("String");
            r6 = r10.getDate;
            r6 = Reflect.apply(r6, r10, []);
            r14 = Reflect.apply(r14, r3, [r6]);
            r6 = r14.padStart;
            r20 = Reflect.apply(r6, r14, [r0, r19]);
            r6 = r10.getFullYear;
            r24 = Reflect.apply(r6, r10, []);
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r25 = r18;
            r23 = r17;
            r6 = Reflect.apply(r6, r25, [r24, r23, r22, r21, r20]);
            if (r11 === r6) { block = 1000; continue; }
            r6 = H.globalValue("Date");
            r10 = void 0;
            r25 = r10;
            r24 = r13;
            r6 = Reflect.construct(r6, [r24]);
            r14 = H.isObject(r6) ? r6 : r10;
            r6 = r14.setDate;
            r10 = r14.getDate;
            r10 = Reflect.apply(r10, r14, []);
            r2 = r10 - r1;
            r6 = Reflect.apply(r6, r14, [r2]);
            r6 = {month: null, day: null};
            r10 = r12.getMonth;
            r10 = Reflect.apply(r10, r12, []);
            r10 = r10 + r1;
            r6.month = r10;
            r10 = r12.getDate;
            r10 = Reflect.apply(r10, r12, []);
            r6.day = r10;
            r10 = r14.getTime;
            r24 = Reflect.apply(r10, r14, []);
            r10 = H.globalValue("Date");
            r14 = void 0;
            r25 = r14;
            r10 = Reflect.construct(r10, [r24]);
            r14 = H.isObject(r10) ? r10 : r14;
            r15 = H.globalValue("String");
            r10 = r14.getMonth;
            r10 = Reflect.apply(r10, r14, []);
            r10 = r10 + r1;
            r15 = Reflect.apply(r15, r3, [r10]);
            r10 = r15.padStart;
            r22 = Reflect.apply(r10, r15, [r0, r19]);
            r15 = H.globalValue("String");
            r10 = r14.getDate;
            r10 = Reflect.apply(r10, r14, []);
            r15 = Reflect.apply(r15, r3, [r10]);
            r10 = r15.padStart;
            r20 = Reflect.apply(r10, r15, [r0, r19]);
            r10 = r14.getFullYear;
            r24 = Reflect.apply(r10, r14, []);
            r10 = H.globalValue("HermesInternal");
            r10 = r10.concat;
            r25 = r18;
            r23 = r17;
            r21 = r17;
            r10 = Reflect.apply(r10, r25, [r24, r23, r22, r21, r20]);
            if (r11 === r10) { block = 968; continue; }
            r10 = r12.getFullYear;
            r10 = Reflect.apply(r10, r12, []);
            r8 = H.globalValue("Date");
            r11 = void 0;
            r25 = r11;
            r24 = r13;
            r8 = Reflect.construct(r8, [r24]);
            r11 = H.isObject(r8) ? r8 : r11;
            r8 = r11.getFullYear;
            r8 = Reflect.apply(r8, r11, []);
            if (r10 === r8) { block = 928; continue; }
            r10 = r7.push;
            r11 = {};
            r24 = r11;
            r23 = r6;
            r8 = H.spread(r24, r23);
            r8 = r12.getFullYear;
            r8 = Reflect.apply(r8, r12, []);
            H.own(r11, "year", r8);
            r8 = "chat.tail.sizeDateYear";
            r8 = Reflect.apply(r9, r3, [r8, r11]);
            r8 = Reflect.apply(r10, r7, [r8]);
            block = 1030; continue;
          case 928:
            r8 = r7.push;
            r10 = {};
            r24 = r10;
            r23 = r6;
            r6 = H.spread(r24, r23);
            H.own(r10, "clock", r5);
            r6 = "chat.tail.sizeDate";
            r6 = Reflect.apply(r9, r3, [r6, r10]);
            r6 = Reflect.apply(r8, r7, [r6]);
            block = 1030; continue;
          case 968:
            r8 = r7.push;
            r10 = {clock: null};
            r10.clock = r5;
            r6 = "chat.tail.sizeYesterday";
            r6 = Reflect.apply(r9, r3, [r6, r10]);
            r6 = Reflect.apply(r8, r7, [r6]);
            block = 1030; continue;
          case 1000:
            r6 = r7.push;
            r8 = {clock: null};
            r8.clock = r5;
            r5 = "chat.tail.sizeToday";
            r5 = Reflect.apply(r9, r3, [r5, r8]);
            r5 = Reflect.apply(r6, r7, [r5]);
          case 1030:
            r6 = r7.join;
            r5 = " · ";
            r5 = Reflect.apply(r6, r7, [r5]);
            return r5;
        }
      }
    }, env);
  }

  // F11856 · deliverableVersionOf
  function make11856(env) {
    return H.capture(function deliverableVersionOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r5 = arg1;
      r1 = null;
      r2 = r5 == r1;
      r1 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r4 = arg2;
        r3 = r5[r4];
      }
      if (!(r3 === r1)) {
        r4 = r3.length;
        r0 = 2;
        if (!(r4 < r0)) {
          r4 = r3.length;
          r0 = 1;
          r0 = r4 - r0;
          r3 = r3[r0];
          r3 = r3.version;
          return r3;
        }
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F11857 · deliverableVersionMenu
  function make11857(env) {
    return H.capture(function deliverableVersionMenu(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg3;
            r12 = arguments[3];
            r5 = void 0;
            if (!(r12 === r5)) { block = 19; continue; }
            r8 = env;
            r12 = r8[3];
          case 19:
            r9 = arg1;
            r6 = null;
            r6 = r9 == r6;
            r11 = void 0;
            if (r6) { block = 40; continue; }
            r8 = arg2;
            r11 = r9[r8];
          case 40:
            if (r11 === r5) { block = 233; continue; }
            r8 = r11.length;
            r3 = 2;
            if (r8 < r3) { block = 233; continue; }
            r8 = [];
            r9 = r11.length;
            r2 = 1;
            r0 = r9 - r2;
            r3 = 0;
            r10 = "versions.menu.current";
            r9 = "versions.menu.previous";
            r6 = r13 !== r5;
            if (!(r3 <= r0)) { block = 231; continue; }
          case 99:
            r18 = r11[r0];
            r1 = r0;
            r4 = r6;
            if (!r4) { block = 121; continue; }
            r14 = r18.turn;
            r4 = r14 === r13;
          case 121:
            r15 = r8.push;
            r14 = {version: null, turn: null, current: null, label: null};
            r16 = r18.version;
            r14.version = r16;
            r16 = r18.turn;
            r14.turn = r16;
            r14.current = r4;
            if (r4) { block = 193; continue; }
            r16 = {n: null, turn: null};
            r17 = r18.version;
            r16.n = r17;
            r17 = r18.turn;
            r16.turn = r17;
            r16 = Reflect.apply(r12, r5, [r9, r16]);
            block = 214; continue;
          case 193:
            r17 = {n: null};
            r18 = r18.version;
            r17.n = r18;
            r16 = Reflect.apply(r12, r5, [r10, r17]);
          case 214:
            r14.label = r16;
            r14 = Reflect.apply(r15, r8, [r14]);
            r0 = r1 - r2;
            if (r3 <= r0) { block = 99; continue; }
          case 231:
            return r8;
          case 233:
            r8 = [];
            return r8;
        }
      }
    }, env);
  }

  // F11858 · deliverableColumns
  function make11858(env) {
    return H.capture(function deliverableColumns(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = env;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = r7[22];
      }
      r6 = arg1;
      r0 = 0;
      if (!(r6 > r0)) {
        r0 = 1;
        return r0;
      }
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.floor;
      r6 = r6 + r5;
      r1 = r7[20];
      r5 = r1 + r5;
      r0 = r6 / r5;
      r6 = Reflect.apply(r3, r4, [r0]);
      r4 = H.globalValue("Math");
      r3 = r4.max;
      r5 = H.globalValue("Math");
      r2 = r5.min;
      r1 = r7[21];
      r2 = Reflect.apply(r2, r5, [r1, r6]);
      r0 = 1;
      r2 = Reflect.apply(r3, r4, [r0, r2]);
      return r2;
    }, env);
  }

  // F11859 · deliverableKindOf
  function make11859(env) {
    return H.capture(function deliverableKindOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r4 = r6.lastIndexOf;
      r3 = ".";
      r3 = Reflect.apply(r4, r6, [r3]);
      r0 = 0;
      if (!(r3 <= r0)) {
        r4 = r6.length;
        r0 = 1;
        r1 = r4 - r0;
        if (!(r3 === r1)) {
          r4 = env;
          r4 = r4[23];
          r5 = r6.slice;
          r3 = r3 + r0;
          r5 = Reflect.apply(r5, r6, [r3]);
          r3 = r5.toLowerCase;
          r3 = Reflect.apply(r3, r5, []);
          r3 = r4[r3];
          r2 = null;
          if (!(!(r3 == r2))) {
            r3 = "other";
          }
          return r3;
        }
      }
      r3 = "other";
      return r3;
    }, env);
  }

  // F11860 · deliverableOpenable
  function make11860(env) {
    return H.capture(function deliverableOpenable(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "archive";
      r0 = r3 !== r2;
      if (r0) {
        r2 = "other";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F11861 · fileTypeLabel
  function make11861(env) {
    return H.capture(function fileTypeLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r2 = void 0;
      if (!(!(r4 === r2))) {
        r3 = env;
        r4 = r3[3];
      }
      r6 = arg1;
      r5 = r6.lastIndexOf;
      r3 = ".";
      r3 = Reflect.apply(r5, r6, [r3]);
      r0 = 0;
      if (!(r3 <= r0)) {
        r5 = r6.length;
        r0 = 1;
        r1 = r5 - r0;
        if (!(r3 === r1)) {
          r5 = r6.slice;
          r3 = r3 + r0;
          r5 = Reflect.apply(r5, r6, [r3]);
          r3 = r5.toUpperCase;
          r3 = Reflect.apply(r3, r5, []);
          return r3;
        }
      }
      r3 = "chat.file.unknown";
      r3 = Reflect.apply(r4, r2, [r3]);
      return r3;
    }, env);
  }

  // F11862 · turnTailCardsOf
  function make11862(env) {
    return H.capture(function turnTailCardsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r8 = arguments[1];
              r7 = void 0;
              if (!(r8 === r7)) { block = 16; continue; }
              r8 = r9[3];
            case 16:
              handler = -1;
              r1 = arg1;
              r6 = void 0;
              r5 = void 0;
              r0 = [];
              r2 = globalThis;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r15 = r3;
              r2 = Reflect.construct(r2, []);
              r4 = H.isObject(r2) ? r2 : r3;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = null;
            case 58:
              handler = -1;
              r10 = r3;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r7) { block = 184; continue; }
              handler = 177;
              r6 = r11;
              r10 = r9[14];
              r10 = Reflect.apply(r10, r7, [r11, r8]);
              if (!(r10 == r1)) { block = 101; continue; }
              r12 = r9[16];
              r11 = r6;
              r10 = Reflect.apply(r12, r7, [r11]);
            case 101:
              handler = 177;
              if (!(r10 == r1)) { block = 117; continue; }
              r12 = r9[15];
              r11 = r6;
              r10 = Reflect.apply(r12, r7, [r11]);
            case 117:
              handler = 177;
              r5 = r10;
              if (r10 === r1) { block = 175; continue; }
              r11 = r4.has;
              r10 = r5;
              r10 = r10.id;
              r10 = Reflect.apply(r11, r4, [r10]);
              if (r10) { block = 175; continue; }
              r12 = r4.add;
              r11 = r5;
              r10 = r11.id;
              r10 = Reflect.apply(r12, r4, [r10]);
              r10 = r0.push;
              r10 = Reflect.apply(r10, r0, [r11]);
              block = 58; continue;
            case 175:
              handler = 177;
              block = 58; continue;
            case 177:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 184:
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

  // F11863 · outlistPageOfCall
  function make11863(env) {
    return H.capture(function outlistPageOfCall(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg1;
      r5 = r3.name;
      r4 = "web_fetch";
      if (!(!(r5 === r4))) {
        r5 = r3.state;
        r4 = "error";
        if (!(r5 === r4)) {
          r5 = r3.state;
          r4 = "stopped";
          if (!(r5 === r4)) {
            r4 = env;
            r5 = r4[6];
            r4 = r3.argsRaw;
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r0 = typeof r4 === "object";
            if (!(!(typeof r4 === "object"))) {
              r2 = null;
              r0 = r4 !== r2;
            }
            if (r0) {
              r5 = globalThis;
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r5 = Reflect.apply(r5, r6, [r4]);
              r0 = !r5;
            }
            if (r0) {
              r5 = r4.url;
              if (!(!(typeof r5 === "string"))) {
                r5 = r4.url;
                r4 = r5.trim;
                r4 = Reflect.apply(r4, r5, []);
                r6 = new RegExp("^https?:\\/\\/", "i");
                r5 = r6.test;
                r5 = Reflect.apply(r5, r6, [r4]);
                if (!(r5)) {
                  return r1;
                }
                r6 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/([^/?#]+)", "i");
                r5 = r6.exec;
                r7 = Reflect.apply(r5, r6, [r4]);
                r6 = "";
                r0 = null;
                r5 = r6;
                if (!(r7 === r0)) {
                  r9 = r7[1];
                  r8 = r9.replace;
                  r7 = new RegExp("^\\[|\\]$", "g");
                  r8 = Reflect.apply(r8, r9, [r7, r6]);
                  r7 = r8.toLowerCase;
                  r5 = Reflect.apply(r7, r8, []);
                }
                r7 = r3.callId;
                if (!(!(r7 == r0))) {
                  r3 = globalThis;
                  r3 = H.globalValue("HermesInternal");
                  r8 = r3.concat;
                  r3 = "page-";
                  r7 = Reflect.apply(r8, r3, [r4]);
                }
                r3 = {id: null, title: null, url: null};
                r3.id = r7;
                if (!(!(r5 === r6))) {
                  r5 = r4;
                }
                r3.title = r5;
                r3.url = r4;
                return r3;
              }
            }
            return r1;
          }
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F11864 · outlistImageOf
  function make11864(env) {
    return H.capture(function outlistImageOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.uri;
            if (!(typeof r2 === "string")) { block = 29; continue; }
            r3 = r1.uri;
            r2 = "";
            if (!(r3 === r2)) { block = 105; continue; }
          case 29:
            r3 = r1.data;
            r4 = "";
            r2 = r4;
            if (!(typeof r3 === "string")) { block = 103; continue; }
            r3 = r1.data;
            r2 = r4;
            if (r3 === r2) { block = 103; continue; }
            r7 = r1.mediaType;
            r6 = r1.data;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r4 = ";base64,";
            r3 = "data:";
            r2 = Reflect.apply(r5, r3, [r7, r4, r6]);
          case 103:
            block = 110; continue;
          case 105:
            r2 = r1.uri;
          case 110:
            r6 = "";
            if (r2 === r6) { block = 208; continue; }
            r4 = r1.name;
            r3 = r6;
            if (!(typeof r4 === "string")) { block = 148; continue; }
            r5 = r1.name;
            r4 = r5.trim;
            r3 = Reflect.apply(r4, r5, []);
          case 148:
            r5 = r1.attachmentId;
            r4 = r2;
            if (!(typeof r5 === "string")) { block = 184; continue; }
            r5 = r1.attachmentId;
            r4 = r2;
            if (r5 === r6) { block = 184; continue; }
            r4 = r1.attachmentId;
          case 184:
            r1 = {id: null, name: null, uri: null};
            r1.id = r4;
            r1.name = r3;
            r1.uri = r2;
            return r1;
          case 208:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F11865 · outlistExtraRows
  function make11865(env) {
    return H.capture(function outlistExtraRows(arg1) {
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
              r3 = arguments[1];
              r12 = void 0;
              if (!(r3 === r12)) { block = 16; continue; }
              r3 = r0[26];
            case 16:
              handler = -1;
              r11 = arguments[2];
              if (!(r11 === r12)) { block = 27; continue; }
              r11 = r0[3];
            case 27:
              handler = -1;
              r2 = arg1;
              r16 = void 0;
              r15 = void 0;
              r10 = void 0;
              r9 = void 0;
              r1 = [];
              r0 = globalThis;
              r4 = H.globalValue("Set");
              r5 = void 0;
              r24 = r5;
              r4 = Reflect.construct(r4, []);
              r8 = H.isObject(r4) ? r4 : r5;
              r5 = r2.pages;
              r4 = null;
              if (!(r5 == r4)) { block = 81; continue; }
              r5 = [];
            case 81:
              handler = -1;
              r14 = r5;
              r6 = H.begin(r14);
              r13 = "outlist.pageFallback";
              r5 = "p\u0000";
              r7 = "";
            case 101:
              handler = -1;
              r17 = r14;
              step = H.next(r6); if (step) { r17 = step.value; } else { r6 = r17 = void 0; };
              r18 = r6;
              if (r18 === r12) { block = 310; continue; }
              handler = 303;
              r16 = r17;
              r18 = r17.url;
              r17 = r18.trim;
              r17 = Reflect.apply(r17, r18, []);
              r15 = r17;
              if (r17 === r7) { block = 298; continue; }
              r18 = r8.has;
              r19 = r15;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r5, [r19]);
              r17 = Reflect.apply(r18, r8, [r17]);
              if (r17) { block = 298; continue; }
              r18 = r8.add;
              r19 = r15;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r5, [r19]);
              r17 = Reflect.apply(r18, r8, [r17]);
              r17 = r16;
              r18 = r17.title;
              r17 = r18.trim;
              r17 = Reflect.apply(r17, r18, []);
              if (r17 === r7) { block = 237; continue; }
              r17 = r16;
              r20 = r17.title;
              block = 242; continue;
            case 237:
              handler = 303;
              r20 = Reflect.apply(r11, r12, [r13]);
            case 242:
              handler = 303;
              r18 = r1.push;
              r17 = {kind: "page", page: null};
              r19 = {};
              r22 = r16;
              r23 = r19;
              r21 = H.spread(r23, r22);
              r21 = r15;
              H.own(r19, "url", r21);
              H.own(r19, "title", r20);
              r17.page = r19;
              r17 = Reflect.apply(r18, r1, [r17]);
              block = 101; continue;
            case 298:
              handler = 303;
              block = 101; continue;
            case 303:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 310:
              handler = -1;
              r2 = r2.images;
              if (!(r2 == r4)) { block = 324; continue; }
              r2 = [];
            case 324:
              handler = -1;
              r6 = r2;
              r4 = H.begin(r6);
              r5 = "outlist.imageFallback";
              r2 = "i\u0000";
            case 340:
              handler = -1;
              r13 = r6;
              step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
              r14 = r4;
              if (r14 === r12) { block = 546; continue; }
              handler = 539;
              r10 = r13;
              r14 = r13.uri;
              r13 = r14.trim;
              r13 = Reflect.apply(r13, r14, []);
              r9 = r13;
              if (r13 === r7) { block = 534; continue; }
              r14 = r8.has;
              r15 = r9;
              r13 = H.globalValue("HermesInternal");
              r13 = r13.concat;
              r13 = Reflect.apply(r13, r2, [r15]);
              r13 = Reflect.apply(r14, r8, [r13]);
              if (r13) { block = 534; continue; }
              r14 = r8.add;
              r16 = r9;
              r13 = H.globalValue("HermesInternal");
              r13 = r13.concat;
              r13 = Reflect.apply(r13, r2, [r16]);
              r13 = Reflect.apply(r14, r8, [r13]);
              r14 = r1.push;
              r15 = {};
              r13 = r10;
              r23 = r15;
              r22 = r13;
              r17 = H.spread(r23, r22);
              H.own(r15, "uri", r16);
              r16 = r13.name;
              r13 = r16.trim;
              r13 = Reflect.apply(r13, r16, []);
              if (r13 === r7) { block = 499; continue; }
              r13 = r10;
              r16 = r13.name;
              block = 504; continue;
            case 499:
              handler = 539;
              r16 = Reflect.apply(r11, r12, [r5]);
            case 504:
              handler = 539;
              r13 = {kind: "image", image: null};
              H.own(r15, "name", r16);
              r13.image = r15;
              r13 = Reflect.apply(r14, r1, [r13]);
              block = 340; continue;
            case 534:
              handler = 539;
              block = 340; continue;
            case 539:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 546:
              handler = -1;
              r2 = H.globalValue("Math");
              r0 = r2.max;
              r4 = 0;
              r3 = Reflect.apply(r0, r2, [r4, r3]);
              r0 = r1.length;
              if (r0 <= r3) { block = 610; continue; }
              r0 = {rows: null, hidden: null};
              r2 = r1.slice;
              r2 = Reflect.apply(r2, r1, [r4, r3]);
              r0.rows = r2;
              r2 = r1.length;
              r2 = r2 - r3;
              r0.hidden = r2;
              return r0;
            case 610:
              handler = -1;
              r0 = {rows: null, hidden: 0};
              r0.rows = r1;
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

  // F11866 · outlistRows
  function make11866(env) {
    return H.capture(function outlistRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r11 = arguments[1];
      r1 = void 0;
      if (!(!(r11 === r1))) {
        r11 = r3[26];
      }
      r8 = arguments[2];
      if (!(!(r8 === r1))) {
        r8 = r3[3];
      }
      r7 = arg1;
      r9 = r3[18];
      r15 = r7.files;
      r4 = r7.files;
      r14 = r4.length;
      r12 = r7.durations;
      r16 = void 0;
      r13 = r8;
      r5 = Reflect.apply(r9, r16, [r15, r14, r13, r12]);
      r9 = r5.rows;
      r6 = r9.map;
      r4 = make23404(r1);
      r4 = Reflect.apply(r6, r9, [r4]);
      r6 = r3[27];
      r3 = globalThis;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r3 = r4.length;
      r3 = r11 - r3;
      r0 = 0;
      r3 = Reflect.apply(r9, r10, [r0, r3]);
      r3 = Reflect.apply(r6, r1, [r7, r3, r8]);
      r7 = r4.push;
      r14 = r3.rows;
      r6 = [];
      r15 = r6;
      r13 = 0;
      r0 = H.append(r15, r14, r13);
      r15 = r7;
      r14 = r6;
      r13 = r4;
      r6 = Reflect.apply(r15, r13, r14);
      r5 = r5.hidden;
      r3 = r3.hidden;
      r5 = r5 + r3;
      r3 = {rows: null, hidden: null, total: null};
      r3.rows = r4;
      r3.hidden = r5;
      r4 = r4.length;
      r4 = r4 + r5;
      r3.total = r4;
      return r3;
    }, env);
  }

  // F11867 · outlistHiddenNote
  function make11867(env) {
    return H.capture(function outlistHiddenNote(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[2];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r2 = env;
        r4 = r2[3];
      }
      r2 = arg2;
      r0 = 0;
      if (!(r2 <= r0)) {
        r5 = arg1;
        r3 = {shown: null, hidden: null};
        r3.shown = r5;
        r3.hidden = r2;
        r2 = "outlist.hiddenNote";
        r2 = Reflect.apply(r4, r1, [r2, r3]);
        return r2;
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F11868 · deliverableNewerVersions
  function make11868(env) {
    return H.capture(function deliverableNewerVersions(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r3 = arg3;
      r2[0] = r3;
      r1 = void 0;
      if (!(r3 === r1)) {
        r5 = arg1;
        if (!(r5 === r1)) {
          r4 = arg2;
          r3 = r5.get;
          r4 = Reflect.apply(r3, r5, [r4]);
          if (!(r4 === r1)) {
            r3 = r4.filter;
            r2 = make23405(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            r2 = r2.length;
            return r2;
          }
          r0 = 0;
          return r0;
        }
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F11869 · deliverableLocalSaved
  function make11869(env) {
    return H.capture(function deliverableLocalSaved(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = void 0;
      if (!(r3 === r0)) {
        r2 = arg2;
        r1 = "";
        if (!(r2 === r1)) {
          r1 = r3.includes;
          r1 = Reflect.apply(r1, r3, [r2]);
          return r1;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F11870 · sourceTailText
  function make11870(env) {
    return H.capture(function sourceTailText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = env[2];
      const value6 = value2[5];
      const value7 = value(value6);
      const get_SOURCE_LANGUAGE = value7.SOURCE_LANGUAGE;
      return get_translate(value5, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F23397
  function make23397(env) {
    return H.capture(function fn23397(arg1) {
      return typeof arg1 === "number";
    }, env);
  }

  // F23398
  function make23398(env) {
    return H.capture(function fn23398(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F23399
  function make23399(env) {
    return H.capture(function fn23399(arg1) {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[5];
      const value3 = arg1 - 1;
      const value4 = value2[value3];
      return value(value4);
    }, env);
  }

  // F23400
  function make23400(env) {
    return H.capture(function fn23400(arg1) {
      const value = env[0];
      const get_indexOf = value.indexOf;
      const value2 = Reflect.apply(get_indexOf, value, [arg1]);
      return value2 + 1;
    }, env);
  }

  // F23401
  function make23401(env) {
    return H.capture(function fn23401(arg1) {
      return arg1 > 0;
    }, env);
  }

  // F23402
  function make23402(env) {
    return H.capture(function fn23402(arg1) {
      const value = env[0];
      const get_seconds = arg1.seconds;
      const value2 = value % get_seconds;
      return value2 === 0;
    }, env);
  }

  // F23403
  function make23403(env) {
    return H.capture(function fn23403(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "";
      r0 = r3 !== r2;
      if (r0) {
        r2 = ".";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F23404
  function make23404(env) {
    return H.capture(function fn23404(arg1) {
      const value = {kind: "file", file: null};
      value.file = arg1;
      return value;
    }, env);
  }

  // F23405
  function make23405(env) {
    return H.capture(function fn23405(arg1) {
      const get_turn = arg1.turn;
      const value = env[0];
      return get_turn > value;
    }, env);
  }

  return make1722(void 0);
};
