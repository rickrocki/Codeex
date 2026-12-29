// Metro 1993 · computedRefId
module.exports = function(H) {
  // F1994
  function make1994(env) {
    return H.capture(function module1993(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_computedRefId = make13979(void 0);
      scope[6] = fn_computedRefId;
      const fn_computedNumber = make13980(void 0);
      scope[7] = fn_computedNumber;
      const fn_readChartPoints = make13988(scope);
      scope[9] = fn_readChartPoints;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SOURCE_KINDS = void 0;
      exports.UNRESOLVED_POINT = void 0;
      exports.computedNumber = fn_computedNumber;
      exports.computedRefId = fn_computedRefId;
      exports.displayCellNumber = make13987(void 0);
      exports.displayCellText = make13986(scope);
      exports.displayTextFor = make13985(scope);
      exports.interpolateDisplayText = make13981(scope);
      exports.isSourceKind = make13984(scope);
      exports.readChartDatasets = make13989(scope);
      exports.readChartPoints = fn_readChartPoints;
      exports.sourceJson = make13983(void 0);
      exports.sourceText = make13982(scope);
      const value2 = new RegExp("\\{\\{\\s*([A-Za-z_][A-Za-z0-9_]{0,63})\\s*\\}\\}", "g");
      scope[2] = value2;
      scope[3] = 60;
      scope[4] = 8;
      const global_Number = H.globalValue("Number");
      const get_NaN = global_Number.NaN;
      exports.UNRESOLVED_POINT = get_NaN;
      scope[5] = get_NaN;
      const global_Set = H.globalValue("Set");
      const value3 = ["code", "json", "svg", "mermaid"];
      const value4 = Reflect.construct(global_Set, [value3]);
      const value5 = H.isObject(value4) ? value4 : void 0;
      exports.SOURCE_KINDS = value5;
      scope[8] = value5;
      return void 0;
    }, env);
  }

  // F13979 · computedRefId
  function make13979(env) {
    return H.capture(function computedRefId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r2 = globalThis;
          r3 = H.globalValue("Array");
          r2 = r3.isArray;
          r2 = Reflect.apply(r2, r3, [r1]);
          if (!(r2)) {
            r2 = r1.$computed;
            r1 = void 0;
            if (!(!(typeof r2 === "string"))) {
              r1 = void 0;
              if (r2) {
                r1 = r2;
              }
            }
            return r1;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F13980 · computedNumber
  function make13980(env) {
    return H.capture(function computedNumber(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r0 = void 0;
      r4 = void 0;
      if (r1) {
        r4 = void 0;
        if (!(!(typeof r1 === "object"))) {
          r2 = globalThis;
          r3 = H.globalValue("Array");
          r2 = r3.isArray;
          r2 = Reflect.apply(r2, r3, [r1]);
          r4 = void 0;
          if (!(r2)) {
            r2 = r1.$computed;
            r1 = void 0;
            if (!(!(typeof r2 === "string"))) {
              r1 = void 0;
              if (r2) {
                r1 = r2;
              }
            }
            r4 = r1;
          }
        }
      }
      if (!(r4 === r0)) {
        r1 = arg2;
        r3 = globalThis;
        r5 = H.globalValue("Object");
        r2 = r5.hasOwn;
        r5 = Reflect.apply(r2, r5, [r1, r4]);
        r2 = void 0;
        if (r5) {
          r2 = r1[r4];
        }
        r1 = void 0;
        if (!(!(typeof r2 === "number"))) {
          r4 = H.globalValue("Number");
          r3 = r4.isFinite;
          r3 = Reflect.apply(r3, r4, [r2]);
          r1 = void 0;
          if (r3) {
            r1 = r2;
          }
        }
        return r1;
      }
      return r0;
    }, env);
  }

  // F13981 · interpolateDisplayText
  function make13981(env) {
    return H.capture(function interpolateDisplayText(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = H.scope(env);
      r3 = arg1;
      r1 = arg2;
      r0[0] = r1;
      r1 = arg3;
      r0[1] = r1;
      r2 = r3.includes;
      r1 = "{{";
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        return r3;
      }
      r1 = env;
      r2 = r3.replace;
      r1 = r1[2];
      r0 = make24745(r0);
      r0 = Reflect.apply(r2, r3, [r1, r0]);
      return r0;
    }, env);
  }

  // F13982 · sourceText
  function make13982(env) {
    return H.capture(function sourceText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.asString;
      r1 = arg1;
      r1 = Reflect.apply(r2, r0, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      return r1;
    }, env);
  }

  // F13983 · sourceJson
  function make13983(env) {
    return H.capture(function sourceJson(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              handler = 38;
              r0 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.stringify;
              r0 = 2;
              r1 = null;
              r0 = Reflect.apply(r3, r4, [r2, r1, r0]);
              if (!(r0 == r1)) { block = 36; continue; }
              r0 = "";
            case 36:
              handler = -1;
              return r0;
            case 38:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r1 = H.globalValue("String");
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r2]);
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

  // F13984 · isSourceKind
  function make13984(env) {
    return H.capture(function isSourceKind(arg1) {
      const value = env[8];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F13985 · displayTextFor
  function make13985(env) {
    return H.capture(function displayTextFor(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r0 = arg2;
      r4 = r3[8];
      r2 = r4.has;
      r1 = arg1;
      r1 = Reflect.apply(r2, r4, [r1]);
      if (!(r1)) {
        r4 = arg3;
        r1 = arg4;
        r2 = H.scope(env);
        r2[0] = r4;
        r2[1] = r1;
        r4 = r0.includes;
        r1 = "{{";
        r4 = Reflect.apply(r4, r0, [r1]);
        r1 = r0;
        if (r4) {
          r4 = r0.replace;
          r3 = r3[2];
          r2 = make24745(r2);
          r1 = Reflect.apply(r4, r0, [r3, r2]);
        }
        return r1;
      }
      return r0;
    }, env);
  }

  // F13986 · displayCellText
  function make13986(env) {
    return H.capture(function displayCellText(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r0 = void 0;
      r7 = void 0;
      if (r5) {
        r7 = void 0;
        if (!(!(typeof r5 === "object"))) {
          r2 = globalThis;
          r3 = H.globalValue("Array");
          r2 = r3.isArray;
          r2 = Reflect.apply(r2, r3, [r5]);
          r7 = void 0;
          if (!(r2)) {
            r3 = r5.$computed;
            r2 = void 0;
            if (!(!(typeof r3 === "string"))) {
              r2 = void 0;
              if (r3) {
                r2 = r3;
              }
            }
            r7 = r2;
          }
        }
      }
      r2 = env;
      if (!(!(r7 === r0))) {
        r1 = null;
        if (!(r5 === r1)) {
          if (!(r5 === r0)) {
            if (!(typeof r5 === "number")) {
              if (!(typeof r5 === "boolean")) {
                r4 = r2[0];
                r3 = r2[1];
                r3 = r3[1];
                r3 = Reflect.apply(r4, r0, [r3]);
                r3 = r3.asString;
                r3 = Reflect.apply(r3, r0, [r5]);
                if (!(!(r3 == r1))) {
                  r3 = "";
                }
                return r3;
              }
              r3 = "—";
              if (r5) {
                r3 = "✓";
              }
              return r3;
            }
            r4 = globalThis;
            r6 = H.globalValue("Number");
            r3 = r6.isFinite;
            r6 = Reflect.apply(r3, r6, [r5]);
            r3 = "";
            if (r6) {
              r4 = H.globalValue("String");
              r3 = Reflect.apply(r4, r0, [r5]);
            }
            return r3;
          }
        }
        r3 = "";
        return r3;
      }
      r5 = arg2;
      r3 = globalThis;
      r6 = H.globalValue("Object");
      r4 = r6.hasOwn;
      r6 = Reflect.apply(r4, r6, [r5, r7]);
      r4 = void 0;
      if (r6) {
        r4 = r5[r7];
      }
      if (!(!(typeof r4 === "number"))) {
        r5 = H.globalValue("Number");
        r3 = r5.isFinite;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (r3) {
          r6 = arg3;
          r3 = r2[0];
          r2 = r2[1];
          r2 = r2[0];
          r2 = Reflect.apply(r3, r0, [r2]);
          r3 = r2.formatComputed;
          r1 = null;
          r1 = r6 == r1;
          r2 = void 0;
          if (!(r1)) {
            r5 = r6.get;
            r2 = Reflect.apply(r5, r6, [r7]);
          }
          r2 = Reflect.apply(r3, r0, [r4, r2]);
          return r2;
        }
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F13987 · displayCellNumber
  function make13987(env) {
    return H.capture(function displayCellNumber(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r5 = void 0;
      if (r1) {
        r5 = void 0;
        if (!(!(typeof r1 === "object"))) {
          r2 = globalThis;
          r3 = H.globalValue("Array");
          r2 = r3.isArray;
          r2 = Reflect.apply(r2, r3, [r1]);
          r5 = void 0;
          if (!(r2)) {
            r2 = r1.$computed;
            r1 = void 0;
            if (!(!(typeof r2 === "string"))) {
              r1 = void 0;
              if (r2) {
                r1 = r2;
              }
            }
            r5 = r1;
          }
        }
      }
      r1 = void 0;
      if (!(r5 === r1)) {
        r2 = arg2;
        r4 = globalThis;
        r6 = H.globalValue("Object");
        r3 = r6.hasOwn;
        r6 = Reflect.apply(r3, r6, [r2, r5]);
        r3 = void 0;
        if (r6) {
          r3 = r2[r5];
        }
        r2 = void 0;
        if (!(!(typeof r3 === "number"))) {
          r5 = H.globalValue("Number");
          r4 = r5.isFinite;
          r4 = Reflect.apply(r4, r5, [r3]);
          r2 = void 0;
          if (r4) {
            r2 = r3;
          }
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F13988 · readChartPoints
  function make13988(env) {
    return H.capture(function readChartPoints(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r19 = env;
              r18 = arg2;
              r17 = arguments[2];
              r16 = void 0;
              if (!(r17 === r16)) { block = 19; continue; }
              r17 = r19[3];
            case 19:
              handler = -1;
              r2 = arg1;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = [];
              r3 = r19[0];
              r15 = r3;
              r1 = r19[1];
              r14 = r1;
              r1 = r1[1];
              r1 = Reflect.apply(r3, r16, [r1]);
              r1 = r1.asArray;
              r1 = Reflect.apply(r1, r16, [r2]);
              r6 = r1;
              r2 = H.begin(r6);
              r5 = globalThis;
              r4 = "value";
              r3 = 1;
              r1 = null;
            case 91:
              handler = -1;
              r20 = r6;
              step = H.next(r2); if (step) { r20 = step.value; } else { r2 = r20 = void 0; };
              r21 = r2;
              if (r21 === r16) { block = 518; continue; }
              handler = 511;
              r13 = r20;
              r20 = r0.length;
              if (r20 >= r17) { block = 503; continue; }
              r20 = r13;
              if (!r20) { block = 498; continue; }
              r20 = r13;
              if (!(typeof r20 === "object")) { block = 498; continue; }
              r22 = H.globalValue("Array");
              r21 = r22.isArray;
              r20 = r13;
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 498; continue; }
              r20 = r13;
              r12 = r20;
              r22 = r19[0];
              r15 = r22;
              r21 = r19[1];
              r14 = r21;
              r21 = r21[1];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.asString;
              r20 = r20.label;
              r22 = Reflect.apply(r21, r16, [r20]);
              r21 = r22 == r1;
              r20 = void 0;
              if (r21) { block = 230; continue; }
              r21 = r22.trim;
              r20 = Reflect.apply(r21, r22, []);
            case 230:
              handler = 511;
              if (r20) { block = 253; continue; }
              r22 = H.globalValue("String");
              r21 = r0.length;
              r21 = r21 + r3;
              r20 = Reflect.apply(r22, r16, [r21]);
            case 253:
              handler = 511;
              r11 = r20;
              r21 = r15;
              r20 = r14;
              r20 = r20[1];
              r20 = Reflect.apply(r21, r16, [r20]);
              r21 = r20.asString;
              r22 = r12;
              r20 = r22.color;
              r10 = Reflect.apply(r21, r16, [r20]);
              r21 = H.globalValue("Object");
              r20 = r21.hasOwn;
              r20 = Reflect.apply(r20, r21, [r22, r4]);
              if (r20) { block = 315; continue; }
              r21 = r13;
              block = 323; continue;
            case 315:
              handler = 511;
              r20 = r12;
              r21 = r20.value;
            case 323:
              handler = 511;
              r9 = r21;
              r20 = r19[6];
              r20 = Reflect.apply(r20, r16, [r21]);
              if (!(r20 === r16)) { block = 426; continue; }
              r21 = r15;
              r20 = r14;
              r20 = r20[1];
              r20 = Reflect.apply(r21, r16, [r20]);
              r21 = r20.asNumber;
              r20 = r9;
              r20 = Reflect.apply(r21, r16, [r20]);
              r7 = r20;
              if (r20 === r16) { block = 421; continue; }
              r21 = r0.push;
              r20 = {label: null, value: null, color: null};
              r22 = r11;
              r20.label = r22;
              r22 = r7;
              r20.value = r22;
              r22 = r10;
              r20.color = r22;
              r20 = Reflect.apply(r21, r0, [r20]);
              block = 91; continue;
            case 421:
              handler = 511;
              block = 91; continue;
            case 426:
              handler = 511;
              r21 = r19[7];
              r20 = r9;
              r22 = Reflect.apply(r21, r16, [r20, r18]);
              r8 = r22;
              r21 = r0.push;
              r20 = {label: null, value: null, color: null};
              r23 = r11;
              r20.label = r23;
              if (r22 === r16) { block = 473; continue; }
              r22 = r8;
              block = 477; continue;
            case 473:
              handler = 511;
              r22 = r19[5];
            case 477:
              handler = 511;
              r20.value = r22;
              r22 = r10;
              r20.color = r22;
              r20 = Reflect.apply(r21, r0, [r20]);
              block = 91; continue;
            case 498:
              handler = 511;
              block = 91; continue;
            case 503:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 518; continue;
            case 511:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 518:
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

  // F13989 · readChartDatasets
  function make13989(env) {
    return H.capture(function readChartDatasets(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r6 = arg2;
              r23 = arguments[2];
              r5 = void 0;
              if (!(r23 === r5)) { block = 19; continue; }
              r23 = r2[4];
            case 19:
              handler = -1;
              r4 = arguments[3];
              if (!(r4 === r5)) { block = 30; continue; }
              r4 = r2[3];
            case 30:
              handler = -1;
              r1 = arg1;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r0 = [];
              r7 = r2[0];
              r22 = r7;
              r3 = r2[1];
              r21 = r3;
              r3 = r3[1];
              r3 = Reflect.apply(r7, r5, [r3]);
              r7 = r3.asArray;
              r3 = r1.series;
              r3 = Reflect.apply(r7, r5, [r3]);
              r13 = r3;
              r8 = H.begin(r13);
              r3 = 0;
              r12 = "1";
              r11 = globalThis;
              r10 = "value";
              r9 = "";
              r7 = null;
            case 117:
              handler = -1;
              r24 = r13;
              step = H.next(r8); if (step) { r24 = step.value; } else { r8 = r24 = void 0; };
              r25 = r8;
              if (r25 === r5) { block = 613; continue; }
              handler = 606;
              r20 = r24;
              r24 = r0.length;
              if (r24 >= r23) { block = 598; continue; }
              r24 = r20;
              if (!r24) { block = 593; continue; }
              r24 = r20;
              if (!(typeof r24 === "object")) { block = 593; continue; }
              r26 = H.globalValue("Array");
              r25 = r26.isArray;
              r24 = r20;
              r24 = Reflect.apply(r25, r26, [r24]);
              if (r24) { block = 593; continue; }
              r24 = r20;
              r19 = r24;
              r26 = r2[0];
              r22 = r26;
              r25 = r2[1];
              r21 = r25;
              r25 = r25[1];
              r25 = Reflect.apply(r26, r5, [r25]);
              r25 = r25.asString;
              r24 = r24.label;
              r26 = Reflect.apply(r25, r5, [r24]);
              r25 = r26 == r7;
              r24 = void 0;
              if (r25) { block = 256; continue; }
              r25 = r26.trim;
              r24 = Reflect.apply(r25, r26, []);
            case 256:
              handler = 606;
              if (!(r24 == r7)) { block = 263; continue; }
              r24 = r9;
            case 263:
              handler = 606;
              r18 = r24;
              r25 = r22;
              r24 = r21;
              r24 = r24[1];
              r24 = Reflect.apply(r25, r5, [r24]);
              r26 = r24.asString;
              r24 = r19;
              r25 = r24.color;
              r17 = Reflect.apply(r26, r5, [r25]);
              r25 = r2[9];
              r24 = r24.data;
              r24 = Reflect.apply(r25, r5, [r24, r6, r4]);
              r16 = r24;
              r24 = r24.length;
              if (!(r24 === r3)) { block = 530; continue; }
              r26 = H.globalValue("Object");
              r25 = r26.hasOwn;
              r24 = r19;
              r24 = Reflect.apply(r25, r26, [r24, r10]);
              if (!r24) { block = 530; continue; }
              r25 = r2[6];
              r24 = r19;
              r24 = r24.value;
              r24 = Reflect.apply(r25, r5, [r24]);
              if (!(r24 === r5)) { block = 460; continue; }
              r25 = r22;
              r24 = r21;
              r24 = r24[1];
              r24 = Reflect.apply(r25, r5, [r24]);
              r25 = r24.asNumber;
              r24 = r19;
              r24 = r24.value;
              r24 = Reflect.apply(r25, r5, [r24]);
              r14 = r24;
              if (r24 === r5) { block = 530; continue; }
              r26 = r16;
              r25 = r26.push;
              r27 = r18;
              if (r27) { block = 436; continue; }
              r27 = r12;
            case 436:
              handler = 606;
              r24 = {label: null, value: null};
              r24.label = r27;
              r27 = r14;
              r24.value = r27;
              r24 = Reflect.apply(r25, r26, [r24]);
              block = 530; continue;
            case 460:
              handler = 606;
              r25 = r2[7];
              r24 = r19;
              r24 = r24.value;
              r15 = Reflect.apply(r25, r5, [r24, r6]);
              r26 = r16;
              r25 = r26.push;
              r27 = r18;
              if (r27) { block = 495; continue; }
              r27 = r12;
            case 495:
              handler = 606;
              r24 = {label: null, value: null};
              r24.label = r27;
              r27 = r15;
              if (r27 === r5) { block = 517; continue; }
              r27 = r15;
              block = 521; continue;
            case 517:
              handler = 606;
              r27 = r2[5];
            case 521:
              handler = 606;
              r24.value = r27;
              r24 = Reflect.apply(r25, r26, [r24]);
            case 530:
              handler = 606;
              r24 = r16;
              r24 = r24.length;
              if (r24 === r3) { block = 588; continue; }
              r25 = r0.push;
              r24 = {label: null, color: null, points: null};
              r26 = r18;
              r24.label = r26;
              r26 = r17;
              r24.color = r26;
              r26 = r16;
              r24.points = r26;
              r24 = Reflect.apply(r25, r0, [r24]);
              block = 117; continue;
            case 588:
              handler = 606;
              block = 117; continue;
            case 593:
              handler = 606;
              block = 117; continue;
            case 598:
              handler = -1;
              r7 = r8;
              H.close(r7, false);
              block = 613; continue;
            case 606:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 613:
              handler = -1;
              r7 = r0.length;
              if (r7 > r3) { block = 680; continue; }
              r2 = r2[9];
              r1 = r1.data;
              r2 = Reflect.apply(r2, r5, [r1, r6, r4]);
              r1 = r2.length;
              if (r1 > r3) { block = 653; continue; }
              r1 = [];
              block = 678; continue;
            case 653:
              handler = -1;
              r3 = {label: "", points: null};
              r3.points = r2;
              r2 = [];
              r2[0] = r3;
              r1 = r2;
            case 678:
              handler = -1;
              return r1;
            case 680:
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

  // F24745
  function make24745(env) {
    return H.capture(function fn24745(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r7 = arg2;
      r3 = globalThis;
      r6 = H.globalValue("Object");
      r4 = r6.hasOwn;
      r5 = r2[0];
      r6 = Reflect.apply(r4, r6, [r5, r7]);
      r0 = void 0;
      r4 = void 0;
      if (r6) {
        r4 = r5[r7];
      }
      if (!(!(typeof r4 === "number"))) {
        r5 = H.globalValue("Number");
        r3 = r5.isFinite;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (r3) {
          r3 = env.p;
          r5 = r3[0];
          r3 = r3[1];
          r3 = r3[0];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.formatComputed;
          r6 = r2[1];
          r1 = null;
          r1 = r6 == r1;
          r2 = void 0;
          if (!(r1)) {
            r5 = r6.get;
            r2 = Reflect.apply(r5, r6, [r7]);
          }
          r2 = Reflect.apply(r3, r0, [r4, r2]);
          return r2;
        }
      }
      r2 = arg1;
      return r2;
    }, env);
  }

  return make1994(void 0);
};
