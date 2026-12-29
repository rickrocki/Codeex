// Metro 1468 · bySeq
module.exports = function(H) {
  // F1469
  function make1469(env) {
    return H.capture(function module1468(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make10466(void 0);
      scope[3] = make10467(void 0);
      const fn_bySeq = make10468(void 0);
      scope[4] = fn_bySeq;
      scope[5] = make10469(void 0);
      scope[6] = make10470(void 0);
      scope[7] = make10471(scope);
      scope[8] = make10472(scope);
      scope[9] = make10473(void 0);
      const fn_mergeOne = make10474(scope);
      scope[10] = fn_mergeOne;
      const fn_mergeMany = make10475(scope);
      scope[11] = fn_mergeMany;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.bySeq = fn_bySeq;
      exports.mergeAuthoritative = make10476(scope);
      exports.mergeMany = fn_mergeMany;
      exports.mergeOne = fn_mergeOne;
      return void 0;
    }, env);
  }

  // F10466 · matchPending
  function make10466(env) {
    return H.capture(function matchPending(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r6 = r4.id;
            r5 = r6.startsWith;
            r3 = "pending-";
            r3 = Reflect.apply(r5, r6, [r3]);
            if (r3) { block = 31; continue; }
            r1 = false;
            return r1;
          case 31:
            r3 = arg2;
            r5 = r3.pending;
            if (r5) { block = 428; continue; }
            r5 = r3.clientMessageId;
            if (!r5) { block = 73; continue; }
            r6 = r4.clientMessageId;
            r5 = r3.clientMessageId;
            if (!(r6 === r5)) { block = 424; continue; }
          case 73:
            r6 = r4.kind;
            r5 = r3.kind;
            if (!(r6 === r5)) { block = 420; continue; }
            r6 = r4.kind;
            r5 = "question-reply";
            if (r6 === r5) { block = 306; continue; }
            r6 = r4.role;
            r5 = r3.role;
            r1 = r6 === r5;
            if (!r1) { block = 211; continue; }
            r7 = r4.text;
            r6 = r7.replace;
            r9 = "\n";
            r5 = new RegExp("\\r\\n", "g");
            r6 = Reflect.apply(r6, r7, [r5, r9]);
            r5 = r6.trim;
            r6 = Reflect.apply(r5, r6, []);
            r8 = r3.text;
            r7 = r8.replace;
            r5 = new RegExp("\\r\\n", "g");
            r7 = Reflect.apply(r7, r8, [r5, r9]);
            r5 = r7.trim;
            r5 = Reflect.apply(r5, r7, []);
            r1 = r6 === r5;
          case 211:
            if (!r1) { block = 304; continue; }
            r5 = r4.images;
            r2 = null;
            if (!(r5 == r2)) { block = 230; continue; }
            r5 = [];
          case 230:
            r6 = r5.length;
            r5 = r4.unavailableImages;
            if (!(r5 == r2)) { block = 249; continue; }
            r5 = [];
          case 249:
            r5 = r5.length;
            r6 = r6 + r5;
            r5 = r3.images;
            if (!(r5 == r2)) { block = 272; continue; }
            r5 = [];
          case 272:
            r7 = r5.length;
            r5 = r3.unavailableImages;
            if (!(r5 == r2)) { block = 291; continue; }
            r5 = [];
          case 291:
            r5 = r5.length;
            r5 = r7 + r5;
            r1 = r6 === r5;
          case 304:
            return r1;
          case 306:
            r4 = r4.questionReply;
            r1 = null;
            r2 = r4 == r1;
            r6 = void 0;
            if (r2) { block = 329; continue; }
            r6 = r4.questions;
          case 329:
            if (!(r6 == r1)) { block = 337; continue; }
            r6 = [];
          case 337:
            r3 = r3.questionReply;
            r2 = r3 == r1;
            r5 = void 0;
            if (r2) { block = 358; continue; }
            r5 = r3.questions;
          case 358:
            if (!(r5 == r1)) { block = 366; continue; }
            r5 = [];
          case 366:
            r4 = H.scope(env);
            r4[0] = r5;
            r7 = r6.length;
            r0 = 0;
            r3 = false;
            if (r7 === r0) { block = 418; continue; }
            r7 = r6.length;
            r5 = r5.length;
            r3 = false;
            if (!(r7 === r5)) { block = 418; continue; }
            r5 = r6.every;
            r4 = make22643(r4);
            r3 = Reflect.apply(r5, r6, [r4]);
          case 418:
            return r3;
          case 420:
            r1 = false;
            return r1;
          case 424:
            r1 = false;
            return r1;
          case 428:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F10467 · isContentDuplicate
  function make10467(env) {
    return H.capture(function isContentDuplicate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r7 = arg2;
            r10 = r8.id;
            r9 = r7.id;
            if (r10 === r9) { block = 251; continue; }
            r9 = r8.pending;
            if (r9) { block = 247; continue; }
            r9 = r7.pending;
            if (r9) { block = 247; continue; }
            r10 = r8.seq;
            r9 = r7.seq;
            if (!(r10 === r9)) { block = 243; continue; }
            r10 = r8.role;
            r9 = r7.role;
            if (!(r10 === r9)) { block = 239; continue; }
            r10 = r8.text;
            r9 = r7.text;
            if (!(r10 === r9)) { block = 235; continue; }
            r8 = r8.images;
            r3 = null;
            if (!(r8 == r3)) { block = 112; continue; }
            r8 = [];
          case 112:
            r7 = r7.images;
            if (!(r7 == r3)) { block = 126; continue; }
            r7 = [];
          case 126:
            r10 = r8.length;
            r9 = r7.length;
            r3 = false;
            if (!(r10 === r9)) { block = 233; continue; }
            r9 = r8.length;
            r0 = 0;
            r6 = r0 < r9;
            r2 = 1;
            r3 = true;
            if (!r6) { block = 233; continue; }
          case 161:
            r9 = r8[r0];
            r10 = r9.mediaType;
            r9 = r7[r0];
            r9 = r9.mediaType;
            r1 = r0;
            r3 = false;
            if (!(r10 === r9)) { block = 233; continue; }
            r9 = r8[r1];
            r10 = r9.data;
            r9 = r7[r1];
            r9 = r9.data;
            r3 = false;
            if (!(r10 === r9)) { block = 233; continue; }
            r1 = r1 + r2;
            r9 = r8.length;
            r6 = r1 < r9;
            r0 = r1;
            r3 = true;
            if (r6) { block = 161; continue; }
          case 233:
            return r3;
          case 235:
            r3 = false;
            return r3;
          case 239:
            r3 = false;
            return r3;
          case 243:
            r3 = false;
            return r3;
          case 247:
            r3 = false;
            return r3;
          case 251:
            r3 = false;
            return r3;
        }
      }
    }, env);
  }

  // F10468 · bySeq
  function make10468(env) {
    return H.capture(function bySeq(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r12 = arg1;
      r9 = r12.seq;
      r6 = null;
      r10 = null;
      if (!(!(typeof r9 === "number"))) {
        r11 = globalThis;
        r13 = H.globalValue("Number");
        r11 = r13.isSafeInteger;
        r11 = Reflect.apply(r11, r13, [r9]);
        r10 = null;
        if (r11) {
          r0 = 0;
          r7 = r9 > r0;
          r10 = null;
          if (r7) {
            r10 = r9;
          }
        }
      }
      r11 = arg2;
      r13 = r11.seq;
      r9 = null;
      if (!(!(typeof r13 === "number"))) {
        r14 = globalThis;
        r15 = H.globalValue("Number");
        r14 = r15.isSafeInteger;
        r14 = Reflect.apply(r14, r15, [r13]);
        r9 = null;
        if (r14) {
          r0 = 0;
          r7 = r13 > r0;
          r9 = null;
          if (r7) {
            r9 = r13;
          }
        }
      }
      r7 = r10 === r6;
      if (!(r7)) {
        if (!(r9 === r6)) {
          if (!(!(r10 === r9))) {
            r13 = r12.pending;
            r1 = 0;
            if (r13) {
              r1 = 1;
            }
            r13 = r11.pending;
            r0 = 0;
            if (r13) {
              r0 = 1;
            }
            if (!(!(r1 === r0))) {
              r5 = 1;
              if (!(r1 === r5)) {
                r14 = r12.id;
                r13 = r11.id;
                r8 = r14 < r13;
                r2 = -1;
                if (!(r8)) {
                  r14 = r12.id;
                  r13 = r11.id;
                  r8 = r14 > r13;
                  r3 = 0;
                  if (r8) {
                    r3 = r5;
                  }
                  r2 = r3;
                }
                return r2;
              }
              r12 = r12.pendingOrder;
              if (!(!(r12 == r6))) {
                r12 = 0;
              }
              r11 = r11.pendingOrder;
              if (!(!(r11 == r6))) {
                r11 = 0;
              }
              r11 = r12 - r11;
              return r11;
            }
            r0 = r1 - r0;
            return r0;
          }
          r11 = r10 - r9;
          return r11;
        }
      }
      r0 = 0;
      if (!(r10 === r9)) {
        r1 = -1;
        if (r7) {
          r1 = 1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F10469 · mergeImages
  function make10469(env) {
    return H.capture(function mergeImages(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = arg2;
      r3 = r1.images;
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r1.unavailableImages;
        if (!(!(r3 === r0))) {
          r3 = {images: null, unavailableImages: null};
          r4 = r2.images;
          r3.images = r4;
          r4 = r2.unavailableImages;
          r3.unavailableImages = r4;
          return r3;
        }
        r3 = {images: void 0, unavailableImages: null};
        r4 = r1.unavailableImages;
        r3.unavailableImages = r4;
        return r3;
      }
      r2 = r2.images;
      r1 = r1.images;
      r4 = H.scope(env);
      r4[0] = r0;
      r4[1] = r0;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = [];
      }
      r4[0] = r2;
      r5 = r2.length;
      r3 = r1.length;
      r2 = r1;
      if (!(!(r5 === r3))) {
        r0 = false;
        r4[1] = r0;
        r5 = r1.map;
        r3 = make22644(r4);
        r3 = Reflect.apply(r5, r1, [r3]);
        r0 = r4[1];
        if (r0) {
          r1 = r3;
        }
        r2 = r1;
      }
      r1 = {images: null, unavailableImages: void 0};
      r1.images = r2;
      return r1;
    }, env);
  }

  // F10470 · claimRow
  function make10470(env) {
    return H.capture(function claimRow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r5 = r7.images;
            r2 = null;
            if (!(r5 == r2)) { block = 19; continue; }
            r5 = [];
          case 19:
            r8 = arg2;
            r4 = H.scope(env);
            r4[0] = r5;
            r6 = r5.length;
            r0 = 0;
            r3 = r8;
            if (r6 === r0) { block = 225; continue; }
            r9 = r5.every;
            r1 = void 0;
            r6 = make22645(r1);
            r6 = Reflect.apply(r9, r5, [r6]);
            r4[1] = r6;
            r9 = r8.images;
            if (r9) { block = 153; continue; }
            r6 = r8.unavailableImages;
            r3 = r8;
            if (!r6) { block = 225; continue; }
            r10 = r6.length;
            r6 = r5.length;
            r3 = r8;
            if (!(r10 === r6)) { block = 225; continue; }
            r6 = {};
            r13 = r6;
            r12 = r8;
            r10 = H.spread(r13, r12);
            r11 = r5.map;
            r10 = make22647(r1);
            r10 = Reflect.apply(r11, r5, [r10]);
            H.own(r6, "images", r10);
            H.own(r6, "unavailableImages", r1);
            r3 = r6;
            block = 225; continue;
          case 153:
            r6 = r9.length;
            r5 = r5.length;
            r3 = r8;
            if (!(r6 === r5)) { block = 225; continue; }
            r1 = false;
            r4[2] = r1;
            r6 = r9.map;
            r5 = make22646(r4);
            r6 = Reflect.apply(r6, r9, [r5]);
            r1 = r4[2];
            r4 = r8;
            if (!r1) { block = 222; continue; }
            r5 = {};
            r13 = r5;
            r12 = r8;
            r8 = H.spread(r13, r12);
            H.own(r5, "images", r6);
            r4 = r5;
          case 222:
            r3 = r4;
          case 225:
            r5 = {};
            r13 = r5;
            r12 = r3;
            r3 = H.spread(r13, r12);
            r3 = r7.listKey;
            if (!(r3 == r2)) { block = 252; continue; }
            r3 = r7.id;
          case 252:
            H.own(r5, "listKey", r3);
            r6 = r5.voice;
            if (!(r6 == r2)) { block = 274; continue; }
            r6 = r7.voice;
          case 274:
            r3 = {};
            r13 = r3;
            r12 = r5;
            r4 = H.spread(r13, r12);
            r4 = r5.images;
            r1 = void 0;
            if (!(r4 === r1)) { block = 364; continue; }
            r4 = r5.unavailableImages;
            if (!(r4 === r1)) { block = 339; continue; }
            r4 = {images: null, unavailableImages: null};
            r8 = r7.images;
            r4.images = r8;
            r8 = r7.unavailableImages;
            r4.unavailableImages = r8;
            block = 467; continue;
          case 339:
            r8 = {images: void 0, unavailableImages: null};
            r9 = r5.unavailableImages;
            r8.unavailableImages = r9;
            r4 = r8;
            block = 467; continue;
          case 364:
            r7 = r7.images;
            r5 = r5.images;
            r9 = H.scope(env);
            r9[0] = r1;
            r9[1] = r1;
            if (!(r7 == r2)) { block = 395; continue; }
            r7 = [];
          case 395:
            r9[0] = r7;
            r10 = r7.length;
            r8 = r5.length;
            r7 = r5;
            if (!(r10 === r8)) { block = 450; continue; }
            r2 = false;
            r9[1] = r2;
            r10 = r5.map;
            r8 = make22644(r9);
            r8 = Reflect.apply(r10, r5, [r8]);
            r2 = r9[1];
            if (!r2) { block = 447; continue; }
            r5 = r8;
          case 447:
            r7 = r5;
          case 450:
            r5 = {images: null, unavailableImages: void 0};
            r5.images = r7;
            r4 = r5;
          case 467:
            r13 = r3;
            r12 = r4;
            r4 = H.spread(r13, r12);
            if (r6) { block = 484; continue; }
            r4 = {};
            block = 497; continue;
          case 484:
            r5 = {voice: null};
            r5.voice = r6;
            r4 = r5;
          case 497:
            r13 = r3;
            r12 = r4;
            r4 = H.spread(r13, r12);
            return r3;
        }
      }
    }, env);
  }

  // F10471 · reconcilePending
  function make10471(env) {
    return H.capture(function reconcilePending(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r2 = r1.some;
              r5 = void 0;
              r0 = make22648(r5);
              r0 = Reflect.apply(r2, r1, [r0]);
              if (r0) { block = 25; continue; }
              return r1;
            case 25:
              handler = -1;
              r0 = H.scope(env);
              r2 = globalThis;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r9 = r3;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r3;
              r0[0] = r2;
              r0[1] = r1;
              r4 = make22649(r0);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 72:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r5) { block = 106; continue; }
              handler = 99;
              r6 = Reflect.apply(r4, r5, [r6]);
              if (r6 === r1) { block = 97; continue; }
              block = 72; continue;
            case 97:
              handler = 99;
              block = 72; continue;
            case 99:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 106:
              handler = -1;
              r0 = r0[1];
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

  // F10472 · keepStructuralFields
  function make10472(env) {
    return H.capture(function keepStructuralFields(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r5 = arg1;
              r1 = arg2;
              r4 = void 0;
              r6 = void 0;
              r0 = {};
              r10 = r0;
              r9 = r5;
              r3 = H.spread(r10, r9);
              r10 = r0;
              r9 = r1;
              r3 = H.spread(r10, r9);
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[0];
              r2 = Reflect.apply(r3, r4, [r2]);
              r3 = r2.newerTurnLifecycle;
              r2 = r5.turnLifecycle;
              r1 = r1.turnLifecycle;
              r1 = Reflect.apply(r3, r4, [r2, r1]);
              if (!r1) { block = 85; continue; }
              r0.turnLifecycle = r1;
            case 85:
              handler = -1;
              r3 = ["compactionSummary", "shadowedItemCount", "shadowedTokenCount", "shadowedTurnFrom", "shadowedTurnTo", "compactionTitle", "compactionCommandId", "compactionFallbackSummary", "commandName"];
              r2 = H.begin(r3);
              r1 = null;
            case 100:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 156; continue; }
              handler = 149;
              r6 = r7;
              r7 = r0[r7];
              if (!(r7 == r1)) { block = 147; continue; }
              r7 = r6;
              r7 = r5[r7];
              if (r7 == r1) { block = 147; continue; }
              r8 = r6;
              r7 = r5[r8];
              r0[r8] = r7;
            case 147:
              handler = 149;
              block = 100; continue;
            case 149:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 156:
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

  // F10473 · compactionClaimIndex
  function make10473(env) {
    return H.capture(function compactionClaimIndex(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = H.scope(env);
            r14 = arg2;
            r13[0] = r14;
            r12 = r14.kind;
            r18 = "compaction";
            if (!(r12 === r18)) { block = 267; continue; }
            r12 = r14.compactionState;
            r17 = "running";
            if (r12 === r17) { block = 267; continue; }
            r16 = arg1;
            r9 = void 0;
            r12 = make22650(r9);
            r13[1] = r12;
            r12 = r14.compactionTurn;
            if (!(typeof r12 === "number")) { block = 96; continue; }
            r15 = r16.findIndex;
            r12 = make22651(r13);
            r12 = Reflect.apply(r15, r16, [r12]);
            r7 = 0;
            if (r12 >= r7) { block = 265; continue; }
          case 96:
            r15 = r14.compactionCommandId;
            r13[2] = r15;
            if (!(typeof r15 === "string")) { block = 144; continue; }
            r14 = "";
            if (r15 === r14) { block = 144; continue; }
            r14 = r16.findIndex;
            r13 = make22652(r13);
            r13 = Reflect.apply(r14, r16, [r13]);
            r7 = 0;
            if (r13 >= r7) { block = 263; continue; }
          case 144:
            r14 = r16.length;
            r8 = 0;
            r9 = r8 < r14;
            r7 = -1;
            r6 = 1;
            r15 = "failed";
            r1 = 0;
            r0 = r7;
            r5 = r0;
            if (!r9) { block = 259; continue; }
          case 179:
            r14 = r16[r1];
            r19 = r14.kind;
            r9 = r19 === r18;
            r3 = r1;
            r4 = r0;
            if (!r9) { block = 227; continue; }
            r19 = r14.compactionState;
            r10 = r19 === r17;
            if (r10) { block = 224; continue; }
            r14 = r14.compactionState;
            r10 = r14 === r15;
          case 224:
            r9 = r10;
          case 227:
            r2 = r4;
            if (!r9) { block = 240; continue; }
            r2 = r3;
            if (r8 <= r4) { block = 261; continue; }
          case 240:
            r1 = r3 + r6;
            r14 = r16.length;
            r0 = r2;
            r5 = r0;
            if (r1 < r14) { block = 179; continue; }
          case 259:
            return r5;
          case 261:
            return r7;
          case 263:
            return r13;
          case 265:
            return r12;
          case 267:
            r7 = -1;
            return r7;
        }
      }
    }, env);
  }

  // F10474 · mergeOne
  function make10474(env) {
    return H.capture(function mergeOne(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r6 = H.scope(env);
            r7 = arg1;
            r11 = arg2;
            r6[0] = r11;
            r9 = r7.findIndex;
            r8 = make22653(r6);
            r8 = Reflect.apply(r9, r7, [r8]);
            r3 = 0;
            if (r8 >= r3) { block = 870; continue; }
            r9 = r10[9];
            r4 = void 0;
            r12 = Reflect.apply(r9, r4, [r7, r11]);
            if (r12 >= r3) { block = 538; continue; }
            r9 = r11.pending;
            r0 = -1;
            r13 = r0;
            if (r9) { block = 105; continue; }
            r9 = r11.clientMessageId;
            r13 = r0;
            if (!r9) { block = 105; continue; }
            r14 = r7.findIndex;
            r9 = make22654(r6);
            r13 = Reflect.apply(r14, r7, [r9]);
          case 105:
            if (r13 >= r3) { block = 413; continue; }
            r14 = r7.findIndex;
            r9 = make22655(r6);
            r14 = Reflect.apply(r14, r7, [r9]);
            if (r14 >= r3) { block = 288; continue; }
            r9 = r7.findIndex;
            r6 = make22656(r6);
            r6 = Reflect.apply(r9, r7, [r6]);
            if (r6 >= r3) { block = 286; continue; }
            r9 = r10[7];
            r17 = r7.length;
            r5 = r3 < r17;
            r2 = 1;
            r15 = globalThis;
            r0 = 2;
            r6 = 0;
            r16 = 0;
            if (!r5) { block = 257; continue; }
          case 186:
            r19 = H.globalValue("Math");
            r18 = r19.floor;
            r20 = r6 + r17;
            r1 = r20 / r0;
            r20 = Reflect.apply(r18, r19, [r1]);
            r19 = r10[4];
            r18 = r7[r20];
            r22 = Reflect.apply(r19, r4, [r18, r11]);
            r21 = r17;
            r19 = r6;
            r18 = r20;
            if (!(r22 <= r3)) { block = 244; continue; }
            r19 = r20 + r2;
            r18 = r21;
          case 244:
            r17 = r18;
            r6 = r19;
            r16 = r6;
            if (r16 < r17) { block = 186; continue; }
          case 257:
            r6 = r7.slice;
            r6 = Reflect.apply(r6, r7, []);
            r15 = r6.splice;
            r15 = Reflect.apply(r15, r6, [r16, r3, r11]);
            r6 = Reflect.apply(r9, r4, [r6]);
            return r6;
          case 286:
            return r7;
          case 288:
            r6 = r7.slice;
            r9 = Reflect.apply(r6, r7, []);
            r15 = r10[6];
            r6 = r9[r14];
            r6 = Reflect.apply(r15, r4, [r6, r11]);
            r9[r14] = r6;
            r6 = r10[7];
            r14 = Reflect.apply(r6, r4, [r9]);
            r6 = r14.length;
            r2 = 1;
            r5 = r2 < r6;
            r0 = r2;
            r6 = r14;
            if (!r5) { block = 411; continue; }
          case 345:
            r15 = r10[4];
            r1 = r0 - r2;
            r16 = r14[r1];
            r9 = r14[r0];
            r9 = Reflect.apply(r15, r4, [r16, r9]);
            r1 = r0;
            if (r9 > r3) { block = 392; continue; }
            r0 = r1 + r2;
            r9 = r14.length;
            r6 = r14;
            if (r0 < r9) { block = 345; continue; }
            block = 411; continue;
          case 392:
            r9 = r14.slice;
            r14 = Reflect.apply(r9, r14, []);
            r9 = r14.sort;
            r6 = Reflect.apply(r9, r14, [r15]);
          case 411:
            return r6;
          case 413:
            r6 = r7.slice;
            r9 = Reflect.apply(r6, r7, []);
            r14 = r10[6];
            r6 = r9[r13];
            r6 = Reflect.apply(r14, r4, [r6, r11]);
            r9[r13] = r6;
            r6 = r10[7];
            r13 = Reflect.apply(r6, r4, [r9]);
            r6 = r13.length;
            r2 = 1;
            r5 = r2 < r6;
            r0 = r2;
            r6 = r13;
            if (!r5) { block = 536; continue; }
          case 470:
            r14 = r10[4];
            r1 = r0 - r2;
            r15 = r13[r1];
            r9 = r13[r0];
            r9 = Reflect.apply(r14, r4, [r15, r9]);
            r1 = r0;
            if (r9 > r3) { block = 517; continue; }
            r0 = r1 + r2;
            r9 = r13.length;
            r6 = r13;
            if (r0 < r9) { block = 470; continue; }
            block = 536; continue;
          case 517:
            r9 = r13.slice;
            r13 = Reflect.apply(r9, r13, []);
            r9 = r13.sort;
            r6 = Reflect.apply(r9, r13, [r14]);
          case 536:
            return r6;
          case 538:
            r6 = r7.slice;
            r9 = Reflect.apply(r6, r7, []);
            r6 = {};
            r14 = r10[8];
            r13 = r9[r12];
            r24 = Reflect.apply(r14, r4, [r13, r11]);
            r25 = r6;
            r13 = H.spread(r25, r24);
            r14 = r9[r12];
            r13 = r11.images;
            if (!(r13 === r4)) { block = 650; continue; }
            r13 = r11.unavailableImages;
            if (!(r13 === r4)) { block = 625; continue; }
            r13 = {images: null, unavailableImages: null};
            r15 = r14.images;
            r13.images = r15;
            r15 = r14.unavailableImages;
            r13.unavailableImages = r15;
            block = 758; continue;
          case 625:
            r15 = {images: void 0, unavailableImages: null};
            r16 = r11.unavailableImages;
            r15.unavailableImages = r16;
            r13 = r15;
            block = 758; continue;
          case 650:
            r15 = r14.images;
            r14 = r11.images;
            r17 = H.scope(null);
            r17[0] = r4;
            r17[1] = r4;
            r5 = null;
            if (!(r15 == r5)) { block = 686; continue; }
            r15 = [];
          case 686:
            r17[0] = r15;
            r18 = r15.length;
            r16 = r14.length;
            r15 = r14;
            if (!(r18 === r16)) { block = 741; continue; }
            r5 = false;
            r17[1] = r5;
            r18 = r14.map;
            r16 = make22644(r17);
            r16 = Reflect.apply(r18, r14, [r16]);
            r5 = r17[1];
            if (!r5) { block = 738; continue; }
            r14 = r16;
          case 738:
            r15 = r14;
          case 741:
            r14 = {images: null, unavailableImages: void 0};
            r14.images = r15;
            r13 = r14;
          case 758:
            r25 = r6;
            r24 = r13;
            r13 = H.spread(r25, r24);
            r9[r12] = r6;
            r6 = r10[7];
            r12 = Reflect.apply(r6, r4, [r9]);
            r6 = r12.length;
            r2 = 1;
            r5 = r2 < r6;
            r0 = r2;
            r6 = r12;
            if (!r5) { block = 868; continue; }
          case 802:
            r13 = r10[4];
            r1 = r0 - r2;
            r14 = r12[r1];
            r9 = r12[r0];
            r9 = Reflect.apply(r13, r4, [r14, r9]);
            r1 = r0;
            if (r9 > r3) { block = 849; continue; }
            r0 = r1 + r2;
            r9 = r12.length;
            r6 = r12;
            if (r0 < r9) { block = 802; continue; }
            block = 868; continue;
          case 849:
            r9 = r12.slice;
            r12 = Reflect.apply(r9, r12, []);
            r9 = r12.sort;
            r6 = Reflect.apply(r9, r12, [r13]);
          case 868:
            return r6;
          case 870:
            r6 = r7.slice;
            r7 = Reflect.apply(r6, r7, []);
            r6 = {};
            r12 = r10[8];
            r9 = r7[r8];
            r4 = void 0;
            r24 = Reflect.apply(r12, r4, [r9, r11]);
            r25 = r6;
            r9 = H.spread(r25, r24);
            r12 = r7[r8];
            r9 = r11.images;
            if (!(r9 === r4)) { block = 984; continue; }
            r9 = r11.unavailableImages;
            if (!(r9 === r4)) { block = 959; continue; }
            r9 = {images: null, unavailableImages: null};
            r13 = r12.images;
            r9.images = r13;
            r13 = r12.unavailableImages;
            r9.unavailableImages = r13;
            block = 1092; continue;
          case 959:
            r13 = {images: void 0, unavailableImages: null};
            r14 = r11.unavailableImages;
            r13.unavailableImages = r14;
            r9 = r13;
            block = 1092; continue;
          case 984:
            r12 = r12.images;
            r11 = r11.images;
            r14 = H.scope(null);
            r14[0] = r4;
            r14[1] = r4;
            r5 = null;
            if (!(r12 == r5)) { block = 1020; continue; }
            r12 = [];
          case 1020:
            r14[0] = r12;
            r15 = r12.length;
            r13 = r11.length;
            r12 = r11;
            if (!(r15 === r13)) { block = 1075; continue; }
            r5 = false;
            r14[1] = r5;
            r15 = r11.map;
            r13 = make22644(r14);
            r13 = Reflect.apply(r15, r11, [r13]);
            r5 = r14[1];
            if (!r5) { block = 1072; continue; }
            r11 = r13;
          case 1072:
            r12 = r11;
          case 1075:
            r11 = {images: null, unavailableImages: void 0};
            r11.images = r12;
            r9 = r11;
          case 1092:
            r25 = r6;
            r24 = r9;
            r9 = H.spread(r25, r24);
            r7[r8] = r6;
            r6 = r10[7];
            r8 = Reflect.apply(r6, r4, [r7]);
            r6 = r8.length;
            r2 = 1;
            r5 = r2 < r6;
            r0 = r2;
            r6 = r8;
            if (!r5) { block = 1202; continue; }
          case 1136:
            r9 = r10[4];
            r1 = r0 - r2;
            r11 = r8[r1];
            r7 = r8[r0];
            r7 = Reflect.apply(r9, r4, [r11, r7]);
            r1 = r0;
            if (r7 > r3) { block = 1183; continue; }
            r0 = r1 + r2;
            r7 = r8.length;
            r6 = r8;
            if (r0 < r7) { block = 1136; continue; }
            block = 1202; continue;
          case 1183:
            r7 = r8.slice;
            r8 = Reflect.apply(r7, r8, []);
            r7 = r8.sort;
            r6 = Reflect.apply(r7, r8, [r9]);
          case 1202:
            return r6;
        }
      }
    }, env);
  }

  // F10475 · mergeMany
  function make10475(env) {
    return H.capture(function mergeMany(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r1 = arg2;
              r2 = r1.length;
              r8 = 0;
              if (r2 === r8) { block = 310; continue; }
              r2 = env;
              r3 = r1.length;
              r10 = 1;
              if (r3 === r10) { block = 292; continue; }
              r3 = H.scope(env);
              r4 = r0.slice;
              r5 = Reflect.apply(r4, r0, []);
              r3[0] = r5;
              r4 = globalThis;
              r6 = H.globalValue("Map");
              r7 = void 0;
              r14 = r7;
              r6 = Reflect.construct(r6, []);
              r6 = H.isObject(r6) ? r6 : r7;
              r3[1] = r6;
              r6 = H.globalValue("Map");
              r7 = void 0;
              r14 = r7;
              r6 = Reflect.construct(r6, []);
              r6 = H.isObject(r6) ? r6 : r7;
              r3[2] = r6;
              r6 = H.globalValue("Set");
              r7 = void 0;
              r14 = r7;
              r6 = Reflect.construct(r6, []);
              r6 = H.isObject(r6) ? r6 : r7;
              r3[3] = r6;
              r4 = H.globalValue("Map");
              r6 = void 0;
              r14 = r6;
              r4 = Reflect.construct(r4, []);
              r4 = H.isObject(r4) ? r4 : r6;
              r3[4] = r4;
              r9 = make22657(r3);
              r3[5] = r9;
              r4 = make22658(r3);
              r3[6] = r4;
              r4 = make22659(r3);
              r3[7] = r4;
              r4 = r5.length;
              r6 = r8 < r4;
              r4 = void 0;
              r7 = 0;
              if (!r6) { block = 222; continue; }
            case 199:
              handler = -1;
              r6 = r5[r7];
              r6 = Reflect.apply(r9, r4, [r6, r7]);
              r7 = r7 + r10;
              r6 = r5.length;
              if (r7 < r6) { block = 199; continue; }
            case 222:
              handler = -1;
              r7 = make22660(r3);
              r3 = r1;
              r6 = H.begin(r3);
            case 233:
              handler = -1;
              r9 = r3;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r10 = r6;
              if (r10 === r4) { block = 267; continue; }
              handler = 260;
              r9 = Reflect.apply(r7, r4, [r9]);
              if (r9 === r8) { block = 258; continue; }
              block = 233; continue;
            case 258:
              handler = 260;
              block = 233; continue;
            case 260:
              handler = -1;
              r3 = caught;
              H.close(r6, true);
              throw r3;
            case 267:
              handler = -1;
              r3 = r2[7];
              r5 = Reflect.apply(r3, r4, [r5]);
              r4 = r5.sort;
              r3 = r2[4];
              r3 = Reflect.apply(r4, r5, [r3]);
              return r3;
            case 292:
              handler = -1;
              r3 = r2[10];
              r2 = r1[0];
              r1 = void 0;
              r1 = Reflect.apply(r3, r1, [r0, r2]);
              return r1;
            case 310:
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

  // F10476 · mergeAuthoritative
  function make10476(env) {
    return H.capture(function mergeAuthoritative(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(null);
              r7 = arg1;
              r0 = arg3;
              r1[0] = r0;
              r4 = arg4;
              r1[1] = r4;
              r3 = void 0;
              r14 = void 0;
              r2 = r7.filter;
              r0 = make22661(r3);
              r6 = Reflect.apply(r2, r7, [r0]);
              r0 = globalThis;
              r5 = H.globalValue("Number");
              r2 = r5.isSafeInteger;
              r2 = Reflect.apply(r2, r5, [r4]);
              if (!r2) { block = 70; continue; }
              r2 = 0;
              if (r4 > r2) { block = 76; continue; }
            case 70:
              handler = -1;
              r5 = [];
              block = 91; continue;
            case 76:
              handler = -1;
              r4 = r7.filter;
              r2 = make22662(r1);
              r5 = Reflect.apply(r4, r7, [r2]);
            case 91:
              handler = -1;
              r4 = arg2;
              r2 = H.globalValue("Set");
              r8 = void 0;
              r20 = r8;
              r2 = Reflect.construct(r2, []);
              r13 = H.isObject(r2) ? r2 : r8;
              r1[2] = r13;
              r2 = H.globalValue("Set");
              r8 = void 0;
              r20 = r8;
              r2 = Reflect.construct(r2, []);
              r12 = H.isObject(r2) ? r2 : r8;
              r1[3] = r12;
              r0 = H.globalValue("Set");
              r2 = void 0;
              r20 = r2;
              r0 = Reflect.construct(r0, []);
              r11 = H.isObject(r0) ? r0 : r2;
              r1[4] = r11;
              r10 = r4;
              r2 = H.begin(r10);
              r9 = "";
              r8 = "running";
              r0 = "compaction";
            case 187:
              handler = -1;
              r15 = r10;
              step = H.next(r2); if (step) { r15 = step.value; } else { r2 = r15 = void 0; };
              r16 = r2;
              if (r16 === r3) { block = 346; continue; }
              handler = 339;
              r14 = r15;
              r15 = r15.kind;
              if (!(r15 === r0)) { block = 334; continue; }
              r15 = r14;
              r15 = r15.compactionState;
              if (r15 === r8) { block = 334; continue; }
              r17 = r13.add;
              r15 = r14;
              r16 = r15.id;
              r16 = Reflect.apply(r17, r13, [r16]);
              r15 = r15.compactionTurn;
              if (!(typeof r15 === "number")) { block = 280; continue; }
              r16 = r12.add;
              r15 = r14;
              r15 = r15.compactionTurn;
              r15 = Reflect.apply(r16, r12, [r15]);
            case 280:
              handler = 339;
              r15 = r14;
              r15 = r15.compactionCommandId;
              if (!(typeof r15 === "string")) { block = 329; continue; }
              r15 = r14;
              r15 = r15.compactionCommandId;
              if (r15 === r9) { block = 329; continue; }
              r16 = r11.add;
              r15 = r14;
              r15 = r15.compactionCommandId;
              r15 = Reflect.apply(r16, r11, [r15]);
            case 329:
              handler = 339;
              block = 187; continue;
            case 334:
              handler = 339;
              block = 187; continue;
            case 339:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 346:
              handler = -1;
              r0 = env;
              r2 = r7.filter;
              r1 = make22663(r1);
              r2 = Reflect.apply(r2, r7, [r1]);
              r1 = r0[11];
              r0 = r6.concat;
              r0 = Reflect.apply(r0, r6, [r5]);
              r0 = Reflect.apply(r1, r3, [r0, r4]);
              r0 = Reflect.apply(r1, r3, [r0, r2]);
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

  // F22643
  function make22643(env) {
    return H.capture(function fn22643(arg1, arg2) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = r1.id;
      r1 = env;
      r3 = r1[0];
      r1 = arg2;
      r3 = r3[r1];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r3.id;
      }
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F22644
  function make22644(env) {
    return H.capture(function fn22644(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            r4 = r2[0];
            r3 = arg2;
            r3 = r4[r3];
            if (r3) { block = 22; continue; }
            return r1;
          case 22:
            r8 = r1.uri;
            r0 = null;
            if (!(r8 == r0)) { block = 38; continue; }
            r8 = r3.uri;
          case 38:
            r7 = r1.data;
            if (!(r7 == r0)) { block = 52; continue; }
            r7 = r3.data;
          case 52:
            r6 = r1.width;
            if (!(r6 == r0)) { block = 66; continue; }
            r6 = r3.width;
          case 66:
            r5 = r1.height;
            if (!(r5 == r0)) { block = 80; continue; }
            r5 = r3.height;
          case 80:
            r3 = r1.uri;
            if (!(r8 === r3)) { block = 116; continue; }
            r3 = r1.data;
            if (!(r7 === r3)) { block = 116; continue; }
            r3 = r1.width;
            if (!(r6 === r3)) { block = 116; continue; }
            r3 = r1.height;
            if (r5 === r3) { block = 233; continue; }
          case 116:
            r0 = true;
            r2[1] = r0;
            r2 = {};
            r10 = r2;
            r9 = r1;
            r3 = H.spread(r10, r9);
            if (r8) { block = 141; continue; }
            r3 = {};
            block = 154; continue;
          case 141:
            r4 = {uri: null};
            r4.uri = r8;
            r3 = r4;
          case 154:
            r10 = r2;
            r9 = r3;
            r3 = H.spread(r10, r9);
            if (r7) { block = 171; continue; }
            r3 = {};
            block = 184; continue;
          case 171:
            r4 = {data: null};
            r4.data = r7;
            r3 = r4;
          case 184:
            r10 = r2;
            r9 = r3;
            r3 = H.spread(r10, r9);
            if (!r6) { block = 200; continue; }
            if (r5) { block = 204; continue; }
          case 200:
            r3 = {};
            block = 221; continue;
          case 204:
            r4 = {width: null, height: null};
            r4.width = r6;
            r4.height = r5;
            r3 = r4;
          case 221:
            r10 = r2;
            r9 = r3;
            r3 = H.spread(r10, r9);
            return r2;
          case 233:
            return r1;
        }
      }
    }, env);
  }

  // F22645
  function make22645(env) {
    return H.capture(function fn22645(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.data;
      r0 = typeof r2 === "string";
      if (!(!(typeof r2 === "string"))) {
        r0 = r1.data;
      }
      return r0;
    }, env);
  }

  // F22646
  function make22646(env) {
    return H.capture(function fn22646(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r4 = r2[0];
            r1 = arg2;
            r5 = r4[r1];
            if (r5) { block = 22; continue; }
            return r3;
          case 22:
            r10 = r3.width;
            r0 = null;
            if (!(r10 == r0)) { block = 38; continue; }
            r10 = r5.width;
          case 38:
            r9 = r3.height;
            if (!(r9 == r0)) { block = 52; continue; }
            r9 = r5.height;
          case 52:
            r8 = r3.uri;
            if (!(r8 == r0)) { block = 66; continue; }
            r8 = r5.uri;
          case 66:
            r1 = r3.width;
            if (!(r10 === r1)) { block = 96; continue; }
            r1 = r3.height;
            if (!(r9 === r1)) { block = 96; continue; }
            r1 = r3.uri;
            r6 = r3;
            if (r8 === r1) { block = 178; continue; }
          case 96:
            r1 = {};
            r12 = r1;
            r11 = r3;
            r4 = H.spread(r12, r11);
            if (!r10) { block = 114; continue; }
            if (r9) { block = 118; continue; }
          case 114:
            r4 = {};
            block = 135; continue;
          case 118:
            r7 = {width: null, height: null};
            r7.width = r10;
            r7.height = r9;
            r4 = r7;
          case 135:
            r12 = r1;
            r11 = r4;
            r4 = H.spread(r12, r11);
            if (r8) { block = 152; continue; }
            r4 = {};
            block = 165; continue;
          case 152:
            r7 = {uri: null};
            r7.uri = r8;
            r4 = r7;
          case 165:
            r12 = r1;
            r11 = r4;
            r4 = H.spread(r12, r11);
            r6 = r1;
          case 178:
            r4 = r2[1];
            r1 = r6;
            if (!r4) { block = 263; continue; }
            r4 = r6.data;
            r1 = r6;
            if (r4) { block = 263; continue; }
            r4 = r5.data;
            r1 = r6;
            if (!(typeof r4 === "string")) { block = 263; continue; }
            r4 = r5.data;
            r1 = r6;
            if (!r4) { block = 263; continue; }
            r4 = {};
            r12 = r4;
            r11 = r6;
            r6 = H.spread(r12, r11);
            r6 = r5.mediaType;
            H.own(r4, "mediaType", r6);
            r5 = r5.data;
            H.own(r4, "data", r5);
            r1 = r4;
          case 263:
            if (r1 === r3) { block = 273; continue; }
            r0 = true;
            r2[2] = r0;
          case 273:
            return r1;
        }
      }
    }, env);
  }

  // F22647
  function make22647(env) {
    return H.capture(function fn22647(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  // F22648
  function make22648(env) {
    return H.capture(function fn22648(arg1) {
      return arg1.pending;
    }, env);
  }

  // F22649 · _loop
  function make22649(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r3 = r3.pending;
      if (!(r3)) {
        r0 = 0;
        return r0;
      }
      r3 = env;
      r6 = r3[1];
      r5 = r6.find;
      r4 = make31739(r2);
      r4 = Reflect.apply(r5, r6, [r4]);
      r2[1] = r4;
      if (!(r4)) {
        r0 = 0;
        return r0;
      }
      r6 = r3[0];
      r5 = r6.add;
      r4 = r4.id;
      r4 = Reflect.apply(r5, r6, [r4]);
      r6 = r3[1];
      r5 = r6.filter;
      r4 = make31740(r2);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.map;
      r2 = make31741(r2);
      r2 = Reflect.apply(r4, r5, [r2]);
      r3[1] = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F22650 · unsettled
  function make22650(env) {
    return H.capture(function unsettled(arg1) {
    }, env);
  }

  // F22651
  function make22651(env) {
    return H.capture(function fn22651(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[1];
      if (!(typeof r4 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r4 = arg1;
      r6 = r4.kind;
      r5 = "compaction";
      r0 = r6 === r5;
      if (r0) {
        r6 = r4.compactionState;
        r5 = "running";
        r1 = r6 === r5;
        if (!(r1)) {
          r6 = r4.compactionState;
          r5 = "failed";
          r1 = r6 === r5;
        }
        r0 = r1;
      }
      if (r0) {
        r4 = r4.compactionTurn;
        r3 = r3[0];
        r3 = r3.compactionTurn;
        r0 = r4 === r3;
      }
      return r0;
    }, env);
  }

  // F22652
  function make22652(env) {
    return H.capture(function fn22652(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[1];
      if (!(typeof r4 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r4 = arg1;
      r6 = r4.kind;
      r5 = "compaction";
      r0 = r6 === r5;
      if (r0) {
        r6 = r4.compactionState;
        r5 = "running";
        r1 = r6 === r5;
        if (!(r1)) {
          r6 = r4.compactionState;
          r5 = "failed";
          r1 = r6 === r5;
        }
        r0 = r1;
      }
      if (r0) {
        r4 = r4.compactionCommandId;
        r3 = r3[2];
        r0 = r4 === r3;
      }
      return r0;
    }, env);
  }

  // F22653
  function make22653(env) {
    return H.capture(function fn22653(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F22654
  function make22654(env) {
    return H.capture(function fn22654(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3.pending;
      if (r1) {
        r2 = env;
        r3 = r3.clientMessageId;
        r2 = r2[0];
        r2 = r2.clientMessageId;
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F22655
  function make22655(env) {
    return H.capture(function fn22655(arg1) {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      return value(arg1, value2);
    }, env);
  }

  // F22656
  function make22656(env) {
    return H.capture(function fn22656(arg1) {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      return value(arg1, value2);
    }, env);
  }

  // F22657 · addIndexes
  function make22657(env) {
    return H.capture(function addIndexes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r1 = arg1;
      r4 = arg2;
      r6 = r2[1];
      r5 = r6.has;
      r3 = r1.id;
      r3 = Reflect.apply(r5, r6, [r3]);
      if (!(r3)) {
        r5 = r6.set;
        r3 = r1.id;
        r3 = Reflect.apply(r5, r6, [r3, r4]);
      }
      r3 = r1.seq;
      if (!(!(typeof r3 === "number"))) {
        r8 = r2[2];
        r5 = r8.get;
        r3 = r1.seq;
        r5 = Reflect.apply(r5, r8, [r3]);
        if (!(r5)) {
          r7 = r8.set;
          r6 = r1.seq;
          r3 = [];
          r3[0] = r4;
          r3 = Reflect.apply(r7, r8, [r6, r3]);
        } else {
          r3 = r5.push;
          r3 = Reflect.apply(r3, r5, [r4]);
        }
      }
      r3 = r1.pending;
      if (r3) {
        r5 = r2[3];
        r3 = r5.add;
        r3 = Reflect.apply(r3, r5, [r4]);
        r3 = r1.clientMessageId;
        if (r3) {
          r3 = r2[4];
          r2 = r3.set;
          r1 = r1.clientMessageId;
          r1 = Reflect.apply(r2, r3, [r1, r4]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22658 · dropIndexes
  function make22658(env) {
    return H.capture(function dropIndexes(arg1, arg2) {
    }, env);
  }

  // F22659 · replaceAt
  function make22659(env) {
    return H.capture(function replaceAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r6 = arg1;
      r7 = r4[6];
      r5 = r4[0];
      r3 = r5[r6];
      if (!(typeof r7 === "function")) {
        r13 = "Trying to call a non-function";
        r7 = H.invalid(r13);
      }
      r9 = r4[1];
      r8 = r9.get;
      r7 = r3.id;
      r7 = Reflect.apply(r8, r9, [r7]);
      if (!(!(r7 === r6))) {
        r8 = r9.delete;
        r7 = r3.id;
        r7 = Reflect.apply(r8, r9, [r7]);
      }
      r7 = r3.seq;
      if (!(!(typeof r7 === "number"))) {
        r10 = r4[2];
        r8 = r10.get;
        r7 = r3.seq;
        r7 = Reflect.apply(r8, r10, [r7]);
        if (r7) {
          r8 = r7.indexOf;
          r11 = Reflect.apply(r8, r7, [r6]);
          r1 = 0;
          if (!(!(r11 >= r1))) {
            r8 = r7.splice;
            r0 = 1;
            r8 = Reflect.apply(r8, r7, [r11, r0]);
          }
          r7 = r7.length;
          if (!(!(r7 === r1))) {
            r8 = r10.delete;
            r7 = r3.seq;
            r7 = Reflect.apply(r8, r10, [r7]);
          }
        }
      }
      r7 = r4[3];
      r8 = r7.delete;
      r8 = Reflect.apply(r8, r7, [r6]);
      r8 = r3.pending;
      if (r8) {
        r8 = r3.clientMessageId;
        if (r8) {
          r10 = r4[4];
          r11 = r10.get;
          r8 = r3.clientMessageId;
          r8 = Reflect.apply(r11, r10, [r8]);
          if (!(!(r8 === r6))) {
            r8 = r10.delete;
            r3 = r3.clientMessageId;
            r3 = Reflect.apply(r8, r10, [r3]);
          }
        }
      }
      r3 = arg2;
      r5[r6] = r3;
      r5 = r4[5];
      if (!(typeof r5 === "function")) {
        r13 = "Trying to call a non-function";
        r5 = H.invalid(r13);
      }
      r8 = r9.has;
      r5 = r3.id;
      r5 = Reflect.apply(r8, r9, [r5]);
      if (!(r5)) {
        r8 = r9.set;
        r5 = r3.id;
        r5 = Reflect.apply(r8, r9, [r5, r6]);
      }
      r5 = r3.seq;
      if (!(!(typeof r5 === "number"))) {
        r11 = r4[2];
        r8 = r11.get;
        r5 = r3.seq;
        r8 = Reflect.apply(r8, r11, [r5]);
        if (!(r8)) {
          r10 = r11.set;
          r9 = r3.seq;
          r5 = [];
          r5[0] = r6;
          r5 = Reflect.apply(r10, r11, [r9, r5]);
        } else {
          r5 = r8.push;
          r5 = Reflect.apply(r5, r8, [r6]);
        }
      }
      r5 = r3.pending;
      if (r5) {
        r5 = r7.add;
        r5 = Reflect.apply(r5, r7, [r6]);
        r5 = r3.clientMessageId;
        if (r5) {
          r5 = r4[4];
          r4 = r5.set;
          r3 = r3.clientMessageId;
          r3 = Reflect.apply(r4, r5, [r3, r6]);
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F22660 · _loop2
  function make22660(env) {
    return H.capture(function _loop2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r5 = H.scope(env);
              r6 = arg1;
              r5[0] = r6;
              r3 = void 0;
              r1 = void 0;
              r9 = void 0;
              r8 = r4[1];
              r2 = r8.get;
              r0 = r6.id;
              r2 = Reflect.apply(r2, r8, [r0]);
              if (!(r2 === r3)) { block = 408; continue; }
              r10 = env.p;
              r8 = r10[9];
              r0 = r4[0];
              r7 = r0;
              r8 = Reflect.apply(r8, r3, [r0, r6]);
              r0 = 0;
              if (r8 >= r0) { block = 349; continue; }
              r11 = r6.pending;
              if (r11) { block = 144; continue; }
              r11 = r6.clientMessageId;
              if (!r11) { block = 144; continue; }
              r13 = r4[4];
              r12 = r13.get;
              r11 = r6.clientMessageId;
              r13 = Reflect.apply(r12, r13, [r11]);
              if (r13 === r3) { block = 144; continue; }
              r12 = r4[7];
              r14 = r10[6];
              r11 = r7;
              r11 = r11[r13];
              r11 = Reflect.apply(r14, r3, [r11, r6]);
              r11 = Reflect.apply(r12, r3, [r13, r11]);
              return r0;
            case 144:
              handler = -1;
              r13 = r4[3];
              r12 = r13;
              r11 = H.begin(r12);
            case 154:
              handler = -1;
              r13 = r12;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r13 = r11;
              if (r13 === r3) { block = 215; continue; }
              handler = 208;
              r9 = r15;
              r14 = r10[2];
              r13 = r4[0];
              r7 = r13;
              r13 = r13[r15];
              r13 = Reflect.apply(r14, r3, [r13, r6]);
              if (r13) { block = 197; continue; }
              block = 154; continue;
            case 197:
              handler = 208;
              r1 = r9;
              handler = -1;
              r9 = r11;
              H.close(r9, false);
              block = 215; continue;
            case 208:
              handler = -1;
              r9 = caught;
              H.close(r11, true);
              throw r9;
            case 215:
              handler = -1;
              r9 = r1;
              if (!(r9 === r3)) { block = 313; continue; }
              r9 = r6.seq;
              r11 = void 0;
              if (!(typeof r9 === "number")) { block = 256; continue; }
              r13 = r4[2];
              r12 = r13.get;
              r9 = r6.seq;
              r11 = Reflect.apply(r12, r13, [r9]);
            case 256:
              handler = -1;
              if (!r11) { block = 277; continue; }
              r9 = r11.some;
              r5 = make31742(r5);
              r5 = Reflect.apply(r9, r11, [r5]);
              if (r5) { block = 311; continue; }
            case 277:
              handler = -1;
              r11 = r4[5];
              r9 = r4[0];
              r7 = r9;
              r5 = r9.length;
              r5 = Reflect.apply(r11, r3, [r6, r5]);
              r5 = r9.push;
              r5 = Reflect.apply(r5, r9, [r6]);
              return r3;
            case 311:
              handler = -1;
              return r0;
            case 313:
              handler = -1;
              r9 = r4[7];
              r5 = r1;
              r11 = r10[6];
              r1 = r4[0];
              r7 = r1;
              r1 = r1[r5];
              r1 = Reflect.apply(r11, r3, [r1, r6]);
              r1 = Reflect.apply(r9, r3, [r5, r1]);
              return r0;
            case 349:
              handler = -1;
              r5 = r4[7];
              r1 = {};
              r12 = r10[8];
              r9 = r7;
              r11 = r9[r8];
              r16 = Reflect.apply(r12, r3, [r11, r6]);
              r17 = r1;
              r11 = H.spread(r17, r16);
              r10 = r10[5];
              r9 = r9[r8];
              r16 = Reflect.apply(r10, r3, [r9, r6]);
              r17 = r1;
              r9 = H.spread(r17, r16);
              r1 = Reflect.apply(r5, r3, [r8, r1]);
              return r0;
            case 408:
              handler = -1;
              r1 = r4[7];
              r0 = {};
              r5 = env.p;
              r8 = r5[8];
              r4 = r4[0];
              r7 = r4;
              r7 = r4[r2];
              r16 = Reflect.apply(r8, r3, [r7, r6]);
              r17 = r0;
              r7 = H.spread(r17, r16);
              r5 = r5[5];
              r4 = r4[r2];
              r16 = Reflect.apply(r5, r3, [r4, r6]);
              r17 = r0;
              r4 = H.spread(r17, r16);
              r0 = Reflect.apply(r1, r3, [r2, r0]);
              r0 = 0;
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

  // F22661
  function make22661(env) {
    return H.capture(function fn22661(arg1) {
      return arg1.pending;
    }, env);
  }

  // F22662
  function make22662(env) {
    return H.capture(function fn22662(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r3 = r4.pending;
      r1 = !r3;
      if (!(r3)) {
        r3 = r4.seq;
        r0 = 0;
        r1 = r3 > r0;
      }
      if (r1) {
        r3 = env;
        r4 = r4.seq;
        r3 = r3[1];
        r1 = r4 < r3;
      }
      return r1;
    }, env);
  }

  // F22663
  function make22663(env) {
    return H.capture(function fn22663(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.pending;
            if (r2) { block = 147; continue; }
            r2 = env;
            r4 = r1.seq;
            r3 = r2[0];
            if (r4 <= r3) { block = 147; continue; }
            r4 = r1.kind;
            r3 = "compaction";
            if (!(r4 === r3)) { block = 139; continue; }
            r5 = r2[2];
            r4 = r5.has;
            r3 = r1.id;
            r3 = Reflect.apply(r4, r5, [r3]);
            if (r3) { block = 143; continue; }
            r3 = r1.compactionTurn;
            if (!(typeof r3 === "number")) { block = 102; continue; }
            r5 = r2[3];
            r4 = r5.has;
            r3 = r1.compactionTurn;
            r3 = Reflect.apply(r4, r5, [r3]);
            if (r3) { block = 143; continue; }
          case 102:
            r3 = r1.compactionCommandId;
            if (!(typeof r3 === "string")) { block = 139; continue; }
            r3 = r2[4];
            r2 = r3.has;
            r1 = r1.compactionCommandId;
            r1 = Reflect.apply(r2, r3, [r1]);
            if (r1) { block = 143; continue; }
          case 139:
            r0 = true;
            return r0;
          case 143:
            r0 = false;
            return r0;
          case 147:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  // F31739
  function make31739(env) {
    return H.capture(function fn31739(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.pending;
            r1 = !r2;
            if (r2) { block = 39; continue; }
            r2 = env.p;
            r5 = r2[0];
            r4 = r5.has;
            r2 = r3.id;
            r2 = Reflect.apply(r4, r5, [r2]);
            r1 = !r2;
          case 39:
            if (!r1) { block = 103; continue; }
            r2 = env;
            r4 = r2[0];
            r2 = r4.clientMessageId;
            if (!r2) { block = 67; continue; }
            r2 = r3.clientMessageId;
            if (r2) { block = 84; continue; }
          case 67:
            r2 = env.p.p;
            r2 = r2[2];
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r4, r3]);
            block = 100; continue;
          case 84:
            r4 = r4.clientMessageId;
            r3 = r3.clientMessageId;
            r2 = r4 === r3;
          case 100:
            r1 = r2;
          case 103:
            return r1;
        }
      }
    }, env);
  }

  // F31740
  function make31740(env) {
    return H.capture(function fn31740(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F31741
  function make31741(env) {
    return H.capture(function fn31741(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r4 = r3[1];
            r2 = r7;
            if (!(r2 === r4)) { block = 249; continue; }
            r3 = r3[0];
            r5 = r3.images;
            r1 = null;
            if (!(r5 == r1)) { block = 40; continue; }
            r5 = [];
          case 40:
            r4 = H.scope(null);
            r4[0] = r5;
            r6 = r5.length;
            r0 = 0;
            r3 = r7;
            if (r6 === r0) { block = 246; continue; }
            r8 = r5.every;
            r1 = void 0;
            r6 = make22645(r1);
            r6 = Reflect.apply(r8, r5, [r6]);
            r4[1] = r6;
            r8 = r7.images;
            if (r8) { block = 174; continue; }
            r6 = r7.unavailableImages;
            r3 = r7;
            if (!r6) { block = 246; continue; }
            r9 = r6.length;
            r6 = r5.length;
            r3 = r7;
            if (!(r9 === r6)) { block = 246; continue; }
            r6 = {};
            r12 = r6;
            r11 = r7;
            r9 = H.spread(r12, r11);
            r10 = r5.map;
            r9 = make22647(r1);
            r9 = Reflect.apply(r10, r5, [r9]);
            H.own(r6, "images", r9);
            H.own(r6, "unavailableImages", r1);
            r3 = r6;
            block = 246; continue;
          case 174:
            r6 = r8.length;
            r5 = r5.length;
            r3 = r7;
            if (!(r6 === r5)) { block = 246; continue; }
            r1 = false;
            r4[2] = r1;
            r6 = r8.map;
            r5 = make22646(r4);
            r6 = Reflect.apply(r6, r8, [r5]);
            r1 = r4[2];
            r4 = r7;
            if (!r1) { block = 243; continue; }
            r5 = {};
            r12 = r5;
            r11 = r7;
            r7 = H.spread(r12, r11);
            H.own(r5, "images", r6);
            r4 = r5;
          case 243:
            r3 = r4;
          case 246:
            r2 = r3;
          case 249:
            return r2;
        }
      }
    }, env);
  }

  // F31742
  function make31742(env) {
    return H.capture(function fn31742(arg1) {
      const value = env.p.p;
      const value2 = value[3];
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = value3[arg1];
      const value5 = env[0];
      return value2(value4, value5);
    }, env);
  }

  return make1469(void 0);
};
