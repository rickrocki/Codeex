// Metro 1799 · channelDomain
module.exports = function(H) {
  // F1800
  function make1800(env) {
    return H.capture(function module1799(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make12557(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.channelDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {channels: null, discoverChannelModels: null, saveChannel: null, deleteChannel: null};
      value5.channels = make12558(scope);
      value5.discoverChannelModels = make12559(scope);
      value5.saveChannel = make12560(scope);
      value5.deleteChannel = make12561(scope);
      exports.channelDomain = value5;
      return void 0;
    }, env);
  }

  // F12557 · normalizeChannel
  function make12557(env) {
    return H.capture(function normalizeChannel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 503; continue; }
            if (!(typeof r5 === "object")) { block = 503; continue; }
            r2 = r5.id;
            r8 = "";
            if (!(typeof r2 === "string")) { block = 48; continue; }
            r3 = r5.id;
            r2 = r3.trim;
            r8 = Reflect.apply(r2, r3, []);
          case 48:
            if (r8) { block = 55; continue; }
            r0 = null;
            return r0;
          case 55:
            r2 = r5.source;
            r4 = "custom";
            r3 = r4;
            if (r2 === r3) { block = 94; continue; }
            r7 = r5.source;
            r6 = "external";
            r2 = null;
            if (!(r7 === r6)) { block = 91; continue; }
            r2 = r6;
          case 91:
            r3 = r2;
          case 94:
            if (r3) { block = 101; continue; }
            r0 = null;
            return r0;
          case 101:
            r2 = {id: null, name: null, source: null, models: null};
            r2.id = r8;
            r7 = r5.name;
            r6 = r8;
            if (!(typeof r7 === "string")) { block = 165; continue; }
            r9 = r5.name;
            r7 = r9.trim;
            r7 = Reflect.apply(r7, r9, []);
            r6 = r8;
            if (!r7) { block = 165; continue; }
            r8 = r5.name;
            r7 = r8.trim;
            r6 = Reflect.apply(r7, r8, []);
          case 165:
            r2.name = r6;
            r2.source = r3;
            r9 = r5.models;
            r6 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r6 = Reflect.apply(r6, r7, [r9]);
            if (r6) { block = 206; continue; }
            r6 = [];
            block = 238; continue;
          case 206:
            r8 = r9.filter;
            r0 = void 0;
            r7 = make23784(r0);
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.map;
            r7 = make23785(r0);
            r6 = Reflect.apply(r8, r9, [r7]);
          case 238:
            r2.models = r6;
            r6 = "external";
            r0 = r3 === r6;
            if (r0) { block = 259; continue; }
            r6 = {};
            block = 284; continue;
          case 259:
            r7 = {active: null};
            r8 = r5.active;
            r1 = true;
            r1 = r8 === r1;
            r7.active = r1;
            r6 = r7;
          case 284:
            r11 = r2;
            r10 = r6;
            r6 = H.spread(r11, r10);
            if (!r0) { block = 309; continue; }
            r6 = r5.importable;
            r0 = true;
            if (r6 === r0) { block = 313; continue; }
          case 309:
            r6 = {};
            block = 323; continue;
          case 313:
            r6 = {importable: true};
          case 323:
            r11 = r2;
            r10 = r6;
            r6 = H.spread(r11, r10);
            if (r3 === r4) { block = 341; continue; }
            r3 = {};
            block = 382; continue;
          case 341:
            r4 = {keySet: null, writable: null};
            r6 = r5.keySet;
            r0 = true;
            r0 = r6 === r0;
            r4.keySet = r0;
            r6 = r5.writable;
            r0 = false;
            r0 = r6 !== r0;
            r4.writable = r0;
            r3 = r4;
          case 382:
            r11 = r2;
            r10 = r3;
            r3 = H.spread(r11, r10);
            r3 = r5.protocol;
            if (!(typeof r3 === "string")) { block = 415; continue; }
            r3 = r5.protocol;
            if (r3) { block = 419; continue; }
          case 415:
            r3 = {};
            block = 438; continue;
          case 419:
            r4 = {protocol: null};
            r6 = r5.protocol;
            r4.protocol = r6;
            r3 = r4;
          case 438:
            r11 = r2;
            r10 = r3;
            r3 = H.spread(r11, r10);
            r3 = r5.baseUrl;
            if (!(typeof r3 === "string")) { block = 469; continue; }
            r3 = r5.baseUrl;
            if (r3) { block = 473; continue; }
          case 469:
            r3 = {};
            block = 491; continue;
          case 473:
            r4 = {baseUrl: null};
            r5 = r5.baseUrl;
            r4.baseUrl = r5;
            r3 = r4;
          case 491:
            r11 = r2;
            r10 = r3;
            r3 = H.spread(r11, r10);
            return r2;
          case 503:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F12558 · channels
  function make12558(env) {
    return H.capture(function channels(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23786(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12559 · discoverChannelModels
  function make12559(env) {
    return H.capture(function discoverChannelModels(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23787(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12560 · saveChannel
  function make12560(env) {
    return H.capture(function saveChannel(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23788(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12561 · deleteChannel
  function make12561(env) {
    return H.capture(function deleteChannel(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23789(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23784
  function make23784(env) {
    return H.capture(function fn23784(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      if (r1) {
        r3 = r2.id;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r3 = r2.id;
        r2 = "";
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F23785
  function make23785(env) {
    return H.capture(function fn23785(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r0 = {id: null, name: null};
            r1 = r2.id;
            r0.id = r1;
            r1 = r2.name;
            if (!(typeof r1 === "string")) { block = 48; continue; }
            r3 = r2.name;
            r1 = r3.trim;
            r1 = Reflect.apply(r1, r3, []);
            if (r1) { block = 55; continue; }
          case 48:
            r1 = r2.id;
            block = 69; continue;
          case 55:
            r3 = r2.name;
            r2 = r3.trim;
            r1 = Reflect.apply(r2, r3, []);
          case 69:
            r0.name = r1;
            return r0;
        }
      }
    }, env);
  }

  // F23786
  function make23786(env) {
    return H.capture(function fn23786() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32359(scope));
    }, env);
  }

  // F23787
  function make23787(env) {
    return H.capture(function fn23787() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32360(scope));
    }, env);
  }

  // F23788
  function make23788(env) {
    return H.capture(function fn23788() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32361(scope));
    }, env);
  }

  // F23789
  function make23789(env) {
    return H.capture(function fn23789() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32362(scope));
    }, env);
  }

  // F32359 · ?anon_0_
  function make32359(env) {
    return H.capture(function fn32359() {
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
              if (r0 === r4) { block = 686; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 649; continue; }
              handler = 638;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 373; continue; }
              r5 = 1;
              if (r5 === r7) { block = 280; continue; }
              if (r3 === r5) { block = 271; continue; }
              if (r3 === r4) { block = 252; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = r7[1];
              if (!r8) { block = 129; continue; }
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[1];
              r7 = r7.channels;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 135; continue; }
            case 129:
              handler = 638;
              r8 = [];
              block = 149; continue;
            case 135:
              handler = 638;
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.channels;
            case 149:
              handler = 638;
              r11 = r1[0];
              r7 = r1[1];
              r11[2] = r8;
              r7 = r7.p;
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[3];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.toCatalogFetch;
              r8 = r11[1];
              r12 = r11[2];
              r11 = r12.map;
              r7 = r7[3];
              r12 = Reflect.apply(r11, r12, [r7]);
              r11 = r12.filter;
              r7 = make36817(r10);
              r7 = Reflect.apply(r11, r12, [r7]);
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 252:
              handler = 638;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 271:
              handler = 638;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 280:
              handler = 638;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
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
            case 345:
              handler = 638;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 364:
              handler = 638;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 373:
              handler = 638;
              r5 = 1;
              if (r3 === r5) { block = 629; continue; }
              if (r3 === r4) { block = 610; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r7[2] = r14;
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
              r15 = r13.channels;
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
            case 610:
              handler = 638;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 629:
              handler = 638;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 638:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 649:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 684; continue; }
              if (r3 === r4) { block = 672; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 672:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 684:
              handler = -1;
              throw r0;
            case 686:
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

  // F32360 · ?anon_0_
  function make32360(env) {
    return H.capture(function fn32360() {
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
              if (r0 === r4) { block = 876; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 839; continue; }
              handler = 828;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 411; continue; }
              r5 = 1;
              if (r5 === r7) { block = 318; continue; }
              if (r3 === r5) { block = 309; continue; }
              if (r3 === r4) { block = 290; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[1];
              if (!r7) { block = 125; continue; }
              r10 = r1[0];
              r10 = r10[1];
              r7 = r10.models;
            case 125:
              handler = 828;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 139; continue; }
              r8 = [];
              block = 153; continue;
            case 139:
              handler = 828;
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.models;
            case 153:
              handler = 828;
              r7 = r1[0];
              r7[2] = r8;
              r9 = r7[1];
              r7 = null;
              r10 = r9 == r7;
              r7 = void 0;
              r8 = void 0;
              if (r10) { block = 183; continue; }
              r8 = r9.baseUrl;
            case 183:
              handler = 828;
              if (typeof r8 === "string") { block = 206; continue; }
              r8 = r1[1];
              r8 = r8[0];
              r10 = r8.baseUrl;
              block = 219; continue;
            case 206:
              handler = 828;
              r8 = r1[0];
              r8 = r8[1];
              r10 = r8.baseUrl;
            case 219:
              handler = 828;
              r8 = {baseUrl: null, models: null};
              r9 = r1[0];
              r8.baseUrl = r10;
              r11 = r9[2];
              r10 = r11.filter;
              r9 = make36818(r7);
              r10 = Reflect.apply(r10, r11, [r9]);
              r9 = r10.map;
              r7 = make36819(r7);
              r7 = Reflect.apply(r9, r10, [r7]);
              r8.models = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 290:
              handler = 828;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 309:
              handler = 828;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 318:
              handler = 828;
              if (r3 === r5) { block = 402; continue; }
              if (r3 === r4) { block = 383; continue; }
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
            case 383:
              handler = 828;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 402:
              handler = 828;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 411:
              handler = 828;
              r5 = 1;
              if (r3 === r5) { block = 819; continue; }
              if (r3 === r4) { block = 800; continue; }
              r16 = env.p;
              r1[1] = r16;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r7[2] = r13;
              r10 = r16[1];
              r9 = r10.request;
              r12 = r16[1];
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
              r14 = r7.channelDiscover;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r14 = r16[1];
              r13 = r14.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r16[0];
              r11 = r11.id;
              if (!(typeof r11 === "string")) { block = 621; continue; }
              r11 = r16[0];
              r11 = r11.id;
              if (r11) { block = 625; continue; }
            case 621:
              handler = 828;
              r14 = {};
              block = 647; continue;
            case 625:
              handler = 828;
              r11 = {id: null};
              r15 = r16[0];
              r15 = r15.id;
              r11.id = r15;
              r14 = r11;
            case 647:
              handler = 828;
              r11 = {};
              r18 = r11;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r14 = r16[0];
              r14 = r14.protocol;
              H.own(r11, "protocol", r14);
              r14 = r16[0];
              r14 = r14.baseUrl;
              H.own(r11, "baseUrl", r14);
              r14 = r16[0];
              r14 = r14.apiKey;
              if (!(typeof r14 === "string")) { block = 721; continue; }
              r14 = r16[0];
              r14 = r14.apiKey;
              if (r14) { block = 725; continue; }
            case 721:
              handler = 828;
              r14 = {};
              block = 748; continue;
            case 725:
              handler = 828;
              r15 = {apiKey: null};
              r16 = r16[0];
              r16 = r16.apiKey;
              r15.apiKey = r16;
              r14 = r15;
            case 748:
              handler = 828;
              r18 = r11;
              r17 = r14;
              r14 = H.spread(r18, r17);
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
            case 800:
              handler = 828;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 819:
              handler = 828;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 828:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 839:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 874; continue; }
              if (r3 === r4) { block = 862; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 862:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 874:
              handler = -1;
              throw r0;
            case 876:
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

  // F32361 · ?anon_0_
  function make32361(env) {
    return H.capture(function fn32361() {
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
              if (r0 === r4) { block = 780; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 743; continue; }
              handler = 732;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 341; continue; }
              r5 = 1;
              if (r5 === r7) { block = 248; continue; }
              if (r3 === r5) { block = 239; continue; }
              if (r3 === r4) { block = 220; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r10 = r8[3];
              r8 = r7[1];
              if (!r8) { block = 119; continue; }
              r7 = r7[1];
              r8 = r7.channel;
            case 119:
              handler = 732;
              r7 = r1[0];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r7[2] = r8;
              r7 = r7[2];
              if (r7) { block = 193; continue; }
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r7 = Reflect.apply(r8, r9, [r7]);
              r9 = r7.LocalizedError;
              r8 = void 0;
              r19 = "err.channel.noResult";
              r20 = r8;
              r7 = Reflect.construct(r9, [r19]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 193:
              handler = 732;
              r7 = r1[0];
              r8 = r7[2];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 220:
              handler = 732;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 239:
              handler = 732;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 248:
              handler = 732;
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 313; continue; }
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
            case 313:
              handler = 732;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 332:
              handler = 732;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 341:
              handler = 732;
              r5 = 1;
              if (r3 === r5) { block = 723; continue; }
              if (r3 === r4) { block = 704; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r7[2] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r15 = r7[0];
              r12 = r7[1];
              r12 = r12[2];
              r12 = Reflect.apply(r15, r14, [r12]);
              r17 = r12.API_BASE;
              r12 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r16 = r7.channelSave;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r16 = r11[1];
              r15 = r16.headers;
              r13 = true;
              r13 = Reflect.apply(r15, r16, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r15 = r11[0];
              r11 = r15.id;
              if (!(typeof r11 === "string")) { block = 555; continue; }
              r11 = r15.id;
              if (r11) { block = 559; continue; }
            case 555:
              handler = 732;
              r16 = {};
              block = 577; continue;
            case 559:
              handler = 732;
              r11 = {id: null};
              r17 = r15.id;
              r11.id = r17;
              r16 = r11;
            case 577:
              handler = 732;
              r11 = {};
              r19 = r11;
              r18 = r16;
              r16 = H.spread(r19, r18);
              r16 = r15.name;
              H.own(r11, "name", r16);
              r16 = r15.protocol;
              H.own(r11, "protocol", r16);
              r16 = r15.baseUrl;
              H.own(r11, "baseUrl", r16);
              r16 = r15.apiKey;
              H.own(r11, "apiKey", r16);
              r16 = r15.models;
              r15 = r16.map;
              r14 = make36820(r14);
              r14 = Reflect.apply(r15, r16, [r14]);
              H.own(r11, "models", r14);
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
            case 704:
              handler = 732;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 723:
              handler = 732;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 732:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 743:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 778; continue; }
              if (r3 === r4) { block = 766; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 766:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 778:
              handler = -1;
              throw r0;
            case 780:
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

  // F32362 · ?anon_0_
  function make32362(env) {
    return H.capture(function fn32362() {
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
              if (r0 === r4) { block = 607; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 570; continue; }
              handler = 559;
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
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 559;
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
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 559;
              r7 = 1;
              if (r3 === r7) { block = 550; continue; }
              if (r3 === r4) { block = 531; continue; }
              r5 = env.p;
              r1[1] = r5;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r17 = r5[0];
              if (!(typeof r17 === "string")) { block = 483; continue; }
              r9 = r17.trim;
              r9 = Reflect.apply(r9, r17, []);
              if (!r9) { block = 483; continue; }
              r12 = r5[1];
              r11 = r12.request;
              r14 = r5[1];
              r10 = r14.base;
              r9 = r5.p;
              r15 = r9[0];
              r13 = r9[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r8, [r13]);
              r18 = r13.API_BASE;
              r13 = r9[0];
              r9 = r9[1];
              r9 = r9[2];
              r9 = Reflect.apply(r13, r8, [r9]);
              r9 = r9.PATH;
              r16 = r9.channelDelete;
              r13 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r15 = r9.concat;
              r9 = "";
              r9 = Reflect.apply(r15, r9, [r18, r16]);
              r10 = Reflect.apply(r10, r14, [r9]);
              r9 = {method: "POST", headers: null, body: null};
              r16 = r5[1];
              r15 = r16.headers;
              r14 = true;
              r14 = Reflect.apply(r15, r16, [r14]);
              r9.headers = r14;
              r15 = H.globalValue("JSON");
              r14 = r15.stringify;
              r13 = {id: null};
              r16 = r17.trim;
              r16 = Reflect.apply(r16, r17, []);
              r13.id = r16;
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
            case 483:
              handler = 559;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[4];
              r5 = Reflect.apply(r7, r8, [r5]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r20 = "err.channel.missingId";
              r21 = r7;
              r5 = Reflect.construct(r8, [r20]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 531:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 550:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 559:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 570:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 605; continue; }
              if (r3 === r4) { block = 593; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 593:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 605:
              handler = -1;
              throw r0;
            case 607:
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

  // F36817
  function make36817(env) {
    return H.capture(function fn36817(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F36818
  function make36818(env) {
    return H.capture(function fn36818(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      if (r1) {
        r3 = r2.id;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r3 = r2.id;
        r2 = "";
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F36819
  function make36819(env) {
    return H.capture(function fn36819(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = {id: null, name: null};
            r4 = r3.id;
            r2.id = r4;
            r4 = r3.name;
            if (!(typeof r4 === "string")) { block = 48; continue; }
            r5 = r3.name;
            r4 = r5.trim;
            r4 = Reflect.apply(r4, r5, []);
            if (r4) { block = 55; continue; }
          case 48:
            r4 = r3.id;
            block = 69; continue;
          case 55:
            r6 = r3.name;
            r5 = r6.trim;
            r4 = Reflect.apply(r5, r6, []);
          case 69:
            r2.name = r4;
            r4 = r3.contextWindow;
            if (!(typeof r4 === "number")) { block = 99; continue; }
            r4 = r3.contextWindow;
            r0 = 0;
            if (r4 > r0) { block = 103; continue; }
          case 99:
            r4 = {};
            block = 122; continue;
          case 103:
            r5 = {contextWindow: null};
            r6 = r3.contextWindow;
            r5.contextWindow = r6;
            r4 = r5;
          case 122:
            r8 = r2;
            r7 = r4;
            r4 = H.spread(r8, r7);
            r4 = r3.maxTokens;
            if (!(typeof r4 === "number")) { block = 158; continue; }
            r4 = r3.maxTokens;
            r0 = 0;
            if (r4 > r0) { block = 162; continue; }
          case 158:
            r4 = {};
            block = 181; continue;
          case 162:
            r5 = {maxTokens: null};
            r6 = r3.maxTokens;
            r5.maxTokens = r6;
            r4 = r5;
          case 181:
            r8 = r2;
            r7 = r4;
            r4 = H.spread(r8, r7);
            r3 = r3.vision;
            r1 = true;
            if (r3 === r1) { block = 207; continue; }
            r3 = {};
            block = 217; continue;
          case 207:
            r3 = {vision: true};
          case 217:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            return r2;
        }
      }
    }, env);
  }

  // F36820
  function make36820(env) {
    return H.capture(function fn36820(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r1 = {id: null, name: null};
      r3 = r2.id;
      r1.id = r3;
      r3 = r2.name;
      r1.name = r3;
      r3 = r2.contextWindow;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {contextWindow: null};
        r5 = r2.contextWindow;
        r4.contextWindow = r5;
        r3 = r4;
      }
      r7 = r1;
      r6 = r3;
      r3 = H.spread(r7, r6);
      r3 = r2.maxTokens;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {maxTokens: null};
        r5 = r2.maxTokens;
        r4.maxTokens = r5;
        r3 = r4;
      }
      r7 = r1;
      r6 = r3;
      r3 = H.spread(r7, r6);
      r2 = r2.vision;
      r0 = true;
      if (!(r2 === r0)) {
        r2 = {};
      } else {
        r2 = {vision: true};
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  return make1800(void 0);
};
