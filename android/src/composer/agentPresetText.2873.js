// Metro 2873 · agentPresetText
module.exports = function(H) {
  // F2874
  function make2874(env) {
    return H.capture(function module2873(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_agentPresetText = make18600(scope);
      scope[11] = fn_agentPresetText;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AGENT_PRESET_COPY_ID_SUFFIX = void 0;
      exports.AGENT_PRESET_ID_HINT = void 0;
      exports.AGENT_PRESET_ID_MAX_CHARS = void 0;
      exports.AGENT_PRESET_ID_RE = void 0;
      exports.AGENT_PRESET_MANAGER_EMPTY_HINT = void 0;
      exports.AGENT_PRESET_NAME_MAX_CHARS = void 0;
      exports.AGENT_PRESET_NO_CONTENT_HINT = void 0;
      exports.AGENT_PRESET_READ_ONLY_HINT = void 0;
      exports.BUILT_IN_PRESET_TEXT = void 0;
      exports.CUSTOM_PRESET_BADGE = void 0;
      exports.agentPresetCustomBadge = void 0;
      exports.agentPresetErrorText = make18608(scope);
      exports.agentPresetIdHint = void 0;
      exports.agentPresetIdProblem = make18602(scope);
      exports.agentPresetNameProblem = make18603(scope);
      exports.agentPresetNoContentHint = void 0;
      exports.agentPresetOptions = make18601(scope);
      exports.agentPresetReadOnlyHint = void 0;
      exports.agentPresetText = fn_agentPresetText;
      exports.presetCopyDefaultId = make18604(scope);
      exports.presetManagerSummary = make18606(scope);
      exports.presetRemovable = make18605(void 0);
      exports.presetViewerText = make18607(scope);
      exports.sourcePresetText = void 0;
      const fn_sourcePresetText = make18609(scope);
      scope[2] = fn_sourcePresetText;
      exports.sourcePresetText = fn_sourcePresetText;
      const value2 = {standard: "misc.preset.builtin.standard", code: "misc.preset.builtin.code", minimal: "misc.preset.builtin.minimal", cordis: "misc.preset.builtin.cordis"};
      scope[3] = value2;
      const global_Object2 = H.globalValue("Object");
      const get_fromEntries = global_Object2.fromEntries;
      const global_Object3 = H.globalValue("Object");
      const get_entries = global_Object3.entries;
      const value3 = Reflect.apply(get_entries, global_Object3, [value2]);
      const get_map = value3.map;
      const value4 = make18610(scope);
      const value5 = Reflect.apply(get_map, value3, [value4]);
      const value6 = Reflect.apply(get_fromEntries, global_Object2, [value5]);
      exports.BUILT_IN_PRESET_TEXT = value6;
      const value7 = dependencies[0];
      const imported = metroRequire(value7);
      const get_translate = imported.translate;
      const value8 = dependencies[1];
      const imported2 = metroRequire(value8);
      const get_MESSAGES = imported2.MESSAGES;
      const value9 = dependencies[2];
      const imported3 = metroRequire(value9);
      const get_SOURCE_LANGUAGE = imported3.SOURCE_LANGUAGE;
      const value10 = get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, "misc.preset.badge.custom", void 0);
      exports.CUSTOM_PRESET_BADGE = value10;
      exports.AGENT_PRESET_ID_MAX_CHARS = 64;
      scope[4] = 64;
      exports.AGENT_PRESET_NAME_MAX_CHARS = 200;
      scope[5] = 200;
      const value11 = new RegExp("^[a-z0-9][a-z0-9-]*$", "");
      exports.AGENT_PRESET_ID_RE = value11;
      scope[6] = value11;
      const value12 = dependencies[0];
      const imported4 = metroRequire(value12);
      const get_translate2 = imported4.translate;
      const value13 = dependencies[1];
      const imported5 = metroRequire(value13);
      const get_MESSAGES2 = imported5.MESSAGES;
      const value14 = dependencies[2];
      const imported6 = metroRequire(value14);
      const get_SOURCE_LANGUAGE2 = imported6.SOURCE_LANGUAGE;
      const value15 = get_translate2(get_MESSAGES2, get_SOURCE_LANGUAGE2, "misc.preset.idHint", void 0);
      exports.AGENT_PRESET_ID_HINT = value15;
      const value16 = dependencies[0];
      const imported7 = metroRequire(value16);
      const get_translate3 = imported7.translate;
      const value17 = dependencies[1];
      const imported8 = metroRequire(value17);
      const get_MESSAGES3 = imported8.MESSAGES;
      const value18 = dependencies[2];
      const imported9 = metroRequire(value18);
      const get_SOURCE_LANGUAGE3 = imported9.SOURCE_LANGUAGE;
      const value19 = get_translate3(get_MESSAGES3, get_SOURCE_LANGUAGE3, "misc.preset.readOnly", void 0);
      exports.AGENT_PRESET_READ_ONLY_HINT = value19;
      const value20 = dependencies[0];
      const imported10 = metroRequire(value20);
      const get_translate4 = imported10.translate;
      const value21 = dependencies[1];
      const imported11 = metroRequire(value21);
      const get_MESSAGES4 = imported11.MESSAGES;
      const value22 = dependencies[2];
      const imported12 = metroRequire(value22);
      const get_SOURCE_LANGUAGE4 = imported12.SOURCE_LANGUAGE;
      const value23 = get_translate4(get_MESSAGES4, get_SOURCE_LANGUAGE4, "misc.preset.noContent", void 0);
      exports.AGENT_PRESET_NO_CONTENT_HINT = value23;
      exports.AGENT_PRESET_COPY_ID_SUFFIX = "-copy";
      scope[7] = "-copy";
      const value24 = dependencies[0];
      const imported13 = metroRequire(value24);
      const get_translate5 = imported13.translate;
      const value25 = dependencies[1];
      const imported14 = metroRequire(value25);
      const get_MESSAGES5 = imported14.MESSAGES;
      const value26 = dependencies[2];
      const imported15 = metroRequire(value26);
      const get_SOURCE_LANGUAGE5 = imported15.SOURCE_LANGUAGE;
      const value27 = get_translate5(get_MESSAGES5, get_SOURCE_LANGUAGE5, "misc.preset.managerEmpty", void 0);
      exports.AGENT_PRESET_MANAGER_EMPTY_HINT = value27;
      const fn_agentPresetIdHint = make18611(scope);
      scope[8] = fn_agentPresetIdHint;
      exports.agentPresetIdHint = fn_agentPresetIdHint;
      const fn_agentPresetReadOnlyHint = make18612(scope);
      scope[9] = fn_agentPresetReadOnlyHint;
      exports.agentPresetReadOnlyHint = fn_agentPresetReadOnlyHint;
      const fn_agentPresetNoContentHint = make18613(scope);
      scope[10] = fn_agentPresetNoContentHint;
      exports.agentPresetNoContentHint = fn_agentPresetNoContentHint;
      exports.agentPresetCustomBadge = make18614(scope);
      return void 0;
    }, env);
  }

  // F18600 · agentPresetText
  function make18600(env) {
    return H.capture(function agentPresetText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arguments[1];
            r0 = void 0;
            if (!(r3 === r0)) { block = 16; continue; }
            r3 = r1[2];
          case 16:
            r4 = arg1;
            if (!r4) { block = 234; continue; }
            r2 = r4.id;
            if (!(typeof r2 === "string")) { block = 234; continue; }
            r2 = r4.id;
            if (!r2) { block = 234; continue; }
            r2 = r4.trust;
            if (r2 === r0) { block = 75; continue; }
            r5 = r4.trust;
            r2 = "system";
            r6 = void 0;
            if (!(r5 === r2)) { block = 88; continue; }
          case 75:
            r2 = r1[3];
            r1 = r4.id;
            r6 = r2[r1];
          case 88:
            r1 = {name: null, description: null};
            if (r6) { block = 162; continue; }
            r2 = r4.name;
            if (!(typeof r2 === "string")) { block = 118; continue; }
            r2 = r4.name;
            if (r2) { block = 125; continue; }
          case 118:
            r2 = r4.id;
            block = 130; continue;
          case 125:
            r2 = r4.name;
          case 130:
            r1.name = r2;
            r5 = r4.description;
            r2 = "";
            if (!(typeof r5 === "string")) { block = 156; continue; }
            r2 = r4.description;
          case 156:
            r1.description = r2;
            return r1;
          case 162:
            r2 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r4 = ".name";
            r5 = "";
            r4 = Reflect.apply(r7, r5, [r6, r4]);
            r4 = Reflect.apply(r3, r0, [r4]);
            r1.name = r4;
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r2 = ".description";
            r2 = Reflect.apply(r4, r5, [r6, r2]);
            r2 = Reflect.apply(r3, r0, [r2]);
            r1.description = r2;
            return r1;
          case 234:
            r1 = {name: "", description: ""};
            return r1;
        }
      }
    }, env);
  }

  // F18601 · agentPresetOptions
  function make18601(env) {
    return H.capture(function agentPresetOptions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r10 = arguments[1];
              r9 = void 0;
              if (!(r10 === r9)) { block = 16; continue; }
              r10 = r11[2];
            case 16:
              handler = -1;
              r1 = arg1;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 54; continue; }
              return r0;
            case 54:
              handler = -1;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = true;
              r1 = "system";
            case 66:
              handler = -1;
              r12 = r4;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r13 = r2;
              if (r13 === r9) { block = 386; continue; }
              handler = 379;
              r8 = r12;
              if (!r12) { block = 374; continue; }
              r12 = r8;
              if (!(typeof r12 === "object")) { block = 374; continue; }
              r12 = r8;
              r7 = r12;
              r12 = r12.id;
              if (!(typeof r12 === "string")) { block = 369; continue; }
              r12 = r7;
              r12 = r12.id;
              if (!r12) { block = 369; continue; }
              r13 = r11[11];
              r12 = r7;
              r6 = Reflect.apply(r13, r9, [r12, r10]);
              r13 = r12.broken;
              r12 = void 0;
              if (!(typeof r13 === "string")) { block = 197; continue; }
              r13 = r7;
              r14 = r13.broken;
              r13 = r14.trim;
              r13 = Reflect.apply(r13, r14, []);
              r12 = void 0;
              if (!r13) { block = 197; continue; }
              r13 = r7;
              r12 = r13.broken;
            case 197:
              handler = 379;
              r5 = r12;
              r13 = r0.push;
              r12 = {id: null, label: null, description: null, custom: null, isDefault: null, broken: null};
              r14 = r7;
              r15 = r14.id;
              r12.id = r15;
              r15 = r6;
              r16 = r15.name;
              r12.label = r16;
              r15 = r15.description;
              r12.description = r15;
              r15 = r14.trust;
              r14 = typeof r15 === "string";
              if (!(typeof r15 === "string")) { block = 280; continue; }
              r15 = r7;
              r15 = r15.trust;
              r14 = r15 !== r1;
            case 280:
              handler = 379;
              r12.custom = r14;
              r14 = r7;
              r15 = r14.isDefault;
              r15 = r15 === r3;
              r12.isDefault = r15;
              r14 = r14.broken;
              r14 = r14 === r3;
              if (r14) { block = 321; continue; }
              r15 = r5;
              r14 = r15 !== r9;
            case 321:
              handler = 379;
              r12.broken = r14;
              r14 = r5;
              if (r14 === r9) { block = 347; continue; }
              r14 = {brokenReason: null};
              r15 = r5;
              r14.brokenReason = r15;
              block = 349; continue;
            case 347:
              handler = 379;
              r14 = {};
            case 349:
              handler = 379;
              r18 = r12;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r12 = Reflect.apply(r13, r0, [r12]);
              block = 66; continue;
            case 369:
              handler = 379;
              block = 66; continue;
            case 374:
              handler = 379;
              block = 66; continue;
            case 379:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 386:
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

  // F18602 · agentPresetIdProblem
  function make18602(env) {
    return H.capture(function agentPresetIdProblem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r3[2];
      }
      r6 = arg1;
      r2 = "";
      r7 = r2;
      if (!(!(typeof r6 === "string"))) {
        r5 = r6.trim;
        r7 = Reflect.apply(r5, r6, []);
      }
      if (!(r7)) {
        r5 = "misc.preset.problem.idRequired";
        r5 = Reflect.apply(r4, r0, [r5]);
        return r5;
      }
      r5 = r7.length;
      r1 = r3[4];
      if (!(r5 > r1)) {
        r6 = r3[6];
        r5 = r6.test;
        r5 = Reflect.apply(r5, r6, [r7]);
        if (!(r5)) {
          r5 = r3[8];
          if (!(typeof r5 === "function")) {
            r9 = "Trying to call a non-function";
            r5 = H.invalid(r9);
          }
          r5 = r4;
          if (!(!(r5 === r0))) {
            r5 = r3[2];
          }
          r3 = "misc.preset.idHint";
          r3 = Reflect.apply(r5, r0, [r3]);
          return r3;
        }
        return r2;
      }
      r3 = {max: null};
      r3.max = r1;
      r2 = "misc.preset.problem.idTooLong";
      r2 = Reflect.apply(r4, r0, [r2, r3]);
      return r2;
    }, env);
  }

  // F18603 · agentPresetNameProblem
  function make18603(env) {
    return H.capture(function agentPresetNameProblem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r5[2];
      }
      r7 = arg1;
      r2 = "";
      r3 = r2;
      if (!(!(typeof r7 === "string"))) {
        r6 = r7.trim;
        r3 = Reflect.apply(r6, r7, []);
      }
      r3 = r3.length;
      r1 = r5[5];
      if (!(r3 > r1)) {
        return r2;
      }
      r3 = {max: null};
      r3.max = r1;
      r2 = "misc.preset.problem.nameTooLong";
      r2 = Reflect.apply(r4, r0, [r2, r3]);
      return r2;
    }, env);
  }

  // F18604 · presetCopyDefaultId
  function make18604(env) {
    return H.capture(function presetCopyDefaultId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r6 = "";
      r8 = r6;
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.trim;
        r8 = Reflect.apply(r3, r4, []);
      }
      r3 = env;
      r5 = r3[7];
      if (!(r8)) {
        r7 = r5.replace;
        r4 = new RegExp("^-", "");
        r4 = Reflect.apply(r7, r5, [r4, r6]);
        if (!(r4)) {
          r4 = "copy";
        }
        return r4;
      }
      r2 = r3[4];
      r3 = r5.length;
      r1 = r2 - r3;
      r7 = r8.slice;
      r3 = globalThis;
      r9 = H.globalValue("Math");
      r4 = r9.max;
      r0 = 1;
      r4 = Reflect.apply(r4, r9, [r0, r1]);
      r0 = 0;
      r4 = Reflect.apply(r7, r8, [r0, r4]);
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r3 = Reflect.apply(r3, r6, [r4, r5]);
      return r3;
    }, env);
  }

  // F18605 · presetRemovable
  function make18605(env) {
    return H.capture(function presetRemovable(arg1) {
      return arg1 === "user";
    }, env);
  }

  // F18606 · presetManagerSummary
  function make18606(env) {
    return H.capture(function presetManagerSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env;
        r4 = r1[2];
      }
      r1 = arg1;
      r3 = [];
      if (r1) {
        r5 = r3.push;
        r2 = r1.custom;
        if (!(r2)) {
          r2 = "misc.preset.badge.bundled";
          r2 = Reflect.apply(r4, r0, [r2]);
        } else {
          r6 = "misc.preset.badge.custom";
          r2 = Reflect.apply(r4, r0, [r6]);
        }
        r2 = Reflect.apply(r5, r3, [r2]);
        r2 = r1.isDefault;
        if (r2) {
          r5 = r3.push;
          r2 = "misc.preset.summary.default";
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r5, r3, [r2]);
        }
        r1 = r1.broken;
        if (r1) {
          r2 = r3.push;
          r1 = "misc.preset.summary.broken";
          r1 = Reflect.apply(r4, r0, [r1]);
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r2 = r3.join;
      r1 = " · ";
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F18607 · presetViewerText
  function make18607(env) {
    return H.capture(function presetViewerText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r2[2];
      }
      r4 = arg1;
      r1 = "";
      if (!(!(typeof r4 === "string"))) {
        r1 = r4;
      }
      r4 = r1.trim;
      r4 = Reflect.apply(r4, r1, []);
      if (!(r4)) {
        r4 = r2[10];
        if (!(typeof r4 === "function")) {
          r5 = "Trying to call a non-function";
          r4 = H.invalid(r5);
        }
        if (!(!(r3 === r0))) {
          r3 = r2[2];
        }
        r2 = "misc.preset.noContent";
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F18608 · agentPresetErrorText
  function make18608(env) {
    return H.capture(function agentPresetErrorText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r2 = r1[2];
        if (!(typeof r2 === "function")) {
          r11 = "Trying to call a non-function";
          r2 = H.invalid(r11);
        }
        r3 = r1[0];
        r2 = r1[1];
        r5 = r2[0];
        r5 = Reflect.apply(r3, r0, [r5]);
        r6 = r5.translate;
        r5 = r2[1];
        r5 = Reflect.apply(r3, r0, [r5]);
        r5 = r5.MESSAGES;
        r2 = r2[2];
        r2 = Reflect.apply(r3, r0, [r2]);
        r10 = r2.SOURCE_LANGUAGE;
        r9 = "misc.preset.error.fallback";
        r12 = void 0;
        r11 = r5;
        r8 = void 0;
        r4 = Reflect.apply(r6, r12, [r11, r10, r9, r8]);
      }
      r2 = arguments[2];
      if (!(!(r2 === r0))) {
        r2 = r1[2];
      }
      r5 = arg1;
      r7 = "";
      r6 = r7;
      if (r5) {
        r6 = r7;
        if (!(!(typeof r5 === "object"))) {
          r3 = r5.code;
          r6 = r7;
          if (!(!(typeof r3 === "string"))) {
            r6 = r5.code;
          }
        }
      }
      r3 = "agent-preset-locked";
      if (!(r6 === r3)) {
        r3 = "agent-preset-not-found";
        if (!(r6 === r3)) {
          r3 = "agent-preset-read-only";
          if (!(r6 === r3)) {
            r3 = "agent-preset-invalid";
            if (!(r6 === r3)) {
              r3 = "bad-request";
              if (!(r6 === r3)) {
                r3 = r7;
                if (r5) {
                  r3 = r7;
                  if (!(!(typeof r5 === "object"))) {
                    r6 = r5.message;
                    r3 = r7;
                    if (!(!(typeof r6 === "string"))) {
                      r3 = r5.message;
                    }
                  }
                }
                if (!(r3)) {
                  r3 = r4;
                }
                return r3;
              }
              r3 = "misc.preset.error.badRequest";
              r3 = Reflect.apply(r2, r0, [r3]);
              return r3;
            }
            r3 = "misc.preset.error.invalid";
            r3 = Reflect.apply(r2, r0, [r3]);
            return r3;
          }
          r3 = r1[9];
          if (!(typeof r3 === "function")) {
            r11 = "Trying to call a non-function";
            r3 = H.invalid(r11);
          }
          r3 = r2;
          if (!(!(r3 === r0))) {
            r3 = r1[2];
          }
          r1 = "misc.preset.readOnly";
          r1 = Reflect.apply(r3, r0, [r1]);
          return r1;
        }
        r1 = "misc.preset.error.notFound";
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = "misc.preset.error.locked";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18609 · sourcePresetText
  function make18609(env) {
    return H.capture(function sourcePresetText(arg1, arg2) {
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

  // F18610
  function make18610(env) {
    return H.capture(function fn18610(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r4 = r3;
      r0 = void 0;
      r1 = r4 === r0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r6;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r0;
        r11 = void 0;
        r1 = r2;
        if (!(r2)) {
          r11 = r5;
          r1 = r2;
        }
      }
      if (!(r1)) {
        H.close(r3, false);
      }
      r5 = env;
      r3 = [];
      r3[0] = r4;
      r6 = r5[2];
      r7 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r4 = ".name";
      r10 = "";
      r14 = Reflect.apply(r8, r10, [r11, r4]);
      if (!(typeof r6 === "function")) {
        r18 = "Trying to call a non-function";
        r4 = H.invalid(r18);
      }
      r4 = {name: null, description: null};
      r9 = r5[0];
      r5 = r5[1];
      r8 = r5[0];
      r8 = Reflect.apply(r9, r0, [r8]);
      r13 = r8.translate;
      r8 = r5[1];
      r8 = Reflect.apply(r9, r0, [r8]);
      r12 = r8.MESSAGES;
      r8 = r5[2];
      r8 = Reflect.apply(r9, r0, [r8]);
      r17 = r8.SOURCE_LANGUAGE;
      r19 = void 0;
      r18 = r12;
      r16 = r14;
      r15 = void 0;
      r8 = Reflect.apply(r13, r19, [r18, r17, r16, r15]);
      r4.name = r8;
      r7 = H.globalValue("HermesInternal");
      r8 = r7.concat;
      r7 = ".description";
      r8 = Reflect.apply(r8, r10, [r11, r7]);
      if (!(typeof r6 === "function")) {
        r18 = "Trying to call a non-function";
        r6 = H.invalid(r18);
      }
      r6 = r5[0];
      r6 = Reflect.apply(r9, r0, [r6]);
      r7 = r6.translate;
      r6 = r5[1];
      r6 = Reflect.apply(r9, r0, [r6]);
      r6 = r6.MESSAGES;
      r5 = r5[2];
      r5 = Reflect.apply(r9, r0, [r5]);
      r17 = r5.SOURCE_LANGUAGE;
      r19 = void 0;
      r18 = r6;
      r16 = r8;
      r15 = void 0;
      r5 = Reflect.apply(r7, r19, [r18, r17, r16, r15]);
      r4.description = r5;
      r3[1] = r4;
      return r3;
    }, env);
  }

  // F18611 · agentPresetIdHint
  function make18611(env) {
    return H.capture(function agentPresetIdHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.preset.idHint";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18612 · agentPresetReadOnlyHint
  function make18612(env) {
    return H.capture(function agentPresetReadOnlyHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.preset.readOnly";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18613 · agentPresetNoContentHint
  function make18613(env) {
    return H.capture(function agentPresetNoContentHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.preset.noContent";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18614 · agentPresetCustomBadge
  function make18614(env) {
    return H.capture(function agentPresetCustomBadge() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = "misc.preset.badge.custom";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make2874(void 0);
};
