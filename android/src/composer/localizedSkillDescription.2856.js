// Metro 2856 · localizedSkillDescription
module.exports = function(H) {
  // F2857
  function make2857(env) {
    return H.capture(function module2856(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_localizedSkillDescription = make18529(scope);
      scope[7] = fn_localizedSkillDescription;
      const fn_skillMenuDescription = make18531(scope);
      scope[8] = fn_skillMenuDescription;
      const fn_skillMenuEntry = make18532(scope);
      scope[9] = fn_skillMenuEntry;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SKILL_DESCRIPTION_MAX = void 0;
      exports.SKILL_MENU_MAX = void 0;
      exports.SKILL_USER_ONLY_PREFIX = void 0;
      exports.localizedSkillDescription = fn_localizedSkillDescription;
      exports.skillMenuDescription = fn_skillMenuDescription;
      exports.skillMenuEntries = make18533(scope);
      exports.skillMenuEntry = fn_skillMenuEntry;
      exports.skillMenuName = make18530(void 0);
      exports.skillUserOnlyPrefix = void 0;
      exports.SKILL_MENU_MAX = 50;
      scope[2] = 50;
      exports.SKILL_DESCRIPTION_MAX = 200;
      scope[3] = 200;
      scope[4] = make18534(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_translate = imported.translate;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_MESSAGES = imported2.MESSAGES;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_SOURCE_LANGUAGE = imported3.SOURCE_LANGUAGE;
      const value5 = get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, "svc.skill.userOnly", void 0);
      exports.SKILL_USER_ONLY_PREFIX = value5;
      const fn_skillUserOnlyPrefix = make18535(scope);
      scope[5] = fn_skillUserOnlyPrefix;
      exports.skillUserOnlyPrefix = fn_skillUserOnlyPrefix;
      const value6 = {"dsh-mobile-kb": "svc.skill.desc.dsh-mobile-kb", "skill-authoring": "svc.skill.desc.skill-authoring"};
      scope[6] = value6;
      return void 0;
    }, env);
  }

  // F18529 · localizedSkillDescription
  function make18529(env) {
    return H.capture(function localizedSkillDescription(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r2 = arguments[2];
      r1 = void 0;
      if (!(!(r2 === r1))) {
        r2 = r4[4];
      }
      r6 = arg2;
      r9 = "";
      r5 = r9;
      if (!(!(typeof r6 === "string"))) {
        r3 = r6.trim;
        r5 = Reflect.apply(r3, r6, []);
      }
      r7 = arg1;
      r6 = r9;
      if (!(!(typeof r7 === "string"))) {
        r3 = r7.trim;
        r8 = Reflect.apply(r3, r7, []);
        r7 = r8.replace;
        r3 = new RegExp("^\\/+", "");
        r6 = Reflect.apply(r7, r8, [r3, r9]);
      }
      r8 = void 0;
      if (r6) {
        r3 = r4[6];
        r8 = r3[r6];
      }
      if (!(r8)) {
        return r5;
      }
      r3 = Reflect.apply(r2, r1, [r8]);
      r2 = r5;
      if (!(!(typeof r3 === "string"))) {
        r6 = r3.length;
        r0 = 0;
        r2 = r5;
        if (!(!(r6 > r0))) {
          r2 = r5;
          if (!(r3 === r8)) {
            r6 = r4[4];
            if (!(typeof r6 === "function")) {
              r13 = "Trying to call a non-function";
              r6 = H.invalid(r13);
            }
            r9 = r4[0];
            r4 = r4[1];
            r6 = r4[0];
            r6 = Reflect.apply(r9, r1, [r6]);
            r7 = r6.translate;
            r6 = r4[1];
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.MESSAGES;
            r4 = r4[2];
            r4 = Reflect.apply(r9, r1, [r4]);
            r12 = r4.SOURCE_LANGUAGE;
            r14 = void 0;
            r13 = r6;
            r11 = r8;
            r10 = void 0;
            r4 = Reflect.apply(r7, r14, [r13, r12, r11, r10]);
            r2 = r5;
            if (!(r3 === r4)) {
              r2 = r3;
            }
          }
        }
      }
      return r2;
    }, env);
  }

  // F18530 · skillMenuName
  function make18530(env) {
    return H.capture(function skillMenuName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (!(!(typeof r1 === "string"))) {
        r0 = r1.trim;
        r3 = Reflect.apply(r0, r1, []);
        r0 = "";
        if (r3) {
          r1 = globalThis;
          r1 = H.globalValue("HermesInternal");
          r2 = r1.concat;
          r1 = "/";
          r0 = Reflect.apply(r2, r1, [r3]);
        }
        return r0;
      }
      r0 = "";
      return r0;
    }, env);
  }

  // F18531 · skillMenuDescription
  function make18531(env) {
    return H.capture(function skillMenuDescription(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r6 = arguments[1];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = r5[4];
      }
      r8 = arg1;
      r9 = r5[7];
      r1 = null;
      r3 = r8 == r1;
      r7 = void 0;
      if (!(r3)) {
        r7 = r8.name;
      }
      r3 = r8 == r1;
      r4 = void 0;
      if (!(r3)) {
        r4 = r8.description;
      }
      r9 = Reflect.apply(r9, r2, [r7, r4, r6]);
      r7 = r9.length;
      r3 = r5[3];
      r4 = r9;
      if (!(!(r7 > r3))) {
        r7 = r9.slice;
        r0 = 0;
        r11 = Reflect.apply(r7, r9, [r0, r3]);
        r7 = globalThis;
        r7 = H.globalValue("HermesInternal");
        r10 = r7.concat;
        r9 = "…";
        r7 = "";
        r4 = Reflect.apply(r10, r7, [r11, r9]);
      }
      r1 = r8 == r1;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8.modelInvocable;
      }
      r1 = true;
      if (!(r7 === r1)) {
        r7 = r5[5];
        if (!(typeof r7 === "function")) {
          r14 = "Trying to call a non-function";
          r7 = H.invalid(r14);
        }
        if (!(!(r6 === r2))) {
          r6 = r5[4];
        }
        r5 = "svc.skill.userOnly";
        r9 = Reflect.apply(r6, r2, [r5]);
        r5 = r9;
        if (r4) {
          r6 = globalThis;
          r6 = H.globalValue("HermesInternal");
          r8 = r6.concat;
          r7 = " · ";
          r6 = "";
          r5 = Reflect.apply(r8, r6, [r9, r7, r4]);
        }
        return r5;
      }
      return r4;
    }, env);
  }

  // F18532 · skillMenuEntry
  function make18532(env) {
    return H.capture(function skillMenuEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r7 = arguments[1];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r7 = r3[4];
      }
      r4 = arg1;
      if (r4) {
        if (!(!(typeof r4 === "object"))) {
          r8 = r4.name;
          r6 = "";
          r5 = r6;
          if (!(!(typeof r8 === "string"))) {
            r2 = r8.trim;
            r10 = Reflect.apply(r2, r8, []);
            r2 = r6;
            if (r10) {
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "/";
              r2 = Reflect.apply(r9, r8, [r10]);
            }
            r5 = r2;
          }
          if (!(r5)) {
            r1 = null;
            return r1;
          }
          r2 = {name: null, description: null, insert: null};
          r2.name = r5;
          r3 = r3[8];
          r3 = Reflect.apply(r3, r0, [r4, r7]);
          r2.description = r3;
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r4 = r3.concat;
          r3 = " ";
          r3 = Reflect.apply(r4, r6, [r5, r3]);
          r2.insert = r3;
          return r2;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F18533 · skillMenuEntries
  function make18533(env) {
    return H.capture(function skillMenuEntries(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r6 = arguments[1];
              r5 = void 0;
              if (!(r6 === r5)) { block = 16; continue; }
              r6 = r7[4];
            case 16:
              handler = -1;
              r8 = arg1;
              r4 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r8]);
              r0 = [];
              if (r2) { block = 48; continue; }
              return r0;
            case 48:
              handler = -1;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r13 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r1 = r8;
              r2 = H.begin(r1);
            case 75:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 188; continue; }
              handler = 181;
              r8 = r7[9];
              r8 = Reflect.apply(r8, r5, [r9, r6]);
              r4 = r8;
              if (r8) { block = 107; continue; }
              block = 75; continue;
            case 107:
              handler = 181;
              r9 = r3.has;
              r8 = r4;
              r8 = r8.name;
              r8 = Reflect.apply(r9, r3, [r8]);
              if (r8) { block = 179; continue; }
              r10 = r3.add;
              r9 = r4;
              r8 = r9.name;
              r8 = Reflect.apply(r10, r3, [r8]);
              r8 = r0.push;
              r8 = Reflect.apply(r8, r0, [r9]);
              r9 = r0.length;
              r8 = r7[2];
              if (r9 >= r8) { block = 171; continue; }
              block = 75; continue;
            case 171:
              handler = -1;
              r8 = r2;
              H.close(r8, false);
              block = 188; continue;
            case 179:
              handler = 181;
              block = 75; continue;
            case 181:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 188:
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

  // F18534 · sourceSkillText
  function make18534(env) {
    return H.capture(function sourceSkillText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F18535 · skillUserOnlyPrefix
  function make18535(env) {
    return H.capture(function skillUserOnlyPrefix() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[4];
      }
      r1 = "svc.skill.userOnly";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make2857(void 0);
};
