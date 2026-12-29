// Metro 2013 · donutArcPath
module.exports = function(H) {
  // F2014
  function make2014(env) {
    return H.capture(function module2013(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MERMAID_PIE_MAX_SLICES = void 0;
      exports.SEQ_MAX_ITEMS = void 0;
      exports.SEQ_MAX_PARTICIPANTS = void 0;
      exports.donutArcPath = make14231(void 0);
      exports.mermaidKind = make14229(void 0);
      exports.parseMermaidPie = make14230(scope);
      exports.parseMermaidSequence = make14232(scope);
      exports.stripMermaidComment = make14228(void 0);
      exports.MERMAID_PIE_MAX_SLICES = 24;
      scope[0] = 24;
      exports.SEQ_MAX_PARTICIPANTS = 12;
      scope[1] = 12;
      exports.SEQ_MAX_ITEMS = 200;
      scope[2] = 200;
      scope[3] = "[A-Za-z0-9_\\u4e00-\\u9fa5-]+";
      scope[4] = "[A-Za-z0-9_\\u4e00-\\u9fa5][A-Za-z0-9_\\u4e00-\\u9fa5-]*?";
      return void 0;
    }, env);
  }

  // F14228 · stripMermaidComment
  function make14228(env) {
    return H.capture(function stripMermaidComment(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = r4.trim;
      r3 = Reflect.apply(r1, r4, []);
      r1 = r3.startsWith;
      r2 = "%%";
      r1 = Reflect.apply(r1, r3, [r2]);
      if (!(r1)) {
        r1 = r4.indexOf;
        r3 = Reflect.apply(r1, r4, [r2]);
        r0 = 0;
        r1 = r4;
        if (!(!(r3 >= r0))) {
          r2 = r4.slice;
          r1 = Reflect.apply(r2, r4, [r0, r3]);
        }
        return r1;
      }
      r1 = "";
      return r1;
    }, env);
  }

  // F14229 · mermaidKind
  function make14229(env) {
    return H.capture(function mermaidKind(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = r4.replace;
      r3 = "\n";
      r1 = new RegExp("\\r\\n?", "g");
      r2 = Reflect.apply(r2, r4, [r1, r3]);
      r1 = r2.split;
      r3 = Reflect.apply(r1, r2, [r3]);
      r2 = r3.map;
      r0 = void 0;
      r1 = make24999(r0);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.find;
      r1 = make25000(r0);
      r2 = Reflect.apply(r2, r3, [r1]);
      if (!(r2)) {
        r1 = "other";
        return r1;
      }
      r1 = r2.toLowerCase;
      r3 = Reflect.apply(r1, r2, []);
      r2 = new RegExp("^(flowchart|graph)\\b", "");
      r1 = r2.test;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r2 = r3.startsWith;
        r1 = "sequencediagram";
        r1 = Reflect.apply(r2, r3, [r1]);
        if (!(r1)) {
          r2 = r3.startsWith;
          r1 = "pie";
          r2 = Reflect.apply(r2, r3, [r1]);
          if (!(r2)) {
            r2 = "other";
            return r2;
          }
          return r1;
        }
        r1 = "sequence";
        return r1;
      }
      r1 = "flowchart";
      return r1;
    }, env);
  }

  // F14230 · parseMermaidPie
  function make14230(env) {
    return H.capture(function parseMermaidPie(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r3 = arg1;
              r5 = void 0;
              r9 = void 0;
              r8 = void 0;
              r1 = r3.replace;
              r2 = "\n";
              r0 = new RegExp("\\r\\n?", "g");
              r1 = Reflect.apply(r1, r3, [r0, r2]);
              r0 = r1.split;
              r2 = Reflect.apply(r0, r1, [r2]);
              r1 = r2.map;
              r0 = make25001(r5);
              r2 = Reflect.apply(r1, r2, [r0]);
              r1 = r2.filter;
              r7 = globalThis;
              r0 = H.globalValue("Boolean");
              r11 = Reflect.apply(r1, r2, [r0]);
              r0 = r11.length;
              r3 = 0;
              if (r0 === r3) { block = 456; continue; }
              r1 = r11[0];
              r0 = r1.toLowerCase;
              r2 = Reflect.apply(r0, r1, []);
              r1 = r2.startsWith;
              r0 = "pie";
              r0 = Reflect.apply(r1, r2, [r0]);
              if (r0) { block = 134; continue; }
              r0 = null;
              return r0;
            case 134:
              handler = -1;
              r4 = r11[0];
              r1 = new RegExp("\\bshowdata\\b", "i");
              r0 = r1.test;
              r2 = Reflect.apply(r0, r1, [r4]);
              r1 = new RegExp("\\btitle\\s+(.+)$", "i");
              r0 = r1.exec;
              r4 = Reflect.apply(r0, r1, [r4]);
              r1 = [];
              r6 = r11.slice;
              r0 = 1;
              r11 = Reflect.apply(r6, r11, [r0]);
              r0 = r11;
              r6 = H.begin(r0);
            case 209:
              handler = -1;
              r11 = r0;
              step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
              r11 = r6;
              if (r11 === r5) { block = 386; continue; }
              handler = 379;
              r12 = new RegExp("^\"?([^\":]+)\"?\\s*:\\s*(-?\\d+(?:\\.\\d+)?)", "");
              r11 = r12.exec;
              r11 = Reflect.apply(r11, r12, [r13]);
              r9 = r11;
              if (r11) { block = 258; continue; }
              block = 209; continue;
            case 258:
              handler = 379;
              r12 = H.globalValue("Number");
              r11 = r9;
              r11 = r11[2];
              r13 = Reflect.apply(r12, r5, [r11]);
              r8 = r13;
              r12 = H.globalValue("Number");
              r11 = r12.isFinite;
              r11 = Reflect.apply(r11, r12, [r13]);
              if (!r11) { block = 374; continue; }
              r11 = r8;
              if (r11 <= r3) { block = 374; continue; }
              r12 = r1.push;
              r11 = {label: null, value: null};
              r13 = r9;
              r14 = r13[1];
              r13 = r14.trim;
              r13 = Reflect.apply(r13, r14, []);
              r11.label = r13;
              r13 = r8;
              r11.value = r13;
              r11 = Reflect.apply(r12, r1, [r11]);
              r12 = r1.length;
              r11 = r10[0];
              if (r12 >= r11) { block = 366; continue; }
              block = 209; continue;
            case 366:
              handler = -1;
              r11 = r6;
              H.close(r11, false);
              block = 386; continue;
            case 374:
              handler = 379;
              block = 209; continue;
            case 379:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 386:
              handler = -1;
              r0 = r1.length;
              if (r0 === r3) { block = 452; continue; }
              r0 = null;
              r6 = r4 == r0;
              r3 = void 0;
              if (r6) { block = 428; continue; }
              r4 = r4[1];
              r0 = r4 == r0;
              r3 = void 0;
              if (r0) { block = 428; continue; }
              r0 = r4.trim;
              r3 = Reflect.apply(r0, r4, []);
            case 428:
              handler = -1;
              r0 = {title: null, showData: null, slices: null};
              r0.title = r3;
              r0.showData = r2;
              r0.slices = r1;
              return r0;
            case 452:
              handler = -1;
              r0 = null;
              return r0;
            case 456:
              handler = -1;
              r0 = null;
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

  // F14231 · donutArcPath
  function make14231(env) {
    return H.capture(function donutArcPath(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, step;
      r10 = arg5;
      r12 = arg6;
      r7 = r12 - r10;
      r5 = globalThis;
      r6 = H.globalValue("Math");
      r6 = r6.PI;
      r2 = r7 > r6;
      r0 = 0;
      if (r2) {
        r0 = 1;
      }
      r8 = arg1;
      r7 = arg2;
      r22 = arg3;
      r9 = H.globalValue("Math");
      r6 = r9.cos;
      r6 = Reflect.apply(r6, r9, [r10]);
      r6 = r22 * r6;
      r6 = r8 + r6;
      r11 = [];
      r11[0] = r6;
      r9 = H.globalValue("Math");
      r6 = r9.sin;
      r6 = Reflect.apply(r6, r9, [r10]);
      r6 = r22 * r6;
      r6 = r7 + r6;
      r11[1] = r6;
      r9 = r11;
      r6 = H.begin(r9);
      r11 = r9;
      step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
      r13 = r6;
      r3 = void 0;
      r2 = r13 === r3;
      r21 = void 0;
      if (!(r2)) {
        r21 = r11;
      }
      r20 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r11 = r6;
        r4 = r11 === r3;
        r20 = void 0;
        r2 = r4;
        if (!(r4)) {
          r20 = r9;
          r2 = r4;
        }
      }
      if (!(r2)) {
        H.close(r6, false);
      }
      r9 = H.globalValue("Math");
      r6 = r9.cos;
      r6 = Reflect.apply(r6, r9, [r12]);
      r6 = r22 * r6;
      r6 = r8 + r6;
      r11 = [];
      r11[0] = r6;
      r9 = H.globalValue("Math");
      r6 = r9.sin;
      r6 = Reflect.apply(r6, r9, [r12]);
      r6 = r22 * r6;
      r6 = r7 + r6;
      r11[1] = r6;
      r9 = r11;
      r6 = H.begin(r9);
      r11 = r9;
      step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
      r13 = r6;
      r2 = r13 === r3;
      r19 = void 0;
      if (!(r2)) {
        r19 = r11;
      }
      r18 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r11 = r6;
        r4 = r11 === r3;
        r18 = void 0;
        r2 = r4;
        if (!(r4)) {
          r18 = r9;
          r2 = r4;
        }
      }
      if (!(r2)) {
        H.close(r6, false);
      }
      r17 = arg4;
      r9 = H.globalValue("Math");
      r6 = r9.cos;
      r6 = Reflect.apply(r6, r9, [r12]);
      r6 = r17 * r6;
      r6 = r8 + r6;
      r11 = [];
      r11[0] = r6;
      r9 = H.globalValue("Math");
      r6 = r9.sin;
      r6 = Reflect.apply(r6, r9, [r12]);
      r6 = r17 * r6;
      r6 = r7 + r6;
      r11[1] = r6;
      r9 = r11;
      r6 = H.begin(r9);
      r11 = r9;
      step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
      r12 = r6;
      r2 = r12 === r3;
      r16 = void 0;
      if (!(r2)) {
        r16 = r11;
      }
      r15 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r11 = r6;
        r4 = r11 === r3;
        r15 = void 0;
        r2 = r4;
        if (!(r4)) {
          r15 = r9;
          r2 = r4;
        }
      }
      if (!(r2)) {
        H.close(r6, false);
      }
      r9 = H.globalValue("Math");
      r6 = r9.cos;
      r6 = Reflect.apply(r6, r9, [r10]);
      r6 = r17 * r6;
      r6 = r8 + r6;
      r8 = [];
      r8[0] = r6;
      r9 = H.globalValue("Math");
      r6 = r9.sin;
      r6 = Reflect.apply(r6, r9, [r10]);
      r6 = r17 * r6;
      r6 = r7 + r6;
      r8[1] = r6;
      r7 = r8;
      r6 = H.begin(r7);
      r8 = r7;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r9 = r6;
      r2 = r9 === r3;
      r14 = void 0;
      if (!(r2)) {
        r14 = r8;
      }
      r13 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r4 = r8 === r3;
        r13 = void 0;
        r2 = r4;
        if (!(r4)) {
          r13 = r7;
          r2 = r4;
        }
      }
      if (!(r2)) {
        H.close(r6, false);
      }
      r5 = H.globalValue("HermesInternal");
      r12 = r5.concat;
      r23 = " Z";
      r10 = " ";
      r9 = " 0 ";
      r8 = " A ";
      r37 = " L ";
      r41 = " 1 ";
      r51 = "M ";
      r50 = r21;
      r49 = r10;
      r48 = r20;
      r47 = r8;
      r46 = r22;
      r45 = r10;
      r44 = r22;
      r43 = r9;
      r42 = r0;
      r40 = r19;
      r39 = r10;
      r38 = r18;
      r36 = r16;
      r35 = r10;
      r34 = r15;
      r33 = r8;
      r32 = r17;
      r31 = r10;
      r30 = r17;
      r29 = r9;
      r28 = r0;
      r27 = r9;
      r26 = r14;
      r25 = r10;
      r24 = r13;
      r5 = Reflect.apply(r12, r51, [r50, r49, r48, r47, r46, r45, r44, r43, r42, r41, r40, r39, r38, r37, r36, r35, r34, r33, r32, r31, r30, r29, r28, r27, r26, r25, r24, r23]);
      return r5;
    }, env);
  }

  // F14232 · parseMermaidSequence
  function make14232(env) {
    return H.capture(function parseMermaidSequence(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r19 = void 0;
              r31 = void 0;
              r30 = void 0;
              r29 = void 0;
              r28 = void 0;
              r27 = void 0;
              r26 = void 0;
              r25 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r1 = r3.replace;
              r2 = "\n";
              r0 = new RegExp("\\r\\n?", "g");
              r1 = Reflect.apply(r1, r3, [r0, r2]);
              r0 = r1.split;
              r2 = Reflect.apply(r0, r1, [r2]);
              r1 = r2.map;
              r0 = make25002(r19);
              r2 = Reflect.apply(r1, r2, [r0]);
              r1 = r2.map;
              r0 = make25003(r19);
              r2 = Reflect.apply(r1, r2, [r0]);
              r1 = r2.filter;
              r18 = globalThis;
              r0 = H.globalValue("Boolean");
              r1 = Reflect.apply(r1, r2, [r0]);
              r0 = r1.length;
              r4 = 0;
              if (r0 === r4) { block = 1281; continue; }
              r2 = r1[0];
              r0 = r2.toLowerCase;
              r3 = Reflect.apply(r0, r2, []);
              r2 = r3.startsWith;
              r0 = "sequencediagram";
              r0 = Reflect.apply(r2, r3, [r0]);
              if (r0) { block = 166; continue; }
              r0 = null;
              return r0;
            case 166:
              handler = -1;
              r17 = env;
              r0 = H.scope(env);
              r3 = [];
              r0[0] = r3;
              r2 = [];
              r16 = make25004(r0);
              r6 = H.globalValue("RegExp");
              r10 = r17[3];
              r0 = H.globalValue("HermesInternal");
              r7 = r0.concat;
              r5 = ")(?:\\s+as\\s+(.+))?$";
              r0 = "^(?:participant|actor)\\s+(";
              r40 = Reflect.apply(r7, r0, [r10, r5]);
              r5 = void 0;
              r7 = "i";
              r41 = r5;
              r39 = r7;
              r0 = Reflect.construct(r6, [r40, r39]);
              r15 = H.isObject(r0) ? r0 : r5;
              r6 = H.globalValue("RegExp");
              r0 = H.globalValue("HermesInternal");
              r9 = r0.concat;
              r37 = ")?)\\s*:\\s*(.*)$";
              r39 = "(?:\\s*,\\s*";
              r41 = "^note\\s+(over|left\\s+of|right\\s+of)\\s+(";
              r40 = r10;
              r38 = r10;
              r40 = Reflect.apply(r9, r41, [r40, r39, r38, r37]);
              r5 = void 0;
              r41 = r5;
              r39 = r7;
              r0 = Reflect.construct(r6, [r40, r39]);
              r14 = H.isObject(r0) ? r0 : r5;
              r6 = H.globalValue("RegExp");
              r9 = r17[4];
              r0 = H.globalValue("HermesInternal");
              r8 = r0.concat;
              r37 = ")\\s*:\\s*(.*)$";
              r39 = ")\\s*(-{1,2}(?:>>?|x|\\))|->>|-->)\\s*(";
              r41 = "^(";
              r40 = r9;
              r38 = r9;
              r40 = Reflect.apply(r8, r41, [r40, r39, r38, r37]);
              r5 = void 0;
              r41 = r5;
              r0 = Reflect.construct(r6, [r40]);
              r13 = H.isObject(r0) ? r0 : r5;
              r0 = r1.slice;
              r12 = 1;
              r0 = Reflect.apply(r0, r1, [r12]);
              r11 = r0;
              r5 = H.begin(r11);
              r0 = null;
              r10 = ",";
              r9 = "right";
              r8 = "over";
              r7 = "left";
              r6 = "";
              r1 = "--";
            case 428:
              handler = -1;
              r32 = r11;
              step = H.next(r5); if (step) { r32 = step.value; } else { r5 = r32 = void 0; };
              r33 = r5;
              if (r33 === r19) { block = 1254; continue; }
              handler = 1247;
              r31 = r32;
              r33 = r2.length;
              r32 = r17[2];
              if (r33 >= r32) { block = 1239; continue; }
              r33 = r15.exec;
              r32 = r31;
              r32 = Reflect.apply(r33, r15, [r32]);
              r30 = r32;
              if (r32) { block = 1190; continue; }
              r33 = r14.exec;
              r32 = r31;
              r32 = Reflect.apply(r33, r14, [r32]);
              r29 = r32;
              if (r32) { block = 953; continue; }
              r34 = new RegExp("^(activate|deactivate)\\b", "i");
              r33 = r34.test;
              r32 = r31;
              r32 = Reflect.apply(r33, r34, [r32]);
              if (r32) { block = 948; continue; }
              r34 = new RegExp("^(alt|opt|loop|par|critical|break)\\b\\s*(.*)$", "i");
              r33 = r34.exec;
              r32 = r31;
              r32 = Reflect.apply(r33, r34, [r32]);
              r23 = r32;
              if (r32) { block = 886; continue; }
              r34 = new RegExp("^(else|and)\\b", "i");
              r33 = r34.test;
              r32 = r31;
              r32 = Reflect.apply(r33, r34, [r32]);
              if (r32) { block = 820; continue; }
              r34 = new RegExp("^end\\b", "i");
              r33 = r34.test;
              r32 = r31;
              r32 = Reflect.apply(r33, r34, [r32]);
              if (r32) { block = 795; continue; }
              r33 = r13.exec;
              r32 = r31;
              r32 = Reflect.apply(r33, r13, [r32]);
              r22 = r32;
              if (!r32) { block = 790; continue; }
              r33 = r22;
              r34 = r33[1];
              r32 = r34.trim;
              r32 = Reflect.apply(r32, r34, []);
              r32 = Reflect.apply(r16, r19, [r32]);
              r21 = r32;
              r34 = r33[3];
              r33 = r34.trim;
              r33 = Reflect.apply(r33, r34, []);
              r20 = Reflect.apply(r16, r19, [r33]);
              if (!(r32 >= r4)) { block = 790; continue; }
              r32 = r20;
              if (!(r32 >= r4)) { block = 790; continue; }
              r33 = r2.push;
              r32 = {type: "message", from: null, to: null, text: null, dashed: null};
              r34 = r21;
              r32.from = r34;
              r34 = r20;
              r32.to = r34;
              r34 = r22;
              r36 = r34[4];
              r35 = r36.trim;
              r35 = Reflect.apply(r35, r36, []);
              r32.text = r35;
              r35 = r34[2];
              r34 = r35.startsWith;
              r34 = Reflect.apply(r34, r35, [r1]);
              r32.dashed = r34;
              r32 = Reflect.apply(r33, r2, [r32]);
            case 790:
              handler = 1247;
              block = 428; continue;
            case 795:
              handler = 1247;
              r33 = r2.push;
              r32 = {type: "blockEnd"};
              r32 = Reflect.apply(r33, r2, [r32]);
              block = 428; continue;
            case 820:
              handler = 1247;
              r33 = r2.push;
              r32 = {type: "blockElse", label: null};
              r36 = r31;
              r35 = r36.replace;
              r34 = new RegExp("^(else|and)\\b", "i");
              r35 = Reflect.apply(r35, r36, [r34, r6]);
              r34 = r35.trim;
              r34 = Reflect.apply(r34, r35, []);
              r32.label = r34;
              r32 = Reflect.apply(r33, r2, [r32]);
              block = 428; continue;
            case 886:
              handler = 1247;
              r33 = r2.push;
              r32 = {type: "blockStart", kind: null, label: null};
              r34 = r23;
              r36 = r34[1];
              r35 = r36.toLowerCase;
              r35 = Reflect.apply(r35, r36, []);
              r32.kind = r35;
              r35 = r34[2];
              r34 = r35.trim;
              r34 = Reflect.apply(r34, r35, []);
              r32.label = r34;
              r32 = Reflect.apply(r33, r2, [r32]);
              block = 428; continue;
            case 948:
              handler = 1247;
              block = 428; continue;
            case 953:
              handler = 1247;
              r32 = r29;
              r33 = r32[1];
              r32 = r33.toLowerCase;
              r33 = Reflect.apply(r32, r33, []);
              r28 = r33;
              r32 = r33.startsWith;
              r33 = Reflect.apply(r32, r33, [r7]);
              r32 = r7;
              if (r33) { block = 1013; continue; }
              r34 = r28;
              r33 = r34.startsWith;
              r34 = Reflect.apply(r33, r34, [r9]);
              r33 = r8;
              if (!r34) { block = 1010; continue; }
              r33 = r9;
            case 1010:
              handler = 1247;
              r32 = r33;
            case 1013:
              handler = 1247;
              r27 = r32;
              r32 = r29;
              r33 = r32[2];
              r32 = r33.split;
              r34 = Reflect.apply(r32, r33, [r10]);
              r33 = r34.map;
              r32 = make25005(r19);
              r34 = Reflect.apply(r33, r34, [r32]);
              r33 = r34.filter;
              r32 = H.globalValue("Boolean");
              r32 = Reflect.apply(r33, r34, [r32]);
              r26 = r32;
              r33 = r32[0];
              r25 = Reflect.apply(r16, r19, [r33]);
              r32 = r32.length;
              if (r32 > r12) { block = 1090; continue; }
              r32 = r25;
              block = 1102; continue;
            case 1090:
              handler = 1247;
              r33 = r26;
              r33 = r33[1];
              r32 = Reflect.apply(r16, r19, [r33]);
            case 1102:
              handler = 1247;
              r24 = r32;
              r32 = r25;
              if (!(r32 >= r4)) { block = 1185; continue; }
              r33 = r2.push;
              r32 = {type: "note", from: null, to: null, text: null, placement: null};
              r34 = r25;
              r32.from = r34;
              r34 = r24;
              if (r34 >= r4) { block = 1146; continue; }
              r34 = r25;
              block = 1149; continue;
            case 1146:
              handler = 1247;
              r34 = r24;
            case 1149:
              handler = 1247;
              r32.to = r34;
              r34 = r29;
              r35 = r34[3];
              r34 = r35.trim;
              r34 = Reflect.apply(r34, r35, []);
              r32.text = r34;
              r34 = r27;
              r32.placement = r34;
              r32 = Reflect.apply(r33, r2, [r32]);
            case 1185:
              handler = 1247;
              block = 428; continue;
            case 1190:
              handler = 1247;
              r32 = r30;
              r34 = r32[1];
              r33 = r34.trim;
              r33 = Reflect.apply(r33, r34, []);
              r35 = r32[2];
              r34 = r35 == r0;
              r32 = void 0;
              if (r34) { block = 1228; continue; }
              r34 = r35.trim;
              r32 = Reflect.apply(r34, r35, []);
            case 1228:
              handler = 1247;
              r32 = Reflect.apply(r16, r19, [r33, r32]);
              block = 428; continue;
            case 1239:
              handler = -1;
              r1 = r5;
              H.close(r1, false);
              block = 1254; continue;
            case 1247:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 1254:
              handler = -1;
              r1 = r3.length;
              if (r1 === r4) { block = 1279; continue; }
              r1 = {participants: null, items: null};
              r1.participants = r3;
              r1.items = r2;
              return r1;
            case 1279:
              handler = -1;
              return r0;
            case 1281:
              handler = -1;
              r0 = null;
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

  // F24999
  function make24999(env) {
    return H.capture(function fn24999(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = r5.trim;
      r2 = Reflect.apply(r1, r5, []);
      r1 = r2.startsWith;
      r3 = "%%";
      r1 = Reflect.apply(r1, r2, [r3]);
      r2 = "";
      if (!(r1)) {
        r1 = r5.indexOf;
        r4 = Reflect.apply(r1, r5, [r3]);
        r0 = 0;
        r1 = r5;
        if (!(!(r4 >= r0))) {
          r3 = r5.slice;
          r1 = Reflect.apply(r3, r5, [r0, r4]);
        }
        r2 = r1;
      }
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F25000
  function make25000(env) {
    return H.capture(function fn25000(arg1) {
      const get_length = arg1.length;
      return get_length > 0;
    }, env);
  }

  // F25001
  function make25001(env) {
    return H.capture(function fn25001(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = r5.trim;
      r2 = Reflect.apply(r1, r5, []);
      r1 = r2.startsWith;
      r3 = "%%";
      r1 = Reflect.apply(r1, r2, [r3]);
      r2 = "";
      if (!(r1)) {
        r1 = r5.indexOf;
        r4 = Reflect.apply(r1, r5, [r3]);
        r0 = 0;
        r1 = r5;
        if (!(!(r4 >= r0))) {
          r3 = r5.slice;
          r1 = Reflect.apply(r3, r5, [r0, r4]);
        }
        r2 = r1;
      }
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F25002
  function make25002(env) {
    return H.capture(function fn25002(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = r5.trim;
      r2 = Reflect.apply(r1, r5, []);
      r1 = r2.startsWith;
      r3 = "%%";
      r2 = Reflect.apply(r1, r2, [r3]);
      r1 = "";
      if (!(r2)) {
        r2 = r5.indexOf;
        r4 = Reflect.apply(r2, r5, [r3]);
        r0 = 0;
        r2 = r5;
        if (!(!(r4 >= r0))) {
          r3 = r5.slice;
          r2 = Reflect.apply(r3, r5, [r0, r4]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F25003
  function make25003(env) {
    return H.capture(function fn25003(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F25004 · indexOf
  function make25004(env) {
    return H.capture(function indexOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(null);
      r8 = arg1;
      r2[0] = r8;
      r4 = arg2;
      r3 = env;
      r3 = r3[0];
      r5 = r3.findIndex;
      r2 = make32975(r2);
      r2 = Reflect.apply(r5, r3, [r2]);
      r0 = 0;
      if (!(r2 >= r0)) {
        r5 = r3.length;
        r6 = env.p;
        r1 = r6[1];
        if (!(r5 >= r1)) {
          r6 = r3.push;
          r5 = {id: null, label: null};
          r5.id = r8;
          r1 = null;
          r7 = r4;
          if (!(!(r7 == r1))) {
            r7 = r8;
          }
          r5.label = r7;
          r5 = Reflect.apply(r6, r3, [r5]);
          r5 = r3.length;
          r0 = 1;
          r0 = r5 - r0;
          return r0;
        }
        r0 = -1;
        return r0;
      }
      if (r4) {
        r5 = r3[r2];
        r5 = r5.label;
        if (!(r5)) {
          r3 = r3[r2];
          r3.label = r4;
        }
      }
      return r2;
    }, env);
  }

  // F25005
  function make25005(env) {
    return H.capture(function fn25005(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F32975
  function make32975(env) {
    return H.capture(function fn32975(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  return make2014(void 0);
};
