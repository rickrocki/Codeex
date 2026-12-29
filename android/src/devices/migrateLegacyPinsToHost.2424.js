// Metro 2424 · migrateLegacyPinsToHost
module.exports = function(H) {
  // F2425
  function make2425(env) {
    return H.capture(function module2424(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make16750(scope);
      scope[12] = make16751(scope);
      scope[13] = make16752(scope);
      scope[14] = make16753(scope);
      scope[15] = make16754(scope);
      scope[16] = make16755(void 0);
      scope[17] = make16757(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PINNED_SESSIONS_KEY = void 0;
      exports.migrateLegacyPinsToHost = make16756(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      exports.PINNED_SESSIONS_KEY = "dsh.drawer.pinnedSessions.v1";
      scope[4] = "dsh.drawer.pinnedSessions.v1";
      scope[5] = null;
      scope[6] = null;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[7] = value9;
      scope[8] = null;
      const global_Map = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[9] = value11;
      scope[10] = false;
      return void 0;
    }, env);
  }

  // F16750 · load
  function make16750(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F16751 · _load
  function make16751(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27255(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F16752 · ensureLoaded
  function make16752(env) {
    return H.capture(function ensureLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = env;
      r1 = r3[6];
      if (!(r1)) {
        r2 = r3[11];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        r3[6] = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F16753 · persist
  function make16753(env) {
    return H.capture(function persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F16754 · _persist
  function make16754(env) {
    return H.capture(function _persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27256(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F16755 · splitKey
  function make16755(env) {
    return H.capture(function splitKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r8 = arg1;
      r4 = r8.indexOf;
      r3 = ":";
      r7 = Reflect.apply(r4, r8, [r3]);
      r1 = 0;
      if (!(r7 < r1)) {
        r4 = r8.slice;
        r0 = 1;
        r3 = r7 + r0;
        r5 = Reflect.apply(r4, r8, [r3]);
        r3 = null;
        if (r5) {
          r4 = {deviceId: null, sessionId: null};
          r6 = r8.slice;
          r6 = Reflect.apply(r6, r8, [r1, r7]);
          r4.deviceId = r6;
          r4.sessionId = r5;
          r3 = r4;
        }
        return r3;
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F16756 · migrateLegacyPinsToHost
  function make16756(env) {
    return H.capture(function migrateLegacyPinsToHost(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = H.scope(env);
      r1 = arg1;
      r2[0] = r1;
      r1 = r3[8];
      if (!(r1)) {
        r4 = r3[2];
        r4 = r4.default;
        r0 = void 0;
        r2 = make27257(r2);
        r2 = Reflect.apply(r4, r0, [r2]);
        r5 = Reflect.apply(r2, r0, []);
        r4 = r5.finally;
        r2 = make27258(r3);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3[8] = r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F16757 · markPinsNeedRefresh
  function make16757(env) {
    return H.capture(function markPinsNeedRefresh(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r7 = arg2;
              r0 = void 0;
              r8 = void 0;
              r6 = arg1;
              r5 = H.begin(r6);
              r3 = 0;
              r2 = null;
            case 20:
              handler = -1;
              r9 = r6;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 90; continue; }
              handler = 83;
              r8 = r11;
              r10 = r1[9];
              r4 = r10;
              r9 = r10.get;
              r9 = Reflect.apply(r9, r10, [r11]);
              if (!(r9 == r2)) { block = 60; continue; }
              r9 = 0;
            case 60:
              handler = 83;
              if (!(r7 > r9)) { block = 81; continue; }
              r11 = r4;
              r10 = r11.set;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9, r7]);
            case 81:
              handler = 83;
              block = 20; continue;
            case 83:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 90:
              handler = -1;
              r2 = r1[10];
              if (r2) { block = 154; continue; }
              r2 = r1[9];
              r4 = r2;
              r2 = r2.size;
              if (r2 === r3) { block = 154; continue; }
              r2 = true;
              r1[10] = r2;
              r3 = r1[0];
              r2 = r1[1];
              r2 = r2[4];
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r2.onStartupSettled;
              r1 = make27259(r1);
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 154:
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

  // F27255
  function make27255(env) {
    return H.capture(function fn27255() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make34166(scope));
    }, env);
  }

  // F27256
  function make27256(env) {
    return H.capture(function fn27256() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make34167(scope));
    }, env);
  }

  // F27257
  function make27257(env) {
    return H.capture(function fn27257() {
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make34168(scope));
    }, env);
  }

  // F27258
  function make27258(env) {
    return H.capture(function fn27258() {
      env[8] = null;
      return void 0;
    }, env);
  }

  // F27259
  function make27259(env) {
    return H.capture(function fn27259() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r3 = void 0;
              r1 = false;
              r6[10] = r1;
              r2 = r6[9];
              r7 = [];
              r12 = 0;
              r14 = r7;
              r13 = r2;
              r1 = H.append(r14, r13, r12);
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
              r1 = r7;
              r2 = H.begin(r1);
            case 53:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 227; continue; }
              handler = 220;
              r10 = r8;
              r7 = H.begin(r10);
              r8 = r10;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r8 = r7;
              r8 = r8 === r0;
              r9 = void 0;
              if (r8) { block = 98; continue; }
              r9 = r11;
            case 98:
              handler = 220;
              r5 = r9;
              r9 = void 0;
              if (r8) { block = 131; continue; }
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              r10 = r10 === r0;
              r9 = void 0;
              r8 = r10;
              if (r10) { block = 131; continue; }
              r9 = r11;
              r8 = r10;
            case 131:
              handler = 220;
              r4 = r9;
              if (r8) { block = 140; continue; }
              H.close(r7, false);
            case 140:
              handler = 220;
              r8 = r6[0];
              r7 = r6[1];
              r7 = r7[5];
              r7 = Reflect.apply(r8, r0, [r7]);
              r8 = r7.getSessionStore;
              r7 = r5;
              r8 = Reflect.apply(r8, r0, [r7]);
              r3 = r8;
              r7 = r8.getSnapshot;
              r7 = Reflect.apply(r7, r8, []);
              r8 = r7.syncedAt;
              r7 = r4;
              if (r8 >= r7) { block = 215; continue; }
              r8 = r3;
              r7 = r8.refreshAfterWrite;
              r7 = Reflect.apply(r7, r8, []);
              block = 53; continue;
            case 215:
              handler = 220;
              block = 53; continue;
            case 220:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 227:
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

  // F34166 · ?anon_0_
  function make34166(env) {
    return H.capture(function fn34166() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 723; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              if (r13 === r7) { block = 689; continue; }
            case 51:
              handler = 641;
              r2 = r4;
              r1[9] = r4;
              r13 = r1[8];
              if (r12 === r13) { block = 514; continue; }
              if (r5 === r13) { block = 475; continue; }
              if (r4 === r13) { block = 100; continue; }
              r13 = r1[6];
              r6 = r13;
              r1[7] = r5;
              r14 = r1[0];
              H.close(r14, true);
              throw r13;
            case 100:
              handler = 641;
              if (r3 === r5) { block = 466; continue; }
              if (r3 === r4) { block = 443; continue; }
              r13 = r1[4];
              r13[1] = r0;
              r15 = r13[1];
              r14 = null;
              if (!r15) { block = 151; continue; }
              r16 = H.globalValue("JSON");
              r15 = r16.parse;
              r13 = r13[1];
              r14 = Reflect.apply(r15, r16, [r13]);
            case 151:
              handler = 641;
              r13 = r1[4];
              r13[2] = r14;
              r14 = r13[2];
              if (!r14) { block = 437; continue; }
              r14 = r13[2];
              if (!(typeof r14 === "object")) { block = 437; continue; }
              r15 = H.globalValue("Array");
              r14 = r15.isArray;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 437; continue; }
              r13 = r1[4];
              r15 = H.globalValue("Object");
              r14 = r15.entries;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              r1[1] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[1] = r14;
              r1[0] = r13;
            case 249:
              handler = 641;
              r14 = r1[1];
              r13 = r1[0];
              step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
              r1[0] = r13;
              if (r13 === r10) { block = 437; continue; }
              r1[7] = r4;
              r1[2] = r14;
              r13 = r14;
              r15 = H.begin(r13);
              r1[2] = r13;
              r1[3] = r10;
              r14 = r15;
              step = H.next(r14); if (step) { r13 = step.value; } else { r14 = r13 = void 0; };
              r17 = r14;
              r14 = r17 === r10;
              if (r14) { block = 315; continue; }
              r1[3] = r13;
            case 315:
              handler = 641;
              r15 = r1[4];
              r13 = r1[3];
              r15[3] = r13;
              r1[3] = r10;
              r13 = r17;
              if (r14) { block = 371; continue; }
              r16 = r1[2];
              r15 = r17;
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r16 = r15 === r10;
              r14 = r16;
              r13 = r15;
              if (r16) { block = 371; continue; }
              r1[3] = r17;
              r14 = r16;
              r13 = r15;
            case 371:
              handler = 641;
              r16 = r1[4];
              r15 = r1[3];
              r16[4] = r15;
              if (r14) { block = 389; continue; }
              H.close(r13, false);
            case 389:
              handler = 641;
              r13 = r1[4];
              r14 = r13[3];
              if (!r14) { block = 428; continue; }
              r14 = r13[4];
              if (!(typeof r14 === "boolean")) { block = 428; continue; }
              r15 = r13[0];
              r14 = r13[3];
              r13 = r13[4];
              r15[r14] = r13;
            case 428:
              handler = 641;
              r1[7] = r5;
              block = 249; continue;
            case 437:
              handler = 641;
              r1[7] = r12;
              block = 479; continue;
            case 443:
              handler = 641;
              r1[7] = r12;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 466:
              handler = 641;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 475:
              handler = 641;
              r1[7] = r12;
            case 479:
              handler = 641;
              r13 = r1[4];
              r14 = r1[5];
              r13 = r13[0];
              r14[5] = r13;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 514:
              handler = 641;
              if (r3 === r5) { block = 632; continue; }
              if (r3 === r4) { block = 613; continue; }
              r1[5] = r11;
              r14 = H.scope(null);
              r1[4] = r14;
              r14[1] = r10;
              r14[2] = r10;
              r14[3] = r10;
              r14[4] = r10;
              r13 = {};
              r14[0] = r13;
              r1[7] = r5;
              r13 = r11[3];
              r15 = r13.default;
              r14 = r15.getItem;
              r13 = r11[4];
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 613:
              handler = 641;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 632:
              handler = 641;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 641:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[6] = r13;
              r13 = r1[7];
              if (r12 === r13) { block = 680; continue; }
              if (r5 === r13) { block = 671; continue; }
              r1[8] = r7;
              block = 51; continue;
            case 671:
              handler = -1;
              r1[8] = r5;
              block = 51; continue;
            case 680:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 689:
              handler = -1;
              if (r3 === r5) { block = 721; continue; }
              if (r3 === r4) { block = 709; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 709:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 721:
              handler = -1;
              throw r0;
            case 723:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34167 · ?anon_0_
  function make34167(env) {
    return H.capture(function fn34167() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 340; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = globalThis;
              r8 = env.p;
              if (r6 === r7) { block = 306; continue; }
            case 49:
              handler = 278;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 137; continue; }
              if (r5 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[2] = r10;
              block = 118; continue;
            case 82:
              handler = 278;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 278;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 114:
              handler = 278;
              r1[2] = r10;
            case 118:
              handler = 278;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 278;
              if (r3 === r5) { block = 269; continue; }
              if (r3 === r4) { block = 250; continue; }
              r6 = r8[5];
              if (r6) { block = 174; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 174:
              handler = 278;
              r1[2] = r5;
              r6 = r8[3];
              r13 = r6.default;
              r12 = r13.setItem;
              r11 = r8[4];
              r15 = H.globalValue("JSON");
              r14 = r15.stringify;
              r6 = r8[5];
              r6 = Reflect.apply(r14, r15, [r6]);
              r11 = Reflect.apply(r12, r13, [r11, r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 250:
              handler = 278;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 269:
              handler = 278;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 278:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 297; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 297:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 306:
              handler = -1;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 326; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 326:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 338:
              handler = -1;
              throw r0;
            case 340:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34168 · ?anon_0_
  function make34168(env) {
    return H.capture(function fn34168() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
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
              if (r0 === r4) { block = 1083; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = r16.p;
              r13 = 5;
              r12 = 4;
              r11 = globalThis;
              r10 = false;
              r9 = null;
              r8 = true;
              if (r18 === r7) { block = 1049; continue; }
            case 67:
              handler = 1001;
              r2 = r4;
              r1[8] = r4;
              r18 = r1[7];
              if (r17 === r18) { block = 892; continue; }
              if (r5 === r18) { block = 317; continue; }
              if (r4 === r18) { block = 297; continue; }
              if (r7 === r18) { block = 284; continue; }
              if (r12 === r18) { block = 192; continue; }
              if (r3 === r5) { block = 183; continue; }
              if (r3 === r4) { block = 164; continue; }
              r18 = r1[3];
              r19 = r1[4];
              r19 = r19.p;
              r20 = r19[17];
              r19 = r18[1];
              r21 = H.globalValue("Date");
              r18 = r21.now;
              r18 = Reflect.apply(r18, r21, []);
              r18 = Reflect.apply(r20, r15, [r19, r18]);
              block = 794; continue;
            case 164:
              handler = 1001;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 183:
              handler = 1001;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 192:
              handler = 1001;
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 245; continue; }
              r18 = r1[3];
              r20 = r18[0];
              r19 = r18[3];
              r19 = delete r20[r19];
              r18[2] = r8;
              r20 = r18[1];
              r19 = r20.add;
              r18 = r18[5];
              r18 = Reflect.apply(r19, r20, [r18]);
              r1[6] = r5;
              block = 288; continue;
            case 245:
              handler = 1001;
              r1[6] = r17;
              r18 = r1[1];
              H.close(r18, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 275:
              handler = 1001;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 284:
              handler = 1001;
              r1[6] = r5;
            case 288:
              handler = 1001;
              r1[6] = r17;
              block = 436; continue;
            case 297:
              handler = 1001;
              r18 = r1[5];
              r6 = r18;
              r1[6] = r17;
              r19 = r1[1];
              H.close(r19, true);
              throw r18;
            case 317:
              handler = 1001;
              if (r3 === r5) { block = 883; continue; }
              if (r3 === r4) { block = 864; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[5];
              r1[0] = r18;
              if (!(r18 == r9)) { block = 357; continue; }
              r18 = {};
              r1[0] = r18;
            case 357:
              handler = 1001;
              r18 = r1[3];
              r19 = r1[0];
              r18[0] = r19;
              r19 = H.globalValue("Set");
              r20 = void 0;
              r26 = r20;
              r19 = Reflect.construct(r19, []);
              r19 = H.isObject(r19) ? r19 : r20;
              r18[1] = r19;
              r18[2] = r10;
              r20 = H.globalValue("Object");
              r19 = r20.keys;
              r18 = r18[0];
              r18 = Reflect.apply(r19, r20, [r18]);
              r1[2] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[2] = r19;
              r1[1] = r18;
            case 436:
              handler = 1001;
              r19 = r1[2];
              r18 = r1[1];
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r1[1] = r18;
              if (r18 === r15) { block = 783; continue; }
              r18 = r1[3];
              r19 = r1[4];
              r1[6] = r5;
              r18[3] = r20;
              r19 = r19.p;
              r20 = r19[7];
              r19 = r20.has;
              r18 = r18[3];
              r18 = Reflect.apply(r19, r20, [r18]);
              if (r18) { block = 774; continue; }
              r18 = r1[3];
              r19 = r1[4];
              r19 = r19.p;
              r20 = r19[16];
              r19 = r18[3];
              r19 = Reflect.apply(r20, r15, [r19]);
              r18[4] = r19;
              r18 = r18[4];
              if (r18) { block = 545; continue; }
              r1[6] = r17;
              block = 436; continue;
            case 545:
              handler = 1001;
              r18 = r1[3];
              r19 = r1[4];
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.isLocalPendingSessionId;
              r18 = r18[4];
              r18 = r18.sessionId;
              r19 = Reflect.apply(r19, r15, [r18]);
              r18 = r1[3];
              if (r19) { block = 748; continue; }
              r19 = r1[4];
              r20 = r19[0];
              r19 = r18[4];
              r19 = r19.deviceId;
              r19 = Reflect.apply(r20, r15, [r19]);
              r18[5] = r19;
              r19 = r18[5];
              if (r19) { block = 646; continue; }
              r1[6] = r17;
              block = 436; continue;
            case 646:
              handler = 1001;
              r19 = r1[3];
              r20 = r1[4];
              r20 = r20.p;
              r21 = r20[7];
              r20 = r21.add;
              r19 = r19[3];
              r19 = Reflect.apply(r20, r21, [r19]);
              r19 = r1[3];
              r1[6] = r4;
              r22 = r19[5];
              r21 = r22.pinSession;
              r20 = r19[4];
              r20 = r20.sessionId;
              r23 = r19[0];
              r19 = r19[3];
              r19 = r23[r19];
              r20 = Reflect.apply(r21, r22, [r20, r19]);
              r1[7] = r12;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 748:
              handler = 1001;
              r20 = r18[0];
              r19 = r18[3];
              r19 = delete r20[r19];
              r18[2] = r8;
              r1[6] = r17;
              block = 436; continue;
            case 774:
              handler = 1001;
              r1[6] = r17;
              block = 436; continue;
            case 783:
              handler = 1001;
              r19 = r1[3];
              r18 = r19[2];
              if (r18) { block = 813; continue; }
            case 794:
              handler = 1001;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 813:
              handler = 1001;
              r18 = r1[4];
              r19 = r19[0];
              r18 = r18.p;
              r18[5] = r19;
              r18 = r18[14];
              r19 = Reflect.apply(r18, r15, []);
              r1[7] = r13;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 864:
              handler = 1001;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 883:
              handler = 1001;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 892:
              handler = 1001;
              if (r3 === r5) { block = 992; continue; }
              if (r3 === r4) { block = 973; continue; }
              r1[4] = r16;
              r18 = H.scope(null);
              r1[3] = r18;
              r18[0] = r15;
              r18[1] = r15;
              r18[2] = r15;
              r18[3] = r15;
              r18[4] = r15;
              r18[5] = r15;
              r18 = r14[13];
              r19 = Reflect.apply(r18, r15, []);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 973:
              handler = 1001;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 992:
              handler = 1001;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1001:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[5] = r18;
              r18 = r1[6];
              if (r17 === r18) { block = 1040; continue; }
              if (r5 === r18) { block = 1031; continue; }
              r1[7] = r7;
              block = 67; continue;
            case 1031:
              handler = -1;
              r1[7] = r4;
              block = 67; continue;
            case 1040:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1049:
              handler = -1;
              if (r3 === r5) { block = 1081; continue; }
              if (r3 === r4) { block = 1069; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1069:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1081:
              handler = -1;
              throw r0;
            case 1083:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2425(void 0);
};
