// Metro 1263 · nextShareFooterMode
module.exports = function(H) {
  // F1264
  function make1264(env) {
    return H.capture(function module1263(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_SHARE_FOOTER_MODE = void 0;
      exports.SHARE_CARD_MAX_CHARS = void 0;
      exports.SHARE_FOOTER_MODES = void 0;
      exports.nextShareFooterMode = make9749(scope);
      exports.normalizeShareFooterMode = make9748(scope);
      exports.questionOfAnswer = make9745(void 0);
      exports.rowHandlers = make9752(void 0);
      exports.shareCardCopy = make9743(scope);
      exports.shareCardDateLabel = make9746(void 0);
      exports.shareCardFileName = make9747(void 0);
      exports.shareCardText = make9744(void 0);
      exports.shareFooterModeKey = make9751(scope);
      exports.shareFooterText = make9750(scope);
      exports.SHARE_CARD_MAX_CHARS = 2000;
      scope[0] = 2000;
      const value2 = ["full", "date", "hidden"];
      exports.SHARE_FOOTER_MODES = value2;
      scope[1] = value2;
      exports.DEFAULT_SHARE_FOOTER_MODE = "full";
      scope[2] = "full";
      return void 0;
    }, env);
  }

  // F9743 · shareCardCopy
  function make9743(env) {
    return H.capture(function shareCardCopy(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arguments[2];
      r2 = void 0;
      if (!(!(r3 === r2))) {
        r4 = env;
        r3 = r4[0];
      }
      r5 = arg1;
      r2 = null;
      if (!(!(r5 == r2))) {
        r5 = "";
      }
      r6 = arg2;
      r4 = r5.trim;
      r5 = Reflect.apply(r4, r5, []);
      if (!(!(r6 == r2))) {
        r6 = "";
      }
      r4 = r6.trim;
      r4 = Reflect.apply(r4, r6, []);
      r6 = r4.length;
      if (!(r6 <= r3)) {
        r6 = r4.slice;
        r1 = 0;
        r8 = Reflect.apply(r6, r4, [r1, r3]);
        r7 = r8.lastIndexOf;
        r6 = "\n";
        r6 = Reflect.apply(r7, r8, [r6]);
        r7 = r8;
        if (!(!(r6 > r1))) {
          r0 = 0.6;
          r0 = r3 * r0;
          r7 = r8;
          if (!(!(r6 >= r0))) {
            r3 = r8.slice;
            r7 = Reflect.apply(r3, r8, [r1, r6]);
          }
        }
        r3 = {question: null, answer: null, truncated: true};
        r3.question = r5;
        r6 = r7.trimEnd;
        r6 = Reflect.apply(r6, r7, []);
        r3.answer = r6;
        return r3;
      }
      r3 = {question: null, answer: null, truncated: false};
      r3.question = r5;
      r3.answer = r4;
      return r3;
    }, env);
  }

  // F9744 · shareCardText
  function make9744(env) {
    return H.capture(function shareCardText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg2;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = r2.trim;
      r6 = Reflect.apply(r1, r2, []);
      if (!(r6)) {
        r1 = "";
        return r1;
      }
      r2 = arg1;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = r2.trim;
      r5 = Reflect.apply(r1, r2, []);
      r1 = r6;
      if (r5) {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r3 = "\n\n";
        r2 = "";
        r1 = Reflect.apply(r4, r2, [r5, r3, r6]);
      }
      return r1;
    }, env);
  }

  // F9745 · questionOfAnswer
  function make9745(env) {
    return H.capture(function questionOfAnswer(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r2 = 1;
            r5 = arg2;
            r0 = r5 - r2;
            r3 = 0;
            r6 = "user";
            r5 = "message";
            if (!(r3 <= r0)) { block = 98; continue; }
          case 27:
            r8 = r7[r0];
            r1 = r0;
            if (!r8) { block = 90; continue; }
            r9 = r8.kind;
            if (!(r9 === r5)) { block = 90; continue; }
            r9 = r8.item;
            if (!r9) { block = 90; continue; }
            r9 = r8.item;
            r9 = r9.role;
            if (!(r9 === r6)) { block = 90; continue; }
            r8 = r8.item;
            r8 = r8.text;
            r4 = null;
            if (!(r8 == r4)) { block = 88; continue; }
            r8 = "";
          case 88:
            return r8;
          case 90:
            r0 = r1 - r2;
            if (r3 <= r0) { block = 27; continue; }
          case 98:
            r5 = "";
            return r5;
        }
      }
    }, env);
  }

  // F9746 · shareCardDateLabel
  function make9746(env) {
    return H.capture(function shareCardDateLabel(arg1) {
      const get_getFullYear = arg1.getFullYear;
      const value = Reflect.apply(get_getFullYear, arg1, []);
      const get_getMonth = arg1.getMonth;
      const value2 = Reflect.apply(get_getMonth, arg1, []);
      const value3 = value2 + 1;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value4 = Reflect.apply(get_concat, "", [value3]);
      const get_padStart = value4.padStart;
      const value5 = Reflect.apply(get_padStart, value4, [2, "0"]);
      const get_getDate = arg1.getDate;
      const value6 = Reflect.apply(get_getDate, arg1, []);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value7 = Reflect.apply(get_concat2, "", [value6]);
      const get_padStart2 = value7.padStart;
      const value8 = Reflect.apply(get_padStart2, value7, [2, "0"]);
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      return Reflect.apply(get_concat3, "", [value, "-", value5, "-", value8]);
    }, env);
  }

  // F9747 · shareCardFileName
  function make9747(env) {
    return H.capture(function shareCardFileName(arg1) {
      const get_getHours = arg1.getHours;
      const value = Reflect.apply(get_getHours, arg1, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "", [value]);
      const get_padStart = value2.padStart;
      const value3 = Reflect.apply(get_padStart, value2, [2, "0"]);
      const get_getMinutes = arg1.getMinutes;
      const value4 = Reflect.apply(get_getMinutes, arg1, []);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value5 = Reflect.apply(get_concat2, "", [value4]);
      const get_padStart2 = value5.padStart;
      const value6 = Reflect.apply(get_padStart2, value5, [2, "0"]);
      const get_getFullYear = arg1.getFullYear;
      const value7 = Reflect.apply(get_getFullYear, arg1, []);
      const get_getMonth = arg1.getMonth;
      const value8 = Reflect.apply(get_getMonth, arg1, []);
      const value9 = value8 + 1;
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value10 = Reflect.apply(get_concat3, "", [value9]);
      const get_padStart3 = value10.padStart;
      const value11 = Reflect.apply(get_padStart3, value10, [2, "0"]);
      const get_getDate = arg1.getDate;
      const value12 = Reflect.apply(get_getDate, arg1, []);
      const global_HermesInternal4 = H.globalValue("HermesInternal");
      const get_concat4 = global_HermesInternal4.concat;
      const value13 = Reflect.apply(get_concat4, "", [value12]);
      const get_padStart4 = value13.padStart;
      const value14 = Reflect.apply(get_padStart4, value13, [2, "0"]);
      const global_HermesInternal5 = H.globalValue("HermesInternal");
      const get_concat5 = global_HermesInternal5.concat;
      const value15 = Reflect.apply(get_concat5, "", [value7, "-", value11, "-", value14]);
      const get_replace = value15.replace;
      const value16 = new RegExp("-", "g");
      const value17 = Reflect.apply(get_replace, value15, [value16, ""]);
      const global_HermesInternal6 = H.globalValue("HermesInternal");
      const get_concat6 = global_HermesInternal6.concat;
      return Reflect.apply(get_concat6, "dsh-share-", [value17, "-", value3, value6, ".png"]);
    }, env);
  }

  // F9748 · normalizeShareFooterMode
  function make9748(env) {
    return H.capture(function normalizeShareFooterMode(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = "date";
      r0 = r2;
      if (!(r2 === r1)) {
        r1 = "hidden";
        r0 = r2;
        if (!(r2 === r1)) {
          r1 = "full";
          r0 = r2;
          if (!(r0 === r1)) {
            r1 = env;
            r0 = r1[2];
          }
        }
      }
      return r0;
    }, env);
  }

  // F9749 · nextShareFooterMode
  function make9749(env) {
    return H.capture(function nextShareFooterMode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r6 = arg1;
      r1 = r4[1];
      r3 = r1.indexOf;
      r5 = "date";
      r2 = r6;
      if (!(r6 === r5)) {
        r5 = "hidden";
        r2 = r6;
        if (!(r6 === r5)) {
          r5 = "full";
          r2 = r6;
          if (!(r2 === r5)) {
            r2 = r4[2];
          }
        }
      }
      r2 = Reflect.apply(r3, r1, [r2]);
      r0 = 1;
      r3 = r2 + r0;
      r2 = r1.length;
      r0 = r3 % r2;
      r1 = r1[r0];
      return r1;
    }, env);
  }

  // F9750 · shareFooterText
  function make9750(env) {
    return H.capture(function shareFooterText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r5 = arguments[2];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = r3[2];
      }
      r2 = "date";
      r1 = r5;
      if (!(r5 === r2)) {
        r4 = "hidden";
        r1 = r5;
        if (!(r5 === r4)) {
          r4 = "full";
          r1 = r5;
          if (!(r1 === r4)) {
            r1 = r3[2];
          }
        }
      }
      r3 = "hidden";
      if (!(r1 === r3)) {
        if (!(r1 === r2)) {
          r1 = arg1;
          return r1;
        }
        r1 = arg2;
        return r1;
      }
      r1 = "";
      return r1;
    }, env);
  }

  // F9751 · shareFooterModeKey
  function make9751(env) {
    return H.capture(function shareFooterModeKey(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = "date";
      r0 = r3;
      if (!(r3 === r1)) {
        r2 = "hidden";
        r0 = r3;
        if (!(r3 === r2)) {
          r2 = "full";
          r0 = r3;
          if (!(r0 === r2)) {
            r2 = env;
            r0 = r2[2];
          }
        }
      }
      r2 = "hidden";
      if (!(r0 === r2)) {
        if (!(r0 === r1)) {
          r0 = "sharenote.footer.full";
          return r0;
        }
        r0 = "sharenote.footer.date";
        return r0;
      }
      r0 = "sharenote.footer.hidden";
      return r0;
    }, env);
  }

  // F9752 · rowHandlers
  function make9752(env) {
    return H.capture(function rowHandlers(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[1] = value2;
      const value3 = {of: null, prune: null};
      value3.of = make22133(scope);
      value3.prune = make22134(scope);
      return value3;
    }, env);
  }

  // F22133 · of
  function make22133(env) {
    return H.capture(function of(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = arg1;
      r4 = r2[1];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = r2[0];
        r2 = Reflect.apply(r2, r0, [r5]);
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F22134 · prune
  function make22134(env) {
    return H.capture(function prune(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r3 = arg1;
              r0 = void 0;
              r4 = void 0;
              r2 = r5[1];
              r1 = r2.keys;
              r10 = Reflect.apply(r1, r2, []);
              r6 = [];
              r9 = 0;
              r11 = r6;
              r1 = H.append(r11, r10, r9);
              r1 = r6;
              r2 = H.begin(r1);
            case 42:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 93; continue; }
              handler = 86;
              r4 = r6;
              r6 = Reflect.apply(r3, r0, [r6]);
              if (r6) { block = 84; continue; }
              r8 = r5[1];
              r7 = r8.delete;
              r6 = r4;
              r6 = Reflect.apply(r7, r8, [r6]);
            case 84:
              handler = 86;
              block = 42; continue;
            case 86:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 93:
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

  return make1264(void 0);
};
