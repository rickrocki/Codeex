// Metro 2703 · archiveFolderName
module.exports = function(H) {
  // F2704
  function make2704(env) {
    return H.capture(function module2703(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17981(void 0);
      const fn_archiveFolderName = make17983(scope);
      scope[4] = fn_archiveFolderName;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.archiveEntryPath = make17984(scope);
      exports.archiveFolderName = fn_archiveFolderName;
      exports.archiveRequestOf = make17986(void 0);
      exports.archiveToken = make17985(scope);
      exports.selectionSummary = make17982(scope);
      exports.sourceExportText = void 0;
      const fn_sourceExportText = make17987(scope);
      scope[2] = fn_sourceExportText;
      exports.sourceExportText = fn_sourceExportText;
      return void 0;
    }, env);
  }

  // F17981 · validSize
  function make17981(env) {
    return H.capture(function validSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r0 = 0;
      r2 = 0;
      if (!(!(typeof r5 === "number"))) {
        r3 = globalThis;
        r6 = H.globalValue("Number");
        r4 = r6.isFinite;
        r4 = Reflect.apply(r4, r6, [r5]);
        r2 = 0;
        if (r4) {
          r1 = r5 > r0;
          r2 = 0;
          if (r1) {
            r4 = H.globalValue("Math");
            r3 = r4.floor;
            r2 = Reflect.apply(r3, r4, [r5]);
          }
        }
      }
      return r2;
    }, env);
  }

  // F17982 · selectionSummary
  function make17982(env) {
    return H.capture(function selectionSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = arguments[1];
              r3 = void 0;
              if (!(r4 === r3)) { block = 16; continue; }
              r4 = r0[2];
            case 16:
              handler = -1;
              r2 = arg1;
              r12 = void 0;
              r11 = void 0;
              r7 = 0;
              r1 = 0;
              r6 = 0;
              r5 = 0;
              r10 = r2;
              r8 = H.begin(r10);
              r9 = 1;
              r2 = "";
            case 44:
              handler = -1;
              r13 = r10;
              step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
              r14 = r8;
              if (r14 === r3) { block = 154; continue; }
              handler = 147;
              r12 = r13;
              r13 = r13.path;
              if (!(typeof r13 === "string")) { block = 145; continue; }
              r13 = r12;
              r14 = r13.path;
              r13 = r14.trim;
              r13 = Reflect.apply(r13, r14, []);
              if (r13 === r2) { block = 145; continue; }
              r13 = r1;
              r1 = r13 + r9;
              r14 = r0[3];
              r13 = r12;
              r13 = r13.size;
              r13 = Reflect.apply(r14, r3, [r13]);
              r11 = r13;
              if (!(r13 > r7)) { block = 143; continue; }
              r14 = r6;
              r13 = r11;
              r6 = r14 + r13;
              r13 = r5;
              r5 = r13 + r9;
            case 143:
              handler = 147;
              block = 44; continue;
            case 145:
              handler = 147;
              block = 44; continue;
            case 147:
              handler = -1;
              r2 = caught;
              H.close(r8, true);
              throw r2;
            case 154:
              handler = -1;
              r2 = r0[0];
              r0 = r0[1];
              r0 = r0[3];
              r0 = Reflect.apply(r2, r3, [r0]);
              r2 = r0.formatDeliverableSize;
              r0 = r6;
              r2 = Reflect.apply(r2, r3, [r0]);
              r0 = r1;
              if (r0 === r7) { block = 326; continue; }
              r0 = r5;
              if (r0 === r7) { block = 278; continue; }
              r8 = r5;
              r0 = r1;
              r7 = "outname.summaryPartial";
              if (!(r8 === r0)) { block = 220; continue; }
              r7 = "outname.summary";
            case 220:
              handler = -1;
              r0 = {count: null, bytes: null, sized: null, sizeLabel: null, label: null};
              r8 = r1;
              r0.count = r8;
              r0.bytes = r6;
              r6 = r5;
              r0.sized = r6;
              r0.sizeLabel = r2;
              r6 = {count: null, size: null};
              r6.count = r8;
              r6.size = r2;
              r6 = Reflect.apply(r4, r3, [r7, r6]);
              r0.label = r6;
              return r0;
            case 278:
              handler = -1;
              r0 = {count: null, bytes: 0, sized: null, sizeLabel: null, label: null};
              r0.count = r1;
              r0.sized = r5;
              r0.sizeLabel = r2;
              r2 = {count: null};
              r2.count = r1;
              r1 = "outname.summaryNoSize";
              r1 = Reflect.apply(r4, r3, [r1, r2]);
              r0.label = r1;
              return r0;
            case 326:
              handler = -1;
              r0 = {count: 0, bytes: 0, sized: 0, sizeLabel: "", label: ""};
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

  // F17983 · archiveFolderName
  function make17983(env) {
    return H.capture(function archiveFolderName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arguments[1];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r3 = env;
        r6 = r3[2];
      }
      r3 = arg1;
      r0 = 0;
      r4 = 0;
      if (!(!(typeof r3 === "number"))) {
        r5 = globalThis;
        r7 = H.globalValue("Number");
        r5 = r7.isInteger;
        r5 = Reflect.apply(r5, r7, [r3]);
        r4 = 0;
        if (r5) {
          r2 = r3 > r0;
          r4 = 0;
          if (r2) {
            r4 = r3;
          }
        }
      }
      if (!(r4 > r0)) {
        r3 = "outname.archiveFolderUnknown";
        r3 = Reflect.apply(r6, r1, [r3]);
      } else {
        r5 = {turn: null};
        r5.turn = r4;
        r4 = "outname.archiveFolder";
        r3 = Reflect.apply(r6, r1, [r4, r5]);
      }
      return r3;
    }, env);
  }

  // F17984 · archiveEntryPath
  function make17984(env) {
    return H.capture(function archiveEntryPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arguments[1];
            r1 = void 0;
            if (!(r6 === r1)) { block = 16; continue; }
            r6 = r4[2];
          case 16:
            r3 = arg1;
            r5 = r3.name;
            if (!(typeof r5 === "string")) { block = 54; continue; }
            r7 = r3.name;
            r5 = r7.trim;
            r7 = Reflect.apply(r5, r7, []);
            r5 = "";
            if (!(r7 === r5)) { block = 138; continue; }
          case 54:
            r9 = r3.path;
            r5 = globalThis;
            r10 = H.globalValue("Math");
            r8 = r10.max;
            r7 = r9.lastIndexOf;
            r5 = "/";
            r7 = Reflect.apply(r7, r9, [r5]);
            r11 = r9.lastIndexOf;
            r5 = "\\";
            r5 = Reflect.apply(r11, r9, [r5]);
            r5 = Reflect.apply(r8, r10, [r7, r5]);
            r0 = 0;
            r8 = r9;
            if (!(r5 >= r0)) { block = 136; continue; }
            r7 = r9.slice;
            r0 = 1;
            r5 = r5 + r0;
            r8 = Reflect.apply(r7, r9, [r5]);
          case 136:
            block = 152; continue;
          case 138:
            r7 = r3.name;
            r5 = r7.trim;
            r8 = Reflect.apply(r5, r7, []);
          case 152:
            r7 = r8.split;
            r5 = new RegExp("[/\\\\]", "u");
            r7 = Reflect.apply(r7, r8, [r5]);
            r5 = r7.pop;
            r10 = Reflect.apply(r5, r7, []);
            r2 = null;
            if (!(r10 == r2)) { block = 196; continue; }
            r10 = "";
          case 196:
            r9 = "";
            if (r10 === r9) { block = 332; continue; }
            r7 = r3.turn;
            r11 = r6;
            if (!(r6 === r1)) { block = 223; continue; }
            r11 = r4[2];
          case 223:
            r0 = 0;
            r5 = 0;
            if (!(typeof r7 === "number")) { block = 271; continue; }
            r8 = globalThis;
            r12 = H.globalValue("Number");
            r8 = r12.isInteger;
            r8 = Reflect.apply(r8, r12, [r7]);
            r5 = 0;
            if (!r8) { block = 271; continue; }
            r2 = r7 > r0;
            r5 = 0;
            if (!r2) { block = 271; continue; }
            r5 = r7;
          case 271:
            if (r5 > r0) { block = 286; continue; }
            r7 = "outname.archiveFolderUnknown";
            r8 = Reflect.apply(r11, r1, [r7]);
            block = 306; continue;
          case 286:
            r7 = {turn: null};
            r7.turn = r5;
            r5 = "outname.archiveFolder";
            r8 = Reflect.apply(r11, r1, [r5, r7]);
          case 306:
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "/";
            r5 = Reflect.apply(r7, r9, [r8, r5, r10]);
            return r5;
          case 332:
            r3 = r3.turn;
            if (!(r6 === r1)) { block = 345; continue; }
            r6 = r4[2];
          case 345:
            r0 = 0;
            r4 = 0;
            if (!(typeof r3 === "number")) { block = 393; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isInteger;
            r5 = Reflect.apply(r5, r7, [r3]);
            r4 = 0;
            if (!r5) { block = 393; continue; }
            r2 = r3 > r0;
            r4 = 0;
            if (!r2) { block = 393; continue; }
            r4 = r3;
          case 393:
            if (r4 > r0) { block = 408; continue; }
            r3 = "outname.archiveFolderUnknown";
            r3 = Reflect.apply(r6, r1, [r3]);
            block = 428; continue;
          case 408:
            r5 = {turn: null};
            r5.turn = r4;
            r4 = "outname.archiveFolder";
            r3 = Reflect.apply(r6, r1, [r4, r5]);
          case 428:
            return r3;
        }
      }
    }, env);
  }

  // F17985 · archiveToken
  function make17985(env) {
    return H.capture(function archiveToken(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r7 = arguments[1];
              r6 = void 0;
              if (!(r7 === r6)) { block = 16; continue; }
              r7 = r8[2];
            case 16:
              handler = -1;
              r0 = arg1;
              r5 = void 0;
              r4 = [];
              r3 = {};
              r2 = r0;
              r1 = H.begin(r2);
              r0 = "";
            case 37:
              handler = -1;
              r9 = r2;
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r10 = r1;
              if (r10 === r6) { block = 164; continue; }
              handler = 157;
              r5 = r9;
              r9 = r9.path;
              if (!(typeof r9 === "string")) { block = 155; continue; }
              r9 = r5;
              r10 = r9.path;
              r9 = r10.trim;
              r9 = Reflect.apply(r9, r10, []);
              if (r9 === r0) { block = 155; continue; }
              r10 = r4.includes;
              r9 = r5;
              r9 = r9.path;
              r9 = Reflect.apply(r10, r4, [r9]);
              if (r9) { block = 153; continue; }
              r11 = r4.push;
              r9 = r5;
              r10 = r9.path;
              r10 = Reflect.apply(r11, r4, [r10]);
              r10 = r9.path;
              r11 = r8[4];
              r9 = r9.turn;
              r9 = Reflect.apply(r11, r6, [r9, r7]);
              r3[r10] = r9;
              block = 37; continue;
            case 153:
              handler = 157;
              block = 37; continue;
            case 155:
              handler = 157;
              block = 37; continue;
            case 157:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 164:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.stringify;
              r0 = {paths: null, folders: null};
              r0.paths = r4;
              r0.folders = r3;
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

  // F17986 · archiveRequestOf
  function make17986(env) {
    return H.capture(function archiveRequestOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = void 0;
              r2 = void 0;
              r9 = void 0;
              r8 = void 0;
              handler = 437;
              r5 = arg2;
              r6 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r2 = Reflect.apply(r3, r4, [r5]);
              handler = -1;
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r3 = r2;
              r4 = Reflect.apply(r4, r5, [r3]);
              r3 = r2;
              if (r4) { block = 396; continue; }
              if (!(typeof r3 === "object")) { block = 366; continue; }
              r4 = r2;
              r10 = null;
              if (r4 === r10) { block = 366; continue; }
              r7 = H.globalValue("Array");
              r5 = r7.isArray;
              r4 = r2.paths;
              r4 = Reflect.apply(r5, r7, [r4]);
              if (r4) { block = 111; continue; }
              r5 = [];
              block = 132; continue;
            case 111:
              handler = -1;
              r11 = r2.paths;
              r7 = r11.filter;
              r4 = make28493(r0);
              r5 = Reflect.apply(r7, r11, [r4]);
            case 132:
              handler = -1;
              r4 = {};
              r7 = r2.folders;
              if (!(typeof r7 === "object")) { block = 342; continue; }
              r7 = r2.folders;
              if (r7 === r10) { block = 342; continue; }
              r11 = H.globalValue("Array");
              r10 = r11.isArray;
              r7 = r2.folders;
              r7 = Reflect.apply(r10, r11, [r7]);
              if (r7) { block = 342; continue; }
              r7 = H.globalValue("Object");
              r6 = r7.entries;
              r2 = r2.folders;
              r2 = Reflect.apply(r6, r7, [r2]);
              r7 = r2;
              r6 = H.begin(r7);
              r2 = "";
            case 221:
              handler = -1;
              r10 = r7;
              step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
              r10 = r6;
              if (r10 === r0) { block = 342; continue; }
              handler = 335;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r0;
              r12 = void 0;
              if (r11) { block = 263; continue; }
              r12 = r14;
            case 263:
              handler = 335;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 296; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r0;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 296; continue; }
              r12 = r14;
              r11 = r13;
            case 296:
              handler = 335;
              r8 = r12;
              if (r11) { block = 305; continue; }
              H.close(r10, false);
            case 305:
              handler = 335;
              r10 = r8;
              if (!(typeof r10 === "string")) { block = 333; continue; }
              r10 = r8;
              if (r10 === r2) { block = 333; continue; }
              r11 = r9;
              r10 = r8;
              r4[r11] = r10;
            case 333:
              handler = 335;
              block = 221; continue;
            case 335:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 342:
              handler = -1;
              r2 = {sessionId: null, paths: null, folders: null};
              r2.sessionId = r1;
              r2.paths = r5;
              r2.folders = r4;
              return r2;
            case 366:
              handler = -1;
              r2 = {sessionId: null, paths: null, folders: null};
              r2.sessionId = r1;
              r4 = [];
              r2.paths = r4;
              r4 = {};
              r2.folders = r4;
              return r2;
            case 396:
              handler = -1;
              r2 = r3.filter;
              r0 = make28492(r0);
              r2 = Reflect.apply(r2, r3, [r0]);
              r0 = {sessionId: null, paths: null, folders: null};
              r0.sessionId = r1;
              r0.paths = r2;
              r2 = {};
              r0.folders = r2;
              return r0;
            case 437:
              handler = -1;
              r0 = caught;
              r0 = {sessionId: null, paths: null, folders: null};
              r0.sessionId = r1;
              r1 = [];
              r0.paths = r1;
              r1 = {};
              r0.folders = r1;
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

  // F17987 · sourceExportText
  function make17987(env) {
    return H.capture(function sourceExportText(arg1, arg2) {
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

  // F28492
  function make28492(env) {
    return H.capture(function fn28492(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F28493
  function make28493(env) {
    return H.capture(function fn28493(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  return make2704(void 0);
};
