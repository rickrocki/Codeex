// Metro 1475 · composeUserContent
module.exports = function(H) {
  // F1476
  function make1476(env) {
    return H.capture(function module1475(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PHOTO_CAPTION_SENTINEL = void 0;
      exports.composeUserContent = make10534(void 0);
      exports.photoInfoLine = make10532(scope);
      exports.stripPhotoCaptionLines = make10533(scope);
      exports.PHOTO_CAPTION_SENTINEL = "⁣";
      scope[2] = "⁣";
      scope[3] = make10535(scope);
      return void 0;
    }, env);
  }

  // F10532 · photoInfoLine
  function make10532(env) {
    return H.capture(function photoInfoLine(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arguments[1];
            r2 = void 0;
            if (!(r10 === r2)) { block = 16; continue; }
            r5 = env;
            r10 = r5[3];
          case 16:
            r16 = arguments[2];
            if (!(r16 === r2)) { block = 40; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Date");
            r5 = r6.now;
            r16 = Reflect.apply(r5, r6, []);
          case 40:
            r5 = arg1;
            r12 = r5.originalWidth;
            if (r12) { block = 57; continue; }
            r12 = r5.width;
          case 57:
            if (r12) { block = 62; continue; }
            r12 = 0;
          case 62:
            r11 = r5.originalHeight;
            if (r11) { block = 76; continue; }
            r11 = r5.height;
          case 76:
            if (r11) { block = 81; continue; }
            r11 = 0;
          case 81:
            r0 = 0;
            r3 = r12 > r0;
            r9 = "";
            r8 = r9;
            if (!r3) { block = 133; continue; }
            r3 = r11 > r0;
            r8 = r9;
            if (!r3) { block = 133; continue; }
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r7 = r6.concat;
            r6 = "×";
            r8 = Reflect.apply(r7, r9, [r12, r6, r11]);
          case 133:
            r12 = r5.takenAt;
            r3 = null;
            if (!(r12 == r3)) { block = 147; continue; }
            r12 = 0;
          case 147:
            r4 = r12 > r0;
            r7 = r9;
            if (!r4) { block = 854; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Date");
            r11 = void 0;
            r26 = r11;
            r25 = r12;
            r6 = Reflect.construct(r6, [r25]);
            r14 = H.isObject(r6) ? r6 : r11;
            r13 = H.globalValue("Number");
            r11 = r13.isNaN;
            r6 = r14.getTime;
            r6 = Reflect.apply(r6, r14, []);
            r6 = Reflect.apply(r11, r13, [r6]);
            r11 = r9;
            if (r6) { block = 669; continue; }
            r6 = H.globalValue("Date");
            r13 = void 0;
            r26 = r13;
            r25 = r16;
            r6 = Reflect.construct(r6, [r25]);
            r15 = H.isObject(r6) ? r6 : r13;
            r6 = r14.getFullYear;
            r25 = Reflect.apply(r6, r14, []);
            r6 = r14.getMonth;
            r23 = Reflect.apply(r6, r14, []);
            r6 = r14.getDate;
            r21 = Reflect.apply(r6, r14, []);
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r19 = "-";
            r26 = r9;
            r24 = r19;
            r22 = r19;
            r13 = Reflect.apply(r6, r26, [r25, r24, r23, r22, r21]);
            r6 = r15.getFullYear;
            r25 = Reflect.apply(r6, r15, []);
            r6 = r15.getMonth;
            r23 = Reflect.apply(r6, r15, []);
            r6 = r15.getDate;
            r21 = Reflect.apply(r6, r15, []);
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r26 = r9;
            r6 = Reflect.apply(r6, r26, [r25, r24, r23, r22, r21]);
            if (r13 === r6) { block = 660; continue; }
            r6 = H.globalValue("Date");
            r13 = void 0;
            r26 = r13;
            r25 = r16;
            r6 = Reflect.construct(r6, [r25]);
            r16 = H.isObject(r6) ? r6 : r13;
            r6 = r16.setDate;
            r13 = r16.getDate;
            r13 = Reflect.apply(r13, r16, []);
            r0 = 1;
            r1 = r13 - r0;
            r6 = Reflect.apply(r6, r16, [r1]);
            r6 = r14.getFullYear;
            r25 = Reflect.apply(r6, r14, []);
            r6 = r14.getMonth;
            r23 = Reflect.apply(r6, r14, []);
            r6 = r14.getDate;
            r21 = Reflect.apply(r6, r14, []);
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r26 = r9;
            r24 = r19;
            r22 = r19;
            r13 = Reflect.apply(r6, r26, [r25, r24, r23, r22, r21]);
            r6 = r16.getFullYear;
            r25 = Reflect.apply(r6, r16, []);
            r6 = r16.getMonth;
            r23 = Reflect.apply(r6, r16, []);
            r6 = r16.getDate;
            r21 = Reflect.apply(r6, r16, []);
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r26 = r9;
            r6 = Reflect.apply(r6, r26, [r25, r24, r23, r22, r21]);
            if (r13 === r6) { block = 649; continue; }
            r13 = {year: null, month: null, day: null};
            r6 = r14.getFullYear;
            r6 = Reflect.apply(r6, r14, []);
            r13.year = r6;
            r6 = r14.getMonth;
            r6 = Reflect.apply(r6, r14, []);
            r6 = r6 + r0;
            r13.month = r6;
            r6 = r14.getDate;
            r6 = Reflect.apply(r6, r14, []);
            r13.day = r6;
            r14 = r13.year;
            r6 = r15.getFullYear;
            r6 = Reflect.apply(r6, r15, []);
            if (r14 === r6) { block = 608; continue; }
            r6 = "chat.day.otherYear";
            r6 = Reflect.apply(r10, r2, [r6, r13]);
            block = 644; continue;
          case 608:
            r14 = {month: null, day: null};
            r15 = r13.month;
            r14.month = r15;
            r13 = r13.day;
            r14.day = r13;
            r13 = "chat.day.sameYear";
            r6 = Reflect.apply(r10, r2, [r13, r14]);
          case 644:
            r11 = r6;
            block = 669; continue;
          case 649:
            r6 = "chat.day.yesterday";
            r11 = Reflect.apply(r10, r2, [r6]);
            block = 669; continue;
          case 660:
            r6 = "chat.day.today";
            r11 = Reflect.apply(r10, r2, [r6]);
          case 669:
            r6 = H.globalValue("Date");
            r10 = void 0;
            r26 = r10;
            r25 = r12;
            r6 = Reflect.construct(r6, [r25]);
            r12 = H.isObject(r6) ? r6 : r10;
            r13 = H.globalValue("Number");
            r10 = r13.isNaN;
            r6 = r12.getTime;
            r6 = Reflect.apply(r6, r12, []);
            r6 = Reflect.apply(r10, r13, [r6]);
            r10 = r9;
            if (r6) { block = 823; continue; }
            r6 = r12.getHours;
            r13 = Reflect.apply(r6, r12, []);
            r6 = H.globalValue("String");
            r14 = Reflect.apply(r6, r2, [r13]);
            r6 = r14.padStart;
            r13 = "0";
            r0 = 2;
            r14 = Reflect.apply(r6, r14, [r0, r13]);
            r6 = r12.getMinutes;
            r12 = Reflect.apply(r6, r12, []);
            r6 = H.globalValue("String");
            r12 = Reflect.apply(r6, r2, [r12]);
            r6 = r12.padStart;
            r13 = Reflect.apply(r6, r12, [r0, r13]);
            r6 = H.globalValue("HermesInternal");
            r12 = r6.concat;
            r6 = ":";
            r10 = Reflect.apply(r12, r9, [r14, r6, r13]);
          case 823:
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = " ";
            r6 = Reflect.apply(r6, r9, [r11, r5, r10]);
            r5 = r6.trim;
            r7 = Reflect.apply(r5, r6, []);
          case 854:
            if (!r7) { block = 860; continue; }
            if (r8) { block = 875; continue; }
          case 860:
            if (r7) { block = 873; continue; }
            r5 = r8;
            if (r5) { block = 871; continue; }
            r5 = null;
          case 871:
            return r5;
          case 873:
            return r7;
          case 875:
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = " · ";
            r5 = Reflect.apply(r6, r9, [r7, r5, r8]);
            return r5;
        }
      }
    }, env);
  }

  // F10533 · stripPhotoCaptionLines
  function make10533(env) {
    return H.capture(function stripPhotoCaptionLines(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = arg1;
      if (!(!(typeof r0 === "string"))) {
        r1 = env;
        r3 = r0.includes;
        r2 = r1[2];
        r2 = Reflect.apply(r3, r0, [r2]);
        if (r2) {
          r2 = r0.split;
          r3 = "\n";
          r4 = Reflect.apply(r2, r0, [r3]);
          r2 = r4.filter;
          r1 = make22684(r1);
          r2 = Reflect.apply(r2, r4, [r1]);
          r1 = r2.join;
          r4 = Reflect.apply(r1, r2, [r3]);
          r3 = r4.replace;
          r2 = "";
          r1 = new RegExp("^\\n+|\\n+$", "g");
          r1 = Reflect.apply(r3, r4, [r1, r2]);
          return r1;
        }
      }
      return r0;
    }, env);
  }

  // F10534 · composeUserContent
  function make10534(env) {
    return H.capture(function composeUserContent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg2;
      r1 = [];
      r5 = 0;
      r6 = arg1;
      r7 = r1;
      r0 = H.append(r7, r6, r5);
      if (!(r3)) {
        r2 = [];
      } else {
        r4 = {type: "text", text: null};
        r4.text = r3;
        r3 = [];
        r3[0] = r4;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r5 = r0;
      r0 = H.append(r7, r6, r5);
      return r1;
    }, env);
  }

  // F10535 · sourceText
  function make10535(env) {
    return H.capture(function sourceText(arg1, arg2) {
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

  // F22684
  function make22684(env) {
    return H.capture(function fn22684(arg1) {
      const get_startsWith = arg1.startsWith;
      const value = env[2];
      const value2 = Reflect.apply(get_startsWith, arg1, [value]);
      return !value2;
    }, env);
  }

  return make1476(void 0);
};
