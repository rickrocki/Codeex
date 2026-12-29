// Metro 1852 · hydrateModelMeta
module.exports = function(H) {
  // F1853
  function make1853(env) {
    return H.capture(function module1852(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make12914(void 0);
      const fn_hydrateModelMeta = make12915(scope);
      scope[13] = fn_hydrateModelMeta;
      const fn_ensurePublicModelMeta = make12916(scope);
      scope[14] = fn_ensurePublicModelMeta;
      const fn_cachedModelMeta = make12917(scope);
      scope[15] = fn_cachedModelMeta;
      const fn_refreshModelMeta = make12919(scope);
      scope[16] = fn_refreshModelMeta;
      scope[17] = make12921(scope);
      const fn_forgetModelMeta = make12923(scope);
      scope[18] = fn_forgetModelMeta;
      scope[19] = make12926(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PUBLIC_MODEL_META_URL = void 0;
      exports.cachedModelMeta = fn_cachedModelMeta;
      exports.clearModelMetaCache = make12925(scope);
      exports.ensureModelMeta = make12920(scope);
      exports.ensurePublicModelMeta = fn_ensurePublicModelMeta;
      exports.forgetModelMeta = fn_forgetModelMeta;
      exports.hydrateModelMeta = fn_hydrateModelMeta;
      exports.modelMetaCacheBytes = make12924(scope);
      exports.modelMetaOverride = make12918(void 0);
      exports.noteModelMetaOverride = make12922(scope);
      exports.refreshModelMeta = fn_refreshModelMeta;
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
      scope[4] = "@dsh/model-meta/v1";
      exports.PUBLIC_MODEL_META_URL = "https://ai-hub.wnluo.com/model-meta.json";
      scope[5] = "https://ai-hub.wnluo.com/model-meta.json";
      scope[6] = 86400000;
      scope[7] = null;
      scope[8] = null;
      scope[9] = null;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[10] = value9;
      const global_Map2 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[11] = value11;
      return void 0;
    }, env);
  }

  // F12914 · readStored
  function make12914(env) {
    return H.capture(function readStored(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r1 = void 0;
              if (r3) { block = 12; continue; }
              r0 = null;
              return r0;
            case 12:
              handler = 139;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r0 = r2.parse;
              r0 = Reflect.apply(r0, r2, [r3]);
              r1 = r0;
              if (!r0) { block = 135; continue; }
              r0 = r1;
              r0 = r0.revision;
              if (!(typeof r0 === "string")) { block = 135; continue; }
              r0 = r1;
              r0 = r0.items;
              if (!r0) { block = 135; continue; }
              r0 = r1;
              r0 = r0.items;
              if (!(typeof r0 === "object")) { block = 135; continue; }
              r0 = {revision: null, items: null, overrides: null, fetchedAt: null, currentLoaded: false};
              r2 = r1.revision;
              r0.revision = r2;
              r2 = r1.items;
              r0.items = r2;
              r2 = {};
              r0.overrides = r2;
              r1 = r1.fetchedAt;
              r2 = null;
              if (!(r1 == r2)) { block = 129; continue; }
              r1 = 0;
            case 129:
              handler = 139;
              r0.fetchedAt = r1;
              handler = -1;
              return r0;
            case 135:
              handler = -1;
              r0 = null;
              return r0;
            case 139:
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

  // F12915 · hydrateModelMeta
  function make12915(env) {
    return H.capture(function hydrateModelMeta() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[7];
      if (!(r1)) {
        r1 = r3[8];
        if (!(r1)) {
          r2 = r3[3];
          r5 = r2.default;
          r4 = r5.getItem;
          r2 = r3[4];
          r5 = Reflect.apply(r4, r5, [r2]);
          r4 = r5.then;
          r2 = make24066(r3);
          r5 = Reflect.apply(r4, r5, [r2]);
          r4 = r5.catch;
          r0 = void 0;
          r2 = make24067(r0);
          r5 = Reflect.apply(r4, r5, [r2]);
          r4 = r5.finally;
          r2 = make24068(r3);
          r2 = Reflect.apply(r4, r5, [r2]);
          r3[8] = r2;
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

  // F12916 · ensurePublicModelMeta
  function make12916(env) {
    return H.capture(function ensurePublicModelMeta() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[7];
            if (!r2) { block = 49; continue; }
            r2 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r4 = Reflect.apply(r3, r4, []);
            r3 = r1[7];
            r3 = r3.fetchedAt;
            r3 = r4 - r3;
            r0 = r1[6];
            if (r3 < r0) { block = 89; continue; }
          case 49:
            r3 = r1[9];
            if (r3) { block = 87; continue; }
            r4 = r1[2];
            r5 = r4.default;
            r0 = void 0;
            r4 = make24069(r1);
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = Reflect.apply(r4, r0, []);
            r1[9] = r4;
            return r4;
          case 87:
            return r3;
          case 89:
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r1 = r1[7];
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F12917 · cachedModelMeta
  function make12917(env) {
    return H.capture(function cachedModelMeta(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r5 = r2[10];
        r4 = r5.get;
        r7 = r2[0];
        r6 = r2[1];
        r6 = r6[3];
        r0 = void 0;
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = r6.identitySegment;
        r3 = r3.session;
        r3 = Reflect.apply(r6, r0, [r3]);
        r1 = Reflect.apply(r4, r5, [r3]);
      }
      if (!(r1)) {
        r1 = r2[7];
      }
      return r1;
    }, env);
  }

  // F12918 · modelMetaOverride
  function make12918(env) {
    return H.capture(function modelMetaOverride(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r7 = arg2;
        r6 = arg3;
        r3 = r2.overrides;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r5 = r2.concat;
        r4 = "\u0001";
        r2 = "";
        r2 = Reflect.apply(r5, r2, [r7, r4, r6]);
        r1 = r3[r2];
      }
      return r1;
    }, env);
  }

  // F12919 · refreshModelMeta
  function make12919(env) {
    return H.capture(function refreshModelMeta(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = H.scope(env);
      r1 = arg1;
      r2[0] = r1;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[3];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.identitySegment;
      r1 = r1.session;
      r5 = Reflect.apply(r4, r0, [r1]);
      r2[1] = r5;
      r4 = r3[11];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      if (!(r1)) {
        r3 = r3[2];
        r3 = r3.default;
        r2 = make24070(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F12920 · ensureModelMeta
  function make12920(env) {
    return H.capture(function ensureModelMeta(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F12921 · _ensureModelMeta
  function make12921(env) {
    return H.capture(function _ensureModelMeta() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24071(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F12922 · noteModelMetaOverride
  function make12922(env) {
    return H.capture(function noteModelMetaOverride(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[3];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.identitySegment;
      r2 = arg1;
      r2 = r2.session;
      r4 = Reflect.apply(r3, r0, [r2]);
      r3 = r1[10];
      r1 = r3.get;
      r9 = Reflect.apply(r1, r3, [r4]);
      if (!(r9)) {
        return r0;
      }
      r7 = arg2;
      r6 = arg3;
      r8 = arg4;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r2 = "\u0001";
      r1 = "";
      r7 = Reflect.apply(r5, r1, [r7, r2, r6]);
      r2 = r3.set;
      r1 = {};
      r12 = r1;
      r11 = r9;
      r5 = H.spread(r12, r11);
      r5 = {};
      r11 = r9.overrides;
      r12 = r5;
      r6 = H.spread(r12, r11);
      r6 = {};
      r9 = r9.overrides;
      r11 = r9[r7];
      r12 = r6;
      r9 = H.spread(r12, r11);
      r12 = r6;
      r11 = r8;
      r8 = H.spread(r12, r11);
      H.own(r5, r7, r6, true);
      H.own(r1, "overrides", r5);
      r1 = Reflect.apply(r2, r3, [r4, r1]);
      return r0;
    }, env);
  }

  // F12923 · forgetModelMeta
  function make12923(env) {
    return H.capture(function forgetModelMeta() {
      env[7] = null;
      env[8] = null;
      env[9] = null;
      const value = env[10];
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      const value2 = env[11];
      const get_clear2 = value2.clear;
      Reflect.apply(get_clear2, value2, []);
      return void 0;
    }, env);
  }

  // F12924 · modelMetaCacheBytes
  function make12924(env) {
    return H.capture(function modelMetaCacheBytes() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_bytesByPrefix = value4.bytesByPrefix;
      const value5 = env[4];
      return get_bytesByPrefix(value5);
    }, env);
  }

  // F12925 · clearModelMetaCache
  function make12925(env) {
    return H.capture(function clearModelMetaCache() {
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

  // F12926 · _clearModelMetaCache
  function make12926(env) {
    return H.capture(function _clearModelMetaCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24072(r4);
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

  // F24066
  function make24066(env) {
    return H.capture(function fn24066(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[7];
      if (!(r1)) {
        r3 = arg1;
        r1 = r2[12];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r3]);
        r2[7] = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24067
  function make24067(env) {
    return H.capture(function fn24067() {
      return void 0;
    }, env);
  }

  // F24068
  function make24068(env) {
    return H.capture(function fn24068() {
      env[8] = null;
      return void 0;
    }, env);
  }

  // F24069
  function make24069(env) {
    return H.capture(function fn24069() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32504(scope));
    }, env);
  }

  // F24070
  function make24070(env) {
    return H.capture(function fn24070() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32505(scope));
    }, env);
  }

  // F24071
  function make24071(env) {
    return H.capture(function fn24071(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32506(scope));
    }, env);
  }

  // F24072
  function make24072(env) {
    return H.capture(function fn24072() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make32507(scope));
    }, env);
  }

  // F32504 · ?anon_0_
  function make32504(env) {
    return H.capture(function fn32504() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1143; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = null;
              r9 = 4;
              r8 = false;
              if (r15 === r7) { block = 1109; continue; }
            case 58:
              handler = 1061;
              r2 = r4;
              r1[7] = r4;
              r15 = r1[6];
              if (r14 === r15) { block = 917; continue; }
              if (r5 === r15) { block = 896; continue; }
              if (r4 === r15) { block = 857; continue; }
              if (r7 === r15) { block = 706; continue; }
              if (r3 === r5) { block = 697; continue; }
              if (r3 === r4) { block = 666; continue; }
              r15 = r1[2];
              r15[1] = r0;
              r16 = r15[1];
              if (!r16) { block = 631; continue; }
              r16 = r15[1];
              if (!(typeof r16 === "object")) { block = 631; continue; }
              r16 = r15[1];
              r15[2] = r16;
              r15 = r15[2];
              r15 = r15.revision;
              if (!(typeof r15 === "string")) { block = 596; continue; }
              r15 = r1[2];
              r15 = r15[2];
              r15 = r15.revision;
              if (!r15) { block = 596; continue; }
              r15 = r1[2];
              r15 = r15[2];
              r15 = r15.items;
              if (!r15) { block = 596; continue; }
              r15 = r1[2];
              r15 = r15[2];
              r15 = r15.items;
              if (!(typeof r15 === "object")) { block = 596; continue; }
              r15 = r1[2];
              r17 = H.globalValue("Array");
              r16 = r17.isArray;
              r15 = r15[2];
              r15 = r15.items;
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 596; continue; }
              r16 = r1[3];
              r15 = r16[7];
              if (!r15) { block = 304; continue; }
              r15 = r1[2];
              r16 = r16[7];
              r16 = r16.revision;
              r15 = r15[2];
              r15 = r15.revision;
              if (r16 === r15) { block = 587; continue; }
            case 304:
              handler = 1061;
              r17 = r1[2];
              r15 = r1[3];
              r16 = {revision: null, items: null, overrides: null, fetchedAt: null, currentLoaded: null};
              r18 = r17[2];
              r18 = r18.revision;
              r16.revision = r18;
              r17 = r17[2];
              r17 = r17.items;
              r16.items = r17;
              r17 = r15[7];
              r18 = r17 == r10;
              r15 = void 0;
              if (r18) { block = 368; continue; }
              r15 = r17.overrides;
            case 368:
              handler = 1061;
              r1[0] = r15;
              if (!(r15 == r10)) { block = 382; continue; }
              r15 = {};
              r1[0] = r15;
            case 382:
              handler = 1061;
              r15 = r1[3];
              r17 = r1[0];
              r16.overrides = r17;
              r18 = H.globalValue("Date");
              r17 = r18.now;
              r17 = Reflect.apply(r17, r18, []);
              r16.fetchedAt = r17;
              r17 = r15[7];
              r18 = r17 == r10;
              r15 = void 0;
              if (r18) { block = 432; continue; }
              r15 = r17.currentLoaded;
            case 432:
              handler = 1061;
              r1[1] = r15;
              if (!(r15 == r10)) { block = 444; continue; }
              r1[1] = r8;
            case 444:
              handler = 1061;
              r21 = r1[2];
              r15 = r1[3];
              r17 = r1[1];
              r16.currentLoaded = r17;
              r15[7] = r16;
              r16 = r15[7];
              r17 = r16.revision;
              r21[3] = r17;
              r17 = r16.items;
              r21[4] = r17;
              r16 = r16.fetchedAt;
              r21[5] = r16;
              r16 = r15[3];
              r18 = r16.default;
              r17 = r18.setItem;
              r16 = r15[4];
              r20 = H.globalValue("JSON");
              r19 = r20.stringify;
              r15 = {revision: null, items: null, fetchedAt: null};
              r22 = r21[3];
              r15.revision = r22;
              r22 = r21[4];
              r15.items = r22;
              r21 = r21[5];
              r15.fetchedAt = r21;
              r15 = Reflect.apply(r19, r20, [r15]);
              r17 = Reflect.apply(r17, r18, [r16, r15]);
              r16 = r17.catch;
              r15 = make36890(r12);
              r15 = Reflect.apply(r16, r17, [r15]);
            case 587:
              handler = 1061;
              r1[5] = r5;
              block = 861; continue;
            case 596:
              handler = 1061;
              r15 = r1[3];
              r16 = r15[7];
              r1[5] = r14;
              r15[9] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 631:
              handler = 1061;
              r15 = r1[3];
              r16 = r15[7];
              r1[5] = r14;
              r15[9] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 666:
              handler = 1061;
              r1[5] = r14;
              r15 = r1[3];
              r15[9] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 697:
              handler = 1061;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 706:
              handler = 1061;
              if (r3 === r5) { block = 848; continue; }
              if (r3 === r4) { block = 817; continue; }
              r15 = r1[2];
              r15[0] = r0;
              r15 = r15[0];
              r15 = r15.ok;
              if (r15) { block = 772; continue; }
              r15 = r1[3];
              r16 = r15[7];
              r1[5] = r14;
              r15[9] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 772:
              handler = 1061;
              r15 = r1[2];
              r16 = r15[0];
              r15 = r16.json;
              r16 = Reflect.apply(r15, r16, []);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 817:
              handler = 1061;
              r1[5] = r14;
              r15 = r1[3];
              r15[9] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 848:
              handler = 1061;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 857:
              handler = 1061;
              r1[5] = r5;
            case 861:
              handler = 1061;
              r1[5] = r14;
              r15 = r1[3];
              r15[9] = r10;
              r16 = r15[7];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 896:
              handler = 1061;
              r16 = r1[3];
              r15 = r1[4];
              r6 = r15;
              r1[5] = r14;
              r16[9] = r10;
              throw r15;
            case 917:
              handler = 1061;
              if (r3 === r5) { block = 1052; continue; }
              if (r3 === r4) { block = 1033; continue; }
              r1[3] = r13;
              r15 = H.scope(null);
              r1[2] = r15;
              r15[0] = r12;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r15[4] = r12;
              r15[5] = r12;
              r1[5] = r4;
              r17 = H.globalValue("fetch");
              r16 = r13[5];
              r15 = {headers: null};
              r18 = {accept: "application/json", "cache-control": "no-cache"};
              r15.headers = r18;
              r16 = Reflect.apply(r17, r12, [r16, r15]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 1033:
              handler = 1061;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1052:
              handler = 1061;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1061:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r14 === r15) { block = 1100; continue; }
              if (r5 === r15) { block = 1091; continue; }
              r1[6] = r4;
              block = 58; continue;
            case 1091:
              handler = -1;
              r1[6] = r5;
              block = 58; continue;
            case 1100:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1109:
              handler = -1;
              if (r3 === r5) { block = 1141; continue; }
              if (r3 === r4) { block = 1129; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1129:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1141:
              handler = -1;
              throw r0;
            case 1143:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32505 · ?anon_0_
  function make32505(env) {
    return H.capture(function fn32505() {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 793; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = false;
              r10 = null;
              r9 = globalThis;
              r8 = "Model metadata unavailable";
              if (r15 === r7) { block = 759; continue; }
            case 61:
              handler = 711;
              r2 = r4;
              r1[7] = r4;
              r15 = r1[6];
              if (r14 === r15) { block = 600; continue; }
              if (r5 === r15) { block = 561; continue; }
              if (r4 === r15) { block = 444; continue; }
              if (r3 === r5) { block = 435; continue; }
              if (r3 === r4) { block = 386; continue; }
              r15 = r1[2];
              r15[0] = r0;
              r15 = r15[0];
              r15 = r15.ok;
              if (r15) { block = 153; continue; }
              r15 = H.globalValue("Error");
              r16 = void 0;
              r22 = r16;
              r21 = r8;
              r15 = Reflect.construct(r15, [r21]);
              r15 = H.isObject(r15) ? r15 : r16;
              throw r15;
            case 153:
              handler = 711;
              r15 = r1[3];
              r15 = r15.p;
              r15 = r15[7];
              r1[0] = r15;
              if (!(r15 == r10)) { block = 199; continue; }
              r15 = {revision: "", items: null, overrides: null, fetchedAt: 0, currentLoaded: false};
              r16 = {};
              r15.items = r16;
              r16 = {};
              r15.overrides = r16;
              r1[0] = r15;
            case 199:
              handler = 711;
              r15 = r1[2];
              r16 = r1[0];
              r15[1] = r16;
              r17 = {revision: null, items: null, overrides: null, fetchedAt: null, currentLoaded: true};
              r16 = r15[1];
              r16 = r16.revision;
              r17.revision = r16;
              r16 = r15[1];
              r16 = r16.items;
              r17.items = r16;
              r15 = r15[0];
              r15 = r15.overrides;
              r1[1] = r15;
              if (!(r15 == r10)) { block = 272; continue; }
              r15 = {};
              r1[1] = r15;
            case 272:
              handler = 711;
              r15 = r1[2];
              r16 = r1[3];
              r18 = r1[1];
              r17.overrides = r18;
              r18 = r15[1];
              r18 = r18.fetchedAt;
              r17.fetchedAt = r18;
              r15[2] = r17;
              r17 = r16.p;
              r19 = r17[10];
              r18 = r19.set;
              r17 = r16[1];
              r16 = r15[2];
              r16 = Reflect.apply(r18, r19, [r17, r16]);
              r16 = r15[2];
              r1[5] = r14;
              r15 = r1[3];
              r17 = r15.p;
              r18 = r17[11];
              r17 = r18.delete;
              r15 = r15[1];
              r15 = Reflect.apply(r17, r18, [r15]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 386:
              handler = 711;
              r1[5] = r14;
              r15 = r1[3];
              r16 = r15.p;
              r17 = r16[11];
              r16 = r17.delete;
              r15 = r15[1];
              r15 = Reflect.apply(r16, r17, [r15]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 435:
              handler = 711;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 444:
              handler = 711;
              r15 = r1[2];
              r16 = r1[3];
              r1[5] = r5;
              r17 = r16.p;
              r17 = r17[15];
              r16 = r16[0];
              r16 = Reflect.apply(r17, r12, [r16]);
              r15[3] = r16;
              r15 = r15[3];
              r16 = null;
              if (!r15) { block = 512; continue; }
              r17 = r1[2];
              r15 = {};
              r20 = r17[3];
              r21 = r15;
              r17 = H.spread(r21, r20);
              H.own(r15, "currentLoaded", r11);
              r16 = r15;
            case 512:
              handler = 711;
              r1[5] = r14;
              r15 = r1[3];
              r17 = r15.p;
              r18 = r17[11];
              r17 = r18.delete;
              r15 = r15[1];
              r15 = Reflect.apply(r17, r18, [r15]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 561:
              handler = 711;
              r16 = r1[3];
              r15 = r1[4];
              r6 = r15;
              r1[5] = r14;
              r17 = r16.p;
              r18 = r17[11];
              r17 = r18.delete;
              r16 = r16[1];
              r16 = Reflect.apply(r17, r18, [r16]);
              throw r15;
            case 600:
              handler = 711;
              if (r3 === r5) { block = 702; continue; }
              if (r3 === r4) { block = 683; continue; }
              r1[3] = r13;
              r15 = H.scope(null);
              r1[2] = r15;
              r15[0] = r12;
              r15[1] = r12;
              r15[2] = r12;
              r15[3] = r12;
              r1[5] = r4;
              r16 = r13[0];
              r15 = r16.modelMeta;
              r16 = Reflect.apply(r15, r16, []);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 683:
              handler = 711;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 702:
              handler = 711;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 711:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r14 === r15) { block = 750; continue; }
              if (r5 === r15) { block = 741; continue; }
              r1[6] = r4;
              block = 61; continue;
            case 741:
              handler = -1;
              r1[6] = r5;
              block = 61; continue;
            case 750:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 759:
              handler = -1;
              if (r3 === r5) { block = 791; continue; }
              if (r3 === r4) { block = 779; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 779:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 791:
              handler = -1;
              throw r0;
            case 793:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F32506 · ?anon_0_
  function make32506(env) {
    return H.capture(function fn32506(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 508; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 471; continue; }
              handler = 460;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 141; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 253; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 460;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 102:
              handler = 460;
              if (r3 === r5) { block = 132; continue; }
              if (!(r3 === r4)) { block = 239; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 132:
              handler = 460;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 141:
              handler = 460;
              r5 = 1;
              if (r3 === r5) { block = 451; continue; }
              if (r3 === r4) { block = 432; continue; }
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
              r9 = r7[7];
              if (r9) { block = 239; continue; }
              r7 = r7[13];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 239:
              handler = 460;
              r5 = r1[2];
              r5 = r5[1];
              if (r5) { block = 388; continue; }
            case 253:
              handler = 460;
              r5 = r1[2];
              r7 = r5[1];
              if (!r7) { block = 271; continue; }
              r7 = r5[0];
              if (r7) { block = 350; continue; }
            case 271:
              handler = 460;
              r7 = r1[3];
              r9 = r7[15];
              r8 = r5[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r5[2] = r7;
              r7 = r5[2];
              r8 = null;
              if (!r7) { block = 331; continue; }
              r9 = r1[2];
              r7 = {};
              r10 = r9[2];
              r11 = r7;
              r9 = H.spread(r11, r10);
              r9 = false;
              H.own(r7, "currentLoaded", r9);
              r8 = r7;
            case 331:
              handler = 460;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 350:
              handler = 460;
              r7 = r1[3];
              r8 = r7[16];
              r7 = r5[0];
              r5 = void 0;
              r7 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 388:
              handler = 460;
              r5 = r1[3];
              r7 = r5[14];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, []);
              r1[4] = r4;
              r5 = 1;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 432:
              handler = 460;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 451:
              handler = 460;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 460:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 471:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 506; continue; }
              if (r3 === r4) { block = 494; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 494:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 506:
              handler = -1;
              throw r0;
            case 508:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32507 · ?anon_0_
  function make32507(env) {
    return H.capture(function fn32507() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 298; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 264; continue; }
            case 49:
              handler = 236;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 137; continue; }
              if (r5 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[2] = r10;
              block = 118; continue;
            case 82:
              handler = 236;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 236;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 114:
              handler = 236;
              r1[2] = r10;
            case 118:
              handler = 236;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 236;
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 208; continue; }
              r6 = r9[18];
              r6 = Reflect.apply(r6, r8, []);
              r1[2] = r5;
              r6 = r9[3];
              r12 = r6.default;
              r11 = r12.removeItem;
              r6 = r9[4];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 208:
              handler = 236;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 227:
              handler = 236;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 236:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 255; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 255:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 264:
              handler = -1;
              if (r3 === r5) { block = 296; continue; }
              if (r3 === r4) { block = 284; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 284:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 296:
              handler = -1;
              throw r0;
            case 298:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F36890
  function make36890(env) {
    return H.capture(function fn36890() {
      return void 0;
    }, env);
  }

  return make1853(void 0);
};
