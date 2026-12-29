// Metro 1972 · suggestedFileChange
module.exports = function(H) {
  // F1973
  function make1973(env) {
    return H.capture(function module1972(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make13816(void 0);
      const fn_suggestedFileChange = make13817(scope);
      scope[3] = fn_suggestedFileChange;
      const fn_suggestedCounts = make13819(void 0);
      scope[4] = fn_suggestedCounts;
      const fn_suggestedResultText = make13821(scope);
      scope[5] = fn_suggestedResultText;
      const fn_suggestedBatch = make13829(scope);
      scope[6] = fn_suggestedBatch;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.suggestedAllReady = make13826(scope);
      exports.suggestedApplyFiles = make13827(scope);
      exports.suggestedBatch = fn_suggestedBatch;
      exports.suggestedBatchSummary = make13825(scope);
      exports.suggestedChangesFromProps = make13830(scope);
      exports.suggestedClearDecisions = make13823(void 0);
      exports.suggestedCounts = fn_suggestedCounts;
      exports.suggestedDecisionOf = make13818(void 0);
      exports.suggestedFileChange = fn_suggestedFileChange;
      exports.suggestedFormatOfPath = make13831(void 0);
      exports.suggestedNewFile = make13828(void 0);
      exports.suggestedReady = make13820(scope);
      exports.suggestedResultText = fn_suggestedResultText;
      exports.suggestedWithDecision = make13822(void 0);
      exports.suggestedWithFileDecision = make13824(void 0);
      return void 0;
    }, env);
  }

  // F13816 · linesOf
  function make13816(env) {
    return H.capture(function linesOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r0 = "";
      if (!(r2 === r0)) {
        r1 = r2.split;
        r0 = "\n";
        r0 = Reflect.apply(r1, r2, [r0]);
      } else {
        r0 = [];
      }
      return r0;
    }, env);
  }

  // F13817 · suggestedFileChange
  function make13817(env) {
    return H.capture(function suggestedFileChange(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r9 = H.scope(env);
              r5 = arg1;
              r9[0] = r5;
              r4 = arg2;
              r3 = arg3;
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[0];
              r8 = void 0;
              r0 = Reflect.apply(r1, r8, [r0]);
              r0 = r0.diffTexts;
              r1 = Reflect.apply(r0, r8, [r4, r3]);
              r2 = [];
              r9[1] = r2;
              r7 = make24638(r9);
              r10 = r1.hunks;
              r0 = r10;
              r6 = H.begin(r0);
            case 75:
              handler = -1;
              r10 = r0;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              if (r11 === r8) { block = 106; continue; }
              handler = 99;
              r9[2] = r10;
              r10 = Reflect.apply(r7, r8, []);
              block = 75; continue;
            case 99:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 106:
              handler = -1;
              r0 = {path: null, oldText: null, newText: null, segments: null, tooLarge: null};
              r0.path = r5;
              r0.oldText = r4;
              r0.newText = r3;
              r0.segments = r2;
              r1 = r1.tooLarge;
              r0.tooLarge = r1;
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

  // F13818 · suggestedDecisionOf
  function make13818(env) {
    return H.capture(function suggestedDecisionOf(arg1, arg2) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.id;
      r1 = arg2;
      r1 = r1[r2];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F13819 · suggestedCounts
  function make13819(env) {
    return H.capture(function suggestedCounts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r9 = arg2;
              r8 = void 0;
              r10 = void 0;
              r3 = 0;
              r2 = 0;
              r0 = r1.segments;
              r7 = r0;
              r4 = H.begin(r7);
              r6 = 1;
              r5 = "rejected";
              r0 = "accepted";
            case 37:
              handler = -1;
              r11 = r7;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r12 = r4;
              if (r12 === r8) { block = 99; continue; }
              handler = 92;
              r11 = r11.id;
              r11 = r9[r11];
              r10 = r11;
              if (r11 === r0) { block = 83; continue; }
              r11 = r10;
              if (!(r11 === r5)) { block = 90; continue; }
              r11 = r2;
              r2 = r11 + r6;
              block = 90; continue;
            case 83:
              handler = 92;
              r11 = r3;
              r3 = r11 + r6;
            case 90:
              handler = 92;
              block = 37; continue;
            case 92:
              handler = -1;
              r0 = caught;
              H.close(r4, true);
              throw r0;
            case 99:
              handler = -1;
              r0 = {total: null, accepted: null, rejected: null, pending: null};
              r4 = r1.segments;
              r4 = r4.length;
              r0.total = r4;
              r0.accepted = r3;
              r0.rejected = r2;
              r1 = r1.segments;
              r1 = r1.length;
              r1 = r1 - r3;
              r1 = r1 - r2;
              r0.pending = r1;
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

  // F13820 · suggestedReady
  function make13820(env) {
    return H.capture(function suggestedReady(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r3 = r5.segments;
      r3 = r3.length;
      r0 = 0;
      r1 = r3 > r0;
      if (r1) {
        r3 = env;
        r4 = arg2;
        r3 = r3[4];
        r2 = void 0;
        r3 = Reflect.apply(r3, r2, [r5, r4]);
        r3 = r3.pending;
        r1 = r3 === r0;
      }
      return r1;
    }, env);
  }

  // F13821 · suggestedResultText
  function make13821(env) {
    return H.capture(function suggestedResultText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r10 = arg2;
              r9 = void 0;
              r4 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r1 = env;
              r2 = r1[2];
              r1 = r0.oldText;
              r3 = Reflect.apply(r2, r9, [r1]);
              r2 = [];
              r8 = 0;
              r4 = 0;
              r0 = r0.segments;
              r7 = r0;
              r1 = H.begin(r7);
              r6 = globalThis;
              r5 = 1;
              r0 = "accepted";
            case 63:
              handler = -1;
              r14 = r7;
              step = H.next(r1); if (step) { r14 = step.value; } else { r1 = r14 = void 0; };
              r15 = r1;
              if (r15 === r9) { block = 373; continue; }
              handler = 366;
              r13 = r14;
              r16 = H.globalValue("Math");
              r15 = r16.max;
              r14 = r14.oldStart;
              r14 = r14 - r5;
              r15 = Reflect.apply(r15, r16, [r8, r14]);
              r12 = r15;
              r14 = r4;
              if (!(r14 < r15)) { block = 177; continue; }
              r15 = r4;
              r14 = r3.length;
              if (!(r15 < r14)) { block = 177; continue; }
            case 132:
              handler = 366;
              r16 = r2.push;
              r14 = r4;
              r14 = H.numeric(r14);
              r15 = H.inc(r14);
              r4 = r15;
              r14 = r3[r14];
              r14 = Reflect.apply(r16, r2, [r14]);
              r14 = r12;
              if (!(r15 < r14)) { block = 177; continue; }
              r15 = r4;
              r14 = r3.length;
              if (r15 < r14) { block = 132; continue; }
            case 177:
              handler = 366;
              r14 = r13;
              r14 = r14.id;
              r14 = r10[r14];
              if (r14 === r0) { block = 286; continue; }
              r11 = 0;
              r14 = r13;
              r14 = r14.removed;
              if (!(r8 < r14)) { block = 361; continue; }
              r15 = r4;
              r14 = r3.length;
              if (!(r15 < r14)) { block = 361; continue; }
            case 226:
              handler = 366;
              r15 = r2.push;
              r14 = r4;
              r14 = H.numeric(r14);
              r4 = H.inc(r14);
              r14 = r3[r14];
              r14 = Reflect.apply(r15, r2, [r14]);
              r14 = r11;
              r15 = r14 + r5;
              r11 = r15;
              r14 = r13;
              r14 = r14.removed;
              if (!(r15 < r14)) { block = 361; continue; }
              r15 = r4;
              r14 = r3.length;
              if (r15 < r14) { block = 226; continue; }
              block = 361; continue;
            case 286:
              handler = 366;
              r16 = r2.push;
              r14 = r13;
              r20 = r14.newLines;
              r15 = [];
              r21 = r15;
              r19 = 0;
              r17 = H.append(r21, r20, r19);
              r21 = r16;
              r20 = r15;
              r19 = r2;
              r15 = Reflect.apply(r21, r19, r20);
              r17 = H.globalValue("Math");
              r16 = r17.min;
              r15 = r3.length;
              r18 = r4;
              r14 = r14.removed;
              r14 = r18 + r14;
              r4 = Reflect.apply(r16, r17, [r15, r14]);
            case 361:
              handler = 366;
              block = 63; continue;
            case 366:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 373:
              handler = -1;
              r1 = r4;
              r0 = r3.length;
              if (!(r1 < r0)) { block = 420; continue; }
            case 385:
              handler = -1;
              r5 = r2.push;
              r0 = r4;
              r0 = H.numeric(r0);
              r1 = H.inc(r0);
              r4 = r1;
              r0 = r3[r0];
              r0 = Reflect.apply(r5, r2, [r0]);
              r0 = r3.length;
              if (r1 < r0) { block = 385; continue; }
            case 420:
              handler = -1;
              r1 = r2.join;
              r0 = "\n";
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

  // F13822 · suggestedWithDecision
  function make13822(env) {
    return H.capture(function suggestedWithDecision(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg2;
      r3 = arg3;
      r1 = {};
      r5 = arg1;
      r6 = r1;
      r4 = H.spread(r6, r5);
      r4 = r1[r2];
      if (!(r4 === r3)) {
        r1[r2] = r3;
      } else {
        r0 = delete r1[r2];
      }
      return r1;
    }, env);
  }

  // F13823 · suggestedClearDecisions
  function make13823(env) {
    return H.capture(function suggestedClearDecisions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = {};
              r8 = arg1;
              r9 = r0;
              r1 = H.spread(r9, r8);
              r3 = arg2;
              r2 = H.begin(r3);
              r1 = void 0;
            case 20:
              handler = -1;
              r4 = r3;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 88; continue; }
              handler = 81;
              r6 = r4.segments;
              r4 = r6;
              r5 = H.begin(r4);
            case 46:
              handler = 81;
              r6 = r4;
              step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
              r7 = r5;
              if (r7 === r1) { block = 79; continue; }
              handler = 72;
              r6 = r6.id;
              r6 = delete r0[r6];
              block = 46; continue;
            case 72:
              handler = 81;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 79:
              handler = 81;
              block = 20; continue;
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

  // F13824 · suggestedWithFileDecision
  function make13824(env) {
    return H.capture(function suggestedWithFileDecision(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg3;
              r0 = {};
              r7 = arg2;
              r8 = r0;
              r1 = H.spread(r8, r7);
              r1 = arg1;
              r1 = r1.segments;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 32:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 64; continue; }
              handler = 57;
              r5 = r5.id;
              r0[r5] = r4;
              block = 32; continue;
            case 57:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 64:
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

  // F13825 · suggestedBatchSummary
  function make13825(env) {
    return H.capture(function suggestedBatchSummary(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r5 = arg1;
              r10 = arg2;
              r9 = void 0;
              r11 = void 0;
              r8 = 0;
              r4 = 0;
              r3 = 0;
              r2 = 0;
              r1 = 0;
              r7 = r5;
              r6 = H.begin(r7);
              r0 = 1;
            case 32:
              handler = -1;
              r13 = r7;
              step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
              r13 = r6;
              if (r13 === r9) { block = 125; continue; }
              handler = 118;
              r13 = r12[4];
              r13 = Reflect.apply(r13, r9, [r14, r10]);
              r11 = r13;
              r13 = r13.pending;
              if (!(r13 > r8)) { block = 75; continue; }
              r13 = r4;
              r4 = r13 + r0;
            case 75:
              handler = 118;
              r15 = r3;
              r13 = r11;
              r14 = r13.accepted;
              r3 = r15 + r14;
              r15 = r2;
              r14 = r13.rejected;
              r2 = r15 + r14;
              r14 = r1;
              r13 = r13.pending;
              r1 = r14 + r13;
              block = 32; continue;
            case 118:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 125:
              handler = -1;
              r0 = {files: null, pendingFiles: null, accepted: null, rejected: null, pending: null};
              r5 = r5.length;
              r0.files = r5;
              r0.pendingFiles = r4;
              r0.accepted = r3;
              r0.rejected = r2;
              r0.pending = r1;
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

  // F13826 · suggestedAllReady
  function make13826(env) {
    return H.capture(function suggestedAllReady(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(env);
      r4 = arg1;
      r1 = arg2;
      r2[0] = r1;
      r1 = r4.length;
      r0 = 0;
      r1 = r1 > r0;
      if (r1) {
        r3 = r4.every;
        r2 = make24639(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F13827 · suggestedApplyFiles
  function make13827(env) {
    return H.capture(function suggestedApplyFiles(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_filter = arg1.filter;
      const value = make24640(scope);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const get_map = value2.map;
      const value3 = make24641(scope);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F13828 · suggestedNewFile
  function make13828(env) {
    return H.capture(function suggestedNewFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg2;
      r8 = "";
      if (!(r3 === r8)) {
        r2 = r3.split;
        r1 = "\n";
        r2 = Reflect.apply(r2, r3, [r1]);
      } else {
        r2 = [];
      }
      r5 = arg1;
      r4 = {id: null, oldStart: 1, removed: 0, newLines: null, added: null, hunk: null};
      r6 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r7 = r1.concat;
      r1 = "#0";
      r1 = Reflect.apply(r7, r8, [r5, r1]);
      r4.id = r1;
      r4.newLines = r2;
      r1 = r2.length;
      r4.added = r1;
      r1 = {header: null, lines: null};
      r9 = r2.length;
      r6 = H.globalValue("HermesInternal");
      r8 = r6.concat;
      r7 = " @@";
      r6 = "@@ -0,0 +1,";
      r6 = Reflect.apply(r8, r6, [r9, r7]);
      r1.header = r6;
      r7 = r2.map;
      r0 = void 0;
      r6 = make24642(r0);
      r6 = Reflect.apply(r7, r2, [r6]);
      r1.lines = r6;
      r4.hunk = r1;
      r1 = {path: null, oldText: "", newText: null, segments: null, tooLarge: false, missingBefore: true};
      r1.path = r5;
      r1.newText = r3;
      r2 = r2.length;
      if (!(r2)) {
        r2 = [];
      } else {
        r3 = [];
        r3[0] = r4;
        r2 = r3;
      }
      r1.segments = r2;
      return r1;
    }, env);
  }

  // F13829 · suggestedBatch
  function make13829(env) {
    return H.capture(function suggestedBatch(arg1) {
      const get_filter = arg1.filter;
      const value = make24643(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const get_map = value2.map;
      const value3 = make24644(env);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F13830 · suggestedChangesFromProps
  function make13830(env) {
    return H.capture(function suggestedChangesFromProps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = arg1;
              r0 = r0.changes;
              r1 = globalThis;
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r3 = Reflect.apply(r1, r3, [r0]);
              r1 = [];
              if (r3) { block = 46; continue; }
              return r1;
            case 46:
              handler = -1;
              r5 = r0;
              r3 = H.begin(r5);
              r4 = null;
              r0 = "";
            case 58:
              handler = -1;
              r10 = r5;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r2) { block = 271; continue; }
              handler = 264;
              r9 = r10;
              if (!(typeof r10 === "object")) { block = 259; continue; }
              r10 = r9;
              if (r10 === r4) { block = 259; continue; }
              r10 = r9;
              r8 = r10;
              r11 = r10.path;
              r10 = r0;
              if (!(typeof r11 === "string")) { block = 135; continue; }
              r11 = r8;
              r12 = r11.path;
              r11 = r12.trim;
              r10 = Reflect.apply(r11, r12, []);
            case 135:
              handler = 264;
              r7 = r10;
              r10 = r8;
              r11 = r10.after;
              r10 = void 0;
              if (!(typeof r11 === "string")) { block = 166; continue; }
              r11 = r8;
              r10 = r11.after;
            case 166:
              handler = 264;
              r6 = r10;
              r10 = r7;
              if (r10 === r0) { block = 254; continue; }
              r10 = r6;
              if (r10 === r2) { block = 254; continue; }
              r10 = r8;
              r10 = r10.before;
              r12 = null;
              if (!(typeof r10 === "string")) { block = 211; continue; }
              r10 = r8;
              r12 = r10.before;
            case 211:
              handler = 264;
              r11 = r1.push;
              r10 = {path: null, oldText: null, newText: null};
              r13 = r7;
              r10.path = r13;
              r10.oldText = r12;
              r12 = r6;
              r10.newText = r12;
              r10 = Reflect.apply(r11, r1, [r10]);
              block = 58; continue;
            case 254:
              handler = 264;
              block = 58; continue;
            case 259:
              handler = 264;
              block = 58; continue;
            case 264:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 271:
              handler = -1;
              r0 = env;
              r0 = r0[6];
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F13831 · suggestedFormatOfPath
  function make13831(env) {
    return H.capture(function suggestedFormatOfPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = new RegExp("\\.(md|markdown)$", "iu");
      r1 = r2.test;
      r0 = arg1;
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = "text";
      if (r1) {
        r0 = "markdown";
      }
      return r0;
    }, env);
  }

  // F24633
  function make24633(env) {
    return H.capture(function fn24633(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "del";
    }, env);
  }

  // F24634
  function make24634(env) {
    return H.capture(function fn24634(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "add";
    }, env);
  }

  // F24635
  function make24635(env) {
    return H.capture(function fn24635(arg1) {
      return arg1.text;
    }, env);
  }

  // F24636
  function make24636(env) {
    return H.capture(function fn24636(arg1) {
      const value = {kind: "del", text: null, oldLine: null, newLine: null};
      const get_text = arg1.text;
      value.text = get_text;
      const get_oldLine = arg1.oldLine;
      value.oldLine = get_oldLine;
      return value;
    }, env);
  }

  // F24637
  function make24637(env) {
    return H.capture(function fn24637(arg1) {
      const value = {kind: "add", text: null, oldLine: null, newLine: null};
      const get_text = arg1.text;
      value.text = get_text;
      const get_newLine = arg1.newLine;
      value.newLine = get_newLine;
      return value;
    }, env);
  }

  // F24638 · _loop
  function make24638(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r10 = void 0;
              r9 = void 0;
              r4 = new RegExp("^@@ -(\\d+)(?:,(\\d+))? \\+", "");
              r3 = r4.exec;
              r1 = env;
              r2 = r1[2];
              r1 = r2.header;
              r1 = Reflect.apply(r3, r4, [r1]);
              r5 = 0;
              r3 = 0;
              if (!r1) { block = 67; continue; }
              r4 = globalThis;
              r6 = H.globalValue("Number");
              r4 = r1[1];
              r3 = Reflect.apply(r6, r0, [r4]);
            case 67:
              handler = -1;
              r8 = 1;
              r4 = r8;
              if (!r1) { block = 104; continue; }
              r6 = r1[2];
              r4 = r8;
              if (r6 === r0) { block = 104; continue; }
              r6 = globalThis;
              r6 = H.globalValue("Number");
              r1 = r1[2];
              r4 = Reflect.apply(r6, r0, [r1]);
            case 104:
              handler = -1;
              r1 = r3;
              if (r4 === r5) { block = 115; continue; }
              r1 = r3 - r8;
            case 115:
              handler = -1;
              r7 = H.scope(env);
              r10 = r1;
              r1 = [];
              r7[0] = r1;
              r7[1] = r8;
              r1 = make32844(r7);
              r2 = r2.lines;
              r6 = r2;
              r3 = H.begin(r6);
              r5 = null;
              r4 = "del";
              r2 = "context";
            case 160:
              handler = -1;
              r11 = r6;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r12 = r3;
              if (r12 === r0) { block = 339; continue; }
              handler = 332;
              r9 = r11;
              r11 = r11.kind;
              if (r11 === r2) { block = 301; continue; }
              r11 = r7[0];
              r11 = r11.length;
              if (r11) { block = 248; continue; }
              r11 = r9;
              r11 = r11.kind;
              if (!(r11 === r4)) { block = 226; continue; }
              r11 = r9;
              r11 = r11.oldLine;
              if (!(r11 === r5)) { block = 235; continue; }
            case 226:
              handler = 332;
              r11 = r10;
              r11 = r11 + r8;
              block = 244; continue;
            case 235:
              handler = 332;
              r12 = r9;
              r11 = r12.oldLine;
            case 244:
              handler = 332;
              r7[1] = r11;
            case 248:
              handler = 332;
              r13 = r7[0];
              r12 = r13.push;
              r11 = r9;
              r12 = Reflect.apply(r12, r13, [r11]);
              r11 = r11.kind;
              if (!(r11 === r4)) { block = 296; continue; }
              r11 = r9;
              r11 = r11.oldLine;
              if (r11 === r5) { block = 296; continue; }
              r11 = r9;
              r10 = r11.oldLine;
            case 296:
              handler = 332;
              block = 160; continue;
            case 301:
              handler = 332;
              r11 = Reflect.apply(r1, r0, []);
              r11 = r9;
              r11 = r11.oldLine;
              if (r11 === r5) { block = 327; continue; }
              r11 = r9;
              r10 = r11.oldLine;
            case 327:
              handler = 332;
              block = 160; continue;
            case 332:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 339:
              handler = -1;
              r1 = Reflect.apply(r1, r0, []);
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

  // F24639
  function make24639(env) {
    return H.capture(function fn24639(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r4 = r6.segments;
      r4 = r4.length;
      r0 = 0;
      r1 = r4 === r0;
      if (!(r1)) {
        r4 = env;
        r5 = r4[0];
        r4 = r6.segments;
        r4 = r4.length;
        r2 = r4 > r0;
        if (r2) {
          r4 = env.p;
          r4 = r4[4];
          r3 = void 0;
          r4 = Reflect.apply(r4, r3, [r6, r5]);
          r4 = r4.pending;
          r2 = r4 === r0;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F24640
  function make24640(env) {
    return H.capture(function fn24640(arg1) {
      const get_p = env.p;
      const value = get_p[4];
      const value2 = env[0];
      const value3 = value(arg1, value2);
      const get_accepted = value3.accepted;
      return get_accepted > 0;
    }, env);
  }

  // F24641
  function make24641(env) {
    return H.capture(function fn24641(arg1) {
      const value = {path: null, text: null};
      const get_path = arg1.path;
      value.path = get_path;
      const get_p = env.p;
      const value2 = get_p[5];
      const value3 = env[0];
      const value4 = value2(arg1, value3);
      value.text = value4;
      return value;
    }, env);
  }

  // F24642
  function make24642(env) {
    return H.capture(function fn24642(arg1, arg2) {
      const value = {kind: "add", text: null, oldLine: null, newLine: null};
      value.text = arg1;
      const value2 = arg2 + 1;
      value.newLine = value2;
      return value;
    }, env);
  }

  // F24643
  function make24643(env) {
    return H.capture(function fn24643(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = r1.newText;
      r1 = r1.oldText;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      r0 = r2 !== r1;
      return r0;
    }, env);
  }

  // F24644
  function make24644(env) {
    return H.capture(function fn24644(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.oldText;
            r0 = void 0;
            if (r2 === r0) { block = 63; continue; }
            r2 = r3.oldText;
            r1 = null;
            if (r2 === r1) { block = 63; continue; }
            r2 = env;
            r6 = r2[3];
            r5 = r3.path;
            r4 = r3.oldText;
            r2 = r3.newText;
            r2 = Reflect.apply(r6, r0, [r5, r4, r2]);
            block = 271; continue;
          case 63:
            r7 = r3.path;
            r5 = r3.newText;
            r10 = "";
            if (r5 === r10) { block = 98; continue; }
            r4 = r5.split;
            r3 = "\n";
            r4 = Reflect.apply(r4, r5, [r3]);
            block = 102; continue;
          case 98:
            r4 = [];
          case 102:
            r6 = {id: null, oldStart: 1, removed: 0, newLines: null, added: null, hunk: null};
            r8 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r9 = r3.concat;
            r3 = "#0";
            r3 = Reflect.apply(r9, r10, [r7, r3]);
            r6.id = r3;
            r6.newLines = r4;
            r3 = r4.length;
            r6.added = r3;
            r3 = {header: null, lines: null};
            r11 = r4.length;
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r9 = " @@";
            r8 = "@@ -0,0 +1,";
            r8 = Reflect.apply(r10, r8, [r11, r9]);
            r3.header = r8;
            r9 = r4.map;
            r8 = make24642(r0);
            r8 = Reflect.apply(r9, r4, [r8]);
            r3.lines = r8;
            r6.hunk = r3;
            r3 = {path: null, oldText: "", newText: null, segments: null, tooLarge: false, missingBefore: true};
            r3.path = r7;
            r3.newText = r5;
            r4 = r4.length;
            if (r4) { block = 253; continue; }
            r4 = [];
            block = 264; continue;
          case 253:
            r5 = [];
            r5[0] = r6;
            r4 = r5;
          case 264:
            r3.segments = r4;
            r2 = r3;
          case 271:
            return r2;
        }
      }
    }, env);
  }

  // F32844 · flush
  function make32844(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      r5 = env;
      r4 = r5[0];
      r4 = r4.length;
      if (!(r4)) {
        r1 = void 0;
        return r1;
      }
      r4 = env.p;
      r7 = r4[1];
      r6 = r7.push;
      r15 = r4[0];
      r14 = r7.length;
      r9 = r5[0];
      r19 = r5[1];
      r8 = r9.filter;
      r1 = void 0;
      r4 = make24633(r1);
      r11 = Reflect.apply(r8, r9, [r4]);
      r8 = r9.filter;
      r4 = make24634(r1);
      r12 = Reflect.apply(r8, r9, [r4]);
      r4 = r12[0];
      r2 = null;
      r3 = r4 == r2;
      r18 = void 0;
      if (!(r3)) {
        r18 = r4.newLine;
      }
      if (!(!(r18 == r2))) {
        r18 = r19;
      }
      r4 = {id: null, oldStart: null, removed: null, newLines: null, added: null, hunk: null};
      r9 = globalThis;
      r8 = H.globalValue("HermesInternal");
      r13 = r8.concat;
      r10 = "#";
      r8 = "";
      r8 = Reflect.apply(r13, r8, [r15, r10, r14]);
      r4.id = r8;
      r4.oldStart = r19;
      r8 = r11.length;
      r4.removed = r8;
      r10 = r12.map;
      r8 = make24635(r1);
      r8 = Reflect.apply(r10, r12, [r8]);
      r4.newLines = r8;
      r8 = r12.length;
      r4.added = r8;
      r8 = {header: null, lines: null};
      r25 = r11.length;
      r21 = r12.length;
      r9 = H.globalValue("HermesInternal");
      r15 = r9.concat;
      r20 = " @@";
      r13 = ",";
      r24 = " +";
      r28 = "@@ -";
      r27 = r19;
      r26 = r13;
      r23 = r18;
      r22 = r13;
      r9 = Reflect.apply(r15, r28, [r27, r26, r25, r24, r23, r22, r21, r20]);
      r8.header = r9;
      r10 = r11.map;
      r9 = make24636(r1);
      r26 = Reflect.apply(r10, r11, [r9]);
      r9 = [];
      r25 = 0;
      r27 = r9;
      r25 = H.append(r27, r26, r25);
      r11 = r12.map;
      r10 = make24637(r1);
      r26 = Reflect.apply(r11, r12, [r10]);
      r27 = r9;
      r0 = H.append(r27, r26, r25);
      r8.lines = r9;
      r4.hunk = r8;
      r4 = Reflect.apply(r6, r7, [r4]);
      r4 = [];
      r5[0] = r4;
      return r1;
    }, env);
  }

  return make1973(void 0);
};
