// Metro 2537 · producedFileCount
module.exports = function(H) {
  // F2538
  function make2538(env) {
    return H.capture(function module2537(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EMPTY_TURN_FACTS = void 0;
      exports.producedFileCount = make17322(void 0);
      exports.sameModel = make17318(void 0);
      exports.turnChangeSummary = make17321(void 0);
      exports.turnDiffChunks = make17323(void 0);
      exports.turnFactsByTurnOf = make17317(scope);
      exports.turnModelLabel = make17319(void 0);
      exports.turnModelNote = make17320(void 0);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      exports.EMPTY_TURN_FACTS = value3;
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F17317 · turnFactsByTurnOf
  function make17317(env) {
    return H.capture(function turnFactsByTurnOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arguments[1];
              r5 = void 0;
              if (!(r6 === r5)) { block = 16; continue; }
              r0 = env;
              r6 = r0[0];
            case 16:
              handler = -1;
              r9 = arg1;
              r8 = void 0;
              r7 = void 0;
              r4 = void 0;
              r3 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r17 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = r9;
              r2 = H.begin(r1);
            case 56:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 498; continue; }
              handler = 491;
              r8 = r9;
              r9 = r9.turn;
              if (!(typeof r9 === "number")) { block = 486; continue; }
              r9 = r8;
              r9 = r9.actualModel;
              if (r9) { block = 152; continue; }
              r9 = r8;
              r9 = r9.modelTrail;
              if (r9) { block = 152; continue; }
              r9 = r8;
              r9 = r9.producedFiles;
              if (r9) { block = 152; continue; }
              r9 = r8;
              r9 = r9.fileChanges;
              if (r9) { block = 152; continue; }
              r9 = r8;
              r9 = r9.changesTruncated;
              if (!(r9 === r5)) { block = 152; continue; }
              block = 56; continue;
            case 152:
              handler = 491;
              r11 = r0.get;
              r9 = r8;
              r10 = r9.turn;
              r7 = Reflect.apply(r11, r0, [r10]);
              r9 = r9.modelTrail;
              r9 = r9 !== r5;
              if (!r9) { block = 196; continue; }
              r10 = r8;
              r10 = r10.producedFiles;
              r9 = r10 !== r5;
            case 196:
              handler = 491;
              if (!r9) { block = 212; continue; }
              r10 = r8;
              r10 = r10.fileChanges;
              r9 = r10 !== r5;
            case 212:
              handler = 491;
              r11 = r0.set;
              r10 = r8;
              r10 = r10.turn;
              if (r9) { block = 233; continue; }
              r12 = r7;
              block = 235; continue;
            case 233:
              handler = 491;
              r12 = {};
            case 235:
              handler = 491;
              r9 = {};
              r16 = r9;
              r15 = r12;
              r12 = H.spread(r16, r15);
              r12 = r8;
              r12 = r12.actualModel;
              if (r12) { block = 263; continue; }
              r12 = {};
              block = 285; continue;
            case 263:
              handler = 491;
              r13 = {actualModel: null};
              r14 = r8;
              r14 = r14.actualModel;
              r13.actualModel = r14;
              r12 = r13;
            case 285:
              handler = 491;
              r16 = r9;
              r15 = r12;
              r12 = H.spread(r16, r15);
              r12 = r8;
              r12 = r12.modelTrail;
              if (r12) { block = 311; continue; }
              r12 = {};
              block = 333; continue;
            case 311:
              handler = 491;
              r13 = {modelTrail: null};
              r14 = r8;
              r14 = r14.modelTrail;
              r13.modelTrail = r14;
              r12 = r13;
            case 333:
              handler = 491;
              r16 = r9;
              r15 = r12;
              r12 = H.spread(r16, r15);
              r12 = r8;
              r12 = r12.producedFiles;
              if (r12) { block = 359; continue; }
              r12 = {};
              block = 381; continue;
            case 359:
              handler = 491;
              r13 = {producedFiles: null};
              r14 = r8;
              r14 = r14.producedFiles;
              r13.producedFiles = r14;
              r12 = r13;
            case 381:
              handler = 491;
              r16 = r9;
              r15 = r12;
              r12 = H.spread(r16, r15);
              r12 = r8;
              r12 = r12.fileChanges;
              if (r12) { block = 407; continue; }
              r12 = {};
              block = 429; continue;
            case 407:
              handler = 491;
              r13 = {fileChanges: null};
              r14 = r8;
              r14 = r14.fileChanges;
              r13.fileChanges = r14;
              r12 = r13;
            case 429:
              handler = 491;
              r16 = r9;
              r15 = r12;
              r12 = H.spread(r16, r15);
              r12 = r8;
              r12 = r12.changesTruncated;
              if (r12) { block = 455; continue; }
              r12 = {};
              block = 465; continue;
            case 455:
              handler = 491;
              r12 = {changesTruncated: true};
            case 465:
              handler = 491;
              r16 = r9;
              r15 = r12;
              r12 = H.spread(r16, r15);
              r9 = Reflect.apply(r11, r0, [r10, r9]);
              block = 56; continue;
            case 486:
              handler = 491;
              block = 56; continue;
            case 491:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 498:
              handler = -1;
              r1 = r6;
              r2 = H.begin(r1);
            case 504:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r5) { block = 614; continue; }
              handler = 607;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r5;
              r8 = void 0;
              if (r7) { block = 546; continue; }
              r8 = r10;
            case 546:
              handler = 607;
              r4 = r8;
              r8 = void 0;
              if (r7) { block = 579; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r5;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 579; continue; }
              r8 = r10;
              r7 = r9;
            case 579:
              handler = 607;
              r3 = r8;
              if (r7) { block = 588; continue; }
              H.close(r6, false);
            case 588:
              handler = 607;
              r8 = r0.set;
              r7 = r4;
              r6 = r3;
              r6 = Reflect.apply(r8, r0, [r7, r6]);
              block = 504; continue;
            case 607:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 614:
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

  // F17318 · sameModel
  function make17318(env) {
    return H.capture(function sameModel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = arg2;
      r5 = r3.provider;
      r4 = r2.provider;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.model;
        r2 = r2.model;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F17319 · turnModelLabel
  function make17319(env) {
    return H.capture(function turnModelLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = H.scope(env);
      r4 = arg1;
      r6[0] = r4;
      r8 = arguments[1];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = [];
      }
      r3 = r4.modelName;
      if (!(r3)) {
        r7 = r8.find;
        r5 = make27769(r6);
        r7 = Reflect.apply(r7, r8, [r5]);
        r0 = null;
        r2 = r7 == r0;
        r5 = void 0;
        if (!(r2)) {
          r8 = r7.models;
          r7 = r8.find;
          r6 = make27770(r6);
          r6 = Reflect.apply(r7, r8, [r6]);
          r0 = r6 == r0;
          r5 = void 0;
          if (!(r0)) {
            r5 = r6.name;
          }
        }
        r3 = r5;
      }
      if (!(r3)) {
        r3 = r4.model;
      }
      return r3;
    }, env);
  }

  // F17320 · turnModelNote
  function make17320(env) {
    return H.capture(function turnModelNote(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r9 = arguments[2];
      r2 = void 0;
      if (!(!(r9 === r2))) {
        r9 = [];
      }
      r5 = arg1;
      r1 = null;
      r0 = r5 == r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r5.provider;
      }
      if (r4) {
        r4 = r5.model;
        if (r4) {
          r4 = arg2;
          r0 = r4 == r1;
          r6 = void 0;
          if (!(r0)) {
            r6 = r4.provider;
          }
          if (r6) {
            r6 = r4.model;
            if (r6) {
              r7 = r5.provider;
              r6 = r4.provider;
              r0 = r7 === r6;
              if (r0) {
                r6 = r5.model;
                r4 = r4.model;
                r0 = r6 === r4;
              }
              if (!(r0)) {
                r7 = H.scope(env);
                r7[0] = r5;
                if (!(!(r9 === r2))) {
                  r9 = [];
                }
                r4 = r5.modelName;
                if (!(r4)) {
                  r8 = r9.find;
                  r6 = make27769(r7);
                  r8 = Reflect.apply(r8, r9, [r6]);
                  r0 = r8 == r1;
                  r6 = void 0;
                  if (!(r0)) {
                    r9 = r8.models;
                    r8 = r9.find;
                    r7 = make27770(r7);
                    r7 = Reflect.apply(r8, r9, [r7]);
                    r1 = r7 == r1;
                    r6 = void 0;
                    if (!(r1)) {
                      r6 = r7.name;
                    }
                  }
                  r4 = r6;
                }
                if (!(r4)) {
                  r4 = r5.model;
                }
                return r4;
              }
            }
          }
        }
      }
      return r2;
    }, env);
  }

  // F17321 · turnChangeSummary
  function make17321(env) {
    return H.capture(function turnChangeSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = arg1;
      r4 = globalThis;
      r8 = H.globalValue("Map");
      r9 = r5.fileChanges;
      r2 = null;
      if (!(!(r9 == r2))) {
        r9 = [];
      }
      r4 = H.scope(env);
      r7 = r9.filter;
      r2 = void 0;
      r6 = make27771(r2);
      r9 = Reflect.apply(r7, r9, [r6]);
      r7 = r9.map;
      r6 = make27772(r2);
      r12 = Reflect.apply(r7, r9, [r6]);
      r7 = void 0;
      r13 = r7;
      r6 = Reflect.construct(r8, [r12]);
      r7 = H.isObject(r6) ? r6 : r7;
      r6 = r7.values;
      r11 = Reflect.apply(r6, r7, []);
      r9 = [];
      r0 = 0;
      r12 = r9;
      r10 = 0;
      r1 = H.append(r12, r11, r10);
      r6 = make27773(r2);
      r4[0] = r6;
      r5 = r5.changesTruncated;
      r3 = true;
      r5 = r5 !== r3;
      if (r5) {
        r6 = r9.length;
        r5 = r6 > r0;
      }
      if (r5) {
        r6 = r9.every;
        r4 = make27774(r4);
        r5 = Reflect.apply(r6, r9, [r4]);
      }
      r4 = {files: null, count: null, complete: null};
      r4.files = r9;
      r6 = r9.length;
      r4.count = r6;
      r4.complete = r5;
      if (!(r5)) {
        r5 = {};
      } else {
        r6 = {added: null, removed: null};
        r8 = r9.reduce;
        r7 = make27775(r2);
        r7 = Reflect.apply(r8, r9, [r7, r0]);
        r6.added = r7;
        r8 = r9.reduce;
        r7 = make27776(r2);
        r7 = Reflect.apply(r8, r9, [r7, r0]);
        r6.removed = r7;
        r5 = r6;
      }
      r12 = r4;
      r11 = r5;
      r5 = H.spread(r12, r11);
      return r4;
    }, env);
  }

  // F17322 · producedFileCount
  function make17322(env) {
    return H.capture(function producedFileCount(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r4 = globalThis;
      r5 = H.globalValue("Set");
      r1 = null;
      r2 = r3 == r1;
      r0 = void 0;
      r6 = void 0;
      if (!(r2)) {
        r6 = r3.producedFiles;
      }
      if (!(!(r6 == r1))) {
        r6 = [];
      }
      r4 = r6.filter;
      r3 = make27777(r0);
      r7 = Reflect.apply(r4, r6, [r3]);
      r4 = void 0;
      r8 = r4;
      r3 = Reflect.construct(r5, [r7]);
      r3 = H.isObject(r3) ? r3 : r4;
      r3 = r3.size;
      return r3;
    }, env);
  }

  // F17323 · turnDiffChunks
  function make17323(env) {
    return H.capture(function turnDiffChunks(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              if (!(typeof r2 === "string")) { block = 1003; continue; }
              r1 = arg2;
              if (!(typeof r1 === "string")) { block = 1003; continue; }
              r5 = void 0;
              r0 = make27778(r5);
              r7 = Reflect.apply(r0, r5, [r2]);
              r3 = Reflect.apply(r0, r5, [r1]);
              r0 = r7.length;
              r15 = 0;
              r0 = r15 < r0;
              r6 = 0;
              if (!r0) { block = 134; continue; }
              r0 = r3.length;
              r0 = r15 < r0;
              r6 = 0;
              if (!r0) { block = 134; continue; }
              r1 = r7[0];
              r0 = r3[0];
              r4 = 1;
              r2 = 0;
              r6 = 0;
              if (!(r1 === r0)) { block = 134; continue; }
            case 88:
              handler = -1;
              r8 = r2 + r4;
              r0 = r7.length;
              r6 = r8;
              if (!(r8 < r0)) { block = 134; continue; }
              r0 = r3.length;
              r6 = r8;
              if (!(r8 < r0)) { block = 134; continue; }
              r1 = r7[r8];
              r0 = r3[r8];
              r2 = r8;
              r6 = r2;
              if (r1 === r0) { block = 88; continue; }
            case 134:
              handler = -1;
              r0 = r7.length;
              r0 = r0 - r6;
              r9 = 0;
              if (!(r15 < r0)) { block = 295; continue; }
              r0 = r3.length;
              r0 = r0 - r6;
              r9 = 0;
              if (!(r15 < r0)) { block = 295; continue; }
              r0 = r7.length;
              r0 = r0 - r15;
              r4 = 1;
              r0 = r0 - r4;
              r1 = r7[r0];
              r0 = r3.length;
              r0 = r0 - r15;
              r0 = r0 - r4;
              r0 = r3[r0];
              r2 = 0;
              r9 = 0;
              if (!(r1 === r0)) { block = 295; continue; }
            case 215:
              handler = -1;
              r8 = r2 + r4;
              r0 = r7.length;
              r0 = r0 - r6;
              r9 = r8;
              if (!(r8 < r0)) { block = 295; continue; }
              r0 = r3.length;
              r0 = r0 - r6;
              r9 = r8;
              if (!(r8 < r0)) { block = 295; continue; }
              r0 = r7.length;
              r0 = r0 - r8;
              r0 = r0 - r4;
              r1 = r7[r0];
              r0 = r3.length;
              r0 = r0 - r8;
              r0 = r0 - r4;
              r0 = r3[r0];
              r2 = r8;
              r9 = r2;
              if (r1 === r0) { block = 215; continue; }
            case 295:
              handler = -1;
              r1 = H.scope(env);
              r2 = r7.slice;
              r0 = r7.length;
              r0 = r0 - r9;
              r14 = Reflect.apply(r2, r7, [r6, r0]);
              r2 = r3.slice;
              r0 = r3.length;
              r0 = r0 - r9;
              r13 = Reflect.apply(r2, r3, [r6, r0]);
              r0 = [];
              r1[0] = r0;
              r4 = make27779(r1);
              r3 = r7.slice;
              r2 = globalThis;
              r11 = H.globalValue("Math");
              r10 = r11.max;
              r8 = 3;
              r1 = r6 - r8;
              r1 = Reflect.apply(r10, r11, [r15, r1]);
              r3 = Reflect.apply(r3, r7, [r1, r6]);
              r1 = r3;
              r6 = H.begin(r1);
              r3 = "context";
            case 398:
              handler = -1;
              r10 = r1;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              if (r11 === r5) { block = 427; continue; }
              handler = 420;
              r10 = Reflect.apply(r4, r5, [r3, r10]);
              block = 398; continue;
            case 420:
              handler = -1;
              r1 = caught;
              H.close(r6, true);
              throw r1;
            case 427:
              handler = -1;
              r1 = r13.length;
              r12 = 1;
              r11 = r1 + r12;
              r1 = r14.length;
              r1 = r1 + r12;
              r6 = r1 * r11;
              r1 = 250000;
              if (r6 <= r1) { block = 543; continue; }
              r10 = r14;
              r6 = H.begin(r10);
              r1 = "removed";
            case 472:
              handler = -1;
              r16 = r10;
              step = H.next(r6); if (step) { r16 = step.value; } else { r6 = r16 = void 0; };
              r17 = r6;
              if (r17 === r5) { block = 501; continue; }
              handler = 494;
              r16 = Reflect.apply(r4, r5, [r1, r16]);
              block = 472; continue;
            case 494:
              handler = -1;
              r1 = caught;
              H.close(r6, true);
              throw r1;
            case 501:
              handler = -1;
              r10 = r13;
              r6 = H.begin(r10);
              r1 = "added";
            case 511:
              handler = -1;
              r16 = r10;
              step = H.next(r6); if (step) { r16 = step.value; } else { r6 = r16 = void 0; };
              r17 = r6;
              if (r17 === r5) { block = 933; continue; }
              handler = 536;
              r16 = Reflect.apply(r4, r5, [r1, r16]);
              block = 511; continue;
            case 536:
              handler = -1;
              r1 = caught;
              H.close(r6, true);
              throw r1;
            case 543:
              handler = -1;
              r10 = H.globalValue("Uint32Array");
              r1 = r14.length;
              r1 = r1 + r12;
              r6 = void 0;
              r26 = r1 * r11;
              r27 = r6;
              r1 = Reflect.construct(r10, [r26]);
              r10 = H.isObject(r1) ? r1 : r6;
              r1 = r14.length;
              r1 = r1 - r12;
              if (!(r15 <= r1)) { block = 708; continue; }
            case 590:
              handler = -1;
              r6 = r13.length;
              r18 = r6 - r12;
              r6 = r1 + r12;
              r17 = r6 * r11;
              r16 = r1 * r11;
              r6 = r1;
              if (!(r15 <= r18)) { block = 700; continue; }
            case 618:
              handler = -1;
              r21 = r16 + r18;
              r22 = r14[r6];
              r20 = r13[r18];
              r19 = r18;
              if (r22 === r20) { block = 672; continue; }
              r24 = H.globalValue("Math");
              r23 = r24.max;
              r20 = r17 + r19;
              r22 = r10[r20];
              r20 = r21 + r12;
              r20 = r10[r20];
              r20 = Reflect.apply(r23, r24, [r22, r20]);
              block = 688; continue;
            case 672:
              handler = -1;
              r22 = r17 + r19;
              r22 = r22 + r12;
              r22 = r10[r22];
              r20 = r22 + r12;
            case 688:
              handler = -1;
              r10[r21] = r20;
              r18 = r19 - r12;
              if (r15 <= r18) { block = 618; continue; }
            case 700:
              handler = -1;
              r1 = r6 - r12;
              if (r15 <= r1) { block = 590; continue; }
            case 708:
              handler = -1;
              r1 = r14.length;
              r1 = r15 < r1;
              r6 = 0;
              r2 = 0;
              if (r1) { block = 743; continue; }
              r1 = r13.length;
              r1 = r15 < r1;
              r6 = 0;
              r2 = 0;
              if (!r1) { block = 933; continue; }
            case 743:
              handler = -1;
              r15 = r14.length;
              r17 = r6;
              r1 = r2;
              if (!(r1 < r15)) { block = 779; continue; }
              r15 = r13.length;
              if (!(r17 < r15)) { block = 779; continue; }
              r16 = r14[r1];
              r15 = r13[r17];
              if (r16 === r15) { block = 879; continue; }
            case 779:
              handler = -1;
              r15 = r14.length;
              if (!(r1 < r15)) { block = 833; continue; }
              r15 = r13.length;
              if (r17 >= r15) { block = 856; continue; }
              r15 = r1 + r12;
              r15 = r15 * r11;
              r15 = r15 + r17;
              r16 = r10[r15];
              r15 = r1 * r11;
              r15 = r15 + r17;
              r15 = r15 + r12;
              r15 = r10[r15];
              if (r16 >= r15) { block = 856; continue; }
            case 833:
              handler = -1;
              r16 = r13[r17];
              r15 = "added";
              r15 = Reflect.apply(r4, r5, [r15, r16]);
              r15 = r17 + r12;
              r16 = r1;
              block = 897; continue;
            case 856:
              handler = -1;
              r19 = r14[r1];
              r18 = "removed";
              r18 = Reflect.apply(r4, r5, [r18, r19]);
              r16 = r1 + r12;
              r15 = r17;
              block = 897; continue;
            case 879:
              handler = -1;
              r18 = r14[r1];
              r18 = Reflect.apply(r4, r5, [r3, r18]);
              r16 = r1 + r12;
              r15 = r17 + r12;
            case 897:
              handler = -1;
              r1 = r14.length;
              r6 = r15;
              r2 = r16;
              if (r16 < r1) { block = 743; continue; }
              r1 = r13.length;
              r2 = r16;
              r6 = r15;
              if (r6 < r1) { block = 743; continue; }
            case 933:
              handler = -1;
              r6 = r7.slice;
              r1 = r7.length;
              r2 = r1 - r9;
              r1 = r7.length;
              r1 = r1 - r9;
              r1 = r1 + r8;
              r6 = Reflect.apply(r6, r7, [r2, r1]);
              r1 = r6;
              r2 = H.begin(r1);
            case 972:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r5) { block = 1001; continue; }
              handler = 994;
              r6 = Reflect.apply(r4, r5, [r3, r6]);
              block = 972; continue;
            case 994:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 1001:
              handler = -1;
              return r0;
            case 1003:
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

  // F27769
  function make27769(env) {
    return H.capture(function fn27769(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_provider = value.provider;
      return get_id === get_provider;
    }, env);
  }

  // F27770
  function make27770(env) {
    return H.capture(function fn27770(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_model = value.model;
      return get_id === get_model;
    }, env);
  }

  // F27771
  function make27771(env) {
    return H.capture(function fn27771(arg1) {
      const get_path = arg1.path;
      const get_trim = get_path.trim;
      const value = Reflect.apply(get_trim, get_path, []);
      return value !== "";
    }, env);
  }

  // F27772
  function make27772(env) {
    return H.capture(function fn27772(arg1) {
      const get_path = arg1.path;
      const value = [];
      value[0] = get_path;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F27773 · hasCount
  function make27773(env) {
    return H.capture(function hasCount(arg1) {
    }, env);
  }

  // F27774
  function make27774(env) {
    return H.capture(function fn27774(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r2 = env;
      r3 = r2[0];
      r5 = r4.added;
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r2 = H.invalid(r8);
      }
      r2 = typeof r5 === "number";
      if (!(!(typeof r5 === "number"))) {
        r6 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isSafeInteger;
        r2 = Reflect.apply(r6, r7, [r5]);
      }
      if (r2) {
        r0 = 0;
        r2 = r5 >= r0;
      }
      if (r2) {
        r4 = r4.removed;
        if (!(typeof r3 === "function")) {
          r8 = "Trying to call a non-function";
          r3 = H.invalid(r8);
        }
        r3 = typeof r4 === "number";
        if (!(!(typeof r4 === "number"))) {
          r5 = globalThis;
          r6 = H.globalValue("Number");
          r5 = r6.isSafeInteger;
          r3 = Reflect.apply(r5, r6, [r4]);
        }
        if (r3) {
          r0 = 0;
          r3 = r4 >= r0;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F27775
  function make27775(env) {
    return H.capture(function fn27775(arg1, arg2) {
      const get_added = arg2.added;
      return arg1 + get_added;
    }, env);
  }

  // F27776
  function make27776(env) {
    return H.capture(function fn27776(arg1, arg2) {
      const get_removed = arg2.removed;
      return arg1 + get_removed;
    }, env);
  }

  // F27777
  function make27777(env) {
    return H.capture(function fn27777(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      return value !== "";
    }, env);
  }

  // F27778 · lines
  function make27778(env) {
    return H.capture(function lines(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = "";
      if (!(r3 === r0)) {
        r1 = r3.replace;
        r2 = "\n";
        r0 = new RegExp("\\r\\n", "g");
        r1 = Reflect.apply(r1, r3, [r0, r2]);
        r0 = r1.split;
        r0 = Reflect.apply(r0, r1, [r2]);
      } else {
        r0 = [];
      }
      return r0;
    }, env);
  }

  // F27779 · append
  function make27779(env) {
    return H.capture(function append(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = arg1;
      r9 = "+";
      r3 = "added";
      if (!(r8 === r3)) {
        r3 = " ";
        r4 = "removed";
        if (!(!(r8 === r4))) {
          r3 = "-";
        }
        r9 = r3;
      }
      r3 = env;
      r7 = arg2;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r5 = "\n";
      r4 = "";
      r5 = Reflect.apply(r6, r4, [r9, r7, r5]);
      r7 = r3[0];
      r3 = r7.length;
      r0 = 1;
      r0 = r3 - r0;
      r4 = r7[r0];
      r1 = null;
      r2 = r4 == r1;
      r1 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r4.kind;
      }
      if (!(r3 === r8)) {
        r6 = r7.push;
        r3 = {kind: null, text: null};
        r3.kind = r8;
        r3.text = r5;
        r3 = Reflect.apply(r6, r7, [r3]);
      } else {
        r3 = r4.text;
        r3 = r3 + r5;
        r4.text = r3;
      }
      return r1;
    }, env);
  }

  return make2538(void 0);
};
