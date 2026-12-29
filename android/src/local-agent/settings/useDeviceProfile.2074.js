// Metro 2074 · useDeviceProfile
module.exports = function(H) {
  // F2075
  function make2075(env) {
    return H.capture(function module2074(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r7 = metroRequire;
            r4[0] = r7;
            r6 = exports;
            r5 = dependencies;
            r4[1] = r5;
            r2 = make14558(r4);
            r4[14] = r2;
            r2 = make14559(r4);
            r4[15] = r2;
            r2 = make14560(r4);
            r4[16] = r2;
            r0 = void 0;
            r2 = make14561(r0);
            r4[17] = r2;
            r3 = make14562(r0);
            r4[18] = r3;
            r9 = make14563(r4);
            r4[19] = r9;
            r8 = make14564(r4);
            r4[20] = r8;
            r2 = make14566(r4);
            r4[21] = r2;
            r2 = make14567(r4);
            r4[22] = r2;
            r2 = make14569(r4);
            r4[23] = r2;
            r2 = make14571(r4);
            r4[24] = r2;
            r2 = make14573(r4);
            r4[25] = r2;
            r2 = make14575(r4);
            r4[26] = r2;
            r2 = make14577(r4);
            r4[27] = r2;
            r2 = make14579(r4);
            r4[28] = r2;
            r2 = globalThis;
            r13 = H.globalValue("Object");
            r12 = r13.defineProperty;
            r11 = "__esModule";
            r10 = {value: true};
            r10 = Reflect.apply(r12, r13, [r6, r11, r10]);
            r6.DEVICE_PROFILES_KEY = r0;
            r10 = make14576(r4);
            r6.clearDeviceProfiles = r10;
            r10 = make14572(r4);
            r6.deleteDeviceProfile = r10;
            r6.ensureDeviceProfilesLoaded = r9;
            r9 = make14565(r4);
            r6.getDeviceProfile = r9;
            r6.getDeviceProfiles = r8;
            r8 = make14570(r4);
            r6.overwriteDeviceProfile = r8;
            r6.parseDeviceProfiles = r3;
            r3 = make14574(r4);
            r6.pruneDeviceProfiles = r3;
            r3 = make14578(r4);
            r6.setLocalNote = r3;
            r3 = make14568(r4);
            r6.upsertDeviceProfile = r3;
            r3 = make14580(r4);
            r6.useDeviceProfile = r3;
            r3 = make14581(r4);
            r6.useDeviceProfiles = r3;
            r3 = r5[0];
            r9 = Reflect.apply(r7, r0, [r3]);
            r8 = r9.default;
            r3 = r5[1];
            r3 = Reflect.apply(r7, r0, [r3]);
            r3 = Reflect.apply(r8, r9, [r3]);
            r4[2] = r3;
            r8 = r5[0];
            r10 = Reflect.apply(r7, r0, [r8]);
            r9 = r10.default;
            r8 = r5[2];
            r8 = Reflect.apply(r7, r0, [r8]);
            r8 = Reflect.apply(r9, r10, [r8]);
            r4[3] = r8;
            r5 = r5[3];
            r5 = Reflect.apply(r7, r0, [r5]);
            r4[4] = r5;
            r5 = "dsh-local-agent-device-profiles";
            r6.DEVICE_PROFILES_KEY = r5;
            r4[5] = r5;
            r5 = "dsh-local-agent-device-profile-notes";
            r4[6] = r5;
            r5 = [];
            r4[7] = r5;
            r5 = {};
            r4[8] = r5;
            r5 = [];
            r4[9] = r5;
            r1 = false;
            r4[10] = r1;
            r1 = null;
            r4[11] = r1;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r5 = Reflect.apply(r5, r6, []);
            r4[12] = r5;
            r5 = H.globalValue("Set");
            r6 = void 0;
            r17 = r6;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r6;
            r4[13] = r5;
            r1 = r4[10];
            if (r1) { block = 538; continue; }
            r5 = r4[11];
            if (r5) { block = 553; continue; }
            r5 = r3.default;
            r3 = make25288(r4);
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = Reflect.apply(r3, r0, []);
            r4[11] = r3;
            block = 553; continue;
          case 538:
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
          case 553:
            return r0;
        }
      }
    }, env);
  }

  // F14558 · subscribe
  function make14558(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[13];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25284(scope);
    }, env);
  }

  // F14559 · emit
  function make14559(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[13];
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

  // F14560 · recomputeView
  function make14560(env) {
    return H.capture(function recomputeView() {
      const value = env[7];
      const get_map = value.map;
      const value2 = make25285(env);
      const value3 = Reflect.apply(get_map, value, [value2]);
      env[9] = value3;
      return void 0;
    }, env);
  }

  // F14561 · parseLocalNotes
  function make14561(env) {
    return H.capture(function parseLocalNotes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r3 = void 0;
              r5 = void 0;
              r4 = void 0;
              r0 = {};
              if (!r6) { block = 193; continue; }
              if (!(typeof r6 === "object")) { block = 193; continue; }
              r1 = globalThis;
              r7 = H.globalValue("Array");
              r2 = r7.isArray;
              r2 = Reflect.apply(r2, r7, [r6]);
              if (r2) { block = 193; continue; }
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r6 = Reflect.apply(r1, r2, [r6]);
              r1 = r6;
              r2 = H.begin(r1);
            case 71:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 191; continue; }
              handler = 184;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r3;
              r8 = void 0;
              if (r7) { block = 113; continue; }
              r8 = r10;
            case 113:
              handler = 184;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 146; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r3;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 146; continue; }
              r8 = r10;
              r7 = r9;
            case 146:
              handler = 184;
              r4 = r8;
              if (r7) { block = 155; continue; }
              H.close(r6, false);
            case 155:
              handler = 184;
              r6 = r5;
              if (!r6) { block = 182; continue; }
              r6 = r4;
              if (!(typeof r6 === "string")) { block = 182; continue; }
              r7 = r5;
              r6 = r4;
              r0[r7] = r6;
            case 182:
              handler = 184;
              block = 71; continue;
            case 184:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 191:
              handler = -1;
              return r0;
            case 193:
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

  // F14562 · parseDeviceProfiles
  function make14562(env) {
    return H.capture(function parseDeviceProfiles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r4 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 36; continue; }
              return r0;
            case 36:
              handler = -1;
              r3 = r1;
              r2 = H.begin(r3);
            case 42:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r5) { block = 646; continue; }
              handler = 639;
              r7 = r8;
              if (!r8) { block = 634; continue; }
              r8 = r7;
              if (!(typeof r8 === "object")) { block = 634; continue; }
              r10 = H.globalValue("Array");
              r9 = r10.isArray;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 634; continue; }
              r8 = r7;
              r6 = r8;
              r8 = r8.deviceId;
              if (!(typeof r8 === "string")) { block = 629; continue; }
              r8 = r6;
              r8 = r8.deviceId;
              if (!r8) { block = 629; continue; }
              r9 = r0.push;
              r8 = {deviceId: null};
              r10 = r6;
              r11 = r10.deviceId;
              r8.deviceId = r11;
              r10 = r10.name;
              if (typeof r10 === "string") { block = 177; continue; }
              r10 = {};
              block = 198; continue;
            case 177:
              handler = 639;
              r11 = {name: null};
              r12 = r6;
              r12 = r12.name;
              r11.name = r12;
              r10 = r11;
            case 198:
              handler = 639;
              r16 = r8;
              r15 = r10;
              r10 = H.spread(r16, r15);
              r10 = r6;
              r10 = r10.platform;
              if (typeof r10 === "string") { block = 229; continue; }
              r10 = {};
              block = 251; continue;
            case 229:
              handler = 639;
              r11 = {platform: null};
              r12 = r6;
              r12 = r12.platform;
              r11.platform = r12;
              r10 = r11;
            case 251:
              handler = 639;
              r16 = r8;
              r15 = r10;
              r10 = H.spread(r16, r15);
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r10 = r6;
              r10 = r10.workspaces;
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 293; continue; }
              r10 = {};
              block = 330; continue;
            case 293:
              handler = 639;
              r11 = {workspaces: null};
              r12 = r6;
              r14 = r12.workspaces;
              r13 = r14.filter;
              r12 = make25286(r5);
              r12 = Reflect.apply(r13, r14, [r12]);
              r11.workspaces = r12;
              r10 = r11;
            case 330:
              handler = 639;
              r16 = r8;
              r15 = r10;
              r10 = H.spread(r16, r15);
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r10 = r6;
              r10 = r10.recentTitles;
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 372; continue; }
              r10 = {};
              block = 409; continue;
            case 372:
              handler = 639;
              r11 = {recentTitles: null};
              r12 = r6;
              r14 = r12.recentTitles;
              r13 = r14.filter;
              r12 = make25287(r5);
              r12 = Reflect.apply(r13, r14, [r12]);
              r11.recentTitles = r12;
              r10 = r11;
            case 409:
              handler = 639;
              r16 = r8;
              r15 = r10;
              r10 = H.spread(r16, r15);
              r10 = r6;
              r10 = r10.note;
              if (!(typeof r10 === "string")) { block = 457; continue; }
              r10 = r6;
              r11 = r10.note;
              r10 = r11.trim;
              r10 = Reflect.apply(r10, r11, []);
              if (r10) { block = 461; continue; }
            case 457:
              handler = 639;
              r10 = {};
              block = 492; continue;
            case 461:
              handler = 639;
              r11 = {note: null};
              r12 = r6;
              r13 = r12.note;
              r12 = r13.trim;
              r12 = Reflect.apply(r12, r13, []);
              r11.note = r12;
              r10 = r11;
            case 492:
              handler = 639;
              r16 = r8;
              r15 = r10;
              r10 = H.spread(r16, r15);
              r10 = r6;
              r11 = r10.updatedAt;
              r10 = 0;
              if (!(typeof r11 === "number")) { block = 560; continue; }
              r13 = H.globalValue("Number");
              r12 = r13.isFinite;
              r11 = r6;
              r11 = r11.updatedAt;
              r11 = Reflect.apply(r12, r13, [r11]);
              r10 = 0;
              if (!r11) { block = 560; continue; }
              r11 = r6;
              r10 = r11.updatedAt;
            case 560:
              handler = 639;
              H.own(r8, "updatedAt", r10);
              r10 = r6;
              r10 = r10.revision;
              if (typeof r10 === "string") { block = 587; continue; }
              r10 = {};
              block = 609; continue;
            case 587:
              handler = 639;
              r11 = {revision: null};
              r12 = r6;
              r12 = r12.revision;
              r11.revision = r12;
              r10 = r11;
            case 609:
              handler = 639;
              r16 = r8;
              r15 = r10;
              r10 = H.spread(r16, r15);
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 42; continue;
            case 629:
              handler = 639;
              block = 42; continue;
            case 634:
              handler = 639;
              block = 42; continue;
            case 639:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 646:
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

  // F14563 · ensureDeviceProfilesLoaded
  function make14563(env) {
    return H.capture(function ensureDeviceProfilesLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = r3[10];
      if (!(r0)) {
        r1 = r3[11];
        if (!(r1)) {
          r2 = r3[2];
          r4 = r2.default;
          r0 = void 0;
          r2 = make25288(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[11] = r2;
          return r2;
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F14564 · getDeviceProfiles
  function make14564(env) {
    return H.capture(function getDeviceProfiles() {
      return env[9];
    }, env);
  }

  // F14565 · getDeviceProfile
  function make14565(env) {
    return H.capture(function getDeviceProfile(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[9];
      const get_find = value.find;
      const value2 = make25289(scope);
      return Reflect.apply(get_find, value, [value2]);
    }, env);
  }

  // F14566 · persist
  function make14566(env) {
    return H.capture(function persist() {
      const scope = H.scope(env);
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = env[7];
      const value2 = Reflect.apply(get_stringify, global_JSON, [value]);
      scope[0] = value2;
      const value3 = env[12];
      const get_catch = value3.catch;
      const value4 = make25290(void 0);
      const value5 = Reflect.apply(get_catch, value3, [value4]);
      const get_then = value5.then;
      const value6 = make25291(scope);
      const value7 = Reflect.apply(get_then, value5, [value6]);
      env[12] = value7;
      return value7;
    }, env);
  }

  // F14567 · persistNotes
  function make14567(env) {
    return H.capture(function persistNotes() {
      const scope = H.scope(env);
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = env[8];
      const value2 = Reflect.apply(get_stringify, global_JSON, [value]);
      scope[0] = value2;
      const value3 = env[12];
      const get_catch = value3.catch;
      const value4 = make25292(void 0);
      const value5 = Reflect.apply(get_catch, value3, [value4]);
      const get_then = value5.then;
      const value6 = make25293(scope);
      const value7 = Reflect.apply(get_then, value5, [value6]);
      env[12] = value7;
      return value7;
    }, env);
  }

  // F14568 · upsertDeviceProfile
  function make14568(env) {
    return H.capture(function upsertDeviceProfile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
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

  // F14569 · _upsertDeviceProfile
  function make14569(env) {
    return H.capture(function _upsertDeviceProfile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25294(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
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

  // F14570 · overwriteDeviceProfile
  function make14570(env) {
    return H.capture(function overwriteDeviceProfile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F14571 · _overwriteDeviceProfile
  function make14571(env) {
    return H.capture(function _overwriteDeviceProfile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25295(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F14572 · deleteDeviceProfile
  function make14572(env) {
    return H.capture(function deleteDeviceProfile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F14573 · _deleteDeviceProfile
  function make14573(env) {
    return H.capture(function _deleteDeviceProfile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25296(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F14574 · pruneDeviceProfiles
  function make14574(env) {
    return H.capture(function pruneDeviceProfiles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F14575 · _pruneDeviceProfiles
  function make14575(env) {
    return H.capture(function _pruneDeviceProfiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25297(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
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

  // F14576 · clearDeviceProfiles
  function make14576(env) {
    return H.capture(function clearDeviceProfiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[27];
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

  // F14577 · _clearDeviceProfiles
  function make14577(env) {
    return H.capture(function _clearDeviceProfiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25298(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[27] = r2;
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

  // F14578 · setLocalNote
  function make14578(env) {
    return H.capture(function setLocalNote(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[28];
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

  // F14579 · _setLocalNote
  function make14579(env) {
    return H.capture(function _setLocalNote() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25299(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[28] = r2;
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

  // F14580 · useDeviceProfile
  function make14580(env) {
    return H.capture(function useDeviceProfile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r5 = r2[0];
      r4 = r2[1];
      r4 = r4[4];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.c;
      r0 = 2;
      r5 = Reflect.apply(r4, r1, [r0]);
      r4 = r5[0];
      if (!(!(r4 === r6))) {
        r4 = r5[1];
      } else {
        r3 = make25300(r3);
        r0 = 0;
        r5[r0] = r6;
        r0 = 1;
        r5[r0] = r3;
        r4 = r3;
      }
      r3 = r2[4];
      r3 = r3.useSyncExternalStore;
      r2 = r2[14];
      r2 = Reflect.apply(r3, r1, [r2, r4, r4]);
      return r2;
    }, env);
  }

  // F14581 · useDeviceProfiles
  function make14581(env) {
    return H.capture(function useDeviceProfiles() {
      const value = env[4];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[14];
      const value3 = env[20];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F25284
  function make25284(env) {
    return H.capture(function fn25284() {
      const get_p = env.p;
      const value = get_p[13];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25285
  function make25285(env) {
    return H.capture(function fn25285(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r2 = r1[8];
      r1 = r4.deviceId;
      r3 = r2[r1];
      r0 = void 0;
      r1 = r4;
      if (!(r3 === r0)) {
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        H.own(r2, "note", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F25286
  function make25286(env) {
    return H.capture(function fn25286(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F25287
  function make25287(env) {
    return H.capture(function fn25287(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F25288
  function make25288(env) {
    return H.capture(function fn25288() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make33093(scope));
    }, env);
  }

  // F25289
  function make25289(env) {
    return H.capture(function fn25289(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F25290
  function make25290(env) {
    return H.capture(function fn25290() {
      return void 0;
    }, env);
  }

  // F25291
  function make25291(env) {
    return H.capture(function fn25291() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = get_p[5];
      const value3 = env[0];
      return Reflect.apply(get_setItem, get_default, [value2, value3]);
    }, env);
  }

  // F25292
  function make25292(env) {
    return H.capture(function fn25292() {
      return void 0;
    }, env);
  }

  // F25293
  function make25293(env) {
    return H.capture(function fn25293() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = get_p[6];
      const value3 = env[0];
      return Reflect.apply(get_setItem, get_default, [value2, value3]);
    }, env);
  }

  // F25294
  function make25294(env) {
    return H.capture(function fn25294(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make33094(scope));
    }, env);
  }

  // F25295
  function make25295(env) {
    return H.capture(function fn25295(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make33095(scope));
    }, env);
  }

  // F25296
  function make25296(env) {
    return H.capture(function fn25296(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33096(scope));
    }, env);
  }

  // F25297
  function make25297(env) {
    return H.capture(function fn25297(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33097(scope));
    }, env);
  }

  // F25298
  function make25298(env) {
    return H.capture(function fn25298() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33098(scope));
    }, env);
  }

  // F25299
  function make25299(env) {
    return H.capture(function fn25299(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make33099(scope));
    }, env);
  }

  // F25300 · t0
  function make25300(env) {
    return H.capture(function t0() {
      const value = env[0];
      const scope = H.scope(null);
      scope[0] = value;
      const get_p = env.p;
      const value2 = get_p[9];
      const get_find = value2.find;
      const value3 = make25289(scope);
      return Reflect.apply(get_find, value2, [value3]);
    }, env);
  }

  // F33093 · ?anon_0_
  function make33093(env) {
    return H.capture(function fn33093() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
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
              if (r0 === r4) { block = 698; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = globalThis;
              r9 = true;
              r8 = null;
              if (r14 === r7) { block = 664; continue; }
            case 55:
              handler = 616;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r13 === r14) { block = 448; continue; }
              if (r5 === r14) { block = 415; continue; }
              if (r4 === r14) { block = 368; continue; }
              if (r3 === r5) { block = 359; continue; }
              if (r3 === r4) { block = 316; continue; }
              r1[0] = r0;
              r14 = r0;
              r16 = H.begin(r14);
              r1[0] = r14;
              r1[1] = r11;
              r15 = r16;
              step = H.next(r15); if (step) { r14 = step.value; } else { r15 = r14 = void 0; };
              r18 = r15;
              r15 = r18 === r11;
              if (r15) { block = 140; continue; }
              r1[1] = r14;
            case 140:
              handler = 616;
              r16 = r1[2];
              r14 = r1[1];
              r16[0] = r14;
              r1[1] = r11;
              r14 = r18;
              if (r15) { block = 196; continue; }
              r17 = r1[0];
              r16 = r18;
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r17 = r16 === r11;
              r15 = r17;
              r14 = r16;
              if (r17) { block = 196; continue; }
              r1[1] = r18;
              r15 = r17;
              r14 = r16;
            case 196:
              handler = 616;
              r17 = r1[2];
              r16 = r1[1];
              r17[1] = r16;
              if (r15) { block = 214; continue; }
              H.close(r14, false);
            case 214:
              handler = 616;
              r14 = r1[2];
              r15 = r14[0];
              if (!r15) { block = 262; continue; }
              r15 = r1[3];
              r16 = r15[18];
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r14 = r14[0];
              r14 = Reflect.apply(r17, r18, [r14]);
              r14 = Reflect.apply(r16, r11, [r14]);
              r15[7] = r14;
            case 262:
              handler = 616;
              r14 = r1[2];
              r15 = r14[1];
              if (!r15) { block = 310; continue; }
              r15 = r1[3];
              r16 = r15[17];
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r14 = r14[1];
              r14 = Reflect.apply(r17, r18, [r14]);
              r14 = Reflect.apply(r16, r11, [r14]);
              r15[8] = r14;
            case 310:
              handler = 616;
              r1[5] = r5;
              block = 372; continue;
            case 316:
              handler = 616;
              r1[5] = r13;
              r14 = r1[3];
              r15 = r14[16];
              r15 = Reflect.apply(r15, r11, []);
              r14[10] = r9;
              r14[11] = r8;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 359:
              handler = 616;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 368:
              handler = 616;
              r1[5] = r5;
            case 372:
              handler = 616;
              r1[5] = r13;
              r14 = r1[3];
              r15 = r14[16];
              r15 = Reflect.apply(r15, r11, []);
              r14[10] = r9;
              r14[11] = r8;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 415:
              handler = 616;
              r15 = r1[3];
              r14 = r1[4];
              r6 = r14;
              r1[5] = r13;
              r16 = r15[16];
              r16 = Reflect.apply(r16, r11, []);
              r15[10] = r9;
              r15[11] = r8;
              throw r14;
            case 448:
              handler = 616;
              if (r3 === r5) { block = 607; continue; }
              if (r3 === r4) { block = 588; continue; }
              r1[3] = r12;
              r14 = H.scope(null);
              r1[2] = r14;
              r14[0] = r11;
              r14[1] = r11;
              r1[5] = r4;
              r16 = H.globalValue("Promise");
              r15 = r16.all;
              r17 = r12[3];
              r19 = r17.default;
              r18 = r19.getItem;
              r14 = r12[5];
              r18 = Reflect.apply(r18, r19, [r14]);
              r14 = [];
              r14[0] = r18;
              r19 = r17.default;
              r18 = r19.getItem;
              r17 = r12[6];
              r17 = Reflect.apply(r18, r19, [r17]);
              r14[1] = r17;
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 588:
              handler = 616;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 607:
              handler = 616;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 616:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r13 === r14) { block = 655; continue; }
              if (r5 === r14) { block = 646; continue; }
              r1[6] = r4;
              block = 55; continue;
            case 646:
              handler = -1;
              r1[6] = r5;
              block = 55; continue;
            case 655:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 664:
              handler = -1;
              if (r3 === r5) { block = 696; continue; }
              if (r3 === r4) { block = 684; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 684:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 696:
              handler = -1;
              throw r0;
            case 698:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33094 · ?anon_0_
  function make33094(env) {
    return H.capture(function fn33094(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 784; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r5 = 1;
              r9 = "note";
              r8 = "";
              if (r6 === r7) { block = 750; continue; }
            case 57:
              handler = 722;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r12 === r6) { block = 609; continue; }
              if (r5 === r6) { block = 152; continue; }
              if (r4 === r6) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[4] = r12;
              block = 133; continue;
            case 97:
              handler = 722;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 120:
              handler = 722;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 129:
              handler = 722;
              r1[4] = r12;
            case 133:
              handler = 722;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 152:
              handler = 722;
              if (r3 === r5) { block = 600; continue; }
              if (r3 === r4) { block = 581; continue; }
              r6 = r1[2];
              r13 = r1[3];
              r15 = r13[7];
              r14 = r15.findIndex;
              r13 = make37086(r6);
              r13 = Reflect.apply(r14, r15, [r13]);
              r6[1] = r13;
              r6 = r6[1];
              if (r6 >= r12) { block = 269; continue; }
              r14 = r1[2];
              r13 = r1[3];
              r1[1] = r12;
              r18 = r13[7];
              r6 = [];
              r19 = r6;
              r17 = 0;
              r15 = H.append(r19, r18, r17);
              r1[1] = r15;
              r14 = r14[0];
              H.own(r6, r15, r14, true);
              r14 = r1[1];
              r14 = r14 + r5;
              r1[1] = r14;
              r13[7] = r6;
              block = 518; continue;
            case 269:
              handler = 722;
              r6 = r1[2];
              r13 = r1[3];
              r14 = r13[7];
              r13 = r6[1];
              r13 = r14[r13];
              r6[2] = r13;
              r6 = r6[0];
              r6 = r6.note;
              r13 = typeof r6 === "string";
              if (!(typeof r6 === "string")) { block = 343; continue; }
              r6 = r1[2];
              r6 = r6[0];
              r14 = r6.note;
              r6 = r14.trim;
              r6 = Reflect.apply(r6, r14, []);
              r13 = r6 !== r8;
            case 343:
              handler = 722;
              r6 = r1[2];
              r6[3] = r13;
              r13 = {};
              r18 = r6[2];
              r19 = r13;
              r14 = H.spread(r19, r18);
              r18 = r6[0];
              r19 = r13;
              r14 = H.spread(r19, r18);
              r14 = r6[0];
              r14 = r14.deviceId;
              H.own(r13, "deviceId", r14);
              r6[4] = r13;
              r6 = r6[3];
              if (r6) { block = 445; continue; }
              r6 = r1[2];
              r6 = r6[2];
              r6 = r6.note;
              if (r6 === r10) { block = 445; continue; }
              r6 = r1[2];
              r13 = r6[4];
              r6 = r6[2];
              r6 = r6.note;
              r13.note = r6;
              block = 465; continue;
            case 445:
              handler = 722;
              r6 = r1[2];
              r13 = r6[3];
              if (r13) { block = 465; continue; }
              r6 = r6[4];
              r6 = delete r6[r9];
            case 465:
              handler = 722;
              r6 = r1[2];
              r13 = r1[3];
              r18 = r13[7];
              r14 = [];
              r19 = r14;
              r17 = 0;
              r15 = H.append(r19, r18, r17);
              r6[5] = r14;
              r16 = r6[5];
              r15 = r6[1];
              r14 = r6[4];
              r16[r15] = r14;
              r6 = r6[5];
              r13[7] = r6;
            case 518:
              handler = 722;
              r6 = r1[3];
              r13 = r6[16];
              r13 = Reflect.apply(r13, r10, []);
              r6 = r6[15];
              r6 = Reflect.apply(r6, r10, []);
              r6 = r1[3];
              r1[4] = r5;
              r6 = r6[21];
              r13 = Reflect.apply(r6, r10, []);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 581:
              handler = 722;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 600:
              handler = 722;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 609:
              handler = 722;
              if (r3 === r5) { block = 713; continue; }
              if (r3 === r4) { block = 694; continue; }
              r1[3] = r11;
              r6 = H.scope(null);
              r1[2] = r6;
              r13 = r1[0];
              r6[0] = r13;
              r6[1] = r10;
              r6[2] = r10;
              r6[3] = r10;
              r6[4] = r10;
              r6[5] = r10;
              r6 = r11[19];
              r13 = Reflect.apply(r6, r10, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 694:
              handler = 722;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 713:
              handler = 722;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 722:
              handler = -1;
              r6 = caught;
              r13 = r1[4];
              if (r12 === r13) { block = 741; continue; }
              r1[5] = r4;
              block = 57; continue;
            case 741:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 750:
              handler = -1;
              if (r3 === r5) { block = 782; continue; }
              if (r3 === r4) { block = 770; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 770:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 782:
              handler = -1;
              throw r0;
            case 784:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F33095 · ?anon_0_
  function make33095(env) {
    return H.capture(function fn33095(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 639; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              r5 = 1;
              if (r6 === r7) { block = 605; continue; }
            case 49:
              handler = 577;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r10 === r6) { block = 476; continue; }
              if (r5 === r6) { block = 144; continue; }
              if (r4 === r6) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 89; continue; }
              r1[5] = r10;
              block = 125; continue;
            case 89:
              handler = 577;
              r1[5] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 112:
              handler = 577;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 121:
              handler = 577;
              r1[5] = r10;
            case 125:
              handler = 577;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 144:
              handler = 577;
              if (r3 === r5) { block = 467; continue; }
              if (r3 === r4) { block = 448; continue; }
              r6 = r1[3];
              r11 = r1[4];
              r12 = r6[0];
              r12 = r12.deviceId;
              r6[1] = r12;
              r13 = r11[7];
              r12 = r13.findIndex;
              r11 = make37087(r6);
              r11 = Reflect.apply(r12, r13, [r11]);
              r6[2] = r11;
              r6 = r6[2];
              if (r6 >= r10) { block = 270; continue; }
              r11 = r1[3];
              r6 = r1[4];
              r1[1] = r10;
              r17 = r6[7];
              r6 = [];
              r18 = r6;
              r16 = 0;
              r12 = H.append(r18, r17, r16);
              r1[1] = r12;
              r11 = r11[0];
              H.own(r6, r12, r11, true);
              r11 = r1[1];
              r11 = r11 + r5;
              r1[1] = r11;
              r11 = r6;
              block = 381; continue;
            case 270:
              handler = 577;
              r12 = r1[3];
              r13 = r1[4];
              r1[2] = r10;
              r15 = r13[7];
              r14 = r15.slice;
              r6 = r12[2];
              r17 = Reflect.apply(r14, r15, [r10, r6]);
              r6 = [];
              r16 = r1[2];
              r18 = r6;
              r15 = H.append(r18, r17, r16);
              r1[2] = r15;
              r14 = r12[0];
              H.own(r6, r15, r14, true);
              r14 = r1[2];
              r14 = r14 + r5;
              r1[2] = r14;
              r14 = r13[7];
              r13 = r14.slice;
              r12 = r12[2];
              r12 = r12 + r5;
              r17 = Reflect.apply(r13, r14, [r12]);
              r16 = r1[2];
              r18 = r6;
              r12 = H.append(r18, r17, r16);
              r1[2] = r12;
              r11 = r6;
            case 381:
              handler = 577;
              r6 = r1[4];
              r6[7] = r11;
              r11 = r6[16];
              r11 = Reflect.apply(r11, r8, []);
              r6 = r6[15];
              r6 = Reflect.apply(r6, r8, []);
              r6 = r1[4];
              r1[5] = r5;
              r6 = r6[21];
              r11 = Reflect.apply(r6, r8, []);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 448:
              handler = 577;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 467:
              handler = 577;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 476:
              handler = 577;
              if (r3 === r5) { block = 568; continue; }
              if (r3 === r4) { block = 549; continue; }
              r1[4] = r9;
              r6 = H.scope(null);
              r1[3] = r6;
              r11 = r1[0];
              r6[0] = r11;
              r6[1] = r8;
              r6[2] = r8;
              r6 = r9[19];
              r11 = Reflect.apply(r6, r8, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 549:
              handler = 577;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 568:
              handler = 577;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 577:
              handler = -1;
              r6 = caught;
              r11 = r1[5];
              if (r10 === r11) { block = 596; continue; }
              r1[6] = r4;
              block = 49; continue;
            case 596:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 605:
              handler = -1;
              if (r3 === r5) { block = 637; continue; }
              if (r3 === r4) { block = 625; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 625:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 637:
              handler = -1;
              throw r0;
            case 639:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F33096 · ?anon_0_
  function make33096(env) {
    return H.capture(function fn33096(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 592; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r5 = 1;
              r8 = 4;
              if (r6 === r7) { block = 558; continue; }
            case 52:
              handler = 530;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 433; continue; }
              if (r5 === r6) { block = 236; continue; }
              if (r4 === r6) { block = 213; continue; }
              if (r7 === r6) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 102; continue; }
              r1[3] = r11;
              block = 217; continue;
            case 102:
              handler = 530;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 125:
              handler = 530;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 134:
              handler = 530;
              if (r3 === r5) { block = 204; continue; }
              if (r3 === r4) { block = 181; continue; }
              r6 = r1[2];
              r6 = r6[22];
              r12 = Reflect.apply(r6, r9, []);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 181:
              handler = 530;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 204:
              handler = 530;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 213:
              handler = 530;
              r1[3] = r11;
            case 217:
              handler = 530;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 236:
              handler = 530;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 405; continue; }
              r12 = r1[1];
              r6 = r1[2];
              r15 = r6[7];
              r14 = r15.filter;
              r13 = make37088(r12);
              r13 = Reflect.apply(r14, r15, [r13]);
              r6[7] = r13;
              r12 = r12[0];
              r6 = r6[8];
              r6 = r12 in r6;
              if (!r6) { block = 342; continue; }
              r6 = r1[1];
              r12 = r1[2];
              r13 = {};
              r16 = r12[8];
              r17 = r13;
              r14 = H.spread(r17, r16);
              r6[1] = r13;
              r14 = r6[1];
              r13 = r6[0];
              r13 = delete r14[r13];
              r6 = r6[1];
              r12[8] = r6;
            case 342:
              handler = 530;
              r6 = r1[2];
              r12 = r6[16];
              r12 = Reflect.apply(r12, r9, []);
              r6 = r6[15];
              r6 = Reflect.apply(r6, r9, []);
              r6 = r1[2];
              r1[3] = r5;
              r6 = r6[21];
              r12 = Reflect.apply(r6, r9, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 405:
              handler = 530;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 424:
              handler = 530;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 433:
              handler = 530;
              if (r3 === r5) { block = 521; continue; }
              if (r3 === r4) { block = 502; continue; }
              r1[2] = r10;
              r6 = H.scope(null);
              r1[1] = r6;
              r12 = r1[0];
              r6[0] = r12;
              r6[1] = r9;
              r6 = r10[19];
              r12 = Reflect.apply(r6, r9, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 502:
              handler = 530;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 521:
              handler = 530;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 530:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 549; continue; }
              r1[4] = r4;
              block = 52; continue;
            case 549:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 558:
              handler = -1;
              if (r3 === r5) { block = 590; continue; }
              if (r3 === r4) { block = 578; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 578:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 590:
              handler = -1;
              throw r0;
            case 592:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33097 · ?anon_0_
  function make33097(env) {
    return H.capture(function fn33097(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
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
              if (r0 === r4) { block = 858; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r10 = 4;
              r9 = globalThis;
              r8 = 5;
              if (r14 === r7) { block = 824; continue; }
            case 57:
              handler = 776;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 636; continue; }
              if (r5 === r14) { block = 268; continue; }
              if (r4 === r14) { block = 248; continue; }
              if (r7 === r14) { block = 225; continue; }
              if (r10 === r14) { block = 146; continue; }
              if (r3 === r5) { block = 137; continue; }
              if (r3 === r4) { block = 114; continue; }
              r1[6] = r13;
              block = 229; continue;
            case 114:
              handler = 776;
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 137:
              handler = 776;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 146:
              handler = 776;
              if (r3 === r5) { block = 216; continue; }
              if (r3 === r4) { block = 193; continue; }
              r14 = r1[4];
              r14 = r14[22];
              r15 = Reflect.apply(r14, r12, []);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 193:
              handler = 776;
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 216:
              handler = 776;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 225:
              handler = 776;
              r1[6] = r13;
            case 229:
              handler = 776;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 248:
              handler = 776;
              r14 = r1[5];
              r6 = r14;
              r1[6] = r13;
              r15 = r1[1];
              H.close(r15, true);
              throw r14;
            case 268:
              handler = 776;
              if (r3 === r5) { block = 627; continue; }
              if (r3 === r4) { block = 608; continue; }
              r15 = r1[3];
              r14 = r1[4];
              r18 = H.globalValue("Set");
              r20 = r15[0];
              r17 = void 0;
              r21 = r17;
              r16 = Reflect.construct(r18, [r20]);
              r16 = H.isObject(r16) ? r16 : r17;
              r15[1] = r16;
              r18 = r14[7];
              r17 = r18.filter;
              r16 = make37089(r15);
              r16 = Reflect.apply(r17, r18, [r16]);
              r15[2] = r16;
              r15 = r15[2];
              r15 = r15.length;
              r14 = r14[7];
              r14 = r14.length;
              if (r15 === r14) { block = 589; continue; }
              r15 = r1[3];
              r14 = r1[4];
              r15 = r15[2];
              r14[7] = r15;
              r16 = H.globalValue("Object");
              r15 = r16.keys;
              r14 = r14[8];
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[2] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[2] = r15;
              r1[1] = r14;
            case 421:
              handler = 776;
              r15 = r1[2];
              r14 = r1[1];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[1] = r14;
              if (r14 === r12) { block = 526; continue; }
              r14 = r1[3];
              r1[6] = r5;
              r14[3] = r15;
              r16 = r14[1];
              r15 = r16.has;
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 520; continue; }
              r14 = r1[3];
              r15 = r1[4];
              r16 = {};
              r19 = r15[8];
              r20 = r16;
              r17 = H.spread(r20, r19);
              r14[4] = r16;
              r17 = r14[4];
              r16 = r14[3];
              r16 = delete r17[r16];
              r14 = r14[4];
              r15[8] = r14;
            case 520:
              handler = 776;
              r1[6] = r13;
              block = 421; continue;
            case 526:
              handler = 776;
              r14 = r1[4];
              r15 = r14[16];
              r15 = Reflect.apply(r15, r12, []);
              r14 = r14[15];
              r14 = Reflect.apply(r14, r12, []);
              r14 = r1[4];
              r1[6] = r4;
              r14 = r14[21];
              r15 = Reflect.apply(r14, r12, []);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 589:
              handler = 776;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 608:
              handler = 776;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 627:
              handler = 776;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 636:
              handler = 776;
              if (r3 === r5) { block = 767; continue; }
              if (r3 === r4) { block = 748; continue; }
              r1[4] = r11;
              r15 = H.scope(null);
              r1[3] = r15;
              r14 = r1[0];
              r15[0] = r14;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r15[4] = r12;
              r14 = r14.length;
              if (r14 === r13) { block = 729; continue; }
              r14 = r11[19];
              r15 = Reflect.apply(r14, r12, []);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 729:
              handler = 776;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 748:
              handler = 776;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 767:
              handler = 776;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 776:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 815; continue; }
              if (r5 === r14) { block = 806; continue; }
              r1[7] = r7;
              block = 57; continue;
            case 806:
              handler = -1;
              r1[7] = r4;
              block = 57; continue;
            case 815:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 824:
              handler = -1;
              if (r3 === r5) { block = 856; continue; }
              if (r3 === r4) { block = 844; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 844:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 856:
              handler = -1;
              throw r0;
            case 858:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33098 · ?anon_0_
  function make33098(env) {
    return H.capture(function fn33098() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 486; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r5 = 1;
              r8 = 4;
              if (r6 === r7) { block = 452; continue; }
            case 52:
              handler = 424;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 349; continue; }
              if (r5 === r6) { block = 236; continue; }
              if (r4 === r6) { block = 213; continue; }
              if (r7 === r6) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 102; continue; }
              r1[2] = r11;
              block = 217; continue;
            case 102:
              handler = 424;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 125:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 134:
              handler = 424;
              if (r3 === r5) { block = 204; continue; }
              if (r3 === r4) { block = 181; continue; }
              r6 = r1[0];
              r6 = r6[22];
              r12 = Reflect.apply(r6, r9, []);
              r1[1] = r8;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 181:
              handler = 424;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 204:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 213:
              handler = 424;
              r1[2] = r11;
            case 217:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 236:
              handler = 424;
              if (r3 === r5) { block = 340; continue; }
              if (r3 === r4) { block = 321; continue; }
              r6 = r1[0];
              r12 = [];
              r6[7] = r12;
              r12 = {};
              r6[8] = r12;
              r12 = r6[16];
              r12 = Reflect.apply(r12, r9, []);
              r6 = r6[15];
              r6 = Reflect.apply(r6, r9, []);
              r6 = r1[0];
              r1[2] = r5;
              r6 = r6[21];
              r12 = Reflect.apply(r6, r9, []);
              r1[1] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 321:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 340:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 349:
              handler = 424;
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 396; continue; }
              r1[0] = r10;
              r6 = r10[19];
              r12 = Reflect.apply(r6, r9, []);
              r1[1] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 396:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 415:
              handler = 424;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 424:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 443; continue; }
              r1[1] = r4;
              block = 52; continue;
            case 443:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 452:
              handler = -1;
              if (r3 === r5) { block = 484; continue; }
              if (r3 === r4) { block = 472; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 472:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 484:
              handler = -1;
              throw r0;
            case 486:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33099 · ?anon_0_
  function make33099(env) {
    return H.capture(function fn33099(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 452; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              r5 = 1;
              if (r6 === r7) { block = 418; continue; }
            case 49:
              handler = 390;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r10 === r6) { block = 289; continue; }
              if (r5 === r6) { block = 144; continue; }
              if (r4 === r6) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 89; continue; }
              r1[4] = r10;
              block = 125; continue;
            case 89:
              handler = 390;
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 112:
              handler = 390;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 121:
              handler = 390;
              r1[4] = r10;
            case 125:
              handler = 390;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 144:
              handler = 390;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 261; continue; }
              r12 = r1[2];
              r6 = r1[3];
              r11 = {};
              r15 = r6[8];
              r16 = r11;
              r13 = H.spread(r16, r15);
              r13 = r12[0];
              r14 = r12[1];
              r12 = r14.trim;
              r12 = Reflect.apply(r12, r14, []);
              H.own(r11, r13, r12, true);
              r6[8] = r11;
              r11 = r6[16];
              r11 = Reflect.apply(r11, r8, []);
              r6 = r6[15];
              r6 = Reflect.apply(r6, r8, []);
              r6 = r1[3];
              r1[4] = r5;
              r6 = r6[22];
              r11 = Reflect.apply(r6, r8, []);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 261:
              handler = 390;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 280:
              handler = 390;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 289:
              handler = 390;
              if (r3 === r5) { block = 381; continue; }
              if (r3 === r4) { block = 362; continue; }
              r1[3] = r9;
              r11 = H.scope(null);
              r1[2] = r11;
              r6 = r1[0];
              r11[0] = r6;
              r6 = r1[1];
              r11[1] = r6;
              r6 = r9[19];
              r11 = Reflect.apply(r6, r8, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 362:
              handler = 390;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 381:
              handler = 390;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 390:
              handler = -1;
              r6 = caught;
              r11 = r1[4];
              if (r10 === r11) { block = 409; continue; }
              r1[5] = r4;
              block = 49; continue;
            case 409:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 418:
              handler = -1;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 438; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 438:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 450:
              handler = -1;
              throw r0;
            case 452:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37086
  function make37086(env) {
    return H.capture(function fn37086(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      const get_deviceId2 = value.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  // F37087
  function make37087(env) {
    return H.capture(function fn37087(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[1];
      return get_deviceId === value;
    }, env);
  }

  // F37088
  function make37088(env) {
    return H.capture(function fn37088(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId !== value;
    }, env);
  }

  // F37089
  function make37089(env) {
    return H.capture(function fn37089(arg1) {
      const value = env[1];
      const get_has = value.has;
      const get_deviceId = arg1.deviceId;
      return Reflect.apply(get_has, value, [get_deviceId]);
    }, env);
  }

  return make2075(void 0);
};
