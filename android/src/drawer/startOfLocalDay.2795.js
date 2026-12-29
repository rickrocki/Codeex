// Metro 2795 · startOfLocalDay
module.exports = function(H) {
  // F2796
  function make2796(env) {
    return H.capture(function module2795(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_startOfLocalDay = make18339(void 0);
      scope[2] = fn_startOfLocalDay;
      scope[3] = make18344(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.agentChatSectionLabel = make18347(void 0);
      exports.buildAgentChatRows = make18342(scope);
      exports.chatCreatedAt = make18338(void 0);
      exports.chatPreviewText = make18340(scope);
      exports.filterAgentChatRows = make18343(void 0);
      exports.formatChatTrailTime = make18346(scope);
      exports.groupAgentChatRows = make18345(scope);
      exports.startOfLocalDay = fn_startOfLocalDay;
      exports.visibleAgentChats = make18341(void 0);
      scope[0] = 86400000;
      scope[1] = 120;
      scope[4] = make18348(void 0);
      return void 0;
    }, env);
  }

  // F18338 · chatCreatedAt
  function make18338(env) {
    return H.capture(function chatCreatedAt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = new RegExp("^local-agent-chat-(\\d{10,})", "");
      r2 = r3.exec;
      r1 = arg1;
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = 0;
      if (r2) {
        r3 = globalThis;
        r3 = H.globalValue("Number");
        r2 = r2[1];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F18339 · startOfLocalDay
  function make18339(env) {
    return H.capture(function startOfLocalDay(arg1) {
      const global_Date = H.globalValue("Date");
      const value = Reflect.construct(global_Date, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_setHours = value2.setHours;
      Reflect.apply(get_setHours, value2, [0, 0, 0, 0]);
      const get_getTime = value2.getTime;
      return Reflect.apply(get_getTime, value2, []);
    }, env);
  }

  // F18340 · chatPreviewText
  function make18340(env) {
    return H.capture(function chatPreviewText(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\s+", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, " "]);
      const get_trim = value2.trim;
      const value3 = Reflect.apply(get_trim, value2, []);
      const get_slice = value3.slice;
      const value4 = env[1];
      return Reflect.apply(get_slice, value3, [0, value4]);
    }, env);
  }

  // F18341 · visibleAgentChats
  function make18341(env) {
    return H.capture(function visibleAgentChats(arg1, arg2, arg3) {
      const scope = H.scope(env);
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg2]);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const global_Set2 = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set2, [arg3]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      const get_filter = arg1.filter;
      const value5 = make29070(scope);
      return Reflect.apply(get_filter, arg1, [value5]);
    }, env);
  }

  // F18342 · buildAgentChatRows
  function make18342(env) {
    return H.capture(function buildAgentChatRows(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_map = arg1.map;
      const value = make29071(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F18343 · filterAgentChatRows
  function make18343(env) {
    return H.capture(function filterAgentChatRows(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = H.scope(env);
      r3 = arg1;
      r4 = arg2;
      r2 = r4.trim;
      r4 = Reflect.apply(r2, r4, []);
      r2 = r4.toLowerCase;
      r2 = Reflect.apply(r2, r4, []);
      r1[0] = r2;
      if (!(r2)) {
        r2 = [];
        r5 = 0;
        r7 = r2;
        r6 = r3;
        r0 = H.append(r7, r6, r5);
        return r2;
      }
      r2 = r3.filter;
      r1 = make29072(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F18344 · byRecency
  function make18344(env) {
    return H.capture(function byRecency(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = arg2;
      r3 = r2.updatedAt;
      r0 = r1.updatedAt;
      r0 = r3 - r0;
      if (!(r0)) {
        r3 = r2.id;
        r2 = r3.localeCompare;
        r1 = r1.id;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F18345 · groupAgentChatRows
  function make18345(env) {
    return H.capture(function groupAgentChatRows(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r5 = void 0;
              r11 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = r8[2];
              r0 = arg2;
              r10 = Reflect.apply(r1, r5, [r0]);
              r0 = r8[0];
              r3 = r10 - r0;
              r0 = 518400000;
              r2 = r10 - r0;
              r9 = [];
              r4 = {today: null, yesterday: null, week: null, earlier: null};
              r0 = [];
              r4.today = r0;
              r0 = [];
              r4.yesterday = r0;
              r0 = [];
              r4.week = r0;
              r0 = [];
              r4.earlier = r0;
              r0 = arg1;
              r1 = H.begin(r0);
            case 93:
              handler = -1;
              r12 = r0;
              step = H.next(r1); if (step) { r12 = step.value; } else { r1 = r12 = void 0; };
              r13 = r1;
              if (r13 === r5) { block = 276; continue; }
              handler = 269;
              r11 = r12;
              r12 = r12.pinned;
              if (r12) { block = 251; continue; }
              r12 = r11;
              r12 = r12.updatedAt;
              if (r12 >= r10) { block = 227; continue; }
              r12 = r11;
              r12 = r12.updatedAt;
              if (r12 >= r3) { block = 206; continue; }
              r12 = r11;
              r12 = r12.updatedAt;
              if (r12 >= r2) { block = 185; continue; }
              r14 = r4.earlier;
              r13 = r14.push;
              r12 = r11;
              r12 = Reflect.apply(r13, r14, [r12]);
              block = 246; continue;
            case 185:
              handler = 269;
              r14 = r4.week;
              r13 = r14.push;
              r12 = r11;
              r12 = Reflect.apply(r13, r14, [r12]);
              block = 246; continue;
            case 206:
              handler = 269;
              r14 = r4.yesterday;
              r13 = r14.push;
              r12 = r11;
              r12 = Reflect.apply(r13, r14, [r12]);
              block = 246; continue;
            case 227:
              handler = 269;
              r14 = r4.today;
              r13 = r14.push;
              r12 = r11;
              r12 = Reflect.apply(r13, r14, [r12]);
            case 246:
              handler = 269;
              block = 93; continue;
            case 251:
              handler = 269;
              r13 = r9.push;
              r12 = r11;
              r12 = Reflect.apply(r13, r9, [r12]);
              block = 93; continue;
            case 269:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 276:
              handler = -1;
              r1 = r9.sort;
              r0 = r8[3];
              r0 = Reflect.apply(r1, r9, [r0]);
              r0 = [];
              r1 = r9.length;
              r3 = 0;
              if (!(r1 > r3)) { block = 329; continue; }
              r2 = r0.push;
              r1 = {key: "pinned", chats: null};
              r1.chats = r9;
              r1 = Reflect.apply(r2, r0, [r1]);
            case 329:
              handler = -1;
              r1 = ["today", "yesterday", "week", "earlier"];
              r2 = H.begin(r1);
            case 342:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 430; continue; }
              handler = 423;
              r7 = r9;
              r9 = r4[r9];
              r6 = r9;
              r9 = r9.length;
              if (r9 === r3) { block = 421; continue; }
              r11 = r6;
              r10 = r11.sort;
              r9 = r8[3];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r0.push;
              r9 = {key: null, chats: null};
              r12 = r7;
              r9.key = r12;
              r9.chats = r11;
              r9 = Reflect.apply(r10, r0, [r9]);
              block = 342; continue;
            case 421:
              handler = 423;
              block = 342; continue;
            case 423:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 430:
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

  // F18346 · formatChatTrailTime
  function make18346(env) {
    return H.capture(function formatChatTrailTime(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = arg1;
      r0 = 0;
      if (!(r4 <= r0)) {
        r3 = env;
        r11 = arg2;
        r2 = globalThis;
        r5 = H.globalValue("Date");
        r6 = void 0;
        r16 = r6;
        r15 = r4;
        r5 = Reflect.construct(r5, [r15]);
        r5 = H.isObject(r5) ? r5 : r6;
        r6 = H.globalValue("Date");
        r7 = void 0;
        r16 = r7;
        r15 = r11;
        r6 = Reflect.construct(r6, [r15]);
        r7 = H.isObject(r6) ? r6 : r7;
        r6 = r7.setHours;
        r16 = r7;
        r15 = 0;
        r14 = 0;
        r13 = 0;
        r12 = 0;
        r6 = Reflect.apply(r6, r16, [r15, r14, r13, r12]);
        r6 = r7.getTime;
        r7 = Reflect.apply(r6, r7, []);
        if (!(r4 >= r7)) {
          r6 = arg3;
          r1 = r3[0];
          r0 = r7 - r1;
          if (!(r4 >= r0)) {
            r4 = r5.getMonth;
            r4 = Reflect.apply(r4, r5, []);
            r0 = 1;
            r9 = r4 + r0;
            r4 = r5.getDate;
            r7 = Reflect.apply(r4, r5, []);
            r4 = r5.getFullYear;
            r8 = Reflect.apply(r4, r5, []);
            r4 = H.globalValue("Date");
            r10 = void 0;
            r16 = r10;
            r15 = r11;
            r4 = Reflect.construct(r4, [r15]);
            r10 = H.isObject(r4) ? r4 : r10;
            r4 = r10.getFullYear;
            r4 = Reflect.apply(r4, r10, []);
            if (!(r8 === r4)) {
              r8 = {year: null, month: null, day: null};
              r4 = r5.getFullYear;
              r4 = Reflect.apply(r4, r5, []);
              r8.year = r4;
              r8.month = r9;
              r8.day = r7;
              r4 = "chat.day.otherYear";
              r1 = void 0;
              r4 = Reflect.apply(r6, r1, [r4, r8]);
            } else {
              r8 = {month: null, day: null};
              r8.month = r9;
              r8.day = r7;
              r7 = "chat.day.sameYear";
              r1 = void 0;
              r4 = Reflect.apply(r6, r1, [r7, r8]);
            }
            return r4;
          }
          r4 = "chat.day.yesterday";
          r1 = void 0;
          r4 = Reflect.apply(r6, r1, [r4]);
          return r4;
        }
        r3 = r3[4];
        r4 = r5.getHours;
        r8 = Reflect.apply(r4, r5, []);
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r4 = H.invalid(r15);
        }
        r0 = 10;
        if (!(r8 < r0)) {
          r4 = H.globalValue("String");
          r1 = void 0;
          r6 = Reflect.apply(r4, r1, [r8]);
        } else {
          r4 = H.globalValue("HermesInternal");
          r7 = r4.concat;
          r4 = "0";
          r6 = Reflect.apply(r7, r4, [r8]);
        }
        r4 = r5.getMinutes;
        r7 = Reflect.apply(r4, r5, []);
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r3 = H.invalid(r15);
        }
        if (!(r7 < r0)) {
          r3 = H.globalValue("String");
          r1 = void 0;
          r5 = Reflect.apply(r3, r1, [r7]);
        } else {
          r3 = H.globalValue("HermesInternal");
          r4 = r3.concat;
          r3 = "0";
          r5 = Reflect.apply(r4, r3, [r7]);
        }
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r3 = ":";
        r2 = "";
        r2 = Reflect.apply(r4, r2, [r6, r3, r5]);
        return r2;
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F18347 · agentChatSectionLabel
  function make18347(env) {
    return H.capture(function agentChatSectionLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = arg2;
      r1 = "pinned";
      if (!(r3 === r1)) {
        r1 = "today";
        if (!(r3 === r1)) {
          r1 = "yesterday";
          if (!(r3 === r1)) {
            r1 = "week";
            if (!(r3 === r1)) {
              r1 = "drawer.agent.earlier";
              r0 = void 0;
              r1 = Reflect.apply(r2, r0, [r1]);
              return r1;
            }
            r1 = "drawer.agent.week";
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          }
          r1 = "chat.day.yesterday";
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
          return r1;
        }
        r1 = "chat.day.today";
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = "drawer.agent.pinned";
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18348 · pad2
  function make18348(env) {
    return H.capture(function pad2(arg1) {
    }, env);
  }

  // F29070
  function make29070(env) {
    return H.capture(function fn29070(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = arg1;
      r6 = r3[0];
      r5 = r6.has;
      r4 = r2.id;
      r4 = Reflect.apply(r5, r6, [r4]);
      r0 = !r4;
      if (!(r4)) {
        r4 = r3[1];
        r3 = r4.has;
        r2 = r2.id;
        r2 = Reflect.apply(r3, r4, [r2]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F29071
  function make29071(env) {
    return H.capture(function fn29071(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = arg1;
      r4 = env;
      r7 = r4[0];
      r5 = r7.get;
      r4 = r6.id;
      r5 = Reflect.apply(r5, r7, [r4]);
      r4 = {id: null, title: null, pinned: null, updatedAt: null, preview: null};
      r7 = r6.id;
      r4.id = r7;
      r8 = r6.title;
      r7 = r8.trim;
      r7 = Reflect.apply(r7, r8, []);
      r4.title = r7;
      r7 = r6.pinned;
      r1 = true;
      r1 = r7 === r1;
      r4.pinned = r1;
      r11 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r1 = null;
      r3 = r5 == r1;
      r2 = void 0;
      r7 = void 0;
      if (!(r3)) {
        r7 = r5.updatedAt;
      }
      if (!(!(r7 == r1))) {
        r7 = 0;
      }
      r12 = r6.id;
      r10 = new RegExp("^local-agent-chat-(\\d{10,})", "");
      r6 = r10.exec;
      r10 = Reflect.apply(r6, r10, [r12]);
      r0 = 0;
      r6 = 0;
      if (r10) {
        r11 = H.globalValue("Number");
        r10 = r10[1];
        r6 = Reflect.apply(r11, r2, [r10]);
      }
      r6 = Reflect.apply(r8, r9, [r7, r6]);
      r4.updatedAt = r6;
      r3 = r5 == r1;
      r9 = void 0;
      if (!(r3)) {
        r9 = r5.preview;
      }
      if (!(!(r9 == r1))) {
        r9 = "";
      }
      r7 = env.p;
      r8 = r9.replace;
      r6 = " ";
      r5 = new RegExp("\\s+", "g");
      r6 = Reflect.apply(r8, r9, [r5, r6]);
      r5 = r6.trim;
      r6 = Reflect.apply(r5, r6, []);
      r5 = r6.slice;
      r1 = r7[1];
      r5 = Reflect.apply(r5, r6, [r0, r1]);
      r4.preview = r5;
      return r4;
    }, env);
  }

  // F29072
  function make29072(env) {
    return H.capture(function fn29072(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.title;
      r0 = r2.toLowerCase;
      r2 = Reflect.apply(r0, r2, []);
      r0 = r2.includes;
      r3 = env;
      r3 = r3[0];
      r0 = Reflect.apply(r0, r2, [r3]);
      if (!(r0)) {
        r2 = r1.preview;
        r1 = r2.toLowerCase;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.includes;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  return make2796(void 0);
};
