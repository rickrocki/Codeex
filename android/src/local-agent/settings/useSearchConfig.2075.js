// Metro 2075 · useSearchConfig
module.exports = function(H) {
  // F2076
  function make2076(env) {
    return H.capture(function module2075(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
            r2 = make14582(r4);
            r4[13] = r2;
            r2 = make14583(r4);
            r4[14] = r2;
            r8 = make14584(r4);
            r4[15] = r8;
            r0 = void 0;
            r2 = make14587(r0);
            r4[16] = r2;
            r2 = make14588(r0);
            r4[17] = r2;
            r2 = make14589(r4);
            r4[18] = r2;
            r10 = make14590(r4);
            r4[19] = r10;
            r11 = make14591(r4);
            r4[20] = r11;
            r2 = make14592(r4);
            r4[21] = r2;
            r2 = make14593(r4);
            r4[22] = r2;
            r2 = make14595(r4);
            r4[23] = r2;
            r2 = make14597(r4);
            r4[24] = r2;
            r2 = make14598(r0);
            r4[25] = r2;
            r2 = make14600(r4);
            r4[26] = r2;
            r2 = make14603(r4);
            r4[27] = r2;
            r2 = make14605(r4);
            r4[28] = r2;
            r2 = make14606(r4);
            r4[29] = r2;
            r3 = make14607(r4);
            r4[30] = r3;
            r9 = make14609(r4);
            r4[31] = r9;
            r2 = globalThis;
            r15 = H.globalValue("Object");
            r14 = r15.defineProperty;
            r13 = "__esModule";
            r12 = {value: true};
            r12 = Reflect.apply(r14, r15, [r6, r13, r12]);
            r6.EMPTY_SEARCH_CONFIG = r0;
            r6.SEARCH_CONFIG_KEY = r0;
            r12 = make14599(r4);
            r6.addSearchChannel = r12;
            r6.ensureSearchConfigLoaded = r11;
            r11 = make14610(r4);
            r6.hasSearchTarget = r11;
            r11 = make14586(r4);
            r6.officialSearchBaseUrl = r11;
            r6.parseSearchConfig = r10;
            r10 = make14604(r4);
            r6.removeSearchChannel = r10;
            r10 = make14608(r4);
            r6.resolveSearchCandidates = r10;
            r6.resolveSearchTarget = r9;
            r9 = make14594(r4);
            r6.saveSearchConfig = r9;
            r9 = make14601(r4);
            r6.searchChannelById = r9;
            r6.searchConfig = r8;
            r6.searchSources = r3;
            r3 = make14596(r4);
            r6.setSearchActive = r3;
            r3 = make14602(r4);
            r6.updateSearchChannel = r3;
            r3 = make14585(r4);
            r6.useSearchConfig = r3;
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
            r5 = "dsh-local-agent-search-config";
            r6.SEARCH_CONFIG_KEY = r5;
            r4[5] = r5;
            r5 = {active: "auto", channels: null};
            r7 = [];
            r5.channels = r7;
            r6.EMPTY_SEARCH_CONFIG = r5;
            r4[6] = r5;
            r6 = {bocha: "https://api.bochaai.com", tavily: "https://api.tavily.com"};
            r4[7] = r6;
            r4[8] = r5;
            r1 = false;
            r4[9] = r1;
            r1 = null;
            r4[10] = r1;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r5 = Reflect.apply(r5, r6, []);
            r4[11] = r5;
            r5 = H.globalValue("Set");
            r6 = void 0;
            r19 = r6;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r6;
            r4[12] = r5;
            r1 = r4[9];
            if (r1) { block = 619; continue; }
            r5 = r4[10];
            if (r5) { block = 634; continue; }
            r5 = r3.default;
            r3 = make25308(r4);
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = Reflect.apply(r3, r0, []);
            r4[10] = r3;
            block = 634; continue;
          case 619:
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
          case 634:
            return r0;
        }
      }
    }, env);
  }

  // F14582 · emit
  function make14582(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[12];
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

  // F14583 · subscribe
  function make14583(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[12];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25301(scope);
    }, env);
  }

  // F14584 · searchConfig
  function make14584(env) {
    return H.capture(function searchConfig() {
      return env[8];
    }, env);
  }

  // F14585 · useSearchConfig
  function make14585(env) {
    return H.capture(function useSearchConfig() {
      const value = env[4];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[14];
      const value3 = env[15];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F14586 · officialSearchBaseUrl
  function make14586(env) {
    return H.capture(function officialSearchBaseUrl(arg1) {
      const value = env[7];
      return value[arg1];
    }, env);
  }

  // F14587 · isDeepSeekChannel
  function make14587(env) {
    return H.capture(function isDeepSeekChannel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r2 = r0.providerId;
              r1 = "deepseek";
              if (r2 === r1) { block = 87; continue; }
              handler = 81;
              r1 = globalThis;
              r2 = H.globalValue("URL");
              r1 = r0.baseUrl;
              r0 = r1.trim;
              r3 = Reflect.apply(r0, r1, []);
              r1 = void 0;
              r4 = r1;
              r0 = Reflect.construct(r2, [r3]);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = r0.hostname;
              r0 = r1.toLowerCase;
              r1 = Reflect.apply(r0, r1, []);
              handler = -1;
              r0 = "api.deepseek.com";
              r0 = r1 === r0;
              return r0;
            case 81:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 87:
              handler = -1;
              r0 = true;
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

  // F14588 · parseChannel
  function make14588(env) {
    return H.capture(function parseChannel(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 344; continue; }
            if (!(typeof r2 === "object")) { block = 344; continue; }
            r11 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (r3) { block = 344; continue; }
            r4 = r2.vendor;
            r3 = "bocha";
            if (r4 === r3) { block = 75; continue; }
            r4 = r2.vendor;
            r3 = "tavily";
            r5 = null;
            if (!(r4 === r3)) { block = 81; continue; }
          case 75:
            r5 = r2.vendor;
          case 81:
            if (r5) { block = 88; continue; }
            r1 = null;
            return r1;
          case 88:
            r10 = arg2;
            r3 = r2.id;
            if (!(typeof r3 === "string")) { block = 121; continue; }
            r4 = r2.id;
            r3 = r4.trim;
            r3 = Reflect.apply(r3, r4, []);
            if (r3) { block = 156; continue; }
          case 121:
            r0 = 1;
            r7 = r10 + r0;
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r4 = "-";
            r3 = "";
            r4 = Reflect.apply(r6, r3, [r5, r4, r7]);
            block = 170; continue;
          case 156:
            r6 = r2.id;
            r3 = r6.trim;
            r4 = Reflect.apply(r3, r6, []);
          case 170:
            r7 = arg3;
            r3 = r7.has;
            r6 = Reflect.apply(r3, r7, [r4]);
            r0 = 1;
            r9 = "-";
            r3 = "";
            r8 = r4;
            r4 = r8;
            if (!r6) { block = 244; continue; }
          case 203:
            r12 = r10 + r0;
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r12 = Reflect.apply(r6, r3, [r8, r9, r12]);
            r6 = r7.has;
            r6 = Reflect.apply(r6, r7, [r12]);
            r8 = r12;
            r4 = r8;
            if (r6) { block = 203; continue; }
          case 244:
            r6 = r7.add;
            r6 = Reflect.apply(r6, r7, [r4]);
            r7 = r2.apiKey;
            r6 = r4;
            r4 = r3;
            if (!(typeof r7 === "string")) { block = 289; continue; }
            r8 = r2.apiKey;
            r7 = r8.trim;
            r4 = Reflect.apply(r7, r8, []);
          case 289:
            r7 = r2.baseUrl;
            if (!(typeof r7 === "string")) { block = 316; continue; }
            r7 = r2.baseUrl;
            r2 = r7.trim;
            r3 = Reflect.apply(r2, r7, []);
          case 316:
            r2 = {id: null, vendor: null, apiKey: null, baseUrl: null};
            r2.id = r6;
            r2.vendor = r5;
            r2.apiKey = r4;
            r2.baseUrl = r3;
            return r2;
          case 344:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F14589 · normalize
  function make14589(env) {
    return H.capture(function normalize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r5 = arg1;
            r1 = globalThis;
            r1 = H.globalValue("Set");
            r2 = void 0;
            r8 = r2;
            r1 = Reflect.construct(r1, []);
            r1 = H.isObject(r1) ? r1 : r2;
            r4[0] = r1;
            r3 = r5.channels;
            r2 = r3.map;
            r1 = make25302(r4);
            r3 = Reflect.apply(r2, r3, [r1]);
            r2 = r3.filter;
            r0 = void 0;
            r1 = make25303(r0);
            r2 = Reflect.apply(r2, r3, [r1]);
            r6 = r5.active;
            r3 = "auto";
            r1 = r3;
            if (!(typeof r6 === "string")) { block = 98; continue; }
            r1 = r5.active;
          case 98:
            r4[1] = r1;
            if (r1 === r3) { block = 132; continue; }
            r5 = "deepseek";
            if (r1 === r5) { block = 132; continue; }
            r5 = r2.some;
            r4 = make25304(r4);
            r4 = Reflect.apply(r5, r2, [r4]);
            if (!r4) { block = 135; continue; }
          case 132:
            r3 = r1;
          case 135:
            r1 = {active: null, channels: null};
            r1.active = r3;
            r1.channels = r2;
            return r1;
        }
      }
    }, env);
  }

  // F14590 · parseSearchConfig
  function make14590(env) {
    return H.capture(function parseSearchConfig(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r6 = arg1;
            if (!r6) { block = 372; continue; }
            if (!(typeof r6 === "object")) { block = 372; continue; }
            r2 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r6]);
            if (r3) { block = 372; continue; }
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r3 = r6.channels;
            r3 = Reflect.apply(r4, r5, [r3]);
            if (r3) { block = 226; continue; }
            r4 = r6.provider;
            r3 = "bocha";
            if (r4 === r3) { block = 104; continue; }
            r4 = r6.provider;
            r3 = "tavily";
            r7 = null;
            if (!(r4 === r3)) { block = 109; continue; }
          case 104:
            r7 = r6.provider;
          case 109:
            r3 = r6.apiKey;
            r8 = "";
            r4 = r8;
            if (!(typeof r3 === "string")) { block = 145; continue; }
            r5 = r6.apiKey;
            r3 = r5.trim;
            r4 = Reflect.apply(r3, r5, []);
          case 145:
            if (!r7) { block = 151; continue; }
            if (r4) { block = 157; continue; }
          case 151:
            r3 = r1[6];
            return r3;
          case 157:
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r3 = "-1";
            r8 = Reflect.apply(r5, r8, [r7, r3]);
            r3 = {active: null, channels: null};
            r3.active = r8;
            r5 = {id: null, vendor: null, apiKey: null, baseUrl: ""};
            r5.id = r8;
            r5.vendor = r7;
            r5.apiKey = r4;
            r4 = [];
            r4[0] = r5;
            r3.channels = r4;
            return r3;
          case 226:
            r5 = H.scope(env);
            r2 = H.globalValue("Set");
            r3 = void 0;
            r11 = r3;
            r2 = Reflect.construct(r2, []);
            r2 = H.isObject(r2) ? r2 : r3;
            r5[0] = r2;
            r4 = r6.channels;
            r3 = r4.map;
            r2 = make25305(r5);
            r4 = Reflect.apply(r3, r4, [r2]);
            r3 = r4.filter;
            r0 = void 0;
            r2 = make25306(r0);
            r3 = Reflect.apply(r3, r4, [r2]);
            r7 = r6.active;
            r4 = "auto";
            r2 = r4;
            if (!(typeof r7 === "string")) { block = 319; continue; }
            r2 = r6.active;
          case 319:
            r5[1] = r2;
            if (r2 === r4) { block = 353; continue; }
            r6 = "deepseek";
            if (r2 === r6) { block = 353; continue; }
            r6 = r3.some;
            r5 = make25307(r5);
            r5 = Reflect.apply(r6, r3, [r5]);
            if (!r5) { block = 356; continue; }
          case 353:
            r4 = r2;
          case 356:
            r2 = {active: null, channels: null};
            r2.active = r4;
            r2.channels = r3;
            return r2;
          case 372:
            r1 = r1[6];
            return r1;
        }
      }
    }, env);
  }

  // F14591 · ensureSearchConfigLoaded
  function make14591(env) {
    return H.capture(function ensureSearchConfigLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = r3[9];
      if (!(r0)) {
        r1 = r3[10];
        if (!(r1)) {
          r2 = r3[2];
          r4 = r2.default;
          r0 = void 0;
          r2 = make25308(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[10] = r2;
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

  // F14592 · persist
  function make14592(env) {
    return H.capture(function persist(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F14593 · _persist
  function make14593(env) {
    return H.capture(function _persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25309(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F14594 · saveSearchConfig
  function make14594(env) {
    return H.capture(function saveSearchConfig(arg1) {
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

  // F14595 · _saveSearchConfig
  function make14595(env) {
    return H.capture(function _saveSearchConfig() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25310(r4);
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

  // F14596 · setSearchActive
  function make14596(env) {
    return H.capture(function setSearchActive(arg1) {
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

  // F14597 · _setSearchActive
  function make14597(env) {
    return H.capture(function _setSearchActive() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25311(r4);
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

  // F14598 · newChannelId
  function make14598(env) {
    return H.capture(function newChannelId(arg1) {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const get_toString = value.toString;
      const value2 = Reflect.apply(get_toString, value, [36]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "-", value2]);
    }, env);
  }

  // F14599 · addSearchChannel
  function make14599(env) {
    return H.capture(function addSearchChannel(arg1) {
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

  // F14600 · _addSearchChannel
  function make14600(env) {
    return H.capture(function _addSearchChannel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25312(r4);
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

  // F14601 · searchChannelById
  function make14601(env) {
    return H.capture(function searchChannelById(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r2 = r2[8];
      r3 = r2.channels;
      r2 = r3.find;
      r1 = make25313(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F14602 · updateSearchChannel
  function make14602(env) {
    return H.capture(function updateSearchChannel(arg1, arg2) {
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

  // F14603 · _updateSearchChannel
  function make14603(env) {
    return H.capture(function _updateSearchChannel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25314(r4);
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

  // F14604 · removeSearchChannel
  function make14604(env) {
    return H.capture(function removeSearchChannel(arg1) {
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

  // F14605 · _removeSearchChannel
  function make14605(env) {
    return H.capture(function _removeSearchChannel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25315(r4);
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

  // F14606 · channelBaseUrl
  function make14606(env) {
    return H.capture(function channelBaseUrl(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = r1.baseUrl;
      if (!(r0)) {
        r2 = env;
        r2 = r2[7];
        r1 = r1.vendor;
        r0 = r2[r1];
      }
      return r0;
    }, env);
  }

  // F14607 · searchSources
  function make14607(env) {
    return H.capture(function searchSources() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r1 = arguments[0];
              r4 = void 0;
              if (!(r1 === r4)) { block = 16; continue; }
              r1 = r5[8];
            case 16:
              handler = -1;
              r3 = arguments[1];
              if (!(r3 === r4)) { block = 56; continue; }
              r2 = r5[0];
              r0 = r5[1];
              r0 = r0[4];
              r0 = Reflect.apply(r2, r4, [r0]);
              r0 = r0.localAgentConfig;
              r0 = Reflect.apply(r0, r4, []);
              r3 = r0.channels;
            case 56:
              handler = -1;
              r2 = r3.find;
              r0 = make25316(r5);
              r3 = Reflect.apply(r2, r3, [r0]);
              r0 = "";
              if (!r3) { block = 94; continue; }
              r2 = r3.name;
              if (r2) { block = 91; continue; }
              r2 = r3.baseUrl;
            case 91:
              handler = -1;
              r0 = r2;
            case 94:
              handler = -1;
              r2 = {id: "deepseek", kind: "deepseek", label: null, ready: null};
              r2.label = r0;
              r0 = globalThis;
              r0 = H.globalValue("Boolean");
              r0 = Reflect.apply(r0, r4, [r3]);
              r2.ready = r0;
              r0 = [];
              r0[0] = r2;
              r1 = r1.channels;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 147:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r4) { block = 250; continue; }
              handler = 243;
              r7 = r0.push;
              r6 = {id: null, kind: null, label: null, ready: null};
              r9 = r8.id;
              r6.id = r9;
              r9 = r8.vendor;
              r6.kind = r9;
              r9 = r5[29];
              r9 = Reflect.apply(r9, r4, [r8]);
              r6.label = r9;
              r9 = r8.apiKey;
              r8 = r9.trim;
              r8 = Reflect.apply(r8, r9, []);
              r8 = r8.length;
              r8 = r8 > r1;
              r6.ready = r8;
              r6 = Reflect.apply(r7, r0, [r6]);
              block = 147; continue;
            case 243:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 250:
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

  // F14608 · resolveSearchCandidates
  function make14608(env) {
    return H.capture(function resolveSearchCandidates() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r3[8];
      }
      r1 = H.scope(env);
      r1[0] = r2;
      r4 = arguments[1];
      if (!(!(r4 === r0))) {
        r6 = r3[0];
        r5 = r3[1];
        r5 = r5[4];
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r5.localAgentConfig;
        r5 = Reflect.apply(r5, r0, []);
        r4 = r5.channels;
      }
      r1[1] = r4;
      r3 = r3[30];
      r5 = Reflect.apply(r3, r0, [r2, r4]);
      r4 = r2.active;
      r2 = "auto";
      r3 = r5;
      if (!(r4 === r2)) {
        r4 = r5.filter;
        r2 = make25319(r1);
        r3 = Reflect.apply(r4, r5, [r2]);
      }
      r2 = r3.map;
      r1 = make25320(r1);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.filter;
      r1 = make25321(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F14609 · resolveSearchTarget
  function make14609(env) {
    return H.capture(function resolveSearchTarget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r3[8];
      }
      r4 = arguments[1];
      if (!(!(r4 === r0))) {
        r5 = r3[0];
        r1 = r3[1];
        r1 = r1[4];
        r1 = Reflect.apply(r5, r0, [r1]);
        r1 = r1.localAgentConfig;
        r1 = Reflect.apply(r1, r0, []);
        r4 = r1.channels;
      }
      if (!(!(r2 === r0))) {
        r2 = r3[8];
      }
      r1 = H.scope(env);
      r1[0] = r2;
      if (!(!(r4 === r0))) {
        r6 = r3[0];
        r5 = r3[1];
        r5 = r5[4];
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r5.localAgentConfig;
        r5 = Reflect.apply(r5, r0, []);
        r4 = r5.channels;
      }
      r1[1] = r4;
      r3 = r3[30];
      r5 = Reflect.apply(r3, r0, [r2, r4]);
      r4 = r2.active;
      r2 = "auto";
      r3 = r5;
      if (!(r4 === r2)) {
        r4 = r5.filter;
        r2 = make25319(r1);
        r3 = Reflect.apply(r4, r5, [r2]);
      }
      r2 = r3.map;
      r1 = make25320(r1);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.filter;
      r1 = make25321(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      r1 = r1[0];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F14610 · hasSearchTarget
  function make14610(env) {
    return H.capture(function hasSearchTarget() {
      const value = env[31];
      const value2 = value();
      return value2 !== null;
    }, env);
  }

  // F25301
  function make25301(env) {
    return H.capture(function fn25301() {
      const get_p = env.p;
      const value = get_p[12];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25302
  function make25302(env) {
    return H.capture(function fn25302(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[17];
      const value2 = env[0];
      return value(arg1, arg2, value2);
    }, env);
  }

  // F25303
  function make25303(env) {
    return H.capture(function fn25303(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F25304
  function make25304(env) {
    return H.capture(function fn25304(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F25305
  function make25305(env) {
    return H.capture(function fn25305(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[17];
      const value2 = env[0];
      return value(arg1, arg2, value2);
    }, env);
  }

  // F25306
  function make25306(env) {
    return H.capture(function fn25306(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F25307
  function make25307(env) {
    return H.capture(function fn25307(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F25308
  function make25308(env) {
    return H.capture(function fn25308() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33100(scope));
    }, env);
  }

  // F25309
  function make25309(env) {
    return H.capture(function fn25309(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make33101(scope));
    }, env);
  }

  // F25310
  function make25310(env) {
    return H.capture(function fn25310(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33102(scope));
    }, env);
  }

  // F25311
  function make25311(env) {
    return H.capture(function fn25311(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33103(scope));
    }, env);
  }

  // F25312
  function make25312(env) {
    return H.capture(function fn25312(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make33104(scope));
    }, env);
  }

  // F25313
  function make25313(env) {
    return H.capture(function fn25313(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F25314
  function make25314(env) {
    return H.capture(function fn25314(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make33105(scope));
    }, env);
  }

  // F25315
  function make25315(env) {
    return H.capture(function fn25315(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33106(scope));
    }, env);
  }

  // F25316
  function make25316(env) {
    return H.capture(function fn25316(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = r3.apiKey;
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      if (r1) {
        r4 = r3.baseUrl;
        r2 = r4.trim;
        r1 = Reflect.apply(r2, r4, []);
      }
      if (r1) {
        r2 = env;
        r2 = r2[16];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F25317
  function make25317(env) {
    return H.capture(function fn25317(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = r3.apiKey;
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      if (r1) {
        r4 = r3.baseUrl;
        r2 = r4.trim;
        r1 = Reflect.apply(r2, r4, []);
      }
      if (r1) {
        r2 = env;
        r2 = r2[16];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F25318
  function make25318(env) {
    return H.capture(function fn25318(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F25319
  function make25319(env) {
    return H.capture(function fn25319(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_active = value.active;
      return get_id === get_active;
    }, env);
  }

  // F25320
  function make25320(env) {
    return H.capture(function fn25320(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r6 = arg1;
            r2 = env.p;
            r5 = r1[0];
            r4 = r1[1];
            r3 = H.scope(r2);
            r3[0] = r6;
            r7 = r6.ready;
            r1 = null;
            if (!r7) { block = 335; continue; }
            r7 = r6.kind;
            r6 = "deepseek";
            if (r7 === r6) { block = 183; continue; }
            r6 = r5.channels;
            r5 = r6.find;
            r3 = make25318(r3);
            r6 = Reflect.apply(r5, r6, [r3]);
            r1 = null;
            if (!r6) { block = 335; continue; }
            r5 = r6.apiKey;
            r3 = r5.trim;
            r3 = Reflect.apply(r3, r5, []);
            r1 = null;
            if (!r3) { block = 335; continue; }
            r3 = {provider: null, apiKey: null, baseUrl: null};
            r5 = r6.vendor;
            r3.provider = r5;
            r7 = r6.apiKey;
            r5 = r7.trim;
            r5 = Reflect.apply(r5, r7, []);
            r3.apiKey = r5;
            r5 = r6.baseUrl;
            if (r5) { block = 171; continue; }
            r7 = r2[7];
            r6 = r6.vendor;
            r5 = r7[r6];
          case 171:
            r3.baseUrl = r5;
            r1 = r3;
            block = 335; continue;
          case 183:
            r3 = r4.find;
            r2 = make25317(r2);
            r3 = Reflect.apply(r3, r4, [r2]);
            r1 = null;
            if (!r3) { block = 335; continue; }
            r2 = {provider: "deepseek", apiKey: null, baseUrl: null};
            r5 = r3.apiKey;
            r4 = r5.trim;
            r4 = Reflect.apply(r4, r5, []);
            r2.apiKey = r4;
            r4 = r3.baseUrl;
            r3 = r4.trim;
            r5 = Reflect.apply(r3, r4, []);
            r4 = r5.replace;
            r6 = "";
            r3 = new RegExp("\\/+$", "");
            r5 = Reflect.apply(r4, r5, [r3, r6]);
            r4 = r5.replace;
            r3 = new RegExp("\\/(?:anthropic|v1)$", "i");
            r5 = Reflect.apply(r4, r5, [r3, r6]);
            r4 = r5.replace;
            r3 = new RegExp("\\/+$", "");
            r3 = Reflect.apply(r4, r5, [r3, r6]);
            r2.baseUrl = r3;
            r1 = r2;
          case 335:
            return r1;
        }
      }
    }, env);
  }

  // F25321
  function make25321(env) {
    return H.capture(function fn25321(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F33100 · ?anon_0_
  function make33100(env) {
    return H.capture(function fn33100() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 473; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = true;
              r9 = null;
              r8 = globalThis;
              if (r14 === r7) { block = 439; continue; }
            case 55:
              handler = 391;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 282; continue; }
              if (r5 === r14) { block = 249; continue; }
              if (r4 === r14) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 150; continue; }
              r14 = r1[0];
              r14[0] = r0;
              r15 = r14[0];
              if (!r15) { block = 144; continue; }
              r15 = r1[1];
              r16 = r15[19];
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r14 = r14[0];
              r14 = Reflect.apply(r17, r18, [r14]);
              r14 = Reflect.apply(r16, r11, [r14]);
              r15[8] = r14;
            case 144:
              handler = 391;
              r1[3] = r5;
              block = 206; continue;
            case 150:
              handler = 391;
              r1[3] = r13;
              r14 = r1[1];
              r14[9] = r10;
              r14[10] = r9;
              r14 = r14[13];
              r14 = Reflect.apply(r14, r11, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 193:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 202:
              handler = 391;
              r1[3] = r5;
            case 206:
              handler = 391;
              r1[3] = r13;
              r14 = r1[1];
              r14[9] = r10;
              r14[10] = r9;
              r14 = r14[13];
              r14 = Reflect.apply(r14, r11, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 249:
              handler = 391;
              r15 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r15[9] = r10;
              r15[10] = r9;
              r15 = r15[13];
              r15 = Reflect.apply(r15, r11, []);
              throw r14;
            case 282:
              handler = 391;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r1[1] = r12;
              r14 = H.scope(null);
              r1[0] = r14;
              r14[0] = r11;
              r1[3] = r4;
              r14 = r12[3];
              r16 = r14.default;
              r15 = r16.getItem;
              r14 = r12[5];
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 363:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 382:
              handler = 391;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 391:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 430; continue; }
              if (r5 === r14) { block = 421; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 421:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 430:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 439:
              handler = -1;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 459; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 459:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 471:
              handler = -1;
              throw r0;
            case 473:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33101 · ?anon_0_
  function make33101(env) {
    return H.capture(function fn33101(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 335; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 298; continue; }
              handler = 287;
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
              handler = 287;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 287;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 287;
              r5 = 1;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r8 = env.p;
              r7 = H.scope(r8);
              r11 = r1[0];
              r10 = r8[18];
              r9 = void 0;
              r10 = Reflect.apply(r10, r9, [r11]);
              r8[8] = r10;
              r10 = r8[13];
              r10 = Reflect.apply(r10, r9, []);
              r10 = globalThis;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r10 = r8[8];
              r10 = Reflect.apply(r11, r12, [r10]);
              r7[0] = r10;
              r11 = r8[11];
              r10 = r11.catch;
              r9 = make37090(r9);
              r10 = Reflect.apply(r10, r11, [r9]);
              r9 = r10.then;
              r7 = make37091(r7);
              r7 = Reflect.apply(r9, r10, [r7]);
              r8[11] = r7;
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 259:
              handler = 287;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 278:
              handler = 287;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 287:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 298:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 321; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 321:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 333:
              handler = -1;
              throw r0;
            case 335:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F33102 · ?anon_0_
  function make33102(env) {
    return H.capture(function fn33102(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 356; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 319; continue; }
              handler = 308;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 207; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 308;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 308;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 308;
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 179; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[21];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 179:
              handler = 308;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 198:
              handler = 308;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 207:
              handler = 308;
              r5 = 1;
              if (r3 === r5) { block = 299; continue; }
              if (r3 === r4) { block = 280; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r7[20];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 280:
              handler = 308;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 299:
              handler = 308;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 308:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 319:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 354; continue; }
              if (r3 === r4) { block = 342; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 342:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 354:
              handler = -1;
              throw r0;
            case 356:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33103 · ?anon_0_
  function make33103(env) {
    return H.capture(function fn33103(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 375; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 338; continue; }
              handler = 327;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 226; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 327;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 327;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 327;
              if (r3 === r5) { block = 217; continue; }
              if (r3 === r4) { block = 198; continue; }
              r7 = r1[1];
              r10 = r1[2];
              r9 = r10[21];
              r8 = {};
              r11 = r10[8];
              r12 = r8;
              r10 = H.spread(r12, r11);
              r7 = r7[0];
              H.own(r8, "active", r7);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 198:
              handler = 327;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 217:
              handler = 327;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 226:
              handler = 327;
              r5 = 1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 299; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r7[20];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 299:
              handler = 327;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 318:
              handler = 327;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 327:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 338:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 361; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 361:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 373:
              handler = -1;
              throw r0;
            case 375:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F33104 · ?anon_0_
  function make33104(env) {
    return H.capture(function fn33104(arg1) {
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
              if (r0 === r4) { block = 574; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 537; continue; }
              handler = 526;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r12 = 0;
              if (r12 === r7) { block = 421; continue; }
              r5 = 1;
              if (r5 === r7) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 106; continue; }
              r7 = r1[3];
              r7 = r7[1];
              r8 = r7.id;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 106:
              handler = 526;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 125:
              handler = 526;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 134:
              handler = 526;
              if (r3 === r5) { block = 412; continue; }
              if (r3 === r4) { block = 393; continue; }
              r8 = r1[3];
              r9 = r1[4];
              r7 = {id: null, vendor: null, apiKey: null, baseUrl: null};
              r11 = r9[25];
              r9 = r8[0];
              r10 = r9.vendor;
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r7.id = r10;
              r10 = r8[0];
              r10 = r10.vendor;
              r7.vendor = r10;
              r10 = r8[0];
              r11 = r10.apiKey;
              r10 = r11.trim;
              r10 = Reflect.apply(r10, r11, []);
              r7.apiKey = r10;
              r8 = r8[0];
              r10 = r8.baseUrl;
              r1[1] = r10;
              r8 = null;
              if (!(r10 == r8)) { block = 255; continue; }
              r8 = "";
              r1[1] = r8;
            case 255:
              handler = 526;
              r11 = r1[3];
              r10 = r1[4];
              r13 = r1[1];
              r8 = r13.trim;
              r8 = Reflect.apply(r8, r13, []);
              r7.baseUrl = r8;
              r11[1] = r7;
              r8 = r10[21];
              r7 = {};
              r15 = r10[8];
              r16 = r7;
              r13 = H.spread(r16, r15);
              r1[2] = r12;
              r10 = r10[8];
              r15 = r10.channels;
              r10 = [];
              r14 = r1[2];
              r16 = r10;
              r12 = H.append(r16, r15, r14);
              r1[2] = r12;
              r11 = r11[1];
              H.own(r10, r12, r11, true);
              r11 = r1[2];
              r11 = r11 + r5;
              r1[2] = r11;
              H.own(r7, "channels", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 393:
              handler = 526;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 412:
              handler = 526;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 421:
              handler = 526;
              r5 = 1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 498; continue; }
              r7 = env.p;
              r1[4] = r7;
              r9 = H.scope(null);
              r1[3] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r7 = r7[20];
              r7 = Reflect.apply(r7, r8, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 498:
              handler = 526;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 517:
              handler = 526;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 526:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 537:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 572; continue; }
              if (r3 === r4) { block = 560; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 560:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 572:
              handler = -1;
              throw r0;
            case 574:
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

  // F33105 · ?anon_0_
  function make33105(env) {
    return H.capture(function fn33105(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 419; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 382; continue; }
              handler = 371;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 258; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 371;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 371;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 371;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r7 = r1[2];
              r10 = r1[3];
              r8 = r10[8];
              r11 = r8.channels;
              r9 = r11.map;
              r8 = make37092(r7);
              r8 = Reflect.apply(r9, r11, [r8]);
              r7[2] = r8;
              r9 = r10[21];
              r8 = {};
              r12 = r10[8];
              r13 = r8;
              r10 = H.spread(r13, r12);
              r7 = r7[2];
              H.own(r8, "channels", r7);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 230:
              handler = 371;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 371;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 258:
              handler = 371;
              r5 = 1;
              if (r3 === r5) { block = 362; continue; }
              if (r3 === r4) { block = 343; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r1[1];
              r9[1] = r8;
              r8 = void 0;
              r9[2] = r8;
              r7 = r7[20];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 343:
              handler = 371;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 362:
              handler = 371;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 371:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 382:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 405; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 405:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 417:
              handler = -1;
              throw r0;
            case 419:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33106 · ?anon_0_
  function make33106(env) {
    return H.capture(function fn33106(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 449; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 412; continue; }
              handler = 401;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 296; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 401;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 401;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 401;
              if (r3 === r5) { block = 287; continue; }
              if (r3 === r4) { block = 268; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[8];
              r11 = r9.channels;
              r10 = r11.filter;
              r9 = make37093(r7);
              r9 = Reflect.apply(r10, r11, [r9]);
              r7[1] = r9;
              r9 = r8[21];
              r8 = r8[8];
              r8 = r8.active;
              r7 = r7[0];
              r10 = "auto";
              if (r8 === r7) { block = 212; continue; }
              r7 = r1[2];
              r7 = r7[8];
              r10 = r7.active;
            case 212:
              handler = 401;
              r8 = {active: null, channels: null};
              r7 = r1[1];
              r8.active = r10;
              r7 = r7[1];
              r8.channels = r7;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 268:
              handler = 401;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 287:
              handler = 401;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 296:
              handler = 401;
              r5 = 1;
              if (r3 === r5) { block = 392; continue; }
              if (r3 === r4) { block = 373; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r7 = r7[20];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 373:
              handler = 401;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 392:
              handler = 401;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 401:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 412:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 435; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 435:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 447:
              handler = -1;
              throw r0;
            case 449:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F37090
  function make37090(env) {
    return H.capture(function fn37090() {
      return void 0;
    }, env);
  }

  // F37091
  function make37091(env) {
    return H.capture(function fn37091() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = get_p[5];
      const value3 = env[0];
      return Reflect.apply(get_setItem, get_default, [value2, value3]);
    }, env);
  }

  // F37092
  function make37092(env) {
    return H.capture(function fn37092(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.id;
      r1 = r2[0];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[1];
        r3 = r2.vendor;
        H.own(r1, "vendor", r3);
        r4 = r2.apiKey;
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        H.own(r1, "apiKey", r3);
        r3 = r2.baseUrl;
        r2 = r3.trim;
        r2 = Reflect.apply(r2, r3, []);
        H.own(r1, "baseUrl", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37093
  function make37093(env) {
    return H.capture(function fn37093(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  return make2076(void 0);
};
