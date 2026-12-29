// Metro 2178 · canNativeCadence
module.exports = function(H) {
  // F2179
  function make2179(env) {
    return H.capture(function module2178(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make15335(scope);
      scope[4] = make15337(scope);
      scope[9] = make15341(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NATIVE_CADENCE_EVENT = void 0;
      exports.canNativeCadence = make15336(scope);
      exports.clearCadenceJobs = make15340(scope);
      exports.removeCadenceJob = make15339(scope);
      exports.setCadenceJobs = make15338(scope);
      exports.subscribeCadenceTick = make15342(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      exports.NATIVE_CADENCE_EVENT = "dsh.cadence.tick";
      scope[1] = "dsh.cadence.tick";
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      scope[5] = null;
      scope[6] = null;
      scope[7] = null;
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[8] = value6;
      return void 0;
    }, env);
  }

  // F15335 · cadenceModule
  function make15335(env) {
    return H.capture(function cadenceModule() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[0];
      r2 = r2.NativeModules;
      r3 = r2.DSHCadence;
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r2 = r3.setJobs;
      r0 = typeof r2 === "function";
      if (!(!(typeof r2 === "function"))) {
        r2 = r3.stop;
        r0 = typeof r2 === "function";
      }
      r2 = null;
      if (r0) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F15336 · canNativeCadence
  function make15336(env) {
    return H.capture(function canNativeCadence() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[0];
      r3 = r3.NativeModules;
      r5 = r3.DSHCadence;
      r1 = null;
      r3 = null;
      if (r5) {
        r4 = r5.setJobs;
        r0 = typeof r4 === "function";
        if (!(!(typeof r4 === "function"))) {
          r4 = r5.stop;
          r0 = typeof r4 === "function";
        }
        r4 = null;
        if (r0) {
          r4 = r5;
        }
        r3 = r4;
      }
      r1 = r3 !== r1;
      return r1;
    }, env);
  }

  // F15337 · pushJobs
  function make15337(env) {
    return H.capture(function pushJobs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r1 = r6[2];
              r0 = void 0;
              r3 = Reflect.apply(r1, r0, []);
              if (r3) { block = 18; continue; }
              return r0;
            case 18:
              handler = 85;
              r2 = r3.setJobs;
              r1 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.stringify;
              r1 = {jobs: null};
              r7 = r6[3];
              r6 = r7.values;
              r10 = Reflect.apply(r6, r7, []);
              r6 = [];
              r9 = 0;
              r11 = r6;
              r7 = H.append(r11, r10, r9);
              r1.jobs = r6;
              r1 = Reflect.apply(r4, r5, [r1]);
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 87; continue;
            case 85:
              handler = -1;
              r1 = caught;
            case 87:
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

  // F15338 · setCadenceJobs
  function make15338(env) {
    return H.capture(function setCadenceJobs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = arg1;
              r3 = H.begin(r2);
              r0 = void 0;
            case 11:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r4 = r3;
              if (r4 === r0) { block = 54; continue; }
              handler = 47;
              r6 = r1[3];
              r5 = r6.set;
              r4 = r7.id;
              r4 = Reflect.apply(r5, r6, [r4, r7]);
              block = 11; continue;
            case 47:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 54:
              handler = -1;
              r1 = r1[4];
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

  // F15339 · removeCadenceJob
  function make15339(env) {
    return H.capture(function removeCadenceJob(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = r2[3];
      r4 = r5.delete;
      r3 = arg1;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r2 = r2[4];
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F15340 · clearCadenceJobs
  function make15340(env) {
    return H.capture(function clearCadenceJobs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[3];
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
              r1 = r0[2];
              r0 = void 0;
              r2 = Reflect.apply(r1, r0, []);
              if (r2) { block = 32; continue; }
              return r0;
            case 32:
              handler = 44;
              r1 = r2.stop;
              r1 = Reflect.apply(r1, r2, []);
              block = 46; continue;
            case 44:
              handler = -1;
              r1 = caught;
            case 46:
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

  // F15341 · ensureEmitter
  function make15341(env) {
    return H.capture(function ensureEmitter(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r3 = r1[5];
              r2 = null;
              if (r3 === r2) { block = 24; continue; }
              r3 = r1[6];
              if (r3 === r0) { block = 111; continue; }
            case 24:
              handler = 44;
              r3 = r1[7];
              if (r3 == r2) { block = 42; continue; }
              r2 = r3.remove;
              r2 = Reflect.apply(r2, r3, []);
            case 42:
              handler = 44;
              block = 46; continue;
            case 44:
              handler = -1;
              r2 = caught;
            case 46:
              handler = -1;
              r2 = r1[0];
              r2 = r2.NativeEventEmitter;
              r3 = void 0;
              r7 = r3;
              r6 = r0;
              r2 = Reflect.construct(r2, [r6]);
              r4 = H.isObject(r2) ? r2 : r3;
              r1[5] = r4;
              r1[6] = r0;
              r3 = r4.addListener;
              r2 = r1[1];
              r0 = make25913(r1);
              r0 = Reflect.apply(r3, r4, [r2, r0]);
              r1[7] = r0;
              r0 = void 0;
              return r0;
            case 111:
              handler = -1;
              r0 = void 0;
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

  // F15342 · subscribeCadenceTick
  function make15342(env) {
    return H.capture(function subscribeCadenceTick(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = H.scope(env);
      r7 = arg1;
      r2[0] = r7;
      r4 = r3[0];
      r4 = r4.NativeModules;
      r6 = r4.DSHCadence;
      r4 = null;
      if (r6) {
        r8 = r6.setJobs;
        r0 = typeof r8 === "function";
        if (!(!(typeof r8 === "function"))) {
          r8 = r6.stop;
          r0 = typeof r8 === "function";
        }
        r5 = null;
        if (r0) {
          r5 = r6;
        }
        r4 = r5;
      }
      r0 = void 0;
      if (!(r4)) {
        r5 = make25914(r0);
        return r5;
      }
      r6 = r3[8];
      r5 = r6.add;
      r5 = Reflect.apply(r5, r6, [r7]);
      r3 = r3[9];
      r0 = Reflect.apply(r3, r0, [r4]);
      r2 = make25915(r2);
      return r2;
    }, env);
  }

  // F25913
  function make25913(env) {
    return H.capture(function fn25913(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r0 = void 0;
              r4 = void 0;
              r1 = null;
              r2 = r5 == r1;
              r3 = void 0;
              if (r2) { block = 23; continue; }
              r3 = r5.id;
            case 23:
              handler = -1;
              r2 = "";
              if (!(typeof r3 === "string")) { block = 40; continue; }
              r2 = r5.id;
            case 40:
              handler = -1;
              if (r2) { block = 45; continue; }
              return r0;
            case 45:
              handler = -1;
              r3 = {id: null, at: null};
              r3.id = r2;
              r2 = globalThis;
              r2 = H.globalValue("Number");
              r6 = r5 == r1;
              r1 = void 0;
              if (r6) { block = 77; continue; }
              r1 = r5.at;
            case 77:
              handler = -1;
              r2 = Reflect.apply(r2, r0, [r1]);
              if (r2) { block = 87; continue; }
              r2 = 0;
            case 87:
              handler = -1;
              r1 = env;
              r3.at = r2;
              r8 = r1[8];
              r5 = [];
              r7 = 0;
              r9 = r5;
              r1 = H.append(r9, r8, r7);
              r1 = r5;
              r2 = H.begin(r1);
            case 117:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 155; continue; }
              handler = 148;
              r4 = r5;
              handler = 144;
              r5 = r4;
              r5 = Reflect.apply(r5, r0, [r3]);
              block = 146; continue;
            case 144:
              handler = 148;
              r5 = caught;
            case 146:
              handler = 148;
              block = 117; continue;
            case 148:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 155:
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

  // F25914
  function make25914(env) {
    return H.capture(function fn25914() {
      return void 0;
    }, env);
  }

  // F25915
  function make25915(env) {
    return H.capture(function fn25915() {
      const get_p = env.p;
      const value = get_p[8];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2179(void 0);
};
