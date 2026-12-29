// Metro 1489 · commandCatalogCommandsKey
module.exports = function(H) {
  // F1490
  function make1490(env) {
    return H.capture(function module1489(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_commandCatalogCommandsKey = make10694(scope);
      scope[12] = fn_commandCatalogCommandsKey;
      scope[13] = make10697(scope);
      scope[14] = make10698(scope);
      scope[15] = make10699(scope);
      scope[16] = make10700(scope);
      scope[17] = make10701(scope);
      scope[18] = make10702(scope);
      scope[19] = make10703(scope);
      scope[20] = make10711(scope);
      scope[21] = make10713(scope);
      scope[23] = make10716(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.COMMAND_CATALOG_TTL_MS = void 0;
      exports.clearAllCommandCatalogCaches = make10715(scope);
      exports.clearCommandCatalogCaches = make10712(scope);
      exports.commandCatalogCacheBytes = make10714(scope);
      exports.commandCatalogCommandsKey = fn_commandCatalogCommandsKey;
      exports.commandCatalogSkillsKey = make10695(scope);
      exports.forgetCommandCatalogCommands = make10710(scope);
      exports.isCatalogPartFresh = make10696(scope);
      exports.loadCommandCatalogCommands = make10706(scope);
      exports.loadCommandCatalogSkills = make10707(scope);
      exports.readCommandCatalogCommandsMemory = make10704(scope);
      exports.readCommandCatalogSkillsMemory = make10705(scope);
      exports.saveCommandCatalogCommands = make10708(scope);
      exports.saveCommandCatalogSkills = make10709(scope);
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
      exports.COMMAND_CATALOG_TTL_MS = 86400000;
      scope[4] = 86400000;
      scope[5] = 262144;
      scope[6] = 256;
      scope[7] = 200;
      scope[8] = 200;
      scope[9] = 4000;
      scope[10] = 400;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[11] = value9;
      scope[22] = "@dsh/command-catalog/v1/";
      return void 0;
    }, env);
  }

  // F10694 · commandCatalogCommandsKey
  function make10694(env) {
    return H.capture(function commandCatalogCommandsKey(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      const value5 = get_identitySegment(arg1);
      return "@dsh/command-catalog/v1/" + value5;
    }, env);
  }

  // F10695 · commandCatalogSkillsKey
  function make10695(env) {
    return H.capture(function commandCatalogSkillsKey(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      const value5 = get_identitySegment(arg1);
      const value6 = "@dsh/command-catalog/v1/" + value5;
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value7 = global_encodeURIComponent(arg2);
      const value8 = value6 + "/skills/";
      return value8 + value7;
    }, env);
  }

  // F10696 · isCatalogPartFresh
  function make10696(env) {
    return H.capture(function isCatalogPartFresh(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r3 = globalThis;
        r5 = H.globalValue("Date");
        r3 = r5.now;
        r4 = Reflect.apply(r3, r5, []);
      }
      r3 = arg1;
      r5 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r3]);
      if (r5) {
        r0 = 0;
        if (!(r3 <= r0)) {
          r3 = r4 - r3;
          r1 = r3 >= r0;
          if (r1) {
            r4 = env;
            r2 = r4[4];
            r1 = r3 < r2;
          }
          return r1;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F10697 · sanitizeCommand
  function make10697(env) {
    return H.capture(function sanitizeCommand(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = arg1;
            r5 = r6[0];
            r3 = r6[1];
            r7 = r3[3];
            r1 = void 0;
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.isRecord;
            r7 = Reflect.apply(r7, r1, [r4]);
            if (r7) { block = 43; continue; }
            r0 = null;
            return r0;
          case 43:
            r7 = r4.name;
            r2 = r6[8];
            r0 = typeof r7 === "string";
            if (!(typeof r7 === "string")) { block = 74; continue; }
            r7 = r7.length;
            r0 = r7 <= r2;
          case 74:
            if (!r0) { block = 94; continue; }
            r8 = r4.name;
            r7 = r8.trim;
            r7 = Reflect.apply(r7, r8, []);
            if (r7) { block = 98; continue; }
          case 94:
            r0 = null;
            return r0;
          case 98:
            r7 = r4.description;
            r2 = r6[9];
            r0 = typeof r7 === "string";
            if (!(typeof r7 === "string")) { block = 129; continue; }
            r7 = r7.length;
            r0 = r7 <= r2;
          case 129:
            if (r0) { block = 136; continue; }
            r0 = null;
            return r0;
          case 136:
            r3 = r3[3];
            r3 = Reflect.apply(r5, r1, [r3]);
            r5 = r3.isRecord;
            r3 = r4.input;
            r5 = Reflect.apply(r5, r1, [r3]);
            r3 = "";
            r7 = r3;
            if (!r5) { block = 226; continue; }
            r5 = r4.input;
            r5 = r5.hint;
            r0 = r6[10];
            r1 = typeof r5 === "string";
            if (!(typeof r5 === "string")) { block = 209; continue; }
            r5 = r5.length;
            r1 = r5 <= r0;
          case 209:
            r7 = r3;
            if (!r1) { block = 226; continue; }
            r3 = r4.input;
            r7 = r3.hint;
          case 226:
            r3 = {name: null, description: null};
            r5 = r4.name;
            r3.name = r5;
            r4 = r4.description;
            r3.description = r4;
            if (r7) { block = 257; continue; }
            r4 = {};
            block = 280; continue;
          case 257:
            r5 = {input: null};
            r6 = {hint: null};
            r6.hint = r7;
            r5.input = r6;
            r4 = r5;
          case 280:
            r10 = r3;
            r9 = r4;
            r4 = H.spread(r10, r9);
            return r3;
        }
      }
    }, env);
  }

  // F10698 · sanitizeSkill
  function make10698(env) {
    return H.capture(function sanitizeSkill(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r5 = r4[0];
            r2 = r4[1];
            r2 = r2[3];
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r2]);
            r2 = r2.isRecord;
            r2 = Reflect.apply(r2, r0, [r3]);
            if (r2) { block = 43; continue; }
            r0 = null;
            return r0;
          case 43:
            r2 = r3.name;
            r1 = r4[8];
            r0 = typeof r2 === "string";
            if (!(typeof r2 === "string")) { block = 74; continue; }
            r2 = r2.length;
            r0 = r2 <= r1;
          case 74:
            if (!r0) { block = 94; continue; }
            r5 = r3.name;
            r2 = r5.trim;
            r2 = Reflect.apply(r2, r5, []);
            if (r2) { block = 98; continue; }
          case 94:
            r0 = null;
            return r0;
          case 98:
            r2 = r3.description;
            r1 = r4[9];
            r0 = typeof r2 === "string";
            if (!(typeof r2 === "string")) { block = 129; continue; }
            r2 = r2.length;
            r0 = r2 <= r1;
          case 129:
            if (r0) { block = 136; continue; }
            r0 = null;
            return r0;
          case 136:
            r2 = {name: null, description: null, modelInvocable: null};
            r4 = r3.name;
            r2.name = r4;
            r4 = r3.description;
            r2.description = r4;
            r3 = r3.modelInvocable;
            r0 = true;
            r0 = r3 === r0;
            r2.modelInvocable = r0;
            return r2;
        }
      }
    }, env);
  }

  // F10699 · parsePart
  function make10699(env) {
    return H.capture(function parsePart(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[3];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.isRecord;
            r3 = Reflect.apply(r3, r1, [r2]);
            if (!r3) { block = 65; continue; }
            r4 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r3 = r2.items;
            r3 = Reflect.apply(r5, r6, [r3]);
            if (r3) { block = 67; continue; }
          case 65:
            return r1;
          case 67:
            r3 = r2.savedAt;
            if (!(typeof r3 === "number")) { block = 170; continue; }
            r5 = H.globalValue("Number");
            r4 = r5.isSafeInteger;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (!r4) { block = 170; continue; }
            r0 = 0;
            if (r3 < r0) { block = 170; continue; }
            r6 = arg2;
            r5 = arg3;
            r4 = r2.items;
            r2 = r4.map;
            r6 = Reflect.apply(r2, r4, [r6]);
            r4 = r6.filter;
            r2 = make22745(r1);
            r4 = Reflect.apply(r4, r6, [r2]);
            r2 = r4.slice;
            r4 = Reflect.apply(r2, r4, [r0, r5]);
            r2 = {items: null, savedAt: null};
            r2.items = r4;
            r2.savedAt = r3;
            return r2;
          case 170:
            return r1;
        }
      }
    }, env);
  }

  // F10700 · parse
  function make10700(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = void 0;
              r0 = void 0;
              r2 = void 0;
              r3 = void 0;
              handler = 231;
              r6 = arg1;
              if (!r6) { block = 227; continue; }
              r1 = env;
              r5 = r6.length;
              r4 = r1[5];
              if (r5 > r4) { block = 227; continue; }
              r4 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.parse;
              r5 = Reflect.apply(r4, r5, [r6]);
              r0 = r5;
              r6 = r1[0];
              r4 = r1[1];
              r4 = r4[3];
              r4 = Reflect.apply(r6, r7, [r4]);
              r4 = r4.isRecord;
              r4 = Reflect.apply(r4, r7, [r5]);
              if (r4) { block = 92; continue; }
              handler = -1;
              r4 = null;
              return r4;
            case 92:
              handler = 231;
              r6 = r1[15];
              r4 = r0;
              r8 = r4.commands;
              r5 = r1[13];
              r0 = r1[6];
              r0 = Reflect.apply(r6, r7, [r8, r5, r0]);
              r2 = r0;
              r5 = r4.skills;
              r4 = r1[14];
              r1 = r1[7];
              r3 = Reflect.apply(r6, r7, [r5, r4, r1]);
              if (r0) { block = 157; continue; }
              r0 = r3;
              if (r0) { block = 157; continue; }
              handler = -1;
              r0 = null;
              return r0;
            case 157:
              handler = 231;
              r0 = r2;
              if (r0) { block = 167; continue; }
              r1 = {};
              block = 180; continue;
            case 167:
              handler = 231;
              r0 = {commands: null};
              r0.commands = r2;
              r1 = r0;
            case 180:
              handler = 231;
              r0 = {};
              r11 = r0;
              r10 = r1;
              r1 = H.spread(r11, r10);
              r1 = r3;
              if (r1) { block = 202; continue; }
              r1 = {};
              block = 215; continue;
            case 202:
              handler = 231;
              r2 = {skills: null};
              r2.skills = r3;
              r1 = r2;
            case 215:
              handler = 231;
              r11 = r0;
              r10 = r1;
              r1 = H.spread(r11, r10);
              handler = -1;
              return r0;
            case 227:
              handler = -1;
              r0 = null;
              return r0;
            case 231:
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

  // F10701 · readPartMemory
  function make10701(env) {
    return H.capture(function readPartMemory(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[11];
      r3 = r4.get;
      r2 = arg1;
      r4 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      r2 = null;
      if (r4) {
        r3 = arg2;
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, [r4]);
        if (!(!(r3 == r0))) {
          r3 = null;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F10702 · loadPart
  function make10702(env) {
    return H.capture(function loadPart(arg1, arg2) {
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

  // F10703 · _loadPart
  function make10703(env) {
    return H.capture(function _loadPart() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22746(r4);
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

  // F10704 · readCommandCatalogCommandsMemory
  function make10704(env) {
    return H.capture(function readCommandCatalogCommandsMemory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[3];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.identitySegment;
      r2 = arg1;
      r3 = Reflect.apply(r3, r0, [r2]);
      r2 = "@dsh/command-catalog/v1/";
      r3 = r2 + r3;
      r2 = r1[11];
      r1 = r2.get;
      r2 = Reflect.apply(r1, r2, [r3]);
      r0 = null;
      r1 = null;
      if (r2) {
        r2 = r2.commands;
        if (!(!(r2 == r0))) {
          r2 = null;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F10705 · readCommandCatalogSkillsMemory
  function make10705(env) {
    return H.capture(function readCommandCatalogSkillsMemory(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[3];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.identitySegment;
      r2 = arg1;
      r3 = Reflect.apply(r3, r0, [r2]);
      r2 = "@dsh/command-catalog/v1/";
      r4 = r2 + r3;
      r2 = globalThis;
      r3 = H.globalValue("encodeURIComponent");
      r2 = arg2;
      r3 = Reflect.apply(r3, r0, [r2]);
      r2 = "/skills/";
      r2 = r4 + r2;
      r3 = r2 + r3;
      r2 = r1[11];
      r1 = r2.get;
      r2 = Reflect.apply(r1, r2, [r3]);
      r0 = null;
      r1 = null;
      if (r2) {
        r2 = r2.skills;
        if (!(!(r2 == r0))) {
          r2 = null;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F10706 · loadCommandCatalogCommands
  function make10706(env) {
    return H.capture(function loadCommandCatalogCommands(arg1) {
      const value = env[18];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      const value7 = "@dsh/command-catalog/v1/" + value6;
      const value8 = make22747(void 0);
      return value(value7, value8);
    }, env);
  }

  // F10707 · loadCommandCatalogSkills
  function make10707(env) {
    return H.capture(function loadCommandCatalogSkills(arg1, arg2) {
      const value = env[18];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      const value7 = "@dsh/command-catalog/v1/" + value6;
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value8 = global_encodeURIComponent(arg2);
      const value9 = value7 + "/skills/";
      const value10 = value9 + value8;
      const value11 = make22748(void 0);
      return value(value10, value11);
    }, env);
  }

  // F10708 · saveCommandCatalogCommands
  function make10708(env) {
    return H.capture(function saveCommandCatalogCommands(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r5 = arg2;
      r4 = r5.map;
      r3 = r6[13];
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.filter;
      r1 = void 0;
      r3 = make22750(r1);
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r4.slice;
      r2 = r6[6];
      r0 = 0;
      r8 = Reflect.apply(r3, r4, [r0, r2]);
      r3 = r8.length;
      if (!(r3 === r0)) {
        r5 = arg1;
        r7 = r6[0];
        r4 = r6[1];
        r3 = r4[3];
        r3 = Reflect.apply(r7, r1, [r3]);
        r3 = r3.identitySegment;
        r5 = Reflect.apply(r3, r1, [r5]);
        r3 = "@dsh/command-catalog/v1/";
        r5 = r3 + r5;
        r3 = H.scope(env);
        r3[0] = r5;
        r9 = "commands";
        r3[1] = r9;
        r3[2] = r8;
        r4 = r4[3];
        r4 = Reflect.apply(r7, r1, [r4]);
        r4 = r4.enqueueWrite;
        r6 = r6[2];
        r6 = r6.default;
        r3 = make22749(r3);
        r3 = Reflect.apply(r6, r1, [r3]);
        r3 = Reflect.apply(r4, r1, [r5, r3]);
        return r3;
      }
      r3 = globalThis;
      r4 = H.globalValue("Promise");
      r3 = r4.resolve;
      r3 = Reflect.apply(r3, r4, []);
      return r3;
    }, env);
  }

  // F10709 · saveCommandCatalogSkills
  function make10709(env) {
    return H.capture(function saveCommandCatalogSkills(arg1, arg2, arg3) {
      const get_map = arg3.map;
      const value = env[14];
      const value2 = Reflect.apply(get_map, arg3, [value]);
      const get_filter = value2.filter;
      const value3 = make22751(void 0);
      const value4 = Reflect.apply(get_filter, value2, [value3]);
      const get_slice = value4.slice;
      const value5 = env[7];
      const value6 = Reflect.apply(get_slice, value4, [0, value5]);
      const value7 = env[0];
      const value8 = env[1];
      const value9 = value8[3];
      const value10 = value7(value9);
      const get_identitySegment = value10.identitySegment;
      const value11 = get_identitySegment(arg1);
      const value12 = "@dsh/command-catalog/v1/" + value11;
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value13 = global_encodeURIComponent(arg2);
      const value14 = value12 + "/skills/";
      const value15 = value14 + value13;
      const scope = H.scope(env);
      scope[0] = value15;
      scope[1] = "skills";
      scope[2] = value6;
      const value16 = value8[3];
      const value17 = value7(value16);
      const get_enqueueWrite = value17.enqueueWrite;
      const value18 = env[2];
      const get_default = value18.default;
      const value19 = make22749(scope);
      const value20 = get_default(value19);
      return get_enqueueWrite(value15, value20);
    }, env);
  }

  // F10710 · forgetCommandCatalogCommands
  function make10710(env) {
    return H.capture(function forgetCommandCatalogCommands(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F10711 · _forgetCommandCatalogCommands
  function make10711(env) {
    return H.capture(function _forgetCommandCatalogCommands() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22752(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F10712 · clearCommandCatalogCaches
  function make10712(env) {
    return H.capture(function clearCommandCatalogCaches(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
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

  // F10713 · _clearCommandCatalogCaches
  function make10713(env) {
    return H.capture(function _clearCommandCatalogCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22753(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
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

  // F10714 · commandCatalogCacheBytes
  function make10714(env) {
    return H.capture(function commandCatalogCacheBytes() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_bytesByPrefix = value4.bytesByPrefix;
      const value5 = env[22];
      return get_bytesByPrefix(value5);
    }, env);
  }

  // F10715 · clearAllCommandCatalogCaches
  function make10715(env) {
    return H.capture(function clearAllCommandCatalogCaches() {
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

  // F10716 · _clearAllCommandCatalogCaches
  function make10716(env) {
    return H.capture(function _clearAllCommandCatalogCaches() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22754(r4);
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

  // F22745
  function make22745(env) {
    return H.capture(function fn22745(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F22746
  function make22746(env) {
    return H.capture(function fn22746(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31767(scope));
    }, env);
  }

  // F22747
  function make22747(env) {
    return H.capture(function fn22747(arg1) {
      return arg1.commands;
    }, env);
  }

  // F22748
  function make22748(env) {
    return H.capture(function fn22748(arg1) {
      return arg1.skills;
    }, env);
  }

  // F22749
  function make22749(env) {
    return H.capture(function fn22749() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31768(scope));
    }, env);
  }

  // F22750
  function make22750(env) {
    return H.capture(function fn22750(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F22751
  function make22751(env) {
    return H.capture(function fn22751(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F22752
  function make22752(env) {
    return H.capture(function fn22752(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31769(scope));
    }, env);
  }

  // F22753
  function make22753(env) {
    return H.capture(function fn22753(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make31770(scope));
    }, env);
  }

  // F22754
  function make22754(env) {
    return H.capture(function fn22754() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make31771(scope));
    }, env);
  }

  // F31767 · ?anon_0_
  function make31767(env) {
    return H.capture(function fn31767(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 564; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = null;
              if (r6 === r7) { block = 530; continue; }
            case 51:
              handler = 502;
              r2 = r4;
              r1[8] = r4;
              r6 = r1[7];
              if (r11 === r6) { block = 331; continue; }
              if (r5 === r6) { block = 312; continue; }
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 280; continue; }
              r12 = r1[3];
              r6 = r1[4];
              r12 = Reflect.apply(r12, r9, [r0]);
              r6[2] = r12;
              r6 = r6[2];
              if (r6) { block = 133; continue; }
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 133:
              handler = 502;
              r6 = r1[4];
              r12 = r1[5];
              r14 = r12[17];
              r13 = r6[0];
              r12 = r6[1];
              r12 = Reflect.apply(r14, r9, [r13, r12]);
              r6[3] = r12;
              r12 = r6[3];
              r6 = r1[4];
              if (r12) { block = 253; continue; }
              r12 = r1[5];
              r15 = r12[11];
              r14 = r15.set;
              r13 = r6[0];
              r12 = r6[2];
              r12 = Reflect.apply(r14, r15, [r13, r12]);
              r13 = r6[1];
              r12 = r6[2];
              r12 = Reflect.apply(r13, r9, [r12]);
              r1[2] = r12;
              if (!(r12 == r8)) { block = 226; continue; }
              r1[2] = r8;
            case 226:
              handler = 502;
              r13 = r1[2];
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 253:
              handler = 502;
              r12 = r6[3];
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 280:
              handler = 502;
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 303:
              handler = 502;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 312:
              handler = 502;
              r1[6] = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 331:
              handler = 502;
              if (r3 === r5) { block = 493; continue; }
              if (r3 === r4) { block = 474; continue; }
              r1[5] = r10;
              r6 = H.scope(null);
              r1[4] = r6;
              r14 = r1[0];
              r6[0] = r14;
              r12 = r1[1];
              r6[1] = r12;
              r6[2] = r9;
              r6[3] = r9;
              r6 = r10[17];
              r12 = Reflect.apply(r6, r9, [r14, r12]);
              if (r12) { block = 455; continue; }
              r1[6] = r5;
              r6 = r10[16];
              r1[3] = r6;
              r6 = r10[3];
              r13 = r6.default;
              r6 = r13.getItem;
              r13 = Reflect.apply(r6, r13, [r14]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 455:
              handler = 502;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 474:
              handler = 502;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 493:
              handler = 502;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 502:
              handler = -1;
              r6 = caught;
              r12 = r1[6];
              if (r11 === r12) { block = 521; continue; }
              r1[7] = r5;
              block = 51; continue;
            case 521:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 530:
              handler = -1;
              if (r3 === r5) { block = 562; continue; }
              if (r3 === r4) { block = 550; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 550:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 562:
              handler = -1;
              throw r0;
            case 564:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F31768 · ?anon_0_
  function make31768(env) {
    return H.capture(function fn31768() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 737; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = 4;
              r11 = globalThis;
              r10 = env.p;
              r9 = void 0;
              r8 = r10.p;
              if (r6 === r7) { block = 703; continue; }
            case 58:
              handler = 662;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r13 === r6) { block = 262; continue; }
              if (r5 === r6) { block = 243; continue; }
              if (r4 === r6) { block = 220; continue; }
              if (r7 === r6) { block = 149; continue; }
              if (r3 === r5) { block = 140; continue; }
              if (r3 === r4) { block = 121; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 121:
              handler = 662;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 140:
              handler = 662;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 149:
              handler = 662;
              if (r3 === r5) { block = 211; continue; }
              if (r3 === r4) { block = 188; continue; }
              r6 = r1[0];
              r14 = Reflect.apply(r6, r9, [r0]);
              if (r14) { block = 171; continue; }
              r14 = {};
            case 171:
              handler = 662;
              r6 = r1[1];
              r6[0] = r14;
              r1[3] = r13;
              block = 392; continue;
            case 188:
              handler = 662;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 211:
              handler = 662;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 220:
              handler = 662;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 243:
              handler = 662;
              r14 = r1[1];
              r1[3] = r13;
              r6 = {};
              r14[0] = r6;
              block = 392; continue;
            case 262:
              handler = 662;
              if (r3 === r5) { block = 653; continue; }
              if (r3 === r4) { block = 634; continue; }
              r1[2] = r10;
              r14 = H.scope(null);
              r1[1] = r14;
              r14[1] = r9;
              r14[2] = r9;
              r6 = {};
              r14[0] = r6;
              r16 = r8[11];
              r15 = r16.get;
              r6 = r10[0];
              r6 = Reflect.apply(r15, r16, [r6]);
              if (r6) { block = 388; continue; }
              r1[3] = r5;
              r15 = r8[16];
              r1[0] = r15;
              r15 = r8[3];
              r17 = r15.default;
              r16 = r17.getItem;
              r15 = r10[0];
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 388:
              handler = 662;
              r14[0] = r6;
            case 392:
              handler = 662;
              r14 = r1[1];
              r17 = r1[2];
              r6 = {};
              r20 = r14[0];
              r21 = r6;
              r15 = H.spread(r21, r20);
              r16 = r17[1];
              r15 = {items: null, savedAt: null};
              r17 = r17[2];
              r15.items = r17;
              r18 = H.globalValue("Date");
              r17 = r18.now;
              r17 = Reflect.apply(r17, r18, []);
              r15.savedAt = r17;
              H.own(r6, r16, r15, true);
              r14[1] = r6;
              r14 = r1[1];
              r1[3] = r4;
              r16 = H.globalValue("JSON");
              r15 = r16.stringify;
              r6 = r14[1];
              r6 = Reflect.apply(r15, r16, [r6]);
              r14[2] = r6;
              r1[3] = r13;
              r14 = r1[1];
              r6 = r1[2];
              r14 = r14[2];
              r14 = r14.length;
              r6 = r6.p;
              r6 = r6[5];
              if (r14 > r6) { block = 615; continue; }
              r6 = r1[1];
              r14 = r1[2];
              r15 = r14.p;
              r19 = r15[11];
              r18 = r19.set;
              r17 = r14[0];
              r16 = r6[1];
              r16 = Reflect.apply(r18, r19, [r17, r16]);
              r15 = r15[3];
              r16 = r15.default;
              r15 = r16.setItem;
              r14 = r14[0];
              r6 = r6[2];
              r14 = Reflect.apply(r15, r16, [r14, r6]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 615:
              handler = 662;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 634:
              handler = 662;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 653:
              handler = 662;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 662:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 694; continue; }
              if (r5 === r14) { block = 685; continue; }
              r1[4] = r4;
              block = 58; continue;
            case 685:
              handler = -1;
              r1[4] = r5;
              block = 58; continue;
            case 694:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 703:
              handler = -1;
              if (r3 === r5) { block = 735; continue; }
              if (r3 === r4) { block = 723; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 723:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 735:
              handler = -1;
              throw r0;
            case 737:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31769 · ?anon_0_
  function make31769(env) {
    return H.capture(function fn31769(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 306; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 269; continue; }
              handler = 258;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 258;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 258;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 258;
              r5 = 1;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r8 = env.p;
              r10 = r1[0];
              r9 = r8[12];
              r7 = void 0;
              r9 = Reflect.apply(r9, r7, [r10]);
              r11 = r8[11];
              r10 = r11.delete;
              r10 = Reflect.apply(r10, r11, [r9]);
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r8 = Reflect.apply(r10, r7, [r8]);
              r8 = r8.removeByKey;
              r9 = Reflect.apply(r8, r7, [r9]);
              r8 = r9.catch;
              r7 = make36554(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 230:
              handler = 258;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 258;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 258:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 269:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 292; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 292:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 304:
              handler = -1;
              throw r0;
            case 306:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31770 · ?anon_0_
  function make31770(env) {
    return H.capture(function fn31770(arg1) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 601; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = "/";
              if (r12 === r7) { block = 567; continue; }
            case 53:
              handler = 532;
              r2 = r4;
              r1[9] = r4;
              r12 = r1[8];
              if (r11 === r12) { block = 260; continue; }
              if (r5 === r12) { block = 240; continue; }
              if (r4 === r12) { block = 137; continue; }
              if (r3 === r5) { block = 128; continue; }
              if (r3 === r4) { block = 109; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 109:
              handler = 532;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 128:
              handler = 532;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 137:
              handler = 532;
              if (r3 === r5) { block = 231; continue; }
              if (r3 === r4) { block = 212; continue; }
              r12 = r1[4];
              r13 = r1[5];
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.removeByPrefix;
              r12 = r12[0];
              r13 = Reflect.apply(r13, r10, [r12]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 212:
              handler = 532;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 231:
              handler = 532;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 240:
              handler = 532;
              r12 = r1[6];
              r6 = r12;
              r1[7] = r11;
              r13 = r1[2];
              H.close(r13, true);
              throw r12;
            case 260:
              handler = 532;
              if (r3 === r5) { block = 523; continue; }
              if (r3 === r4) { block = 504; continue; }
              r1[5] = r9;
              r14 = H.scope(null);
              r1[4] = r14;
              r13 = r1[0];
              r14[0] = r10;
              r12 = r9[12];
              r13 = Reflect.apply(r12, r10, [r13]);
              r12 = r13 + r8;
              r14[0] = r12;
              r15 = r9[11];
              r14 = r15.delete;
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[1] = r11;
              r14 = r15.keys;
              r18 = Reflect.apply(r14, r15, []);
              r14 = [];
              r17 = r1[1];
              r19 = r14;
              r15 = H.append(r19, r18, r17);
              r1[1] = r15;
              r1[3] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[3] = r15;
              r1[2] = r14;
            case 377:
              handler = 532;
              r15 = r1[3];
              r14 = r1[2];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[2] = r14;
              if (r14 === r10) { block = 434; continue; }
              r1[7] = r5;
              r14 = r16.startsWith;
              r14 = Reflect.apply(r14, r16, [r12]);
              if (!r14) { block = 428; continue; }
              r15 = r9[11];
              r14 = r15.delete;
              r14 = Reflect.apply(r14, r15, [r16]);
            case 428:
              handler = 532;
              r1[7] = r11;
              block = 377; continue;
            case 434:
              handler = 532;
              r14 = r9[0];
              r12 = r9[1];
              r12 = r12[3];
              r12 = Reflect.apply(r14, r10, [r12]);
              r12 = r12.removeByKey;
              r14 = Reflect.apply(r12, r10, [r13]);
              r13 = r14.catch;
              r12 = make36555(r10);
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 504:
              handler = 532;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 523:
              handler = 532;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 532:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[6] = r12;
              r12 = r1[7];
              if (r11 === r12) { block = 558; continue; }
              r1[8] = r5;
              block = 53; continue;
            case 558:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 567:
              handler = -1;
              if (r3 === r5) { block = 599; continue; }
              if (r3 === r4) { block = 587; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 587:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 599:
              handler = -1;
              throw r0;
            case 601:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F31771 · ?anon_0_
  function make31771(env) {
    return H.capture(function fn31771() {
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
              if (r0 === r4) { block = 279; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 242; continue; }
              handler = 231;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 231;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 231;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 231;
              r5 = 1;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 203; continue; }
              r7 = env.p;
              r9 = r7[11];
              r8 = r9.clear;
              r8 = Reflect.apply(r8, r9, []);
              r10 = r7[0];
              r8 = r7[1];
              r8 = r8[3];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.removeByPrefix;
              r7 = r7[22];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 203:
              handler = 231;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 222:
              handler = 231;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 231:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 242:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 265; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 265:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 277:
              handler = -1;
              throw r0;
            case 279:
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

  // F36554
  function make36554(env) {
    return H.capture(function fn36554() {
      return void 0;
    }, env);
  }

  // F36555
  function make36555(env) {
    return H.capture(function fn36555() {
      return void 0;
    }, env);
  }

  return make1490(void 0);
};
