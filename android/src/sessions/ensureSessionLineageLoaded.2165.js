// Metro 2165 · ensureSessionLineageLoaded
module.exports = function(H) {
  // F2166
  function make2166(env) {
    return H.capture(function module2165(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make15262(scope);
      scope[12] = make15263(void 0);
      scope[13] = make15264(scope);
      scope[14] = make15265(scope);
      scope[15] = make15266(scope);
      scope[16] = make15267(scope);
      const fn_ensureSessionLineageLoaded = make15268(scope);
      scope[17] = fn_ensureSessionLineageLoaded;
      const fn_recordSessionFork = make15271(scope);
      scope[19] = fn_recordSessionFork;
      scope[20] = make15272(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EMPTY_LINEAGE = void 0;
      exports.SESSION_LINEAGE_KEY = void 0;
      exports.clearSessionLineageForDevice = make15274(scope);
      exports.ensureSessionLineageLoaded = fn_ensureSessionLineageLoaded;
      exports.forgetSessionLineage = make15273(scope);
      exports.getSessionLineage = make15270(scope);
      exports.recordSessionFork = fn_recordSessionFork;
      exports.subscribeSessionLineage = make15269(scope);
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
      exports.SESSION_LINEAGE_KEY = "dsh.mobile.session-lineage.v1";
      scope[4] = "dsh.mobile.session-lineage.v1";
      scope[5] = 200;
      scope[6] = null;
      scope[7] = false;
      scope[8] = null;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[9] = value9;
      const global_Set2 = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[10] = value11;
      const value12 = {};
      exports.EMPTY_LINEAGE = value12;
      scope[18] = value12;
      return void 0;
    }, env);
  }

  // F15262 · notify
  function make15262(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[10];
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

  // F15263 · parse
  function make15263(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r6 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (!r3) { block = 483; continue; }
              if (!(typeof r3 === "object")) { block = 483; continue; }
              r5 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r0 = Reflect.apply(r0, r1, [r3]);
              if (r0) { block = 483; continue; }
              r0 = {};
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r1 = Reflect.apply(r1, r2, [r3]);
              r4 = r1;
              r2 = H.begin(r4);
              r1 = 1;
            case 80:
              handler = -1;
              r12 = r4;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r12 = r2;
              if (r12 === r6) { block = 481; continue; }
              handler = 474;
              r15 = r13;
              r12 = H.begin(r15);
              r13 = r15;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r13 = r12;
              r13 = r13 === r6;
              r14 = void 0;
              if (r13) { block = 125; continue; }
              r14 = r16;
            case 125:
              handler = 474;
              r11 = r14;
              r14 = void 0;
              if (r13) { block = 158; continue; }
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r15 = r12;
              r15 = r15 === r6;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 158; continue; }
              r14 = r16;
              r13 = r15;
            case 158:
              handler = 474;
              r10 = r14;
              if (r13) { block = 167; continue; }
              H.close(r12, false);
            case 167:
              handler = 474;
              r12 = r11;
              if (!r12) { block = 469; continue; }
              r12 = r10;
              if (!r12) { block = 469; continue; }
              r12 = r10;
              if (!(typeof r12 === "object")) { block = 469; continue; }
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r12 = r10;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (r12) { block = 469; continue; }
              r12 = r10;
              r9 = r12;
              r12 = r12.parentSessionId;
              if (!(typeof r12 === "string")) { block = 464; continue; }
              r12 = r9;
              r12 = r12.parentSessionId;
              if (!r12) { block = 464; continue; }
              r12 = r9;
              r13 = r12.turn;
              r12 = void 0;
              if (!(typeof r13 === "number")) { block = 329; continue; }
              r15 = H.globalValue("Number");
              r14 = r15.isSafeInteger;
              r13 = r9;
              r13 = r13.turn;
              r13 = Reflect.apply(r14, r15, [r13]);
              r12 = void 0;
              if (!r13) { block = 329; continue; }
              r13 = r9;
              r13 = r13.turn;
              r13 = r13 >= r1;
              r12 = void 0;
              if (!r13) { block = 329; continue; }
              r13 = r9;
              r12 = r13.turn;
            case 329:
              handler = 474;
              r8 = r12;
              r12 = r9;
              r13 = r12.at;
              r12 = 0;
              if (!(typeof r13 === "number")) { block = 387; continue; }
              r15 = H.globalValue("Number");
              r14 = r15.isFinite;
              r13 = r9;
              r13 = r13.at;
              r13 = Reflect.apply(r14, r15, [r13]);
              r12 = 0;
              if (!r13) { block = 387; continue; }
              r13 = r9;
              r12 = r13.at;
            case 387:
              handler = 474;
              r7 = r12;
              r13 = r11;
              r12 = {parentSessionId: null};
              r14 = r9;
              r14 = r14.parentSessionId;
              r12.parentSessionId = r14;
              r14 = r8;
              if (r14 === r6) { block = 434; continue; }
              r14 = {turn: null};
              r15 = r8;
              r14.turn = r15;
              block = 436; continue;
            case 434:
              handler = 474;
              r14 = {};
            case 436:
              handler = 474;
              r18 = r12;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r14 = r7;
              H.own(r12, "at", r14);
              r0[r13] = r12;
              block = 80; continue;
            case 464:
              handler = 474;
              block = 80; continue;
            case 469:
              handler = 474;
              block = 80; continue;
            case 474:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 481:
              handler = -1;
              return r0;
            case 483:
              handler = -1;
              r0 = {};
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

  // F15264 · matchesClearedDevice
  function make15264(env) {
    return H.capture(function matchesClearedDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = env;
              r0 = r0[9];
              r2 = r0;
              r1 = H.begin(r2);
              r0 = void 0;
            case 18:
              handler = -1;
              r4 = r2;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r4 = r1;
              if (r4 === r0) { block = 64; continue; }
              handler = 57;
              r4 = r3.startsWith;
              r4 = Reflect.apply(r4, r3, [r5]);
              if (r4) { block = 47; continue; }
              block = 18; continue;
            case 47:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = true;
              return r0;
            case 57:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 64:
              handler = -1;
              r0 = false;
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

  // F15265 · load
  function make15265(env) {
    return H.capture(function load() {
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

  // F15266 · _load
  function make15266(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25853(r4);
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

  // F15267 · persist
  function make15267(env) {
    return H.capture(function persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r0 = r1[7];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r2 = r1[3];
      r4 = r2.default;
      r3 = r4.setItem;
      r2 = r1[4];
      r5 = globalThis;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r1 = r1[6];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = {};
      }
      r1 = Reflect.apply(r5, r6, [r1]);
      r3 = Reflect.apply(r3, r4, [r2, r1]);
      r2 = r3.catch;
      r0 = void 0;
      r1 = make25854(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F15268 · ensureSessionLineageLoaded
  function make15268(env) {
    return H.capture(function ensureSessionLineageLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = env;
      r1 = r3[8];
      if (!(r1)) {
        r2 = r3[14];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        r3[8] = r2;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F15269 · subscribeSessionLineage
  function make15269(env) {
    return H.capture(function subscribeSessionLineage(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[10];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25855(scope);
    }, env);
  }

  // F15270 · getSessionLineage
  function make15270(env) {
    return H.capture(function getSessionLineage() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[6];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[18];
      }
      return r1;
    }, env);
  }

  // F15271 · recordSessionFork
  function make15271(env) {
    return H.capture(function recordSessionFork(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(env);
              r5 = arg1;
              r2[0] = r5;
              r6 = arg2;
              r2[1] = r6;
              r4 = arg3;
              r2[2] = r4;
              r8 = arg4;
              r2[3] = r8;
              r0 = void 0;
              r9 = void 0;
              if (!r6) { block = 345; continue; }
              if (!r4) { block = 345; continue; }
              if (r6 === r4) { block = 345; continue; }
              r1 = env;
              r7 = r1[0];
              r3 = r1[1];
              r3 = r3[3];
              r3 = Reflect.apply(r7, r0, [r3]);
              r3 = r3.lineageKeyOf;
              r6 = Reflect.apply(r3, r0, [r5, r6]);
              r10 = r1[9];
              r3 = r10;
              r7 = H.begin(r3);
            case 96:
              handler = -1;
              r10 = r3;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              if (r10 === r0) { block = 152; continue; }
              handler = 145;
              r9 = r11;
              r10 = r6.startsWith;
              r10 = Reflect.apply(r10, r6, [r11]);
              if (!r10) { block = 143; continue; }
              r12 = r1[9];
              r11 = r12.delete;
              r10 = r9;
              r10 = Reflect.apply(r11, r12, [r10]);
            case 143:
              handler = 145;
              block = 96; continue;
            case 145:
              handler = -1;
              r3 = caught;
              H.close(r7, true);
              throw r3;
            case 152:
              handler = -1;
              r3 = r1[7];
              if (r3) { block = 184; continue; }
              r3 = r1[17];
              r7 = Reflect.apply(r3, r0, []);
              r3 = r7.then;
              r2 = make25856(r2);
              r2 = Reflect.apply(r3, r7, [r2]);
              return r0;
            case 184:
              handler = -1;
              r3 = {parentSessionId: null};
              r3.parentSessionId = r4;
              if (!(typeof r8 === "number")) { block = 231; continue; }
              r2 = globalThis;
              r7 = H.globalValue("Number");
              r2 = r7.isSafeInteger;
              r2 = Reflect.apply(r2, r7, [r8]);
              if (!r2) { block = 231; continue; }
              r2 = 1;
              if (r8 >= r2) { block = 235; continue; }
            case 231:
              handler = -1;
              r2 = {};
              block = 248; continue;
            case 235:
              handler = -1;
              r7 = {turn: null};
              r7.turn = r8;
              r2 = r7;
            case 248:
              handler = -1;
              r15 = r3;
              r14 = r2;
              r2 = H.spread(r15, r14);
              r2 = globalThis;
              r7 = H.globalValue("Date");
              r2 = r7.now;
              r2 = Reflect.apply(r2, r7, []);
              H.own(r3, "at", r2);
              r7 = r1[6];
              r2 = null;
              if (!(r7 == r2)) { block = 295; continue; }
              r7 = r1[18];
            case 295:
              handler = -1;
              r2 = {};
              r15 = r2;
              r14 = r7;
              r7 = H.spread(r15, r14);
              H.own(r2, r6, r3, true);
              r3 = r1[20];
              r3 = Reflect.apply(r3, r0, [r2, r5, r4]);
              r1[6] = r2;
              r2 = r1[11];
              r2 = Reflect.apply(r2, r0, []);
              r1 = r1[16];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 345:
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

  // F15272 · pruneChildren
  function make15272(env) {
    return H.capture(function pruneChildren(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = arg2;
              r6 = arg3;
              r0 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (r9) { block = 19; continue; }
              r9 = "";
            case 19:
              handler = -1;
              r3 = arg1;
              r1 = globalThis;
              r2 = H.globalValue("HermesInternal");
              r5 = r2.concat;
              r4 = ":";
              r2 = "";
              r5 = Reflect.apply(r5, r2, [r9, r4]);
              r4 = [];
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r9 = Reflect.apply(r1, r2, [r3]);
              r1 = r9;
              r2 = H.begin(r1);
            case 75:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 243; continue; }
              handler = 236;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r0;
              r11 = void 0;
              if (r10) { block = 120; continue; }
              r11 = r13;
            case 120:
              handler = 236;
              r8 = r11;
              r11 = void 0;
              if (r10) { block = 153; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r0;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 153; continue; }
              r11 = r13;
              r10 = r12;
            case 153:
              handler = 236;
              r7 = r11;
              if (r10) { block = 162; continue; }
              H.close(r9, false);
            case 162:
              handler = 236;
              r10 = r8;
              r9 = r10.startsWith;
              r9 = Reflect.apply(r9, r10, [r5]);
              if (!r9) { block = 231; continue; }
              r9 = r7;
              r9 = r9.parentSessionId;
              if (!(r9 === r6)) { block = 231; continue; }
              r10 = r4.push;
              r9 = {key: null, at: null};
              r11 = r8;
              r9.key = r11;
              r11 = r7;
              r11 = r11.at;
              r9.at = r11;
              r9 = Reflect.apply(r10, r4, [r9]);
              block = 75; continue;
            case 231:
              handler = 236;
              block = 75; continue;
            case 236:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 243:
              handler = -1;
              r2 = env;
              r1 = r4.length;
              r2 = r2[5];
              if (r1 <= r2) { block = 325; continue; }
              r5 = r4.sort;
              r1 = make25857(r0);
              r1 = Reflect.apply(r5, r4, [r1]);
              r1 = r4.slice;
              r4 = Reflect.apply(r1, r4, [r2]);
              r1 = r4;
              r2 = H.begin(r1);
            case 290:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 323; continue; }
              handler = 316;
              r4 = r4.key;
              r4 = delete r3[r4];
              block = 290; continue;
            case 316:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 323:
              handler = -1;
              return r0;
            case 325:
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

  // F15273 · forgetSessionLineage
  function make15273(env) {
    return H.capture(function forgetSessionLineage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r3 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r2 = r1[6];
              if (!r2) { block = 346; continue; }
              r6 = arg2;
              r4 = r6.length;
              r2 = 0;
              if (r4 === r2) { block = 346; continue; }
              r8 = arg1;
              if (r8) { block = 50; continue; }
              r8 = "";
            case 50:
              handler = -1;
              r4 = globalThis;
              r2 = H.globalValue("HermesInternal");
              r7 = r2.concat;
              r5 = ":";
              r2 = "";
              r8 = Reflect.apply(r7, r2, [r8, r5]);
              r2 = H.globalValue("Set");
              r5 = void 0;
              r19 = r5;
              r18 = r6;
              r2 = Reflect.construct(r2, [r18]);
              r7 = H.isObject(r2) ? r2 : r5;
              r2 = {};
              r3 = false;
              r6 = H.globalValue("Object");
              r5 = r6.entries;
              r4 = r1[6];
              r4 = Reflect.apply(r5, r6, [r4]);
              r6 = r4;
              r5 = H.begin(r6);
            case 131:
              handler = -1;
              r12 = r6;
              step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
              r12 = r5;
              if (r12 === r0) { block = 319; continue; }
              handler = 312;
              r15 = r13;
              r12 = H.begin(r15);
              r13 = r15;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r13 = r12;
              r13 = r13 === r0;
              r14 = void 0;
              if (r13) { block = 176; continue; }
              r14 = r16;
            case 176:
              handler = 312;
              r11 = r14;
              r14 = void 0;
              if (r13) { block = 209; continue; }
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r15 = r12;
              r15 = r15 === r0;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 209; continue; }
              r14 = r16;
              r13 = r15;
            case 209:
              handler = 312;
              r10 = r14;
              if (r13) { block = 218; continue; }
              H.close(r12, false);
            case 218:
              handler = 312;
              r13 = r11;
              r12 = r13.startsWith;
              r12 = Reflect.apply(r12, r13, [r8]);
              if (!r12) { block = 262; continue; }
              r14 = r7.has;
              r16 = r11;
              r15 = r16.slice;
              r13 = r8.length;
              r13 = Reflect.apply(r15, r16, [r13]);
              r12 = Reflect.apply(r14, r7, [r13]);
            case 262:
              handler = 312;
              r14 = r7.has;
              r13 = r10;
              r13 = r13.parentSessionId;
              r9 = Reflect.apply(r14, r7, [r13]);
              if (r12) { block = 305; continue; }
              r12 = r9;
              if (r12) { block = 305; continue; }
              r13 = r11;
              r12 = r10;
              r2[r13] = r12;
              block = 131; continue;
            case 305:
              handler = 312;
              r3 = true;
              block = 131; continue;
            case 312:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 319:
              handler = -1;
              if (r3) { block = 324; continue; }
              return r0;
            case 324:
              handler = -1;
              r1[6] = r2;
              r2 = r1[11];
              r2 = Reflect.apply(r2, r0, []);
              r1 = r1[16];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 346:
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

  // F15274 · clearSessionLineageForDevice
  function make15274(env) {
    return H.capture(function clearSessionLineageForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r0 = void 0;
              r3 = void 0;
              r9 = void 0;
              r8 = void 0;
              if (r7) { block = 16; continue; }
              return r0;
            case 16:
              handler = -1;
              r1 = env;
              r4 = globalThis;
              r2 = H.globalValue("HermesInternal");
              r6 = r2.concat;
              r5 = ":";
              r2 = "";
              r7 = Reflect.apply(r6, r2, [r7, r5]);
              r5 = r1[9];
              r2 = r5.add;
              r2 = Reflect.apply(r2, r5, [r7]);
              r2 = r1[6];
              if (r2) { block = 69; continue; }
              return r0;
            case 69:
              handler = -1;
              r2 = {};
              r3 = false;
              r6 = H.globalValue("Object");
              r5 = r6.entries;
              r4 = r1[6];
              r4 = Reflect.apply(r5, r6, [r4]);
              r6 = r4;
              r5 = H.begin(r6);
            case 99:
              handler = -1;
              r10 = r6;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r10 = r5;
              if (r10 === r0) { block = 222; continue; }
              handler = 215;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r0;
              r12 = void 0;
              if (r11) { block = 141; continue; }
              r12 = r14;
            case 141:
              handler = 215;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 174; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r0;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 174; continue; }
              r12 = r14;
              r11 = r13;
            case 174:
              handler = 215;
              r8 = r12;
              if (r11) { block = 183; continue; }
              H.close(r10, false);
            case 183:
              handler = 215;
              r11 = r9;
              r10 = r11.startsWith;
              r10 = Reflect.apply(r10, r11, [r7]);
              if (r10) { block = 211; continue; }
              r11 = r9;
              r10 = r8;
              r2[r11] = r10;
              block = 99; continue;
            case 211:
              handler = 215;
              r3 = true;
              block = 99; continue;
            case 215:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 222:
              handler = -1;
              if (r3) { block = 227; continue; }
              return r0;
            case 227:
              handler = -1;
              r1[6] = r2;
              r2 = r1[11];
              r2 = Reflect.apply(r2, r0, []);
              r1 = r1[16];
              r1 = Reflect.apply(r1, r0, []);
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

  // F25853
  function make25853(env) {
    return H.capture(function fn25853() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make33415(scope));
    }, env);
  }

  // F25854
  function make25854(env) {
    return H.capture(function fn25854() {
      return void 0;
    }, env);
  }

  // F25855
  function make25855(env) {
    return H.capture(function fn25855() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25856
  function make25856(env) {
    return H.capture(function fn25856() {
      const get_p = env.p;
      const value = get_p[19];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      const value5 = env[3];
      value(value2, value3, value4, value5);
      return void 0;
    }, env);
  }

  // F25857
  function make25857(env) {
    return H.capture(function fn25857(arg1, arg2) {
      const get_at = arg2.at;
      const get_at2 = arg1.at;
      return get_at - get_at2;
    }, env);
  }

  // F33415 · ?anon_0_
  function make33415(env) {
    return H.capture(function fn33415() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 579; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = true;
              r9 = globalThis;
              if (r14 === r7) { block = 545; continue; }
            case 53:
              handler = 497;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r13 === r14) { block = 378; continue; }
              if (r5 === r14) { block = 206; continue; }
              if (r4 === r14) { block = 102; continue; }
              r14 = r1[4];
              r6 = r14;
              r1[5] = r13;
              r15 = r1[0];
              H.close(r15, true);
              throw r14;
            case 102:
              handler = 497;
              if (r3 === r5) { block = 197; continue; }
              if (r3 === r4) { block = 174; continue; }
              r15 = r1[2];
              r14 = r1[3];
              r15[1] = r0;
              r16 = r14[12];
              r17 = r15[1];
              r14 = null;
              if (!r17) { block = 155; continue; }
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r15 = r15[1];
              r14 = Reflect.apply(r17, r18, [r15]);
            case 155:
              handler = 497;
              r15 = r1[2];
              r14 = Reflect.apply(r16, r11, [r14]);
              r15[0] = r14;
              r1[5] = r13;
              block = 210; continue;
            case 174:
              handler = 497;
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 197:
              handler = 497;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 206:
              handler = 497;
              r1[5] = r13;
            case 210:
              handler = 497;
              r14 = r1[2];
              r15 = r1[3];
              r15[7] = r10;
              r16 = H.globalValue("Object");
              r15 = r16.keys;
              r14 = r14[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[1] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[1] = r15;
              r1[0] = r14;
            case 260:
              handler = 497;
              r15 = r1[1];
              r14 = r1[0];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[0] = r14;
              if (r14 === r11) { block = 335; continue; }
              r14 = r1[2];
              r15 = r1[3];
              r1[5] = r4;
              r14[2] = r16;
              r15 = r15[13];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r11, [r14]);
              if (!r14) { block = 329; continue; }
              r14 = r1[2];
              r15 = r14[0];
              r14 = r14[2];
              r14 = delete r15[r14];
            case 329:
              handler = 497;
              r1[5] = r13;
              block = 260; continue;
            case 335:
              handler = 497;
              r15 = r1[2];
              r14 = r1[3];
              r15 = r15[0];
              r14[6] = r15;
              r14 = r14[11];
              r14 = Reflect.apply(r14, r11, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 378:
              handler = 497;
              if (r3 === r5) { block = 488; continue; }
              if (r3 === r4) { block = 469; continue; }
              r1[3] = r12;
              r15 = H.scope(null);
              r1[2] = r15;
              r15[1] = r11;
              r15[2] = r11;
              r14 = {};
              r15[0] = r14;
              r1[5] = r5;
              r14 = r12[3];
              r16 = r14.default;
              r15 = r16.getItem;
              r14 = r12[4];
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 469:
              handler = 497;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 488:
              handler = 497;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 497:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r13 === r14) { block = 536; continue; }
              if (r5 === r14) { block = 527; continue; }
              r1[6] = r7;
              block = 53; continue;
            case 527:
              handler = -1;
              r1[6] = r5;
              block = 53; continue;
            case 536:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 545:
              handler = -1;
              if (r3 === r5) { block = 577; continue; }
              if (r3 === r4) { block = 565; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 565:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 577:
              handler = -1;
              throw r0;
            case 579:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2166(void 0);
};
