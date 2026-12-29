// Metro 2158 · sameDrawerRow
module.exports = function(H) {
  // F2159
  function make2159(env) {
    return H.capture(function module2158(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_sameDrawerRow = make15231(scope);
      scope[2] = fn_sameDrawerRow;
      scope[3] = make15233(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.UPDATED_AT_TOLERANCE_MS = void 0;
      exports.reuseUnchangedSessionRows = make15234(scope);
      exports.sameDrawerRow = fn_sameDrawerRow;
      exports.stableSessionRows = make15232(scope);
      exports.UPDATED_AT_TOLERANCE_MS = 2000;
      scope[0] = 2000;
      const global_Set = H.globalValue("Set");
      const value2 = ["lastMessage"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      return void 0;
    }, env);
  }

  // F15231 · sameDrawerRow
  function make15231(env) {
    return H.capture(function sameDrawerRow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r6 = arg1;
              r5 = arg2;
              r4 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (r6 === r5) { block = 302; continue; }
              r3 = globalThis;
              r1 = H.globalValue("Object");
              r0 = r1.keys;
              r1 = Reflect.apply(r0, r1, [r6]);
              r2 = H.globalValue("Object");
              r0 = r2.keys;
              r0 = Reflect.apply(r0, r2, [r5]);
              r2 = r1.length;
              r1 = r0.length;
              if (!(r2 === r1)) { block = 298; continue; }
              r2 = r0;
              r1 = H.begin(r2);
              r0 = "updatedAt";
            case 85:
              handler = -1;
              r11 = r2;
              step = H.next(r1); if (step) { r13 = step.value; } else { r1 = r13 = void 0; };
              r11 = r1;
              if (r11 === r4) { block = 294; continue; }
              handler = 287;
              r9 = r13;
              r12 = r10[1];
              r11 = r12.has;
              r11 = Reflect.apply(r11, r12, [r13]);
              if (r11) { block = 282; continue; }
              r11 = r9;
              r8 = r6[r11];
              r7 = r5[r11];
              if (r11 === r0) { block = 179; continue; }
              r14 = H.globalValue("Object");
              r13 = r14.is;
              r12 = r8;
              r11 = r7;
              r11 = Reflect.apply(r13, r14, [r12, r11]);
              if (r11) { block = 177; continue; }
              handler = -1;
              r11 = r1;
              H.close(r11, false);
              r11 = false;
              return r11;
            case 177:
              handler = 287;
              block = 85; continue;
            case 179:
              handler = 287;
              r11 = r8;
              if (!(typeof r11 === "number")) { block = 250; continue; }
              r11 = r7;
              if (!(typeof r11 === "number")) { block = 250; continue; }
              r13 = H.globalValue("Math");
              r12 = r13.abs;
              r14 = r7;
              r11 = r8;
              r11 = r14 - r11;
              r12 = Reflect.apply(r12, r13, [r11]);
              r11 = r10[0];
              if (r12 >= r11) { block = 240; continue; }
              block = 85; continue;
            case 240:
              handler = -1;
              r11 = r1;
              H.close(r11, false);
              r11 = false;
              return r11;
            case 250:
              handler = 287;
              r14 = H.globalValue("Object");
              r13 = r14.is;
              r12 = r8;
              r11 = r7;
              r11 = Reflect.apply(r13, r14, [r12, r11]);
              handler = -1;
              r12 = r1;
              H.close(r12, false);
              return r11;
            case 282:
              handler = 287;
              block = 85; continue;
            case 287:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 294:
              handler = -1;
              r0 = true;
              return r0;
            case 298:
              handler = -1;
              r0 = false;
              return r0;
            case 302:
              handler = -1;
              r0 = true;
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

  // F15232 · stableSessionRows
  function make15232(env) {
    return H.capture(function stableSessionRows(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r1 = arg2;
      if (r3) {
        r4 = r3.length;
        r3 = r1.length;
        if (!(!(r4 === r3))) {
          r0 = false;
          r2[1] = r0;
          r4 = r1.map;
          r3 = make25822(r2);
          r3 = Reflect.apply(r4, r1, [r3]);
          r0 = r2[1];
          r2 = r1;
          if (r0) {
            r2 = r3;
          }
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F15233 · sameSessionValue
  function make15233(env) {
    return H.capture(function sameSessionValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(env);
            r4 = arg1;
            r3 = arg2;
            r2[0] = r3;
            r5 = globalThis;
            r6 = H.globalValue("Object");
            r1 = r6.is;
            r1 = Reflect.apply(r1, r6, [r4, r3]);
            if (r1) { block = 251; continue; }
            r6 = H.globalValue("Array");
            r1 = r6.isArray;
            r1 = Reflect.apply(r1, r6, [r4]);
            if (r1) { block = 178; continue; }
            r6 = H.globalValue("Array");
            r1 = r6.isArray;
            r1 = Reflect.apply(r1, r6, [r3]);
            if (r1) { block = 178; continue; }
            if (!r4) { block = 99; continue; }
            if (!r3) { block = 99; continue; }
            if (!(typeof r4 === "object")) { block = 99; continue; }
            if (typeof r3 === "object") { block = 103; continue; }
          case 99:
            r0 = false;
            return r0;
          case 103:
            r2[1] = r4;
            r2[2] = r3;
            r6 = H.globalValue("Object");
            r1 = r6.keys;
            r8 = Reflect.apply(r1, r6, [r4]);
            r6 = r8.length;
            r7 = H.globalValue("Object");
            r1 = r7.keys;
            r1 = Reflect.apply(r1, r7, [r3]);
            r1 = r1.length;
            r1 = r6 === r1;
            if (!r1) { block = 176; continue; }
            r7 = r8.every;
            r6 = make25824(r2);
            r1 = Reflect.apply(r7, r8, [r6]);
          case 176:
            return r1;
          case 178:
            r6 = H.globalValue("Array");
            r1 = r6.isArray;
            r1 = Reflect.apply(r1, r6, [r4]);
            if (!r1) { block = 213; continue; }
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r1 = Reflect.apply(r5, r6, [r3]);
          case 213:
            if (!r1) { block = 230; continue; }
            r5 = r4.length;
            r3 = r3.length;
            r1 = r5 === r3;
          case 230:
            if (!r1) { block = 249; continue; }
            r3 = r4.every;
            r2 = make25823(r2);
            r1 = Reflect.apply(r3, r4, [r2]);
          case 249:
            return r1;
          case 251:
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F15234 · reuseUnchangedSessionRows
  function make15234(env) {
    return H.capture(function reuseUnchangedSessionRows(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r0 = arg2;
              if (!r2) { block = 136; continue; }
              r3 = r2.length;
              r1 = 0;
              if (r3 === r1) { block = 136; continue; }
              r1 = H.scope(env);
              r3 = globalThis;
              r3 = H.globalValue("Map");
              r4 = void 0;
              r11 = r4;
              r3 = Reflect.construct(r3, []);
              r5 = H.isObject(r3) ? r3 : r4;
              r1[0] = r5;
              r4 = r2;
              r3 = H.begin(r4);
              r2 = void 0;
            case 61:
              handler = -1;
              r6 = r4;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r6 = r3;
              if (r6 === r2) { block = 100; continue; }
              handler = 93;
              r7 = r5.set;
              r6 = r8.sessionId;
              r6 = Reflect.apply(r7, r5, [r6, r8]);
              block = 61; continue;
            case 93:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 100:
              handler = -1;
              r2 = false;
              r1[1] = r2;
              r3 = r0.map;
              r2 = make25825(r1);
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = r1[1];
              r1 = r0;
              if (!r3) { block = 134; continue; }
              r1 = r2;
            case 134:
              handler = -1;
              return r1;
            case 136:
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

  // F25822
  function make25822(env) {
    return H.capture(function fn25822(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r1 = arg1;
      r4 = r3[0];
      r2 = arg2;
      r2 = r4[r2];
      if (!(r2 === r1)) {
        r5 = r2.sessionId;
        r4 = r1.sessionId;
        if (!(!(r5 === r4))) {
          r4 = env.p;
          r4 = r4[2];
          r0 = void 0;
          r4 = Reflect.apply(r4, r0, [r2, r1]);
          if (!(r4)) {
            return r1;
          }
          r0 = true;
          r3[1] = r0;
          return r2;
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F25823
  function make25823(env) {
    return H.capture(function fn25823(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      const value3 = value2[arg2];
      return value(arg1, value3);
    }, env);
  }

  // F25824
  function make25824(env) {
    return H.capture(function fn25824(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = arg1;
      r1 = globalThis;
      r4 = H.globalValue("Object");
      r1 = r4.hasOwn;
      r2 = r3[2];
      r1 = Reflect.apply(r1, r4, [r2, r5]);
      if (r1) {
        r4 = env.p;
        r4 = r4[3];
        r3 = r3[1];
        r3 = r3[r5];
        r2 = r2[r5];
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F25825
  function make25825(env) {
    return H.capture(function fn25825(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r5 = r2[0];
            r4 = r5.get;
            r1 = r3.sessionId;
            r1 = Reflect.apply(r4, r5, [r1]);
            if (!r1) { block = 50; continue; }
            if (r1 === r3) { block = 50; continue; }
            r4 = env.p;
            r4 = r4[3];
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r1, r3]);
            if (r4) { block = 52; continue; }
          case 50:
            return r3;
          case 52:
            r0 = true;
            r2[1] = r0;
            return r1;
        }
      }
    }, env);
  }

  return make2159(void 0);
};
