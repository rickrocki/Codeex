// Metro 2102 · summarize
module.exports = function(H) {
  // F2103
  function make2103(env) {
    return H.capture(function module2102(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[5] = make14703(scope);
      scope[6] = make14704(scope);
      scope[7] = make14705(scope);
      const fn_summarize = make14706(void 0);
      scope[8] = fn_summarize;
      const fn_validateHistory = make14707(scope);
      scope[9] = fn_validateHistory;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HISTORY_ENTRY = void 0;
      exports.HISTORY_FORMAT = void 0;
      exports.HISTORY_VERSION = void 0;
      exports.parseHistoryJson = make14709(scope);
      exports.serializeHistory = make14708(void 0);
      exports.summarize = fn_summarize;
      exports.validateHistory = fn_validateHistory;
      exports.HISTORY_FORMAT = "dsh-local-agent-history";
      scope[0] = "dsh-local-agent-history";
      exports.HISTORY_VERSION = 2;
      scope[1] = 2;
      exports.HISTORY_ENTRY = "history.json";
      scope[2] = make14710(void 0);
      scope[3] = make14711(void 0);
      scope[4] = make14712(void 0);
      return void 0;
    }, env);
  }

  // F14703 · models
  function make14703(env) {
    return H.capture(function models(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[4];
      if (!(typeof r2 === "function")) {
        r5 = "Trying to call a non-function";
        r2 = H.invalid(r5);
      }
      r2 = arg1;
      r0 = !r2;
      r0 = !r0;
      if (r0) {
        r0 = typeof r2 === "object";
      }
      if (r0) {
        r3 = globalThis;
        r4 = H.globalValue("Array");
        r3 = r4.isArray;
        r3 = Reflect.apply(r3, r4, [r2]);
        r0 = !r3;
      }
      r3 = r2;
      if (!(r0)) {
        r3 = {};
      }
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = make25445(r2);
      r2 = {text: null, image: null, video: null};
      r3 = "text";
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r2.text = r3;
      r3 = "image";
      r3 = Reflect.apply(r4, r0, [r3]);
      r2.image = r3;
      r3 = "video";
      r3 = Reflect.apply(r4, r0, [r3]);
      r2.video = r3;
      return r2;
    }, env);
  }

  // F14704 · parseSteps
  function make14704(env) {
    return H.capture(function parseSteps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r2 = arg1;
              r0 = void 0;
              r7 = void 0;
              r1 = globalThis;
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r1 = Reflect.apply(r1, r3, [r2]);
              if (!r1) { block = 345; continue; }
              r3 = r2.length;
              r1 = 0;
              if (r3 === r1) { block = 345; continue; }
              r1 = [];
              r6 = r2;
              r3 = H.begin(r6);
              r5 = "failed";
              r4 = "done";
              r2 = "running";
            case 70:
              handler = -1;
              r9 = r6;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r9 = r3;
              if (r9 === r0) { block = 343; continue; }
              handler = 336;
              r7 = r10;
              r9 = r8[4];
              r9 = Reflect.apply(r9, r0, [r10]);
              if (!r9) { block = 154; continue; }
              r13 = r8[2];
              r9 = r7;
              r9 = r9.id;
              r9 = Reflect.apply(r13, r0, [r9]);
              if (!r9) { block = 154; continue; }
              r9 = r7;
              r9 = r9.name;
              r9 = Reflect.apply(r13, r0, [r9]);
              if (!r9) { block = 154; continue; }
              r9 = r7;
              r9 = r9.label;
              r9 = Reflect.apply(r13, r0, [r9]);
              if (r9) { block = 162; continue; }
            case 154:
              handler = -1;
              r9 = r3;
              H.close(r9, false);
              return r0;
            case 162:
              handler = 336;
              r9 = r7;
              r9 = r9.status;
              if (r9 === r2) { block = 201; continue; }
              r9 = r7;
              r9 = r9.status;
              if (r9 === r4) { block = 201; continue; }
              r9 = r7;
              r9 = r9.status;
              if (!(r9 === r5)) { block = 328; continue; }
            case 201:
              handler = 336;
              r10 = r1.push;
              r9 = {id: null, name: null, label: null, status: null};
              r11 = r7;
              r12 = r11.id;
              r12 = Reflect.apply(r13, r0, [r12]);
              r9.id = r12;
              r12 = r11.name;
              r12 = Reflect.apply(r13, r0, [r12]);
              r9.name = r12;
              r12 = r11.label;
              r12 = Reflect.apply(r13, r0, [r12]);
              r9.label = r12;
              r12 = r11.status;
              r9.status = r12;
              r11 = r11.detail;
              if (typeof r11 === "string") { block = 287; continue; }
              r11 = {};
              block = 308; continue;
            case 287:
              handler = 336;
              r12 = {detail: null};
              r13 = r7;
              r13 = r13.detail;
              r12.detail = r13;
              r11 = r12;
            case 308:
              handler = 336;
              r15 = r9;
              r14 = r11;
              r11 = H.spread(r15, r14);
              r9 = Reflect.apply(r10, r1, [r9]);
              block = 70; continue;
            case 328:
              handler = -1;
              r2 = r3;
              H.close(r2, false);
              return r0;
            case 336:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 343:
              handler = -1;
              return r1;
            case 345:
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

  // F14705 · parseChat
  function make14705(env) {
    return H.capture(function parseChat(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r5 = arg1;
              r17 = arg2;
              r9 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r19 = void 0;
              r18 = void 0;
              r0 = r1[4];
              r0 = Reflect.apply(r0, r9, [r5]);
              if (!r0) { block = 106; continue; }
              r2 = r1[2];
              r7 = r2;
              r0 = r5.id;
              r0 = Reflect.apply(r2, r9, [r0]);
              if (!r0) { block = 106; continue; }
              r4 = globalThis;
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r0 = r5.messages;
              r0 = Reflect.apply(r2, r3, [r0]);
              if (!r0) { block = 106; continue; }
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r0 = r5.attachments;
              r0 = Reflect.apply(r2, r3, [r0]);
              if (r0) { block = 110; continue; }
            case 106:
              handler = -1;
              r0 = null;
              return r0;
            case 110:
              handler = -1;
              r3 = [];
              r0 = r5.messages;
              r10 = r0;
              r6 = H.begin(r10);
              r0 = null;
              r8 = "assistant";
              r2 = "user";
            case 135:
              handler = -1;
              r15 = r10;
              step = H.next(r6); if (step) { r16 = step.value; } else { r6 = r16 = void 0; };
              r15 = r6;
              if (r15 === r9) { block = 490; continue; }
              handler = 483;
              r14 = r16;
              r15 = r1[4];
              r15 = Reflect.apply(r15, r9, [r16]);
              if (!r15) { block = 475; continue; }
              r16 = r1[2];
              r7 = r16;
              r15 = r14;
              r15 = r15.id;
              r15 = Reflect.apply(r16, r9, [r15]);
              if (!r15) { block = 475; continue; }
              r15 = r14;
              r15 = r15.role;
              if (r15 === r2) { block = 223; continue; }
              r15 = r14;
              r15 = r15.role;
              if (!(r15 === r8)) { block = 475; continue; }
            case 223:
              handler = 483;
              r20 = ["streaming", "done", "failed"];
              r16 = r20.includes;
              r21 = r7;
              r15 = r14;
              r15 = r15.status;
              r15 = Reflect.apply(r21, r9, [r15]);
              r15 = Reflect.apply(r16, r20, [r15]);
              if (!r15) { block = 475; continue; }
              r16 = r1[6];
              r20 = r14;
              r15 = r20.steps;
              r13 = Reflect.apply(r16, r9, [r15]);
              r16 = r3.push;
              r15 = {id: null, role: null, text: null, thinking: null, status: null, errorCode: null, at: null, sort: null, parentId: null};
              r21 = r7;
              r22 = r20.id;
              r22 = Reflect.apply(r21, r9, [r22]);
              r15.id = r22;
              r22 = r20.role;
              r15.role = r22;
              r22 = r20.text;
              r22 = Reflect.apply(r21, r9, [r22]);
              r15.text = r22;
              r22 = r20.thinking;
              r22 = Reflect.apply(r21, r9, [r22]);
              r15.thinking = r22;
              r22 = r20.status;
              r15.status = r22;
              r22 = r20.errorCode;
              r22 = Reflect.apply(r21, r9, [r22]);
              r15.errorCode = r22;
              r23 = r1[3];
              r22 = r20.at;
              r22 = Reflect.apply(r23, r9, [r22]);
              r15.at = r22;
              r22 = r20.sort;
              r22 = Reflect.apply(r23, r9, [r22]);
              r15.sort = r22;
              r20 = r20.parentId;
              r20 = Reflect.apply(r21, r9, [r20]);
              if (r20) { block = 425; continue; }
              r20 = null;
            case 425:
              handler = 483;
              r15.parentId = r20;
              r20 = r13;
              if (r20) { block = 439; continue; }
              r20 = {};
              block = 455; continue;
            case 439:
              handler = 483;
              r21 = {steps: null};
              r22 = r13;
              r21.steps = r22;
              r20 = r21;
            case 455:
              handler = 483;
              r28 = r15;
              r27 = r20;
              r20 = H.spread(r28, r27);
              r15 = Reflect.apply(r16, r3, [r15]);
              block = 135; continue;
            case 475:
              handler = -1;
              r2 = r6;
              H.close(r2, false);
              return r0;
            case 483:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 490:
              handler = -1;
              r8 = H.globalValue("Set");
              r6 = r3.map;
              r2 = make25446(r9);
              r28 = Reflect.apply(r6, r3, [r2]);
              r6 = void 0;
              r29 = r6;
              r2 = Reflect.construct(r8, [r28]);
              r8 = H.isObject(r2) ? r2 : r6;
              r6 = r8.size;
              r2 = r3.length;
              if (!(r6 === r2)) { block = 1441; continue; }
              r10 = H.globalValue("Map");
              r6 = r3.map;
              r2 = make25447(r9);
              r28 = Reflect.apply(r6, r3, [r2]);
              r6 = void 0;
              r29 = r6;
              r2 = Reflect.construct(r10, [r28]);
              r10 = H.isObject(r2) ? r2 : r6;
              r2 = r3;
              r6 = H.begin(r2);
            case 585:
              handler = -1;
              r13 = r2;
              step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
              r14 = r6;
              if (r14 === r9) { block = 761; continue; }
              handler = 754;
              r16 = H.globalValue("Set");
              r15 = r13.id;
              r14 = [];
              r14[0] = r15;
              r15 = void 0;
              r29 = r15;
              r28 = r14;
              r14 = Reflect.construct(r16, [r28]);
              r12 = H.isObject(r14) ? r14 : r15;
              r13 = r13.parentId;
              r11 = r13;
              if (r13 === r0) { block = 741; continue; }
            case 652:
              handler = 754;
              r14 = r8.has;
              r13 = r11;
              r13 = Reflect.apply(r14, r8, [r13]);
              if (!r13) { block = 746; continue; }
              r15 = r12;
              r14 = r15.has;
              r13 = r11;
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 746; continue; }
              r15 = r12;
              r13 = r15.add;
              r14 = r11;
              r13 = Reflect.apply(r13, r15, [r14]);
              r13 = r10.get;
              r14 = Reflect.apply(r13, r10, [r14]);
              r15 = r14 == r0;
              r13 = void 0;
              if (r15) { block = 728; continue; }
              r13 = r14.parentId;
            case 728:
              handler = 754;
              if (!(r13 == r0)) { block = 734; continue; }
              r13 = null;
            case 734:
              handler = 754;
              r11 = r13;
              if (!(r13 === r0)) { block = 652; continue; }
            case 741:
              handler = 754;
              block = 585; continue;
            case 746:
              handler = -1;
              r2 = r6;
              H.close(r2, false);
              return r0;
            case 754:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 761:
              handler = -1;
              r2 = [];
              r6 = r5.attachments;
              r16 = r6;
              r11 = H.begin(r16);
              r6 = true;
              r15 = 0;
              r14 = "";
              r13 = "video";
              r12 = "file";
              r10 = "image";
            case 797:
              handler = -1;
              r20 = r16;
              step = H.next(r11); if (step) { r21 = step.value; } else { r11 = r21 = void 0; };
              r20 = r11;
              if (r20 === r9) { block = 1252; continue; }
              handler = 1245;
              r19 = r21;
              r20 = r1[4];
              r20 = Reflect.apply(r20, r9, [r21]);
              if (!r20) { block = 1237; continue; }
              r21 = r1[2];
              r7 = r21;
              r20 = r19;
              r20 = r20.id;
              r20 = Reflect.apply(r21, r9, [r20]);
              if (!r20) { block = 1237; continue; }
              r21 = r8.has;
              r22 = r7;
              r20 = r19;
              r20 = r20.messageId;
              r20 = Reflect.apply(r22, r9, [r20]);
              r20 = Reflect.apply(r21, r8, [r20]);
              if (!r20) { block = 1237; continue; }
              r20 = r19;
              r20 = r20.kind;
              if (r20 === r10) { block = 930; continue; }
              r20 = r19;
              r20 = r20.kind;
              if (r20 === r12) { block = 930; continue; }
              r20 = r19;
              r20 = r20.kind;
              if (!(r20 === r13)) { block = 1237; continue; }
            case 930:
              handler = 1245;
              r20 = r14;
              if (r17) { block = 953; continue; }
              r22 = r7;
              r21 = r19;
              r21 = r21.archivePath;
              r20 = Reflect.apply(r22, r9, [r21]);
            case 953:
              handler = 1245;
              r18 = r20;
              if (!r20) { block = 997; continue; }
              r22 = new RegExp("^attachments\\/[0-9]+\\/[0-9]+\\/[0-9]+$", "");
              r21 = r22.test;
              r20 = r18;
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 997; continue; }
              handler = -1;
              r20 = r11;
              H.close(r20, false);
              return r0;
            case 997:
              handler = 1245;
              r21 = r2.push;
              r20 = {id: null, messageId: null, kind: null, name: null, size: null, path: null, remoteUrl: null, archivePath: null, missingFile: null};
              r24 = r7;
              r22 = r19;
              r23 = r22.id;
              r23 = Reflect.apply(r24, r9, [r23]);
              r20.id = r23;
              r23 = r22.messageId;
              r23 = Reflect.apply(r24, r9, [r23]);
              r20.messageId = r23;
              r23 = r22.kind;
              r20.kind = r23;
              r23 = r22.name;
              r23 = Reflect.apply(r24, r9, [r23]);
              r20.name = r23;
              r24 = H.globalValue("Math");
              r23 = r24.max;
              r25 = r1[3];
              r22 = r22.size;
              r22 = Reflect.apply(r25, r9, [r22]);
              r22 = Reflect.apply(r23, r24, [r15, r22]);
              r20.size = r22;
              r22 = r14;
              if (!r17) { block = 1127; continue; }
              r24 = r7;
              r23 = r19;
              r23 = r23.path;
              r22 = Reflect.apply(r24, r9, [r23]);
            case 1127:
              handler = 1245;
              r20.path = r22;
              r23 = r7;
              r22 = r19;
              r22 = r22.remoteUrl;
              r22 = Reflect.apply(r23, r9, [r22]);
              r20.remoteUrl = r22;
              r22 = r18;
              r20.archivePath = r22;
              r23 = r19;
              if (r17) { block = 1212; continue; }
              r22 = r23.missingFile;
              r22 = r22 === r6;
              if (r22) { block = 1210; continue; }
              r25 = r18;
              r24 = !r25;
              if (r25) { block = 1207; continue; }
              r26 = r7;
              r25 = r19;
              r25 = r25.remoteUrl;
              r25 = Reflect.apply(r26, r9, [r25]);
              r24 = !r25;
            case 1207:
              handler = 1245;
              r22 = r24;
            case 1210:
              handler = 1245;
              block = 1223; continue;
            case 1212:
              handler = 1245;
              r23 = r23.path;
              r23 = !r23;
              r22 = !r23;
            case 1223:
              handler = 1245;
              r20.missingFile = r22;
              r20 = Reflect.apply(r21, r2, [r20]);
              block = 797; continue;
            case 1237:
              handler = -1;
              r10 = r11;
              H.close(r10, false);
              return r0;
            case 1245:
              handler = -1;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 1252:
              handler = -1;
              r11 = H.globalValue("Set");
              r10 = r2.map;
              r4 = make25448(r9);
              r28 = Reflect.apply(r10, r2, [r4]);
              r10 = void 0;
              r29 = r10;
              r4 = Reflect.construct(r11, [r28]);
              r4 = H.isObject(r4) ? r4 : r10;
              r10 = r4.size;
              r4 = r2.length;
              if (!(r10 === r4)) { block = 1439; continue; }
              r4 = r1[2];
              r7 = r4;
              r1 = r5.activeLeafId;
              r4 = Reflect.apply(r4, r9, [r1]);
              if (r4) { block = 1328; continue; }
              r4 = null;
            case 1328:
              handler = -1;
              if (!r4) { block = 1346; continue; }
              r1 = r8.has;
              r1 = Reflect.apply(r1, r8, [r4]);
              if (r1) { block = 1346; continue; }
              return r0;
            case 1346:
              handler = -1;
              r1 = {id: null, title: null, at: null, pinned: null, archived: null, activeLeafId: null, messages: null, attachments: null};
              r8 = r7;
              r7 = r5.id;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1.id = r7;
              r7 = r5.title;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1.title = r7;
              r7 = r5.at;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1.at = r7;
              r7 = r5.pinned;
              r7 = r7 === r6;
              r1.pinned = r7;
              r5 = r5.archived;
              r5 = r5 === r6;
              r1.archived = r5;
              r1.activeLeafId = r4;
              r1.messages = r3;
              r1.attachments = r2;
              return r1;
            case 1439:
              handler = -1;
              return r0;
            case 1441:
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

  // F14706 · summarize
  function make14706(env) {
    return H.capture(function summarize(arg1) {
      const get_identities = arg1.identities;
      const get_flatMap = get_identities.flatMap;
      const value = make25449(void 0);
      const value2 = Reflect.apply(get_flatMap, get_identities, [value]);
      const get_flatMap2 = value2.flatMap;
      const value3 = make25450(void 0);
      const value4 = Reflect.apply(get_flatMap2, value2, [value3]);
      const value5 = {identities: null, chats: null, messages: null, attachments: null, files: null, attachmentBytes: null, missingFiles: null, legacy: null};
      const get_identities2 = arg1.identities;
      const get_length = get_identities2.length;
      value5.identities = get_length;
      const get_length2 = value2.length;
      value5.chats = get_length2;
      const get_reduce = value2.reduce;
      const value6 = make25451(void 0);
      const value7 = Reflect.apply(get_reduce, value2, [value6, 0]);
      value5.messages = value7;
      const get_length3 = value4.length;
      value5.attachments = get_length3;
      const get_filter = value4.filter;
      const value8 = make25452(void 0);
      const value9 = Reflect.apply(get_filter, value4, [value8]);
      const get_length4 = value9.length;
      value5.files = get_length4;
      const get_reduce2 = value4.reduce;
      const value10 = make25453(void 0);
      const value11 = Reflect.apply(get_reduce2, value4, [value10, 0]);
      value5.attachmentBytes = value11;
      const get_filter2 = value4.filter;
      const value12 = make25454(void 0);
      const value13 = Reflect.apply(get_filter2, value4, [value12]);
      const get_length5 = value13.length;
      value5.missingFiles = get_length5;
      const get_version = arg1.version;
      const value14 = get_version === 1;
      value5.legacy = value14;
      return value5;
    }, env);
  }

  // F14707 · validateHistory
  function make14707(env) {
    return H.capture(function validateHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = arg1;
              r3 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = r1[4];
              r0 = Reflect.apply(r0, r3, [r4]);
              if (!r0) { block = 678; continue; }
              r2 = r4.format;
              r0 = r1[0];
              if (!(r2 === r0)) { block = 678; continue; }
              r0 = r4.version;
              r2 = 1;
              if (r0 === r2) { block = 74; continue; }
              r5 = r4.version;
              r0 = r1[1];
              if (!(r5 === r0)) { block = 666; continue; }
            case 74:
              handler = -1;
              r0 = r4.version;
              r7 = r0 === r2;
              if (r7) { block = 94; continue; }
              r5 = r4.identities;
              block = 140; continue;
            case 94:
              handler = -1;
              r2 = {id: null, chats: null};
              r6 = r1[2];
              r0 = r4.identityId;
              r0 = Reflect.apply(r6, r3, [r0]);
              r2.id = r0;
              r0 = r4.chats;
              r2.chats = r0;
              r0 = [];
              r0[0] = r2;
              r5 = r0;
            case 140:
              handler = -1;
              r2 = globalThis;
              r6 = H.globalValue("Array");
              r0 = r6.isArray;
              r0 = Reflect.apply(r0, r6, [r5]);
              r11 = r5;
              if (!r0) { block = 654; continue; }
              r5 = r11.length;
              r0 = 0;
              if (r5 === r0) { block = 654; continue; }
              r0 = [];
              r5 = r11;
              r6 = H.begin(r5);
            case 191:
              handler = -1;
              r11 = r5;
              step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
              r11 = r6;
              if (r11 === r3) { block = 517; continue; }
              handler = 510;
              r10 = r12;
              r11 = r1[4];
              r11 = Reflect.apply(r11, r3, [r12]);
              if (!r11) { block = 251; continue; }
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r11 = r10;
              r11 = r11.chats;
              r11 = Reflect.apply(r12, r13, [r11]);
              if (r11) { block = 269; continue; }
            case 251:
              handler = -1;
              r11 = {ok: false, error: "identity-invalid"};
              r12 = r6;
              H.close(r12, false);
              return r11;
            case 269:
              handler = 510;
              r9 = [];
              r11 = r10;
              r13 = r11.chats;
              r11 = r13;
              r12 = H.begin(r11);
            case 288:
              handler = 510;
              r13 = r11;
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r13 = r12;
              if (r13 === r3) { block = 367; continue; }
              handler = 360;
              r13 = r1[7];
              r13 = Reflect.apply(r13, r3, [r14, r7]);
              r8 = r13;
              if (r13) { block = 342; continue; }
              handler = 510;
              r13 = r12;
              H.close(r13, false);
              handler = -1;
              r13 = {ok: false, error: "chat-invalid"};
              r14 = r6;
              H.close(r14, false);
              return r13;
            case 342:
              handler = 360;
              r15 = r9;
              r14 = r15.push;
              r13 = r8;
              r13 = Reflect.apply(r14, r15, [r13]);
              block = 288; continue;
            case 360:
              handler = 510;
              r11 = caught;
              H.close(r12, true);
              throw r11;
            case 367:
              handler = 510;
              r14 = H.globalValue("Set");
              r11 = r9;
              r13 = r11.map;
              r12 = make25455(r3);
              r17 = Reflect.apply(r13, r11, [r12]);
              r13 = void 0;
              r18 = r13;
              r12 = Reflect.construct(r14, [r17]);
              r12 = H.isObject(r12) ? r12 : r13;
              r12 = r12.size;
              r11 = r11.length;
              if (!(r12 === r11)) { block = 492; continue; }
              r12 = r0.push;
              r11 = {id: null, defaultModels: null, chats: null};
              r15 = r1[2];
              r13 = r10;
              r14 = r13.id;
              r14 = Reflect.apply(r15, r3, [r14]);
              r11.id = r14;
              r14 = r1[5];
              r13 = r13.defaultModels;
              r13 = Reflect.apply(r14, r3, [r13]);
              r11.defaultModels = r13;
              r13 = r9;
              r11.chats = r13;
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 191; continue;
            case 492:
              handler = -1;
              r5 = {ok: false, error: "chat-id-duplicate"};
              r7 = r6;
              H.close(r7, false);
              return r5;
            case 510:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 517:
              handler = -1;
              r6 = H.globalValue("Set");
              r5 = r0.map;
              r2 = make25456(r3);
              r17 = Reflect.apply(r5, r0, [r2]);
              r5 = void 0;
              r18 = r5;
              r2 = Reflect.construct(r6, [r17]);
              r2 = H.isObject(r2) ? r2 : r5;
              r5 = r2.size;
              r2 = r0.length;
              if (!(r5 === r2)) { block = 642; continue; }
              r2 = {format: null, version: null, exportedAt: null, identities: null};
              r5 = r1[0];
              r2.format = r5;
              r5 = r4.version;
              r2.version = r5;
              r5 = r1[3];
              r4 = r4.exportedAt;
              r4 = Reflect.apply(r5, r3, [r4]);
              r2.exportedAt = r4;
              r2.identities = r0;
              r0 = {ok: true, bundle: null, summary: null};
              r0.bundle = r2;
              r1 = r1[8];
              r1 = Reflect.apply(r1, r3, [r2]);
              r0.summary = r1;
              return r0;
            case 642:
              handler = -1;
              r0 = {ok: false, error: "identity-id-duplicate"};
              return r0;
            case 654:
              handler = -1;
              r0 = {ok: false, error: "identities-missing"};
              return r0;
            case 666:
              handler = -1;
              r0 = {ok: false, error: "version-mismatch"};
              return r0;
            case 678:
              handler = -1;
              r0 = {ok: false, error: "format-mismatch"};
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

  // F14708 · serializeHistory
  function make14708(env) {
    return H.capture(function serializeHistory(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      return Reflect.apply(get_stringify, global_JSON, [arg1]);
    }, env);
  }

  // F14709 · parseHistoryJson
  function make14709(env) {
    return H.capture(function parseHistoryJson(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 37;
              r0 = env;
              r3 = arg1;
              r2 = r0[9];
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r1 = Reflect.apply(r0, r1, [r3]);
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
              handler = -1;
              return r0;
            case 37:
              handler = -1;
              r0 = caught;
              r0 = {ok: false, error: "json-invalid"};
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

  // F14710 · string
  function make14710(env) {
    return H.capture(function string(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "";
      if (!(!(typeof r1 === "string"))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F14711 · number
  function make14711(env) {
    return H.capture(function number(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = 0;
      if (!(!(typeof r2 === "number"))) {
        r3 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isFinite;
        r3 = Reflect.apply(r3, r4, [r2]);
        r1 = 0;
        if (r3) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F14712 · record
  function make14712(env) {
    return H.capture(function record(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = !r4;
      r0 = !r0;
      if (r0) {
        r0 = typeof r4 === "object";
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F25445 · slot
  function make25445(env) {
    return H.capture(function slot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[0];
      r2 = arg1;
      r5 = r3[r2];
      r3 = env.p;
      r2 = r3[4];
      if (!(typeof r2 === "function")) {
        r8 = "Trying to call a non-function";
        r2 = H.invalid(r8);
      }
      r0 = !r5;
      r0 = !r0;
      if (r0) {
        r0 = typeof r5 === "object";
      }
      if (r0) {
        r2 = globalThis;
        r4 = H.globalValue("Array");
        r2 = r4.isArray;
        r2 = Reflect.apply(r2, r4, [r5]);
        r0 = !r2;
      }
      if (!(r0)) {
        r2 = {channelId: "", model: ""};
      } else {
        r6 = r3[2];
        r3 = r5.channelId;
        if (!(typeof r6 === "function")) {
          r8 = "Trying to call a non-function";
          r4 = H.invalid(r8);
        }
        r4 = "";
        r7 = r4;
        if (!(!(typeof r3 === "string"))) {
          r7 = r3;
        }
        r3 = {channelId: null, model: null};
        r3.channelId = r7;
        r5 = r5.model;
        if (!(typeof r6 === "function")) {
          r8 = "Trying to call a non-function";
          r6 = H.invalid(r8);
        }
        if (!(!(typeof r5 === "string"))) {
          r4 = r5;
        }
        r3.model = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F25446
  function make25446(env) {
    return H.capture(function fn25446(arg1) {
      return arg1.id;
    }, env);
  }

  // F25447
  function make25447(env) {
    return H.capture(function fn25447(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F25448
  function make25448(env) {
    return H.capture(function fn25448(arg1) {
      return arg1.id;
    }, env);
  }

  // F25449
  function make25449(env) {
    return H.capture(function fn25449(arg1) {
      return arg1.chats;
    }, env);
  }

  // F25450
  function make25450(env) {
    return H.capture(function fn25450(arg1) {
      return arg1.attachments;
    }, env);
  }

  // F25451
  function make25451(env) {
    return H.capture(function fn25451(arg1, arg2) {
      const get_messages = arg2.messages;
      const get_length = get_messages.length;
      return arg1 + get_length;
    }, env);
  }

  // F25452
  function make25452(env) {
    return H.capture(function fn25452(arg1) {
      const get_archivePath = arg1.archivePath;
      const value = !get_archivePath;
      return !value;
    }, env);
  }

  // F25453
  function make25453(env) {
    return H.capture(function fn25453(arg1, arg2) {
      var r0, r1, r2;
      r0 = arg2;
      r2 = r0.archivePath;
      r1 = 0;
      if (r2) {
        r1 = r0.size;
      }
      r0 = arg1;
      r0 = r0 + r1;
      return r0;
    }, env);
  }

  // F25454
  function make25454(env) {
    return H.capture(function fn25454(arg1) {
      return arg1.missingFile;
    }, env);
  }

  // F25455
  function make25455(env) {
    return H.capture(function fn25455(arg1) {
      return arg1.id;
    }, env);
  }

  // F25456
  function make25456(env) {
    return H.capture(function fn25456(arg1) {
      return arg1.id;
    }, env);
  }

  return make2103(void 0);
};
