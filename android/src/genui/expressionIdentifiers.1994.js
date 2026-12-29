// Metro 1994 · expressionIdentifiers
module.exports = function(H) {
  // F1995
  function make1995(env) {
    return H.capture(function module1994(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_expressionIdentifiers = make13990(void 0);
      scope[5] = fn_expressionIdentifiers;
      scope[6] = make13992(void 0);
      scope[7] = make13994(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildComputedGraph = make13991(scope);
      exports.evaluateComputed = make13993(scope);
      exports.expressionIdentifiers = fn_expressionIdentifiers;
      exports.formatComputed = make13995(void 0);
      scope[2] = 512;
      scope[3] = 50;
      const value2 = new RegExp("^[A-Za-z_][A-Za-z0-9_]{0,63}$", "");
      scope[4] = value2;
      return void 0;
    }, env);
  }

  // F13990 · expressionIdentifiers
  function make13990(env) {
    return H.capture(function expressionIdentifiers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r1 = globalThis;
            r1 = H.globalValue("Set");
            r2 = void 0;
            r9 = r2;
            r1 = Reflect.construct(r1, []);
            r1 = H.isObject(r1) ? r1 : r2;
            r4 = new RegExp("([A-Za-z_][A-Za-z0-9_]*)\\s*(\\()?", "g");
            r2 = r4.exec;
            r2 = Reflect.apply(r2, r4, [r5]);
            r0 = null;
            r3 = "(";
            if (r2 === r0) { block = 99; continue; }
          case 60:
            r7 = r2[2];
            r6 = r2;
            if (r7 === r3) { block = 85; continue; }
            r7 = r1.add;
            r6 = r6[1];
            r6 = Reflect.apply(r7, r1, [r6]);
          case 85:
            r6 = r4.exec;
            r2 = Reflect.apply(r6, r4, [r5]);
            if (!(r2 === r0)) { block = 60; continue; }
          case 99:
            return r1;
        }
      }
    }, env);
  }

  // F13991 · buildComputedGraph
  function make13991(env) {
    return H.capture(function buildComputedGraph(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = arg1;
              r7 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r5 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r0 = Reflect.apply(r0, r1, [r9]);
              if (!r0) { block = 716; continue; }
              r0 = r9.length;
              r6 = 0;
              if (r0 === r6) { block = 716; continue; }
              r11 = env;
              r0 = H.scope(null);
              r4 = [];
              r1 = H.globalValue("Map");
              r2 = void 0;
              r24 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r0[0] = r3;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r24 = r2;
              r1 = Reflect.construct(r1, []);
              r2 = H.isObject(r1) ? r1 : r2;
              r0[1] = r2;
              r1 = H.globalValue("Set");
              r8 = void 0;
              r24 = r8;
              r1 = Reflect.construct(r1, []);
              r10 = H.isObject(r1) ? r1 : r8;
              r8 = r9.slice;
              r1 = r11[3];
              r1 = Reflect.apply(r8, r9, [r6, r1]);
              r9 = r1;
              r8 = H.begin(r9);
              r1 = "";
            case 162:
              handler = -1;
              r17 = r9;
              step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
              r18 = r8;
              if (r18 === r7) { block = 569; continue; }
              handler = 562;
              r16 = r17;
              if (!r17) { block = 557; continue; }
              r17 = r16;
              if (!(typeof r17 === "object")) { block = 557; continue; }
              r17 = r16;
              r15 = r17;
              r18 = r17.id;
              r17 = r1;
              if (!(typeof r18 === "string")) { block = 238; continue; }
              r18 = r15;
              r19 = r18.id;
              r18 = r19.trim;
              r17 = Reflect.apply(r18, r19, []);
            case 238:
              handler = 562;
              r14 = r17;
              r17 = r15;
              r18 = r17.expr;
              r17 = r1;
              if (!(typeof r18 === "string")) { block = 279; continue; }
              r18 = r15;
              r19 = r18.expr;
              r18 = r19.trim;
              r17 = Reflect.apply(r18, r19, []);
            case 279:
              handler = 562;
              r13 = r17;
              r17 = r14;
              if (!r17) { block = 294; continue; }
              r17 = r13;
              if (r17) { block = 299; continue; }
            case 294:
              handler = 562;
              block = 162; continue;
            case 299:
              handler = 562;
              r19 = r11[4];
              r18 = r19.test;
              r17 = r14;
              r17 = Reflect.apply(r18, r19, [r17]);
              if (!r17) { block = 552; continue; }
              r18 = r10.has;
              r17 = r14;
              r17 = Reflect.apply(r18, r10, [r17]);
              if (r17) { block = 552; continue; }
              r17 = r13;
              r18 = r17.length;
              r17 = r11[2];
              if (r18 > r17) { block = 547; continue; }
              r18 = r11[0];
              r17 = r11[1];
              r17 = r17[0];
              r17 = Reflect.apply(r18, r7, [r17]);
              r18 = r17.compileMathExpression;
              r17 = r13;
              r17 = Reflect.apply(r18, r7, [r17]);
              r12 = r17;
              if (r17) { block = 402; continue; }
              block = 162; continue;
            case 402:
              handler = 562;
              r17 = r10.add;
              r19 = r14;
              r17 = Reflect.apply(r17, r10, [r19]);
              r18 = r4.push;
              r17 = {id: null, expr: null};
              r17.id = r19;
              r19 = r13;
              r17.expr = r19;
              r21 = r11[6];
              r19 = r15;
              r19 = r19.format;
              r19 = Reflect.apply(r21, r7, [r19]);
              if (r19 === r7) { block = 485; continue; }
              r19 = {format: null};
              r20 = r15;
              r20 = r20.format;
              r20 = Reflect.apply(r21, r7, [r20]);
              r19.format = r20;
              block = 487; continue;
            case 485:
              handler = 562;
              r19 = {};
            case 487:
              handler = 562;
              r23 = r17;
              r22 = r19;
              r19 = H.spread(r23, r22);
              r17 = Reflect.apply(r18, r4, [r17]);
              r18 = r3.set;
              r19 = r14;
              r17 = r12;
              r17 = Reflect.apply(r18, r3, [r19, r17]);
              r18 = r2.set;
              r20 = r11[5];
              r17 = r13;
              r17 = Reflect.apply(r20, r7, [r17]);
              r17 = Reflect.apply(r18, r2, [r19, r17]);
              block = 162; continue;
            case 547:
              handler = 562;
              block = 162; continue;
            case 552:
              handler = 562;
              block = 162; continue;
            case 557:
              handler = 562;
              block = 162; continue;
            case 562:
              handler = -1;
              r1 = caught;
              H.close(r8, true);
              throw r1;
            case 569:
              handler = -1;
              r1 = r4.length;
              if (r1 === r6) { block = 712; continue; }
              r1 = H.globalValue("Set");
              r6 = void 0;
              r24 = r6;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r6;
              r0[2] = r1;
              r5 = H.globalValue("Map");
              r6 = void 0;
              r24 = r6;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r6;
              r0[3] = r5;
              r6 = make24746(r0);
              r0[4] = r6;
              r0 = r4;
              r5 = H.begin(r0);
            case 646:
              handler = -1;
              r8 = r0;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r7) { block = 684; continue; }
              handler = 677;
              r9 = r8.id;
              r8 = [];
              r8 = Reflect.apply(r6, r7, [r9, r8]);
              block = 646; continue;
            case 677:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 684:
              handler = -1;
              r0 = {fields: null, compiled: null, deps: null, cyclic: null};
              r0.fields = r4;
              r0.compiled = r3;
              r0.deps = r2;
              r0.cyclic = r1;
              return r0;
            case 712:
              handler = -1;
              r0 = null;
              return r0;
            case 716:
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

  // F13992 · formatOf
  function make13992(env) {
    return H.capture(function formatOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 373; continue; }
            if (!(typeof r5 === "object")) { block = 373; continue; }
            r4 = globalThis;
            r3 = H.globalValue("Array");
            r2 = r3.isArray;
            r2 = Reflect.apply(r2, r3, [r5]);
            if (r2) { block = 373; continue; }
            r2 = r5.style;
            r3 = {};
            r6 = "decimal";
            if (r2 === r6) { block = 72; continue; }
            r6 = "currency";
            if (r2 === r6) { block = 72; continue; }
            r6 = "percent";
            if (!(r2 === r6)) { block = 78; continue; }
          case 72:
            r3.style = r2;
          case 78:
            r2 = r5.currency;
            if (!(typeof r2 === "string")) { block = 104; continue; }
            r2 = r5.currency;
            r3.currency = r2;
          case 104:
            r2 = r5.locale;
            if (!(typeof r2 === "string")) { block = 130; continue; }
            r2 = r5.locale;
            r3.locale = r2;
          case 130:
            r13 = r5.minimumFractionDigits;
            r2 = void 0;
            r6 = void 0;
            if (!(typeof r13 === "number")) { block = 224; continue; }
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r13]);
            r6 = void 0;
            if (!r7) { block = 224; continue; }
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r12 = H.globalValue("Math");
            r7 = r12.floor;
            r7 = Reflect.apply(r7, r12, [r13]);
            r0 = 20;
            r7 = Reflect.apply(r10, r11, [r0, r7]);
            r0 = 0;
            r6 = Reflect.apply(r8, r9, [r0, r7]);
          case 224:
            r13 = r5.maximumFractionDigits;
            r5 = void 0;
            if (!(typeof r13 === "number")) { block = 316; continue; }
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r13]);
            r5 = void 0;
            if (!r7) { block = 316; continue; }
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.min;
            r12 = H.globalValue("Math");
            r7 = r12.floor;
            r7 = Reflect.apply(r7, r12, [r13]);
            r0 = 20;
            r7 = Reflect.apply(r10, r11, [r0, r7]);
            r0 = 0;
            r5 = Reflect.apply(r8, r9, [r0, r7]);
          case 316:
            if (r6 === r2) { block = 326; continue; }
            r3.minimumFractionDigits = r6;
          case 326:
            if (r5 === r2) { block = 336; continue; }
            r3.maximumFractionDigits = r5;
          case 336:
            r5 = H.globalValue("Object");
            r4 = r5.keys;
            r4 = Reflect.apply(r4, r5, [r3]);
            r4 = r4.length;
            r0 = 0;
            r1 = r4 > r0;
            r2 = void 0;
            if (!r1) { block = 371; continue; }
            r2 = r3;
          case 371:
            return r2;
          case 373:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F13993 · evaluateComputed
  function make13993(env) {
    return H.capture(function evaluateComputed(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(env);
              r1 = arg1;
              r2[0] = r1;
              r0 = arg2;
              r2[1] = r0;
              r0 = {};
              r2[2] = r0;
              r5 = globalThis;
              r3 = H.globalValue("Set");
              r4 = void 0;
              r11 = r4;
              r3 = Reflect.construct(r3, []);
              r3 = H.isObject(r3) ? r3 : r4;
              r2[3] = r3;
              r4 = make24747(r2);
              r2[4] = r4;
              r1 = r1.fields;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 73:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r1) { block = 128; continue; }
              handler = 121;
              r7 = r6.id;
              r6 = H.globalValue("Set");
              r8 = void 0;
              r11 = r8;
              r6 = Reflect.construct(r6, []);
              r6 = H.isObject(r6) ? r6 : r8;
              r6 = Reflect.apply(r4, r1, [r7, r6]);
              block = 73; continue;
            case 121:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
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

  // F13994 · readInput
  function make13994(env) {
    return H.capture(function readInput(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r2 = arg2;
      r1 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.hasOwn;
      r4 = Reflect.apply(r4, r5, [r3, r2]);
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r2 = r3[r2];
      if (!(typeof r2 === "number")) {
        if (!(typeof r2 === "string")) {
          r0 = void 0;
          return r0;
        }
        r3 = r2.trim;
        r4 = Reflect.apply(r3, r2, []);
        r0 = void 0;
        if (!(r4)) {
          return r0;
        }
        r3 = H.globalValue("Number");
        r4 = Reflect.apply(r3, r0, [r4]);
        r5 = H.globalValue("Number");
        r3 = r5.isFinite;
        r5 = Reflect.apply(r3, r5, [r4]);
        r3 = void 0;
        if (r5) {
          r3 = r4;
        }
        return r3;
      }
      r3 = H.globalValue("Number");
      r1 = r3.isFinite;
      r3 = Reflect.apply(r1, r3, [r2]);
      r1 = void 0;
      if (r3) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F13995 · formatComputed
  function make13995(env) {
    return H.capture(function formatComputed(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = arg2;
              r9 = null;
              r0 = r11 == r9;
              r2 = void 0;
              r10 = void 0;
              if (r0) { block = 21; continue; }
              r10 = r11.style;
            case 21:
              handler = -1;
              if (!(r10 == r9)) { block = 29; continue; }
              r10 = "decimal";
            case 29:
              handler = -1;
              r0 = r11 == r9;
              r8 = void 0;
              if (r0) { block = 44; continue; }
              r8 = r11.maximumFractionDigits;
            case 44:
              handler = -1;
              if (!(r8 == r9)) { block = 64; continue; }
              r1 = "decimal";
              r0 = 0;
              if (!(r10 === r1)) { block = 61; continue; }
              r0 = 2;
            case 61:
              handler = -1;
              r8 = r0;
            case 64:
              handler = -1;
              r0 = r11 == r9;
              r7 = void 0;
              if (r0) { block = 79; continue; }
              r7 = r11.minimumFractionDigits;
            case 79:
              handler = -1;
              if (!(r7 == r9)) { block = 85; continue; }
              r7 = 0;
            case 85:
              handler = -1;
              r1 = arg1;
              handler = 262;
              r3 = globalThis;
              r0 = H.globalValue("Intl");
              r5 = r0.NumberFormat;
              r0 = r11 == r9;
              r4 = void 0;
              if (r0) { block = 119; continue; }
              r4 = r11.locale;
            case 119:
              handler = 262;
              if (!(r4 == r9)) { block = 129; continue; }
              r4 = "zh-CN";
            case 129:
              handler = 262;
              r0 = {style: null};
              r0.style = r10;
              r6 = "currency";
              if (r10 === r6) { block = 151; continue; }
              r6 = {};
              block = 189; continue;
            case 151:
              handler = 262;
              r12 = r11 == r9;
              r10 = void 0;
              if (r12) { block = 166; continue; }
              r10 = r11.currency;
            case 166:
              handler = 262;
              if (!(r10 == r9)) { block = 176; continue; }
              r10 = "CNY";
            case 176:
              handler = 262;
              r9 = {currency: null};
              r9.currency = r10;
              r6 = r9;
            case 189:
              handler = 262;
              r14 = r0;
              r13 = r6;
              r6 = H.spread(r14, r13);
              H.own(r0, "minimumFractionDigits", r7);
              r6 = H.globalValue("Math");
              r3 = r6.max;
              r3 = Reflect.apply(r3, r6, [r7, r8]);
              H.own(r0, "maximumFractionDigits", r3);
              r3 = void 0;
              r15 = r3;
              r14 = r4;
              r13 = r0;
              r0 = Reflect.construct(r5, [r14, r13]);
              r3 = H.isObject(r0) ? r0 : r3;
              r0 = r3.format;
              r0 = Reflect.apply(r0, r3, [r1]);
              handler = -1;
              return r0;
            case 262:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r0 = H.globalValue("String");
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

  // F24746 · visit
  function make24746(env) {
    return H.capture(function visit(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r1 = arg1;
              r0 = void 0;
              r8 = void 0;
              r7 = r3[3];
              r2 = r7.get;
              r2 = Reflect.apply(r2, r7, [r1]);
              r6 = "done";
              if (r2 === r6) { block = 267; continue; }
              r5 = arg2;
              r4 = "visiting";
              if (r2 === r4) { block = 186; continue; }
              r2 = r7.set;
              r2 = Reflect.apply(r2, r7, [r1, r4]);
              r4 = r3[1];
              r2 = r4.get;
              r2 = Reflect.apply(r2, r4, [r1]);
              r4 = null;
              if (!(r2 == r4)) { block = 86; continue; }
              r2 = [];
            case 86:
              handler = -1;
              r7 = r2;
              r4 = H.begin(r7);
            case 92:
              handler = -1;
              r9 = r7;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r9 = r4;
              if (r9 === r0) { block = 169; continue; }
              handler = 162;
              r8 = r11;
              r10 = r3[0];
              r9 = r10.has;
              r9 = Reflect.apply(r9, r10, [r11]);
              if (!r9) { block = 160; continue; }
              r11 = r3[4];
              r10 = r8;
              r9 = [];
              r15 = r9;
              r14 = r5;
              r13 = 0;
              r12 = H.append(r15, r14, r13);
              H.own(r9, r12, r1, true);
              r9 = Reflect.apply(r11, r0, [r10, r9]);
            case 160:
              handler = 162;
              block = 92; continue;
            case 162:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 169:
              handler = -1;
              r4 = r3[3];
              r2 = r4.set;
              r2 = Reflect.apply(r2, r4, [r1, r6]);
              return r0;
            case 186:
              handler = -1;
              r2 = r5.indexOf;
              r2 = Reflect.apply(r2, r5, [r1]);
              r4 = 0;
              if (r2 >= r4) { block = 212; continue; }
              r4 = [];
              r4[0] = r1;
              block = 222; continue;
            case 212:
              handler = -1;
              r1 = r5.slice;
              r4 = Reflect.apply(r1, r5, [r2]);
            case 222:
              handler = -1;
              r1 = r4;
              r2 = H.begin(r1);
            case 228:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 265; continue; }
              handler = 258;
              r5 = r3[2];
              r4 = r5.add;
              r4 = Reflect.apply(r4, r5, [r6]);
              block = 228; continue;
            case 258:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 265:
              handler = -1;
              return r0;
            case 267:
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

  // F24747 · valueOf
  function make24747(env) {
    return H.capture(function valueOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r1 = arg1;
              r2 = void 0;
              r12 = void 0;
              r11 = void 0;
              r0 = r4[2];
              r3 = r1 in r0;
              if (r3) { block = 365; continue; }
              r5 = r4[3];
              r3 = r5.has;
              r3 = Reflect.apply(r3, r5, [r1]);
              if (r3) { block = 363; continue; }
              r3 = r4[0];
              r10 = r3;
              r5 = r3.cyclic;
              r3 = r5.has;
              r3 = Reflect.apply(r3, r5, [r1]);
              if (r3) { block = 363; continue; }
              r7 = arg2;
              r3 = r7.has;
              r3 = Reflect.apply(r3, r7, [r1]);
              if (r3) { block = 363; continue; }
              r3 = r10;
              r5 = r3.compiled;
              r3 = r5.get;
              r5 = Reflect.apply(r3, r5, [r1]);
              if (r5) { block = 118; continue; }
              return r2;
            case 118:
              handler = -1;
              r3 = r7.add;
              r3 = Reflect.apply(r3, r7, [r1]);
              r3 = {};
              r6 = r10;
              r8 = r6.deps;
              r6 = r8.get;
              r6 = Reflect.apply(r6, r8, [r1]);
              r8 = null;
              if (!(r6 == r8)) { block = 159; continue; }
              r6 = [];
            case 159:
              handler = -1;
              r9 = r6;
              r8 = H.begin(r9);
              r6 = env.p;
            case 168:
              handler = -1;
              r13 = r9;
              step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
              r13 = r8;
              if (r13 === r2) { block = 301; continue; }
              handler = 294;
              r12 = r15;
              r13 = r4[0];
              r10 = r13;
              r14 = r13.compiled;
              r13 = r14.has;
              r13 = Reflect.apply(r13, r14, [r15]);
              if (r13) { block = 230; continue; }
              r15 = r6[7];
              r14 = r4[1];
              r13 = r12;
              r13 = Reflect.apply(r15, r2, [r14, r13]);
              block = 243; continue;
            case 230:
              handler = 294;
              r15 = r4[4];
              r14 = r12;
              r13 = Reflect.apply(r15, r2, [r14, r7]);
            case 243:
              handler = 294;
              r11 = r13;
              if (r13 === r2) { block = 262; continue; }
              r14 = r12;
              r13 = r11;
              r3[r14] = r13;
              block = 168; continue;
            case 262:
              handler = 294;
              r9 = r4[3];
              r6 = r9.add;
              r6 = Reflect.apply(r6, r9, [r1]);
              r6 = r7.delete;
              r6 = Reflect.apply(r6, r7, [r1]);
              handler = -1;
              r6 = r8;
              H.close(r6, false);
              return r2;
            case 294:
              handler = -1;
              r6 = caught;
              H.close(r8, true);
              throw r6;
            case 301:
              handler = -1;
              r6 = r7.delete;
              r6 = Reflect.apply(r6, r7, [r1]);
              r3 = Reflect.apply(r5, r2, [r3]);
              r5 = globalThis;
              r6 = H.globalValue("Number");
              r5 = r6.isFinite;
              r5 = Reflect.apply(r5, r6, [r3]);
              if (r5) { block = 353; continue; }
              r6 = r4[3];
              r5 = r6.add;
              r5 = Reflect.apply(r5, r6, [r1]);
              return r2;
            case 353:
              handler = -1;
              r4 = r4[2];
              r4[r1] = r3;
              return r3;
            case 363:
              handler = -1;
              return r2;
            case 365:
              handler = -1;
              r0 = r0[r1];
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

  return make1995(void 0);
};
