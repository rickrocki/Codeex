// Metro 1772 · agentPresetDomain
module.exports = function(H) {
  // F1773
  function make1773(env) {
    return H.capture(function module1772(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.agentPresetDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {agentPresets: null, readAgentPreset: null, copyAgentPreset: null, removeAgentPreset: null, setDefaultAgentPreset: null};
      value5.agentPresets = make12217(scope);
      value5.readAgentPreset = make12218(scope);
      value5.copyAgentPreset = make12219(scope);
      value5.removeAgentPreset = make12220(scope);
      value5.setDefaultAgentPreset = make12221(scope);
      exports.agentPresetDomain = value5;
      return void 0;
    }, env);
  }

  // F12217 · agentPresets
  function make12217(env) {
    return H.capture(function agentPresets(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23622(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12218 · readAgentPreset
  function make12218(env) {
    return H.capture(function readAgentPreset(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23623(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12219 · copyAgentPreset
  function make12219(env) {
    return H.capture(function copyAgentPreset(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23624(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12220 · removeAgentPreset
  function make12220(env) {
    return H.capture(function removeAgentPreset(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23625(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12221 · setDefaultAgentPreset
  function make12221(env) {
    return H.capture(function setDefaultAgentPreset(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23626(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23622
  function make23622(env) {
    return H.capture(function fn23622() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32226(scope));
    }, env);
  }

  // F23623
  function make23623(env) {
    return H.capture(function fn23623() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32227(scope));
    }, env);
  }

  // F23624
  function make23624(env) {
    return H.capture(function fn23624() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32228(scope));
    }, env);
  }

  // F23625
  function make23625(env) {
    return H.capture(function fn23625() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32229(scope));
    }, env);
  }

  // F23626
  function make23626(env) {
    return H.capture(function fn23626() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32230(scope));
    }, env);
  }

  // F32226 · ?anon_0_
  function make32226(env) {
    return H.capture(function fn32226() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 690; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 653; continue; }
              handler = 642;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 381; continue; }
              r5 = 1;
              if (r5 === r7) { block = 288; continue; }
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 260; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.toCatalogFetch;
              r8 = r7[1];
              r11 = globalThis;
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r7 = r7[1];
              r7 = r7.presets;
              r7 = Reflect.apply(r11, r12, [r7]);
              if (r7) { block = 165; continue; }
              r12 = [];
              block = 179; continue;
            case 165:
              handler = 642;
              r7 = r1[0];
              r7 = r7[1];
              r12 = r7.presets;
            case 179:
              handler = 642;
              r7 = {presets: null, authorable: null, hasDocument: null};
              r11 = r1[0];
              r7.presets = r12;
              r12 = r11[1];
              r13 = r12.authorable;
              r12 = true;
              r13 = r13 === r12;
              r7.authorable = r13;
              r11 = r11[1];
              r11 = r11.hasDocument;
              r11 = r11 === r12;
              r7.hasDocument = r11;
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 260:
              handler = 642;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 279:
              handler = 642;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 288:
              handler = 642;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 353; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 353:
              handler = 642;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 372:
              handler = 642;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 381:
              handler = 642;
              r5 = 1;
              if (r3 === r5) { block = 633; continue; }
              if (r3 === r4) { block = 614; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r16 = r13.API_BASE;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.agentPresets;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r13, r14, [r7]);
              r13 = r7.catalogRevQuery;
              r7 = r11[0];
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 614:
              handler = 642;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 633:
              handler = 642;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 642:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 653:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 688; continue; }
              if (r3 === r4) { block = 676; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 676:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 688:
              handler = -1;
              throw r0;
            case 690:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32227 · ?anon_0_
  function make32227(env) {
    return H.capture(function fn32227() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 865; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 828; continue; }
              handler = 817;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 552; continue; }
              r5 = 1;
              if (r5 === r7) { block = 459; continue; }
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 431; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r7 = r7.agentPreset;
              if (!(typeof r7 === "string")) { block = 126; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.agentPreset;
              if (r7) { block = 136; continue; }
            case 126:
              handler = 817;
              r7 = r1[1];
              r8 = r7[0];
              block = 150; continue;
            case 136:
              handler = 817;
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.agentPreset;
            case 150:
              handler = 817;
              r7 = r1[0];
              r7[2] = r8;
              r8 = {agentPreset: null, trust: null, content: null};
              r9 = r7[2];
              r8.agentPreset = r9;
              r7 = r7[1];
              r7 = r7.trust;
              r9 = "system";
              if (!(typeof r7 === "string")) { block = 212; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r9 = r7.trust;
            case 212:
              handler = 817;
              r7 = r1[0];
              r8.trust = r9;
              r7 = r7[1];
              r7 = r7.content;
              r9 = "";
              if (!(typeof r7 === "string")) { block = 254; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r9 = r7.content;
            case 254:
              handler = 817;
              r7 = r1[0];
              r8.content = r9;
              r7 = r7[1];
              r7 = r7.name;
              if (!(typeof r7 === "string")) { block = 295; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.name;
              if (r7) { block = 299; continue; }
            case 295:
              handler = 817;
              r9 = {};
              block = 325; continue;
            case 299:
              handler = 817;
              r10 = r1[0];
              r7 = {name: null};
              r10 = r10[1];
              r10 = r10.name;
              r7.name = r10;
              r9 = r7;
            case 325:
              handler = 817;
              r7 = r1[0];
              r18 = r8;
              r17 = r9;
              r9 = H.spread(r18, r17);
              r7 = r7[1];
              r7 = r7.description;
              if (!(typeof r7 === "string")) { block = 372; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.description;
              if (r7) { block = 376; continue; }
            case 372:
              handler = 817;
              r7 = {};
              block = 402; continue;
            case 376:
              handler = 817;
              r10 = r1[0];
              r9 = {description: null};
              r10 = r10[1];
              r10 = r10.description;
              r9.description = r10;
              r7 = r9;
            case 402:
              handler = 817;
              r18 = r8;
              r17 = r7;
              r7 = H.spread(r18, r17);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 431:
              handler = 817;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 450:
              handler = 817;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 459:
              handler = 817;
              if (r3 === r5) { block = 543; continue; }
              if (r3 === r4) { block = 524; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 524:
              handler = 817;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 543:
              handler = 817;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 552:
              handler = 817;
              r5 = 1;
              if (r3 === r5) { block = 808; continue; }
              if (r3 === r4) { block = 789; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r7[2] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.readAgentPreset;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {agentPreset: null};
              r14 = r14[0];
              r11.agentPreset = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 789:
              handler = 817;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 808:
              handler = 817;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 817:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 828:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 863; continue; }
              if (r3 === r4) { block = 851; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 851:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 863:
              handler = -1;
              throw r0;
            case 865:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32228 · ?anon_0_
  function make32228(env) {
    return H.capture(function fn32228() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 643; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 606; continue; }
              handler = 595;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 284; continue; }
              r5 = 1;
              if (r5 === r7) { block = 191; continue; }
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 163; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r7 = r7.agentPreset;
              if (!(typeof r7 === "string")) { block = 120; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.agentPreset;
              if (r7) { block = 130; continue; }
            case 120:
              handler = 595;
              r7 = r1[1];
              r8 = r7[1];
              block = 144; continue;
            case 130:
              handler = 595;
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.agentPreset;
            case 144:
              handler = 595;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 163:
              handler = 595;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 182:
              handler = 595;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 191:
              handler = 595;
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 256; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[3];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 256:
              handler = 595;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 275:
              handler = 595;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 284:
              handler = 595;
              r5 = 1;
              if (r3 === r5) { block = 586; continue; }
              if (r3 === r4) { block = 567; continue; }
              r16 = env.p;
              r1[1] = r16;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r16[3];
              r9 = r10.request;
              r12 = r16[3];
              r8 = r12.base;
              r7 = r16.p;
              r11 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r11, r13, [r14]);
              r15 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r14 = r7.copyAgentPreset;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r14 = r16[3];
              r13 = r14.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r15 = r16[2];
              if (r15) { block = 492; continue; }
              r11 = {from: null, agentPreset: null};
              r14 = r16[0];
              r11.from = r14;
              r14 = r16[1];
              r11.agentPreset = r14;
              block = 525; continue;
            case 492:
              handler = 595;
              r14 = {from: null, agentPreset: null, name: null};
              r17 = r16[0];
              r14.from = r17;
              r16 = r16[1];
              r14.agentPreset = r16;
              r14.name = r15;
              r11 = r14;
            case 525:
              handler = 595;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 567:
              handler = 595;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 586:
              handler = 595;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 595:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 606:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 641; continue; }
              if (r3 === r4) { block = 629; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 629:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 641:
              handler = -1;
              throw r0;
            case 643:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32229 · ?anon_0_
  function make32229(env) {
    return H.capture(function fn32229() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 519; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 482; continue; }
              handler = 471;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 471;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 471;
              r5 = 1;
              if (r3 === r5) { block = 462; continue; }
              if (r3 === r4) { block = 443; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.removeAgentPreset;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {agentPreset: null};
              r14 = r14[0];
              r11.agentPreset = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 443:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 462:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 471:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 482:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 505; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 505:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 517:
              handler = -1;
              throw r0;
            case 519:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32230 · ?anon_0_
  function make32230(env) {
    return H.capture(function fn32230() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 519; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 482; continue; }
              handler = 471;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 471;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 471;
              r5 = 1;
              if (r3 === r5) { block = 462; continue; }
              if (r3 === r4) { block = 443; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.defaultAgentPreset;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {agentPreset: null};
              r14 = r14[0];
              r11.agentPreset = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 443:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 462:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 471:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 482:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 505; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 505:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 517:
              handler = -1;
              throw r0;
            case 519:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make1773(void 0);
};
