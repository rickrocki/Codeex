// Metro 1801 · extensionDomain
module.exports = function(H) {
  // F1802
  function make1802(env) {
    return H.capture(function module1801(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_normalizeExtensionCards = make12566(scope);
      scope[4] = fn_normalizeExtensionCards;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.extensionDomain = void 0;
      exports.normalizeExtensionCards = fn_normalizeExtensionCards;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = make12567(void 0);
      const value5 = {extensionCards: null, extensionCardState: null, extensionAction: null, extensionData: null, extensionDevPackages: null, extensionDevFile: null, extensionDevArchive: null, extensionCatalog: null, extensionCatalogFile: null, extensionCatalogArchive: null};
      value5.extensionCards = make12568(scope);
      value5.extensionCardState = make12569(scope);
      value5.extensionAction = make12570(scope);
      value5.extensionData = make12571(scope);
      value5.extensionDevPackages = make12572(scope);
      value5.extensionDevFile = make12573(scope);
      value5.extensionDevArchive = make12574(scope);
      value5.extensionCatalog = make12575(scope);
      value5.extensionCatalogFile = make12576(scope);
      value5.extensionCatalogArchive = make12577(scope);
      exports.extensionDomain = value5;
      return void 0;
    }, env);
  }

  // F12566 · normalizeExtensionCards
  function make12566(env) {
    return H.capture(function normalizeExtensionCards(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r1 = arg1;
              r6 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r2 = globalThis;
              r3 = H.globalValue("Array");
              r0 = r3.isArray;
              r3 = Reflect.apply(r0, r3, [r1]);
              r0 = [];
              if (r3) { block = 41; continue; }
              return r0;
            case 41:
              handler = -1;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r16 = r3;
              r2 = Reflect.construct(r2, []);
              r5 = H.isObject(r2) ? r2 : r3;
              r4 = r1;
              r2 = H.begin(r4);
              r1 = "";
            case 72:
              handler = -1;
              r11 = r4;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r11 = r2;
              if (r11 === r6) { block = 382; continue; }
              handler = 375;
              r9 = r12;
              r11 = r10[3];
              r11 = Reflect.apply(r11, r6, [r12]);
              if (r11) { block = 106; continue; }
              block = 72; continue;
            case 106:
              handler = 375;
              r11 = r9;
              r12 = r11.cardId;
              r11 = r1;
              if (!(typeof r12 === "string")) { block = 144; continue; }
              r12 = r9;
              r13 = r12.cardId;
              r12 = r13.trim;
              r11 = Reflect.apply(r12, r13, []);
            case 144:
              handler = 375;
              r8 = r11;
              r11 = r9;
              r12 = r11.extension;
              r11 = r1;
              if (!(typeof r12 === "string")) { block = 185; continue; }
              r12 = r9;
              r13 = r12.extension;
              r12 = r13.trim;
              r11 = Reflect.apply(r12, r13, []);
            case 185:
              handler = 375;
              r7 = r11;
              r11 = r8;
              if (r11 === r1) { block = 370; continue; }
              r11 = r7;
              if (r11 === r1) { block = 370; continue; }
              r12 = r5.has;
              r11 = r8;
              r11 = Reflect.apply(r12, r5, [r11]);
              if (r11) { block = 370; continue; }
              r11 = r5.add;
              r13 = r8;
              r11 = Reflect.apply(r11, r5, [r13]);
              r12 = r0.push;
              r11 = {cardId: null, extension: null, title: null, detail: null, updatedAt: null};
              r11.cardId = r13;
              r13 = r7;
              r11.extension = r13;
              r13 = r9;
              r14 = r13.title;
              r13 = r1;
              if (!(typeof r14 === "string")) { block = 293; continue; }
              r14 = r9;
              r13 = r14.title;
            case 293:
              handler = 375;
              r11.title = r13;
              r13 = r9;
              r14 = r13.detail;
              r13 = r1;
              if (!(typeof r14 === "string")) { block = 324; continue; }
              r14 = r9;
              r13 = r14.detail;
            case 324:
              handler = 375;
              r11.detail = r13;
              r13 = r9;
              r14 = r13.updatedAt;
              r13 = 0;
              if (!(typeof r14 === "number")) { block = 356; continue; }
              r14 = r9;
              r13 = r14.updatedAt;
            case 356:
              handler = 375;
              r11.updatedAt = r13;
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 72; continue;
            case 370:
              handler = 375;
              block = 72; continue;
            case 375:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 382:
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

  // F12567 · isRecord
  function make12567(env) {
    return H.capture(function isRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F12568 · extensionCards
  function make12568(env) {
    return H.capture(function extensionCards(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23794(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12569 · extensionCardState
  function make12569(env) {
    return H.capture(function extensionCardState(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23795(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12570 · extensionAction
  function make12570(env) {
    return H.capture(function extensionAction(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23796(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12571 · extensionData
  function make12571(env) {
    return H.capture(function extensionData(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23797(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12572 · extensionDevPackages
  function make12572(env) {
    return H.capture(function extensionDevPackages() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23798(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12573 · extensionDevFile
  function make12573(env) {
    return H.capture(function extensionDevFile(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23799(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12574 · extensionDevArchive
  function make12574(env) {
    return H.capture(function extensionDevArchive(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23800(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12575 · extensionCatalog
  function make12575(env) {
    return H.capture(function extensionCatalog() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23801(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12576 · extensionCatalogFile
  function make12576(env) {
    return H.capture(function extensionCatalogFile(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23802(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12577 · extensionCatalogArchive
  function make12577(env) {
    return H.capture(function extensionCatalogArchive(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23803(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23794
  function make23794(env) {
    return H.capture(function fn23794() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32365(scope));
    }, env);
  }

  // F23795
  function make23795(env) {
    return H.capture(function fn23795() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32366(scope));
    }, env);
  }

  // F23796
  function make23796(env) {
    return H.capture(function fn23796() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32367(scope));
    }, env);
  }

  // F23797
  function make23797(env) {
    return H.capture(function fn23797() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make32368(scope));
    }, env);
  }

  // F23798
  function make23798(env) {
    return H.capture(function fn23798() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32369(scope));
    }, env);
  }

  // F23799
  function make23799(env) {
    return H.capture(function fn23799() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32370(scope));
    }, env);
  }

  // F23800
  function make23800(env) {
    return H.capture(function fn23800() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32371(scope));
    }, env);
  }

  // F23801
  function make23801(env) {
    return H.capture(function fn23801() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32372(scope));
    }, env);
  }

  // F23802
  function make23802(env) {
    return H.capture(function fn23802() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32373(scope));
    }, env);
  }

  // F23803
  function make23803(env) {
    return H.capture(function fn23803() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32374(scope));
    }, env);
  }

  // F32365 · ?anon_0_
  function make32365(env) {
    return H.capture(function fn32365() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 550; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 513; continue; }
              handler = 502;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 260; continue; }
              r5 = 1;
              if (r5 === r7) { block = 167; continue; }
              if (r3 === r5) { block = 158; continue; }
              if (r3 === r4) { block = 139; continue; }
              r10 = r1[0];
              r7 = r1[1];
              r10[1] = r0;
              r7 = r7.p;
              r9 = r7[4];
              r11 = r10[1];
              r8 = void 0;
              r7 = void 0;
              if (!r11) { block = 115; continue; }
              r10 = r10[1];
              r7 = r10.cards;
            case 115:
              handler = 502;
              r8 = Reflect.apply(r9, r8, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 139:
              handler = 502;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 158:
              handler = 502;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 167:
              handler = 502;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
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
            case 232:
              handler = 502;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 251:
              handler = 502;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 260:
              handler = 502;
              r5 = 1;
              if (r3 === r5) { block = 493; continue; }
              if (r3 === r4) { block = 474; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r13, r15, [r14]);
              r17 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r20 = r7.extensionCards;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r18 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?sessionId=";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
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
            case 474:
              handler = 502;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 493:
              handler = 502;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 502:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 513:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 548; continue; }
              if (r3 === r4) { block = 536; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 536:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 548:
              handler = -1;
              throw r0;
            case 550:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32366 · ?anon_0_
  function make32366(env) {
    return H.capture(function fn32366() {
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
              if (r0 === r4) { block = 509; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 472; continue; }
              handler = 461;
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
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 461;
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
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 461;
              r5 = 1;
              if (r3 === r5) { block = 452; continue; }
              if (r3 === r4) { block = 433; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.extensionCardState;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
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
            case 433:
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 452:
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 461:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 472:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 507; continue; }
              if (r3 === r4) { block = 495; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 495:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 507:
              handler = -1;
              throw r0;
            case 509:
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

  // F32367 · ?anon_0_
  function make32367(env) {
    return H.capture(function fn32367() {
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
              if (r0 === r4) { block = 805; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 768; continue; }
              handler = 757;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 506; continue; }
              r5 = 1;
              if (r5 === r7) { block = 396; continue; }
              if (r3 === r5) { block = 387; continue; }
              if (r3 === r4) { block = 368; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r8 = r8[3];
              r7 = r7[1];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 146; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {ok: false, code: "extension-action-bad-response"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 146:
              handler = 757;
              r7 = r1[0];
              r8 = {ok: null};
              r10 = r7[1];
              r11 = r10.ok;
              r10 = true;
              r10 = r11 === r10;
              r8.ok = r10;
              r7 = r7[1];
              r7 = r7.code;
              if (typeof r7 === "string") { block = 196; continue; }
              r10 = {};
              block = 222; continue;
            case 196:
              handler = 757;
              r11 = r1[0];
              r7 = {code: null};
              r11 = r11[1];
              r11 = r11.code;
              r7.code = r11;
              r10 = r7;
            case 222:
              handler = 757;
              r7 = r1[0];
              r18 = r8;
              r17 = r10;
              r10 = H.spread(r18, r17);
              r7 = r7[1];
              r7 = r7.message;
              if (typeof r7 === "string") { block = 257; continue; }
              r10 = {};
              block = 283; continue;
            case 257:
              handler = 757;
              r11 = r1[0];
              r7 = {message: null};
              r11 = r11[1];
              r11 = r11.message;
              r7.message = r11;
              r10 = r7;
            case 283:
              handler = 757;
              r7 = r1[0];
              r18 = r8;
              r17 = r10;
              r10 = H.spread(r18, r17);
              r7 = r7[1];
              r7 = r7.result;
              if (r7 === r9) { block = 337; continue; }
              r9 = r1[0];
              r7 = {result: null};
              r9 = r9[1];
              r9 = r9.result;
              r7.result = r9;
              block = 339; continue;
            case 337:
              handler = 757;
              r7 = {};
            case 339:
              handler = 757;
              r18 = r8;
              r17 = r7;
              r7 = H.spread(r18, r17);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 368:
              handler = 757;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 387:
              handler = 757;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 396:
              handler = 757;
              if (r3 === r5) { block = 497; continue; }
              if (r3 === r4) { block = 478; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r9 = Reflect.apply(r8, r9, [r7]);
              r8 = r9.catch;
              r7 = void 0;
              r7 = make36821(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 478:
              handler = 757;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 497:
              handler = 757;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 506:
              handler = 757;
              r5 = 1;
              if (r3 === r5) { block = 748; continue; }
              if (r3 === r4) { block = 729; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.extensionAction;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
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
            case 729:
              handler = 757;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 748:
              handler = 757;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 757:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 768:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 803; continue; }
              if (r3 === r4) { block = 791; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 791:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 803:
              handler = -1;
              throw r0;
            case 805:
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

  // F32368 · ?anon_0_
  function make32368(env) {
    return H.capture(function fn32368() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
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
              if (r0 === r4) { block = 1967; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r18 = 4;
              r5 = 1;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = r16.p;
              r13 = globalThis;
              r12 = "";
              r11 = true;
              r10 = null;
              r9 = "host-data-unavailable";
              r8 = "HTTP ";
              if (r19 === r7) { block = 1933; continue; }
            case 78:
              handler = 1885;
              r2 = r4;
              r1[9] = r4;
              r19 = r1[8];
              if (r17 === r19) { block = 1618; continue; }
              if (r5 === r19) { block = 1521; continue; }
              if (r4 === r19) { block = 1307; continue; }
              if (r7 === r19) { block = 134; continue; }
              r19 = r1[6];
              r6 = r19;
              r1[7] = r17;
              r20 = r1[0];
              H.close(r20, true);
              throw r19;
            case 134:
              handler = 1885;
              if (r3 === r5) { block = 1298; continue; }
              if (r3 === r4) { block = 1275; continue; }
              r19 = r1[4];
              r19[1] = r0;
              r1[7] = r17;
              r20 = r1[5];
              r20 = r20.p;
              r20 = r20[3];
              r19 = r19[1];
              r20 = Reflect.apply(r20, r15, [r19]);
              r19 = r1[4];
              if (r20) { block = 323; continue; }
              r20 = r19[0];
              r21 = r20.status;
              r20 = H.globalValue("HermesInternal");
              r20 = r20.concat;
              r20 = Reflect.apply(r20, r8, [r21]);
              r19[4] = r20;
              r20 = r19[0];
              r22 = r20.status;
              if (r22) { block = 234; continue; }
              r22 = 0;
            case 234:
              handler = 1885;
              r21 = {ok: false, status: null, headers: null, body: null, code: "host-data-bad-response", message: null};
              r20 = r1[4];
              r21.status = r22;
              r22 = {};
              r21.headers = r22;
              r24 = H.globalValue("JSON");
              r23 = r24.stringify;
              r22 = {code: "host-data-bad-response", message: null};
              r25 = r20[4];
              r22.message = r25;
              r22 = Reflect.apply(r23, r24, [r22]);
              r21.body = r22;
              r20 = r20[4];
              r21.message = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 323:
              handler = 1885;
              r19 = r19[1];
              r19 = r19.ok;
              if (!(r19 === r11)) { block = 875; continue; }
              r19 = r1[4];
              r20 = r1[5];
              r21 = {};
              r19[8] = r21;
              r20 = r20.p;
              r20 = r20[3];
              r19 = r19[1];
              r19 = r19.headers;
              r19 = Reflect.apply(r20, r15, [r19]);
              if (!r19) { block = 618; continue; }
              r19 = r1[4];
              r21 = H.globalValue("Object");
              r20 = r21.entries;
              r19 = r19[1];
              r19 = r19.headers;
              r19 = Reflect.apply(r20, r21, [r19]);
              r1[1] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[1] = r20;
              r1[0] = r19;
            case 428:
              handler = 1885;
              r20 = r1[1];
              r19 = r1[0];
              step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
              r1[0] = r19;
              if (r19 === r15) { block = 618; continue; }
              r1[7] = r4;
              r1[2] = r20;
              r19 = r20;
              r21 = H.begin(r19);
              r1[2] = r19;
              r1[3] = r15;
              r20 = r21;
              step = H.next(r20); if (step) { r19 = step.value; } else { r20 = r19 = void 0; };
              r23 = r20;
              r20 = r23 === r15;
              if (r20) { block = 494; continue; }
              r1[3] = r19;
            case 494:
              handler = 1885;
              r21 = r1[4];
              r19 = r1[3];
              r21[9] = r19;
              r1[3] = r15;
              r19 = r23;
              if (r20) { block = 550; continue; }
              r22 = r1[2];
              r21 = r23;
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r22 = r21 === r15;
              r20 = r22;
              r19 = r21;
              if (r22) { block = 550; continue; }
              r1[3] = r23;
              r20 = r22;
              r19 = r21;
            case 550:
              handler = 1885;
              r22 = r1[4];
              r21 = r1[3];
              r22[10] = r21;
              if (r20) { block = 568; continue; }
              H.close(r19, false);
            case 568:
              handler = 1885;
              r19 = r1[4];
              r20 = r19[10];
              if (!(typeof r20 === "string")) { block = 609; continue; }
              r21 = r19[8];
              r22 = r19[9];
              r20 = r22.toLowerCase;
              r20 = Reflect.apply(r20, r22, []);
              r19 = r19[10];
              r21[r20] = r19;
            case 609:
              handler = 1885;
              r1[7] = r17;
              block = 428; continue;
            case 618:
              handler = 1885;
              r19 = r1[4];
              r20 = {ok: null, status: null, headers: null, body: null};
              r21 = r19[1];
              r21 = r21.ok;
              r21 = r21 === r11;
              r20.ok = r21;
              r19 = r19[1];
              r19 = r19.status;
              r21 = 0;
              if (!(typeof r19 === "number")) { block = 681; continue; }
              r19 = r1[4];
              r19 = r19[1];
              r21 = r19.status;
            case 681:
              handler = 1885;
              r19 = r1[4];
              r20.status = r21;
              r21 = r19[8];
              r20.headers = r21;
              r19 = r19[1];
              r19 = r19.body;
              r21 = r12;
              if (!(typeof r19 === "string")) { block = 730; continue; }
              r19 = r1[4];
              r19 = r19[1];
              r21 = r19.body;
            case 730:
              handler = 1885;
              r19 = r1[4];
              r20.body = r21;
              r19 = r19[1];
              r19 = r19.code;
              if (typeof r19 === "string") { block = 759; continue; }
              r21 = {};
              block = 785; continue;
            case 759:
              handler = 1885;
              r22 = r1[4];
              r19 = {code: null};
              r22 = r22[1];
              r22 = r22.code;
              r19.code = r22;
              r21 = r19;
            case 785:
              handler = 1885;
              r19 = r1[4];
              r27 = r20;
              r26 = r21;
              r21 = H.spread(r27, r26);
              r19 = r19[1];
              r19 = r19.message;
              if (typeof r19 === "string") { block = 820; continue; }
              r19 = {};
              block = 846; continue;
            case 820:
              handler = 1885;
              r22 = r1[4];
              r21 = {message: null};
              r22 = r22[1];
              r22 = r22.message;
              r21.message = r22;
              r19 = r21;
            case 846:
              handler = 1885;
              r27 = r20;
              r26 = r19;
              r19 = H.spread(r27, r26);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 875:
              handler = 1885;
              r19 = r1[4];
              r20 = r1[5];
              r20 = r20.p;
              r20 = r20[3];
              r19 = r19[1];
              r19 = r19.error;
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = null;
              if (!r19) { block = 923; continue; }
              r19 = r1[4];
              r19 = r19[1];
              r20 = r19.error;
            case 923:
              handler = 1885;
              r19 = r1[4];
              r19[5] = r20;
              r19 = r19[1];
              r19 = r19.code;
              r20 = typeof r19 === "string";
              if (!(typeof r19 === "string")) { block = 966; continue; }
              r19 = r1[4];
              r19 = r19[1];
              r20 = r19.code;
            case 966:
              handler = 1885;
              if (r20) { block = 1019; continue; }
              r21 = r1[4];
              r22 = r21[5];
              r19 = r9;
              if (!r22) { block = 1016; continue; }
              r21 = r21[5];
              r21 = r21.code;
              r19 = r9;
              if (!(typeof r21 === "string")) { block = 1016; continue; }
              r21 = r1[4];
              r21 = r21[5];
              r19 = r21.code;
            case 1016:
              handler = 1885;
              r20 = r19;
            case 1019:
              handler = 1885;
              r19 = r1[4];
              r19[6] = r20;
              r19 = r19[1];
              r19 = r19.message;
              r20 = typeof r19 === "string";
              if (!(typeof r19 === "string")) { block = 1062; continue; }
              r19 = r1[4];
              r19 = r19[1];
              r20 = r19.message;
            case 1062:
              handler = 1885;
              if (r20) { block = 1115; continue; }
              r21 = r1[4];
              r22 = r21[5];
              r19 = r12;
              if (!r22) { block = 1112; continue; }
              r21 = r21[5];
              r21 = r21.message;
              r19 = r12;
              if (!(typeof r21 === "string")) { block = 1112; continue; }
              r21 = r1[4];
              r21 = r21[5];
              r19 = r21.message;
            case 1112:
              handler = 1885;
              r20 = r19;
            case 1115:
              handler = 1885;
              r19 = r1[4];
              r19[7] = r20;
              r19 = r19[0];
              r21 = r19.status;
              if (r21) { block = 1174; continue; }
              r19 = r1[4];
              r19 = r19[1];
              r20 = r19.status;
              r19 = 0;
              if (!(typeof r20 === "number")) { block = 1171; continue; }
              r20 = r1[4];
              r20 = r20[1];
              r19 = r20.status;
            case 1171:
              handler = 1885;
              r21 = r19;
            case 1174:
              handler = 1885;
              r20 = {ok: false, status: null, headers: null, body: null, code: null, message: null};
              r19 = r1[4];
              r20.status = r21;
              r21 = {};
              r20.headers = r21;
              r23 = H.globalValue("JSON");
              r22 = r23.stringify;
              r21 = {code: null, message: null};
              r24 = r19[6];
              r21.code = r24;
              r24 = r19[7];
              r21.message = r24;
              r21 = Reflect.apply(r22, r23, [r21]);
              r20.body = r21;
              r21 = r19[6];
              r20.code = r21;
              r19 = r19[7];
              r20.message = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 1275:
              handler = 1885;
              r1[7] = r17;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1298:
              handler = 1885;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1307:
              handler = 1885;
              r19 = r1[4];
              r20 = r1[6];
              r6 = r20;
              r1[7] = r17;
              r19[11] = r20;
              r19 = r19[11];
              r21 = r19 == r10;
              r20 = void 0;
              if (r21) { block = 1344; continue; }
              r20 = r19.code;
            case 1344:
              handler = 1885;
              if (r20) { block = 1350; continue; }
              r20 = r9;
            case 1350:
              handler = 1885;
              r19 = r1[4];
              r19[2] = r20;
              r21 = H.globalValue("String");
              r19 = r19[11];
              r22 = r19 == r10;
              r20 = void 0;
              if (r22) { block = 1382; continue; }
              r20 = r19.message;
            case 1382:
              handler = 1885;
              if (r20) { block = 1393; continue; }
              r19 = r1[4];
              r20 = r19[11];
            case 1393:
              handler = 1885;
              r19 = r1[4];
              r20 = Reflect.apply(r21, r15, [r20]);
              r19[3] = r20;
              r19 = r19[0];
              r21 = r19.status;
              if (r21) { block = 1420; continue; }
              r21 = 0;
            case 1420:
              handler = 1885;
              r20 = {ok: false, status: null, headers: null, body: null, code: null, message: null};
              r19 = r1[4];
              r20.status = r21;
              r21 = {};
              r20.headers = r21;
              r23 = H.globalValue("JSON");
              r22 = r23.stringify;
              r21 = {code: null, message: null};
              r24 = r19[2];
              r21.code = r24;
              r24 = r19[3];
              r21.message = r24;
              r21 = Reflect.apply(r22, r23, [r21]);
              r20.body = r21;
              r21 = r19[2];
              r20.code = r21;
              r19 = r19[3];
              r20.message = r19;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 1521:
              handler = 1885;
              if (r3 === r5) { block = 1609; continue; }
              if (r3 === r4) { block = 1590; continue; }
              r19 = r1[4];
              r19[0] = r0;
              r20 = r1[5];
              r1[7] = r5;
              r21 = r20[1];
              r20 = r21.unwrap;
              r19 = r19[0];
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1590:
              handler = 1885;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1609:
              handler = 1885;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1618:
              handler = 1885;
              if (r3 === r5) { block = 1876; continue; }
              if (r3 === r4) { block = 1857; continue; }
              r1[5] = r16;
              r19 = H.scope(null);
              r1[4] = r19;
              r19[0] = r15;
              r19[1] = r15;
              r19[2] = r15;
              r19[3] = r15;
              r19[4] = r15;
              r19[5] = r15;
              r19[6] = r15;
              r19[7] = r15;
              r19[8] = r15;
              r19[9] = r15;
              r19[10] = r15;
              r22 = r16[1];
              r21 = r22.request;
              r23 = r16[1];
              r20 = r23.base;
              r24 = r14[0];
              r19 = r14[1];
              r25 = r19[2];
              r25 = Reflect.apply(r24, r15, [r25]);
              r25 = r25.API_BASE;
              r19 = r19[2];
              r19 = Reflect.apply(r24, r15, [r19]);
              r19 = r19.PATH;
              r24 = r19.extensionData;
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r12, [r25, r24]);
              r20 = Reflect.apply(r20, r23, [r19]);
              r19 = {method: "POST", headers: null, body: null, longRequest: true};
              r24 = r16[1];
              r23 = r24.headers;
              r23 = Reflect.apply(r23, r24, [r11]);
              r19.headers = r23;
              r25 = H.globalValue("JSON");
              r24 = r25.stringify;
              r23 = r16[0];
              r23 = Reflect.apply(r24, r25, [r23]);
              r19.body = r23;
              r20 = Reflect.apply(r21, r22, [r20, r19]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1857:
              handler = 1885;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1876:
              handler = 1885;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1885:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[6] = r19;
              r19 = r1[7];
              if (r17 === r19) { block = 1924; continue; }
              if (r5 === r19) { block = 1915; continue; }
              r1[8] = r18;
              block = 78; continue;
            case 1915:
              handler = -1;
              r1[8] = r4;
              block = 78; continue;
            case 1924:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1933:
              handler = -1;
              if (r3 === r5) { block = 1965; continue; }
              if (r3 === r4) { block = 1953; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1953:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1965:
              handler = -1;
              throw r0;
            case 1967:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32369 · ?anon_0_
  function make32369(env) {
    return H.capture(function fn32369() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 514; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 477; continue; }
              handler = 466;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 246; continue; }
              r5 = 1;
              if (r5 === r7) { block = 153; continue; }
              if (r3 === r5) { block = 144; continue; }
              if (r3 === r4) { block = 125; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              r1[0] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 102; continue; }
              r7 = {};
              r1[0] = r7;
            case 102:
              handler = 466;
              r8 = r1[0];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 125:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 144:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 153:
              handler = 466;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 218:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 237:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 246:
              handler = 466;
              r5 = 1;
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 438; continue; }
              r11 = env.p;
              r1[2] = r11;
              r7 = H.scope(null);
              r1[1] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r13, r14, [r15]);
              r15 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.extensionDevPackages;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 438:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 457:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 466:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 477:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 512; continue; }
              if (r3 === r4) { block = 500; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 500:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 512:
              handler = -1;
              throw r0;
            case 514:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32370 · ?anon_0_
  function make32370(env) {
    return H.capture(function fn32370() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 587; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 550; continue; }
              handler = 539;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 246; continue; }
              r5 = 1;
              if (r5 === r7) { block = 153; continue; }
              if (r3 === r5) { block = 144; continue; }
              if (r3 === r4) { block = 125; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              r1[0] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 102; continue; }
              r7 = {};
              r1[0] = r7;
            case 102:
              handler = 539;
              r8 = r1[0];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 125:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 144:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 153:
              handler = 539;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 218:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 237:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 246:
              handler = 539;
              r5 = 1;
              if (r3 === r5) { block = 530; continue; }
              if (r3 === r4) { block = 511; continue; }
              r11 = env.p;
              r1[2] = r11;
              r7 = H.scope(null);
              r1[1] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r7 = globalThis;
              r10 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r9 = r8.slug;
              r13 = Reflect.apply(r10, r15, [r9]);
              r9 = H.globalValue("encodeURIComponent");
              r8 = r8.path;
              r12 = Reflect.apply(r9, r15, [r8]);
              r8 = H.globalValue("HermesInternal");
              r10 = r8.concat;
              r9 = "&path=";
              r8 = "slug=";
              r18 = Reflect.apply(r10, r8, [r13, r9, r12]);
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r13 = r11.p;
              r14 = r13[0];
              r13 = r13[1];
              r16 = r13[2];
              r16 = Reflect.apply(r14, r15, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              r13 = r13.PATH;
              r20 = r13.extensionDevFile;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?";
              r22 = "";
              r21 = r16;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 511:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 530:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 539:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 550:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 585; continue; }
              if (r3 === r4) { block = 573; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 573:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 585:
              handler = -1;
              throw r0;
            case 587:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32371 · ?anon_0_
  function make32371(env) {
    return H.capture(function fn32371() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 563; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 526; continue; }
              handler = 515;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 246; continue; }
              r5 = 1;
              if (r5 === r7) { block = 153; continue; }
              if (r3 === r5) { block = 144; continue; }
              if (r3 === r4) { block = 125; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              r1[0] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 102; continue; }
              r7 = {};
              r1[0] = r7;
            case 102:
              handler = 515;
              r8 = r1[0];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 125:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 144:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 153:
              handler = 515;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 218:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 237:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 246:
              handler = 515;
              r5 = 1;
              if (r3 === r5) { block = 506; continue; }
              if (r3 === r4) { block = 487; continue; }
              r11 = env.p;
              r1[2] = r11;
              r7 = H.scope(null);
              r1[1] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r8 = r8.slug;
              r10 = Reflect.apply(r9, r15, [r8]);
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "slug=";
              r18 = Reflect.apply(r9, r8, [r10]);
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r13 = r11.p;
              r14 = r13[0];
              r13 = r13[1];
              r16 = r13[2];
              r16 = Reflect.apply(r14, r15, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              r13 = r13.PATH;
              r20 = r13.extensionDevArchive;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?";
              r22 = "";
              r21 = r16;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null, longRequest: true};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 487:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 506:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 515:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 526:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 561; continue; }
              if (r3 === r4) { block = 549; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 549:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 561:
              handler = -1;
              throw r0;
            case 563:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32372 · ?anon_0_
  function make32372(env) {
    return H.capture(function fn32372() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 514; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 477; continue; }
              handler = 466;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 246; continue; }
              r5 = 1;
              if (r5 === r7) { block = 153; continue; }
              if (r3 === r5) { block = 144; continue; }
              if (r3 === r4) { block = 125; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              r1[0] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 102; continue; }
              r7 = {};
              r1[0] = r7;
            case 102:
              handler = 466;
              r8 = r1[0];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 125:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 144:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 153:
              handler = 466;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 218:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 237:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 246:
              handler = 466;
              r5 = 1;
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 438; continue; }
              r11 = env.p;
              r1[2] = r11;
              r7 = H.scope(null);
              r1[1] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r13, r14, [r15]);
              r15 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.extensionCatalog;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 438:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 457:
              handler = 466;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 466:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 477:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 512; continue; }
              if (r3 === r4) { block = 500; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 500:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 512:
              handler = -1;
              throw r0;
            case 514:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32373 · ?anon_0_
  function make32373(env) {
    return H.capture(function fn32373() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 587; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 550; continue; }
              handler = 539;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 246; continue; }
              r5 = 1;
              if (r5 === r7) { block = 153; continue; }
              if (r3 === r5) { block = 144; continue; }
              if (r3 === r4) { block = 125; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              r1[0] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 102; continue; }
              r7 = {};
              r1[0] = r7;
            case 102:
              handler = 539;
              r8 = r1[0];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 125:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 144:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 153:
              handler = 539;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 218:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 237:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 246:
              handler = 539;
              r5 = 1;
              if (r3 === r5) { block = 530; continue; }
              if (r3 === r4) { block = 511; continue; }
              r11 = env.p;
              r1[2] = r11;
              r7 = H.scope(null);
              r1[1] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r7 = globalThis;
              r10 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r9 = r8.slug;
              r13 = Reflect.apply(r10, r15, [r9]);
              r9 = H.globalValue("encodeURIComponent");
              r8 = r8.path;
              r12 = Reflect.apply(r9, r15, [r8]);
              r8 = H.globalValue("HermesInternal");
              r10 = r8.concat;
              r9 = "&path=";
              r8 = "slug=";
              r18 = Reflect.apply(r10, r8, [r13, r9, r12]);
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r13 = r11.p;
              r14 = r13[0];
              r13 = r13[1];
              r16 = r13[2];
              r16 = Reflect.apply(r14, r15, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              r13 = r13.PATH;
              r20 = r13.extensionCatalogFile;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?";
              r22 = "";
              r21 = r16;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 511:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 530:
              handler = 539;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 539:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 550:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 585; continue; }
              if (r3 === r4) { block = 573; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 573:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 585:
              handler = -1;
              throw r0;
            case 587:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32374 · ?anon_0_
  function make32374(env) {
    return H.capture(function fn32374() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 563; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 526; continue; }
              handler = 515;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 246; continue; }
              r5 = 1;
              if (r5 === r7) { block = 153; continue; }
              if (r3 === r5) { block = 144; continue; }
              if (r3 === r4) { block = 125; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              r1[0] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 102; continue; }
              r7 = {};
              r1[0] = r7;
            case 102:
              handler = 515;
              r8 = r1[0];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 125:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 144:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 153:
              handler = 515;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 218:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 237:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 246:
              handler = 515;
              r5 = 1;
              if (r3 === r5) { block = 506; continue; }
              if (r3 === r4) { block = 487; continue; }
              r11 = env.p;
              r1[2] = r11;
              r7 = H.scope(null);
              r1[1] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r8 = r8.slug;
              r10 = Reflect.apply(r9, r15, [r8]);
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "slug=";
              r18 = Reflect.apply(r9, r8, [r10]);
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r13 = r11.p;
              r14 = r13[0];
              r13 = r13[1];
              r16 = r13[2];
              r16 = Reflect.apply(r14, r15, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              r13 = r13.PATH;
              r20 = r13.extensionCatalogArchive;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?";
              r22 = "";
              r21 = r16;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null, longRequest: true};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 487:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 506:
              handler = 515;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 515:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 526:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 561; continue; }
              if (r3 === r4) { block = 549; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 549:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 561:
              handler = -1;
              throw r0;
            case 563:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F36821
  function make36821(env) {
    return H.capture(function fn36821(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r0 = null;
      r0 = r1 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r1.code;
      }
      if (!(typeof r3 === "string")) {
        r2 = {};
      } else {
        r1 = {code: null};
        r1.code = r3;
        r2 = r1;
      }
      r1 = {ok: false};
      r5 = r1;
      r4 = r2;
      r2 = H.spread(r5, r4);
      return r1;
    }, env);
  }

  return make1802(void 0);
};
