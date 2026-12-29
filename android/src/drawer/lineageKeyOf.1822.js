// Metro 1822 · lineageKeyOf
module.exports = function(H) {
  // F1823
  function make1823(env) {
    return H.capture(function module1822(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_lineageKeyOf = make12673(void 0);
      scope[3] = fn_lineageKeyOf;
      const fn_forkChildrenOf = make12675(scope);
      scope[5] = fn_forkChildrenOf;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.forkChildrenOf = fn_forkChildrenOf;
      exports.forkCountOf = make12677(scope);
      exports.forkCountText = make12679(scope);
      exports.forkTurnAt = make12676(void 0);
      exports.lineageCaptionText = make12680(scope);
      exports.lineageKeyOf = fn_lineageKeyOf;
      exports.lineageNoteText = make12678(scope);
      exports.lineageOf = make12674(void 0);
      exports.listedTitleOf = make12681(void 0);
      exports.sessionLineageShare = make12682(scope);
      exports.sourceLineageText = void 0;
      const fn_sourceLineageText = make12683(scope);
      scope[2] = fn_sourceLineageText;
      exports.sourceLineageText = fn_sourceLineageText;
      const global_WeakMap = H.globalValue("WeakMap");
      const value2 = Reflect.construct(global_WeakMap, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[4] = value3;
      return void 0;
    }, env);
  }

  // F12673 · lineageKeyOf
  function make12673(env) {
    return H.capture(function lineageKeyOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (!(r4)) {
        r4 = "";
      }
      r3 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F12674 · lineageOf
  function make12674(env) {
    return H.capture(function lineageOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg3;
      if (!(r6)) {
        r0 = void 0;
        return r0;
      }
      r5 = arg2;
      if (!(r5)) {
        r5 = "";
      }
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r3 = ":";
      r1 = "";
      r1 = Reflect.apply(r4, r1, [r5, r3, r6]);
      r1 = r2[r1];
      return r1;
    }, env);
  }

  // F12675 · forkChildrenOf
  function make12675(env) {
    return H.capture(function forkChildrenOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg3;
              r0 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              if (r5) { block = 22; continue; }
              r1 = [];
              return r1;
            case 22:
              handler = -1;
              r1 = env;
              r7 = arg1;
              r3 = r1[4];
              r2 = r3.get;
              r3 = Reflect.apply(r2, r3, [r7]);
              if (r3) { block = 421; continue; }
              r6 = globalThis;
              r2 = H.globalValue("Map");
              r4 = void 0;
              r27 = r4;
              r2 = Reflect.construct(r2, []);
              r4 = H.isObject(r2) ? r2 : r4;
              r8 = H.globalValue("Object");
              r2 = r8.entries;
              r2 = Reflect.apply(r2, r8, [r7]);
              r13 = r2;
              r9 = H.begin(r13);
              r12 = 1;
              r11 = ":";
              r2 = 0;
              r10 = "";
              r8 = null;
            case 108:
              handler = -1;
              r18 = r13;
              step = H.next(r9); if (step) { r19 = step.value; } else { r9 = r19 = void 0; };
              r18 = r9;
              if (r18 === r0) { block = 351; continue; }
              handler = 344;
              r21 = r19;
              r18 = H.begin(r21);
              r19 = r21;
              step = H.next(r18); if (step) { r22 = step.value; } else { r18 = r22 = void 0; };
              r19 = r18;
              r19 = r19 === r0;
              r20 = void 0;
              if (r19) { block = 153; continue; }
              r20 = r22;
            case 153:
              handler = 344;
              r17 = r20;
              r20 = void 0;
              if (r19) { block = 186; continue; }
              step = H.next(r18); if (step) { r22 = step.value; } else { r18 = r22 = void 0; };
              r21 = r18;
              r21 = r21 === r0;
              r20 = void 0;
              r19 = r21;
              if (r21) { block = 186; continue; }
              r20 = r22;
              r19 = r21;
            case 186:
              handler = 344;
              r16 = r20;
              if (r19) { block = 195; continue; }
              H.close(r18, false);
            case 195:
              handler = 344;
              r20 = r17;
              r18 = r20.indexOf;
              r18 = Reflect.apply(r18, r20, [r11]);
              r15 = r18;
              r19 = r20.slice;
              r18 = r18 + r12;
              r20 = Reflect.apply(r19, r20, [r2, r18]);
              r18 = r16;
              r19 = r18.parentSessionId;
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r19 = Reflect.apply(r18, r10, [r20, r19]);
              r14 = r19;
              r18 = r4.get;
              r20 = Reflect.apply(r18, r4, [r19]);
              if (!(r20 == r8)) { block = 273; continue; }
              r20 = [];
            case 273:
              handler = 344;
              r19 = r20.push;
              r18 = {sessionId: null, at: null};
              r23 = r17;
              r22 = r23.slice;
              r21 = r15;
              r21 = r21 + r12;
              r21 = Reflect.apply(r22, r23, [r21]);
              r18.sessionId = r21;
              r21 = r16;
              r21 = r21.at;
              r18.at = r21;
              r18 = Reflect.apply(r19, r20, [r18]);
              r19 = r4.set;
              r18 = r14;
              r18 = Reflect.apply(r19, r4, [r18, r20]);
              block = 108; continue;
            case 344:
              handler = -1;
              r8 = caught;
              H.close(r9, true);
              throw r8;
            case 351:
              handler = -1;
              r6 = H.globalValue("Map");
              r8 = [];
              r26 = r8;
              r25 = r4;
              r24 = 0;
              r2 = H.append(r26, r25, r24);
              r4 = r8.map;
              r2 = make23864(r0);
              r26 = Reflect.apply(r4, r8, [r2]);
              r4 = void 0;
              r27 = r4;
              r2 = Reflect.construct(r6, [r26]);
              r2 = H.isObject(r2) ? r2 : r4;
              r6 = r1[4];
              r4 = r6.set;
              r4 = Reflect.apply(r4, r6, [r7, r2]);
              r3 = r2;
            case 421:
              handler = -1;
              r4 = arg2;
              r2 = r3.get;
              r1 = r1[3];
              r1 = Reflect.apply(r1, r0, [r4, r5]);
              r3 = Reflect.apply(r2, r3, [r1]);
              r1 = null;
              r2 = r3 == r1;
              r0 = void 0;
              if (r2) { block = 464; continue; }
              r2 = r3.slice;
              r0 = Reflect.apply(r2, r3, []);
            case 464:
              handler = -1;
              if (!(r0 == r1)) { block = 472; continue; }
              r0 = [];
            case 472:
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

  // F12676 · forkTurnAt
  function make12676(env) {
    return H.capture(function forkTurnAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = void 0;
              r2 = void 0;
              r8 = void 0;
              if (!r1) { block = 154; continue; }
              r4 = r1.length;
              r3 = 0;
              if (r4 === r3) { block = 154; continue; }
              r7 = arg2;
              r4 = globalThis;
              r5 = H.globalValue("Number");
              r4 = r5.isFinite;
              r4 = Reflect.apply(r4, r5, [r7]);
              if (!r4) { block = 154; continue; }
              r2 = 0;
              r6 = r1;
              r3 = H.begin(r6);
              r4 = 1;
              r5 = true;
              r1 = "user";
            case 70:
              handler = -1;
              r9 = r6;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r10 = r3;
              if (r10 === r0) { block = 140; continue; }
              handler = 133;
              r8 = r9;
              r9 = r9.role;
              if (!(r9 === r1)) { block = 131; continue; }
              r9 = r8;
              r9 = r9.pending;
              if (r9 === r5) { block = 131; continue; }
              r9 = r8;
              r9 = r9.seq;
              if (r9 > r7) { block = 129; continue; }
              r9 = r2;
              r2 = r9 + r4;
              block = 70; continue;
            case 129:
              handler = 133;
              block = 70; continue;
            case 131:
              handler = 133;
              block = 70; continue;
            case 133:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 140:
              handler = -1;
              r3 = r2;
              r1 = void 0;
              if (!(r3 >= r4)) { block = 152; continue; }
              r1 = r2;
            case 152:
              handler = -1;
              return r1;
            case 154:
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

  // F12677 · forkCountOf
  function make12677(env) {
    return H.capture(function forkCountOf(arg1, arg2, arg3) {
      const value = env[5];
      const value2 = value(arg1, arg2, arg3);
      return value2.length;
    }, env);
  }

  // F12678 · lineageNoteText
  function make12678(env) {
    return H.capture(function lineageNoteText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[2];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env;
        r4 = r1[2];
      }
      r2 = arg2;
      if (!(r2)) {
        r2 = "";
      }
      r1 = r2.trim;
      r5 = Reflect.apply(r1, r2, []);
      if (!(r5)) {
        r1 = "lineage.note.untitled";
        r5 = Reflect.apply(r4, r0, [r1]);
      }
      r2 = arg1;
      r1 = r2.turn;
      if (!(typeof r1 === "number")) {
        r3 = {title: null};
        r3.title = r5;
        r1 = "lineage.note.from";
        r1 = Reflect.apply(r4, r0, [r1, r3]);
      } else {
        r3 = {title: null, turn: null};
        r3.title = r5;
        r2 = r2.turn;
        r3.turn = r2;
        r2 = "lineage.note.fromTurn";
        r1 = Reflect.apply(r4, r0, [r2, r3]);
      }
      return r1;
    }, env);
  }

  // F12679 · forkCountText
  function make12679(env) {
    return H.capture(function forkCountText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r2 = env;
        r4 = r2[2];
      }
      r6 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Number");
      r3 = r5.isFinite;
      r3 = Reflect.apply(r3, r5, [r6]);
      if (r3) {
        r0 = 0;
        if (!(r6 <= r0)) {
          r3 = {count: null};
          r5 = H.globalValue("Math");
          r2 = r5.floor;
          r2 = Reflect.apply(r2, r5, [r6]);
          r3.count = r2;
          r2 = "lineage.note.children";
          r2 = Reflect.apply(r4, r1, [r2, r3]);
          return r2;
        }
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F12680 · lineageCaptionText
  function make12680(env) {
    return H.capture(function lineageCaptionText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env;
        r4 = r1[2];
      }
      r1 = arg1;
      r2 = r1.note;
      r3 = [];
      r3[0] = r2;
      r1 = r1.forks;
      r3[1] = r1;
      r2 = r3.filter;
      r1 = make23865(r0);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.join;
      r1 = "lineage.note.separator";
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F12681 · listedTitleOf
  function make12681(env) {
    return H.capture(function listedTitleOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = H.scope(env);
            r2 = arg1;
            r1 = arg2;
            r0[0] = r1;
            if (!r2) { block = 19; continue; }
            if (r1) { block = 25; continue; }
          case 19:
            r1 = "";
            return r1;
          case 25:
            r1 = r2.find;
            r0 = make23866(r0);
            r2 = Reflect.apply(r1, r2, [r0]);
            r1 = "";
            r0 = r1;
            if (!r2) { block = 70; continue; }
            r2 = r2.title;
            if (r2) { block = 61; continue; }
            r2 = r1;
          case 61:
            r1 = r2.trim;
            r0 = Reflect.apply(r1, r2, []);
          case 70:
            return r0;
        }
      }
    }, env);
  }

  // F12682 · sessionLineageShare
  function make12682(env) {
    return H.capture(function sessionLineageShare(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r7 = env;
      r4 = arg1;
      r8 = r4.text;
      r2 = null;
      if (!(!(r8 == r2))) {
        r8 = r7[2];
      }
      r6 = r4.map;
      r12 = r4.deviceId;
      r11 = r4.sessionId;
      r1 = void 0;
      r13 = void 0;
      if (r11) {
        if (!(r12)) {
          r12 = "";
        }
        r5 = globalThis;
        r5 = H.globalValue("HermesInternal");
        r10 = r5.concat;
        r9 = ":";
        r5 = "";
        r5 = Reflect.apply(r10, r5, [r12, r9, r11]);
        r13 = r6[r5];
      }
      r10 = "";
      r12 = r10;
      if (r13) {
        r5 = r4.titleIndex;
        if (!(r5)) {
          r11 = r4.sessions;
          r9 = r13.parentSessionId;
          r6 = H.scope(null);
          r6[0] = r9;
          r5 = r10;
          if (r11) {
            r5 = r10;
            if (r9) {
              r9 = r11.find;
              r6 = make23866(r6);
              r9 = Reflect.apply(r9, r11, [r6]);
              r6 = r10;
              if (r9) {
                r11 = r9.title;
                if (!(r11)) {
                  r11 = r10;
                }
                r9 = r11.trim;
                r6 = Reflect.apply(r9, r11, []);
              }
              r5 = r6;
            }
          }
        } else {
          r11 = r4.titleIndex;
          r9 = r11.get;
          r6 = r13.parentSessionId;
          r9 = Reflect.apply(r9, r11, [r6]);
          if (!(!(r9 == r2))) {
            r9 = r10;
          }
          r6 = r9.trim;
          r5 = Reflect.apply(r6, r9, []);
        }
        r12 = r5;
      }
      r6 = r10;
      if (r13) {
        r14 = r8;
        if (!(!(r8 === r1))) {
          r14 = r7[2];
        }
        r9 = r12;
        if (!(r12)) {
          r9 = r10;
        }
        r5 = r9.trim;
        r9 = Reflect.apply(r5, r9, []);
        if (!(r9)) {
          r5 = "lineage.note.untitled";
          r9 = Reflect.apply(r14, r1, [r5]);
        }
        r5 = r13.turn;
        if (!(typeof r5 === "number")) {
          r11 = {title: null};
          r11.title = r9;
          r5 = "lineage.note.from";
          r5 = Reflect.apply(r14, r1, [r5, r11]);
        } else {
          r11 = {title: null, turn: null};
          r11.title = r9;
          r9 = r13.turn;
          r11.turn = r9;
          r9 = "lineage.note.fromTurn";
          r5 = Reflect.apply(r14, r1, [r9, r11]);
        }
        r6 = r5;
      }
      r11 = r7[5];
      r9 = r4.map;
      r5 = r4.deviceId;
      r4 = r4.sessionId;
      r9 = Reflect.apply(r11, r1, [r9, r5, r4]);
      r15 = r9.length;
      r2 = r8 !== r1;
      r11 = r8;
      if (!(r2)) {
        r11 = r7[2];
      }
      r4 = globalThis;
      r14 = H.globalValue("Number");
      r5 = r14.isFinite;
      r14 = Reflect.apply(r5, r14, [r15]);
      r5 = r10;
      if (r14) {
        r0 = 0;
        r3 = r15 <= r0;
        r5 = r10;
        if (!(r3)) {
          r10 = {count: null};
          r14 = H.globalValue("Math");
          r4 = r14.floor;
          r4 = Reflect.apply(r4, r14, [r15]);
          r10.count = r4;
          r4 = "lineage.note.children";
          r5 = Reflect.apply(r11, r1, [r4, r10]);
        }
      }
      r4 = {note: null};
      r4.note = r6;
      if (!(r13)) {
        r10 = {};
      } else {
        r11 = {parentSessionId: null, parentTitle: null};
        r13 = r13.parentSessionId;
        r11.parentSessionId = r13;
        if (!(r12)) {
          r13 = "lineage.note.untitled";
          r12 = Reflect.apply(r8, r1, [r13]);
        }
        r11.parentTitle = r12;
        r10 = r11;
      }
      r18 = r4;
      r17 = r10;
      r10 = H.spread(r18, r17);
      H.own(r4, "forks", r5);
      H.own(r4, "children", r9);
      if (!(r2)) {
        r8 = r7[2];
      }
      r7 = [];
      r7[0] = r6;
      r7[1] = r5;
      r6 = r7.filter;
      r5 = make23865(r1);
      r7 = Reflect.apply(r6, r7, [r5]);
      r6 = r7.join;
      r5 = "lineage.note.separator";
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      H.own(r4, "caption", r5);
      return r4;
    }, env);
  }

  // F12683 · sourceLineageText
  function make12683(env) {
    return H.capture(function sourceLineageText(arg1, arg2) {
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

  // F23864
  function make23864(env) {
    return H.capture(function fn23864(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r4 = r3;
      r1 = void 0;
      r0 = r4 === r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r6;
      }
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = [];
      r3[0] = r4;
      r5 = r6.sort;
      r4 = make32408(r1);
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.map;
      r4 = make32409(r1);
      r4 = Reflect.apply(r5, r6, [r4]);
      r3[1] = r4;
      return r3;
    }, env);
  }

  // F23865
  function make23865(env) {
    return H.capture(function fn23865(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r4;
      if (r1) {
        r3 = r4.trim;
        r1 = Reflect.apply(r3, r4, []);
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F23866
  function make23866(env) {
    return H.capture(function fn23866(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F32408
  function make32408(env) {
    return H.capture(function fn32408(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r6 = arg1;
      r5 = arg2;
      r7 = r5.at;
      r4 = r6.at;
      r4 = r7 - r4;
      if (!(r4)) {
        r8 = r6.sessionId;
        r7 = r5.sessionId;
        r3 = r8 < r7;
        r1 = -1;
        if (!(r3)) {
          r6 = r6.sessionId;
          r5 = r5.sessionId;
          r3 = r6 > r5;
          r0 = 0;
          if (r3) {
            r0 = 1;
          }
          r1 = r0;
        }
        r4 = r1;
      }
      return r4;
    }, env);
  }

  // F32409
  function make32409(env) {
    return H.capture(function fn32409(arg1) {
      return arg1.sessionId;
    }, env);
  }

  return make1823(void 0);
};
