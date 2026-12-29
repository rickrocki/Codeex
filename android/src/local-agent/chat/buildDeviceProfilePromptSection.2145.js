// Metro 2145 · buildDeviceProfilePromptSection
module.exports = function(H) {
  // F2146
  function make2146(env) {
    return H.capture(function module2145(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make15099(scope);
      scope[7] = make15101(scope);
      scope[8] = make15103(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildDeviceProfilePromptSection = make15104(scope);
      exports.refreshDeviceProfile = make15102(scope);
      exports.refreshPassiveProfiles = make15100(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 600000;
      scope[4] = 0;
      scope[5] = null;
      return void 0;
    }, env);
  }

  // F15099 · deviceApis
  function make15099(env) {
    return H.capture(function deviceApis() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 34;
              r0 = env;
              r2 = r0[0];
              r0 = r0[1];
              r1 = r0[2];
              r0 = void 0;
              r1 = Reflect.apply(r2, r0, [r1]);
              r0 = r1.getDeviceApis;
              r0 = Reflect.apply(r0, r1, []);
              handler = -1;
              return r0;
            case 34:
              handler = -1;
              r0 = caught;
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

  // F15100 · refreshPassiveProfiles
  function make15100(env) {
    return H.capture(function refreshPassiveProfiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F15101 · _refreshPassiveProfiles
  function make15101(env) {
    return H.capture(function _refreshPassiveProfiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25678(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F15102 · refreshDeviceProfile
  function make15102(env) {
    return H.capture(function refreshDeviceProfile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F15103 · _refreshDeviceProfile
  function make15103(env) {
    return H.capture(function _refreshDeviceProfile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25679(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F15104 · buildDeviceProfilePromptSection
  function make15104(env) {
    return H.capture(function buildDeviceProfilePromptSection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r5 = r3[0];
        r2 = r3[1];
        r2 = r2[5];
        r2 = Reflect.apply(r5, r1, [r2]);
        r4 = r2.sourceLocalAgentText;
      }
      r2 = H.scope(env);
      r2[0] = r4;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[4];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.getDeviceProfiles;
      r5 = Reflect.apply(r3, r1, []);
      r3 = r5.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = "localAgentChat.prompt.profileHeader";
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = [];
        r4[0] = r3;
        r3 = r5.map;
        r2 = make25682(r2);
        r7 = Reflect.apply(r3, r5, [r2]);
        r6 = 1;
        r8 = r4;
        r0 = H.append(r8, r7, r6);
        r3 = r4.join;
        r2 = "\n";
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F25678
  function make25678(env) {
    return H.capture(function fn25678() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make33318(scope));
    }, env);
  }

  // F25679
  function make25679(env) {
    return H.capture(function fn25679(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33319(scope));
    }, env);
  }

  // F25680
  function make25680(env) {
    return H.capture(function fn25680(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F25681
  function make25681(env) {
    return H.capture(function fn25681(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F25682
  function make25682(env) {
    return H.capture(function fn25682(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r5 = arg1;
      r6 = env;
      r11 = r6[0];
      r7 = r5.name;
      r3 = null;
      r4 = r7 == r3;
      r2 = void 0;
      r10 = void 0;
      if (!(r4)) {
        r6 = r7.trim;
        r10 = Reflect.apply(r6, r7, []);
      }
      if (!(r10)) {
        r10 = r5.deviceId;
      }
      r8 = r5.note;
      r4 = r8 == r3;
      r6 = void 0;
      if (!(r4)) {
        r7 = r8.trim;
        r6 = Reflect.apply(r7, r8, []);
      }
      r9 = [];
      if (r6) {
        r7 = r9.push;
        r8 = {note: null};
        r8.note = r6;
        r6 = "localAgentChat.prompt.profile.note";
        r6 = Reflect.apply(r11, r2, [r6, r8]);
        r6 = Reflect.apply(r7, r9, [r6]);
      }
      r8 = r5.workspaces;
      if (!(!(r8 == r3))) {
        r8 = [];
      }
      r7 = r8.map;
      r6 = make25680(r2);
      r12 = Reflect.apply(r7, r8, [r6]);
      r8 = r12.filter;
      r6 = globalThis;
      r7 = H.globalValue("Boolean");
      r8 = Reflect.apply(r8, r12, [r7]);
      r7 = r8.slice;
      r0 = 8;
      r1 = 0;
      r14 = Reflect.apply(r7, r8, [r1, r0]);
      r7 = r14.length;
      if (!(!(r7 > r1))) {
        r8 = r9.push;
        r12 = {value: null};
        r13 = r14.join;
        r7 = "localAgentChat.common.listSep";
        r7 = Reflect.apply(r11, r2, [r7]);
        r7 = Reflect.apply(r13, r14, [r7]);
        r12.value = r7;
        r7 = "localAgentChat.prompt.profile.workspaces";
        r7 = Reflect.apply(r11, r2, [r7, r12]);
        r7 = Reflect.apply(r8, r9, [r7]);
      }
      r8 = r5.recentTitles;
      if (!(!(r8 == r3))) {
        r8 = [];
      }
      r7 = r8.map;
      r5 = make25681(r2);
      r8 = Reflect.apply(r7, r8, [r5]);
      r7 = r8.filter;
      r5 = H.globalValue("Boolean");
      r7 = Reflect.apply(r7, r8, [r5]);
      r5 = r7.slice;
      r13 = Reflect.apply(r5, r7, [r1, r0]);
      r5 = r13.length;
      if (!(!(r5 > r1))) {
        r7 = r9.push;
        r8 = {value: null};
        r12 = r13.join;
        r5 = "localAgentChat.common.listSep";
        r5 = Reflect.apply(r11, r2, [r5]);
        r5 = Reflect.apply(r12, r13, [r5]);
        r8.value = r5;
        r5 = "localAgentChat.prompt.profile.titles";
        r5 = Reflect.apply(r11, r2, [r5, r8]);
        r5 = Reflect.apply(r7, r9, [r5]);
      }
      r5 = r9.length;
      if (!(r5 > r1)) {
        r5 = H.globalValue("HermesInternal");
        r7 = r5.concat;
        r5 = "- ";
        r5 = Reflect.apply(r7, r5, [r10]);
      } else {
        r8 = r9.join;
        r7 = "localAgentChat.common.segmentSep";
        r7 = Reflect.apply(r11, r2, [r7]);
        r9 = Reflect.apply(r8, r9, [r7]);
        r6 = H.globalValue("HermesInternal");
        r8 = r6.concat;
        r7 = "：";
        r6 = "- ";
        r5 = Reflect.apply(r8, r6, [r10, r7, r9]);
      }
      return r5;
    }, env);
  }

  // F33318 · ?anon_0_
  function make33318(env) {
    return H.capture(function fn33318() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 323; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 286; continue; }
              handler = 275;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 266; continue; }
              if (r3 === r4) { block = 247; continue; }
              r5 = env.p;
              r8 = r5[0];
              r7 = r5[1];
              r7 = r7[3];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r7.getLearningSwitches;
              r7 = Reflect.apply(r7, r9, []);
              r7 = r7.passiveEnabled;
              if (r7) { block = 123; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 123:
              handler = 275;
              r7 = r5[5];
              if (r7) { block = 228; continue; }
              r8 = globalThis;
              r10 = H.globalValue("Date");
              r8 = r10.now;
              r10 = Reflect.apply(r8, r10, []);
              r8 = r5[4];
              r10 = r10 - r8;
              r8 = r5[3];
              if (r10 < r8) { block = 209; continue; }
              r8 = r5[2];
              r10 = r8.default;
              r8 = make37199(r5);
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = Reflect.apply(r8, r9, []);
              r5[5] = r8;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 209:
              handler = 275;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 228:
              handler = 275;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 247:
              handler = 275;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 266:
              handler = 275;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 275:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 286:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 309; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 309:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 321:
              handler = -1;
              throw r0;
            case 323:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33319 · ?anon_0_
  function make33319(env) {
    return H.capture(function fn33319(arg1) {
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
              if (r0 === r4) { block = 702; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r5 = 1;
              r9 = null;
              r8 = 4;
              if (r6 === r7) { block = 668; continue; }
            case 54:
              handler = 640;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 520; continue; }
              if (r5 === r6) { block = 363; continue; }
              if (r4 === r6) { block = 340; continue; }
              if (r7 === r6) { block = 149; continue; }
              if (r3 === r5) { block = 140; continue; }
              if (r3 === r4) { block = 117; continue; }
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 117:
              handler = 640;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 140:
              handler = 640;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 149:
              handler = 640;
              if (r3 === r5) { block = 331; continue; }
              if (r3 === r4) { block = 308; continue; }
              r6 = r1[1];
              r6[2] = r0;
              r13 = r6[2];
              r14 = r13 == r9;
              r6 = void 0;
              if (r14) { block = 190; continue; }
              r6 = r13.profile;
            case 190:
              handler = 640;
              if (r6) { block = 216; continue; }
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 216:
              handler = 640;
              r14 = r1[1];
              r6 = r1[2];
              r13 = r6[0];
              r6 = r6[1];
              r6 = r6[4];
              r6 = Reflect.apply(r13, r10, [r6]);
              r13 = r6.overwriteDeviceProfile;
              r6 = {};
              r15 = r14[2];
              r16 = r15.profile;
              r17 = r6;
              r15 = H.spread(r17, r16);
              r14 = r14[0];
              H.own(r6, "deviceId", r14);
              r13 = Reflect.apply(r13, r10, [r6]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 308:
              handler = 640;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 331:
              handler = 640;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 340:
              handler = 640;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 363:
              handler = 640;
              if (r3 === r5) { block = 511; continue; }
              if (r3 === r4) { block = 492; continue; }
              r6 = r1[2];
              r6 = r6[6];
              r15 = Reflect.apply(r6, r10, []);
              r6 = r15 == r9;
              r13 = void 0;
              if (r6) { block = 413; continue; }
              r6 = r1[1];
              r14 = r15.get;
              r6 = r6[0];
              r13 = Reflect.apply(r14, r15, [r6]);
            case 413:
              handler = 640;
              r6 = r1[1];
              r6[1] = r13;
              r13 = r6[1];
              if (r13) { block = 447; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: false, done: true};
              return r13;
            case 447:
              handler = 640;
              r1[3] = r5;
              r13 = r6[1];
              r6 = r13.refreshDeviceProfile;
              r13 = Reflect.apply(r6, r13, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 492:
              handler = 640;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 511:
              handler = 640;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 520:
              handler = 640;
              if (r3 === r5) { block = 631; continue; }
              if (r3 === r4) { block = 612; continue; }
              r1[2] = r11;
              r6 = H.scope(null);
              r1[1] = r6;
              r13 = r1[0];
              r6[0] = r13;
              r6[1] = r10;
              r6[2] = r10;
              r13 = r11[0];
              r6 = r11[1];
              r6 = r6[4];
              r6 = Reflect.apply(r13, r10, [r6]);
              r6 = r6.ensureDeviceProfilesLoaded;
              r13 = Reflect.apply(r6, r10, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 612:
              handler = 640;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 631:
              handler = 640;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 640:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 659; continue; }
              r1[4] = r4;
              block = 54; continue;
            case 659:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 668:
              handler = -1;
              if (r3 === r5) { block = 700; continue; }
              if (r3 === r4) { block = 688; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 688:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 700:
              handler = -1;
              throw r0;
            case 702:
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

  // F37199
  function make37199(env) {
    return H.capture(function fn37199() {
      const scope = H.scope(env);
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make38505(scope));
    }, env);
  }

  // F38505 · ?anon_0_
  function make38505(env) {
    return H.capture(function fn38505() {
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
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1217; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 5;
              r16 = 6;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = null;
              r11 = 4;
              r10 = globalThis;
              r9 = 7;
              r8 = 8;
              if (r18 === r7) { block = 1183; continue; }
            case 68:
              handler = 1109;
              r2 = r4;
              r1[10] = r4;
              r18 = r1[9];
              if (r15 === r18) { block = 985; continue; }
              if (r5 === r18) { block = 964; continue; }
              if (r4 === r18) { block = 929; continue; }
              if (r7 === r18) { block = 718; continue; }
              if (r11 === r18) { block = 417; continue; }
              if (r17 === r18) { block = 397; continue; }
              if (r16 === r18) { block = 387; continue; }
              if (r9 === r18) { block = 191; continue; }
              if (r3 === r5) { block = 182; continue; }
              if (!(r3 === r4)) { block = 235; continue; }
              r1[8] = r4;
              r18 = r1[1];
              H.close(r18, false);
              r1[8] = r15;
              r18 = r1[6];
              r18[5] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 182:
              handler = 1109;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 191:
              handler = 1109;
              if (r3 === r5) { block = 378; continue; }
              if (r3 === r4) { block = 336; continue; }
              r18 = r1[5];
              r18[3] = r0;
              r19 = r18[3];
              r20 = r19 == r12;
              r18 = void 0;
              if (r20) { block = 232; continue; }
              r18 = r19.profile;
            case 232:
              handler = 1109;
              if (r18) { block = 244; continue; }
            case 235:
              handler = 1109;
              r1[8] = r7;
              block = 391; continue;
            case 244:
              handler = 1109;
              r20 = r1[5];
              r18 = r1[6];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.overwriteDeviceProfile;
              r18 = {};
              r21 = r20[3];
              r24 = r21.profile;
              r25 = r18;
              r21 = H.spread(r25, r24);
              r20 = r20[1];
              H.own(r18, "deviceId", r20);
              r19 = Reflect.apply(r19, r13, [r18]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 336:
              handler = 1109;
              r1[8] = r4;
              r18 = r1[1];
              H.close(r18, false);
              r1[8] = r15;
              r18 = r1[6];
              r18[5] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 378:
              handler = 1109;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 387:
              handler = 1109;
              r1[8] = r7;
            case 391:
              handler = 1109;
              r1[8] = r4;
              block = 457; continue;
            case 397:
              handler = 1109;
              r18 = r1[7];
              r6 = r18;
              r1[8] = r4;
              r19 = r1[1];
              H.close(r19, true);
              throw r18;
            case 417:
              handler = 1109;
              if (r3 === r5) { block = 709; continue; }
              if (r3 === r4) { block = 678; continue; }
              r18 = r1[5];
              r18 = r18[0];
              r1[2] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[2] = r19;
              r1[1] = r18;
            case 457:
              handler = 1109;
              r19 = r1[2];
              r18 = r1[1];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[1] = r18;
              if (r18 === r13) { block = 646; continue; }
              r1[8] = r7;
              r1[3] = r19;
              r18 = r19;
              r20 = H.begin(r18);
              r1[3] = r18;
              r1[4] = r13;
              r19 = r20;
              step = H.next(r19); if (step) { r18 = step.value; } else { r19 = r18 = void 0; };
              r22 = r19;
              r19 = r22 === r13;
              if (r19) { block = 523; continue; }
              r1[4] = r18;
            case 523:
              handler = 1109;
              r20 = r1[5];
              r18 = r1[4];
              r20[1] = r18;
              r1[4] = r13;
              r18 = r22;
              if (r19) { block = 579; continue; }
              r21 = r1[3];
              r20 = r22;
              step = H.next(r20); if (step) { r22 = step.value; } else { r20 = r22 = void 0; };
              r21 = r20 === r13;
              r19 = r21;
              r18 = r20;
              if (r21) { block = 579; continue; }
              r1[4] = r22;
              r19 = r21;
              r18 = r20;
            case 579:
              handler = 1109;
              r21 = r1[5];
              r20 = r1[4];
              r21[2] = r20;
              if (r19) { block = 597; continue; }
              H.close(r18, false);
            case 597:
              handler = 1109;
              r18 = r1[5];
              r1[8] = r11;
              r19 = r18[2];
              r18 = r19.getDeviceProfile;
              r19 = Reflect.apply(r18, r19, []);
              r1[9] = r9;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 646:
              handler = 1109;
              r19 = r1[6];
              r20 = H.globalValue("Date");
              r18 = r20.now;
              r18 = Reflect.apply(r18, r20, []);
              r19[4] = r18;
              r1[8] = r5;
              block = 933; continue;
            case 678:
              handler = 1109;
              r1[8] = r15;
              r18 = r1[6];
              r18[5] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 709:
              handler = 1109;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 718:
              handler = 1109;
              if (r3 === r5) { block = 920; continue; }
              if (r3 === r4) { block = 889; continue; }
              r18 = r1[5];
              r19 = r1[6];
              r19 = r19[6];
              r19 = Reflect.apply(r19, r13, []);
              r18[0] = r19;
              r18 = r18[0];
              if (r18) { block = 790; continue; }
              r1[8] = r15;
              r18 = r1[6];
              r18[5] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 790:
              handler = 1109;
              r18 = r1[5];
              r19 = r1[6];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r13, [r19]);
              r19 = r19.pruneDeviceProfiles;
              r1[0] = r15;
              r20 = r18[0];
              r18 = r20.keys;
              r24 = Reflect.apply(r18, r20, []);
              r18 = [];
              r23 = r1[0];
              r25 = r18;
              r20 = H.append(r25, r24, r23);
              r1[0] = r20;
              r19 = Reflect.apply(r19, r13, [r18]);
              r1[9] = r11;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 889:
              handler = 1109;
              r1[8] = r15;
              r18 = r1[6];
              r18[5] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 920:
              handler = 1109;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 929:
              handler = 1109;
              r1[8] = r5;
            case 933:
              handler = 1109;
              r1[8] = r15;
              r18 = r1[6];
              r18[5] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 964:
              handler = 1109;
              r19 = r1[6];
              r18 = r1[7];
              r6 = r18;
              r1[8] = r15;
              r19[5] = r12;
              throw r18;
            case 985:
              handler = 1109;
              if (r3 === r5) { block = 1100; continue; }
              if (r3 === r4) { block = 1081; continue; }
              r1[6] = r14;
              r18 = H.scope(null);
              r1[5] = r18;
              r18[0] = r13;
              r18[1] = r13;
              r18[2] = r13;
              r18[3] = r13;
              r1[8] = r4;
              r19 = r14[0];
              r18 = r14[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r13, [r18]);
              r18 = r18.ensureDeviceProfilesLoaded;
              r19 = Reflect.apply(r18, r13, []);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1081:
              handler = 1109;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1100:
              handler = 1109;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1109:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[7] = r18;
              r18 = r1[8];
              if (r15 === r18) { block = 1174; continue; }
              if (r5 === r18) { block = 1165; continue; }
              if (r4 === r18) { block = 1156; continue; }
              if (r7 === r18) { block = 1147; continue; }
              r1[9] = r16;
              block = 68; continue;
            case 1147:
              handler = -1;
              r1[9] = r17;
              block = 68; continue;
            case 1156:
              handler = -1;
              r1[9] = r4;
              block = 68; continue;
            case 1165:
              handler = -1;
              r1[9] = r5;
              block = 68; continue;
            case 1174:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1183:
              handler = -1;
              if (r3 === r5) { block = 1215; continue; }
              if (r3 === r4) { block = 1203; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1203:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1215:
              handler = -1;
              throw r0;
            case 1217:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  return make2146(void 0);
};
