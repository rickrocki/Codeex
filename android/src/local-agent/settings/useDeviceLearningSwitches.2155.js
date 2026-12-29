// Metro 2155 · useDeviceLearningSwitches
module.exports = function(H) {
  // F2156
  function make2156(env) {
    return H.capture(function module2155(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make15152(scope);
      scope[6] = make15153(scope);
      scope[7] = make15154(void 0);
      scope[8] = make15155(void 0);
      const fn_pullDeviceProfile = make15156(scope);
      scope[9] = fn_pullDeviceProfile;
      scope[10] = make15157(scope);
      scope[11] = make15159(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.pullDeviceProfile = fn_pullDeviceProfile;
      exports.useDeviceLearningSwitches = make15158(scope);
      exports.useDeviceProfileSync = make15161(scope);
      exports.useStaleProfilePrune = make15160(scope);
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
      const value6 = {passiveEnabled: true, modelEnabled: false};
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F15152 · apiForDevice
  function make15152(env) {
    return H.capture(function apiForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.getDeviceApis;
      r3 = Reflect.apply(r1, r0, []);
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r2 = arg1;
      if (!(r2)) {
        r1 = r3.values;
        r4 = Reflect.apply(r1, r3, []);
        r1 = r4.next;
        r4 = Reflect.apply(r1, r4, []);
        r5 = r4.done;
        r1 = null;
        if (!(r5)) {
          r1 = r4.value;
        }
        return r1;
      }
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r2]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F15153 · deviceIdOfApi
  function make15153(env) {
    return H.capture(function deviceIdOfApi(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = arg1;
              r3 = void 0;
              r0 = void 0;
              r5 = void 0;
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[3];
              r1 = Reflect.apply(r2, r3, [r1]);
              r1 = r1.getDeviceApis;
              r6 = Reflect.apply(r1, r3, []);
              if (r6) { block = 46; continue; }
              r1 = null;
              return r1;
            case 46:
              handler = -1;
              r2 = r6;
              r1 = H.begin(r2);
            case 52:
              handler = -1;
              r6 = r2;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r6 = r1;
              if (r6 === r3) { block = 160; continue; }
              handler = 153;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r3;
              r8 = void 0;
              if (r7) { block = 94; continue; }
              r8 = r10;
            case 94:
              handler = 153;
              r0 = r8;
              r8 = void 0;
              if (r7) { block = 127; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r3;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 127; continue; }
              r8 = r10;
              r7 = r9;
            case 127:
              handler = 153;
              r5 = r8;
              if (r7) { block = 136; continue; }
              H.close(r6, false);
            case 136:
              handler = 153;
              r6 = r5;
              if (r6 === r4) { block = 145; continue; }
              block = 52; continue;
            case 145:
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 153:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 160:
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

  // F15154 · normalizeSwitches
  function make15154(env) {
    return H.capture(function normalizeSwitches(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r1 = r2.ok;
          r0 = false;
          if (!(r1 === r0)) {
            r1 = r2.passiveEnabled;
            if (!(!(typeof r1 === "boolean"))) {
              r1 = r2.modelEnabled;
              if (!(!(typeof r1 === "boolean"))) {
                r1 = {passiveEnabled: null, modelEnabled: null};
                r3 = r2.passiveEnabled;
                r1.passiveEnabled = r3;
                r2 = r2.modelEnabled;
                r1.modelEnabled = r2;
                return r1;
              }
            }
            r0 = null;
            return r0;
          }
          r0 = null;
          return r0;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F15155 · normalizeProfile
  function make15155(env) {
    return H.capture(function normalizeProfile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 314; continue; }
            if (!(typeof r2 === "object")) { block = 314; continue; }
            r3 = arg2;
            r1 = {deviceId: null, updatedAt: null};
            r1.deviceId = r3;
            r3 = r2.updatedAt;
            if (!(typeof r3 === "number")) { block = 71; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isFinite;
            r3 = r2.updatedAt;
            r3 = Reflect.apply(r4, r5, [r3]);
            if (r3) { block = 90; continue; }
          case 71:
            r3 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r3 = Reflect.apply(r3, r4, []);
            block = 96; continue;
          case 90:
            r3 = r2.updatedAt;
          case 96:
            r1.updatedAt = r3;
            r3 = r2.name;
            if (!(typeof r3 === "string")) { block = 124; continue; }
            r3 = r2.name;
            r1.name = r3;
          case 124:
            r3 = r2.platform;
            if (!(typeof r3 === "string")) { block = 150; continue; }
            r3 = r2.platform;
            r1.platform = r3;
          case 150:
            r3 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r4 = r2.workspaces;
            r4 = Reflect.apply(r5, r6, [r4]);
            if (!r4) { block = 206; continue; }
            r6 = r2.workspaces;
            r5 = r6.filter;
            r0 = void 0;
            r4 = make25720(r0);
            r4 = Reflect.apply(r5, r6, [r4]);
            r1.workspaces = r4;
          case 206:
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r3 = r2.recentTitles;
            r3 = Reflect.apply(r4, r5, [r3]);
            if (!r3) { block = 260; continue; }
            r5 = r2.recentTitles;
            r4 = r5.filter;
            r0 = void 0;
            r3 = make25721(r0);
            r3 = Reflect.apply(r4, r5, [r3]);
            r1.recentTitles = r3;
          case 260:
            r3 = r2.note;
            if (!(typeof r3 === "string")) { block = 286; continue; }
            r3 = r2.note;
            r1.note = r3;
          case 286:
            r3 = r2.revision;
            if (!(typeof r3 === "string")) { block = 312; continue; }
            r2 = r2.revision;
            r1.revision = r2;
          case 312:
            return r1;
          case 314:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F15156 · pullDeviceProfile
  function make15156(env) {
    return H.capture(function pullDeviceProfile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F15157 · _pullDeviceProfile
  function make15157(env) {
    return H.capture(function _pullDeviceProfile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25722(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F15158 · useDeviceLearningSwitches
  function make15158(env) {
    return H.capture(function useDeviceLearningSwitches(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r4 = H.scope(env);
            r5 = arg1;
            r4[0] = r5;
            r7 = r9[0];
            r6 = r9[1];
            r6 = r6[5];
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r6.c;
            r0 = 8;
            r6 = Reflect.apply(r6, r2, [r0]);
            r7 = r9[3];
            r10 = r7.useState;
            r8 = r9[4];
            r8 = Reflect.apply(r10, r2, [r8]);
            r12 = r8;
            r10 = H.begin(r12);
            r8 = r12;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r8 = r10;
            r1 = r8 === r2;
            r8 = void 0;
            if (r1) { block = 91; continue; }
            r8 = r11;
          case 91:
            r11 = void 0;
            if (r1) { block = 121; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r3 = r13 === r2;
            r11 = void 0;
            r1 = r3;
            if (r3) { block = 121; continue; }
            r11 = r12;
            r1 = r3;
          case 121:
            r4[1] = r11;
            if (r1) { block = 131; continue; }
            H.close(r10, false);
          case 131:
            r10 = r6[0];
            if (!(r10 === r5)) { block = 149; continue; }
            r11 = r6[1];
            r10 = r6[2];
            block = 188; continue;
          case 149:
            r12 = make25723(r4);
            r13 = [];
            r13[0] = r5;
            r0 = 0;
            r6[r0] = r5;
            r0 = 1;
            r6[r0] = r12;
            r0 = 2;
            r6[r0] = r13;
            r10 = r13;
            r11 = r12;
          case 188:
            r7 = r7.useEffect;
            r7 = Reflect.apply(r7, r2, [r11, r10]);
            r7 = r6[3];
            if (!(r7 === r5)) { block = 213; continue; }
            r7 = r6[4];
            block = 265; continue;
          case 213:
            r4 = H.scope(r4);
            r9 = r9[2];
            r10 = r9.default;
            r9 = make33370(r4);
            r9 = Reflect.apply(r10, r2, [r9]);
            r4[0] = r9;
            r4 = make33371(r4);
            r0 = 3;
            r6[r0] = r5;
            r0 = 4;
            r6[r0] = r4;
            r7 = r4;
          case 265:
            r4 = r6[5];
            if (!(r4 === r8)) { block = 287; continue; }
            r4 = r6[6];
            if (!(r4 === r7)) { block = 287; continue; }
            r4 = r6[7];
            block = 325; continue;
          case 287:
            r5 = {switches: null, update: null};
            r5.switches = r8;
            r5.update = r7;
            r0 = 5;
            r6[r0] = r8;
            r0 = 6;
            r6[r0] = r7;
            r0 = 7;
            r6[r0] = r5;
            r4 = r5;
          case 325:
            return r4;
        }
      }
    }, env);
  }

  // F15159 · _temp
  function make15159(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F15160 · useStaleProfilePrune
  function make15160(env) {
    return H.capture(function useStaleProfilePrune(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r4 = arg1;
      r5 = r2[0];
      r3 = r2[1];
      r3 = r3[5];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.c;
      r0 = 5;
      r7 = Reflect.apply(r3, r1, [r0]);
      r3 = r7[0];
      if (!(!(r3 === r4))) {
        r8 = r7[1];
      } else {
        r5 = r4.join;
        r3 = "\n";
        r3 = Reflect.apply(r5, r4, [r3]);
        r0 = 0;
        r7[r0] = r4;
        r0 = 1;
        r7[r0] = r3;
        r8 = r3;
      }
      r5 = H.scope(env);
      r5[0] = r8;
      r3 = r7[2];
      if (!(!(r3 === r8))) {
        r4 = r7[3];
        r3 = r7[4];
      } else {
        r5 = make25724(r5);
        r6 = [];
        r6[0] = r8;
        r0 = 2;
        r7[r0] = r8;
        r0 = 3;
        r7[r0] = r5;
        r0 = 4;
        r7[r0] = r6;
        r3 = r6;
        r4 = r5;
      }
      r2 = r2[3];
      r2 = r2.useEffect;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r1;
    }, env);
  }

  // F15161 · useDeviceProfileSync
  function make15161(env) {
    return H.capture(function useDeviceProfileSync(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r4 = arg1;
      r5 = r2[0];
      r3 = r2[1];
      r3 = r3[5];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.c;
      r0 = 5;
      r7 = Reflect.apply(r3, r1, [r0]);
      r3 = r7[0];
      if (!(!(r3 === r4))) {
        r8 = r7[1];
      } else {
        r5 = r4.join;
        r3 = "\n";
        r3 = Reflect.apply(r5, r4, [r3]);
        r0 = 0;
        r7[r0] = r4;
        r0 = 1;
        r7[r0] = r3;
        r8 = r3;
      }
      r5 = H.scope(env);
      r5[0] = r8;
      r3 = r7[2];
      if (!(!(r3 === r8))) {
        r4 = r7[3];
        r3 = r7[4];
      } else {
        r5 = make25725(r5);
        r6 = [];
        r6[0] = r8;
        r0 = 2;
        r7[r0] = r8;
        r0 = 3;
        r7[r0] = r5;
        r0 = 4;
        r7[r0] = r6;
        r3 = r6;
        r4 = r5;
      }
      r2 = r2[3];
      r2 = r2.useEffect;
      r2 = Reflect.apply(r2, r1, [r4, r3]);
      return r1;
    }, env);
  }

  // F25720
  function make25720(env) {
    return H.capture(function fn25720(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F25721
  function make25721(env) {
    return H.capture(function fn25721(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F25722
  function make25722(env) {
    return H.capture(function fn25722(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      const value2 = H.generator(make33367(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F25723 · t0
  function make25723(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(env);
      r1 = true;
      r2[0] = r1;
      r3 = env.p;
      r4 = env;
      r7 = r4[0];
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[3];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.getDeviceApis;
      r6 = Reflect.apply(r4, r1, []);
      r0 = null;
      r5 = null;
      if (r6) {
        if (!(r7)) {
          r4 = r6.values;
          r8 = Reflect.apply(r4, r6, []);
          r4 = r8.next;
          r8 = Reflect.apply(r4, r8, []);
          r9 = r8.done;
          r4 = null;
          if (!(r9)) {
            r4 = r8.value;
          }
          r5 = r4;
        } else {
          r4 = r6.get;
          r4 = Reflect.apply(r4, r6, [r7]);
          if (!(!(r4 == r0))) {
            r4 = null;
          }
          r5 = r4;
        }
      }
      if (!(r5)) {
        return r1;
      }
      r4 = r5.getLearningSwitches;
      r6 = Reflect.apply(r4, r5, []);
      r5 = r6.then;
      r4 = make33368(r2);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.catch;
      r3 = r3[11];
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = make33369(r2);
      return r2;
    }, env);
  }

  // F25724 · t1
  function make25724(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = r2[0];
      if (!(r5)) {
        r3 = [];
      } else {
        r4 = r5.split;
        r2 = "\n";
        r3 = Reflect.apply(r4, r5, [r2]);
      }
      r2 = r3.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[4];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r2 = r2.pruneDeviceProfiles;
        r2 = Reflect.apply(r2, r1, [r3]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25725 · t1
  function make25725(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = r0[0];
              if (r3) { block = 16; continue; }
              r2 = [];
              block = 30; continue;
            case 16:
              handler = -1;
              r1 = r3.split;
              r0 = "\n";
              r2 = Reflect.apply(r1, r3, [r0]);
            case 30:
              handler = -1;
              r1 = env.p;
              r0 = H.scope(r1);
              r0[0] = r2;
              r4 = r2.length;
              r3 = 0;
              if (r4 === r3) { block = 130; continue; }
              r3 = r2;
              r4 = H.begin(r3);
              r2 = void 0;
            case 63:
              handler = -1;
              r5 = r3;
              step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
              r5 = r4;
              if (r5 === r2) { block = 95; continue; }
              handler = 88;
              r5 = r1[9];
              r5 = Reflect.apply(r5, r2, [r6]);
              block = 63; continue;
            case 88:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 95:
              handler = -1;
              r3 = r1[0];
              r1 = r1[1];
              r1 = r1[6];
              r1 = Reflect.apply(r3, r2, [r1]);
              r1 = r1.subscribeDeviceSignal;
              r0 = make33372(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 130:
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

  // F33367 · ?anon_0_
  function make33367(env) {
    return H.capture(function fn33367(arg1) {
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
              if (r0 === r4) { block = 853; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r14 = 0;
              r13 = void 0;
              r5 = 1;
              r12 = false;
              r11 = env.p;
              r10 = 4;
              r9 = null;
              r8 = 5;
              if (r6 === r7) { block = 819; continue; }
            case 59:
              handler = 791;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r14 === r6) { block = 680; continue; }
              if (r5 === r6) { block = 457; continue; }
              if (r4 === r6) { block = 434; continue; }
              if (r7 === r6) { block = 198; continue; }
              if (r10 === r6) { block = 158; continue; }
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 126; continue; }
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 126:
              handler = 791;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 149:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 158:
              handler = 791;
              if (r3 === r5) { block = 189; continue; }
              if (!(r3 === r4)) { block = 212; continue; }
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 189:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 198:
              handler = 791;
              if (r3 === r5) { block = 425; continue; }
              if (r3 === r4) { block = 402; continue; }
            case 212:
              handler = 791;
              r6 = r1[2];
              r6[3] = r0;
              r15 = r6[3];
              if (!r15) { block = 379; continue; }
              r6 = r6[3];
              r6 = r6.ok;
              if (r6 === r12) { block = 379; continue; }
              r6 = r1[2];
              r15 = r1[3];
              r17 = r15[8];
              r15 = r6[3];
              r16 = r15.profile;
              r15 = r6[0];
              r15 = Reflect.apply(r17, r13, [r16, r15]);
              r6[4] = r15;
              r6 = r6[4];
              if (r6) { block = 312; continue; }
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 312:
              handler = 791;
              r6 = r1[2];
              r15 = r1[3];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[4];
              r15 = Reflect.apply(r16, r13, [r15]);
              r15 = r15.overwriteDeviceProfile;
              r6 = r6[4];
              r15 = Reflect.apply(r15, r13, [r6]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 379:
              handler = 791;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 402:
              handler = 791;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 425:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 434:
              handler = 791;
              r1[4] = r14;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 457:
              handler = 791;
              if (r3 === r5) { block = 671; continue; }
              if (r3 === r4) { block = 652; continue; }
              r6 = r1[3];
              r15 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r15, r13, [r6]);
              r6 = r6.getDeviceApis;
              r17 = Reflect.apply(r6, r13, []);
              r15 = r17 == r9;
              r6 = void 0;
              if (r15) { block = 529; continue; }
              r15 = r1[2];
              r16 = r17.get;
              r15 = r15[0];
              r6 = Reflect.apply(r16, r17, [r15]);
            case 529:
              handler = 791;
              r15 = r1[2];
              r15[2] = r6;
              r6 = r15[2];
              if (r6) { block = 563; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 563:
              handler = 791;
              r1[4] = r5;
              r6 = r15[1];
              r15 = r15[2];
              if (r6) { block = 615; continue; }
              r6 = r15.getDeviceProfile;
              r16 = Reflect.apply(r6, r15, []);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 615:
              handler = 791;
              r6 = r15.refreshDeviceProfile;
              r15 = Reflect.apply(r6, r15, []);
              r1[5] = r10;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 652:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 671:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 680:
              handler = 791;
              if (r3 === r5) { block = 782; continue; }
              if (r3 === r4) { block = 763; continue; }
              r1[3] = r11;
              r6 = H.scope(null);
              r1[2] = r6;
              r6[1] = r13;
              r15 = r1[0];
              r6[0] = r15;
              r15 = r1[1];
              if (!(r15 === r13)) { block = 724; continue; }
              r15 = false;
            case 724:
              handler = 791;
              r6[1] = r15;
              r6[2] = r13;
              r6[3] = r13;
              r6[4] = r13;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 763:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 782:
              handler = 791;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 791:
              handler = -1;
              r6 = caught;
              r15 = r1[4];
              if (r14 === r15) { block = 810; continue; }
              r1[5] = r4;
              block = 59; continue;
            case 810:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 819:
              handler = -1;
              if (r3 === r5) { block = 851; continue; }
              if (r3 === r4) { block = 839; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 839:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 851:
              handler = -1;
              throw r0;
            case 853:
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

  // F33368
  function make33368(env) {
    return H.capture(function fn33368(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r3 = null;
      if (r4) {
        r3 = null;
        if (!(!(typeof r4 === "object"))) {
          r2 = r4.ok;
          r1 = false;
          r3 = null;
          if (!(r2 === r1)) {
            r2 = r4.passiveEnabled;
            r3 = null;
            if (!(!(typeof r2 === "boolean"))) {
              r2 = r4.modelEnabled;
              r3 = null;
              if (!(!(typeof r2 === "boolean"))) {
                r2 = {passiveEnabled: null, modelEnabled: null};
                r5 = r4.passiveEnabled;
                r2.passiveEnabled = r5;
                r4 = r4.modelEnabled;
                r2.modelEnabled = r4;
                r3 = r2;
              }
            }
          }
        }
      }
      r2 = env;
      r0 = r2[0];
      if (r0) {
        if (r3) {
          r2 = env.p;
          r2 = r2[1];
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r3]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33369
  function make33369(env) {
    return H.capture(function fn33369() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F33370
  function make33370(env) {
    return H.capture(function fn33370(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37221(scope));
    }, env);
  }

  // F33371 · t2
  function make33371(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F33372
  function make33372(env) {
    return H.capture(function fn33372(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg2;
            if (!r4) { block = 42; continue; }
            r2 = env.p;
            r6 = r2[0];
            r5 = r2[1];
            r3 = r5[7];
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r3]);
            r3 = r3.isDeviceProfileChanged;
            r3 = Reflect.apply(r3, r0, [r4]);
            if (r3) { block = 46; continue; }
          case 42:
            r1 = void 0;
            return r1;
          case 46:
            r7 = arg1;
            r3 = r2[6];
            r3 = Reflect.apply(r3, r0, [r7]);
            if (!r3) { block = 81; continue; }
            r7 = env;
            r8 = r7[0];
            r7 = r8.includes;
            r7 = Reflect.apply(r7, r8, [r3]);
            if (r7) { block = 83; continue; }
          case 81:
            return r0;
          case 83:
            r7 = r4.revision;
            if (!r7) { block = 139; continue; }
            r5 = r5[4];
            r5 = Reflect.apply(r6, r0, [r5]);
            r5 = r5.getDeviceProfile;
            r6 = Reflect.apply(r5, r0, [r3]);
            r1 = null;
            r1 = r6 == r1;
            r5 = void 0;
            if (r1) { block = 129; continue; }
            r5 = r6.revision;
          case 129:
            r4 = r4.revision;
            if (r5 === r4) { block = 150; continue; }
          case 139:
            r2 = r2[9];
            r2 = Reflect.apply(r2, r0, [r3]);
            return r0;
          case 150:
            return r0;
        }
      }
    }, env);
  }

  // F37221 · ?anon_0_
  function make37221(env) {
    return H.capture(function fn37221(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 459; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p.p;
              r8 = r11.p;
              if (r6 === r7) { block = 425; continue; }
            case 57:
              handler = 397;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 255; continue; }
              if (r5 === r6) { block = 232; continue; }
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 200; continue; }
              r6 = r1[1];
              r13 = r1[2];
              r6[0] = r0;
              r13 = r13.p.p;
              r14 = r13[7];
              r13 = r6[0];
              r13 = Reflect.apply(r14, r10, [r13]);
              r6[1] = r13;
              r6 = r6[1];
              if (r6) { block = 156; continue; }
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 156:
              handler = 397;
              r6 = r1[1];
              r13 = r1[2];
              r13 = r13.p;
              r13 = r13[1];
              r6 = r6[1];
              r6 = Reflect.apply(r13, r10, [r6]);
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 200:
              handler = 397;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 223:
              handler = 397;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 232:
              handler = 397;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 255:
              handler = 397;
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 369; continue; }
              r1[2] = r11;
              r6 = H.scope(null);
              r1[1] = r6;
              r14 = r1[0];
              r6[0] = r10;
              r6[1] = r10;
              r13 = r9[5];
              r6 = r8[0];
              r13 = Reflect.apply(r13, r10, [r6]);
              if (r13) { block = 327; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 327:
              handler = 397;
              r1[3] = r5;
              r6 = r13.setLearningSwitches;
              r13 = Reflect.apply(r6, r13, [r14]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 369:
              handler = 397;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 388:
              handler = 397;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 397:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 416; continue; }
              r1[4] = r5;
              block = 57; continue;
            case 416:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 425:
              handler = -1;
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 445; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 445:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 457:
              handler = -1;
              throw r0;
            case 459:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2156(void 0);
};
