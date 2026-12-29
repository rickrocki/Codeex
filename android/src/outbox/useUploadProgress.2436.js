// Metro 2436 · useUploadProgress
module.exports = function(H) {
  // F2437
  function make2437(env) {
    return H.capture(function module2436(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16811(scope);
      scope[7] = make16817(scope);
      scope[8] = make16819(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearUploadProgress = make16816(scope);
      exports.nudgeUpload = make16815(scope);
      exports.publishUploadProgress = make16812(scope);
      exports.registerUploadNudge = make16814(scope);
      exports.resetUploadProgressForTest = make16820(scope);
      exports.setUploadWaiting = make16813(scope);
      exports.useUploadProgress = make16818(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[4] = value6;
      const global_Map2 = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map2, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[5] = value8;
      return void 0;
    }, env);
  }

  // F16811 · emit
  function make16811(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[4];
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

  // F16812 · publishUploadProgress
  function make16812(env) {
    return H.capture(function publishUploadProgress(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg4;
            r6 = {done: null, total: null};
            r2 = arg2;
            r6.done = r2;
            r2 = arg3;
            r6.total = r2;
            if (!r4) { block = 37; continue; }
            r2 = r4.total;
            r0 = 0;
            if (r2 > r0) { block = 41; continue; }
          case 37:
            r3 = {};
            block = 69; continue;
          case 41:
            r2 = {sentBytes: null, totalBytes: null};
            r5 = r4.sent;
            r2.sentBytes = r5;
            r4 = r4.total;
            r2.totalBytes = r4;
            r3 = r2;
          case 69:
            r2 = env;
            r5 = arg1;
            r10 = r6;
            r9 = r3;
            r3 = H.spread(r10, r9);
            r4 = r2[3];
            r3 = r4.get;
            r3 = Reflect.apply(r3, r4, [r5]);
            if (!r3) { block = 194; continue; }
            r8 = r3.done;
            r7 = r6.done;
            if (!(r8 === r7)) { block = 194; continue; }
            r8 = r3.total;
            r7 = r6.total;
            if (!(r8 === r7)) { block = 194; continue; }
            r8 = r3.sentBytes;
            r7 = r6.sentBytes;
            if (!(r8 === r7)) { block = 194; continue; }
            r8 = r3.totalBytes;
            r7 = r6.totalBytes;
            if (!(r8 === r7)) { block = 194; continue; }
            r8 = r3.waiting;
            r7 = r6.waiting;
            if (!(r8 === r7)) { block = 194; continue; }
            r7 = r3.wakeable;
            r3 = r6.wakeable;
            if (r7 === r3) { block = 215; continue; }
          case 194:
            r3 = r4.set;
            r3 = Reflect.apply(r3, r4, [r5, r6]);
            r2 = r2[6];
            r1 = void 0;
            r1 = Reflect.apply(r2, r1, []);
          case 215:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F16813 · setUploadWaiting
  function make16813(env) {
    return H.capture(function setUploadWaiting(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arguments[2];
            r0 = void 0;
            if (!(r8 === r0)) { block = 11; continue; }
            r8 = false;
          case 11:
            r2 = env;
            r6 = arg1;
            r3 = arg2;
            r5 = r2[3];
            r4 = r5.get;
            r10 = Reflect.apply(r4, r5, [r6]);
            if (r10) { block = 206; continue; }
            if (r3) { block = 47; continue; }
            r4 = {};
            block = 60; continue;
          case 47:
            r7 = {waiting: true, wakeable: null};
            r7.wakeable = r8;
            r4 = r7;
          case 60:
            r7 = {done: 0, total: 0};
            r13 = r7;
            r12 = r4;
            r4 = H.spread(r13, r12);
            r4 = r5.get;
            r4 = Reflect.apply(r4, r5, [r6]);
            if (!r4) { block = 185; continue; }
            r11 = r4.done;
            r9 = r7.done;
            if (!(r11 === r9)) { block = 185; continue; }
            r11 = r4.total;
            r9 = r7.total;
            if (!(r11 === r9)) { block = 185; continue; }
            r11 = r4.sentBytes;
            r9 = r7.sentBytes;
            if (!(r11 === r9)) { block = 185; continue; }
            r11 = r4.totalBytes;
            r9 = r7.totalBytes;
            if (!(r11 === r9)) { block = 185; continue; }
            r11 = r4.waiting;
            r9 = r7.waiting;
            if (!(r11 === r9)) { block = 185; continue; }
            r9 = r4.wakeable;
            r4 = r7.wakeable;
            if (r9 === r4) { block = 204; continue; }
          case 185:
            r4 = r5.set;
            r4 = Reflect.apply(r4, r5, [r6, r7]);
            r4 = r2[6];
            r1 = Reflect.apply(r4, r0, []);
          case 204:
            return r0;
          case 206:
            r7 = r10.waiting;
            r4 = r3;
            if (r4) { block = 220; continue; }
            r4 = void 0;
          case 220:
            if (!(r7 === r4)) { block = 245; continue; }
            r7 = r10.wakeable;
            r4 = r8;
            if (r4) { block = 238; continue; }
            r4 = void 0;
          case 238:
            if (r7 === r4) { block = 478; continue; }
          case 245:
            r4 = {done: null, total: null};
            r7 = r10.done;
            r4.done = r7;
            r7 = r10.total;
            r4.total = r7;
            r7 = r10.sentBytes;
            if (!(r7 === r0)) { block = 283; continue; }
            r7 = {};
            block = 312; continue;
          case 283:
            r9 = {sentBytes: null, totalBytes: null};
            r11 = r10.sentBytes;
            r9.sentBytes = r11;
            r10 = r10.totalBytes;
            r9.totalBytes = r10;
            r7 = r9;
          case 312:
            r13 = r4;
            r12 = r7;
            r7 = H.spread(r13, r12);
            if (r3) { block = 329; continue; }
            r3 = {};
            block = 342; continue;
          case 329:
            r7 = {waiting: true, wakeable: null};
            r7.wakeable = r8;
            r3 = r7;
          case 342:
            r13 = r4;
            r12 = r3;
            r3 = H.spread(r13, r12);
            r3 = r5.get;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (!r3) { block = 457; continue; }
            r8 = r3.done;
            r7 = r4.done;
            if (!(r8 === r7)) { block = 457; continue; }
            r8 = r3.total;
            r7 = r4.total;
            if (!(r8 === r7)) { block = 457; continue; }
            r8 = r3.sentBytes;
            r7 = r4.sentBytes;
            if (!(r8 === r7)) { block = 457; continue; }
            r8 = r3.totalBytes;
            r7 = r4.totalBytes;
            if (!(r8 === r7)) { block = 457; continue; }
            r8 = r3.waiting;
            r7 = r4.waiting;
            if (!(r8 === r7)) { block = 457; continue; }
            r7 = r3.wakeable;
            r3 = r4.wakeable;
            if (r7 === r3) { block = 476; continue; }
          case 457:
            r3 = r5.set;
            r3 = Reflect.apply(r3, r5, [r6, r4]);
            r2 = r2[6];
            r1 = Reflect.apply(r2, r0, []);
          case 476:
            return r0;
          case 478:
            return r0;
        }
      }
    }, env);
  }

  // F16814 · registerUploadNudge
  function make16814(env) {
    return H.capture(function registerUploadNudge(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = H.scope(env);
      r6 = arg1;
      r0[0] = r6;
      r3 = arg2;
      r0[1] = r3;
      r1 = env;
      r5 = r1[5];
      r1 = r5.get;
      r2 = Reflect.apply(r1, r5, [r6]);
      if (!(r2)) {
        r1 = globalThis;
        r1 = H.globalValue("Set");
        r4 = void 0;
        r9 = r4;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r4;
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r1]);
        r2 = r1;
      }
      r1 = r2.add;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = make27288(r0);
      return r0;
    }, env);
  }

  // F16815 · nudgeUpload
  function make16815(env) {
    return H.capture(function nudgeUpload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              r3 = void 0;
              r0 = env;
              r4 = r0[5];
              r1 = r4.get;
              r0 = arg1;
              r4 = Reflect.apply(r1, r4, [r0]);
              if (!r4) { block = 85; continue; }
              r1 = r4.size;
              r0 = 0;
              if (r1 === r0) { block = 85; continue; }
              r0 = r4;
              r1 = H.begin(r0);
            case 44:
              handler = -1;
              r4 = r0;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r5 = r1;
              if (r5 === r2) { block = 81; continue; }
              handler = 74;
              r3 = r4;
              handler = 70;
              r4 = r3;
              r4 = Reflect.apply(r4, r2, []);
              block = 72; continue;
            case 70:
              handler = 74;
              r4 = caught;
            case 72:
              handler = 74;
              block = 44; continue;
            case 74:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 81:
              handler = -1;
              r0 = true;
              return r0;
            case 85:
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

  // F16816 · clearUploadProgress
  function make16816(env) {
    return H.capture(function clearUploadProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      r4 = r2[5];
      r3 = r4.delete;
      r3 = Reflect.apply(r3, r4, [r5]);
      r4 = r2[3];
      r3 = r4.delete;
      r3 = Reflect.apply(r3, r4, [r5]);
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = r2[6];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F16817 · subscribe
  function make16817(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27289(scope);
    }, env);
  }

  // F16818 · useUploadProgress
  function make16818(env) {
    return H.capture(function useUploadProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r5 = r2[0];
      r4 = r2[1];
      r4 = r4[1];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.c;
      r0 = 2;
      r4 = Reflect.apply(r4, r1, [r0]);
      r5 = r4[0];
      if (!(!(r5 === r6))) {
        r5 = r4[1];
      } else {
        r3 = make27290(r3);
        r0 = 0;
        r4[r0] = r6;
        r0 = 1;
        r4[r0] = r3;
        r5 = r3;
      }
      r3 = r2[2];
      r4 = r3.useSyncExternalStore;
      r3 = r2[7];
      r2 = r2[8];
      r2 = Reflect.apply(r4, r1, [r3, r5, r2]);
      return r2;
    }, env);
  }

  // F16819 · _temp
  function make16819(env) {
    return H.capture(function _temp() {
      return null;
    }, env);
  }

  // F16820 · resetUploadProgressForTest
  function make16820(env) {
    return H.capture(function resetUploadProgressForTest() {
      const value = env[3];
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      const value2 = env[6];
      value2();
      return void 0;
    }, env);
  }

  // F27288
  function make27288(env) {
    return H.capture(function fn27288() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = env.p;
      r4 = r2[5];
      r2 = r4.get;
      r3 = r5[0];
      r2 = Reflect.apply(r2, r4, [r3]);
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r6 = r2.delete;
      r5 = r5[1];
      r5 = Reflect.apply(r6, r2, [r5]);
      r2 = r2.size;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r2 = r4.delete;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27289
  function make27289(env) {
    return H.capture(function fn27289() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27290 · t0
  function make27290(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[0];
      r0 = null;
      r1 = null;
      if (r4) {
        r2 = env.p;
        r3 = r2[3];
        r2 = r3.get;
        r2 = Reflect.apply(r2, r3, [r4]);
        if (!(!(r2 == r0))) {
          r2 = null;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make2437(void 0);
};
