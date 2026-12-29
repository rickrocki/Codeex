// Metro 2540 · formatRunDuration
module.exports = function(H) {
  // F2541
  function make2541(env) {
    return H.capture(function module2540(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make17340(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.formatRunDuration = make17337(scope);
      exports.sourceProcessText = void 0;
      exports.turnElapsedMs = make17338(void 0);
      exports.turnProcessLabel = make17341(scope);
      exports.turnProcessSummary = make17339(scope);
      const fn_sourceProcessText = make17342(scope);
      scope[2] = fn_sourceProcessText;
      exports.sourceProcessText = fn_sourceProcessText;
      const value2 = {think: "thinking", bash: "commands", others: "tools"};
      scope[3] = value2;
      return void 0;
    }, env);
  }

  // F17337 · formatRunDuration
  function make17337(env) {
    return H.capture(function formatRunDuration(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r11 = arguments[1];
      r4 = void 0;
      if (!(!(r11 === r4))) {
        r6 = env;
        r11 = r6[2];
      }
      r12 = arg1;
      r6 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r10 = H.globalValue("Math");
      r7 = r10.floor;
      r0 = 1000;
      r0 = r12 / r0;
      r7 = Reflect.apply(r7, r10, [r0]);
      r2 = 0;
      r7 = Reflect.apply(r8, r9, [r2, r7]);
      r9 = H.globalValue("Math");
      r8 = r9.floor;
      r0 = 3600;
      r0 = r7 / r0;
      r8 = Reflect.apply(r8, r9, [r0]);
      r10 = H.globalValue("Math");
      r9 = r10.floor;
      r1 = 60;
      r0 = r7 / r1;
      r9 = Reflect.apply(r9, r10, [r0]);
      r3 = r9 % r1;
      r0 = r7 % r1;
      r5 = r8 > r2;
      r9 = "";
      r10 = r9;
      if (r5) {
        r12 = {count: null};
        r12.count = r8;
        r8 = "chat.duration.hours";
        r8 = Reflect.apply(r11, r4, [r8, r12]);
        r10 = r8 + "";
      }
      r8 = r10;
      if (!(!(r7 >= r1))) {
        r12 = {count: null};
        r12.count = r3;
        r7 = "chat.duration.minutes";
        r7 = Reflect.apply(r11, r4, [r7, r12]);
        r8 = r10 + r7;
      }
      r10 = {count: null};
      r10.count = r0;
      r7 = "chat.duration.seconds";
      r7 = Reflect.apply(r11, r4, [r7, r10]);
      r6 = H.globalValue("HermesInternal");
      r6 = r6.concat;
      r6 = Reflect.apply(r6, r9, [r8, r7]);
      return r6;
    }, env);
  }

  // F17338 · turnElapsedMs
  function make17338(env) {
    return H.capture(function turnElapsedMs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r1 = void 0;
            if (r5 === r1) { block = 87; continue; }
            r2 = arg2;
            if (r2 === r1) { block = 87; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Number");
            r4 = r6.isFinite;
            r4 = Reflect.apply(r4, r6, [r5]);
            if (!r4) { block = 56; continue; }
            r6 = H.globalValue("Number");
            r4 = r6.isFinite;
            r4 = Reflect.apply(r4, r6, [r2]);
            if (r4) { block = 58; continue; }
          case 56:
            return r1;
          case 58:
            r4 = H.globalValue("Math");
            r3 = r4.max;
            r2 = r2 - r5;
            r0 = 1000;
            r2 = Reflect.apply(r3, r4, [r0, r2]);
            return r2;
          case 87:
            return r1;
        }
      }
    }, env);
  }

  // F17339 · turnProcessSummary
  function make17339(env) {
    return H.capture(function turnProcessSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = arguments[1];
              r3 = void 0;
              if (!(r4 === r3)) { block = 16; continue; }
              r4 = r1[2];
            case 16:
              handler = -1;
              r0 = H.scope(env);
              r2 = arg1;
              r0[0] = r4;
              r0[1] = r3;
              r11 = void 0;
              if (!r2) { block = 529; continue; }
              r5 = r2.length;
              r7 = 0;
              if (r5 === r7) { block = 529; continue; }
              r5 = globalThis;
              r5 = H.globalValue("Map");
              r6 = void 0;
              r18 = r6;
              r5 = Reflect.construct(r5, []);
              r10 = H.isObject(r5) ? r5 : r6;
              r0[1] = r10;
              r8 = [];
              r9 = r2;
              r5 = H.begin(r9);
              r6 = 1;
              r2 = null;
            case 94:
              handler = -1;
              r12 = r9;
              step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
              r12 = r5;
              if (r12 === r3) { block = 219; continue; }
              handler = 212;
              r14 = r1[0];
              r12 = r1[1];
              r12 = r12[3];
              r12 = Reflect.apply(r14, r3, [r12]);
              r12 = r12.stepActionKind;
              r13 = Reflect.apply(r12, r3, [r13]);
              r11 = r13;
              r12 = r10.has;
              r12 = Reflect.apply(r12, r10, [r13]);
              if (r12) { block = 176; continue; }
              r12 = r10.set;
              r13 = r11;
              r12 = Reflect.apply(r12, r10, [r13, r7]);
              r12 = r8.push;
              r12 = Reflect.apply(r12, r8, [r13]);
            case 176:
              handler = 212;
              r14 = r10.set;
              r13 = r11;
              r12 = r10.get;
              r12 = Reflect.apply(r12, r10, [r13]);
              if (!(r12 == r2)) { block = 200; continue; }
              r12 = 0;
            case 200:
              handler = 212;
              r12 = r12 + r6;
              r12 = Reflect.apply(r14, r10, [r13, r12]);
              block = 94; continue;
            case 212:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 219:
              handler = -1;
              r5 = r8.map;
              r2 = make27784(r0);
              r8 = Reflect.apply(r5, r8, [r2]);
              r5 = r8.sort;
              r2 = make27785(r3);
              r8 = Reflect.apply(r5, r8, [r2]);
              r5 = r8.map;
              r2 = make27786(r3);
              r2 = Reflect.apply(r5, r8, [r2]);
              r5 = r2.slice;
              r8 = 3;
              r7 = Reflect.apply(r5, r2, [r7, r8]);
              r5 = r7.map;
              r0 = make27787(r0);
              r10 = Reflect.apply(r5, r7, [r0]);
              r0 = r10[0];
              if (r0 === r3) { block = 523; continue; }
              r7 = r10[1];
              if (r7 === r3) { block = 521; continue; }
              r9 = r10.length;
              r5 = 2;
              if (r9 === r5) { block = 422; continue; }
              r9 = [];
              r9[0] = r0;
              r5 = r10.slice;
              r11 = Reflect.apply(r5, r10, [r6]);
              r10 = r11.map;
              r5 = r1[4];
              r16 = Reflect.apply(r10, r11, [r5]);
              r17 = r9;
              r15 = r6;
              r5 = H.append(r17, r16, r15);
              r6 = r9.join;
              r5 = "chat.process.comma";
              r5 = Reflect.apply(r4, r3, [r5]);
              r5 = Reflect.apply(r6, r9, [r5]);
              r6 = r2.length;
              r2 = r5;
              if (!(r6 > r8)) { block = 420; continue; }
              r6 = {title: null};
              r6.title = r5;
              r5 = "chat.process.more";
              r2 = Reflect.apply(r4, r3, [r5, r6]);
            case 420:
              handler = -1;
              return r2;
            case 422:
              handler = -1;
              r2 = "chat.process.sharedPrefix";
              r2 = Reflect.apply(r4, r3, [r2]);
              r5 = "";
              r6 = r2 !== r5;
              if (!r6) { block = 452; continue; }
              r5 = r0.startsWith;
              r6 = Reflect.apply(r5, r0, [r2]);
            case 452:
              handler = -1;
              if (!r6) { block = 465; continue; }
              r5 = r7.startsWith;
              r6 = Reflect.apply(r5, r7, [r2]);
            case 465:
              handler = -1;
              r5 = r7;
              if (!r6) { block = 486; continue; }
              r6 = r7.slice;
              r2 = r2.length;
              r5 = Reflect.apply(r6, r7, [r2]);
            case 486:
              handler = -1;
              r2 = {first: null, second: null};
              r2.first = r0;
              r1 = r1[4];
              r1 = Reflect.apply(r1, r3, [r5]);
              r2.second = r1;
              r1 = "chat.process.joinTwo";
              r1 = Reflect.apply(r4, r3, [r1, r2]);
              return r1;
            case 521:
              handler = -1;
              return r0;
            case 523:
              handler = -1;
              r0 = "";
              return r0;
            case 529:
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

  // F17340 · lowercaseFirst
  function make17340(env) {
    return H.capture(function lowercaseFirst(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = "";
      if (!(r1 === r2)) {
        r2 = r1.charAt;
        r0 = 0;
        r3 = Reflect.apply(r2, r1, [r0]);
        r2 = r3.toLowerCase;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r1.slice;
        r0 = 1;
        r2 = Reflect.apply(r2, r1, [r0]);
        r2 = r3 + r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F17341 · turnProcessLabel
  function make17341(env) {
    return H.capture(function turnProcessLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r6 = env;
      r8 = arguments[2];
      r4 = void 0;
      if (!(!(r8 === r4))) {
        r8 = r6[2];
      }
      r9 = arg1;
      r7 = "aborted";
      if (!(r9 === r7)) {
        r7 = "error";
        if (!(r9 === r7)) {
          r13 = arg2;
          if (!(r13 === r4)) {
            r14 = r8;
            if (!(!(r14 === r4))) {
              r14 = r6[2];
            }
            r6 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r12 = H.globalValue("Math");
            r7 = r12.floor;
            r0 = 1000;
            r0 = r13 / r0;
            r7 = Reflect.apply(r7, r12, [r0]);
            r2 = 0;
            r7 = Reflect.apply(r10, r11, [r2, r7]);
            r11 = H.globalValue("Math");
            r10 = r11.floor;
            r0 = 3600;
            r0 = r7 / r0;
            r11 = Reflect.apply(r10, r11, [r0]);
            r12 = H.globalValue("Math");
            r10 = r12.floor;
            r1 = 60;
            r0 = r7 / r1;
            r10 = Reflect.apply(r10, r12, [r0]);
            r3 = r10 % r1;
            r0 = r7 % r1;
            r5 = r11 > r2;
            r12 = "";
            r10 = r12;
            if (r5) {
              r13 = {count: null};
              r13.count = r11;
              r11 = "chat.duration.hours";
              r11 = Reflect.apply(r14, r4, [r11, r13]);
              r10 = r11 + "";
            }
            r11 = r10;
            if (!(!(r7 >= r1))) {
              r13 = {count: null};
              r13.count = r3;
              r7 = "chat.duration.minutes";
              r7 = Reflect.apply(r14, r4, [r7, r13]);
              r11 = r10 + r7;
            }
            r7 = {duration: null};
            r13 = {count: null};
            r13.count = r0;
            r10 = "chat.duration.seconds";
            r10 = Reflect.apply(r14, r4, [r10, r13]);
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r6 = Reflect.apply(r6, r12, [r11, r10]);
            r7.duration = r6;
            r6 = "chat.process.status.doneElapsed";
            r11 = Reflect.apply(r8, r4, [r6, r7]);
          } else {
            r6 = "chat.process.status.done";
            r11 = Reflect.apply(r8, r4, [r6]);
          }
        } else {
          r6 = "chat.process.status.failed";
          r11 = Reflect.apply(r8, r4, [r6]);
        }
      } else {
        r6 = "chat.process.status.aborted";
        r11 = Reflect.apply(r8, r4, [r6]);
      }
      r7 = "closed";
      r6 = r11;
      if (!(!(r9 === r7))) {
        r10 = arguments[3];
        r6 = r11;
        if (r10) {
          r7 = "chat.process.summarySeparator";
          r9 = Reflect.apply(r8, r4, [r7]);
          r7 = globalThis;
          r7 = H.globalValue("HermesInternal");
          r8 = r7.concat;
          r7 = "";
          r6 = Reflect.apply(r8, r7, [r10, r9, r11]);
        }
      }
      return r6;
    }, env);
  }

  // F17342 · sourceProcessText
  function make17342(env) {
    return H.capture(function sourceProcessText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F27784
  function make27784(env) {
    return H.capture(function fn27784(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = {kind: null, count: null, index: null};
      r2.kind = r5;
      r3 = env;
      r4 = r3[1];
      r3 = r4.get;
      r4 = Reflect.apply(r3, r4, [r5]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r3 = arg2;
      r2.count = r4;
      r2.index = r3;
      return r2;
    }, env);
  }

  // F27785
  function make27785(env) {
    return H.capture(function fn27785(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = arg2;
      r3 = r1.count;
      r0 = r2.count;
      r0 = r3 - r0;
      if (!(r0)) {
        r2 = r2.index;
        r1 = r1.index;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F27786
  function make27786(env) {
    return H.capture(function fn27786(arg1) {
      return arg1.kind;
    }, env);
  }

  // F27787
  function make27787(env) {
    return H.capture(function fn27787(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = env;
      r2 = r2[0];
      r3 = env.p;
      r3 = r3[3];
      r4 = r3[r1];
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = r1;
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r1 = "chat.process.done.";
      r1 = Reflect.apply(r3, r1, [r4]);
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make2541(void 0);
};
