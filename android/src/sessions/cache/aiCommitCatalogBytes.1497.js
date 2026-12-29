// Metro 1497 · aiCommitCatalogBytes
module.exports = function(H) {
  // F1498
  function make1498(env) {
    return H.capture(function module1497(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make10797(scope);
      scope[11] = make10801(scope);
      scope[12] = make10802(scope);
      scope[13] = make10804(scope);
      scope[14] = make10806(scope);
      scope[15] = make10808(scope);
      scope[16] = make10812(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.aiCommitCatalogBytes = make10809(scope);
      exports.aiCommitModelReady = make10799(scope);
      exports.cachedAiCommitModel = make10798(scope);
      exports.clearAiCommitForDevice = make10811(scope);
      exports.clearAllAiCommitCatalogs = make10810(scope);
      exports.loadAiCommitCatalog = make10803(scope);
      exports.loadAiCommitModel = make10800(scope);
      exports.saveAiCommitCatalog = make10805(scope);
      exports.saveAiCommitModel = make10807(scope);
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
      scope[4] = "@dsh/git-ai-commit/v1";
      scope[5] = "@dsh/git-ai-commit-catalog/v1";
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[6] = value9;
      const global_Set = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[7] = value11;
      const global_Set2 = H.globalValue("Set");
      const value12 = Reflect.construct(global_Set2, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[8] = value13;
      const global_Set3 = H.globalValue("Set");
      const value14 = Reflect.construct(global_Set3, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[9] = value15;
      return void 0;
    }, env);
  }

  // F10797 · storageKey
  function make10797(env) {
    return H.capture(function storageKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r0 = env;
      r3 = r0[4];
      if (!(r4)) {
        r4 = "default";
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = "/";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r3, r1, r4]);
      return r0;
    }, env);
  }

  // F10798 · cachedAiCommitModel
  function make10798(env) {
    return H.capture(function cachedAiCommitModel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[6];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F10799 · aiCommitModelReady
  function make10799(env) {
    return H.capture(function aiCommitModelReady(arg1) {
      const value = env[7];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F10800 · loadAiCommitModel
  function make10800(env) {
    return H.capture(function loadAiCommitModel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F10801 · _loadAiCommitModel
  function make10801(env) {
    return H.capture(function _loadAiCommitModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22792(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F10802 · catalogKey
  function make10802(env) {
    return H.capture(function catalogKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r0 = env;
      r3 = r0[5];
      if (!(r4)) {
        r4 = "default";
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = "/";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r3, r1, r4]);
      return r0;
    }, env);
  }

  // F10803 · loadAiCommitCatalog
  function make10803(env) {
    return H.capture(function loadAiCommitCatalog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F10804 · _loadAiCommitCatalog
  function make10804(env) {
    return H.capture(function _loadAiCommitCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22793(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F10805 · saveAiCommitCatalog
  function make10805(env) {
    return H.capture(function saveAiCommitCatalog(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F10806 · _saveAiCommitCatalog
  function make10806(env) {
    return H.capture(function _saveAiCommitCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22794(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F10807 · saveAiCommitModel
  function make10807(env) {
    return H.capture(function saveAiCommitModel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F10808 · _saveAiCommitModel
  function make10808(env) {
    return H.capture(function _saveAiCommitModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22795(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F10809 · aiCommitCatalogBytes
  function make10809(env) {
    return H.capture(function aiCommitCatalogBytes() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_bytesByPrefix = value4.bytesByPrefix;
      const value5 = env[5];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value6 = Reflect.apply(get_concat, "", [value5, "/"]);
      return get_bytesByPrefix(value6);
    }, env);
  }

  // F10810 · clearAllAiCommitCatalogs
  function make10810(env) {
    return H.capture(function clearAllAiCommitCatalogs() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_removeByPrefix = value4.removeByPrefix;
      const value5 = env[5];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value6 = Reflect.apply(get_concat, "", [value5, "/"]);
      return get_removeByPrefix(value6);
    }, env);
  }

  // F10811 · clearAiCommitForDevice
  function make10811(env) {
    return H.capture(function clearAiCommitForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F10812 · _clearAiCommitForDevice
  function make10812(env) {
    return H.capture(function _clearAiCommitForDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22796(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F22792
  function make22792(env) {
    return H.capture(function fn22792(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31792(scope));
    }, env);
  }

  // F22793
  function make22793(env) {
    return H.capture(function fn22793(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make31793(scope));
    }, env);
  }

  // F22794
  function make22794(env) {
    return H.capture(function fn22794(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      scope[4] = 0;
      return H.generator(make31794(scope));
    }, env);
  }

  // F22795
  function make22795(env) {
    return H.capture(function fn22795(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      scope[4] = 0;
      return H.generator(make31795(scope));
    }, env);
  }

  // F22796
  function make22796(env) {
    return H.capture(function fn22796(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31796(scope));
    }, env);
  }

  // F31792 · ?anon_0_
  function make31792(env) {
    return H.capture(function fn31792(arg1) {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 756; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = null;
              r10 = void 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 722; continue; }
            case 53:
              handler = 694;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 489; continue; }
              if (r5 === r6) { block = 309; continue; }
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 277; continue; }
              r6 = r1[1];
              r6[2] = r0;
              r14 = r6[2];
              r13 = null;
              if (!r14) { block = 129; continue; }
              r15 = H.globalValue("JSON");
              r14 = r15.parse;
              r6 = r6[2];
              r13 = Reflect.apply(r14, r15, [r6]);
            case 129:
              handler = 694;
              r6 = r1[1];
              r6[3] = r13;
              r14 = r6[3];
              r13 = null;
              if (!r14) { block = 263; continue; }
              r6 = r6[3];
              r6 = r6.provider;
              r13 = null;
              if (!(typeof r6 === "string")) { block = 263; continue; }
              r6 = r1[1];
              r6 = r6[3];
              r6 = r6.provider;
              r13 = null;
              if (!r6) { block = 263; continue; }
              r6 = r1[1];
              r6 = r6[3];
              r6 = r6.model;
              r13 = null;
              if (!(typeof r6 === "string")) { block = 263; continue; }
              r6 = r1[1];
              r6 = r6[3];
              r6 = r6.model;
              r13 = null;
              if (!r6) { block = 263; continue; }
              r14 = r1[1];
              r6 = {provider: null, model: null};
              r15 = r14[3];
              r15 = r15.provider;
              r6.provider = r15;
              r14 = r14[3];
              r14 = r14.model;
              r6.model = r14;
              r13 = r6;
            case 263:
              handler = 694;
              r6 = r1[1];
              r6[1] = r13;
              r1[3] = r12;
              block = 324; continue;
            case 277:
              handler = 694;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 300:
              handler = 694;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 309:
              handler = 694;
              r13 = r1[1];
              r1[3] = r12;
              r13[1] = r11;
              r6 = r13;
            case 324:
              handler = 694;
              r13 = r1[2];
              r14 = r13[8];
              r13 = r14.has;
              r6 = r6[0];
              r14 = Reflect.apply(r13, r14, [r6]);
              r6 = r1[1];
              r13 = r1[2];
              if (r14) { block = 447; continue; }
              r16 = r13[9];
              r15 = r16.has;
              r14 = r6[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 432; continue; }
              r14 = r1[1];
              r15 = r1[2];
              r18 = r15[6];
              r17 = r18.set;
              r16 = r14[0];
              r15 = r14[1];
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r15 = r14[1];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 432:
              handler = 694;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 447:
              handler = 694;
              r14 = r13[6];
              r13 = r14.get;
              r6 = r6[0];
              r13 = Reflect.apply(r13, r14, [r6]);
              if (r13) { block = 470; continue; }
              r13 = null;
            case 470:
              handler = 694;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 489:
              handler = 694;
              if (r3 === r5) { block = 685; continue; }
              if (r3 === r4) { block = 666; continue; }
              r1[2] = r9;
              r6 = H.scope(null);
              r1[1] = r6;
              r14 = r1[0];
              r6[0] = r14;
              r6[1] = r10;
              r6[2] = r10;
              r6[3] = r10;
              r15 = r9[7];
              r13 = r15.has;
              r13 = Reflect.apply(r13, r15, [r14]);
              if (r13) { block = 628; continue; }
              r13 = r15.add;
              r13 = Reflect.apply(r13, r15, [r14]);
              r6[1] = r11;
              r1[3] = r5;
              r6 = r9[3];
              r15 = r6.default;
              r13 = r15.getItem;
              r6 = r9[10];
              r6 = Reflect.apply(r6, r10, [r14]);
              r13 = Reflect.apply(r13, r15, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 628:
              handler = 694;
              r13 = r9[6];
              r6 = r13.get;
              r13 = Reflect.apply(r6, r13, [r14]);
              if (r13) { block = 647; continue; }
              r13 = null;
            case 647:
              handler = 694;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 666:
              handler = 694;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 685:
              handler = 694;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 694:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 713; continue; }
              r1[4] = r5;
              block = 53; continue;
            case 713:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 722:
              handler = -1;
              if (r3 === r5) { block = 754; continue; }
              if (r3 === r4) { block = 742; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 742:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 754:
              handler = -1;
              throw r0;
            case 756:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F31793 · ?anon_0_
  function make31793(env) {
    return H.capture(function fn31793(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 531; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 497; continue; }
            case 51:
              handler = 469;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r12 === r6) { block = 347; continue; }
              if (r5 === r6) { block = 328; continue; }
              if (r3 === r5) { block = 319; continue; }
              if (r3 === r4) { block = 296; continue; }
              r6 = r1[1];
              r6[0] = r0;
              r13 = r6[0];
              if (r13) { block = 124; continue; }
              r1[3] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 124:
              handler = 469;
              r15 = H.globalValue("JSON");
              r14 = r15.parse;
              r13 = r6[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              r6[1] = r13;
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r6 = r6[1];
              r6 = Reflect.apply(r13, r14, [r6]);
              if (r6) { block = 190; continue; }
              r1[3] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 190:
              handler = 469;
              r6 = r1[1];
              r15 = r6[1];
              r14 = r15.filter;
              r13 = make36560(r10);
              r15 = Reflect.apply(r14, r15, [r13]);
              r14 = r15.map;
              r13 = make36561(r10);
              r15 = Reflect.apply(r14, r15, [r13]);
              r14 = r15.filter;
              r13 = make36562(r10);
              r13 = Reflect.apply(r14, r15, [r13]);
              r6[2] = r13;
              r6 = r6[2];
              r6 = r6.length;
              r6 = r6 > r12;
              r13 = null;
              if (!r6) { block = 273; continue; }
              r6 = r1[1];
              r13 = r6[2];
            case 273:
              handler = 469;
              r1[3] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 296:
              handler = 469;
              r1[3] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 319:
              handler = 469;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 328:
              handler = 469;
              r1[3] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 347:
              handler = 469;
              if (r3 === r5) { block = 460; continue; }
              if (r3 === r4) { block = 441; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r15 = r1[0];
              r6[0] = r10;
              r6[1] = r10;
              r6[2] = r10;
              r1[3] = r5;
              r6 = r11[3];
              r14 = r6.default;
              r13 = r14.getItem;
              r6 = r11[12];
              r6 = Reflect.apply(r6, r10, [r15]);
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 441:
              handler = 469;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 460:
              handler = 469;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 469:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 488; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 488:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 497:
              handler = -1;
              if (r3 === r5) { block = 529; continue; }
              if (r3 === r4) { block = 517; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 517:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 529:
              handler = -1;
              throw r0;
            case 531:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31794 · ?anon_0_
  function make31794(env) {
    return H.capture(function fn31794(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 322; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 288; continue; }
            case 51:
              handler = 260;
              r2 = r4;
              r1[2] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[4] = r11;
              block = 120; continue;
            case 84:
              handler = 260;
              r1[4] = r11;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 260;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 116:
              handler = 260;
              r1[4] = r11;
            case 120:
              handler = 260;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 260;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
              r12 = r1[0];
              r16 = r1[1];
              r1[4] = r5;
              r6 = r10[3];
              r14 = r6.default;
              r13 = r14.setItem;
              r6 = r10[12];
              r12 = Reflect.apply(r6, r9, [r12]);
              r15 = H.globalValue("JSON");
              r6 = r15.stringify;
              r6 = Reflect.apply(r6, r15, [r16]);
              r12 = Reflect.apply(r13, r14, [r12, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 232:
              handler = 260;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 251:
              handler = 260;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 260:
              handler = -1;
              r6 = caught;
              r12 = r1[4];
              if (r11 === r12) { block = 279; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 279:
              handler = -1;
              r2 = r7;
              r1[2] = r7;
              throw r6;
            case 288:
              handler = -1;
              if (r3 === r5) { block = 320; continue; }
              if (r3 === r4) { block = 308; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 308:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 320:
              handler = -1;
              throw r0;
            case 322:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F31795 · ?anon_0_
  function make31795(env) {
    return H.capture(function fn31795(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 385; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 351; continue; }
            case 51:
              handler = 323;
              r2 = r4;
              r1[2] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[4] = r11;
              block = 120; continue;
            case 84:
              handler = 323;
              r1[4] = r11;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 323;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 116:
              handler = 323;
              r1[4] = r11;
            case 120:
              handler = 323;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 323;
              if (r3 === r5) { block = 314; continue; }
              if (r3 === r4) { block = 295; continue; }
              r12 = r1[0];
              r16 = r1[1];
              r13 = r10[9];
              r6 = r13.delete;
              r6 = Reflect.apply(r6, r13, [r12]);
              r13 = r10[6];
              r6 = r13.set;
              r6 = Reflect.apply(r6, r13, [r12, r16]);
              r13 = r10[7];
              r6 = r13.add;
              r6 = Reflect.apply(r6, r13, [r12]);
              r13 = r10[8];
              r6 = r13.add;
              r6 = Reflect.apply(r6, r13, [r12]);
              r1[4] = r5;
              r6 = r10[3];
              r14 = r6.default;
              r13 = r14.setItem;
              r6 = r10[10];
              r12 = Reflect.apply(r6, r9, [r12]);
              r15 = H.globalValue("JSON");
              r6 = r15.stringify;
              r6 = Reflect.apply(r6, r15, [r16]);
              r12 = Reflect.apply(r13, r14, [r12, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 295:
              handler = 323;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 314:
              handler = 323;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 323:
              handler = -1;
              r6 = caught;
              r12 = r1[4];
              if (r11 === r12) { block = 342; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 342:
              handler = -1;
              r2 = r7;
              r1[2] = r7;
              throw r6;
            case 351:
              handler = -1;
              if (r3 === r5) { block = 383; continue; }
              if (r3 === r4) { block = 371; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 371:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 383:
              handler = -1;
              throw r0;
            case 385:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F31796 · ?anon_0_
  function make31796(env) {
    return H.capture(function fn31796(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 430; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 393; continue; }
              handler = 382;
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
              handler = 382;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 382;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 382;
              r5 = 1;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 354; continue; }
              r13 = r1[0];
              if (!r13) { block = 150; continue; }
              r7 = r13.trim;
              r7 = Reflect.apply(r7, r13, []);
              if (r7) { block = 169; continue; }
            case 150:
              handler = 382;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 169:
              handler = 382;
              r10 = env.p;
              r8 = r10[9];
              r7 = r8.add;
              r7 = Reflect.apply(r7, r8, [r13]);
              r8 = r10[6];
              r7 = r8.delete;
              r7 = Reflect.apply(r7, r8, [r13]);
              r8 = r10[7];
              r7 = r8.delete;
              r7 = Reflect.apply(r7, r8, [r13]);
              r8 = r10[8];
              r7 = r8.delete;
              r7 = Reflect.apply(r7, r8, [r13]);
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r14 = r10[0];
              r11 = r10[1];
              r7 = r11[3];
              r12 = void 0;
              r7 = Reflect.apply(r14, r12, [r7]);
              r15 = r7.removeByKey;
              r7 = r10[10];
              r7 = Reflect.apply(r7, r12, [r13]);
              r15 = Reflect.apply(r15, r12, [r7]);
              r7 = [];
              r7[0] = r15;
              r11 = r11[3];
              r11 = Reflect.apply(r14, r12, [r11]);
              r11 = r11.removeByKey;
              r10 = r10[12];
              r10 = Reflect.apply(r10, r12, [r13]);
              r10 = Reflect.apply(r11, r12, [r10]);
              r7[1] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 354:
              handler = 382;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 373:
              handler = 382;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 382:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 393:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 416; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 416:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 428:
              handler = -1;
              throw r0;
            case 430:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F36560
  function make36560(env) {
    return H.capture(function fn36560(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r3 = r2.provider;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r1 = r2.provider;
      }
      if (r1) {
        r3 = globalThis;
        r4 = H.globalValue("Array");
        r3 = r4.isArray;
        r2 = r2.models;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F36561
  function make36561(env) {
    return H.capture(function fn36561(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = {provider: null, displayName: null, models: null};
            r3 = r2.provider;
            r1.provider = r3;
            r3 = r2.displayName;
            if (!(typeof r3 === "string")) { block = 45; continue; }
            r3 = r2.displayName;
            if (r3) { block = 52; continue; }
          case 45:
            r3 = r2.provider;
            block = 58; continue;
          case 52:
            r3 = r2.displayName;
          case 58:
            r1.displayName = r3;
            r4 = r2.models;
            r3 = r4.filter;
            r0 = void 0;
            r2 = make38272(r0);
            r4 = Reflect.apply(r3, r4, [r2]);
            r3 = r4.map;
            r2 = make38273(r0);
            r2 = Reflect.apply(r3, r4, [r2]);
            r1.models = r2;
            return r1;
        }
      }
    }, env);
  }

  // F36562
  function make36562(env) {
    return H.capture(function fn36562(arg1) {
      const get_models = arg1.models;
      const get_length = get_models.length;
      return get_length > 0;
    }, env);
  }

  // F38272
  function make38272(env) {
    return H.capture(function fn38272(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      if (r1) {
        r2 = r2.id;
        r1 = typeof r2 === "string";
      }
      return r1;
    }, env);
  }

  // F38273
  function make38273(env) {
    return H.capture(function fn38273(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r0 = {id: null, name: null};
            r1 = r2.id;
            r0.id = r1;
            r1 = r2.name;
            if (!(typeof r1 === "string")) { block = 39; continue; }
            r1 = r2.name;
            if (r1) { block = 46; continue; }
          case 39:
            r1 = r2.id;
            block = 51; continue;
          case 46:
            r1 = r2.name;
          case 51:
            r0.name = r1;
            return r0;
        }
      }
    }, env);
  }

  return make1498(void 0);
};
