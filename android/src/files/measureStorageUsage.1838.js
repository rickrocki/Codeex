// Metro 1838 · measureStorageUsage
module.exports = function(H) {
  // F1839
  function make1839(env) {
    return H.capture(function module1838(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make12713(scope);
      scope[4] = make12714(void 0);
      scope[6] = make12715(scope);
      const fn_measureStorageUsage = make12716(scope);
      scope[7] = fn_measureStorageUsage;
      scope[8] = make12717(scope);
      scope[9] = make12719(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearStorageUsage = make12718(scope);
      exports.measureStorageUsage = fn_measureStorageUsage;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {group: "conversations", measure: null, clear: null};
      value5.measure = make12720(scope);
      value5.clear = make12721(scope);
      const value6 = [];
      value6[0] = value5;
      const value7 = {group: "images", measure: null, clear: null};
      value7.measure = make12722(scope);
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const get_default2 = value4.default;
      const value8 = make23986(scope2);
      const value9 = get_default2(value8);
      scope2[0] = value9;
      value7.clear = make23987(scope2);
      value6[1] = value7;
      const value10 = {group: "deliverables", measure: null, clear: null};
      value10.measure = make12723(scope);
      const scope3 = H.scope(scope);
      scope3[0] = void 0;
      const get_default3 = value4.default;
      const value11 = make23988(scope3);
      const value12 = get_default3(value11);
      scope3[0] = value12;
      value10.clear = make23989(scope3);
      value6[2] = value10;
      const value13 = {group: "models", measure: null, clear: null};
      value13.measure = make12724(scope);
      value13.clear = make12725(scope);
      value6[3] = value13;
      const value14 = {group: "catalogs", measure: null, clear: null};
      value14.measure = make12726(scope);
      const scope4 = H.scope(scope);
      scope4[0] = void 0;
      const get_default4 = value4.default;
      const value15 = make23990(scope4);
      const value16 = get_default4(value15);
      scope4[0] = value16;
      value14.clear = make23991(scope4);
      value6[4] = value14;
      const value17 = {group: "lists", measure: null, clear: null};
      value17.measure = make12727(scope);
      value17.clear = make12728(scope);
      value6[5] = value17;
      const value18 = {group: "menus", measure: null, clear: null};
      value18.measure = make12729(scope);
      value18.clear = make12730(scope);
      value6[6] = value18;
      const value19 = {group: "temporary", measure: null, clear: null};
      const scope5 = H.scope(scope);
      scope5[0] = void 0;
      const get_default5 = value4.default;
      const value20 = make23992(scope5);
      const value21 = get_default5(value20);
      scope5[0] = value21;
      value19.measure = make23993(scope5);
      const scope6 = H.scope(scope);
      scope6[0] = void 0;
      const get_default6 = value4.default;
      const value22 = make23994(scope6);
      const value23 = get_default6(value22);
      scope6[0] = value23;
      value19.clear = make23995(scope6);
      value6[7] = value19;
      scope[5] = value6;
      return void 0;
    }, env);
  }

  // F12713 · outboxProtected
  function make12713(env) {
    return H.capture(function outboxProtected() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_referencedOutboxImagePaths = value4.referencedOutboxImagePaths;
      const value5 = get_referencedOutboxImagePaths();
      const get_catch = value5.catch;
      const value6 = make23981(void 0);
      return Reflect.apply(get_catch, value5, [value6]);
    }, env);
  }

  // F12714 · sum
  function make12714(env) {
    return H.capture(function sum(arg1) {
      const get_reduce = arg1.reduce;
      const value = make23982(void 0);
      return Reflect.apply(get_reduce, arg1, [value, 0]);
    }, env);
  }

  // F12715 · groupTotals
  function make12715(env) {
    return H.capture(function groupTotals(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[1] = value2;
      const value3 = env[5];
      const get_forEach = value3.forEach;
      const value4 = make23983(scope);
      Reflect.apply(get_forEach, value3, [value4]);
      return value2;
    }, env);
  }

  // F12716 · measureStorageUsage
  function make12716(env) {
    return H.capture(function measureStorageUsage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F12717 · _measureStorageUsage
  function make12717(env) {
    return H.capture(function _measureStorageUsage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23984(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F12718 · clearStorageUsage
  function make12718(env) {
    return H.capture(function clearStorageUsage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F12719 · _clearStorageUsage
  function make12719(env) {
    return H.capture(function _clearStorageUsage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23985(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F12720 · measure
  function make12720(env) {
    return H.capture(function measure() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_conversationCacheBytes = value4.conversationCacheBytes;
      return get_conversationCacheBytes();
    }, env);
  }

  // F12721 · clear
  function make12721(env) {
    return H.capture(function clear() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_clearAllConversationCaches = value4.clearAllConversationCaches;
      return get_clearAllConversationCaches();
    }, env);
  }

  // F12722 · measure
  function make12722(env) {
    return H.capture(function measure() {
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_attachmentCacheBytes = value4.attachmentCacheBytes;
      const value5 = get_attachmentCacheBytes();
      const value6 = [];
      value6[0] = value5;
      const value7 = value2[5];
      const value8 = value(value7);
      const get_localImageCacheBytes = value8.localImageCacheBytes;
      const value9 = get_localImageCacheBytes();
      value6[1] = value9;
      const value10 = value2[6];
      const value11 = value(value10);
      const get_inlineImageCacheBytes = value11.inlineImageCacheBytes;
      const value12 = get_inlineImageCacheBytes();
      value6[2] = value12;
      const value13 = Reflect.apply(get_all, global_Promise, [value6]);
      const get_then = value13.then;
      const value14 = env[4];
      return Reflect.apply(get_then, value13, [value14]);
    }, env);
  }

  // F12723 · measure
  function make12723(env) {
    return H.capture(function measure() {
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_deliverableCacheBytes = value4.deliverableCacheBytes;
      const value5 = get_deliverableCacheBytes();
      const value6 = [];
      value6[0] = value5;
      const value7 = value2[8];
      const value8 = value(value7);
      const get_officeShareCopyBytes = value8.officeShareCopyBytes;
      const value9 = get_officeShareCopyBytes();
      value6[1] = value9;
      const value10 = Reflect.apply(get_all, global_Promise, [value6]);
      const get_then = value10.then;
      const value11 = env[4];
      return Reflect.apply(get_then, value10, [value11]);
    }, env);
  }

  // F12724 · measure
  function make12724(env) {
    return H.capture(function measure() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_modelCacheBytes = value4.modelCacheBytes;
      return get_modelCacheBytes();
    }, env);
  }

  // F12725 · clear
  function make12725(env) {
    return H.capture(function clear() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_clearAllModelCaches = value4.clearAllModelCaches;
      return get_clearAllModelCaches();
    }, env);
  }

  // F12726 · measure
  function make12726(env) {
    return H.capture(function measure() {
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_catalogCacheBytes = value4.catalogCacheBytes;
      const value5 = get_catalogCacheBytes();
      const value6 = [];
      value6[0] = value5;
      const value7 = value2[11];
      const value8 = value(value7);
      const get_modelMetaCacheBytes = value8.modelMetaCacheBytes;
      const value9 = get_modelMetaCacheBytes();
      value6[1] = value9;
      const value10 = value2[12];
      const value11 = value(value10);
      const get_aiCommitCatalogBytes = value11.aiCommitCatalogBytes;
      const value12 = get_aiCommitCatalogBytes();
      value6[2] = value12;
      const value13 = Reflect.apply(get_all, global_Promise, [value6]);
      const get_then = value13.then;
      const value14 = env[4];
      return Reflect.apply(get_then, value13, [value14]);
    }, env);
  }

  // F12727 · measure
  function make12727(env) {
    return H.capture(function measure() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_sessionCacheBytes = value4.sessionCacheBytes;
      return get_sessionCacheBytes();
    }, env);
  }

  // F12728 · clear
  function make12728(env) {
    return H.capture(function clear() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_clearAllSessionCaches = value4.clearAllSessionCaches;
      return get_clearAllSessionCaches();
    }, env);
  }

  // F12729 · measure
  function make12729(env) {
    return H.capture(function measure() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_commandCatalogCacheBytes = value4.commandCatalogCacheBytes;
      return get_commandCatalogCacheBytes();
    }, env);
  }

  // F12730 · clear
  function make12730(env) {
    return H.capture(function clear() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_clearAllCommandCatalogCaches = value4.clearAllCommandCatalogCaches;
      return get_clearAllCommandCatalogCaches();
    }, env);
  }

  // F23981
  function make23981(env) {
    return H.capture(function fn23981() {
      return [];
    }, env);
  }

  // F23982
  function make23982(env) {
    return H.capture(function fn23982(arg1, arg2) {
      return arg1 + arg2;
    }, env);
  }

  // F23983
  function make23983(env) {
    return H.capture(function fn23983(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = arg1;
      r5 = r2[1];
      r4 = r5.set;
      r3 = r6.group;
      r7 = r5.get;
      r6 = r6.group;
      r6 = Reflect.apply(r7, r5, [r6]);
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = 0;
      }
      r7 = arg2;
      r2 = r2[0];
      r2 = r2[r7];
      r2 = r6 + r2;
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23984
  function make23984(env) {
    return H.capture(function fn23984() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      return H.generator(make32452(scope));
    }, env);
  }

  // F23985
  function make23985(env) {
    return H.capture(function fn23985(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make32453(scope));
    }, env);
  }

  // F23986
  function make23986(env) {
    return H.capture(function fn23986() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32454(scope));
    }, env);
  }

  // F23987 · clear
  function make23987(env) {
    return H.capture(function clear() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F23988
  function make23988(env) {
    return H.capture(function fn23988() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32455(scope));
    }, env);
  }

  // F23989 · clear
  function make23989(env) {
    return H.capture(function clear() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F23990
  function make23990(env) {
    return H.capture(function fn23990() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32456(scope));
    }, env);
  }

  // F23991 · clear
  function make23991(env) {
    return H.capture(function clear() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F23992
  function make23992(env) {
    return H.capture(function fn23992() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32457(scope));
    }, env);
  }

  // F23993 · measure
  function make23993(env) {
    return H.capture(function measure() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F23994
  function make23994(env) {
    return H.capture(function fn23994() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32458(scope));
    }, env);
  }

  // F23995 · clear
  function make23995(env) {
    return H.capture(function clear() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F32452 · ?anon_0_
  function make32452(env) {
    return H.capture(function fn32452() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 962; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 925; continue; }
              handler = 914;
              r2 = r4;
              r1[11] = r4;
              r7 = r1[10];
              r11 = 0;
              if (r11 === r7) { block = 797; continue; }
              r5 = 1;
              if (r5 === r7) { block = 684; continue; }
              if (r3 === r5) { block = 675; continue; }
              if (r3 === r4) { block = 656; continue; }
              r7 = r1[8];
              r8 = r1[9];
              r7[1] = r0;
              r10 = r8[6];
              r9 = r7[1];
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r7[2] = r9;
              r10 = r7[2];
              r9 = r10.get;
              r7 = "conversations";
              r7 = Reflect.apply(r9, r10, [r7]);
              r1[0] = r7;
              r9 = null;
              if (!(r7 == r9)) { block = 148; continue; }
              r1[0] = r11;
            case 148:
              handler = 914;
              r12 = {key: "conversations", bytes: null};
              r7 = r1[8];
              r10 = r1[0];
              r12.bytes = r10;
              r10 = [];
              r10[0] = r12;
              r13 = r7[2];
              r12 = r13.get;
              r7 = "images";
              r7 = Reflect.apply(r12, r13, [r7]);
              r1[1] = r7;
              if (!(r7 == r9)) { block = 208; continue; }
              r1[1] = r11;
            case 208:
              handler = 914;
              r12 = {key: "images", bytes: null};
              r7 = r1[8];
              r13 = r1[1];
              r12.bytes = r13;
              r10[1] = r12;
              r13 = r7[2];
              r12 = r13.get;
              r7 = "deliverables";
              r7 = Reflect.apply(r12, r13, [r7]);
              r1[2] = r7;
              if (!(r7 == r9)) { block = 266; continue; }
              r1[2] = r11;
            case 266:
              handler = 914;
              r12 = {key: "deliverables", bytes: null};
              r7 = r1[8];
              r13 = r1[2];
              r12.bytes = r13;
              r10[2] = r12;
              r13 = r7[2];
              r12 = r13.get;
              r7 = "models";
              r7 = Reflect.apply(r12, r13, [r7]);
              r1[3] = r7;
              if (!(r7 == r9)) { block = 322; continue; }
              r1[3] = r11;
            case 322:
              handler = 914;
              r12 = {key: "models", bytes: null};
              r7 = r1[8];
              r13 = r1[3];
              r12.bytes = r13;
              r10[3] = r12;
              r13 = r7[2];
              r12 = r13.get;
              r7 = "catalogs";
              r7 = Reflect.apply(r12, r13, [r7]);
              r1[4] = r7;
              if (!(r7 == r9)) { block = 380; continue; }
              r1[4] = r11;
            case 380:
              handler = 914;
              r12 = {key: "catalogs", bytes: null};
              r7 = r1[8];
              r13 = r1[4];
              r12.bytes = r13;
              r10[4] = r12;
              r13 = r7[2];
              r12 = r13.get;
              r7 = "lists";
              r7 = Reflect.apply(r12, r13, [r7]);
              r1[5] = r7;
              if (!(r7 == r9)) { block = 438; continue; }
              r1[5] = r11;
            case 438:
              handler = 914;
              r12 = {key: "lists", bytes: null};
              r7 = r1[8];
              r13 = r1[5];
              r12.bytes = r13;
              r10[5] = r12;
              r13 = r7[2];
              r12 = r13.get;
              r7 = "menus";
              r7 = Reflect.apply(r12, r13, [r7]);
              r1[6] = r7;
              if (!(r7 == r9)) { block = 496; continue; }
              r1[6] = r11;
            case 496:
              handler = 914;
              r12 = {key: "menus", bytes: null};
              r7 = r1[8];
              r13 = r1[6];
              r12.bytes = r13;
              r10[6] = r12;
              r7[3] = r10;
              r12 = r7[2];
              r10 = r12.get;
              r7 = "temporary";
              r7 = Reflect.apply(r10, r12, [r7]);
              r1[7] = r7;
              if (!(r7 == r9)) { block = 558; continue; }
              r1[7] = r11;
            case 558:
              handler = 914;
              r7 = r1[8];
              r9 = r1[7];
              r7[4] = r9;
              r10 = r7[3];
              r9 = r10.reduce;
              r8 = make36851(r8);
              r9 = Reflect.apply(r9, r10, [r8, r11]);
              r8 = r7[4];
              r8 = r9 + r8;
              r7[5] = r8;
              r8 = {categories: null, temporaryBytes: null, totalBytes: null};
              r9 = r7[3];
              r8.categories = r9;
              r9 = r7[4];
              r8.temporaryBytes = r9;
              r7 = r7[5];
              r8.totalBytes = r7;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 656:
              handler = 914;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 675:
              handler = 914;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 684:
              handler = 914;
              if (r3 === r5) { block = 788; continue; }
              if (r3 === r4) { block = 769; continue; }
              r7 = r1[8];
              r10 = r1[9];
              r7[0] = r0;
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r11 = r10[5];
              r10 = r11.map;
              r7 = make36850(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 769:
              handler = 914;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 788:
              handler = 914;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 797:
              handler = 914;
              r5 = 1;
              if (r3 === r5) { block = 905; continue; }
              if (r3 === r4) { block = 886; continue; }
              r7 = env.p;
              r1[9] = r7;
              r9 = H.scope(null);
              r1[8] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9[4] = r8;
              r9[5] = r8;
              r7 = r7[3];
              r7 = Reflect.apply(r7, r8, []);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 886:
              handler = 914;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 905:
              handler = 914;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 914:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[11] = r6;
              throw r5;
            case 925:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 960; continue; }
              if (r3 === r4) { block = 948; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 948:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 960:
              handler = -1;
              throw r0;
            case 962:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F32453 · ?anon_0_
  function make32453(env) {
    return H.capture(function fn32453(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 725; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 688; continue; }
              handler = 677;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r11 = 0;
              if (r11 === r7) { block = 484; continue; }
              r5 = 1;
              if (r5 === r7) { block = 442; continue; }
              if (r4 === r7) { block = 287; continue; }
              if (r6 === r7) { block = 207; continue; }
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 179; continue; }
              r7 = r1[3];
              r7[4] = r0;
              r8 = {after: null, freedBytes: null};
              r9 = r7[4];
              r8.after = r9;
              r9 = globalThis;
              r10 = H.globalValue("Math");
              r9 = r10.max;
              r12 = r7[1];
              r12 = r12.totalBytes;
              r7 = r7[4];
              r7 = r7.totalBytes;
              r7 = r12 - r7;
              r7 = Reflect.apply(r9, r10, [r11, r7]);
              r8.freedBytes = r7;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 179:
              handler = 677;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 198:
              handler = 677;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 207:
              handler = 677;
              if (r3 === r5) { block = 278; continue; }
              if (r3 === r4) { block = 259; continue; }
              r7 = r1[4];
              r8 = r7[7];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r7 = 4;
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 259:
              handler = 677;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 278:
              handler = 677;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 287:
              handler = 677;
              if (r3 === r5) { block = 433; continue; }
              if (r3 === r4) { block = 414; continue; }
              r7 = r1[3];
              r7[2] = r0;
              r8 = r7[0];
              r9 = r1[4];
              r10 = r9[5];
              if (r8) { block = 326; continue; }
              r8 = r10;
              block = 341; continue;
            case 326:
              handler = 677;
              r9 = r10.filter;
              r7 = make36852(r7);
              r8 = Reflect.apply(r9, r10, [r7]);
            case 341:
              handler = 677;
              r7 = r1[3];
              r7[3] = r8;
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r11 = r7[3];
              r10 = r11.map;
              r7 = make36853(r7);
              r7 = Reflect.apply(r10, r11, [r7]);
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 414:
              handler = 677;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 433:
              handler = 677;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 442:
              handler = 677;
              if (r3 === r5) { block = 475; continue; }
              if (r3 === r4) { block = 456; continue; }
              r1[2] = r0;
              block = 558; continue;
            case 456:
              handler = 677;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 475:
              handler = 677;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 484:
              handler = 677;
              r5 = 1;
              if (r3 === r5) { block = 668; continue; }
              if (r3 === r4) { block = 649; continue; }
              r7 = env.p;
              r1[4] = r7;
              r9 = H.scope(null);
              r1[3] = r9;
              r10 = r1[0];
              r8 = r1[1];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9[4] = r8;
              r1[2] = r10;
              r9 = null;
              if (r10 == r9) { block = 614; continue; }
            case 558:
              handler = 677;
              r11 = r1[3];
              r9 = r1[4];
              r10 = r1[2];
              r11[1] = r10;
              r10 = r9[3];
              r9 = void 0;
              r10 = Reflect.apply(r10, r9, []);
              r1[5] = r4;
              r9 = 1;
              r2 = r9;
              r1[6] = r9;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 614:
              handler = 677;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r8, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 649:
              handler = 677;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 668:
              handler = 677;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 677:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 688:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 723; continue; }
              if (r3 === r4) { block = 711; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 711:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 723:
              handler = -1;
              throw r0;
            case 725:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32454 · ?anon_0_
  function make32454(env) {
    return H.capture(function fn32454() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 343; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 306; continue; }
              handler = 295;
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
              handler = 295;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 295;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 295;
              r5 = 1;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 267; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r7 = env.p;
              r7 = r7.p;
              r12 = r7[0];
              r10 = r7[1];
              r7 = r10[4];
              r11 = void 0;
              r7 = Reflect.apply(r12, r11, [r7]);
              r7 = r7.clearAllAttachmentCaches;
              r13 = Reflect.apply(r7, r11, []);
              r7 = [];
              r7[0] = r13;
              r13 = r10[5];
              r13 = Reflect.apply(r12, r11, [r13]);
              r13 = r13.clearLocalImageCaches;
              r13 = Reflect.apply(r13, r11, []);
              r7[1] = r13;
              r10 = r10[6];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.clearInlineImageCaches;
              r10 = Reflect.apply(r10, r11, []);
              r7[2] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 267:
              handler = 295;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 286:
              handler = 295;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 295:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 306:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 341; continue; }
              if (r3 === r4) { block = 329; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 329:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 341:
              handler = -1;
              throw r0;
            case 343:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F32455 · ?anon_0_
  function make32455(env) {
    return H.capture(function fn32455() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 317; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 280; continue; }
              handler = 269;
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
              handler = 269;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 269;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 269;
              r5 = 1;
              if (r3 === r5) { block = 260; continue; }
              if (r3 === r4) { block = 241; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r7 = env.p;
              r7 = r7.p;
              r12 = r7[0];
              r10 = r7[1];
              r7 = r10[7];
              r11 = void 0;
              r7 = Reflect.apply(r12, r11, [r7]);
              r7 = r7.clearAllDeliverableCaches;
              r13 = Reflect.apply(r7, r11, []);
              r7 = [];
              r7[0] = r13;
              r10 = r10[8];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.clearOfficeShareCopies;
              r10 = Reflect.apply(r10, r11, []);
              r7[1] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 241:
              handler = 269;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 260:
              handler = 269;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 269:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 280:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 303; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 303:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 315:
              handler = -1;
              throw r0;
            case 317:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F32456 · ?anon_0_
  function make32456(env) {
    return H.capture(function fn32456() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 343; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 306; continue; }
              handler = 295;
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
              handler = 295;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 295;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 295;
              r5 = 1;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 267; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r7 = env.p;
              r7 = r7.p;
              r12 = r7[0];
              r10 = r7[1];
              r7 = r10[10];
              r11 = void 0;
              r7 = Reflect.apply(r12, r11, [r7]);
              r7 = r7.clearAllCatalogs;
              r13 = Reflect.apply(r7, r11, []);
              r7 = [];
              r7[0] = r13;
              r13 = r10[11];
              r13 = Reflect.apply(r12, r11, [r13]);
              r13 = r13.clearModelMetaCache;
              r13 = Reflect.apply(r13, r11, []);
              r7[1] = r13;
              r10 = r10[12];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.clearAllAiCommitCatalogs;
              r10 = Reflect.apply(r10, r11, []);
              r7[2] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 267:
              handler = 295;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 286:
              handler = 295;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 295:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 306:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 341; continue; }
              if (r3 === r4) { block = 329; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 329:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 341:
              handler = -1;
              throw r0;
            case 343:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F32457 · ?anon_0_
  function make32457(env) {
    return H.capture(function fn32457() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 475; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 438; continue; }
              handler = 427;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 292; continue; }
              r5 = 1;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 264; continue; }
              r7 = r1[0];
              r5 = r1[1];
              r7[0] = r0;
              r10 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r5 = r5.p;
              r13 = r5[0];
              r11 = r5[1];
              r12 = r11[15];
              r11 = void 0;
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r12.pickedImageCacheBytes;
              r13 = H.globalValue("Date");
              r10 = r13.now;
              r10 = Reflect.apply(r10, r13, []);
              r7 = r7[0];
              r10 = Reflect.apply(r12, r11, [r10, r7]);
              r7 = [];
              r7[0] = r10;
              r12 = r5[0];
              r10 = r5[1];
              r10 = r10[16];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.updateResidueBytes;
              r10 = Reflect.apply(r10, r11, []);
              r7[1] = r10;
              r12 = r5[0];
              r10 = r5[1];
              r10 = r10[17];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.sessionLogCacheBytes;
              r10 = Reflect.apply(r10, r11, []);
              r7[2] = r10;
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = r8.then;
              r5 = r5[4];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 264:
              handler = 427;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 283:
              handler = 427;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 292:
              handler = 427;
              r5 = 1;
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 399; continue; }
              r8 = env.p;
              r1[1] = r8;
              r9 = H.scope(null);
              r1[0] = r9;
              r7 = void 0;
              r9[0] = r7;
              r8 = r8.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r8 = Reflect.apply(r9, r7, [r8]);
              r8 = r8.referencedOutboxImagePaths;
              r9 = Reflect.apply(r8, r7, []);
              r8 = r9.catch;
              r7 = make36854(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 399:
              handler = 427;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 418:
              handler = 427;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 427:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 438:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 473; continue; }
              if (r3 === r4) { block = 461; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 461:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 473:
              handler = -1;
              throw r0;
            case 475:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32458 · ?anon_0_
  function make32458(env) {
    return H.capture(function fn32458() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 528; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 491; continue; }
              handler = 480;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 345; continue; }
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
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 480;
              if (r3 === r5) { block = 336; continue; }
              if (r3 === r4) { block = 317; continue; }
              r7 = r1[0];
              r10 = r1[1];
              r7[0] = r0;
              r12 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r10 = r10.p;
              r14 = r10[0];
              r11 = r10[1];
              r13 = r11[15];
              r11 = void 0;
              r13 = Reflect.apply(r14, r11, [r13]);
              r13 = r13.clearPickedImageCaches;
              r14 = H.globalValue("Date");
              r12 = r14.now;
              r12 = Reflect.apply(r12, r14, []);
              r7 = r7[0];
              r12 = Reflect.apply(r13, r11, [r12, r7]);
              r7 = [];
              r7[0] = r12;
              r13 = r10[0];
              r12 = r10[1];
              r12 = r12[16];
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r12.clearUpdateResidues;
              r12 = Reflect.apply(r12, r11, []);
              r7[1] = r12;
              r12 = r10[0];
              r10 = r10[1];
              r10 = r10[17];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.clearSessionLogCaches;
              r10 = Reflect.apply(r10, r11, []);
              r7[2] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 317:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 336:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 345:
              handler = 480;
              r5 = 1;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 452; continue; }
              r8 = env.p;
              r1[1] = r8;
              r9 = H.scope(null);
              r1[0] = r9;
              r7 = void 0;
              r9[0] = r7;
              r8 = r8.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r8 = Reflect.apply(r9, r7, [r8]);
              r8 = r8.referencedOutboxImagePaths;
              r9 = Reflect.apply(r8, r7, []);
              r8 = r9.catch;
              r7 = make36855(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 452:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 471:
              handler = 480;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 480:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 491:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 526; continue; }
              if (r3 === r4) { block = 514; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 514:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 526:
              handler = -1;
              throw r0;
            case 528:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F36850
  function make36850(env) {
    return H.capture(function fn36850(arg1) {
      const get_measure = arg1.measure;
      const value = env[0];
      const value2 = Reflect.apply(get_measure, arg1, [value]);
      const get_catch = value2.catch;
      const value3 = make38363(void 0);
      return Reflect.apply(get_catch, value2, [value3]);
    }, env);
  }

  // F36851
  function make36851(env) {
    return H.capture(function fn36851(arg1, arg2) {
      const get_bytes = arg2.bytes;
      return arg1 + get_bytes;
    }, env);
  }

  // F36852
  function make36852(env) {
    return H.capture(function fn36852(arg1) {
      const get_group = arg1.group;
      const value = env[0];
      return get_group === value;
    }, env);
  }

  // F36853
  function make36853(env) {
    return H.capture(function fn36853(arg1) {
      const get_clear = arg1.clear;
      const value = env[2];
      const value2 = Reflect.apply(get_clear, arg1, [value]);
      const get_catch = value2.catch;
      const value3 = make38364(void 0);
      return Reflect.apply(get_catch, value2, [value3]);
    }, env);
  }

  // F36854
  function make36854(env) {
    return H.capture(function fn36854() {
      return [];
    }, env);
  }

  // F36855
  function make36855(env) {
    return H.capture(function fn36855() {
      return [];
    }, env);
  }

  // F38363
  function make38363(env) {
    return H.capture(function fn38363() {
      return 0;
    }, env);
  }

  // F38364
  function make38364(env) {
    return H.capture(function fn38364() {
      return void 0;
    }, env);
  }

  return make1839(void 0);
};
