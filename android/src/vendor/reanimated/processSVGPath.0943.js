// Metro 943 · processSVGPath
module.exports = function(H) {
  // F944
  function make944(env) {
    return H.capture(function module943(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make7482(scope);
      scope[4] = make7483(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ERROR_MESSAGES = void 0;
      exports.processSVGPath = void 0;
      const value2 = {invalidSVGPathCommand: null, invalidSVGPathStart: null};
      value2.invalidSVGPathCommand = make7484(void 0);
      value2.invalidSVGPathStart = make7485(void 0);
      exports.ERROR_MESSAGES = value2;
      scope[2] = value2;
      exports.processSVGPath = make7486(scope);
      const value3 = {M: null, L: null, Q: null, C: null, A: null, Z: null};
      value3.M = make7487(void 0);
      value3.L = make7488(scope);
      value3.Q = make7489(scope);
      value3.C = make7490(void 0);
      value3.A = make7491(scope);
      value3.Z = make7492(void 0);
      scope[5] = value3;
      return void 0;
    }, env);
  }

  // F7482 · normalizePath
  function make7482(env) {
    return H.capture(function normalizePath(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r21 = env;
              r13 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r1 = r21[4];
              r12 = 0;
              r0 = arg1;
              r1 = Reflect.apply(r1, r12, [r0]);
              r0 = [];
              r11 = {curX: 0, curY: 0, startX: 0, startY: 0, lastCubicCtrlX: 0, lastCubicCtrlY: 0, lastQuadCtrlX: 0, lastQuadCtrlY: 0};
              r10 = r1;
              r2 = H.begin(r10);
              r9 = "Q";
              r8 = "C";
              r7 = "L";
              r6 = "V";
              r5 = "H";
              r4 = "T";
              r3 = 1;
              r1 = "S";
            case 86:
              handler = -1;
              r22 = r10;
              step = H.next(r2); if (step) { r24 = step.value; } else { r2 = r24 = void 0; };
              r22 = r2;
              if (r22 === r13) { block = 707; continue; }
              handler = 700;
              r22 = r24[0];
              r20 = r22;
              r23 = r24.slice;
              r29 = Reflect.apply(r23, r24, [r3]);
              r23 = [];
              r30 = r23;
              r28 = 0;
              r24 = H.append(r30, r29, r28);
              r19 = r23;
              if (r22 === r1) { block = 324; continue; }
              r22 = r20;
              if (!(r22 === r4)) { block = 506; continue; }
              r23 = r21[0];
              r22 = r21[1];
              r22 = r22[0];
              r22 = Reflect.apply(r23, r13, [r22]);
              r26 = r22.reflectControlPoint;
              r30 = r11.curX;
              r29 = r11.curY;
              r28 = r11.lastQuadCtrlX;
              r27 = r11.lastQuadCtrlY;
              r31 = void 0;
              r23 = Reflect.apply(r26, r31, [r30, r29, r28, r27]);
              r25 = r23;
              r22 = H.begin(r25);
              r23 = r25;
              step = H.next(r22); if (step) { r26 = step.value; } else { r22 = r26 = void 0; };
              r23 = r22;
              r23 = r23 === r13;
              r24 = void 0;
              if (r23) { block = 234; continue; }
              r24 = r26;
            case 234:
              handler = 700;
              r16 = r24;
              r24 = void 0;
              if (r23) { block = 267; continue; }
              step = H.next(r22); if (step) { r26 = step.value; } else { r22 = r26 = void 0; };
              r25 = r22;
              r25 = r25 === r13;
              r24 = void 0;
              r23 = r25;
              if (r25) { block = 267; continue; }
              r24 = r26;
              r23 = r25;
            case 267:
              handler = 700;
              r15 = r24;
              if (r23) { block = 276; continue; }
              H.close(r22, false);
            case 276:
              handler = 700;
              r20 = r9;
              r23 = r16;
              r22 = [];
              r22[0] = r23;
              r23 = r15;
              r22[1] = r23;
              r23 = r19;
              r24 = r23[0];
              r22[2] = r24;
              r23 = r23[1];
              r22[3] = r23;
              r19 = r22;
              block = 506; continue;
            case 324:
              handler = 700;
              r23 = r21[0];
              r22 = r21[1];
              r22 = r22[0];
              r22 = Reflect.apply(r23, r13, [r22]);
              r26 = r22.reflectControlPoint;
              r30 = r11.curX;
              r29 = r11.curY;
              r28 = r11.lastCubicCtrlX;
              r27 = r11.lastCubicCtrlY;
              r31 = void 0;
              r23 = Reflect.apply(r26, r31, [r30, r29, r28, r27]);
              r25 = r23;
              r22 = H.begin(r25);
              r23 = r25;
              step = H.next(r22); if (step) { r26 = step.value; } else { r22 = r26 = void 0; };
              r23 = r22;
              r23 = r23 === r13;
              r24 = void 0;
              if (r23) { block = 405; continue; }
              r24 = r26;
            case 405:
              handler = 700;
              r18 = r24;
              r24 = void 0;
              if (r23) { block = 438; continue; }
              step = H.next(r22); if (step) { r26 = step.value; } else { r22 = r26 = void 0; };
              r25 = r22;
              r25 = r25 === r13;
              r24 = void 0;
              r23 = r25;
              if (r25) { block = 438; continue; }
              r24 = r26;
              r23 = r25;
            case 438:
              handler = 700;
              r17 = r24;
              if (r23) { block = 447; continue; }
              H.close(r22, false);
            case 447:
              handler = 700;
              r20 = r8;
              r23 = r18;
              r22 = [];
              r22[0] = r23;
              r23 = r17;
              r22[1] = r23;
              r23 = r19;
              r24 = r23[0];
              r22[2] = r24;
              r24 = r23[1];
              r22[3] = r24;
              r24 = r23[2];
              r22[4] = r24;
              r23 = r23[3];
              r22[5] = r23;
              r19 = r22;
            case 506:
              handler = 700;
              r22 = r20;
              if (!(r22 === r5)) { block = 544; continue; }
              r20 = r7;
              r22 = r19;
              r23 = r22[0];
              r22 = [];
              r22[0] = r23;
              r23 = r11.curY;
              r22[1] = r23;
              r19 = r22;
            case 544:
              handler = 700;
              r22 = r20;
              if (!(r22 === r6)) { block = 582; continue; }
              r20 = r7;
              r23 = r11.curX;
              r22 = [];
              r22[0] = r23;
              r23 = r19;
              r23 = r23[0];
              r22[1] = r23;
              r19 = r22;
            case 582:
              handler = 700;
              r25 = r21[5];
              r22 = r20;
              r24 = r25[r22];
              r23 = r19;
              r29 = Reflect.apply(r24, r25, [r11, r23]);
              r24 = r0.push;
              r23 = [];
              r30 = r23;
              r28 = 0;
              r25 = H.append(r30, r29, r28);
              r30 = r24;
              r29 = r23;
              r28 = r0;
              r23 = Reflect.apply(r30, r28, r29);
              r14 = r22 === r9;
              if (r22 === r8) { block = 665; continue; }
              r22 = r11.curX;
              r11.lastCubicCtrlX = r22;
              r22 = r11.curY;
              r11.lastCubicCtrlY = r22;
            case 665:
              handler = 700;
              r22 = r14;
              if (r22) { block = 695; continue; }
              r22 = r11.curX;
              r11.lastQuadCtrlX = r22;
              r22 = r11.curY;
              r11.lastQuadCtrlY = r22;
            case 695:
              handler = 700;
              block = 86; continue;
            case 700:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 707:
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

  // F7483 · absolutizePath
  function make7483(env) {
    return H.capture(function absolutizePath(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = 0;
      scope[1] = 0;
      scope[2] = 0;
      scope[3] = 0;
      const get_map = arg1.map;
      const value = make21040(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F7484 · invalidSVGPathCommand
  function make7484(env) {
    return H.capture(function invalidSVGPathCommand(arg1, arg2) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_JSON2 = H.globalValue("JSON");
      const get_stringify2 = global_JSON2.stringify;
      const value2 = Reflect.apply(get_stringify2, global_JSON2, [arg2]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid SVG Path command: ", [value, " ", value2]);
    }, env);
  }

  // F7485 · invalidSVGPathStart
  function make7485(env) {
    return H.capture(function invalidSVGPathStart(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid SVG Path: Path must start with \"M\" or \"m\", but found \"", [arg1, "\""]);
    }, env);
  }

  // F7486 · processSVGPath
  function make7486(env) {
    return H.capture(function processSVGPath(arg1) {
      "use strict";
      const scope = H.scope(env);
      const value = [];
      scope[0] = value;
      const get_replace = arg1.replace;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_SEGMENT_PATTERN = value5.SEGMENT_PATTERN;
      const value6 = make21039(scope);
      Reflect.apply(get_replace, arg1, [get_SEGMENT_PATTERN, value6]);
      const value7 = env[3];
      const value8 = Reflect.apply(value7, 0, [value]);
      const get_flatMap = value8.flatMap;
      const value9 = make21041(void 0);
      const value10 = Reflect.apply(get_flatMap, value8, [value9]);
      const get_join = value10.join;
      return Reflect.apply(get_join, value10, [" "]);
    }, env);
  }

  // F7487 · M
  function make7487(env) {
    return H.capture(function M(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg2;
      r4 = H.begin(r6);
      r3 = r6;
      step = H.next(r4); if (step) { r3 = step.value; } else { r4 = r3 = void 0; };
      r5 = r4;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r3;
      }
      r3 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r7 = r4;
        r2 = r7 === r1;
        r3 = void 0;
        r0 = r2;
        if (!(r2)) {
          r3 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r4, false);
      }
      r4 = arg1;
      r4.startX = r5;
      r4.curX = r5;
      r4.startY = r3;
      r4.curY = r3;
      r4 = ["M"];
      r4[1] = r5;
      r4[2] = r3;
      r3 = [];
      r3[0] = r4;
      return r3;
    }, env);
  }

  // F7488 · L
  function make7488(env) {
    return H.capture(function L(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r5 = arg2;
      r4 = H.begin(r5);
      r6 = r5;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r2 = void 0;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r8 = r4;
        r3 = r8 === r2;
        r6 = void 0;
        r1 = r3;
        if (!(r3)) {
          r6 = r5;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = env;
      r5 = arg1;
      r8 = r4[0];
      r4 = r4[1];
      r4 = r4[0];
      r4 = Reflect.apply(r8, r2, [r4]);
      r9 = r4.lineToCubic;
      r13 = r5.curX;
      r12 = r5.curY;
      r14 = void 0;
      r11 = r7;
      r10 = r6;
      r12 = Reflect.apply(r9, r14, [r13, r12, r11, r10]);
      r5.curX = r7;
      r5.curY = r6;
      r5 = ["C"];
      r11 = 1;
      r13 = r5;
      r0 = H.append(r13, r12, r11);
      r4 = [];
      r4[0] = r5;
      return r4;
    }, env);
  }

  // F7489 · Q
  function make7489(env) {
    return H.capture(function Q(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r5 = arg2;
      r4 = H.begin(r5);
      r6 = r5;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r2 = void 0;
      r1 = r7 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r6;
      }
      r8 = void 0;
      if (!(r1)) {
        r6 = r5;
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r7 = r4;
        r3 = r7 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r6;
          r1 = r3;
        }
      }
      r7 = void 0;
      if (!(r1)) {
        r6 = r5;
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r10 = r4;
        r3 = r10 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r6;
          r1 = r3;
        }
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r10 = r4;
        r3 = r10 === r2;
        r6 = void 0;
        r1 = r3;
        if (!(r3)) {
          r6 = r5;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = env;
      r5 = arg1;
      r10 = r4[0];
      r4 = r4[1];
      r4 = r4[0];
      r4 = Reflect.apply(r10, r2, [r4]);
      r11 = r4.quadraticToCubic;
      r17 = r5.curX;
      r16 = r5.curY;
      r18 = void 0;
      r15 = r9;
      r14 = r8;
      r13 = r7;
      r12 = r6;
      r16 = Reflect.apply(r11, r18, [r17, r16, r15, r14, r13, r12]);
      r5.lastQuadCtrlX = r9;
      r5.lastQuadCtrlY = r8;
      r5.curX = r7;
      r5.curY = r6;
      r5 = ["C"];
      r15 = 1;
      r17 = r5;
      r0 = H.append(r17, r16, r15);
      r4 = [];
      r4[0] = r5;
      return r4;
    }, env);
  }

  // F7490 · C
  function make7490(env) {
    return H.capture(function C(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r4 = arg2;
      r10 = r4;
      r5 = H.begin(r10);
      r6 = r10;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r6 = r5;
      r2 = void 0;
      r1 = r6 === r2;
      if (!(r1)) {
        r6 = r10;
        step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
        r6 = r5;
        r1 = r6 === r2;
      }
      r9 = void 0;
      if (!(r1)) {
        r6 = r10;
        step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
        r7 = r5;
        r3 = r7 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r6;
          r1 = r3;
        }
      }
      r8 = void 0;
      if (!(r1)) {
        r6 = r10;
        step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
        r7 = r5;
        r3 = r7 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r6;
          r1 = r3;
        }
      }
      r7 = void 0;
      if (!(r1)) {
        r6 = r10;
        step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
        r11 = r5;
        r3 = r11 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r6;
          r1 = r3;
        }
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r11 = r5;
        r3 = r11 === r2;
        r6 = void 0;
        r1 = r3;
        if (!(r3)) {
          r6 = r10;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = arg1;
      r5.lastCubicCtrlX = r9;
      r5.lastCubicCtrlY = r8;
      r5.curX = r7;
      r5.curY = r6;
      r5 = ["C"];
      r12 = 1;
      r14 = r5;
      r13 = r4;
      r0 = H.append(r14, r13, r12);
      r4 = [];
      r4[0] = r5;
      return r4;
    }, env);
  }

  // F7491 · A
  function make7491(env) {
    return H.capture(function A(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r4 = env;
      r3 = arg1;
      r2 = arg2;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[0];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r12 = r4.arcToCubic;
      r21 = r3.curX;
      r20 = r3.curY;
      r19 = r2[0];
      r18 = r2[1];
      r17 = r2[2];
      r16 = r2[3];
      r15 = r2[4];
      r14 = r2[5];
      r13 = r2[6];
      r22 = void 0;
      r4 = Reflect.apply(r12, r22, [r21, r20, r19, r18, r17, r16, r15, r14, r13]);
      r2 = r4.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = r4.length;
        r0 = 1;
        r0 = r2 - r0;
        r2 = r4[r0];
        r5 = r2[2];
        r3.lastCubicCtrlX = r5;
        r5 = r2[3];
        r3.lastCubicCtrlY = r5;
        r5 = r2[4];
        r3.curX = r5;
        r2 = r2[5];
        r3.curY = r2;
        r3 = r4.map;
        r2 = make21042(r1);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      r2 = [];
      return r2;
    }, env);
  }

  // F7492 · Z
  function make7492(env) {
    return H.capture(function Z(arg1) {
      "use strict";
      const get_startX = arg1.startX;
      arg1.curX = get_startX;
      const get_startY = arg1.startY;
      arg1.curY = get_startY;
      const value = [];
      const value2 = ["Z"];
      value[0] = value2;
      return value;
    }, env);
  }

  // F21039
  function make21039(env) {
    return H.capture(function fn21039(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg3;
            r7 = r8.match;
            r6 = env.p;
            r13 = r6[0];
            r11 = r6[1];
            r5 = r11[0];
            r3 = void 0;
            r5 = Reflect.apply(r13, r3, [r5]);
            r5 = r5.NUMBER_PATTERN;
            r8 = Reflect.apply(r7, r8, [r5]);
            if (r8) { block = 51; continue; }
            r14 = [];
            block = 69; continue;
          case 51:
            r7 = r8.map;
            r5 = globalThis;
            r5 = H.globalValue("Number");
            r14 = Reflect.apply(r7, r8, [r5]);
          case 69:
            r5 = env;
            r9 = arg2;
            r10 = r5[0];
            r5 = r9.toLowerCase;
            r15 = Reflect.apply(r5, r9, []);
            r5 = r10.length;
            r2 = 0;
            if (!(r5 === r2)) { block = 110; continue; }
            r5 = "m";
            if (!(r15 === r5)) { block = 518; continue; }
          case 110:
            r12 = "m";
            r1 = 1;
            r8 = 0;
            r7 = r15;
            r5 = r9;
            if (!(r15 === r12)) { block = 280; continue; }
            r17 = r14.length;
            r16 = r11[0];
            r16 = Reflect.apply(r13, r3, [r16]);
            r16 = r16.PATH_COMMAND_LENGTHS;
            r16 = r16.m;
            r4 = r17 > r16;
            r8 = 0;
            r7 = r15;
            r5 = r9;
            if (!r4) { block = 280; continue; }
            r16 = r10.push;
            r15 = [];
            r15[0] = r9;
            r18 = r14.slice;
            r17 = r11[0];
            r17 = Reflect.apply(r13, r3, [r17]);
            r17 = r17.PATH_COMMAND_LENGTHS;
            r17 = r17.m;
            r22 = Reflect.apply(r18, r14, [r2, r17]);
            r23 = r15;
            r21 = r1;
            r0 = H.append(r23, r22, r21);
            r15 = Reflect.apply(r16, r10, [r15]);
            r11 = r11[0];
            r11 = Reflect.apply(r13, r3, [r11]);
            r11 = r11.PATH_COMMAND_LENGTHS;
            r11 = r11.m;
            r13 = r2 + r11;
            r11 = "L";
            if (!(r9 === r12)) { block = 270; continue; }
            r11 = "l";
          case 270:
            r7 = "l";
            r5 = r11;
            r8 = r13;
          case 280:
            r11 = r14.length;
            r0 = r11 - r8;
            r16 = r6[0];
            r15 = r6[1];
            r11 = r15[0];
            r11 = Reflect.apply(r16, r3, [r11]);
            r11 = r11.PATH_COMMAND_LENGTHS;
            r17 = r11[r7];
            r13 = r8;
            r11 = r7;
            r12 = r5;
            if (r0 < r17) { block = 445; continue; }
            r18 = r10.push;
            r17 = [];
            r17[0] = r12;
            r20 = r14.slice;
            r19 = r15[0];
            r19 = Reflect.apply(r16, r3, [r19]);
            r19 = r19.PATH_COMMAND_LENGTHS;
            r19 = r19[r11];
            r19 = r13 + r19;
            r22 = Reflect.apply(r20, r14, [r13, r19]);
            r23 = r17;
            r21 = r1;
            r0 = H.append(r23, r22, r21);
            r17 = Reflect.apply(r18, r10, [r17]);
            r15 = r15[0];
            r15 = Reflect.apply(r16, r3, [r15]);
            r15 = r15.PATH_COMMAND_LENGTHS;
            r15 = r15[r11];
            r15 = r13 + r15;
            r16 = r14.length;
            r0 = r16 - r15;
            r8 = r15;
            r7 = r11;
            r5 = r12;
            if (!(r0 === r2)) { block = 280; continue; }
            r5 = "";
            return r5;
          case 445:
            r5 = globalThis;
            r8 = H.globalValue("Error");
            r11 = r6[2];
            r10 = r11.invalidSVGPathCommand;
            r7 = r14.slice;
            r7 = Reflect.apply(r7, r14, [r13]);
            r10 = Reflect.apply(r10, r11, [r12, r7]);
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "[Reanimated] ";
            r23 = Reflect.apply(r7, r5, [r10]);
            r7 = void 0;
            r24 = r7;
            r5 = Reflect.construct(r8, [r23]);
            r5 = H.isObject(r5) ? r5 : r7;
            throw r5;
          case 518:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r8 = r6[2];
            r6 = r8.invalidSVGPathStart;
            r8 = Reflect.apply(r6, r8, [r9]);
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "[Reanimated] ";
            r23 = Reflect.apply(r6, r5, [r8]);
            r6 = void 0;
            r24 = r6;
            r5 = Reflect.construct(r7, [r23]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
        }
      }
    }, env);
  }

  // F21040
  function make21040(env) {
    return H.capture(function fn21040(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r6 = arg1;
            r5 = r6[0];
            r7 = r5.toUpperCase;
            r7 = Reflect.apply(r7, r5, []);
            r4 = r5 != r7;
            r5 = r6.slice;
            r3 = 1;
            r6 = Reflect.apply(r5, r6, [r3]);
            if (!r4) { block = 219; continue; }
            r5 = "A";
            if (r7 === r5) { block = 181; continue; }
            r5 = "V";
            if (r7 === r5) { block = 161; continue; }
            r5 = "H";
            if (r7 === r5) { block = 141; continue; }
            r5 = r6.length;
            r0 = 0;
            r4 = r0 < r5;
            r1 = 2;
            if (!r4) { block = 219; continue; }
          case 90:
            r9 = r6[r0];
            r5 = r8[0];
            r5 = r9 + r5;
            r6[r0] = r5;
            r2 = r0 + r3;
            r9 = r6[r2];
            r5 = r8[1];
            r5 = r9 + r5;
            r6[r2] = r5;
            r0 = r0 + r1;
            r5 = r6.length;
            if (r0 < r5) { block = 90; continue; }
            block = 219; continue;
          case 141:
            r9 = r6[0];
            r5 = r8[0];
            r5 = r9 + r5;
            r1 = 0;
            r6[r1] = r5;
            block = 219; continue;
          case 161:
            r9 = r6[0];
            r5 = r8[1];
            r5 = r9 + r5;
            r1 = 0;
            r6[r1] = r5;
            block = 219; continue;
          case 181:
            r9 = r6[5];
            r5 = r8[0];
            r5 = r9 + r5;
            r1 = 5;
            r6[r1] = r5;
            r9 = r6[6];
            r5 = r8[1];
            r5 = r9 + r5;
            r1 = 6;
            r6[r1] = r5;
          case 219:
            r5 = "Z";
            if (r5 === r7) { block = 352; continue; }
            r5 = "H";
            if (r5 === r7) { block = 342; continue; }
            r5 = "V";
            if (r5 === r7) { block = 332; continue; }
            r5 = "M";
            if (r5 === r7) { block = 302; continue; }
            r5 = r6.length;
            r1 = 2;
            if (!(r5 >= r1)) { block = 368; continue; }
            r5 = r6.length;
            r1 = r5 - r1;
            r5 = r6[r1];
            r8[0] = r5;
            r5 = r6.length;
            r1 = r5 - r3;
            r5 = r6[r1];
            r8[1] = r5;
            block = 368; continue;
          case 302:
            r5 = r6[0];
            r8[0] = r5;
            r5 = r6[1];
            r8[1] = r5;
            r9 = r8[0];
            r8[2] = r9;
            r8[3] = r5;
            block = 368; continue;
          case 332:
            r5 = r6[0];
            r8[1] = r5;
            block = 368; continue;
          case 342:
            r5 = r6[0];
            r8[0] = r5;
            block = 368; continue;
          case 352:
            r5 = r8[2];
            r8[0] = r5;
            r5 = r8[3];
            r8[1] = r5;
          case 368:
            r5 = [];
            r5[0] = r7;
            r12 = r5;
            r11 = r6;
            r10 = r3;
            r3 = H.append(r12, r11, r10);
            return r5;
        }
      }
    }, env);
  }

  // F21041
  function make21041(env) {
    return H.capture(function fn21041(arg1) {
      "use strict";
      return arg1;
    }, env);
  }

  // F21042
  function make21042(env) {
    return H.capture(function fn21042(arg1) {
      "use strict";
      const value = ["C"];
      H.append(value, arg1, 1);
      return value;
    }, env);
  }

  return make944(void 0);
};
