// Metro 1774 · hostSettingsDomain
module.exports = function(H) {
  // F1775
  function make1775(env) {
    return H.capture(function module1774(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hostSettingsDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {hostSettings: null, llmProviders: null, llmModels: null, mutateHostSetting: null};
      value5.hostSettings = make12225(scope);
      value5.llmProviders = make12226(scope);
      value5.llmModels = make12227(scope);
      value5.mutateHostSetting = make12228(scope);
      exports.hostSettingsDomain = value5;
      return void 0;
    }, env);
  }

  // F12225 · hostSettings
  function make12225(env) {
    return H.capture(function hostSettings() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23627(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12226 · llmProviders
  function make12226(env) {
    return H.capture(function llmProviders(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23628(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12227 · llmModels
  function make12227(env) {
    return H.capture(function llmModels(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23629(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12228 · mutateHostSetting
  function make12228(env) {
    return H.capture(function mutateHostSetting(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23630(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23627
  function make23627(env) {
    return H.capture(function fn23627() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32231(scope));
    }, env);
  }

  // F23628
  function make23628(env) {
    return H.capture(function fn23628() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32232(scope));
    }, env);
  }

  // F23629
  function make23629(env) {
    return H.capture(function fn23629() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32233(scope));
    }, env);
  }

  // F23630
  function make23630(env) {
    return H.capture(function fn23630() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32234(scope));
    }, env);
  }

  // F32231 · ?anon_0_
  function make32231(env) {
    return H.capture(function fn32231() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 849; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 812; continue; }
              handler = 801;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 581; continue; }
              r5 = 1;
              if (r5 === r7) { block = 488; continue; }
              if (r3 === r5) { block = 479; continue; }
              if (r3 === r4) { block = 460; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = {writable: null, hasDocument: null, namespaces: null};
              r9 = r7[1];
              r9 = r9.writable;
              r10 = true;
              r9 = r9 === r10;
              r8.writable = r9;
              r9 = r7[1];
              r9 = r9.hasDocument;
              r9 = r9 === r10;
              r8.hasDocument = r9;
              r11 = globalThis;
              r10 = H.globalValue("Array");
              r9 = r10.isArray;
              r7 = r7[1];
              r7 = r7.namespaces;
              r7 = Reflect.apply(r9, r10, [r7]);
              if (r7) { block = 176; continue; }
              r9 = [];
              block = 190; continue;
            case 176:
              handler = 801;
              r7 = r1[0];
              r7 = r7[1];
              r9 = r7.namespaces;
            case 190:
              handler = 801;
              r7 = r1[0];
              r8.namespaces = r9;
              r7 = r7[1];
              r7 = r7.webProviders;
              if (!r7) { block = 233; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.webProviders;
              if (typeof r7 === "object") { block = 240; continue; }
            case 233:
              handler = 801;
              r7 = {};
              block = 431; continue;
            case 240:
              handler = 801;
              r9 = r1[0];
              r12 = H.globalValue("Array");
              r10 = r12.isArray;
              r9 = r9[1];
              r9 = r9.webProviders;
              r9 = r9.search;
              r9 = Reflect.apply(r10, r12, [r9]);
              if (r9) { block = 285; continue; }
              r12 = [];
              block = 322; continue;
            case 285:
              handler = 801;
              r9 = r1[0];
              r9 = r9[1];
              r9 = r9.webProviders;
              r13 = r9.search;
              r10 = r13.filter;
              r9 = void 0;
              r9 = make36804(r9);
              r12 = Reflect.apply(r10, r13, [r9]);
            case 322:
              handler = 801;
              r10 = {search: null, fetch: null};
              r9 = r1[0];
              r10.search = r12;
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r9 = r9[1];
              r9 = r9.webProviders;
              r9 = r9.fetch;
              r9 = Reflect.apply(r11, r12, [r9]);
              if (r9) { block = 377; continue; }
              r11 = [];
              block = 414; continue;
            case 377:
              handler = 801;
              r9 = r1[0];
              r9 = r9[1];
              r9 = r9.webProviders;
              r13 = r9.fetch;
              r12 = r13.filter;
              r9 = void 0;
              r9 = make36805(r9);
              r11 = Reflect.apply(r12, r13, [r9]);
            case 414:
              handler = 801;
              r9 = {webProviders: null};
              r10.fetch = r11;
              r9.webProviders = r10;
              r7 = r9;
            case 431:
              handler = 801;
              r17 = r8;
              r16 = r7;
              r7 = H.spread(r17, r16);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 460:
              handler = 801;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 479:
              handler = 801;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 488:
              handler = 801;
              if (r3 === r5) { block = 572; continue; }
              if (r3 === r4) { block = 553; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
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
            case 553:
              handler = 801;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 572:
              handler = 801;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 581:
              handler = 801;
              r5 = 1;
              if (r3 === r5) { block = 792; continue; }
              if (r3 === r4) { block = 773; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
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
              r14 = r7.hostSettings;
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
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 773:
              handler = 801;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 792:
              handler = 801;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 801:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 812:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 847; continue; }
              if (r3 === r4) { block = 835; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 835:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 847:
              handler = -1;
              throw r0;
            case 849:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32232 · ?anon_0_
  function make32232(env) {
    return H.capture(function fn32232() {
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
              if (r0 === r4) { block = 634; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 597; continue; }
              handler = 586;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 325; continue; }
              r5 = 1;
              if (r5 === r7) { block = 232; continue; }
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 204; continue; }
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
              r7 = r7.providers;
              r7 = Reflect.apply(r11, r12, [r7]);
              if (r7) { block = 165; continue; }
              r7 = [];
              block = 179; continue;
            case 165:
              handler = 586;
              r11 = r1[0];
              r11 = r11[1];
              r7 = r11.providers;
            case 179:
              handler = 586;
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 204:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 223:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 232:
              handler = 586;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 297; continue; }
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
            case 297:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 316:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 325:
              handler = 586;
              r5 = 1;
              if (r3 === r5) { block = 577; continue; }
              if (r3 === r4) { block = 558; continue; }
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
              r15 = r13.llmProviders;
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
            case 558:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 577:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 586:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 597:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 632; continue; }
              if (r3 === r4) { block = 620; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 620:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 632:
              handler = -1;
              throw r0;
            case 634:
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

  // F32233 · ?anon_0_
  function make32233(env) {
    return H.capture(function fn32233() {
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
              if (r0 === r4) { block = 634; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 597; continue; }
              handler = 586;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 325; continue; }
              r5 = 1;
              if (r5 === r7) { block = 232; continue; }
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 204; continue; }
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
              r7 = r7.groups;
              r7 = Reflect.apply(r11, r12, [r7]);
              if (r7) { block = 165; continue; }
              r7 = [];
              block = 179; continue;
            case 165:
              handler = 586;
              r11 = r1[0];
              r11 = r11[1];
              r7 = r11.groups;
            case 179:
              handler = 586;
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 204:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 223:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 232:
              handler = 586;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 297; continue; }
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
            case 297:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 316:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 325:
              handler = 586;
              r5 = 1;
              if (r3 === r5) { block = 577; continue; }
              if (r3 === r4) { block = 558; continue; }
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
              r15 = r13.llmModels;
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
            case 558:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 577:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 586:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 597:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 632; continue; }
              if (r3 === r4) { block = 620; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 620:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 632:
              handler = -1;
              throw r0;
            case 634:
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

  // F32234 · ?anon_0_
  function make32234(env) {
    return H.capture(function fn32234() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 812; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 775; continue; }
              handler = 764;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r10 = 0;
              if (r10 === r7) { block = 362; continue; }
              r5 = 1;
              if (r5 === r7) { block = 269; continue; }
              if (r3 === r5) { block = 260; continue; }
              if (r3 === r4) { block = 241; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = r7[1];
              if (!r8) { block = 110; continue; }
              r7 = r7[1];
              r8 = r7.namespace;
            case 110:
              handler = 764;
              r7 = r1[0];
              r7[2] = r8;
              r8 = r7[2];
              if (!r8) { block = 187; continue; }
              r7 = r7[2];
              r7 = r7.ns;
              if (!(typeof r7 === "string")) { block = 187; continue; }
              r7 = r1[0];
              r7 = r7[2];
              r7 = r7.ns;
              if (!r7) { block = 187; continue; }
              r7 = r1[0];
              r8 = r7[2];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 187:
              handler = 764;
              r7 = r1[1];
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[4];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r9 = r7.LocalizedError;
              r8 = void 0;
              r20 = "err.hostSetting.noResult";
              r21 = r8;
              r7 = Reflect.construct(r9, [r20]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 241:
              handler = 764;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 260:
              handler = 764;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 269:
              handler = 764;
              if (r3 === r5) { block = 353; continue; }
              if (r3 === r4) { block = 334; continue; }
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
            case 334:
              handler = 764;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 353:
              handler = 764;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 362:
              handler = 764;
              r7 = 1;
              if (r3 === r7) { block = 755; continue; }
              if (r3 === r4) { block = 736; continue; }
              r5 = env.p;
              r1[1] = r5;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r13 = globalThis;
              r11 = H.globalValue("Array");
              r9 = r11.isArray;
              r16 = r5[1];
              r9 = Reflect.apply(r9, r11, [r16]);
              if (!r9) { block = 688; continue; }
              r9 = r16.length;
              if (r9 === r10) { block = 688; continue; }
              r12 = r5[3];
              r11 = r12.request;
              r14 = r5[3];
              r10 = r14.base;
              r9 = r5.p;
              r17 = r9[0];
              r15 = r9[1];
              r15 = r15[2];
              r15 = Reflect.apply(r17, r8, [r15]);
              r18 = r15.API_BASE;
              r15 = r9[0];
              r9 = r9[1];
              r9 = r9[2];
              r9 = Reflect.apply(r15, r8, [r9]);
              r9 = r9.PATH;
              r17 = r9.hostSettingsMutate;
              r9 = H.globalValue("HermesInternal");
              r15 = r9.concat;
              r9 = "";
              r9 = Reflect.apply(r15, r9, [r18, r17]);
              r10 = Reflect.apply(r10, r14, [r9]);
              r9 = {method: "POST", headers: null, body: null};
              r17 = r5[3];
              r15 = r17.headers;
              r14 = true;
              r14 = Reflect.apply(r15, r17, [r14]);
              r9.headers = r14;
              r15 = H.globalValue("JSON");
              r14 = r15.stringify;
              r13 = {ns: null, ops: null};
              r17 = r5[0];
              r13.ns = r17;
              r13.ops = r16;
              r18 = r5[2];
              if (typeof r18 === "number") { block = 623; continue; }
              r16 = {};
              block = 636; continue;
            case 623:
              handler = 764;
              r17 = {expectedRevision: null};
              r17.expectedRevision = r18;
              r16 = r17;
            case 636:
              handler = 764;
              r20 = r13;
              r19 = r16;
              r16 = H.spread(r20, r19);
              r13 = Reflect.apply(r14, r15, [r13]);
              r9.body = r13;
              r9 = Reflect.apply(r11, r12, [r10, r9]);
              r1[2] = r7;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 688:
              handler = 764;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[4];
              r5 = Reflect.apply(r7, r8, [r5]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r20 = "err.hostSetting.noOps";
              r21 = r7;
              r5 = Reflect.construct(r8, [r20]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 736:
              handler = 764;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 755:
              handler = 764;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 764:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 775:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 810; continue; }
              if (r3 === r4) { block = 798; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 798:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 810:
              handler = -1;
              throw r0;
            case 812:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F36804
  function make36804(env) {
    return H.capture(function fn36804(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r3 = r2.id;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r1 = r2.id;
      }
      return r1;
    }, env);
  }

  // F36805
  function make36805(env) {
    return H.capture(function fn36805(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r3 = r2.id;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r1 = r2.id;
      }
      return r1;
    }, env);
  }

  return make1775(void 0);
};
