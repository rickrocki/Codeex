// Metro 2123 · siblingIndexById
module.exports = function(H) {
  // F2124
  function make2124(env) {
    return H.capture(function module2123(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.siblingIndexById = make14957(void 0);
      exports.traceActivePath = make14956(void 0);
      return void 0;
    }, env);
  }

  // F14956 · traceActivePath
  function make14956(env) {
    return H.capture(function traceActivePath(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg2;
            if (r3) { block = 12; continue; }
            r1 = [];
            return r1;
          case 12:
            r6 = arg1;
            r1 = globalThis;
            r5 = H.globalValue("Map");
            r4 = r6.map;
            r0 = void 0;
            r2 = make25601(r0);
            r8 = Reflect.apply(r4, r6, [r2]);
            r4 = void 0;
            r9 = r4;
            r2 = Reflect.construct(r5, [r8]);
            r5 = H.isObject(r2) ? r2 : r4;
            r2 = r5.get;
            r3 = Reflect.apply(r2, r5, [r3]);
            r2 = [];
            r1 = H.globalValue("Set");
            r4 = void 0;
            r9 = r4;
            r1 = Reflect.construct(r1, []);
            if (!r3) { block = 190; continue; }
            r4 = H.isObject(r1) ? r1 : r4;
            r6 = r4.has;
            r1 = r3.id;
            r1 = Reflect.apply(r6, r4, [r1]);
            if (r1) { block = 190; continue; }
          case 111:
            r6 = r4.add;
            r1 = r3.id;
            r1 = Reflect.apply(r6, r4, [r1]);
            r1 = r2.push;
            r1 = Reflect.apply(r1, r2, [r3]);
            r7 = r3.parentId;
            r1 = r3;
            r6 = void 0;
            if (!r7) { block = 166; continue; }
            r7 = r5.get;
            r1 = r1.parentId;
            r6 = Reflect.apply(r7, r5, [r1]);
          case 166:
            if (!r6) { block = 190; continue; }
            r7 = r4.has;
            r1 = r6.id;
            r1 = Reflect.apply(r7, r4, [r1]);
            r3 = r6;
            if (!r1) { block = 111; continue; }
          case 190:
            r1 = r2.reverse;
            r1 = Reflect.apply(r1, r2, []);
            return r1;
        }
      }
    }, env);
  }

  // F14957 · siblingIndexById
  function make14957(env) {
    return H.capture(function siblingIndexById(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r16 = r2;
              r1 = Reflect.construct(r1, []);
              r2 = H.isObject(r1) ? r1 : r2;
              r6 = arg1;
              r3 = H.begin(r6);
              r5 = "";
              r1 = null;
            case 43:
              handler = -1;
              r10 = r6;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r4) { block = 144; continue; }
              handler = 137;
              r9 = r10;
              r11 = r10.parentId;
              if (!(r11 == r1)) { block = 73; continue; }
              r11 = r5;
            case 73:
              handler = 137;
              r8 = r11;
              r10 = r2.get;
              r10 = Reflect.apply(r10, r2, [r11]);
              r7 = r10;
              if (r10) { block = 119; continue; }
              r12 = r2.set;
              r11 = r8;
              r13 = r9;
              r10 = [];
              r10[0] = r13;
              r10 = Reflect.apply(r12, r2, [r11, r10]);
              block = 135; continue;
            case 119:
              handler = 137;
              r12 = r7;
              r11 = r12.push;
              r10 = r9;
              r10 = Reflect.apply(r11, r12, [r10]);
            case 135:
              handler = 137;
              block = 43; continue;
            case 137:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 144:
              handler = -1;
              r1 = H.scope(env);
              r0 = H.globalValue("Map");
              r3 = void 0;
              r16 = r3;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r3;
              r1[0] = r0;
              r3 = make25602(r1);
              r1 = r2.values;
              r5 = Reflect.apply(r1, r2, []);
              r1 = r5;
              r2 = H.begin(r1);
            case 192:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r4) { block = 220; continue; }
              handler = 213;
              r5 = Reflect.apply(r3, r4, [r5]);
              block = 192; continue;
            case 213:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 220:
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

  // F25601
  function make25601(env) {
    return H.capture(function fn25601(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F25602 · _loop
  function make25602(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_sort = arg1.sort;
      const value = make33266(void 0);
      Reflect.apply(get_sort, arg1, [value]);
      const get_forEach = arg1.forEach;
      const value2 = make33267(scope);
      Reflect.apply(get_forEach, arg1, [value2]);
      return void 0;
    }, env);
  }

  // F33266
  function make33266(env) {
    return H.capture(function fn33266(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r6 = arg1;
      r5 = arg2;
      r7 = r6.sort;
      r4 = r5.sort;
      r4 = r7 - r4;
      if (!(r4)) {
        r8 = r6.at;
        r7 = r5.at;
        r4 = r8 - r7;
      }
      if (!(r4)) {
        r8 = r6.id;
        r7 = r5.id;
        r3 = r8 < r7;
        r1 = -1;
        if (!(r3)) {
          r6 = r6.id;
          r5 = r5.id;
          r3 = r6 > r5;
          r0 = 0;
          if (r3) {
            r0 = 1;
          }
          r1 = r0;
        }
        r4 = r1;
      }
      return r4;
    }, env);
  }

  // F33267
  function make33267(env) {
    return H.capture(function fn33267(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const get_set = value.set;
      const get_id = arg1.id;
      const value2 = {count: null, index: null};
      const value3 = env[0];
      const get_length = value3.length;
      value2.count = get_length;
      const value4 = arg2 + 1;
      value2.index = value4;
      return Reflect.apply(get_set, value, [get_id, value2]);
    }, env);
  }

  return make2124(void 0);
};
