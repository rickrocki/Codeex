// Metro 2071 · useLocalAgentConfig
module.exports = function(H) {
  // F2072
  function make2072(env) {
    return H.capture(function module2071(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[14] = make14507(scope);
      scope[15] = make14508(scope);
      scope[16] = make14509(scope);
      scope[19] = make14510(scope);
      scope[21] = make14513(void 0);
      scope[22] = make14514(scope);
      const fn_parseLocalAgentConfig = make14515(scope);
      scope[23] = fn_parseLocalAgentConfig;
      scope[25] = make14520(scope);
      scope[26] = make14521(scope);
      scope[27] = make14525(scope);
      scope[28] = make14527(scope);
      scope[29] = make14529(scope);
      scope[30] = make14531(scope);
      scope[31] = make14533(scope);
      scope[32] = make14535(scope);
      scope[33] = make14537(scope);
      scope[34] = make14539(scope);
      scope[35] = make14543(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EMPTY_DEFAULT_MODELS = void 0;
      exports.EMPTY_MODEL_SLOT = void 0;
      exports.LOCAL_AGENT_STORAGE_KEY = void 0;
      exports.addAgentChat = make14524(scope);
      exports.deleteAgentChannel = make14538(scope);
      exports.deleteAgentChat = make14528(scope);
      exports.deleteAgentIdentity = make14534(scope);
      exports.duplicateGroupTag = make14518(void 0);
      exports.ensureLocalAgentConfigLoaded = make14522(scope);
      exports.fetchChannelModels = make14542(scope);
      exports.localAgentConfig = make14523(scope);
      exports.modelDisplayNameFor = make14519(void 0);
      exports.modelGroupLabel = make14517(void 0);
      exports.newAgentChannelId = make14541(void 0);
      exports.newAgentIdentityId = make14540(void 0);
      exports.parseLocalAgentConfig = fn_parseLocalAgentConfig;
      exports.renameAgentChat = make14526(scope);
      exports.saveAgentChannel = make14536(scope);
      exports.saveAgentIdentity = make14532(scope);
      exports.stripModelGroup = make14516(void 0);
      exports.toggleAgentChatPin = make14530(scope);
      exports.useLocalAgentConfig = make14511(scope);
      exports.useLocalAgentConfigLoaded = make14512(scope);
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
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      exports.LOCAL_AGENT_STORAGE_KEY = "dsh.ui.localAgent.mobile.v1";
      scope[5] = "dsh.ui.localAgent.mobile.v1";
      const value9 = {channelId: "", model: ""};
      exports.EMPTY_MODEL_SLOT = value9;
      scope[6] = value9;
      const value10 = {text: null, image: null, video: null};
      const value11 = {};
      H.spread(value11, value9);
      value10.text = value11;
      const value12 = {};
      H.spread(value12, value9);
      value10.image = value12;
      const value13 = {};
      H.spread(value13, value9);
      value10.video = value13;
      exports.EMPTY_DEFAULT_MODELS = value10;
      const value14 = {id: "local-agent-identity-default", chats: null, defaultModels: null};
      const value15 = [];
      value14.chats = value15;
      const value16 = {text: null, image: null, video: null};
      const value17 = {};
      H.spread(value17, value9);
      value16.text = value17;
      const value18 = {};
      H.spread(value18, value9);
      value16.image = value18;
      const value19 = {};
      H.spread(value19, value9);
      value16.video = value19;
      value14.defaultModels = value16;
      const value20 = [];
      value20[0] = value14;
      scope[7] = value20;
      scope[8] = "local-agent-channel-mock-";
      const value21 = {identities: null, channels: null, seeded: false};
      const value22 = [];
      value21.identities = value22;
      const value23 = [];
      value21.channels = value23;
      scope[9] = value21;
      scope[10] = value21;
      scope[11] = false;
      scope[12] = null;
      const global_Set = H.globalValue("Set");
      const value24 = Reflect.construct(global_Set, []);
      const value25 = H.isObject(value24) ? value24 : void 0;
      scope[13] = value25;
      const value26 = scope[10];
      scope[17] = value26;
      scope[20] = make14544(scope);
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value27 = Reflect.apply(get_resolve, global_Promise, []);
      scope[24] = value27;
      return void 0;
    }, env);
  }

  // F14507 · subscribe
  function make14507(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[13];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make25263(scope);
    }, env);
  }

  // F14508 · publish
  function make14508(env) {
    return H.capture(function publish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r0[10] = r1;
              r0 = r0[13];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 49; continue; }
              handler = 42;
              r3 = Reflect.apply(r3, r0, []);
              block = 22; continue;
            case 42:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 49:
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

  // F14509 · subscribeWithPromo
  function make14509(env) {
    return H.capture(function subscribeWithPromo(arg1) {
      const scope = H.scope(null);
      const scope2 = H.scope(env);
      scope2[0] = arg1;
      const value = env[13];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      scope[0] = make25263(scope2);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[4];
      const value5 = value2(value4);
      const get_subscribePromoScene = value5.subscribePromoScene;
      const value6 = get_subscribePromoScene(arg1);
      scope[1] = value6;
      return make25264(scope);
    }, env);
  }

  // F14510 · configSnapshot
  function make14510(env) {
    return H.capture(function configSnapshot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[4];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.readPromoScene;
      r4 = Reflect.apply(r3, r0, []);
      r1 = null;
      r1 = r4 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r4.localAgent;
      }
      r4 = r2[18];
      if (!(r3)) {
        if (!(r4 === r0)) {
          r2[18] = r0;
          r5 = r2[10];
          r2[17] = r5;
        }
        r5 = r2[10];
        return r5;
      }
      if (!(r4 === r3)) {
        r2[18] = r3;
        r2[17] = r3;
      }
      r2 = r2[17];
      return r2;
    }, env);
  }

  // F14511 · useLocalAgentConfig
  function make14511(env) {
    return H.capture(function useLocalAgentConfig() {
      const value = env[4];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[16];
      const value3 = env[19];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F14512 · useLocalAgentConfigLoaded
  function make14512(env) {
    return H.capture(function useLocalAgentConfigLoaded() {
      const value = env[4];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[14];
      const value3 = env[20];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F14513 · readString
  function make14513(env) {
    return H.capture(function readString(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "";
      if (!(!(typeof r1 === "string"))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F14514 · readModelNames
  function make14514(env) {
    return H.capture(function readModelNames(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r9 = arg1;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              if (!r9) { block = 240; continue; }
              if (!(typeof r9 === "object")) { block = 240; continue; }
              r1 = globalThis;
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r2 = Reflect.apply(r2, r3, [r9]);
              if (r2) { block = 240; continue; }
              r2 = {};
              r4 = H.globalValue("Object");
              r3 = r4.entries;
              r9 = Reflect.apply(r3, r4, [r9]);
              r3 = r9;
              r4 = H.begin(r3);
            case 76:
              handler = -1;
              r9 = r3;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r9 = r4;
              if (r9 === r0) { block = 203; continue; }
              handler = 196;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r0;
              r11 = void 0;
              if (r10) { block = 118; continue; }
              r11 = r13;
            case 118:
              handler = 196;
              r7 = r11;
              r11 = void 0;
              if (r10) { block = 151; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r0;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 151; continue; }
              r11 = r13;
              r10 = r12;
            case 151:
              handler = 196;
              r6 = r11;
              if (r10) { block = 160; continue; }
              H.close(r9, false);
            case 160:
              handler = 196;
              r10 = r8[21];
              r9 = r6;
              r5 = Reflect.apply(r10, r0, [r9]);
              r9 = r7;
              if (!r9) { block = 194; continue; }
              r9 = r5;
              if (!r9) { block = 194; continue; }
              r10 = r7;
              r9 = r5;
              r2[r10] = r9;
            case 194:
              handler = 196;
              block = 76; continue;
            case 196:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 203:
              handler = -1;
              r3 = H.globalValue("Object");
              r1 = r3.keys;
              r1 = Reflect.apply(r1, r3, [r2]);
              r3 = r1.length;
              r1 = 0;
              r3 = r3 > r1;
              r1 = void 0;
              if (!r3) { block = 238; continue; }
              r1 = r2;
            case 238:
              handler = -1;
              return r1;
            case 240:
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

  // F14515 · parseLocalAgentConfig
  function make14515(env) {
    return H.capture(function parseLocalAgentConfig(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r2 = globalThis;
          r5 = H.globalValue("Array");
          r4 = r5.isArray;
          r4 = Reflect.apply(r4, r5, [r3]);
          if (!(r4)) {
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r4 = r3.identities;
            r4 = Reflect.apply(r5, r6, [r4]);
            if (!(r4)) {
              r5 = [];
            } else {
              r7 = r3.identities;
              r6 = r7.flatMap;
              r4 = make25265(r1);
              r5 = Reflect.apply(r6, r7, [r4]);
            }
            r6 = H.globalValue("Array");
            r4 = r6.isArray;
            r2 = r3.channels;
            r2 = Reflect.apply(r4, r6, [r2]);
            if (!(r2)) {
              r4 = [];
            } else {
              r7 = r3.channels;
              r6 = r7.flatMap;
              r2 = make25266(r1);
              r4 = Reflect.apply(r6, r7, [r2]);
            }
            r2 = {identities: null, channels: null, seeded: null};
            r2.identities = r5;
            r2.channels = r4;
            r3 = r3.seeded;
            r0 = true;
            r0 = r3 === r0;
            r2.seeded = r0;
            return r2;
          }
        }
      }
      r1 = r1[9];
      return r1;
    }, env);
  }

  // F14516 · stripModelGroup
  function make14516(env) {
    return H.capture(function stripModelGroup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = r3.trim;
      r5 = Reflect.apply(r2, r3, []);
      r3 = r5.lastIndexOf;
      r2 = "/";
      r3 = Reflect.apply(r3, r5, [r2]);
      r0 = 0;
      r2 = r5;
      if (!(!(r3 > r0))) {
        r4 = r5.length;
        r0 = 1;
        r1 = r4 - r0;
        r2 = r5;
        if (!(!(r3 < r1))) {
          r4 = r5.slice;
          r3 = r3 + r0;
          r2 = Reflect.apply(r4, r5, [r3]);
        }
      }
      return r2;
    }, env);
  }

  // F14517 · modelGroupLabel
  function make14517(env) {
    return H.capture(function modelGroupLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r3 = r5.lastIndexOf;
      r2 = "/";
      r4 = Reflect.apply(r3, r5, [r2]);
      r0 = 0;
      r1 = r4 > r0;
      r2 = void 0;
      if (r1) {
        r3 = r5.slice;
        r2 = Reflect.apply(r3, r5, [r0, r4]);
      }
      return r2;
    }, env);
  }

  // F14518 · duplicateGroupTag
  function make14518(env) {
    return H.capture(function duplicateGroupTag(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = arg1;
      r4 = r8.trim;
      r9 = Reflect.apply(r4, r8, []);
      r4 = r9.lastIndexOf;
      r7 = "/";
      r4 = Reflect.apply(r4, r9, [r7]);
      r1 = 0;
      r5 = r9;
      if (!(!(r4 > r1))) {
        r6 = r9.length;
        r0 = 1;
        r2 = r6 - r0;
        r5 = r9;
        if (!(!(r4 < r2))) {
          r6 = r9.slice;
          r4 = r4 + r0;
          r5 = Reflect.apply(r6, r9, [r4]);
        }
      }
      r4 = H.scope(env);
      r6 = arg2;
      r4[0] = r5;
      r5 = r6.filter;
      r4 = make25267(r4);
      r4 = Reflect.apply(r5, r6, [r4]);
      r4 = r4.length;
      r0 = 1;
      r3 = r4 > r0;
      r4 = void 0;
      if (r3) {
        r6 = r8.lastIndexOf;
        r7 = Reflect.apply(r6, r8, [r7]);
        r3 = r7 > r1;
        r5 = void 0;
        if (r3) {
          r6 = r8.slice;
          r5 = Reflect.apply(r6, r8, [r1, r7]);
        }
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F14519 · modelDisplayNameFor
  function make14519(env) {
    return H.capture(function modelDisplayNameFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg2;
      if (!(r7)) {
        r5 = "";
        return r5;
      }
      r6 = arg1;
      r3 = null;
      r4 = r6 == r3;
      r5 = void 0;
      if (!(r4)) {
        r6 = r6.modelNames;
        r4 = r6 == r3;
        r5 = void 0;
        if (!(r4)) {
          r5 = r6[r7];
        }
      }
      if (!(!(r5 == r3))) {
        r6 = r7.trim;
        r9 = Reflect.apply(r6, r7, []);
        r7 = r9.lastIndexOf;
        r6 = "/";
        r7 = Reflect.apply(r7, r9, [r6]);
        r0 = 0;
        r6 = r9;
        if (!(!(r7 > r0))) {
          r8 = r9.length;
          r0 = 1;
          r1 = r8 - r0;
          r6 = r9;
          if (!(!(r7 < r1))) {
            r8 = r9.slice;
            r7 = r7 + r0;
            r6 = Reflect.apply(r8, r9, [r7]);
          }
        }
        r5 = r6;
      }
      return r5;
    }, env);
  }

  // F14520 · persist
  function make14520(env) {
    return H.capture(function persist(arg1) {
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

  // F14521 · _persist
  function make14521(env) {
    return H.capture(function _persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25268(r4);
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

  // F14522 · ensureLocalAgentConfigLoaded
  function make14522(env) {
    return H.capture(function ensureLocalAgentConfigLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = r3[11];
      if (!(r0)) {
        r1 = r3[12];
        if (!(r1)) {
          r2 = r3[2];
          r4 = r2.default;
          r0 = void 0;
          r2 = make25269(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[12] = r2;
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

  // F14523 · localAgentConfig
  function make14523(env) {
    return H.capture(function localAgentConfig() {
      return env[10];
    }, env);
  }

  // F14524 · addAgentChat
  function make14524(env) {
    return H.capture(function addAgentChat(arg1, arg2) {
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

  // F14525 · _addAgentChat
  function make14525(env) {
    return H.capture(function _addAgentChat() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25272(r4);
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

  // F14526 · renameAgentChat
  function make14526(env) {
    return H.capture(function renameAgentChat(arg1, arg2, arg3) {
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

  // F14527 · _renameAgentChat
  function make14527(env) {
    return H.capture(function _renameAgentChat() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25273(r4);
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

  // F14528 · deleteAgentChat
  function make14528(env) {
    return H.capture(function deleteAgentChat(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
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

  // F14529 · _deleteAgentChat
  function make14529(env) {
    return H.capture(function _deleteAgentChat() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25274(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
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

  // F14530 · toggleAgentChatPin
  function make14530(env) {
    return H.capture(function toggleAgentChatPin(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[30];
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

  // F14531 · _toggleAgentChatPin
  function make14531(env) {
    return H.capture(function _toggleAgentChatPin() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25275(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[30] = r2;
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

  // F14532 · saveAgentIdentity
  function make14532(env) {
    return H.capture(function saveAgentIdentity(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[31];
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

  // F14533 · _saveAgentIdentity
  function make14533(env) {
    return H.capture(function _saveAgentIdentity() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25276(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[31] = r2;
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

  // F14534 · deleteAgentIdentity
  function make14534(env) {
    return H.capture(function deleteAgentIdentity(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[32];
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

  // F14535 · _deleteAgentIdentity
  function make14535(env) {
    return H.capture(function _deleteAgentIdentity() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25277(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[32] = r2;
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

  // F14536 · saveAgentChannel
  function make14536(env) {
    return H.capture(function saveAgentChannel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[33];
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

  // F14537 · _saveAgentChannel
  function make14537(env) {
    return H.capture(function _saveAgentChannel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25278(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[33] = r2;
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

  // F14538 · deleteAgentChannel
  function make14538(env) {
    return H.capture(function deleteAgentChannel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[34];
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

  // F14539 · _deleteAgentChannel
  function make14539(env) {
    return H.capture(function _deleteAgentChannel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25279(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[34] = r2;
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

  // F14540 · newAgentIdentityId
  function make14540(env) {
    return H.capture(function newAgentIdentityId() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "local-agent-identity-", [value]);
    }, env);
  }

  // F14541 · newAgentChannelId
  function make14541(env) {
    return H.capture(function newAgentChannelId() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "local-agent-channel-", [value]);
    }, env);
  }

  // F14542 · fetchChannelModels
  function make14542(env) {
    return H.capture(function fetchChannelModels(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[35];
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

  // F14543 · _fetchChannelModels
  function make14543(env) {
    return H.capture(function _fetchChannelModels() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25280(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[35] = r2;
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

  // F14544 · loadedSnapshot
  function make14544(env) {
    return H.capture(function loadedSnapshot() {
      return env[11];
    }, env);
  }

  // F25263
  function make25263(env) {
    return H.capture(function fn25263() {
      const get_p = env.p;
      const value = get_p[13];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F25264
  function make25264(env) {
    return H.capture(function fn25264() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      if (!(typeof r2 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r2 = H.enclosing(r2);
      r3 = r2.p;
      r4 = r3[13];
      r3 = r4.delete;
      r2 = r2[0];
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F25265
  function make25265(env) {
    return H.capture(function fn25265(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 641; continue; }
            if (!(typeof r2 === "object")) { block = 641; continue; }
            r3 = r2.id;
            r5 = "";
            r7 = r5;
            if (!(typeof r3 === "string")) { block = 40; continue; }
            r7 = r3;
          case 40:
            if (r7) { block = 49; continue; }
            r3 = [];
            return r3;
          case 49:
            r4 = globalThis;
            r8 = H.globalValue("Array");
            r6 = r8.isArray;
            r3 = r2.chats;
            r3 = Reflect.apply(r6, r8, [r3]);
            if (r3) { block = 82; continue; }
            r10 = [];
            block = 106; continue;
          case 82:
            r8 = r2.chats;
            r6 = r8.flatMap;
            r1 = void 0;
            r3 = make33079(r1);
            r10 = Reflect.apply(r6, r8, [r3]);
          case 106:
            r6 = env;
            r3 = {id: null, chats: null, defaultModels: null};
            r3.id = r7;
            r8 = r10.filter;
            r1 = void 0;
            r7 = make25270(r1);
            r12 = Reflect.apply(r8, r10, [r7]);
            r7 = [];
            r11 = 0;
            r13 = r7;
            r11 = H.append(r13, r12, r11);
            r9 = r10.filter;
            r8 = make25271(r1);
            r12 = Reflect.apply(r9, r10, [r8]);
            r13 = r7;
            r0 = H.append(r13, r12, r11);
            r3.chats = r7;
            r7 = r2.defaultModels;
            if (!r7) { block = 562; continue; }
            if (!(typeof r7 === "object")) { block = 562; continue; }
            r8 = H.globalValue("Array");
            r2 = r8.isArray;
            r2 = Reflect.apply(r2, r8, [r7]);
            if (r2) { block = 562; continue; }
            r2 = r7.text;
            if (!r2) { block = 311; continue; }
            if (!(typeof r2 === "object")) { block = 311; continue; }
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r8 = Reflect.apply(r8, r9, [r2]);
            if (r8) { block = 311; continue; }
            r8 = r2.channelId;
            r9 = r5;
            if (!(typeof r8 === "string")) { block = 276; continue; }
            r9 = r8;
          case 276:
            r8 = {channelId: null, model: null};
            r8.channelId = r9;
            r9 = r2.model;
            r2 = r5;
            if (!(typeof r9 === "string")) { block = 305; continue; }
            r2 = r9;
          case 305:
            r8.model = r2;
            block = 327; continue;
          case 311:
            r2 = {};
            r12 = r6[6];
            r13 = r2;
            r9 = H.spread(r13, r12);
            r8 = r2;
          case 327:
            r2 = {text: null, image: null, video: null};
            r2.text = r8;
            r9 = r7.image;
            if (!r9) { block = 432; continue; }
            if (!(typeof r9 === "object")) { block = 432; continue; }
            r10 = H.globalValue("Array");
            r8 = r10.isArray;
            r8 = Reflect.apply(r8, r10, [r9]);
            if (r8) { block = 432; continue; }
            r8 = r9.channelId;
            r10 = r5;
            if (!(typeof r8 === "string")) { block = 397; continue; }
            r10 = r8;
          case 397:
            r8 = {channelId: null, model: null};
            r8.channelId = r10;
            r10 = r9.model;
            r9 = r5;
            if (!(typeof r10 === "string")) { block = 426; continue; }
            r9 = r10;
          case 426:
            r8.model = r9;
            block = 448; continue;
          case 432:
            r9 = {};
            r12 = r6[6];
            r13 = r9;
            r10 = H.spread(r13, r12);
            r8 = r9;
          case 448:
            r2.image = r8;
            r7 = r7.video;
            if (!r7) { block = 540; continue; }
            if (!(typeof r7 === "object")) { block = 540; continue; }
            r8 = H.globalValue("Array");
            r4 = r8.isArray;
            r4 = Reflect.apply(r4, r8, [r7]);
            if (r4) { block = 540; continue; }
            r4 = r7.channelId;
            r8 = r5;
            if (!(typeof r4 === "string")) { block = 508; continue; }
            r8 = r4;
          case 508:
            r4 = {channelId: null, model: null};
            r4.channelId = r8;
            r7 = r7.model;
            if (!(typeof r7 === "string")) { block = 534; continue; }
            r5 = r7;
          case 534:
            r4.model = r5;
            block = 556; continue;
          case 540:
            r5 = {};
            r12 = r6[6];
            r13 = r5;
            r7 = H.spread(r13, r12);
            r4 = r5;
          case 556:
            r2.video = r4;
            block = 627; continue;
          case 562:
            r4 = {text: null, image: null, video: null};
            r5 = {};
            r6 = r6[6];
            r13 = r5;
            r12 = r6;
            r7 = H.spread(r13, r12);
            r4.text = r5;
            r5 = {};
            r13 = r5;
            r12 = r6;
            r7 = H.spread(r13, r12);
            r4.image = r5;
            r5 = {};
            r13 = r5;
            r12 = r6;
            r6 = H.spread(r13, r12);
            r4.video = r5;
            r2 = r4;
          case 627:
            r3.defaultModels = r2;
            r2 = [];
            r2[0] = r3;
            return r2;
          case 641:
            r2 = [];
            return r2;
        }
      }
    }, env);
  }

  // F25266
  function make25266(env) {
    return H.capture(function fn25266(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (!r1) { block = 328; continue; }
            if (!(typeof r1 === "object")) { block = 328; continue; }
            r2 = r1.id;
            r4 = "";
            r6 = r4;
            if (!(typeof r2 === "string")) { block = 40; continue; }
            r6 = r2;
          case 40:
            if (r6) { block = 49; continue; }
            r2 = [];
            return r2;
          case 49:
            r2 = globalThis;
            r5 = H.globalValue("Array");
            r3 = r5.isArray;
            r2 = r1.models;
            r2 = Reflect.apply(r3, r5, [r2]);
            if (r2) { block = 82; continue; }
            r5 = [];
            block = 105; continue;
          case 82:
            r7 = r1.models;
            r3 = r7.filter;
            r0 = void 0;
            r2 = make33080(r0);
            r5 = Reflect.apply(r3, r7, [r2]);
          case 105:
            r3 = env;
            r7 = r6.startsWith;
            r2 = r3[8];
            r2 = Reflect.apply(r7, r6, [r2]);
            if (r2) { block = 322; continue; }
            r2 = {id: null, name: null, baseUrl: null, apiKey: null, models: null};
            r2.id = r6;
            r7 = r1.name;
            r6 = r4;
            if (!(typeof r7 === "string")) { block = 161; continue; }
            r6 = r7;
          case 161:
            r2.name = r6;
            r7 = r1.baseUrl;
            r6 = r4;
            if (!(typeof r7 === "string")) { block = 184; continue; }
            r6 = r7;
          case 184:
            r2.baseUrl = r6;
            r7 = r1.apiKey;
            r6 = r4;
            if (!(typeof r7 === "string")) { block = 208; continue; }
            r6 = r7;
          case 208:
            r2.apiKey = r6;
            r2.models = r5;
            r5 = r1.protocol;
            r6 = "openai";
            if (r5 === r6) { block = 254; continue; }
            r6 = "responses";
            if (r5 === r6) { block = 254; continue; }
            r6 = "anthropic";
            if (r5 === r6) { block = 254; continue; }
            r6 = "gemini";
            if (!(r5 === r6)) { block = 260; continue; }
          case 254:
            r2.protocol = r5;
          case 260:
            r5 = r1.providerId;
            if (!(typeof r5 === "string")) { block = 277; continue; }
            r4 = r5;
          case 277:
            if (!r4) { block = 286; continue; }
            r2.providerId = r4;
          case 286:
            r3 = r3[22];
            r1 = r1.modelNames;
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            if (!r1) { block = 312; continue; }
            r2.modelNames = r1;
          case 312:
            r1 = [];
            r1[0] = r2;
            return r1;
          case 322:
            r1 = [];
            return r1;
          case 328:
            r1 = [];
            return r1;
        }
      }
    }, env);
  }

  // F25267
  function make25267(env) {
    return H.capture(function fn25267(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = r4.trim;
      r6 = Reflect.apply(r3, r4, []);
      r4 = r6.lastIndexOf;
      r3 = "/";
      r3 = Reflect.apply(r4, r6, [r3]);
      r0 = 0;
      r4 = r6;
      if (!(!(r3 > r0))) {
        r5 = r6.length;
        r0 = 1;
        r1 = r5 - r0;
        r4 = r6;
        if (!(!(r3 < r1))) {
          r5 = r6.slice;
          r3 = r3 + r0;
          r4 = Reflect.apply(r5, r6, [r3]);
        }
      }
      r3 = env;
      r3 = r3[0];
      r2 = r4 === r3;
      return r2;
    }, env);
  }

  // F25268
  function make25268(env) {
    return H.capture(function fn25268(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33081(scope));
    }, env);
  }

  // F25269
  function make25269(env) {
    return H.capture(function fn25269() {
      const scope = H.scope(env);
      scope[16] = 0;
      scope[17] = 0;
      scope[15] = 0;
      return H.generator(make33082(scope));
    }, env);
  }

  // F25270
  function make25270(env) {
    return H.capture(function fn25270(arg1) {
      const get_pinned = arg1.pinned;
      return get_pinned === true;
    }, env);
  }

  // F25271
  function make25271(env) {
    return H.capture(function fn25271(arg1) {
      const get_pinned = arg1.pinned;
      return get_pinned !== true;
    }, env);
  }

  // F25272
  function make25272(env) {
    return H.capture(function fn25272(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33083(scope));
    }, env);
  }

  // F25273
  function make25273(env) {
    return H.capture(function fn25273(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make33084(scope));
    }, env);
  }

  // F25274
  function make25274(env) {
    return H.capture(function fn25274(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33085(scope));
    }, env);
  }

  // F25275
  function make25275(env) {
    return H.capture(function fn25275(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33086(scope));
    }, env);
  }

  // F25276
  function make25276(env) {
    return H.capture(function fn25276(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33087(scope));
    }, env);
  }

  // F25277
  function make25277(env) {
    return H.capture(function fn25277(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make33088(scope));
    }, env);
  }

  // F25278
  function make25278(env) {
    return H.capture(function fn25278(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33089(scope));
    }, env);
  }

  // F25279
  function make25279(env) {
    return H.capture(function fn25279(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make33090(scope));
    }, env);
  }

  // F25280
  function make25280(env) {
    return H.capture(function fn25280(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[11] = 0;
      scope[12] = 0;
      scope[9] = 0;
      return H.generator(make33091(scope));
    }, env);
  }

  // F33079
  function make33079(env) {
    return H.capture(function fn33079(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r2 = r1.id;
          r3 = "";
          r4 = r3;
          if (!(!(typeof r2 === "string"))) {
            r4 = r2;
          }
          if (!(r4)) {
            r2 = [];
            return r2;
          }
          r2 = {id: null, title: null, at: null, pinned: null};
          r2.id = r4;
          r5 = r1.title;
          r4 = r3;
          if (!(!(typeof r5 === "string"))) {
            r4 = r5;
          }
          r2.title = r4;
          r4 = r1.at;
          if (!(!(typeof r4 === "string"))) {
            r3 = r4;
          }
          r2.at = r3;
          r1 = r1.pinned;
          r0 = true;
          r0 = r1 === r0;
          r2.pinned = r0;
          r1 = [];
          r1[0] = r2;
          return r1;
        }
      }
      r1 = [];
      return r1;
    }, env);
  }

  // F33080
  function make33080(env) {
    return H.capture(function fn33080(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F33081 · ?anon_0_
  function make33081(env) {
    return H.capture(function fn33081(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 349; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 315; continue; }
            case 51:
              handler = 287;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 287;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 287;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 287;
              r1[3] = r11;
            case 120:
              handler = 287;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 287;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r6 = H.scope(r10);
              r14 = r1[0];
              r12 = r10[15];
              r12 = Reflect.apply(r12, r9, [r14]);
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r12 = Reflect.apply(r12, r13, [r14]);
              r6[0] = r12;
              r14 = r10[24];
              r13 = r14.catch;
              r12 = make37072(r9);
              r13 = Reflect.apply(r13, r14, [r12]);
              r12 = r13.then;
              r6 = make37073(r6);
              r12 = Reflect.apply(r12, r13, [r6]);
              r10[24] = r12;
              r1[3] = r5;
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 259:
              handler = 287;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 278:
              handler = 287;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 287:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 306; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 306:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 315:
              handler = -1;
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 335; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 335:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 347:
              handler = -1;
              throw r0;
            case 349:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F33082 · ?anon_0_
  function make33082(env) {
    return H.capture(function fn33082() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[17];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1455; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r22 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 4;
              r20 = 7;
              r19 = 8;
              r18 = 9;
              r17 = 10;
              r16 = 11;
              r15 = 6;
              r14 = 5;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = true;
              r9 = null;
              r8 = globalThis;
              if (r22 === r7) { block = 1421; continue; }
            case 79:
              handler = 1295;
              r2 = r4;
              r1[17] = r4;
              r22 = r1[16];
              switch (r22) {
                case 0: block = 1154; break;
                case 1: block = 1061; break;
                case 2: block = 954; break;
                case 3: block = 460; break;
                case 4: block = 440; break;
                case 5: block = 311; break;
                case 6: block = 188; break;
                case 7: block = 168; break;
                case 8: block = 148; break;
                case 9: block = 128; break;
                case 10: block = 108; break;
                default: block = 1275;
              }
              continue;
            case 108:
              handler = 1295;
              r22 = r1[14];
              r6 = r22;
              r1[15] = r13;
              r23 = r1[10];
              H.close(r23, true);
              throw r22;
            case 128:
              handler = 1295;
              r22 = r1[14];
              r6 = r22;
              r1[15] = r13;
              r23 = r1[8];
              H.close(r23, true);
              throw r22;
            case 148:
              handler = 1295;
              r22 = r1[14];
              r6 = r22;
              r1[15] = r13;
              r23 = r1[6];
              H.close(r23, true);
              throw r22;
            case 168:
              handler = 1295;
              r22 = r1[14];
              r6 = r22;
              r1[15] = r13;
              r23 = r1[4];
              H.close(r23, true);
              throw r22;
            case 188:
              handler = 1295;
              if (r3 === r5) { block = 302; continue; }
              if (!(r3 === r4)) { block = 691; continue; }
              r1[15] = r13;
              r22 = r1[13];
              r22[11] = r10;
              r22[12] = r9;
              r22 = r22[13];
              r1[5] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[5] = r23;
              r1[4] = r22;
            case 237:
              handler = 1295;
              r23 = r1[5];
              r22 = r1[4];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[4] = r22;
              if (r22 === r11) { block = 283; continue; }
              r22 = r1[12];
              r1[15] = r21;
              r22[3] = r23;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r11, []);
              r1[15] = r13;
              block = 237; continue;
            case 283:
              handler = 1295;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 302:
              handler = 1295;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 311:
              handler = 1295;
              if (r3 === r5) { block = 431; continue; }
              if (r3 === r4) { block = 328; continue; }
              r1[15] = r5;
              block = 958; continue;
            case 328:
              handler = 1295;
              r1[15] = r13;
              r22 = r1[13];
              r22[11] = r10;
              r22[12] = r9;
              r22 = r22[13];
              r1[9] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[9] = r23;
              r1[8] = r22;
            case 366:
              handler = 1295;
              r23 = r1[9];
              r22 = r1[8];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[8] = r22;
              if (r22 === r11) { block = 412; continue; }
              r22 = r1[12];
              r1[15] = r15;
              r22[3] = r23;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r11, []);
              r1[15] = r13;
              block = 366; continue;
            case 412:
              handler = 1295;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 431:
              handler = 1295;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 440:
              handler = 1295;
              r22 = r1[14];
              r6 = r22;
              r1[15] = r13;
              r23 = r1[2];
              H.close(r23, true);
              throw r22;
            case 460:
              handler = 1295;
              if (r3 === r5) { block = 945; continue; }
              if (r3 === r4) { block = 842; continue; }
              r22 = r1[12];
              r22[0] = r0;
              r24 = r22[0];
              r23 = r1[13];
              if (r24) { block = 558; continue; }
              r25 = r23[25];
              r24 = {};
              r27 = r23[9];
              r28 = r24;
              r26 = H.spread(r28, r27);
              r26 = r23[7];
              H.own(r24, "identities", r26);
              H.own(r24, "seeded", r10);
              r25 = Reflect.apply(r25, r11, [r24]);
              r1[16] = r14;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 558:
              handler = 1295;
              r24 = r23[23];
              r26 = H.globalValue("JSON");
              r25 = r26.parse;
              r23 = r22[0];
              r23 = Reflect.apply(r25, r26, [r23]);
              r23 = Reflect.apply(r24, r11, [r23]);
              r22[1] = r23;
              r22 = r22[1];
              r22 = r22.identities;
              r22 = r22.length;
              if (r22 > r13) { block = 646; continue; }
              r24 = r1[12];
              r23 = r1[13];
              r22 = {};
              r27 = r24[1];
              r28 = r22;
              r24 = H.spread(r28, r27);
              r23 = r23[7];
              H.own(r22, "identities", r23);
              r24 = r22;
              block = 654; continue;
            case 646:
              handler = 1295;
              r22 = r1[12];
              r24 = r22[1];
            case 654:
              handler = 1295;
              r22 = r1[12];
              r23 = r1[13];
              r22[2] = r24;
              r24 = r23[15];
              r23 = r22[2];
              r23 = Reflect.apply(r24, r11, [r23]);
              r23 = r22[2];
              r22 = r22[1];
              if (!(r23 === r22)) { block = 794; continue; }
            case 691:
              handler = 1295;
              r1[15] = r13;
              r22 = r1[13];
              r22[11] = r10;
              r22[12] = r9;
              r22 = r22[13];
              r1[7] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[7] = r23;
              r1[6] = r22;
            case 729:
              handler = 1295;
              r23 = r1[7];
              r22 = r1[6];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[6] = r22;
              if (r22 === r11) { block = 775; continue; }
              r22 = r1[12];
              r1[15] = r14;
              r22[3] = r23;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r11, []);
              r1[15] = r13;
              block = 729; continue;
            case 775:
              handler = 1295;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 794:
              handler = 1295;
              r22 = r1[12];
              r23 = r1[13];
              r23 = r23[25];
              r22 = r22[2];
              r23 = Reflect.apply(r23, r11, [r22]);
              r1[16] = r15;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 842:
              handler = 1295;
              r1[15] = r13;
              r22 = r1[13];
              r22[11] = r10;
              r22[12] = r9;
              r22 = r22[13];
              r1[3] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[3] = r23;
              r1[2] = r22;
            case 880:
              handler = 1295;
              r23 = r1[3];
              r22 = r1[2];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[2] = r22;
              if (r22 === r11) { block = 926; continue; }
              r22 = r1[12];
              r1[15] = r7;
              r22[3] = r23;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r11, []);
              r1[15] = r13;
              block = 880; continue;
            case 926:
              handler = 1295;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 945:
              handler = 1295;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 954:
              handler = 1295;
              r1[15] = r5;
            case 958:
              handler = 1295;
              r1[15] = r13;
              r22 = r1[13];
              r22[11] = r10;
              r22[12] = r9;
              r22 = r22[13];
              r1[11] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[11] = r23;
              r1[10] = r22;
            case 996:
              handler = 1295;
              r23 = r1[11];
              r22 = r1[10];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[10] = r22;
              if (r22 === r11) { block = 1042; continue; }
              r22 = r1[12];
              r1[15] = r20;
              r22[3] = r23;
              r22 = r22[3];
              r22 = Reflect.apply(r22, r11, []);
              r1[15] = r13;
              block = 996; continue;
            case 1042:
              handler = 1295;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1061:
              handler = 1295;
              r23 = r1[13];
              r22 = r1[14];
              r6 = r22;
              r1[15] = r13;
              r23[11] = r10;
              r23[12] = r9;
              r23 = r23[13];
              r1[1] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[1] = r24;
              r1[0] = r23;
            case 1106:
              handler = 1295;
              r24 = r1[1];
              r23 = r1[0];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[0] = r23;
              if (r23 === r11) { block = 1152; continue; }
              r23 = r1[12];
              r1[15] = r19;
              r23[3] = r24;
              r23 = r23[3];
              r23 = Reflect.apply(r23, r11, []);
              r1[15] = r13;
              block = 1106; continue;
            case 1152:
              handler = 1295;
              throw r22;
            case 1154:
              handler = 1295;
              if (r3 === r5) { block = 1266; continue; }
              if (r3 === r4) { block = 1247; continue; }
              r1[13] = r12;
              r22 = H.scope(null);
              r1[12] = r22;
              r22[0] = r11;
              r22[1] = r11;
              r22[2] = r11;
              r22[3] = r11;
              r1[15] = r4;
              r22 = r12[3];
              r24 = r22.default;
              r23 = r24.getItem;
              r22 = r12[5];
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[16] = r7;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1247:
              handler = 1295;
              r2 = r7;
              r1[17] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1266:
              handler = 1295;
              r2 = r7;
              r1[17] = r7;
              throw r0;
            case 1275:
              handler = 1295;
              r22 = r1[14];
              r6 = r22;
              r1[15] = r13;
              r23 = r1[0];
              H.close(r23, true);
              throw r22;
            case 1295:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[14] = r22;
              r22 = r1[15];
              if (r13 === r22) { block = 1412; continue; }
              if (r5 === r22) { block = 1403; continue; }
              if (r4 === r22) { block = 1394; continue; }
              if (r7 === r22) { block = 1385; continue; }
              if (r21 === r22) { block = 1376; continue; }
              if (r14 === r22) { block = 1367; continue; }
              if (r15 === r22) { block = 1358; continue; }
              if (r20 === r22) { block = 1349; continue; }
              r1[16] = r16;
              block = 79; continue;
            case 1349:
              handler = -1;
              r1[16] = r17;
              block = 79; continue;
            case 1358:
              handler = -1;
              r1[16] = r18;
              block = 79; continue;
            case 1367:
              handler = -1;
              r1[16] = r19;
              block = 79; continue;
            case 1376:
              handler = -1;
              r1[16] = r20;
              block = 79; continue;
            case 1385:
              handler = -1;
              r1[16] = r21;
              block = 79; continue;
            case 1394:
              handler = -1;
              r1[16] = r4;
              block = 79; continue;
            case 1403:
              handler = -1;
              r1[16] = r5;
              block = 79; continue;
            case 1412:
              handler = -1;
              r2 = r7;
              r1[17] = r7;
              throw r6;
            case 1421:
              handler = -1;
              if (r3 === r5) { block = 1453; continue; }
              if (r3 === r4) { block = 1441; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1441:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1453:
              handler = -1;
              throw r0;
            case 1455:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[17] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33083 · ?anon_0_
  function make33083(env) {
    return H.capture(function fn33083(arg1, arg2) {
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
              if (r0 === r4) { block = 517; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 480; continue; }
              handler = 469;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 122; continue; }
              r5 = 1;
              if (r3 === r5) { block = 113; continue; }
              if (r3 === r4) { block = 94; continue; }
              r5 = r1[2];
              r7 = r5[2];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 94:
              handler = 469;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 113:
              handler = 469;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 122:
              handler = 469;
              r5 = 1;
              if (r3 === r5) { block = 460; continue; }
              if (r3 === r4) { block = 441; continue; }
              r11 = env.p;
              r10 = H.scope(r11);
              r1[2] = r10;
              r8 = r1[0];
              r10[0] = r8;
              r7 = r1[1];
              r10[1] = r7;
              r9 = void 0;
              r10[2] = r9;
              r12 = r11[0];
              r7 = r11[1];
              r7 = r7[5];
              r7 = Reflect.apply(r12, r9, [r7]);
              r7 = r7.isLocalAgentIdentityDeleting;
              r7 = Reflect.apply(r7, r9, [r8]);
              if (r7) { block = 412; continue; }
              r7 = r11[10];
              r12 = r7.identities;
              r8 = r12.some;
              r7 = make37074(r10);
              r7 = Reflect.apply(r8, r12, [r7]);
              if (!r7) { block = 412; continue; }
              r7 = globalThis;
              r12 = H.globalValue("Date");
              r8 = r12.now;
              r14 = Reflect.apply(r8, r12, []);
              r12 = H.globalValue("Math");
              r8 = r12.random;
              r13 = Reflect.apply(r8, r12, []);
              r12 = r13.toString;
              r8 = 36;
              r13 = Reflect.apply(r12, r13, [r8]);
              r12 = r13.slice;
              r8 = 8;
              r13 = Reflect.apply(r12, r13, [r4, r8]);
              r7 = H.globalValue("HermesInternal");
              r12 = r7.concat;
              r8 = "-";
              r7 = "local-agent-chat-";
              r7 = Reflect.apply(r12, r7, [r14, r8, r13]);
              r10[2] = r7;
              r8 = r11[25];
              r7 = {};
              r16 = r11[10];
              r17 = r7;
              r12 = H.spread(r17, r16);
              r11 = r11[10];
              r12 = r11.identities;
              r11 = r12.map;
              r10 = make37075(r10);
              r10 = Reflect.apply(r11, r12, [r10]);
              H.own(r7, "identities", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 412:
              handler = 469;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r17 = "deleted";
              r18 = r7;
              r5 = Reflect.construct(r8, [r17]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 441:
              handler = 469;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 460:
              handler = 469;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 469:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 480:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 515; continue; }
              if (r3 === r4) { block = 503; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 503:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 515:
              handler = -1;
              throw r0;
            case 517:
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

  // F33084 · ?anon_0_
  function make33084(env) {
    return H.capture(function fn33084(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 353; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 316; continue; }
              handler = 305;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 305;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 305;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 114:
              handler = 305;
              r5 = 1;
              if (r3 === r5) { block = 296; continue; }
              if (r3 === r4) { block = 277; continue; }
              r7 = H.scope(null);
              r8 = r1[0];
              r7[0] = r8;
              r8 = r1[1];
              r7[1] = r8;
              r9 = r1[2];
              r8 = r9.trim;
              r8 = Reflect.apply(r8, r9, []);
              r7[2] = r8;
              if (r8) { block = 192; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 192:
              handler = 305;
              r10 = env.p;
              r9 = r10[25];
              r8 = {};
              r12 = r10[10];
              r13 = r8;
              r11 = H.spread(r13, r12);
              r10 = r10[10];
              r11 = r10.identities;
              r10 = r11.map;
              r7 = make37076(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              H.own(r8, "identities", r7);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[4] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 277:
              handler = 305;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 296:
              handler = 305;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 305:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 316:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 351; continue; }
              if (r3 === r4) { block = 339; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 339:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 351:
              handler = -1;
              throw r0;
            case 353:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F33085 · ?anon_0_
  function make33085(env) {
    return H.capture(function fn33085(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 311; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 274; continue; }
              handler = 263;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 263;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 263;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 263;
              r5 = 1;
              if (r3 === r5) { block = 254; continue; }
              if (r3 === r4) { block = 235; continue; }
              r10 = env.p;
              r7 = H.scope(null);
              r8 = r1[0];
              r7[0] = r8;
              r8 = r1[1];
              r7[1] = r8;
              r9 = r10[25];
              r8 = {};
              r12 = r10[10];
              r13 = r8;
              r11 = H.spread(r13, r12);
              r10 = r10[10];
              r11 = r10.identities;
              r10 = r11.map;
              r7 = make37077(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              H.own(r8, "identities", r7);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 235:
              handler = 263;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 254:
              handler = 263;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 263:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 274:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 309; continue; }
              if (r3 === r4) { block = 297; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 297:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 309:
              handler = -1;
              throw r0;
            case 311:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F33086 · ?anon_0_
  function make33086(env) {
    return H.capture(function fn33086(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 312; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 275; continue; }
              handler = 264;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 264;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 264;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 264;
              r5 = 1;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              r10 = env.p;
              r7 = H.scope(r10);
              r8 = r1[0];
              r7[0] = r8;
              r8 = r1[1];
              r7[1] = r8;
              r9 = r10[25];
              r8 = {};
              r12 = r10[10];
              r13 = r8;
              r11 = H.spread(r13, r12);
              r10 = r10[10];
              r11 = r10.identities;
              r10 = r11.map;
              r7 = make37078(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              H.own(r8, "identities", r7);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 236:
              handler = 264;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 255:
              handler = 264;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 264:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 275:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 298; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 298:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 310:
              handler = -1;
              throw r0;
            case 312:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F33087 · ?anon_0_
  function make33087(env) {
    return H.capture(function fn33087(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 447; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 410; continue; }
              handler = 399;
              r2 = r4;
              r1[2] = r4;
              r5 = r1[3];
              r8 = 0;
              if (r8 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 399;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 399;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 399;
              r5 = 1;
              if (r3 === r5) { block = 390; continue; }
              if (r3 === r4) { block = 371; continue; }
              r11 = env.p;
              r7 = H.scope(null);
              r12 = r1[0];
              r7[0] = r12;
              r13 = r11[0];
              r9 = r11[1];
              r10 = r9[5];
              r9 = void 0;
              r10 = Reflect.apply(r13, r9, [r10]);
              r13 = r10.isLocalAgentIdentityDeleting;
              r10 = r12.id;
              r10 = Reflect.apply(r13, r9, [r10]);
              if (r10) { block = 352; continue; }
              r10 = r11[10];
              r14 = r10.identities;
              r13 = r14.some;
              r10 = make37079(r7);
              r10 = Reflect.apply(r13, r14, [r10]);
              if (r10) { block = 272; continue; }
              r1[1] = r8;
              r8 = r11[10];
              r16 = r8.identities;
              r8 = [];
              r15 = r1[1];
              r17 = r8;
              r10 = H.append(r17, r16, r15);
              r1[1] = r10;
              H.own(r8, r10, r12, true);
              r10 = r1[1];
              r10 = r10 + r5;
              r1[1] = r10;
              r10 = r8;
              block = 297; continue;
            case 272:
              handler = 399;
              r8 = r11[10];
              r12 = r8.identities;
              r8 = r12.map;
              r7 = make37080(r7);
              r10 = Reflect.apply(r8, r12, [r7]);
            case 297:
              handler = 399;
              r8 = r11[25];
              r7 = {};
              r16 = r11[10];
              r17 = r7;
              r11 = H.spread(r17, r16);
              H.own(r7, "identities", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 352:
              handler = 399;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 371:
              handler = 399;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 390:
              handler = 399;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 399:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 410:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 445; continue; }
              if (r3 === r4) { block = 433; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 433:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 445:
              handler = -1;
              throw r0;
            case 447:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F33088 · ?anon_0_
  function make33088(env) {
    return H.capture(function fn33088(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 316; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 279; continue; }
              handler = 268;
              r2 = r4;
              r1[1] = r4;
              r5 = r1[2];
              r12 = 0;
              if (r12 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 268;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 268;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 268;
              r5 = 1;
              if (r3 === r5) { block = 259; continue; }
              if (r3 === r4) { block = 240; continue; }
              r10 = env.p;
              r7 = H.scope(null);
              r8 = r1[0];
              r7[0] = r8;
              r8 = r10[10];
              r9 = r8.identities;
              r8 = r9.filter;
              r7 = make37081(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r9 = r10[25];
              r8 = {};
              r13 = r10[10];
              r14 = r8;
              r11 = H.spread(r14, r13);
              r11 = r7.length;
              if (r11 > r12) { block = 200; continue; }
              r7 = r10[7];
            case 200:
              handler = 268;
              H.own(r8, "identities", r7);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 240:
              handler = 268;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 259:
              handler = 268;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 268:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 279:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 314; continue; }
              if (r3 === r4) { block = 302; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 302:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 314:
              handler = -1;
              throw r0;
            case 316:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33089 · ?anon_0_
  function make33089(env) {
    return H.capture(function fn33089(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 446; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 409; continue; }
              handler = 398;
              r2 = r4;
              r1[2] = r4;
              r5 = r1[3];
              r7 = 0;
              if (r7 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 398;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 398;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 398;
              r5 = 1;
              if (r3 === r5) { block = 389; continue; }
              if (r3 === r4) { block = 370; continue; }
              r10 = env.p;
              r8 = H.scope(null);
              r11 = r1[0];
              r8[0] = r11;
              r9 = r10[10];
              r13 = r9.channels;
              r12 = r13.find;
              r9 = make37082(r8);
              r9 = Reflect.apply(r12, r13, [r9]);
              if (!r9) { block = 227; continue; }
              r13 = r9.apiKey;
              r12 = r11.apiKey;
              if (r13 === r12) { block = 227; continue; }
              r13 = r10[0];
              r12 = r10[1];
              r12 = r12[6];
              r14 = void 0;
              r12 = Reflect.apply(r13, r14, [r12]);
              r13 = r12.clearToolUnsupported;
              r12 = r11.id;
              r12 = Reflect.apply(r13, r14, [r12]);
            case 227:
              handler = 398;
              r9 = !r9;
              r9 = !r9;
              if (r9) { block = 288; continue; }
              r1[1] = r7;
              r7 = r10[10];
              r16 = r7.channels;
              r7 = [];
              r15 = r1[1];
              r17 = r7;
              r9 = H.append(r17, r16, r15);
              r1[1] = r9;
              H.own(r7, r9, r11, true);
              r9 = r1[1];
              r9 = r9 + r5;
              r1[1] = r9;
              block = 313; continue;
            case 288:
              handler = 398;
              r9 = r10[10];
              r11 = r9.channels;
              r9 = r11.map;
              r8 = make37083(r8);
              r7 = Reflect.apply(r9, r11, [r8]);
            case 313:
              handler = 398;
              r9 = r10[25];
              r8 = {};
              r16 = r10[10];
              r17 = r8;
              r10 = H.spread(r17, r16);
              H.own(r8, "channels", r7);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 370:
              handler = 398;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 389:
              handler = 398;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 398:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 409:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 444; continue; }
              if (r3 === r4) { block = 432; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 432:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 444:
              handler = -1;
              throw r0;
            case 446:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F33090 · ?anon_0_
  function make33090(env) {
    return H.capture(function fn33090(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 334; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 297; continue; }
              handler = 286;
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
              handler = 286;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 286;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 286;
              r5 = 1;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r11 = env.p;
              r10 = H.scope(null);
              r8 = r1[0];
              r10[0] = r8;
              r12 = r11[0];
              r7 = r11[1];
              r7 = r7[6];
              r9 = void 0;
              r7 = Reflect.apply(r12, r9, [r7]);
              r7 = r7.clearToolUnsupported;
              r7 = Reflect.apply(r7, r9, [r8]);
              r8 = r11[25];
              r7 = {};
              r13 = r11[10];
              r14 = r7;
              r12 = H.spread(r14, r13);
              r11 = r11[10];
              r12 = r11.channels;
              r11 = r12.filter;
              r10 = make37084(r10);
              r10 = Reflect.apply(r11, r12, [r10]);
              H.own(r7, "channels", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 286;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 286;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 286:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 297:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 320; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 320:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 332:
              handler = -1;
              throw r0;
            case 334:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33091 · ?anon_0_
  function make33091(env) {
    return H.capture(function fn33091(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1073; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = "iterator.next() did not return an object";
              r20 = void 0;
              r19 = Symbol;
              r18 = "iterator is not an object";
              r17 = globalThis;
              r16 = "Bearer ";
              r15 = "/v1/models";
              r14 = "";
              r13 = "/v1";
              r12 = "/models";
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r23 === r7) { block = 1039; continue; }
            case 111:
              handler = 991;
              r2 = r4;
              r1[12] = r4;
              r23 = r1[11];
              if (r22 === r23) { block = 447; continue; }
              if (r5 === r23) { block = 427; continue; }
              if (r4 === r23) { block = 255; continue; }
              r31 = r1[7];
              r25 = r1[10];
              r6 = r25;
              r1[9] = r5;
              r30 = r8;
              r24 = H.method(r31, r30);
              if (r24 === r20) { block = 215; continue; }
              r23 = r1[7];
              r23 = Reflect.apply(r24, r23, [r25]);
              r31 = r23;
              r30 = r9;
              r24 = H.verify(r31, r30);
              r24 = r23.done;
              if (r24) { block = 206; continue; }
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              return r23;
            case 206:
              handler = 991;
              r1[5] = r23;
              block = 846; continue;
            case 215:
              handler = 991;
              r31 = r1[7];
              r30 = r10;
              r24 = H.method(r31, r30);
              if (r24 === r20) { block = 245; continue; }
              r23 = r1[7];
              r31 = Reflect.apply(r24, r23, []);
              r30 = r11;
              r23 = H.verify(r31, r30);
            case 245:
              handler = 991;
              r31 = "yield* delegate must have a .throw() method";
              r23 = H.invalid(r31);
            case 255:
              handler = 991;
              r1[9] = r4;
              if (r3 === r5) { block = 418; continue; }
              r1[4] = r0;
              if (r3 === r4) { block = 286; continue; }
              r1[9] = r5;
              r25 = r0;
              block = 798; continue;
            case 286:
              handler = 991;
              r1[4] = r0;
              r1[9] = r5;
              r31 = r1[7];
              r30 = r10;
              r26 = H.method(r31, r30);
              if (r26 === r20) { block = 388; continue; }
              r24 = r1[7];
              r23 = r1[4];
              r23 = Reflect.apply(r26, r24, [r23]);
              r31 = r23;
              r30 = r11;
              r24 = H.verify(r31, r30);
              r24 = r23.done;
              if (r24) { block = 353; continue; }
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              return r23;
            case 353:
              handler = 991;
              r24 = r23.value;
              r1[9] = r22;
              r23 = r1[2];
              H.close(r23, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 388:
              handler = 991;
              r1[9] = r22;
              r23 = r1[2];
              H.close(r23, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 418:
              handler = 991;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 427:
              handler = 991;
              r23 = r1[10];
              r6 = r23;
              r1[9] = r22;
              r24 = r1[2];
              H.close(r24, true);
              throw r23;
            case 447:
              handler = 991;
              if (r3 === r5) { block = 982; continue; }
              if (r3 === r4) { block = 963; continue; }
              r26 = H.scope(null);
              r1[8] = r26;
              r24 = r1[0];
              r28 = r1[1];
              r26[0] = r20;
              r26[1] = r20;
              r26[2] = r20;
              r26[3] = r20;
              r23 = r24.trim;
              r27 = Reflect.apply(r23, r24, []);
              r24 = r27.replace;
              r23 = new RegExp("\\/+$", "");
              r29 = Reflect.apply(r24, r27, [r23, r14]);
              if (r29) { block = 555; continue; }
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = [];
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 555:
              handler = 991;
              r23 = r29.endsWith;
              r23 = Reflect.apply(r23, r29, [r13]);
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r27 = Reflect.apply(r24, r14, [r29, r12]);
              if (r23) { block = 617; continue; }
              r23 = [];
              r23[0] = r27;
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r14, [r29, r15]);
              r23[1] = r24;
              block = 628; continue;
            case 617:
              handler = 991;
              r24 = [];
              r24[0] = r27;
              r23 = r24;
            case 628:
              handler = 991;
              r27 = {accept: "application/json"};
              r26[0] = r27;
              r24 = r28.trim;
              r24 = Reflect.apply(r24, r28, []);
              if (!r24) { block = 685; continue; }
              r24 = r28.trim;
              r28 = Reflect.apply(r24, r28, []);
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r16, [r28]);
              r27.authorization = r24;
            case 685:
              handler = 991;
              r24 = make37085(r26);
              r26[1] = r24;
              r1[3] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[3] = r24;
              r1[2] = r23;
            case 712:
              handler = 991;
              r24 = r1[3];
              r23 = r1[2];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[2] = r23;
              if (r23 === r20) { block = 940; continue; }
              r23 = r1[8];
              r1[9] = r5;
              r23[3] = r24;
              r23 = r23[1];
              r24 = Reflect.apply(r23, r20, []);
              r23 = r19.iterator;
              r23 = r24[r23];
              r23 = Reflect.apply(r23, r24, []);
              r1[7] = r23;
              r31 = r23;
              r30 = r18;
              r24 = H.verify(r31, r30);
              r23 = r23.next;
              r1[6] = r23;
              r1[4] = r20;
              r25 = void 0;
            case 798:
              handler = 991;
              r24 = r1[6];
              r23 = r1[7];
              r23 = Reflect.apply(r24, r23, [r25]);
              r31 = r23;
              r30 = r21;
              r24 = H.verify(r31, r30);
              r1[5] = r23;
              r24 = r23.done;
              if (r24) { block = 846; continue; }
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              return r23;
            case 846:
              handler = 991;
              r23 = r1[8];
              r24 = r1[5];
              r24 = r24.value;
              r23[2] = r24;
              r23 = r23[2];
              if (r23 === r22) { block = 931; continue; }
              r23 = r1[8];
              r24 = r23[2];
              if (r24) { block = 891; continue; }
              r1[9] = r22;
              block = 712; continue;
            case 891:
              handler = 991;
              r23 = r23[2];
              r24 = r23.v;
              r1[9] = r22;
              r23 = r1[2];
              H.close(r23, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 931:
              handler = 991;
              r1[9] = r22;
              block = 712; continue;
            case 940:
              handler = 991;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r24 = [];
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 963:
              handler = 991;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 982:
              handler = 991;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 991:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[10] = r23;
              r23 = r1[9];
              if (r22 === r23) { block = 1030; continue; }
              if (r5 === r23) { block = 1021; continue; }
              r1[11] = r7;
              block = 111; continue;
            case 1021:
              handler = -1;
              r1[11] = r5;
              block = 111; continue;
            case 1030:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1039:
              handler = -1;
              if (r3 === r5) { block = 1071; continue; }
              if (r3 === r4) { block = 1059; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1059:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1071:
              handler = -1;
              throw r0;
            case 1073:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37072
  function make37072(env) {
    return H.capture(function fn37072() {
      return void 0;
    }, env);
  }

  // F37073
  function make37073(env) {
    return H.capture(function fn37073() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = get_p[5];
      const value3 = env[0];
      return Reflect.apply(get_setItem, get_default, [value2, value3]);
    }, env);
  }

  // F37074
  function make37074(env) {
    return H.capture(function fn37074(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F37075
  function make37075(env) {
    return H.capture(function fn37075(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = env;
      r4 = arg1;
      r5 = r4.id;
      r3 = r6[0];
      r2 = r4;
      if (!(!(r5 === r3))) {
        r3 = {};
        r10 = r3;
        r9 = r4;
        r5 = H.spread(r10, r9);
        r5 = {id: null, title: null, at: ""};
        r7 = r6[2];
        r5.id = r7;
        r6 = r6[1];
        r5.title = r6;
        r7 = [];
        r7[0] = r5;
        r9 = r4.chats;
        r8 = 1;
        r10 = r7;
        r0 = H.append(r10, r9, r8);
        r5 = r7.filter;
        r1 = void 0;
        r4 = make25270(r1);
        r9 = Reflect.apply(r5, r7, [r4]);
        r4 = [];
        r8 = 0;
        r10 = r4;
        r8 = H.append(r10, r9, r8);
        r6 = r7.filter;
        r5 = make25271(r1);
        r9 = Reflect.apply(r6, r7, [r5]);
        r10 = r4;
        r0 = H.append(r10, r9, r8);
        H.own(r3, "chats", r4);
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F37076
  function make37076(env) {
    return H.capture(function fn37076(arg1) {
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
        r4 = H.spread(r6, r5);
        r4 = r3.chats;
        r3 = r4.map;
        r2 = make38460(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        H.own(r1, "chats", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37077
  function make37077(env) {
    return H.capture(function fn37077(arg1) {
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
        r4 = H.spread(r6, r5);
        r4 = r3.chats;
        r3 = r4.filter;
        r2 = make38461(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        H.own(r1, "chats", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37078
  function make37078(env) {
    return H.capture(function fn37078(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = arg1;
      r6 = r5.id;
      r3 = r4[0];
      r2 = r5;
      if (!(!(r6 === r3))) {
        r3 = {};
        r10 = r3;
        r9 = r5;
        r6 = H.spread(r10, r9);
        r6 = r5.chats;
        r5 = r6.map;
        r4 = make38462(r4);
        r7 = Reflect.apply(r5, r6, [r4]);
        r5 = r7.filter;
        r1 = void 0;
        r4 = make25270(r1);
        r9 = Reflect.apply(r5, r7, [r4]);
        r4 = [];
        r8 = 0;
        r10 = r4;
        r8 = H.append(r10, r9, r8);
        r6 = r7.filter;
        r5 = make25271(r1);
        r9 = Reflect.apply(r6, r7, [r5]);
        r10 = r4;
        r0 = H.append(r10, r9, r8);
        H.own(r3, "chats", r4);
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F37079
  function make37079(env) {
    return H.capture(function fn37079(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F37080
  function make37080(env) {
    return H.capture(function fn37080(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r3 = r0.id;
      r1 = env;
      r1 = r1[0];
      r2 = r1.id;
      if (!(!(r3 === r2))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37081
  function make37081(env) {
    return H.capture(function fn37081(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F37082
  function make37082(env) {
    return H.capture(function fn37082(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F37083
  function make37083(env) {
    return H.capture(function fn37083(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r3 = r0.id;
      r1 = env;
      r1 = r1[0];
      r2 = r1.id;
      if (!(!(r3 === r2))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37084
  function make37084(env) {
    return H.capture(function fn37084(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F37085 · _loop
  function make37085(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make38463(scope));
    }, env);
  }

  // F38460
  function make38460(env) {
    return H.capture(function fn38460(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.id;
      r1 = r2[1];
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[2];
        H.own(r1, "title", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F38461
  function make38461(env) {
    return H.capture(function fn38461(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id !== value;
    }, env);
  }

  // F38462
  function make38462(env) {
    return H.capture(function fn38462(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r4 = r3.id;
      r1 = env;
      r2 = r1[1];
      r1 = r3;
      if (!(!(r4 === r2))) {
        r2 = {};
        r6 = r2;
        r5 = r3;
        r4 = H.spread(r6, r5);
        r3 = r3.pinned;
        r0 = true;
        r0 = r3 !== r0;
        H.own(r2, "pinned", r0);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F38463 · _loop
  function make38463(env) {
    return H.capture(function _loop() {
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
              if (r0 === r4) { block = 772; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = globalThis;
              r9 = 15000;
              r8 = null;
              if (r6 === r7) { block = 738; continue; }
            case 59:
              handler = 710;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r13 === r6) { block = 518; continue; }
              if (r5 === r6) { block = 495; continue; }
              if (r4 === r6) { block = 349; continue; }
              if (r3 === r5) { block = 340; continue; }
              if (r3 === r4) { block = 317; continue; }
              r6 = r1[0];
              r6[3] = r0;
              r15 = H.globalValue("Array");
              r14 = r15.isArray;
              r16 = r6[3];
              r17 = r16 == r8;
              r6 = void 0;
              if (r17) { block = 142; continue; }
              r6 = r16.data;
            case 142:
              handler = 710;
              r14 = Reflect.apply(r14, r15, [r6]);
              r6 = r1[0];
              if (r14) { block = 214; continue; }
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r17 = r6[3];
              r18 = r17 == r8;
              r14 = void 0;
              if (r18) { block = 184; continue; }
              r14 = r17.models;
            case 184:
              handler = 710;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 198; continue; }
              r14 = [];
              block = 212; continue;
            case 198:
              handler = 710;
              r15 = r1[0];
              r15 = r15[3];
              r14 = r15.models;
            case 212:
              handler = 710;
              block = 223; continue;
            case 214:
              handler = 710;
              r6 = r6[3];
              r14 = r6.data;
            case 223:
              handler = 710;
              r6 = r1[0];
              r6[4] = r14;
              r16 = r6[4];
              r15 = r16.flatMap;
              r14 = make38983(r11);
              r14 = Reflect.apply(r15, r16, [r14]);
              r6[5] = r14;
              r6 = r6[5];
              r6 = r6.length;
              if (r6) { block = 276; continue; }
              r1[2] = r13;
              block = 499; continue;
            case 276:
              handler = 710;
              r6 = r1[0];
              r14 = {v: null};
              r6 = r6[5];
              r14.v = r6;
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 317:
              handler = 710;
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 340:
              handler = 710;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 349:
              handler = 710;
              if (r3 === r5) { block = 486; continue; }
              if (r3 === r4) { block = 463; continue; }
              r6 = r1[0];
              r6[2] = r0;
              r15 = H.globalValue("clearTimeout");
              r14 = r6[1];
              r14 = Reflect.apply(r15, r11, [r14]);
              r6 = r6[2];
              r6 = r6.ok;
              if (r6) { block = 418; continue; }
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 418:
              handler = 710;
              r6 = r1[0];
              r14 = r6[2];
              r6 = r14.json;
              r14 = Reflect.apply(r6, r14, []);
              r1[1] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 463:
              handler = 710;
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 486:
              handler = 710;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 495:
              handler = 710;
              r1[2] = r13;
            case 499:
              handler = 710;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 518:
              handler = 710;
              if (r3 === r5) { block = 701; continue; }
              if (r3 === r4) { block = 682; continue; }
              r14 = H.scope(null);
              r1[0] = r14;
              r14[0] = r11;
              r14[1] = r11;
              r14[2] = r11;
              r14[3] = r11;
              r14[4] = r11;
              r14[5] = r11;
              r1[2] = r5;
              r6 = H.globalValue("AbortController");
              r15 = void 0;
              r21 = r15;
              r6 = Reflect.construct(r6, []);
              r16 = H.isObject(r6) ? r6 : r15;
              r14[0] = r16;
              r15 = H.globalValue("setTimeout");
              r6 = make38982(r14);
              r6 = Reflect.apply(r15, r11, [r6, r9]);
              r14[1] = r6;
              r15 = H.globalValue("fetch");
              r14 = r12[3];
              r6 = {headers: null, signal: null};
              r17 = r12[0];
              r6.headers = r17;
              r16 = r16.signal;
              r6.signal = r16;
              r14 = Reflect.apply(r15, r11, [r14, r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 682:
              handler = 710;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 701:
              handler = 710;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 710:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 729; continue; }
              r1[1] = r5;
              block = 59; continue;
            case 729:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 738:
              handler = -1;
              if (r3 === r5) { block = 770; continue; }
              if (r3 === r4) { block = 758; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 758:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 770:
              handler = -1;
              throw r0;
            case 772:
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

  // F38982
  function make38982(env) {
    return H.capture(function fn38982() {
      const value = env[0];
      const get_abort = value.abort;
      return Reflect.apply(get_abort, value, []);
    }, env);
  }

  // F38983
  function make38983(env) {
    return H.capture(function fn38983(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (typeof r1 === "string") { block = 95; continue; }
            if (!r1) { block = 22; continue; }
            if (typeof r1 === "object") { block = 28; continue; }
          case 22:
            r0 = [];
            return r0;
          case 28:
            r2 = r1.id;
            r0 = "";
            r3 = r0;
            if (!(typeof r2 === "string")) { block = 51; continue; }
            r3 = r2;
          case 51:
            if (r3) { block = 73; continue; }
            r2 = r1.name;
            if (!(typeof r2 === "string")) { block = 70; continue; }
            r0 = r2;
          case 70:
            r3 = r0;
          case 73:
            if (r3) { block = 82; continue; }
            r0 = [];
            block = 93; continue;
          case 82:
            r2 = [];
            r2[0] = r3;
            r0 = r2;
          case 93:
            return r0;
          case 95:
            r0 = [];
            r0[0] = r1;
            return r0;
        }
      }
    }, env);
  }

  return make2072(void 0);
};
