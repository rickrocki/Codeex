// Metro 1485 · clearModelVisibility
module.exports = function(H) {
  // F1486
  function make1486(env) {
    return H.capture(function module1485(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make10646(scope);
      scope[13] = make10647(scope);
      scope[14] = make10648(void 0);
      scope[15] = make10649(scope);
      scope[16] = make10651(void 0);
      scope[17] = make10652(scope);
      scope[18] = make10653(scope);
      scope[19] = make10654(scope);
      scope[20] = make10657(scope);
      scope[21] = make10658(scope);
      scope[22] = make10664(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearModelVisibility = make10662(scope);
      exports.clearModelVisibilityForDevice = make10663(scope);
      exports.getModelVisibility = make10655(scope);
      exports.hasDisabledEntries = make10661(void 0);
      exports.hydrateModelVisibility = make10656(scope);
      exports.setModelDisabled = make10660(scope);
      exports.setProviderDisabled = make10659(scope);
      exports.subscribeModelVisibility = make10650(scope);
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
      scope[4] = "@dsh/model-visibility/v1";
      const value8 = {disabledProviders: null, disabledModels: null};
      const value9 = [];
      value8.disabledProviders = value9;
      const value10 = [];
      value8.disabledModels = value10;
      scope[5] = value8;
      const global_Map = H.globalValue("Map");
      const value11 = Reflect.construct(global_Map, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[7] = value12;
      const global_Set = H.globalValue("Set");
      const value13 = Reflect.construct(global_Set, []);
      const value14 = H.isObject(value13) ? value13 : void 0;
      scope[8] = value14;
      const global_Set2 = H.globalValue("Set");
      const value15 = Reflect.construct(global_Set2, []);
      const value16 = H.isObject(value15) ? value15 : void 0;
      scope[9] = value16;
      const global_Map2 = H.globalValue("Map");
      const value17 = Reflect.construct(global_Map2, []);
      const value18 = H.isObject(value17) ? value17 : void 0;
      scope[10] = value18;
      const global_Set3 = H.globalValue("Set");
      const value19 = Reflect.construct(global_Set3, []);
      const value20 = H.isObject(value19) ? value19 : void 0;
      scope[11] = value20;
      const global_Set4 = H.globalValue("Set");
      const value21 = Reflect.construct(global_Set4, []);
      const value22 = H.isObject(value21) ? value21 : void 0;
      scope[12] = value22;
      return void 0;
    }, env);
  }

  // F10646 · storageKey
  function make10646(env) {
    return H.capture(function storageKey(arg1) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "/", value6]);
    }, env);
  }

  // F10647 · deviceKey
  function make10647(env) {
    return H.capture(function deviceKey(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      return get_identitySegment(arg1);
    }, env);
  }

  // F10648 · modelComposite
  function make10648(env) {
    return H.capture(function modelComposite(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "\u0000", arg2]);
    }, env);
  }

  // F10649 · emit
  function make10649(env) {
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

  // F10650 · subscribeModelVisibility
  function make10650(env) {
    return H.capture(function subscribeModelVisibility(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[12];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make22721(scope);
    }, env);
  }

  // F10651 · sanitizeProviders
  function make10651(env) {
    return H.capture(function sanitizeProviders(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Array");
      r3 = r4.isArray;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        r3 = [];
        return r3;
      }
      r3 = H.globalValue("Set");
      r4 = r5.filter;
      r1 = void 0;
      r2 = make22722(r1);
      r8 = Reflect.apply(r4, r5, [r2]);
      r4 = void 0;
      r9 = r4;
      r3 = Reflect.construct(r3, [r8]);
      r2 = [];
      r6 = 0;
      r7 = H.isObject(r3) ? r3 : r4;
      r8 = r2;
      r0 = H.append(r8, r7, r6);
      return r2;
    }, env);
  }

  // F10652 · sanitizeModels
  function make10652(env) {
    return H.capture(function sanitizeModels(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r8 = arg1;
              r4 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r8]);
              if (r1) { block = 39; continue; }
              r1 = [];
              return r1;
            case 39:
              handler = -1;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r14 = r1;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r1 = r8;
              r2 = H.begin(r1);
            case 70:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 291; continue; }
              handler = 284;
              r6 = r9;
              r10 = r7[0];
              r8 = r7[1];
              r8 = r8[3];
              r8 = Reflect.apply(r10, r4, [r8]);
              r8 = r8.isRecord;
              r8 = Reflect.apply(r8, r4, [r9]);
              if (!r8) { block = 279; continue; }
              r8 = r6;
              r8 = r8.provider;
              if (!(typeof r8 === "string")) { block = 279; continue; }
              r8 = r6;
              r8 = r8.model;
              if (!(typeof r8 === "string")) { block = 279; continue; }
              r8 = r6;
              r8 = r8.provider;
              if (!r8) { block = 178; continue; }
              r8 = r6;
              r8 = r8.model;
              if (r8) { block = 180; continue; }
            case 178:
              handler = 284;
              block = 70; continue;
            case 180:
              handler = 284;
              r10 = r7[14];
              r8 = r6;
              r9 = r8.provider;
              r8 = r8.model;
              r9 = Reflect.apply(r10, r4, [r9, r8]);
              r5 = r9;
              r8 = r3.has;
              r8 = Reflect.apply(r8, r3, [r9]);
              if (r8) { block = 274; continue; }
              r9 = r3.add;
              r8 = r5;
              r8 = Reflect.apply(r9, r3, [r8]);
              r9 = r0.push;
              r8 = {provider: null, model: null};
              r10 = r6;
              r11 = r10.provider;
              r8.provider = r11;
              r10 = r10.model;
              r8.model = r10;
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 70; continue;
            case 274:
              handler = 284;
              block = 70; continue;
            case 279:
              handler = 284;
              block = 70; continue;
            case 284:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 291:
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

  // F10653 · parse
  function make10653(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r1 = void 0;
              handler = 117;
              r6 = arg1;
              r0 = null;
              r5 = null;
              if (!r6) { block = 32; continue; }
              r2 = globalThis;
              r4 = H.globalValue("JSON");
              r2 = r4.parse;
              r5 = Reflect.apply(r2, r4, [r6]);
            case 32:
              handler = 117;
              r2 = env;
              r1 = r5;
              r6 = r2[0];
              r4 = r2[1];
              r4 = r4[3];
              r4 = Reflect.apply(r6, r3, [r4]);
              r4 = r4.isRecord;
              r4 = Reflect.apply(r4, r3, [r5]);
              if (r4) { block = 71; continue; }
              handler = -1;
              return r0;
            case 71:
              handler = 117;
              r0 = {disabledProviders: null, disabledModels: null};
              r5 = r2[16];
              r4 = r1.disabledProviders;
              r4 = Reflect.apply(r5, r3, [r4]);
              r0.disabledProviders = r4;
              r2 = r2[17];
              r1 = r1.disabledModels;
              r1 = Reflect.apply(r2, r3, [r1]);
              r0.disabledModels = r1;
              handler = -1;
              return r0;
            case 117:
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

  // F10654 · readMemory
  function make10654(env) {
    return H.capture(function readMemory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[7];
      r3 = r4.get;
      r5 = r2[0];
      r1 = r2[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r5, r0, [r1]);
      r5 = r1.identitySegment;
      r1 = arg1;
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[5];
      }
      return r1;
    }, env);
  }

  // F10655 · getModelVisibility
  function make10655(env) {
    return H.capture(function getModelVisibility(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[7];
      r3 = r4.get;
      r5 = r2[0];
      r1 = r2[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r5, r0, [r1]);
      r5 = r1.identitySegment;
      r1 = arg1;
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[5];
      }
      return r1;
    }, env);
  }

  // F10656 · hydrateModelVisibility
  function make10656(env) {
    return H.capture(function hydrateModelVisibility(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r5 = r2[0];
      r1 = r2[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = r1.identitySegment;
      r6 = Reflect.apply(r1, r0, [r4]);
      r3[1] = r6;
      r4 = r2[8];
      r1 = r4.has;
      r1 = Reflect.apply(r1, r4, [r6]);
      if (!(r1)) {
        r5 = r2[10];
        r1 = r5.get;
        r1 = Reflect.apply(r1, r5, [r6]);
        if (!(r1)) {
          r2 = r2[2];
          r4 = r2.default;
          r2 = make22723(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[2] = r2;
          r4 = r5.set;
          r4 = Reflect.apply(r4, r5, [r6, r2]);
          r5 = r2.catch;
          r4 = make22724(r0);
          r5 = Reflect.apply(r5, r2, [r4]);
          r4 = r5.finally;
          r3 = make22725(r3);
          r3 = Reflect.apply(r4, r5, [r3]);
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

  // F10657 · writeThrough
  function make10657(env) {
    return H.capture(function writeThrough(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r1 = void 0;
              handler = 78;
              r4 = arg2;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.stringify;
              r1 = Reflect.apply(r2, r3, [r4]);
              handler = -1;
              r2 = env;
              r5 = arg1;
              r3 = r2[3];
              r4 = r3.default;
              r3 = r4.setItem;
              r2 = r2[6];
              r2 = Reflect.apply(r2, r0, [r5]);
              r3 = Reflect.apply(r3, r4, [r2, r1]);
              r2 = r3.catch;
              r1 = make22726(r0);
              r1 = Reflect.apply(r2, r3, [r1]);
              return r0;
            case 78:
              handler = -1;
              r1 = caught;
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

  // F10658 · commit
  function make10658(env) {
    return H.capture(function commit(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg1;
            r3 = arg2;
            r8 = r2[0];
            r6 = r2[1];
            r5 = r6[3];
            r0 = void 0;
            r5 = Reflect.apply(r8, r0, [r5]);
            r5 = r5.identitySegment;
            r9 = Reflect.apply(r5, r0, [r4]);
            r7 = r2[11];
            r5 = r7.delete;
            r5 = Reflect.apply(r5, r7, [r9]);
            r7 = r2[9];
            r5 = r7.add;
            r5 = Reflect.apply(r5, r7, [r9]);
            r7 = r2[7];
            r5 = r7.set;
            r5 = Reflect.apply(r5, r7, [r9, r3]);
            r5 = r2[15];
            r1 = Reflect.apply(r5, r0, []);
            r7 = r2[8];
            r5 = r7.has;
            r5 = Reflect.apply(r5, r7, [r9]);
            if (r5) { block = 261; continue; }
            r5 = H.scope(env);
            r5[0] = r4;
            r6 = r6[3];
            r6 = Reflect.apply(r8, r0, [r6]);
            r6 = r6.identitySegment;
            r9 = Reflect.apply(r6, r0, [r4]);
            r5[1] = r9;
            r6 = r7.has;
            r6 = Reflect.apply(r6, r7, [r9]);
            if (r6) { block = 242; continue; }
            r7 = r2[10];
            r6 = r7.get;
            r6 = Reflect.apply(r6, r7, [r9]);
            if (r6) { block = 259; continue; }
            r6 = r2[2];
            r8 = r6.default;
            r6 = make22723(r5);
            r6 = Reflect.apply(r8, r0, [r6]);
            r8 = Reflect.apply(r6, r0, []);
            r5[2] = r8;
            r6 = r7.set;
            r6 = Reflect.apply(r6, r7, [r9, r8]);
            r7 = r8.catch;
            r6 = make22724(r0);
            r7 = Reflect.apply(r7, r8, [r6]);
            r6 = r7.finally;
            r5 = make22725(r5);
            r5 = Reflect.apply(r6, r7, [r5]);
            block = 259; continue;
          case 242:
            r5 = globalThis;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r5 = Reflect.apply(r5, r6, []);
          case 259:
            return r0;
          case 261:
            r2 = r2[20];
            r1 = Reflect.apply(r2, r0, [r4, r3]);
            return r0;
        }
      }
    }, env);
  }

  // F10659 · setProviderDisabled
  function make10659(env) {
    return H.capture(function setProviderDisabled(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(null);
      r9 = arg2;
      r4[0] = r9;
      if (!(r9)) {
        r1 = void 0;
        return r1;
      }
      r3 = env;
      r5 = arg1;
      r8 = r3[7];
      r7 = r8.get;
      r10 = r3[0];
      r6 = r3[1];
      r6 = r6[3];
      r1 = void 0;
      r6 = Reflect.apply(r10, r1, [r6]);
      r6 = r6.identitySegment;
      r6 = Reflect.apply(r6, r1, [r5]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r2 = null;
      if (!(!(r6 == r2))) {
        r6 = r3[5];
      }
      r7 = arg3;
      r10 = r6.disabledProviders;
      r8 = r10.filter;
      r4 = make22727(r4);
      r8 = Reflect.apply(r8, r10, [r4]);
      r4 = r3[21];
      r3 = {};
      r13 = r3;
      r12 = r6;
      r6 = H.spread(r13, r12);
      r6 = r8;
      if (r7) {
        r7 = [];
        r7[0] = r9;
        r11 = 1;
        r13 = r7;
        r12 = r8;
        r0 = H.append(r13, r12, r11);
        r6 = r7;
      }
      H.own(r3, "disabledProviders", r6);
      r2 = Reflect.apply(r4, r1, [r5, r3]);
      return r1;
    }, env);
  }

  // F10660 · setModelDisabled
  function make10660(env) {
    return H.capture(function setModelDisabled(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(null);
            r10 = arg2;
            r4[0] = r10;
            r9 = arg3;
            r4[1] = r9;
            if (!r10) { block = 26; continue; }
            if (r9) { block = 30; continue; }
          case 26:
            r1 = void 0;
            return r1;
          case 30:
            r3 = env;
            r5 = arg1;
            r8 = r3[7];
            r7 = r8.get;
            r11 = r3[0];
            r6 = r3[1];
            r6 = r6[3];
            r1 = void 0;
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.identitySegment;
            r6 = Reflect.apply(r6, r1, [r5]);
            r6 = Reflect.apply(r7, r8, [r6]);
            r2 = null;
            if (!(r6 == r2)) { block = 90; continue; }
            r6 = r3[5];
          case 90:
            r7 = arg4;
            r11 = r6.disabledModels;
            r8 = r11.filter;
            r4 = make22728(r4);
            r8 = Reflect.apply(r8, r11, [r4]);
            r4 = r3[21];
            r3 = {};
            r14 = r3;
            r13 = r6;
            r6 = H.spread(r14, r13);
            r6 = r8;
            if (!r7) { block = 174; continue; }
            r7 = [];
            r12 = 0;
            r14 = r7;
            r13 = r8;
            r0 = H.append(r14, r13, r12);
            r8 = {provider: null, model: null};
            r8.provider = r10;
            r8.model = r9;
            H.own(r7, r0, r8, true);
            r6 = r7;
          case 174:
            H.own(r3, "disabledModels", r6);
            r2 = Reflect.apply(r4, r1, [r5, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F10661 · hasDisabledEntries
  function make10661(env) {
    return H.capture(function hasDisabledEntries(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.disabledProviders;
      r4 = r4.length;
      r0 = 0;
      r1 = r4 > r0;
      if (!(r1)) {
        r3 = r3.disabledModels;
        r3 = r3.length;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F10662 · clearModelVisibility
  function make10662(env) {
    return H.capture(function clearModelVisibility(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      const value5 = get_identitySegment(arg1);
      const value6 = env[8];
      const get_add = value6.add;
      Reflect.apply(get_add, value6, [value5]);
      const value7 = env[9];
      const get_delete = value7.delete;
      Reflect.apply(get_delete, value7, [value5]);
      const value8 = env[7];
      const get_delete2 = value8.delete;
      Reflect.apply(get_delete2, value8, [value5]);
      const value9 = env[15];
      value9();
      const value10 = value2[3];
      const value11 = value(value10);
      const get_removeByKey = value11.removeByKey;
      const value12 = env[4];
      const value13 = value2[3];
      const value14 = value(value13);
      const get_identitySegment2 = value14.identitySegment;
      const value15 = get_identitySegment2(arg1);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value16 = Reflect.apply(get_concat, "", [value12, "/", value15]);
      const value17 = get_removeByKey(value16);
      const get_catch = value17.catch;
      const value18 = make22729(void 0);
      return Reflect.apply(get_catch, value17, [value18]);
    }, env);
  }

  // F10663 · clearModelVisibilityForDevice
  function make10663(env) {
    return H.capture(function clearModelVisibilityForDevice(arg1) {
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

  // F10664 · _clearModelVisibilityForDevice
  function make10664(env) {
    return H.capture(function _clearModelVisibilityForDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22730(r4);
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

  // F22721
  function make22721(env) {
    return H.capture(function fn22721() {
      const get_p = env.p;
      const value = get_p[12];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F22722
  function make22722(env) {
    return H.capture(function fn22722(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F22723
  function make22723(env) {
    return H.capture(function fn22723() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make31761(scope));
    }, env);
  }

  // F22724
  function make22724(env) {
    return H.capture(function fn22724() {
      return void 0;
    }, env);
  }

  // F22725
  function make22725(env) {
    return H.capture(function fn22725() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[10];
      r4 = r3.get;
      r2 = r1[1];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[2];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22726
  function make22726(env) {
    return H.capture(function fn22726() {
      return void 0;
    }, env);
  }

  // F22727
  function make22727(env) {
    return H.capture(function fn22727(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F22728
  function make22728(env) {
    return H.capture(function fn22728(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.provider;
      r4 = r2[0];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.model;
        r2 = r2[1];
        r0 = r3 === r2;
      }
      r0 = !r0;
      return r0;
    }, env);
  }

  // F22729
  function make22729(env) {
    return H.capture(function fn22729() {
      return void 0;
    }, env);
  }

  // F22730
  function make22730(env) {
    return H.capture(function fn22730(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31762(scope));
    }, env);
  }

  // F31761 · ?anon_0_
  function make31761(env) {
    return H.capture(function fn31761() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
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
              if (r0 === r4) { block = 1433; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 4;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = null;
              r11 = r14.p;
              r10 = globalThis;
              r9 = true;
              r8 = false;
              if (r17 === r7) { block = 1399; continue; }
            case 64:
              handler = 1338;
              r2 = r4;
              r1[11] = r4;
              r17 = r1[10];
              if (r15 === r17) { block = 1170; continue; }
              if (r5 === r17) { block = 197; continue; }
              if (r4 === r17) { block = 134; continue; }
              if (r7 === r17) { block = 114; continue; }
              r17 = r1[9];
              r6 = r17;
              r1[8] = r15;
              r18 = r1[2];
              H.close(r18, true);
              throw r17;
            case 114:
              handler = 1338;
              r17 = r1[9];
              r6 = r17;
              r1[8] = r15;
              r18 = r1[0];
              H.close(r18, true);
              throw r17;
            case 134:
              handler = 1338;
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 165; continue; }
              r17 = r1[5];
              r18 = r1[6];
              r17 = Reflect.apply(r17, r13, [r0]);
              r18[0] = r17;
              r1[8] = r15;
              block = 201; continue;
            case 165:
              handler = 1338;
              r1[8] = r15;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 188:
              handler = 1338;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 197:
              handler = 1338;
              r1[8] = r15;
            case 201:
              handler = 1338;
              r17 = r1[7];
              r18 = r17.p;
              r19 = r18[11];
              r18 = r19.has;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 1151; continue; }
              r17 = r1[6];
              r18 = r1[7];
              r19 = r18.p;
              r20 = r19[8];
              r19 = r20.add;
              r18 = r18[1];
              r18 = Reflect.apply(r19, r20, [r18]);
              r17 = r17[0];
              if (r17) { block = 410; continue; }
              r17 = r1[7];
              r18 = r17.p;
              r19 = r18[9];
              r18 = r19.has;
              r17 = r17[1];
              r18 = Reflect.apply(r18, r19, [r17]);
              r17 = r1[7];
              r20 = r17.p;
              if (r18) { block = 364; continue; }
              r21 = r20[7];
              r19 = r21.has;
              r18 = r17[1];
              r18 = Reflect.apply(r19, r21, [r18]);
              if (r18) { block = 391; continue; }
              r19 = r1[7];
              r18 = r19.p;
              r22 = r18[7];
              r21 = r22.set;
              r19 = r19[1];
              r18 = r18[5];
              r18 = Reflect.apply(r21, r22, [r19, r18]);
              block = 391; continue;
            case 364:
              handler = 1338;
              r19 = r20[20];
              r18 = r17[0];
              r20 = r20[19];
              r17 = r17[0];
              r17 = Reflect.apply(r20, r13, [r17]);
              r17 = Reflect.apply(r19, r13, [r18, r17]);
            case 391:
              handler = 1338;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 410:
              handler = 1338;
              r17 = r1[6];
              r18 = r1[7];
              r19 = r18.p;
              r19 = r19[19];
              r18 = r18[0];
              r18 = Reflect.apply(r19, r13, [r18]);
              r17[1] = r18;
              r20 = H.globalValue("Set");
              r18 = r17[1];
              r25 = r18.disabledProviders;
              r19 = void 0;
              r26 = r19;
              r18 = Reflect.construct(r20, [r25]);
              r18 = H.isObject(r18) ? r18 : r19;
              r17[2] = r18;
              r17[3] = r8;
              r17 = r17[0];
              r17 = r17.disabledProviders;
              r1[1] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[1] = r18;
              r1[0] = r17;
            case 506:
              handler = 1338;
              r18 = r1[1];
              r17 = r1[0];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[0] = r17;
              if (r17 === r13) { block = 597; continue; }
              r17 = r1[6];
              r1[8] = r4;
              r17[4] = r18;
              r19 = r17[2];
              r18 = r19.has;
              r17 = r17[4];
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 591; continue; }
              r17 = r1[6];
              r20 = r17[2];
              r19 = r20.add;
              r18 = r17[4];
              r18 = Reflect.apply(r19, r20, [r18]);
              r17[3] = r9;
              r1[8] = r15;
              block = 506; continue;
            case 591:
              handler = 1338;
              r1[8] = r15;
              block = 506; continue;
            case 597:
              handler = 1338;
              r17 = r1[6];
              r20 = H.globalValue("Set");
              r18 = r17[1];
              r21 = r18.disabledModels;
              r19 = r21.map;
              r18 = make36551(r13);
              r25 = Reflect.apply(r19, r21, [r18]);
              r19 = void 0;
              r26 = r19;
              r18 = Reflect.construct(r20, [r25]);
              r18 = H.isObject(r18) ? r18 : r19;
              r17[5] = r18;
              r18 = r17[1];
              r18 = r18.disabledModels;
              r17[6] = r18;
              r17 = r17[0];
              r17 = r17.disabledModels;
              r1[3] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[3] = r18;
              r1[2] = r17;
            case 693:
              handler = 1338;
              r18 = r1[3];
              r17 = r1[2];
              step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
              r1[2] = r17;
              if (r17 === r13) { block = 914; continue; }
              r17 = r1[6];
              r18 = r1[7];
              r1[8] = r7;
              r17[7] = r19;
              r18 = r18.p;
              r20 = r18[14];
              r18 = r17[7];
              r19 = r18.provider;
              r18 = r17[7];
              r18 = r18.model;
              r18 = Reflect.apply(r20, r13, [r19, r18]);
              r17[8] = r18;
              r19 = r17[5];
              r18 = r19.has;
              r17 = r17[8];
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 905; continue; }
              r17 = r1[6];
              r20 = r17[5];
              r19 = r20.add;
              r18 = r17[8];
              r18 = Reflect.apply(r19, r20, [r18]);
              r18 = r17[6];
              r17 = r17[1];
              r17 = r17.disabledModels;
              if (!(r18 === r17)) { block = 870; continue; }
              r18 = r1[6];
              r1[4] = r15;
              r17 = r18[1];
              r24 = r17.disabledModels;
              r17 = [];
              r23 = r1[4];
              r25 = r17;
              r19 = H.append(r25, r24, r23);
              r1[4] = r19;
              r18[6] = r17;
            case 870:
              handler = 1338;
              r17 = r1[6];
              r20 = r17[6];
              r19 = r20.push;
              r18 = r17[7];
              r18 = Reflect.apply(r19, r20, [r18]);
              r17[3] = r9;
              r1[8] = r15;
              block = 693; continue;
            case 905:
              handler = 1338;
              r1[8] = r15;
              block = 693; continue;
            case 914:
              handler = 1338;
              r17 = r1[6];
              r17 = r17[3];
              if (r17) { block = 973; continue; }
              r17 = r1[7];
              r18 = r17.p;
              r19 = r18[7];
              r18 = r19.has;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r19, [r17]);
              if (!r17) { block = 973; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 973:
              handler = 1338;
              r17 = r1[6];
              r18 = r17[3];
              if (r18) { block = 996; continue; }
              r18 = r17[1];
              r20 = r18.disabledProviders;
              block = 1016; continue;
            case 996:
              handler = 1338;
              r24 = r17[2];
              r17 = [];
              r25 = r17;
              r23 = 0;
              r18 = H.append(r25, r24, r23);
              r20 = r17;
            case 1016:
              handler = 1338;
              r18 = {disabledProviders: null, disabledModels: null};
              r19 = r1[6];
              r17 = r1[7];
              r18.disabledProviders = r20;
              r20 = r19[6];
              r18.disabledModels = r20;
              r19[9] = r18;
              r18 = r17.p;
              r22 = r18[7];
              r21 = r22.set;
              r20 = r17[1];
              r19 = r19[9];
              r19 = Reflect.apply(r21, r22, [r20, r19]);
              r19 = r18[15];
              r19 = Reflect.apply(r19, r13, []);
              r19 = r18[9];
              r18 = r19.has;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r19, [r17]);
              if (!r17) { block = 1132; continue; }
              r17 = r1[6];
              r18 = r1[7];
              r19 = r18.p;
              r19 = r19[20];
              r18 = r18[0];
              r17 = r17[9];
              r17 = Reflect.apply(r19, r13, [r18, r17]);
            case 1132:
              handler = 1338;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1151:
              handler = 1338;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1170:
              handler = 1338;
              if (r3 === r5) { block = 1329; continue; }
              if (r3 === r4) { block = 1310; continue; }
              r1[7] = r14;
              r17 = H.scope(null);
              r1[6] = r17;
              r17[1] = r13;
              r17[2] = r13;
              r17[3] = r13;
              r17[4] = r13;
              r17[5] = r13;
              r17[6] = r13;
              r17[7] = r13;
              r17[8] = r13;
              r17[9] = r13;
              r17[0] = r12;
              r1[8] = r5;
              r17 = r11[18];
              r1[5] = r17;
              r17 = r11[3];
              r19 = r17.default;
              r18 = r19.getItem;
              r20 = r11[6];
              r17 = r14[0];
              r17 = Reflect.apply(r20, r13, [r17]);
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1310:
              handler = 1338;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1329:
              handler = 1338;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1338:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[9] = r17;
              r17 = r1[8];
              if (r15 === r17) { block = 1390; continue; }
              if (r5 === r17) { block = 1381; continue; }
              if (r4 === r17) { block = 1372; continue; }
              r1[10] = r16;
              block = 64; continue;
            case 1372:
              handler = -1;
              r1[10] = r7;
              block = 64; continue;
            case 1381:
              handler = -1;
              r1[10] = r5;
              block = 64; continue;
            case 1390:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1399:
              handler = -1;
              if (r3 === r5) { block = 1431; continue; }
              if (r3 === r4) { block = 1419; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1419:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1431:
              handler = -1;
              throw r0;
            case 1433:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31762 · ?anon_0_
  function make31762(env) {
    return H.capture(function fn31762(arg1) {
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
              if (r0 === r4) { block = 368; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 331; continue; }
              handler = 320;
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
              handler = 320;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 320;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 320;
              r5 = 1;
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 292; continue; }
              r8 = env.p;
              r10 = r1[0];
              r9 = r8[13];
              r7 = void 0;
              r12 = Reflect.apply(r9, r7, [r10]);
              r11 = r8[11];
              r9 = r11.add;
              r9 = Reflect.apply(r9, r11, [r12]);
              r11 = r8[8];
              r9 = r11.delete;
              r9 = Reflect.apply(r9, r11, [r12]);
              r11 = r8[9];
              r9 = r11.delete;
              r9 = Reflect.apply(r9, r11, [r12]);
              r11 = r8[7];
              r9 = r11.delete;
              r9 = Reflect.apply(r9, r11, [r12]);
              r9 = r8[15];
              r9 = Reflect.apply(r9, r7, []);
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[3];
              r9 = Reflect.apply(r11, r7, [r9]);
              r9 = r9.removeByKey;
              r8 = r8[6];
              r8 = Reflect.apply(r8, r7, [r10]);
              r9 = Reflect.apply(r9, r7, [r8]);
              r8 = r9.catch;
              r7 = make36552(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 292:
              handler = 320;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 311:
              handler = 320;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 320:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 331:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 354; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 354:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 366:
              handler = -1;
              throw r0;
            case 368:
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

  // F36551
  function make36551(env) {
    return H.capture(function fn36551(arg1) {
      const get_provider = arg1.provider;
      const get_model = arg1.model;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_provider, "\u0000", get_model]);
    }, env);
  }

  // F36552
  function make36552(env) {
    return H.capture(function fn36552() {
      return void 0;
    }, env);
  }

  return make1486(void 0);
};
