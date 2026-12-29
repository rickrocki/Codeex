// Metro 1995 · MathParser
module.exports = function(H) {
  // F1996
  function make1996(env) {
    return H.capture(function module1995(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(env);
      r3 = exports;
      r0 = void 0;
      r1 = make13996(r0);
      r2[1] = r1;
      r1 = make13999(r0);
      r2[3] = r1;
      r4 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r6, r7, [r3, r5, r4]);
      r4 = make14003(r0);
      r3.axisTicks = r4;
      r4 = make14009(r0);
      r3.buildAreaPath = r4;
      r4 = make14008(r0);
      r3.buildLinePath = r4;
      r4 = make13998(r0);
      r3.clamp = r4;
      r4 = make13997(r2);
      r3.compileMathExpression = r4;
      r4 = make14007(r0);
      r3.formatCompact = r4;
      r4 = make14006(r0);
      r3.formatTickValue = r4;
      r3.isFiniteNumber = r1;
      r1 = make14002(r0);
      r3.niceTickStep = r1;
      r1 = make14001(r0);
      r3.padRange = r1;
      r1 = make14010(r0);
      r3.pickColor = r1;
      r1 = make14004(r0);
      r3.tickDecimals = r1;
      r1 = make14005(r0);
      r3.trimZeros = r1;
      r1 = make14000(r2);
      r3.valueRange = r1;
      r1 = {sin: null, cos: null, tan: null, asin: null, acos: null, atan: null, sqrt: null, cbrt: null, exp: null, log: null, ln: null, abs: null, floor: null, ceil: null, round: null, min: null, max: null, pow: null};
      r3 = {arity: 1, apply: null};
      r4 = make14011(r0);
      r3.apply = r4;
      r1.sin = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14012(r0);
      r3.apply = r4;
      r1.cos = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14013(r0);
      r3.apply = r4;
      r1.tan = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14014(r0);
      r3.apply = r4;
      r1.asin = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14015(r0);
      r3.apply = r4;
      r1.acos = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14016(r0);
      r3.apply = r4;
      r1.atan = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14017(r0);
      r3.apply = r4;
      r1.sqrt = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14018(r0);
      r3.apply = r4;
      r1.cbrt = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14019(r0);
      r3.apply = r4;
      r1.exp = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14020(r0);
      r3.apply = r4;
      r1.log = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14021(r0);
      r3.apply = r4;
      r1.ln = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14022(r0);
      r3.apply = r4;
      r1.abs = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14023(r0);
      r3.apply = r4;
      r1.floor = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14024(r0);
      r3.apply = r4;
      r1.ceil = r3;
      r3 = {arity: 1, apply: null};
      r4 = make14025(r0);
      r3.apply = r4;
      r1.round = r3;
      r3 = {arity: "atLeast1", apply: null};
      r4 = make14026(r0);
      r3.apply = r4;
      r1.min = r3;
      r3 = {arity: "atLeast1", apply: null};
      r4 = make14027(r0);
      r3.apply = r4;
      r1.max = r3;
      r3 = {arity: 2, apply: null};
      r4 = make14028(r0);
      r3.apply = r4;
      r1.pow = r3;
      r2[0] = r1;
      r1 = make14029(r0); r3 = r1.prototype;
      r5 = r3;
      r4 = "parse";
      r3 = make14030(r0);
      H.own(r5, r4, r3, false);
      r4 = "peek";
      r3 = make14031(r0);
      H.own(r5, r4, r3, false);
      r4 = "isSymbol";
      r3 = make14032(r0);
      H.own(r5, r4, r3, false);
      r4 = "expectSymbol";
      r3 = make14033(r0);
      H.own(r5, r4, r3, false);
      r4 = "parseSum";
      r3 = make14034(r0);
      H.own(r5, r4, r3, false);
      r4 = "parseProduct";
      r3 = make14035(r0);
      H.own(r5, r4, r3, false);
      r4 = "parseUnary";
      r3 = make14036(r0);
      H.own(r5, r4, r3, false);
      r4 = "parsePower";
      r3 = make14037(r0);
      H.own(r5, r4, r3, false);
      r4 = "parsePrimary";
      r3 = make14038(r2);
      H.own(r5, r4, r3, false);
      r2[2] = r1;
      return r0;
    }, env);
  }

  // F13996 · tokenizeMath
  function make13996(env) {
    return H.capture(function tokenizeMath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r3 = [];
            r4 = r8.length;
            r7 = 0;
            r2 = r7 < r4;
            r0 = 1;
            r1 = void 0;
            r6 = globalThis;
            r5 = "+-*/^(),";
            if (!r2) { block = 521; continue; }
          case 37:
            r11 = r8[r7];
            r9 = new RegExp("\\s", "");
            r4 = r9.test;
            r9 = Reflect.apply(r4, r9, [r11]);
            r4 = r7;
            if (r9) { block = 502; continue; }
            r10 = new RegExp("[0-9.]", "");
            r9 = r10.test;
            r9 = Reflect.apply(r9, r10, [r11]);
            if (r9) { block = 334; continue; }
            r10 = new RegExp("[A-Za-z_]", "");
            r9 = r10.test;
            r9 = Reflect.apply(r9, r10, [r11]);
            if (r9) { block = 222; continue; }
            r9 = r5.includes;
            r9 = Reflect.apply(r9, r5, [r11]);
            if (r9) { block = 189; continue; }
            r12 = H.globalValue("Error");
            r9 = H.globalValue("HermesInternal");
            r10 = r9.concat;
            r9 = "bad-char:";
            r15 = Reflect.apply(r10, r9, [r11]);
            r10 = void 0;
            r16 = r10;
            r9 = Reflect.construct(r12, [r15]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          case 189:
            r10 = r3.push;
            r9 = {kind: "symbol", value: null};
            r9.value = r11;
            r9 = Reflect.apply(r10, r3, [r9]);
            r9 = r4 + r0;
            block = 506; continue;
          case 222:
            r12 = new RegExp("^[A-Za-z_][A-Za-z0-9_]*", "");
            r11 = r12.exec;
            r10 = r8.slice;
            r10 = Reflect.apply(r10, r8, [r4]);
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 288; continue; }
            r13 = H.globalValue("Error");
            r12 = void 0;
            r15 = "bad-name";
            r16 = r12;
            r11 = Reflect.construct(r13, [r15]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 288:
            r12 = r3.push;
            r11 = {kind: "name", value: null};
            r13 = r10[0];
            r11.value = r13;
            r11 = Reflect.apply(r12, r3, [r11]);
            r10 = r10[0];
            r10 = r10.length;
            r9 = r4 + r10;
            block = 506; continue;
          case 334:
            r12 = new RegExp("^(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][+-]?\\d+)?", "");
            r11 = r12.exec;
            r10 = r8.slice;
            r10 = Reflect.apply(r10, r8, [r4]);
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 400; continue; }
            r13 = H.globalValue("Error");
            r12 = void 0;
            r15 = "bad-number";
            r16 = r12;
            r11 = Reflect.construct(r13, [r15]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 400:
            r12 = H.globalValue("Number");
            r11 = r10[0];
            r13 = Reflect.apply(r12, r1, [r11]);
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r11 = Reflect.apply(r11, r12, [r13]);
            if (r11) { block = 463; continue; }
            r14 = H.globalValue("Error");
            r12 = void 0;
            r15 = "bad-number";
            r16 = r12;
            r11 = Reflect.construct(r14, [r15]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          case 463:
            r12 = r3.push;
            r11 = {kind: "number", value: null};
            r11.value = r13;
            r11 = Reflect.apply(r12, r3, [r11]);
            r10 = r10[0];
            r10 = r10.length;
            r9 = r4 + r10;
            block = 506; continue;
          case 502:
            r9 = r4 + r0;
          case 506:
            r4 = r8.length;
            r7 = r9;
            if (r7 < r4) { block = 37; continue; }
          case 521:
            return r3;
        }
      }
    }, env);
  }

  // F13997 · compileMathExpression
  function make13997(env) {
    return H.capture(function compileMathExpression(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r2 = void 0;
              r0 = void 0;
              r1 = r3.trim;
              r4 = Reflect.apply(r1, r3, []);
              if (r4) { block = 23; continue; }
              r1 = null;
              return r1;
            case 23:
              handler = 81;
              r1 = env;
              r3 = r1[1];
              r3 = Reflect.apply(r3, r2, [r4]);
              r0 = r3;
              r4 = r3.length;
              r3 = 0;
              if (r4 === r3) { block = 77; continue; }
              r1 = r1[2];
              r5 = r0;
              r3 = void 0;
              r6 = void 0;
              r1 = Reflect.construct(r1, [r5]);
              r0 = r1.parse;
              r0 = Reflect.apply(r0, r1, []);
              handler = -1;
              return r0;
            case 77:
              handler = -1;
              r0 = null;
              return r0;
            case 81:
              handler = -1;
              r0 = caught;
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

  // F13998 · clamp
  function make13998(env) {
    return H.capture(function clamp(arg1, arg2, arg3) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = arg2;
      if (!(r1 < r0)) {
        r2 = arg3;
        if (!(!(r1 > r2))) {
          r1 = r2;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F13999 · isFiniteNumber
  function make13999(env) {
    return H.capture(function isFiniteNumber(arg1) {
      const global_Number = H.globalValue("Number");
      const get_isFinite = global_Number.isFinite;
      return Reflect.apply(get_isFinite, global_Number, [arg1]);
    }, env);
  }

  // F14000 · valueRange
  function make14000(env) {
    return H.capture(function valueRange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r5 = void 0;
              r6 = void 0;
              r4 = Infinity;
              r3 = r4;
              r2 = -Infinity;
              r0 = arg1;
              r1 = H.begin(r0);
            case 36:
              handler = -1;
              r8 = r0;
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r8 = r1;
              if (r8 === r5) { block = 102; continue; }
              handler = 95;
              r6 = r9;
              r8 = r7[3];
              r8 = Reflect.apply(r8, r5, [r9]);
              if (r8) { block = 67; continue; }
              block = 36; continue;
            case 67:
              handler = 95;
              r9 = r6;
              r8 = r3;
              if (!(r9 < r8)) { block = 80; continue; }
              r3 = r6;
            case 80:
              handler = 95;
              r9 = r6;
              r8 = r2;
              if (!(r9 > r8)) { block = 93; continue; }
              r2 = r6;
            case 93:
              handler = 95;
              block = 36; continue;
            case 95:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 102:
              handler = -1;
              r1 = r3;
              r0 = null;
              if (r1 === r4) { block = 128; continue; }
              r1 = {min: null, max: null};
              r1.min = r3;
              r1.max = r2;
              r0 = r1;
            case 128:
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

  // F14001 · padRange
  function make14001(env) {
    return H.capture(function padRange(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r4 = arg2;
      r2 = r4 - r5;
      r0 = 1e-09;
      if (!(r2 < r0)) {
        r3 = arg3;
        r2 = r4 - r5;
        r3 = r2 * r3;
        r2 = {min: null, max: null};
        r6 = r5 - r3;
        r2.min = r6;
        r3 = r4 + r3;
        r2.max = r3;
        return r2;
      }
      r6 = globalThis;
      r3 = H.globalValue("Math");
      r2 = r3.max;
      r7 = H.globalValue("Math");
      r6 = r7.abs;
      r6 = Reflect.apply(r6, r7, [r5]);
      r0 = 0.2;
      r1 = r6 * r0;
      r0 = 1;
      r3 = Reflect.apply(r2, r3, [r0, r1]);
      r2 = {min: null, max: null};
      r5 = r5 - r3;
      r2.min = r5;
      r3 = r4 + r3;
      r2.max = r3;
      return r2;
    }, env);
  }

  // F14002 · niceTickStep
  function make14002(env) {
    return H.capture(function niceTickStep(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r0 = 1;
      r6 = arg2;
      r7 = Reflect.apply(r7, r8, [r0, r6]);
      r6 = arg1;
      r8 = r6 / r7;
      r9 = H.globalValue("Math");
      r7 = r9.floor;
      r10 = H.globalValue("Math");
      r6 = r10.log10;
      r6 = Reflect.apply(r6, r10, [r8]);
      r7 = Reflect.apply(r7, r9, [r6]);
      r9 = H.globalValue("Math");
      r6 = r9.pow;
      r3 = 10;
      r6 = Reflect.apply(r6, r9, [r3, r7]);
      r6 = r8 / r6;
      if (!(r6 <= r0)) {
        r1 = 2;
        if (!(r6 <= r1)) {
          r4 = 5;
          r2 = r3;
          if (!(!(r6 <= r4))) {
            r2 = r4;
          }
          r1 = r2;
        }
        r0 = r1;
      }
      r6 = H.globalValue("Math");
      r5 = r6.pow;
      r5 = Reflect.apply(r5, r6, [r3, r7]);
      r0 = r0 * r5;
      return r0;
    }, env);
  }

  // F14003 · axisTicks
  function make14003(env) {
    return H.capture(function axisTicks(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = arguments[2];
            r10 = void 0;
            if (!(r17 === r10)) { block = 12; continue; }
            r17 = 4;
          case 12:
            r12 = arg1;
            r11 = globalThis;
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r13 = Reflect.apply(r13, r14, [r12]);
            if (!r13) { block = 58; continue; }
            r16 = arg2;
            r14 = H.globalValue("Number");
            r13 = r14.isFinite;
            r13 = Reflect.apply(r13, r14, [r16]);
            if (r13) { block = 84; continue; }
          case 58:
            r13 = {min: 0, max: 1, step: 0.25, ticks: null};
            r14 = [0, 0.25, 0.5, 0.75, 1];
            r13.ticks = r14;
            return r13;
          case 84:
            r13 = r16 - r12;
            r3 = 1e-09;
            r14 = r16;
            r15 = r12;
            if (!(r13 < r3)) { block = 166; continue; }
            r18 = H.globalValue("Math");
            r13 = r18.max;
            r20 = H.globalValue("Math");
            r19 = r20.abs;
            r19 = Reflect.apply(r19, r20, [r12]);
            r3 = 0.2;
            r6 = r19 * r3;
            r3 = 1;
            r13 = Reflect.apply(r13, r18, [r3, r6]);
            r15 = r12 - r13;
            r14 = r16 + r13;
          case 166:
            r13 = r14 - r15;
            r16 = H.globalValue("Math");
            r12 = r16.max;
            r5 = 1;
            r12 = Reflect.apply(r12, r16, [r5, r17]);
            r13 = r13 / r12;
            r17 = H.globalValue("Math");
            r16 = r17.floor;
            r18 = H.globalValue("Math");
            r12 = r18.log10;
            r12 = Reflect.apply(r12, r18, [r13]);
            r16 = Reflect.apply(r16, r17, [r12]);
            r17 = H.globalValue("Math");
            r12 = r17.pow;
            r6 = 10;
            r12 = Reflect.apply(r12, r17, [r6, r16]);
            r12 = r13 / r12;
            r3 = r5;
            if (r12 <= r3) { block = 285; continue; }
            r7 = 2;
            if (r12 <= r7) { block = 282; continue; }
            r8 = 5;
            r0 = r6;
            if (!(r12 <= r8)) { block = 279; continue; }
            r0 = r8;
          case 279:
            r7 = r0;
          case 282:
            r3 = r7;
          case 285:
            r13 = H.globalValue("Math");
            r12 = r13.pow;
            r12 = Reflect.apply(r12, r13, [r6, r16]);
            r3 = r3 * r12;
            r13 = H.globalValue("Math");
            r12 = r13.floor;
            r6 = r15 / r3;
            r12 = Reflect.apply(r12, r13, [r6]);
            r7 = r12 * r3;
            r13 = H.globalValue("Math");
            r12 = r13.ceil;
            r6 = r14 / r3;
            r12 = Reflect.apply(r12, r13, [r6]);
            r6 = r12 * r3;
            r12 = [];
            r0 = 0.5;
            r0 = r3 * r0;
            r9 = r6 + r0;
            r8 = 64;
            r2 = 0;
            r0 = r7;
            if (!(r0 <= r9)) { block = 446; continue; }
          case 390:
            r13 = r12.push;
            r15 = H.globalValue("Math");
            r14 = r15.round;
            r1 = r0 / r3;
            r14 = Reflect.apply(r14, r15, [r1]);
            r1 = r14 * r3;
            r13 = Reflect.apply(r13, r12, [r1]);
            r4 = r0 + r3;
            r1 = r2;
            if (!(r4 <= r9)) { block = 446; continue; }
            r2 = r1 + r5;
            r0 = r4;
            if (r2 < r8) { block = 390; continue; }
          case 446:
            r11 = {min: null, max: null, step: null, ticks: null};
            r11.min = r7;
            r11.max = r6;
            r11.step = r3;
            r11.ticks = r12;
            return r11;
        }
      }
    }, env);
  }

  // F14004 · tickDecimals
  function make14004(env) {
    return H.capture(function tickDecimals(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r9 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.abs;
            r13 = H.globalValue("Math");
            r8 = r13.pow;
            r2 = 0;
            r3 = 10;
            r8 = Reflect.apply(r8, r13, [r3, r2]);
            r13 = r10 * r8;
            r15 = H.globalValue("Math");
            r14 = r15.round;
            r16 = H.globalValue("Math");
            r8 = r16.pow;
            r8 = Reflect.apply(r8, r16, [r3, r2]);
            r8 = r10 * r8;
            r8 = Reflect.apply(r14, r15, [r8]);
            r8 = r13 - r8;
            r8 = Reflect.apply(r11, r12, [r8]);
            r5 = 1e-09;
            r7 = r8 > r5;
            r4 = 1;
            r6 = 5;
            r0 = 0;
            if (!r7) { block = 216; continue; }
          case 115:
            r1 = r0 + r4;
            r2 = r1;
            if (!(r1 < r6)) { block = 216; continue; }
            r12 = H.globalValue("Math");
            r11 = r12.abs;
            r13 = H.globalValue("Math");
            r8 = r13.pow;
            r8 = Reflect.apply(r8, r13, [r3, r1]);
            r13 = r10 * r8;
            r15 = H.globalValue("Math");
            r14 = r15.round;
            r16 = H.globalValue("Math");
            r8 = r16.pow;
            r8 = Reflect.apply(r8, r16, [r3, r1]);
            r8 = r10 * r8;
            r8 = Reflect.apply(r14, r15, [r8]);
            r8 = r13 - r8;
            r8 = Reflect.apply(r11, r12, [r8]);
            r0 = r1;
            r2 = r0;
            if (r8 > r5) { block = 115; continue; }
          case 216:
            return r2;
        }
      }
    }, env);
  }

  // F14005 · trimZeros
  function make14005(env) {
    return H.capture(function trimZeros(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = r4.includes;
      r0 = ".";
      r1 = Reflect.apply(r1, r4, [r0]);
      r0 = r4;
      if (r1) {
        r3 = r4.replace;
        r2 = "";
        r1 = new RegExp("\\.?0+$", "");
        r0 = Reflect.apply(r3, r4, [r1, r2]);
      }
      return r0;
    }, env);
  }

  // F14006 · formatTickValue
  function make14006(env) {
    return H.capture(function formatTickValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            if (r10) { block = 30; continue; }
            r10 = "";
            return r10;
          case 30:
            r2 = 0;
            if (r9 === r2) { block = 448; continue; }
            r11 = H.globalValue("Math");
            r10 = r11.abs;
            r10 = Reflect.apply(r10, r11, [r9]);
            r0 = 10000;
            if (r10 >= r0) { block = 346; continue; }
            r12 = arg2;
            r10 = r9.toFixed;
            r14 = H.globalValue("Math");
            r13 = r14.abs;
            r15 = H.globalValue("Math");
            r11 = r15.pow;
            r3 = 10;
            r11 = Reflect.apply(r11, r15, [r3, r2]);
            r15 = r12 * r11;
            r17 = H.globalValue("Math");
            r16 = r17.round;
            r18 = H.globalValue("Math");
            r11 = r18.pow;
            r11 = Reflect.apply(r11, r18, [r3, r2]);
            r11 = r12 * r11;
            r11 = Reflect.apply(r16, r17, [r11]);
            r11 = r15 - r11;
            r11 = Reflect.apply(r13, r14, [r11]);
            r5 = 1e-09;
            r7 = r11 > r5;
            r4 = 1;
            r6 = 5;
            r0 = 0;
            r2 = 0;
            if (!r7) { block = 288; continue; }
          case 187:
            r1 = r0 + r4;
            r2 = r1;
            if (!(r1 < r6)) { block = 288; continue; }
            r14 = H.globalValue("Math");
            r13 = r14.abs;
            r15 = H.globalValue("Math");
            r11 = r15.pow;
            r11 = Reflect.apply(r11, r15, [r3, r1]);
            r15 = r12 * r11;
            r17 = H.globalValue("Math");
            r16 = r17.round;
            r18 = H.globalValue("Math");
            r11 = r18.pow;
            r11 = Reflect.apply(r11, r18, [r3, r1]);
            r11 = r12 * r11;
            r11 = Reflect.apply(r16, r17, [r11]);
            r11 = r15 - r11;
            r11 = Reflect.apply(r13, r14, [r11]);
            r0 = r1;
            r2 = r0;
            if (r11 > r5) { block = 187; continue; }
          case 288:
            r14 = Reflect.apply(r10, r9, [r2]);
            r11 = r14.includes;
            r10 = ".";
            r11 = Reflect.apply(r11, r14, [r10]);
            r10 = r14;
            if (!r11) { block = 344; continue; }
            r13 = r14.replace;
            r12 = "";
            r11 = new RegExp("\\.?0+$", "");
            r10 = Reflect.apply(r13, r14, [r11, r12]);
          case 344:
            return r10;
          case 346:
            r2 = 1000;
            r0 = r9 / r2;
            r9 = r0.toFixed;
            r2 = 1;
            r13 = Reflect.apply(r9, r0, [r2]);
            r10 = r13.includes;
            r9 = ".";
            r9 = Reflect.apply(r10, r13, [r9]);
            r11 = r13;
            if (!r9) { block = 421; continue; }
            r12 = r13.replace;
            r10 = "";
            r9 = new RegExp("\\.?0+$", "");
            r11 = Reflect.apply(r12, r13, [r9, r10]);
          case 421:
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r9 = "k";
            r8 = "";
            r8 = Reflect.apply(r10, r8, [r11, r9]);
            return r8;
          case 448:
            r8 = "0";
            return r8;
        }
      }
    }, env);
  }

  // F14007 · formatCompact
  function make14007(env) {
    return H.capture(function formatCompact(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r3 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r4]);
      if (!(r5)) {
        r5 = "—";
        return r5;
      }
      r6 = H.globalValue("Math");
      r5 = r6.abs;
      r5 = Reflect.apply(r5, r6, [r4]);
      r0 = 10000;
      if (!(r5 >= r0)) {
        r6 = H.globalValue("Math");
        r5 = r6.abs;
        r5 = Reflect.apply(r5, r6, [r4]);
        r0 = 100;
        if (!(r5 >= r0)) {
          r5 = r4.toFixed;
          r0 = 1;
          r9 = Reflect.apply(r5, r4, [r0]);
          r6 = r9.includes;
          r5 = ".";
          r6 = Reflect.apply(r6, r9, [r5]);
          r5 = r9;
          if (r6) {
            r8 = r9.replace;
            r7 = "";
            r6 = new RegExp("\\.?0+$", "");
            r5 = Reflect.apply(r8, r9, [r6, r7]);
          }
          return r5;
        }
        r6 = H.globalValue("String");
        r7 = H.globalValue("Math");
        r5 = r7.round;
        r5 = Reflect.apply(r5, r7, [r4]);
        r2 = void 0;
        r5 = Reflect.apply(r6, r2, [r5]);
        return r5;
      }
      r0 = 1000;
      r1 = r4 / r0;
      r4 = r1.toFixed;
      r0 = 1;
      r8 = Reflect.apply(r4, r1, [r0]);
      r5 = r8.includes;
      r4 = ".";
      r4 = Reflect.apply(r5, r8, [r4]);
      r6 = r8;
      if (r4) {
        r7 = r8.replace;
        r5 = "";
        r4 = new RegExp("\\.?0+$", "");
        r6 = Reflect.apply(r7, r8, [r4, r5]);
      }
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = "k";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r6, r4]);
      return r3;
    }, env);
  }

  // F14008 · buildLinePath
  function make14008(env) {
    return H.capture(function buildLinePath(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = arg1;
            r18 = arg2;
            r17 = arg3;
            r10 = r18.length;
            r0 = 0;
            r4 = r0 < r10;
            r12 = "";
            r3 = 1;
            r16 = " ";
            r15 = "L";
            r14 = "M";
            r2 = 2;
            r8 = void 0;
            r13 = globalThis;
            r5 = false;
            r10 = r12;
            if (!r4) { block = 183; continue; }
          case 57:
            r11 = r18[r0];
            r21 = H.globalValue("Number");
            r20 = r21.isFinite;
            r22 = Reflect.apply(r20, r21, [r11]);
            r1 = r0;
            r9 = r5;
            r21 = r12;
            r4 = false;
            r20 = r21;
            if (!r22) { block = 161; continue; }
            r23 = r19[r1];
            r22 = r23.toFixed;
            r24 = Reflect.apply(r22, r23, [r2]);
            r22 = Reflect.apply(r17, r8, [r11]);
            r11 = r22.toFixed;
            r23 = Reflect.apply(r11, r22, [r2]);
            r11 = H.globalValue("HermesInternal");
            r22 = r11.concat;
            if (r9) { block = 148; continue; }
            r11 = Reflect.apply(r22, r14, [r24, r16, r23]);
            block = 155; continue;
          case 148:
            r11 = Reflect.apply(r22, r15, [r24, r16, r23]);
          case 155:
            r20 = r21 + r11;
            r4 = true;
          case 161:
            r0 = r1 + r3;
            r11 = r18.length;
            r5 = r4;
            r12 = r20;
            r10 = r12;
            if (r0 < r11) { block = 57; continue; }
          case 183:
            return r10;
        }
      }
    }, env);
  }

  // F14009 · buildAreaPath
  function make14009(env) {
    return H.capture(function buildAreaPath(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r8 = arg1;
            r7[0] = r8;
            r9 = arg2;
            r7[1] = r9;
            r8 = arg3;
            r7[2] = r8;
            r8 = arg4;
            r7[3] = r8;
            r8 = "";
            r7[4] = r8;
            r3 = -1;
            r7[5] = r3;
            r8 = make24748(r7);
            r10 = r9.length;
            r4 = 0;
            r6 = r4 < r10;
            r3 = 1;
            r5 = void 0;
            r11 = globalThis;
            r0 = 0;
            if (!r6) { block = 139; continue; }
          case 77:
            r13 = r9[r0];
            r12 = H.globalValue("Number");
            r10 = r12.isFinite;
            r10 = Reflect.apply(r10, r12, [r13]);
            r2 = r0;
            if (r10) { block = 114; continue; }
            r1 = r2 - r3;
            r6 = Reflect.apply(r8, r5, [r1]);
            block = 126; continue;
          case 114:
            r1 = r7[5];
            if (!(r1 < r4)) { block = 126; continue; }
            r7[5] = r2;
          case 126:
            r0 = r2 + r3;
            r10 = r9.length;
            if (r0 < r10) { block = 77; continue; }
          case 139:
            r9 = r9.length;
            r3 = r9 - r3;
            r5 = Reflect.apply(r8, r5, [r3]);
            r7 = r7[4];
            return r7;
        }
      }
    }, env);
  }

  // F14010 · pickColor
  function make14010(env) {
    return H.capture(function pickColor(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4;
      r1 = arg1;
      if (!(r1)) {
        r2 = arg3;
        r3 = arg4;
        r4 = r2.length;
        r0 = 0;
        if (!(!(r4 > r0))) {
          r3 = r2;
        }
        r4 = arg2;
        r2 = r3.length;
        r2 = r4 % r2;
        r2 = r3[r2];
        return r2;
      }
      return r1;
    }, env);
  }

  // F14011 · apply
  function make14011(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_sin = global_Math.sin;
      const value = arg1[0];
      return Reflect.apply(get_sin, global_Math, [value]);
    }, env);
  }

  // F14012 · apply
  function make14012(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_cos = global_Math.cos;
      const value = arg1[0];
      return Reflect.apply(get_cos, global_Math, [value]);
    }, env);
  }

  // F14013 · apply
  function make14013(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_tan = global_Math.tan;
      const value = arg1[0];
      return Reflect.apply(get_tan, global_Math, [value]);
    }, env);
  }

  // F14014 · apply
  function make14014(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_asin = global_Math.asin;
      const value = arg1[0];
      return Reflect.apply(get_asin, global_Math, [value]);
    }, env);
  }

  // F14015 · apply
  function make14015(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_acos = global_Math.acos;
      const value = arg1[0];
      return Reflect.apply(get_acos, global_Math, [value]);
    }, env);
  }

  // F14016 · apply
  function make14016(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_atan = global_Math.atan;
      const value = arg1[0];
      return Reflect.apply(get_atan, global_Math, [value]);
    }, env);
  }

  // F14017 · apply
  function make14017(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_sqrt = global_Math.sqrt;
      const value = arg1[0];
      return Reflect.apply(get_sqrt, global_Math, [value]);
    }, env);
  }

  // F14018 · apply
  function make14018(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_cbrt = global_Math.cbrt;
      const value = arg1[0];
      return Reflect.apply(get_cbrt, global_Math, [value]);
    }, env);
  }

  // F14019 · apply
  function make14019(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_exp = global_Math.exp;
      const value = arg1[0];
      return Reflect.apply(get_exp, global_Math, [value]);
    }, env);
  }

  // F14020 · apply
  function make14020(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_log = global_Math.log;
      const value = arg1[0];
      return Reflect.apply(get_log, global_Math, [value]);
    }, env);
  }

  // F14021 · apply
  function make14021(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_log = global_Math.log;
      const value = arg1[0];
      return Reflect.apply(get_log, global_Math, [value]);
    }, env);
  }

  // F14022 · apply
  function make14022(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_abs = global_Math.abs;
      const value = arg1[0];
      return Reflect.apply(get_abs, global_Math, [value]);
    }, env);
  }

  // F14023 · apply
  function make14023(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_floor = global_Math.floor;
      const value = arg1[0];
      return Reflect.apply(get_floor, global_Math, [value]);
    }, env);
  }

  // F14024 · apply
  function make14024(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_ceil = global_Math.ceil;
      const value = arg1[0];
      return Reflect.apply(get_ceil, global_Math, [value]);
    }, env);
  }

  // F14025 · apply
  function make14025(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = arg1[0];
      return Reflect.apply(get_round, global_Math, [value]);
    }, env);
  }

  // F14026 · apply
  function make14026(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value = [];
      H.append(value, arg1, 0);
      return Reflect.apply(get_min, global_Math, value);
    }, env);
  }

  // F14027 · apply
  function make14027(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value = [];
      H.append(value, arg1, 0);
      return Reflect.apply(get_max, global_Math, value);
    }, env);
  }

  // F14028 · apply
  function make14028(env) {
    return H.capture(function apply(arg1) {
      const global_Math = H.globalValue("Math");
      const get_pow = global_Math.pow;
      const value = arg1[0];
      const value2 = arg1[1];
      return Reflect.apply(get_pow, global_Math, [value, value2]);
    }, env);
  }

  // F14029 · MathParser
  function make14029(env) {
    return H.capture(function MathParser(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({index: 0}, get_prototype);
      value.tokens = arg1;
      return value;
    }, env);
  }

  // F14030 · parse
  function make14030(env) {
    return H.capture(function parse() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r0 = r1.parseSum;
      r0 = Reflect.apply(r0, r1, []);
      r2 = r1.index;
      r1 = r1.tokens;
      r1 = r1.length;
      if (!(!(r2 === r1))) {
        return r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r1 = void 0;
      r3 = "trailing-token";
      r4 = r1;
      r0 = Reflect.construct(r2, [r3]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F14031 · peek
  function make14031(env) {
    return H.capture(function peek() {
      "use strict";
      const get_tokens = this.tokens;
      const get_index = this.index;
      return get_tokens[get_index];
    }, env);
  }

  // F14032 · isSymbol
  function make14032(env) {
    return H.capture(function isSymbol(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r2 = r3.peek;
      r2 = Reflect.apply(r2, r3, []);
      r0 = void 0;
      r0 = r2 !== r0;
      if (r0) {
        r4 = r2.kind;
        r3 = "symbol";
        r0 = r4 === r3;
      }
      if (r0) {
        r3 = arg1;
        r2 = r2.value;
        r0 = r2 === r3;
      }
      return r0;
    }, env);
  }

  // F14033 · expectSymbol
  function make14033(env) {
    return H.capture(function expectSymbol(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r6 = arg1;
      r2 = r3.isSymbol;
      r2 = Reflect.apply(r2, r3, [r6]);
      if (!(r2)) {
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r2 = "expected:";
        r7 = Reflect.apply(r4, r2, [r6]);
        r4 = void 0;
        r8 = r4;
        r2 = Reflect.construct(r5, [r7]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = r3.index;
      r0 = 1;
      r2 = r2 + r0;
      r3.index = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F14034 · parseSum
  function make14034(env) {
    return H.capture(function parseSum() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r1 = r5.parseProduct;
            r1 = Reflect.apply(r1, r5, []);
            r2 = r5.isSymbol;
            r4 = "+";
            r2 = Reflect.apply(r2, r5, [r4]);
            r3 = r1;
            if (r2) { block = 60; continue; }
            r6 = r5.isSymbol;
            r2 = "-";
            r2 = Reflect.apply(r6, r5, [r2]);
            r3 = r1;
            r1 = r3;
            if (!r2) { block = 171; continue; }
          case 60:
            r2 = H.scope(env);
            r6 = r5.peek;
            r6 = Reflect.apply(r6, r5, []);
            r6 = r6.value;
            r7 = r5.index;
            r0 = 1;
            r7 = r7 + r0;
            r5.index = r7;
            r7 = r5.parseProduct;
            r7 = Reflect.apply(r7, r5, []);
            r2[0] = r7;
            r2[1] = r3;
            if (r6 === r4) { block = 125; continue; }
            r6 = make32882(r2);
            block = 130; continue;
          case 125:
            r6 = make32881(r2);
          case 130:
            r2 = r5.isSymbol;
            r2 = Reflect.apply(r2, r5, [r4]);
            r3 = r6;
            if (r2) { block = 60; continue; }
            r7 = r5.isSymbol;
            r2 = "-";
            r2 = Reflect.apply(r7, r5, [r2]);
            r3 = r6;
            r1 = r3;
            if (r2) { block = 60; continue; }
          case 171:
            return r1;
        }
      }
    }, env);
  }

  // F14035 · parseProduct
  function make14035(env) {
    return H.capture(function parseProduct() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r1 = r5.parseUnary;
            r1 = Reflect.apply(r1, r5, []);
            r2 = r5.isSymbol;
            r4 = "*";
            r2 = Reflect.apply(r2, r5, [r4]);
            r3 = r1;
            if (r2) { block = 60; continue; }
            r6 = r5.isSymbol;
            r2 = "/";
            r2 = Reflect.apply(r6, r5, [r2]);
            r3 = r1;
            r1 = r3;
            if (!r2) { block = 171; continue; }
          case 60:
            r2 = H.scope(env);
            r6 = r5.peek;
            r6 = Reflect.apply(r6, r5, []);
            r6 = r6.value;
            r7 = r5.index;
            r0 = 1;
            r7 = r7 + r0;
            r5.index = r7;
            r7 = r5.parseUnary;
            r7 = Reflect.apply(r7, r5, []);
            r2[0] = r7;
            r2[1] = r3;
            if (r6 === r4) { block = 125; continue; }
            r6 = make32884(r2);
            block = 130; continue;
          case 125:
            r6 = make32883(r2);
          case 130:
            r2 = r5.isSymbol;
            r2 = Reflect.apply(r2, r5, [r4]);
            r3 = r6;
            if (r2) { block = 60; continue; }
            r7 = r5.isSymbol;
            r2 = "/";
            r2 = Reflect.apply(r7, r5, [r2]);
            r3 = r6;
            r1 = r3;
            if (r2) { block = 60; continue; }
          case 171:
            return r1;
        }
      }
    }, env);
  }

  // F14036 · parseUnary
  function make14036(env) {
    return H.capture(function parseUnary() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r2 = r3.isSymbol;
      r1 = "-";
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r2 = r3.isSymbol;
        r1 = "+";
        r1 = Reflect.apply(r2, r3, [r1]);
        if (!(r1)) {
          r1 = r3.parsePower;
          r1 = Reflect.apply(r1, r3, []);
          return r1;
        }
        r1 = r3.index;
        r0 = 1;
        r1 = r1 + r0;
        r3.index = r1;
        r1 = r3.parseUnary;
        r1 = Reflect.apply(r1, r3, []);
        return r1;
      }
      r1 = H.scope(env);
      r2 = r3.index;
      r0 = 1;
      r2 = r2 + r0;
      r3.index = r2;
      r2 = r3.parseUnary;
      r2 = Reflect.apply(r2, r3, []);
      r1[0] = r2;
      r1 = make24749(r1);
      return r1;
    }, env);
  }

  // F14037 · parsePower
  function make14037(env) {
    return H.capture(function parsePower() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r1 = H.scope(env);
      r2 = r3.parsePrimary;
      r2 = Reflect.apply(r2, r3, []);
      r1[0] = r2;
      r5 = r3.isSymbol;
      r4 = "^";
      r4 = Reflect.apply(r5, r3, [r4]);
      if (!(r4)) {
        return r2;
      }
      r2 = r3.index;
      r0 = 1;
      r2 = r2 + r0;
      r3.index = r2;
      r2 = r3.parseUnary;
      r2 = Reflect.apply(r2, r3, []);
      r1[1] = r2;
      r1 = make24750(r1);
      return r1;
    }, env);
  }

  // F14038 · parsePrimary
  function make14038(env) {
    return H.capture(function parsePrimary() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r2 = H.scope(null);
            r3 = r4.peek;
            r8 = Reflect.apply(r3, r4, []);
            r2[0] = r8;
            if (r8) { block = 57; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r11 = "unexpected-end";
            r12 = r5;
            r3 = Reflect.construct(r6, [r11]);
            r3 = H.isObject(r3) ? r3 : r5;
            throw r3;
          case 57:
            r5 = r8.kind;
            r3 = "number";
            if (r5 === r3) { block = 696; continue; }
            r5 = r8.kind;
            r3 = "name";
            if (r5 === r3) { block = 216; continue; }
            r5 = r8.kind;
            r3 = "symbol";
            if (!(r5 === r3)) { block = 117; continue; }
            r5 = r8.value;
            r3 = "(";
            if (r5 === r3) { block = 169; continue; }
          case 117:
            r3 = globalThis;
            r6 = H.globalValue("Error");
            r7 = r8.value;
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r3 = "unexpected-token:";
            r11 = Reflect.apply(r5, r3, [r7]);
            r5 = void 0;
            r12 = r5;
            r3 = Reflect.construct(r6, [r11]);
            r3 = H.isObject(r3) ? r3 : r5;
            throw r3;
          case 169:
            r3 = r4.index;
            r0 = 1;
            r3 = r3 + r0;
            r4.index = r3;
            r3 = r4.parseSum;
            r3 = Reflect.apply(r3, r4, []);
            r6 = r4.expectSymbol;
            r5 = ")";
            r5 = Reflect.apply(r6, r4, [r5]);
            return r3;
          case 216:
            r3 = r4.index;
            r0 = 1;
            r3 = r3 + r0;
            r4.index = r3;
            r5 = r4.isSymbol;
            r3 = "(";
            r3 = Reflect.apply(r5, r4, [r3]);
            if (r3) { block = 328; continue; }
            r5 = r8.value;
            r3 = r5.toLowerCase;
            r5 = Reflect.apply(r3, r5, []);
            r3 = "pi";
            if (r5 === r3) { block = 319; continue; }
            r3 = "tau";
            if (r5 === r3) { block = 310; continue; }
            r3 = "e";
            if (r5 === r3) { block = 301; continue; }
            r3 = make24756(r2);
            return r3;
          case 301:
            r1 = void 0;
            r3 = make24755(r1);
            return r3;
          case 310:
            r1 = void 0;
            r3 = make24754(r1);
            return r3;
          case 319:
            r1 = void 0;
            r3 = make24753(r1);
            return r3;
          case 328:
            r3 = r4.index;
            r3 = r3 + r0;
            r4.index = r3;
            r3 = [];
            r2[1] = r3;
            r5 = r4.isSymbol;
            r7 = ")";
            r5 = Reflect.apply(r5, r4, [r7]);
            if (r5) { block = 460; continue; }
            r6 = r3.push;
            r5 = r4.parseSum;
            r5 = Reflect.apply(r5, r4, []);
            r5 = Reflect.apply(r6, r3, [r5]);
            r5 = r4.isSymbol;
            r6 = ",";
            r5 = Reflect.apply(r5, r4, [r6]);
            if (!r5) { block = 460; continue; }
          case 411:
            r5 = r4.index;
            r5 = r5 + r0;
            r4.index = r5;
            r9 = r3.push;
            r5 = r4.parseSum;
            r5 = Reflect.apply(r5, r4, []);
            r5 = Reflect.apply(r9, r3, [r5]);
            r5 = r4.isSymbol;
            r5 = Reflect.apply(r5, r4, [r6]);
            if (r5) { block = 411; continue; }
          case 460:
            r5 = env;
            r6 = r4.expectSymbol;
            r6 = Reflect.apply(r6, r4, [r7]);
            r7 = r8.value;
            r6 = r7.toLowerCase;
            r7 = Reflect.apply(r6, r7, []);
            r5 = r5[0];
            r5 = r5[r7];
            r2[2] = r5;
            if (r5) { block = 555; continue; }
            r6 = globalThis;
            r9 = H.globalValue("Error");
            r10 = r8.value;
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r6 = "unknown-function:";
            r11 = Reflect.apply(r8, r6, [r10]);
            r8 = void 0;
            r12 = r8;
            r6 = Reflect.construct(r9, [r11]);
            r6 = H.isObject(r6) ? r6 : r8;
            throw r6;
          case 555:
            r8 = r5.arity;
            r6 = "atLeast1";
            if (r8 === r6) { block = 633; continue; }
            r6 = r3.length;
            r5 = r5.arity;
            if (r6 === r5) { block = 642; continue; }
            r5 = globalThis;
            r8 = H.globalValue("Error");
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "arity:";
            r11 = Reflect.apply(r6, r5, [r7]);
            r6 = void 0;
            r12 = r6;
            r5 = Reflect.construct(r8, [r11]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 633:
            r3 = r3.length;
            if (r3 < r0) { block = 649; continue; }
          case 642:
            r3 = make24752(r2);
            return r3;
          case 649:
            r3 = globalThis;
            r6 = H.globalValue("Error");
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r3 = "arity:";
            r11 = Reflect.apply(r5, r3, [r7]);
            r5 = void 0;
            r12 = r5;
            r3 = Reflect.construct(r6, [r11]);
            r3 = H.isObject(r3) ? r3 : r5;
            throw r3;
          case 696:
            r3 = r4.index;
            r0 = 1;
            r3 = r3 + r0;
            r4.index = r3;
            r2 = make24751(r2);
            return r2;
        }
      }
    }, env);
  }

  // F24748 · flush
  function make24748(env) {
    return H.capture(function flush(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r1 = r5[5];
            r0 = 0;
            if (r1 < r0) { block = 360; continue; }
            r7 = arg1;
            r10 = r5[4];
            r8 = r5[0];
            r9 = r8[r1];
            r6 = r9.toFixed;
            r1 = 2;
            r14 = Reflect.apply(r6, r9, [r1]);
            r9 = r5[2];
            r6 = r5[1];
            r0 = r5[5];
            r6 = r6[r0];
            r4 = void 0;
            r9 = Reflect.apply(r9, r4, [r6]);
            r6 = r9.toFixed;
            r13 = Reflect.apply(r6, r9, [r1]);
            r6 = globalThis;
            r9 = H.globalValue("HermesInternal");
            r11 = r9.concat;
            r12 = " ";
            r9 = "M";
            r9 = Reflect.apply(r11, r9, [r14, r12, r13]);
            r9 = r10 + r9;
            r5[4] = r9;
            r0 = r5[5];
            r2 = 1;
            r0 = r0 + r2;
            r11 = "L";
            if (!(r0 <= r7)) { block = 222; continue; }
          case 134:
            r13 = r5[4];
            r9 = r5[0];
            r14 = r9[r0];
            r10 = r14.toFixed;
            r15 = Reflect.apply(r10, r14, [r1]);
            r14 = r5[2];
            r10 = r5[1];
            r10 = r10[r0];
            r14 = Reflect.apply(r14, r4, [r10]);
            r10 = r14.toFixed;
            r14 = Reflect.apply(r10, r14, [r1]);
            r10 = H.globalValue("HermesInternal");
            r10 = r10.concat;
            r10 = Reflect.apply(r10, r11, [r15, r12, r14]);
            r10 = r13 + r10;
            r5[4] = r10;
            r0 = r0 + r2;
            r8 = r9;
            if (r0 <= r7) { block = 134; continue; }
          case 222:
            r10 = r5[4];
            r9 = r8[r7];
            r7 = r9.toFixed;
            r14 = Reflect.apply(r7, r9, [r1]);
            r9 = r5[3];
            r7 = r9.toFixed;
            r13 = Reflect.apply(r7, r9, [r1]);
            r7 = H.globalValue("HermesInternal");
            r7 = r7.concat;
            r7 = Reflect.apply(r7, r11, [r14, r12, r13]);
            r7 = r10 + r7;
            r5[4] = r7;
            r0 = r5[5];
            r10 = r8[r0];
            r8 = r10.toFixed;
            r10 = Reflect.apply(r8, r10, [r1]);
            r8 = r9.toFixed;
            r17 = Reflect.apply(r8, r9, [r1]);
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r16 = "Z";
            r20 = r11;
            r19 = r10;
            r18 = r12;
            r6 = Reflect.apply(r8, r20, [r19, r18, r17, r16]);
            r6 = r7 + r6;
            r5[4] = r6;
            r1 = -1;
            r5[5] = r1;
            return r4;
          case 360:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F24749
  function make24749(env) {
    return H.capture(function fn24749(arg1) {
      "use strict";
      const value = env[0];
      const value2 = value(arg1);
      return -value2;
    }, env);
  }

  // F24750
  function make24750(env) {
    return H.capture(function fn24750(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_pow = global_Math.pow;
      const value = env[0];
      const value2 = value(arg1);
      const value3 = env[1];
      const value4 = value3(arg1);
      return Reflect.apply(get_pow, global_Math, [value2, value4]);
    }, env);
  }

  // F24751
  function make24751(env) {
    return H.capture(function fn24751() {
      "use strict";
      const value = env[0];
      return value.value;
    }, env);
  }

  // F24752
  function make24752(env) {
    return H.capture(function fn24752(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[2];
      const get_apply = value.apply;
      const value2 = env[1];
      const get_map = value2.map;
      const value3 = make32885(scope);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      return Reflect.apply(get_apply, value, [value4]);
    }, env);
  }

  // F24753
  function make24753(env) {
    return H.capture(function fn24753() {
      "use strict";
      const global_Math = H.globalValue("Math");
      return global_Math.PI;
    }, env);
  }

  // F24754
  function make24754(env) {
    return H.capture(function fn24754() {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_PI = global_Math.PI;
      return get_PI * 2;
    }, env);
  }

  // F24755
  function make24755(env) {
    return H.capture(function fn24755() {
      "use strict";
      const global_Math = H.globalValue("Math");
      return global_Math.E;
    }, env);
  }

  // F24756
  function make24756(env) {
    return H.capture(function fn24756(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[0];
      r3 = r2.value;
      r2 = arg1;
      r2 = r2[r3];
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = NaN;
      }
      return r2;
    }, env);
  }

  // F32881
  function make32881(env) {
    return H.capture(function fn32881(arg1) {
      "use strict";
      const value = env[1];
      const value2 = value(arg1);
      const value3 = env[0];
      const value4 = value3(arg1);
      return value2 + value4;
    }, env);
  }

  // F32882
  function make32882(env) {
    return H.capture(function fn32882(arg1) {
      "use strict";
      const value = env[1];
      const value2 = value(arg1);
      const value3 = env[0];
      const value4 = value3(arg1);
      return value2 - value4;
    }, env);
  }

  // F32883
  function make32883(env) {
    return H.capture(function fn32883(arg1) {
      "use strict";
      const value = env[1];
      const value2 = value(arg1);
      const value3 = env[0];
      const value4 = value3(arg1);
      return value2 * value4;
    }, env);
  }

  // F32884
  function make32884(env) {
    return H.capture(function fn32884(arg1) {
      "use strict";
      const value = env[1];
      const value2 = value(arg1);
      const value3 = env[0];
      const value4 = value3(arg1);
      return value2 / value4;
    }, env);
  }

  // F32885
  function make32885(env) {
    return H.capture(function fn32885(arg1) {
      "use strict";
      const value = env[0];
      return arg1(value);
    }, env);
  }

  return make1996(void 0);
};
