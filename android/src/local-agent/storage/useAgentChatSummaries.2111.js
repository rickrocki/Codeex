// Metro 2111 · useAgentChatSummaries
module.exports = function(H) {
  // F2112
  function make2112(env) {
    return H.capture(function module2111(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make14786(scope);
      scope[13] = make14787(scope);
      scope[16] = make14788(scope);
      scope[17] = make14789(void 0);
      scope[18] = make14790(scope);
      scope[19] = make14791(scope);
      scope[20] = make14792(scope);
      const fn_loadAgentChatSummaries = make14793(scope);
      scope[21] = fn_loadAgentChatSummaries;
      scope[22] = make14795(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.invalidateAgentChatSummaries = make14794(scope);
      exports.loadAgentChatSummaries = fn_loadAgentChatSummaries;
      exports.useAgentChatSummaries = make14796(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      const value8 = {map: null, loaded: false};
      value8.map = value7;
      scope[5] = 1000;
      scope[6] = value8;
      scope[7] = null;
      scope[8] = null;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[9] = value10;
      const global_Set2 = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set2, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[10] = value12;
      scope[11] = false;
      scope[14] = "\n  SELECT m.chat_id AS chat_id,\n         MAX(m.at) AS updated_at,\n         (SELECT t.text FROM messages t\n           WHERE t.chat_id = m.chat_id\n           ORDER BY t.sort DESC, t.at DESC\n           LIMIT 1) AS preview\n    FROM messages m\n";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value13 = Reflect.apply(get_concat, "", ["\n  SELECT m.chat_id AS chat_id,\n         MAX(m.at) AS updated_at,\n         (SELECT t.text FROM messages t\n           WHERE t.chat_id = m.chat_id\n           ORDER BY t.sort DESC, t.at DESC\n           LIMIT 1) AS preview\n    FROM messages m\n", "   GROUP BY m.chat_id"]);
      scope[15] = value13;
      scope[23] = make14797(scope);
      return void 0;
    }, env);
  }

  // F14786 · emit
  function make14786(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[9];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F14787 · publish
  function make14787(env) {
    return H.capture(function publish(arg1) {
      env[6] = arg1;
      const value = env[12];
      value();
      return void 0;
    }, env);
  }

  // F14788 · chatSummaryQuery
  function make14788(env) {
    return H.capture(function chatSummaryQuery(arg1) {
      const value = env[14];
      const get_map = arg1.map;
      const value2 = make25492(void 0);
      const value3 = Reflect.apply(get_map, arg1, [value2]);
      const get_join = value3.join;
      const value4 = Reflect.apply(get_join, value3, [", "]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "   WHERE m.chat_id IN (", value4, ")\n   GROUP BY m.chat_id"]);
    }, env);
  }

  // F14789 · readNumber
  function make14789(env) {
    return H.capture(function readNumber(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = 0;
      if (!(!(typeof r2 === "number"))) {
        r3 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isFinite;
        r3 = Reflect.apply(r3, r4, [r2]);
        r1 = 0;
        if (r3) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F14790 · querySummaries
  function make14790(env) {
    return H.capture(function querySummaries(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F14791 · _querySummaries
  function make14791(env) {
    return H.capture(function _querySummaries() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25493(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14792 · schedule
  function make14792(env) {
    return H.capture(function schedule() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = r4[8];
      if (!(r3)) {
        r3 = r4[9];
        r3 = r3.size;
        r0 = 0;
        if (!(r3 === r0)) {
          r3 = globalThis;
          r5 = H.globalValue("setTimeout");
          r2 = r4[5];
          r1 = void 0;
          r3 = make25494(r4);
          r3 = Reflect.apply(r5, r1, [r3, r2]);
          r4[8] = r3;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F14793 · loadAgentChatSummaries
  function make14793(env) {
    return H.capture(function loadAgentChatSummaries() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = r2[7];
              if (r0) { block = 177; continue; }
              r1 = r2[11];
              r3 = null;
              if (!r1) { block = 42; continue; }
              r10 = r2[10];
              r1 = [];
              r9 = 0;
              r11 = r1;
              r4 = H.append(r11, r10, r9);
              r3 = r1;
            case 42:
              handler = -1;
              r1 = H.scope(env);
              r1[0] = r3;
              if (!r3) { block = 63; continue; }
              r5 = r3.length;
              r4 = 0;
              if (r5 === r4) { block = 158; continue; }
            case 63:
              handler = -1;
              if (r3) { block = 82; continue; }
              r5 = r2[10];
              r4 = r5.clear;
              r4 = Reflect.apply(r4, r5, []);
              block = 127; continue;
            case 82:
              handler = -1;
              r5 = r3;
              r4 = H.begin(r5);
              r3 = void 0;
            case 90:
              handler = -1;
              r6 = r5;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r6 = r4;
              if (r6 === r3) { block = 127; continue; }
              handler = 120;
              r7 = r2[10];
              r6 = r7.delete;
              r6 = Reflect.apply(r6, r7, [r8]);
              block = 90; continue;
            case 120:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 127:
              handler = -1;
              r3 = r2[2];
              r4 = r3.default;
              r3 = void 0;
              r1 = make25495(r1);
              r1 = Reflect.apply(r4, r3, [r1]);
              r1 = Reflect.apply(r1, r3, []);
              r2[7] = r1;
              return r1;
            case 158:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("Promise");
              r1 = r2.resolve;
              r1 = Reflect.apply(r1, r2, []);
              return r1;
            case 177:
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

  // F14794 · invalidateAgentChatSummaries
  function make14794(env) {
    return H.capture(function invalidateAgentChatSummaries(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      if (!(r6)) {
        r1 = void 0;
        return r1;
      }
      r4 = env;
      r5 = r4[10];
      r3 = r5.add;
      r3 = Reflect.apply(r3, r5, [r6]);
      r3 = r4[9];
      r5 = r3.size;
      r0 = 0;
      if (!(r5 === r0)) {
        r5 = r4[8];
        if (!(r5)) {
          r3 = r3.size;
          if (!(r3 === r0)) {
            r3 = globalThis;
            r5 = H.globalValue("setTimeout");
            r2 = r4[5];
            r1 = void 0;
            r3 = make25494(r4);
            r3 = Reflect.apply(r5, r1, [r3, r2]);
            r4[8] = r3;
          }
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F14795 · subscribe
  function make14795(env) {
    return H.capture(function subscribe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r6 = arg1;
            r2[0] = r6;
            r5 = r3[9];
            r4 = r5.add;
            r4 = Reflect.apply(r4, r5, [r6]);
            r4 = r3[6];
            r4 = r4.loaded;
            if (!r4) { block = 55; continue; }
            r4 = r3[10];
            r4 = r4.size;
            r0 = 0;
            if (!(r4 > r0)) { block = 65; continue; }
          case 55:
            r3 = r3[21];
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, []);
          case 65:
            r2 = make25496(r2);
            return r2;
        }
      }
    }, env);
  }

  // F14796 · useAgentChatSummaries
  function make14796(env) {
    return H.capture(function useAgentChatSummaries() {
      const value = env[3];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[22];
      const value3 = env[23];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F14797 · snapshotOf
  function make14797(env) {
    return H.capture(function snapshotOf() {
      return env[6];
    }, env);
  }

  // F25492
  function make25492(env) {
    return H.capture(function fn25492() {
      return "?";
    }, env);
  }

  // F25493
  function make25493(env) {
    return H.capture(function fn25493(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33216(scope));
    }, env);
  }

  // F25494
  function make25494(env) {
    return H.capture(function fn25494() {
      env[8] = null;
      const value = env[21];
      value();
      return void 0;
    }, env);
  }

  // F25495
  function make25495(env) {
    return H.capture(function fn25495() {
      const scope = H.scope(env);
      scope[11] = 0;
      scope[12] = 0;
      scope[10] = 0;
      return H.generator(make33217(scope));
    }, env);
  }

  // F25496
  function make25496(env) {
    return H.capture(function fn25496() {
      const get_p = env.p;
      const value = get_p[9];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F33216 · ?anon_0_
  function make33216(env) {
    return H.capture(function fn33216(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 793; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r5 = 1;
              r9 = globalThis;
              r8 = "";
              if (r13 === r7) { block = 759; continue; }
            case 55:
              handler = 724;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 592; continue; }
              if (r5 === r13) { block = 425; continue; }
              if (r4 === r13) { block = 104; continue; }
              r13 = r1[5];
              r6 = r13;
              r1[6] = r12;
              r14 = r1[1];
              H.close(r14, true);
              throw r13;
            case 104:
              handler = 724;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 397; continue; }
              r13 = r1[3];
              r13[2] = r0;
              r14 = H.globalValue("Map");
              r15 = void 0;
              r23 = r15;
              r14 = Reflect.construct(r14, []);
              r14 = H.isObject(r14) ? r14 : r15;
              r13[3] = r14;
              r13 = r13[2];
              r13 = r13.rows;
              r1[2] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[2] = r14;
              r1[1] = r13;
            case 179:
              handler = 724;
              r14 = r1[2];
              r13 = r1[1];
              step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
              r1[1] = r13;
              if (r13 === r10) { block = 370; continue; }
              r13 = r1[3];
              r1[6] = r5;
              r13[4] = r14;
              r13 = r13[4];
              r14 = r13.chat_id;
              r13 = r8;
              if (!(typeof r14 === "string")) { block = 249; continue; }
              r14 = r1[3];
              r14 = r14[4];
              r13 = r14.chat_id;
            case 249:
              handler = 724;
              r17 = r1[3];
              r17[5] = r13;
              r13 = r17[5];
              if (r13) { block = 270; continue; }
              r1[6] = r12;
              block = 179; continue;
            case 270:
              handler = 724;
              r18 = r1[4];
              r16 = r17[3];
              r15 = r16.set;
              r14 = r17[5];
              r13 = {updatedAt: null, preview: null};
              r19 = r18[17];
              r18 = r17[4];
              r18 = r18.updated_at;
              r18 = Reflect.apply(r19, r10, [r18]);
              r13.updatedAt = r18;
              r17 = r17[4];
              r18 = r17.preview;
              r17 = r8;
              if (!(typeof r18 === "string")) { block = 351; continue; }
              r18 = r1[3];
              r18 = r18[4];
              r17 = r18.preview;
            case 351:
              handler = 724;
              r13.preview = r17;
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r1[6] = r12;
              block = 179; continue;
            case 370:
              handler = 724;
              r13 = r1[3];
              r14 = r13[3];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 397:
              handler = 724;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 416:
              handler = 724;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 425:
              handler = 724;
              if (r3 === r5) { block = 583; continue; }
              if (r3 === r4) { block = 564; continue; }
              r13 = r1[3];
              r13[1] = r0;
              r16 = r13[1];
              r15 = r16.execute;
              r13 = r13[0];
              if (r13) { block = 474; continue; }
              r13 = r1[4];
              r14 = r13[15];
              block = 495; continue;
            case 474:
              handler = 724;
              r13 = r1[3];
              r17 = r1[4];
              r17 = r17[16];
              r13 = r13[0];
              r14 = Reflect.apply(r17, r10, [r13]);
            case 495:
              handler = 724;
              r18 = r1[3];
              r13 = r18[0];
              r17 = [];
              if (r13) { block = 515; continue; }
              r13 = r17;
              block = 531; continue;
            case 515:
              handler = 724;
              r21 = r18[0];
              r22 = r17;
              r20 = 0;
              r18 = H.append(r22, r21, r20);
              r13 = r17;
            case 531:
              handler = 724;
              r14 = Reflect.apply(r15, r16, [r14, r13]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 564:
              handler = 724;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 583:
              handler = 724;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 592:
              handler = 724;
              if (r3 === r5) { block = 715; continue; }
              if (r3 === r4) { block = 696; continue; }
              r1[4] = r11;
              r13 = H.scope(null);
              r1[3] = r13;
              r14 = r1[0];
              r13[0] = r14;
              r13[1] = r10;
              r13[2] = r10;
              r13[3] = r10;
              r13[4] = r10;
              r13[5] = r10;
              r14 = r11[0];
              r13 = r11[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.localAgentDb;
              r14 = Reflect.apply(r13, r10, []);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 696:
              handler = 724;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 715:
              handler = 724;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 724:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 750; continue; }
              r1[7] = r7;
              block = 55; continue;
            case 750:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 759:
              handler = -1;
              if (r3 === r5) { block = 791; continue; }
              if (r3 === r4) { block = 779; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 779:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 791:
              handler = -1;
              throw r0;
            case 793:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33217 · ?anon_0_
  function make33217(env) {
    return H.capture(function fn33217() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1057; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 4;
              r16 = 5;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = r14.p;
              r11 = null;
              r10 = false;
              r9 = true;
              r8 = globalThis;
              if (r18 === r7) { block = 1023; continue; }
            case 67:
              handler = 949;
              r2 = r4;
              r1[12] = r4;
              r18 = r1[11];
              if (r15 === r18) { block = 835; continue; }
              if (r5 === r18) { block = 781; continue; }
              if (r4 === r18) { block = 664; continue; }
              if (r7 === r18) { block = 147; continue; }
              if (r17 === r18) { block = 127; continue; }
              r18 = r1[9];
              r6 = r18;
              r1[10] = r4;
              r19 = r1[1];
              H.close(r19, true);
              throw r18;
            case 127:
              handler = 949;
              r18 = r1[9];
              r6 = r18;
              r1[10] = r4;
              r19 = r1[3];
              H.close(r19, true);
              throw r18;
            case 147:
              handler = 949;
              if (r3 === r5) { block = 655; continue; }
              if (r3 === r4) { block = 591; continue; }
              r19 = r1[7];
              r18 = r1[8];
              r19[0] = r0;
              r19 = r18[0];
              r21 = H.globalValue("Map");
              if (r19) { block = 203; continue; }
              r20 = void 0;
              r25 = r20;
              r19 = Reflect.construct(r21, []);
              r20 = H.isObject(r19) ? r19 : r20;
              block = 231; continue;
            case 203:
              handler = 949;
              r18 = r18.p;
              r18 = r18[6];
              r24 = r18.map;
              r19 = void 0;
              r25 = r19;
              r18 = Reflect.construct(r21, [r24]);
              r20 = H.isObject(r18) ? r18 : r19;
            case 231:
              handler = 949;
              r19 = r1[7];
              r18 = r1[8];
              r19[1] = r20;
              r18 = r18[0];
              r1[0] = r18;
              if (!(r18 == r11)) { block = 263; continue; }
              r18 = [];
              r1[0] = r18;
            case 263:
              handler = 949;
              r18 = r1[0];
              r1[4] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[4] = r19;
              r1[3] = r18;
            case 285:
              handler = 949;
              r19 = r1[4];
              r18 = r1[3];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[3] = r18;
              if (r18 === r13) { block = 341; continue; }
              r18 = r1[7];
              r1[10] = r7;
              r18[2] = r19;
              r20 = r18[1];
              r19 = r20.delete;
              r18 = r18[2];
              r18 = Reflect.apply(r19, r20, [r18]);
              r1[10] = r4;
              block = 285; continue;
            case 341:
              handler = 949;
              r18 = r1[7];
              r18 = r18[0];
              r1[2] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[2] = r19;
              r1[1] = r18;
            case 367:
              handler = 949;
              r19 = r1[2];
              r18 = r1[1];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[1] = r18;
              if (r18 === r13) { block = 543; continue; }
              r1[10] = r17;
              r1[5] = r19;
              r18 = r19;
              r20 = H.begin(r18);
              r1[5] = r18;
              r1[6] = r13;
              r19 = r20;
              step = H.next(r19); if (step) { r18 = step.value; } else { r19 = r18 = void 0; };
              r22 = r19;
              r19 = r22 === r13;
              if (r19) { block = 433; continue; }
              r1[6] = r18;
            case 433:
              handler = 949;
              r20 = r1[7];
              r18 = r1[6];
              r20[3] = r18;
              r1[6] = r13;
              r18 = r22;
              if (r19) { block = 489; continue; }
              r21 = r1[5];
              r20 = r22;
              step = H.next(r20); if (step) { r22 = step.value; } else { r20 = r22 = void 0; };
              r21 = r20 === r13;
              r19 = r21;
              r18 = r20;
              if (r21) { block = 489; continue; }
              r1[6] = r22;
              r19 = r21;
              r18 = r20;
            case 489:
              handler = 949;
              r21 = r1[7];
              r20 = r1[6];
              r21[4] = r20;
              if (r19) { block = 507; continue; }
              H.close(r18, false);
            case 507:
              handler = 949;
              r18 = r1[7];
              r21 = r18[1];
              r20 = r21.set;
              r19 = r18[3];
              r18 = r18[4];
              r18 = Reflect.apply(r20, r21, [r19, r18]);
              r1[10] = r4;
              block = 367; continue;
            case 543:
              handler = 949;
              r20 = r1[7];
              r18 = r1[8];
              r18 = r18.p;
              r18[11] = r9;
              r19 = r18[13];
              r18 = {map: null, loaded: true};
              r20 = r20[1];
              r18.map = r20;
              r18 = Reflect.apply(r19, r13, [r18]);
              r1[10] = r5;
              block = 717; continue;
            case 591:
              handler = 949;
              r1[10] = r15;
              r18 = r1[8];
              r18 = r18.p;
              r18[7] = r11;
              r18 = r18[10];
              r18 = r18.size;
              if (!(r18 > r15)) { block = 636; continue; }
              r18 = r1[8];
              r18 = r18.p;
              r18 = r18[20];
              r18 = Reflect.apply(r18, r13, []);
            case 636:
              handler = 949;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 655:
              handler = 949;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 664:
              handler = 949;
              r18 = r1[8];
              r1[10] = r5;
              r20 = r18.p;
              r20[11] = r10;
              r19 = r20[10];
              r18 = r19.clear;
              r18 = Reflect.apply(r18, r19, []);
              r19 = r20[13];
              r18 = {map: null, loaded: true};
              r20 = r20[4];
              r18.map = r20;
              r18 = Reflect.apply(r19, r13, [r18]);
            case 717:
              handler = 949;
              r1[10] = r15;
              r18 = r1[8];
              r18 = r18.p;
              r18[7] = r11;
              r18 = r18[10];
              r18 = r18.size;
              if (!(r18 > r15)) { block = 762; continue; }
              r18 = r1[8];
              r18 = r18.p;
              r18 = r18[20];
              r18 = Reflect.apply(r18, r13, []);
            case 762:
              handler = 949;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 781:
              handler = 949;
              r19 = r1[8];
              r18 = r1[9];
              r6 = r18;
              r1[10] = r15;
              r19 = r19.p;
              r19[7] = r11;
              r19 = r19[10];
              r19 = r19.size;
              if (!(r19 > r15)) { block = 833; continue; }
              r19 = r1[8];
              r19 = r19.p;
              r19 = r19[20];
              r19 = Reflect.apply(r19, r13, []);
            case 833:
              handler = 949;
              throw r18;
            case 835:
              handler = 949;
              if (r3 === r5) { block = 940; continue; }
              if (r3 === r4) { block = 921; continue; }
              r1[8] = r14;
              r18 = H.scope(null);
              r1[7] = r18;
              r18[0] = r13;
              r18[1] = r13;
              r18[2] = r13;
              r18[3] = r13;
              r18[4] = r13;
              r1[10] = r4;
              r19 = r12[18];
              r18 = r14[0];
              r19 = Reflect.apply(r19, r13, [r18]);
              r1[11] = r7;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 921:
              handler = 949;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 940:
              handler = 949;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 949:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[9] = r18;
              r18 = r1[10];
              if (r15 === r18) { block = 1014; continue; }
              if (r5 === r18) { block = 1005; continue; }
              if (r4 === r18) { block = 996; continue; }
              if (r7 === r18) { block = 987; continue; }
              r1[11] = r16;
              block = 67; continue;
            case 987:
              handler = -1;
              r1[11] = r17;
              block = 67; continue;
            case 996:
              handler = -1;
              r1[11] = r4;
              block = 67; continue;
            case 1005:
              handler = -1;
              r1[11] = r5;
              block = 67; continue;
            case 1014:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1023:
              handler = -1;
              if (r3 === r5) { block = 1055; continue; }
              if (r3 === r4) { block = 1043; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1043:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1055:
              handler = -1;
              throw r0;
            case 1057:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2112(void 0);
};
