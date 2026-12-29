// Metro 1484 · clearModelEffortPrefsForDevice
module.exports = function(H) {
  // F1485
  function make1485(env) {
    return H.capture(function module1484(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make10632(scope);
      scope[7] = make10633(scope);
      scope[8] = make10634(void 0);
      scope[15] = make10635(void 0);
      scope[16] = make10636(scope);
      scope[17] = make10637(scope);
      scope[18] = make10638(scope);
      scope[19] = make10640(scope);
      scope[20] = make10645(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearModelEffortPrefsForDevice = make10644(scope);
      exports.forgetModelEffort = make10642(scope);
      exports.getPreferredModelEffort = make10639(scope);
      exports.hydrateModelEffortPrefs = make10643(scope);
      exports.rememberModelEffort = make10641(scope);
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
      scope[4] = "@dsh/model-effort/v1";
      scope[5] = 256;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[9] = value9;
      const global_Set = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[10] = value11;
      const global_Set2 = H.globalValue("Set");
      const value12 = Reflect.construct(global_Set2, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[11] = value13;
      const global_Map2 = H.globalValue("Map");
      const value14 = Reflect.construct(global_Map2, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[12] = value15;
      const global_Map3 = H.globalValue("Map");
      const value16 = Reflect.construct(global_Map3, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[13] = value17;
      const global_Set3 = H.globalValue("Set");
      const value18 = Reflect.construct(global_Set3, []);
      const value19 = H.isObject(value18) ? value18 : void 0;
      scope[14] = value19;
      return void 0;
    }, env);
  }

  // F10632 · deviceKey
  function make10632(env) {
    return H.capture(function deviceKey(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      return get_identitySegment(arg1);
    }, env);
  }

  // F10633 · storageKey
  function make10633(env) {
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

  // F10634 · composite
  function make10634(env) {
    return H.capture(function composite(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "\u0000", arg2]);
    }, env);
  }

  // F10635 · sanitizeEffort
  function make10635(env) {
    return H.capture(function sanitizeEffort(arg1) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = null;
            if (r3 === r2) { block = 49; continue; }
            if (!(typeof r3 === "string")) { block = 43; continue; }
            r4 = r3.length;
            r0 = 0;
            if (!(r4 > r0)) { block = 43; continue; }
            r4 = r3.length;
            r0 = 256;
            if (r4 <= r0) { block = 47; continue; }
          case 43:
            r1 = void 0;
            return r1;
          case 47:
            return r3;
          case 49:
            return r2;
        }
      }
    }, env);
  }

  // F10636 · parse
  function make10636(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = void 0;
              r1 = void 0;
              r12 = void 0;
              r0 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              handler = 476;
              r13 = arg1;
              r3 = null;
              r4 = null;
              if (!r13) { block = 46; continue; }
              r2 = globalThis;
              r5 = H.globalValue("JSON");
              r2 = r5.parse;
              r4 = Reflect.apply(r2, r5, [r13]);
            case 46:
              handler = 476;
              r5 = env;
              r1 = r4;
              r13 = r5[0];
              r2 = r5[1];
              r2 = r2[3];
              r2 = Reflect.apply(r13, r6, [r2]);
              r2 = r2.isRecord;
              r2 = Reflect.apply(r2, r6, [r4]);
              if (!r2) { block = 112; continue; }
              r2 = globalThis;
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r4 = r1;
              r4 = r4.entries;
              r4 = Reflect.apply(r13, r14, [r4]);
              if (r4) { block = 114; continue; }
            case 112:
              handler = -1;
              return r3;
            case 114:
              handler = 476;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r19 = r3;
              r2 = Reflect.construct(r2, []);
              r12 = H.isObject(r2) ? r2 : r3;
              r0 = [];
              r1 = r1.entries;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = 512;
              r1 = 256;
            case 162:
              handler = 476;
              r13 = r4;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r13 = r2;
              if (r13 === r6) { block = 474; continue; }
              handler = 467;
              r11 = r14;
              r15 = r5[0];
              r13 = r5[1];
              r13 = r13[3];
              r13 = Reflect.apply(r15, r6, [r13]);
              r13 = r13.isRecord;
              r13 = Reflect.apply(r13, r6, [r14]);
              if (r13) { block = 215; continue; }
              block = 162; continue;
            case 215:
              handler = 467;
              r14 = r11;
              r13 = r14.provider;
              r10 = r13;
              r9 = r14.model;
              if (!(typeof r13 === "string")) { block = 462; continue; }
              r13 = r10;
              if (!r13) { block = 462; continue; }
              r13 = r10;
              r13 = r13.length;
              if (r13 > r1) { block = 462; continue; }
              r13 = r9;
              if (!(typeof r13 === "string")) { block = 457; continue; }
              r13 = r9;
              if (!r13) { block = 457; continue; }
              r13 = r9;
              r13 = r13.length;
              if (r13 > r3) { block = 457; continue; }
              r14 = r5[15];
              r13 = r11;
              r13 = r13.effort;
              r13 = Reflect.apply(r14, r6, [r13]);
              r8 = r13;
              if (r13 === r6) { block = 452; continue; }
              r15 = r5[8];
              r14 = r10;
              r13 = r9;
              r15 = Reflect.apply(r15, r6, [r14, r13]);
              r7 = r15;
              r14 = r12;
              r13 = r14.has;
              r13 = Reflect.apply(r13, r14, [r15]);
              if (r13) { block = 447; continue; }
              r15 = r12;
              r14 = r15.add;
              r13 = r7;
              r13 = Reflect.apply(r14, r15, [r13]);
              r13 = r0;
              r15 = r13.push;
              r14 = {provider: null, model: null, effort: null};
              r16 = r10;
              r14.provider = r16;
              r16 = r9;
              r14.model = r16;
              r16 = r8;
              r14.effort = r16;
              r14 = Reflect.apply(r15, r13, [r14]);
              r14 = r13.length;
              r13 = r5[5];
              if (r14 >= r13) { block = 439; continue; }
              block = 162; continue;
            case 439:
              handler = 476;
              r13 = r2;
              H.close(r13, false);
              block = 474; continue;
            case 447:
              handler = 467;
              block = 162; continue;
            case 452:
              handler = 467;
              block = 162; continue;
            case 457:
              handler = 467;
              block = 162; continue;
            case 462:
              handler = 467;
              block = 162; continue;
            case 467:
              handler = 476;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 474:
              handler = -1;
              return r0;
            case 476:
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

  // F10637 · readMemory
  function make10637(env) {
    return H.capture(function readMemory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[9];
      r2 = r3.get;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r4 = r1.identitySegment;
      r1 = arg1;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = [];
      }
      return r1;
    }, env);
  }

  // F10638 · storeMemory
  function make10638(env) {
    return H.capture(function storeMemory(arg1, arg2) {
      const value = env[9];
      const get_set = value.set;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      const get_slice = arg2.slice;
      const value7 = env[5];
      const value8 = Reflect.apply(get_slice, arg2, [0, value7]);
      Reflect.apply(get_set, value, [value6, value8]);
      return void 0;
    }, env);
  }

  // F10639 · getPreferredModelEffort
  function make10639(env) {
    return H.capture(function getPreferredModelEffort(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg2;
            if (!r9) { block = 12; continue; }
            r8 = arg3;
            if (r8) { block = 16; continue; }
          case 12:
            r1 = void 0;
            return r1;
          case 16:
            r3 = env;
            r2 = H.scope(null);
            r6 = arg1;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r5 = "\u0000";
            r4 = "";
            r4 = Reflect.apply(r7, r4, [r9, r5, r8]);
            r2[0] = r4;
            r5 = r3[9];
            r4 = r5.get;
            r7 = r3[0];
            r3 = r3[1];
            r3 = r3[3];
            r0 = void 0;
            r3 = Reflect.apply(r7, r0, [r3]);
            r3 = r3.identitySegment;
            r3 = Reflect.apply(r3, r0, [r6]);
            r4 = Reflect.apply(r4, r5, [r3]);
            r1 = null;
            if (!(r4 == r1)) { block = 116; continue; }
            r4 = [];
          case 116:
            r3 = r4.find;
            r2 = make22713(r2);
            r3 = Reflect.apply(r3, r4, [r2]);
            r1 = r3 == r1;
            r2 = void 0;
            if (r1) { block = 146; continue; }
            r2 = r3.effort;
          case 146:
            return r2;
        }
      }
    }, env);
  }

  // F10640 · writeThrough
  function make10640(env) {
    return H.capture(function writeThrough(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r2 = void 0;
              handler = 111;
              r5 = arg2;
              r1 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.stringify;
              r1 = {entries: null};
              r1.entries = r5;
              r2 = Reflect.apply(r3, r4, [r1]);
              handler = -1;
              r1 = env;
              r7 = arg1;
              r3 = r1[6];
              r3 = Reflect.apply(r3, r0, [r7]);
              r4 = r1[3];
              r6 = r4.default;
              r5 = r6.setItem;
              r4 = r1[7];
              r4 = Reflect.apply(r4, r0, [r7]);
              r5 = Reflect.apply(r5, r6, [r4, r2]);
              r4 = r5.catch;
              r2 = make22714(r0);
              r2 = Reflect.apply(r4, r5, [r2]);
              r2 = r1[11];
              r1 = r2.delete;
              r1 = Reflect.apply(r1, r2, [r3]);
              return r0;
            case 111:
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

  // F10641 · rememberModelEffort
  function make10641(env) {
    return H.capture(function rememberModelEffort(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = arg2;
            if (!r16) { block = 12; continue; }
            r15 = arg3;
            if (r15) { block = 16; continue; }
          case 12:
            r1 = void 0;
            return r1;
          case 16:
            r5 = env;
            r6 = arg1;
            r11 = arg4;
            r7 = H.scope(null);
            r7[0] = r16;
            r7[1] = r15;
            r9 = r5[0];
            r4 = r5[1];
            r8 = r4[3];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r8.identitySegment;
            r10 = Reflect.apply(r8, r1, [r6]);
            r12 = r5[14];
            r8 = r12.delete;
            r8 = Reflect.apply(r8, r12, [r10]);
            r8 = {provider: null, model: null, effort: null};
            r8.provider = r16;
            r8.model = r15;
            r8.effort = r11;
            r13 = [];
            r13[0] = r8;
            r8 = r5[9];
            r12 = r8.get;
            r11 = r4[3];
            r11 = Reflect.apply(r9, r1, [r11]);
            r11 = r11.identitySegment;
            r11 = Reflect.apply(r11, r1, [r6]);
            r12 = Reflect.apply(r12, r8, [r11]);
            r3 = null;
            if (!(r12 == r3)) { block = 157; continue; }
            r12 = [];
          case 157:
            r11 = r12.filter;
            r7 = make22715(r7);
            r18 = Reflect.apply(r11, r12, [r7]);
            r17 = 1;
            r19 = r13;
            r0 = H.append(r19, r18, r17);
            r12 = r8.set;
            r7 = r4[3];
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r7.identitySegment;
            r11 = Reflect.apply(r7, r1, [r6]);
            r7 = r13.slice;
            r2 = r5[5];
            r0 = 0;
            r7 = Reflect.apply(r7, r13, [r0, r2]);
            r7 = Reflect.apply(r12, r8, [r11, r7]);
            r11 = r5[11];
            r7 = r11.add;
            r7 = Reflect.apply(r7, r11, [r10]);
            r11 = r5[12];
            r7 = r11.get;
            r12 = Reflect.apply(r7, r11, [r10]);
            if (r12 == r3) { block = 302; continue; }
            r11 = r12.delete;
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r14 = r7.concat;
            r13 = "\u0000";
            r7 = "";
            r7 = Reflect.apply(r14, r7, [r16, r13, r15]);
            r7 = Reflect.apply(r11, r12, [r7]);
          case 302:
            r11 = r5[10];
            r7 = r11.has;
            r7 = Reflect.apply(r7, r11, [r10]);
            if (r7) { block = 476; continue; }
            r7 = H.scope(env);
            r7[0] = r6;
            r10 = r4[3];
            r10 = Reflect.apply(r9, r1, [r10]);
            r10 = r10.identitySegment;
            r13 = Reflect.apply(r10, r1, [r6]);
            r7[1] = r13;
            r10 = r11.has;
            r10 = Reflect.apply(r10, r11, [r13]);
            if (r10) { block = 457; continue; }
            r11 = r5[13];
            r10 = r11.get;
            r10 = Reflect.apply(r10, r11, [r13]);
            if (r10) { block = 524; continue; }
            r10 = r5[2];
            r12 = r10.default;
            r10 = make22717(r7);
            r10 = Reflect.apply(r12, r1, [r10]);
            r12 = Reflect.apply(r10, r1, []);
            r7[2] = r12;
            r10 = r11.set;
            r10 = Reflect.apply(r10, r11, [r13, r12]);
            r11 = r12.catch;
            r10 = make22718(r1);
            r11 = Reflect.apply(r11, r12, [r10]);
            r10 = r11.finally;
            r7 = make22719(r7);
            r7 = Reflect.apply(r10, r11, [r7]);
            block = 524; continue;
          case 457:
            r7 = globalThis;
            r10 = H.globalValue("Promise");
            r7 = r10.resolve;
            r7 = Reflect.apply(r7, r10, []);
            block = 524; continue;
          case 476:
            r5 = r5[19];
            r7 = r8.get;
            r4 = r4[3];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.identitySegment;
            r4 = Reflect.apply(r4, r1, [r6]);
            r4 = Reflect.apply(r7, r8, [r4]);
            if (!(r4 == r3)) { block = 518; continue; }
            r4 = [];
          case 518:
            r3 = Reflect.apply(r5, r1, [r6, r4]);
          case 524:
            return r1;
        }
      }
    }, env);
  }

  // F10642 · forgetModelEffort
  function make10642(env) {
    return H.capture(function forgetModelEffort(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = H.scope(null);
            r6 = arg1;
            r11 = r4[0];
            r9 = r4[1];
            r7 = r9[3];
            r1 = void 0;
            r7 = Reflect.apply(r11, r1, [r7]);
            r7 = r7.identitySegment;
            r14 = Reflect.apply(r7, r1, [r6]);
            r7 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r15 = r8.concat;
            r13 = "\u0000";
            r12 = "";
            r10 = arg3;
            r8 = arg2;
            r15 = Reflect.apply(r15, r12, [r8, r13, r10]);
            r5[0] = r15;
            r13 = r4[9];
            r10 = r13.get;
            r8 = r9[3];
            r8 = Reflect.apply(r11, r1, [r8]);
            r8 = r8.identitySegment;
            r8 = Reflect.apply(r8, r1, [r6]);
            r10 = Reflect.apply(r10, r13, [r8]);
            r3 = null;
            if (!(r10 == r3)) { block = 126; continue; }
            r10 = [];
          case 126:
            r8 = r10.filter;
            r5 = make22716(r5);
            r5 = Reflect.apply(r8, r10, [r5]);
            r12 = r13.set;
            r8 = r9[3];
            r8 = Reflect.apply(r11, r1, [r8]);
            r8 = r8.identitySegment;
            r10 = Reflect.apply(r8, r1, [r6]);
            r8 = r5.slice;
            r2 = r4[5];
            r0 = 0;
            r8 = Reflect.apply(r8, r5, [r0, r2]);
            r8 = Reflect.apply(r12, r13, [r10, r8]);
            r10 = r4[11];
            r8 = r10.add;
            r8 = Reflect.apply(r8, r10, [r14]);
            r10 = r4[10];
            r8 = r10.has;
            r8 = Reflect.apply(r8, r10, [r14]);
            if (r8) { block = 440; continue; }
            r13 = r4[12];
            r8 = r13.get;
            r12 = Reflect.apply(r8, r13, [r14]);
            if (!(r12 == r3)) { block = 262; continue; }
            r8 = H.globalValue("Set");
            r16 = void 0;
            r20 = r16;
            r8 = Reflect.construct(r8, []);
            r12 = H.isObject(r8) ? r8 : r16;
          case 262:
            r8 = r12.add;
            r8 = Reflect.apply(r8, r12, [r15]);
            r8 = r13.set;
            r8 = Reflect.apply(r8, r13, [r14, r12]);
            r8 = H.scope(env);
            r8[0] = r6;
            r8[1] = r1;
            r8[2] = r1;
            r9 = r9[3];
            r9 = Reflect.apply(r11, r1, [r9]);
            r9 = r9.identitySegment;
            r12 = Reflect.apply(r9, r1, [r6]);
            r8[1] = r12;
            r9 = r10.has;
            r9 = Reflect.apply(r9, r10, [r12]);
            if (r9) { block = 423; continue; }
            r10 = r4[13];
            r9 = r10.get;
            r9 = Reflect.apply(r9, r10, [r12]);
            if (r9) { block = 438; continue; }
            r9 = r4[2];
            r11 = r9.default;
            r9 = make22717(r8);
            r9 = Reflect.apply(r11, r1, [r9]);
            r11 = Reflect.apply(r9, r1, []);
            r8[2] = r11;
            r9 = r10.set;
            r9 = Reflect.apply(r9, r10, [r12, r11]);
            r10 = r11.catch;
            r9 = make22718(r1);
            r10 = Reflect.apply(r10, r11, [r9]);
            r9 = r10.finally;
            r8 = make22719(r8);
            r8 = Reflect.apply(r9, r10, [r8]);
            block = 438; continue;
          case 423:
            r8 = H.globalValue("Promise");
            r7 = r8.resolve;
            r7 = Reflect.apply(r7, r8, []);
          case 438:
            return r1;
          case 440:
            r4 = r4[19];
            r3 = Reflect.apply(r4, r1, [r6, r5]);
            return r1;
        }
      }
    }, env);
  }

  // F10643 · hydrateModelEffortPrefs
  function make10643(env) {
    return H.capture(function hydrateModelEffortPrefs(arg1) {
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
      r4 = r2[10];
      r1 = r4.has;
      r1 = Reflect.apply(r1, r4, [r6]);
      if (!(r1)) {
        r5 = r2[13];
        r1 = r5.get;
        r1 = Reflect.apply(r1, r5, [r6]);
        if (!(r1)) {
          r2 = r2[2];
          r4 = r2.default;
          r2 = make22717(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[2] = r2;
          r4 = r5.set;
          r4 = Reflect.apply(r4, r5, [r6, r2]);
          r5 = r2.catch;
          r4 = make22718(r0);
          r5 = Reflect.apply(r5, r2, [r4]);
          r4 = r5.finally;
          r3 = make22719(r3);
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

  // F10644 · clearModelEffortPrefsForDevice
  function make10644(env) {
    return H.capture(function clearModelEffortPrefsForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F10645 · _clearModelEffortPrefsForDevice
  function make10645(env) {
    return H.capture(function _clearModelEffortPrefsForDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22720(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F22713
  function make22713(env) {
    return H.capture(function fn22713(arg1) {
      const get_provider = arg1.provider;
      const get_model = arg1.model;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value = Reflect.apply(get_concat, "", [get_provider, "\u0000", get_model]);
      const value2 = env[0];
      return value === value2;
    }, env);
  }

  // F22714
  function make22714(env) {
    return H.capture(function fn22714() {
      return void 0;
    }, env);
  }

  // F22715
  function make22715(env) {
    return H.capture(function fn22715(arg1) {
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

  // F22716
  function make22716(env) {
    return H.capture(function fn22716(arg1) {
      const get_provider = arg1.provider;
      const get_model = arg1.model;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value = Reflect.apply(get_concat, "", [get_provider, "\u0000", get_model]);
      const value2 = env[0];
      return value !== value2;
    }, env);
  }

  // F22717
  function make22717(env) {
    return H.capture(function fn22717() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make31759(scope));
    }, env);
  }

  // F22718
  function make22718(env) {
    return H.capture(function fn22718() {
      return void 0;
    }, env);
  }

  // F22719
  function make22719(env) {
    return H.capture(function fn22719() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[13];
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

  // F22720
  function make22720(env) {
    return H.capture(function fn22720(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31760(scope));
    }, env);
  }

  // F31759 · ?anon_0_
  function make31759(env) {
    return H.capture(function fn31759() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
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
              if (r0 === r4) { block = 1227; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 4;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = null;
              r9 = r12.p;
              r8 = globalThis;
              if (r15 === r7) { block = 1193; continue; }
            case 60:
              handler = 1132;
              r2 = r4;
              r1[11] = r4;
              r15 = r1[10];
              if (r13 === r15) { block = 968; continue; }
              if (r5 === r15) { block = 193; continue; }
              if (r4 === r15) { block = 130; continue; }
              if (r7 === r15) { block = 110; continue; }
              r15 = r1[9];
              r6 = r15;
              r1[8] = r13;
              r16 = r1[2];
              H.close(r16, true);
              throw r15;
            case 110:
              handler = 1132;
              r15 = r1[9];
              r6 = r15;
              r1[8] = r13;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 130:
              handler = 1132;
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 161; continue; }
              r15 = r1[5];
              r16 = r1[6];
              r15 = Reflect.apply(r15, r11, [r0]);
              r16[0] = r15;
              r1[8] = r13;
              block = 197; continue;
            case 161:
              handler = 1132;
              r1[8] = r13;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 184:
              handler = 1132;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 193:
              handler = 1132;
              r1[8] = r13;
            case 197:
              handler = 1132;
              r15 = r1[7];
              r16 = r15.p;
              r17 = r16[14];
              r16 = r17.has;
              r15 = r15[1];
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 949; continue; }
              r15 = r1[6];
              r16 = r1[7];
              r17 = r16.p;
              r20 = r17[10];
              r19 = r20.add;
              r18 = r16[1];
              r18 = Reflect.apply(r19, r20, [r18]);
              r17 = r17[17];
              r16 = r16[0];
              r16 = Reflect.apply(r17, r11, [r16]);
              r15[1] = r16;
              r15 = r15[0];
              if (r15) { block = 361; continue; }
              r15 = r1[7];
              r16 = r15.p;
              r17 = r16[11];
              r16 = r17.has;
              r15 = r15[1];
              r15 = Reflect.apply(r16, r17, [r15]);
              if (!r15) { block = 342; continue; }
              r15 = r1[6];
              r16 = r1[7];
              r17 = r16.p;
              r17 = r17[19];
              r16 = r16[0];
              r15 = r15[1];
              r15 = Reflect.apply(r17, r11, [r16, r15]);
            case 342:
              handler = 1132;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 361:
              handler = 1132;
              r15 = r1[6];
              r16 = r1[7];
              r17 = r16.p;
              r18 = r17[12];
              r17 = r18.get;
              r16 = r16[1];
              r16 = Reflect.apply(r17, r18, [r16]);
              r15[2] = r16;
              r16 = H.globalValue("Map");
              r17 = void 0;
              r24 = r17;
              r16 = Reflect.construct(r16, []);
              r16 = H.isObject(r16) ? r16 : r17;
              r15[3] = r16;
              r15 = r15[0];
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 442:
              handler = 1132;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r1[0] = r15;
              if (r15 === r11) { block = 596; continue; }
              r15 = r1[6];
              r16 = r1[7];
              r1[8] = r4;
              r15[4] = r17;
              r16 = r16.p;
              r18 = r16[8];
              r16 = r15[4];
              r17 = r16.provider;
              r16 = r15[4];
              r16 = r16.model;
              r16 = Reflect.apply(r18, r11, [r17, r16]);
              r15[5] = r16;
              r18 = r15[2];
              r16 = r18 == r10;
              r15 = void 0;
              if (r16) { block = 548; continue; }
              r16 = r1[6];
              r17 = r18.has;
              r16 = r16[5];
              r15 = Reflect.apply(r17, r18, [r16]);
            case 548:
              handler = 1132;
              if (r15) { block = 587; continue; }
              r15 = r1[6];
              r18 = r15[3];
              r17 = r18.set;
              r16 = r15[5];
              r15 = r15[4];
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r1[8] = r13;
              block = 442; continue;
            case 587:
              handler = 1132;
              r1[8] = r13;
              block = 442; continue;
            case 596:
              handler = 1132;
              r15 = r1[6];
              r16 = r15[1];
              r16 = r16.length;
              r16 = r16 > r13;
              r15[6] = r16;
              r22 = r15[1];
              r16 = [];
              r23 = r16;
              r21 = 0;
              r15 = H.append(r23, r22, r21);
              r15 = r16.reverse;
              r15 = Reflect.apply(r15, r16, []);
              r1[3] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[3] = r16;
              r1[2] = r15;
            case 662:
              handler = 1132;
              r16 = r1[3];
              r15 = r1[2];
              step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
              r1[2] = r15;
              if (r15 === r11) { block = 755; continue; }
              r15 = r1[6];
              r16 = r1[7];
              r1[8] = r7;
              r15[7] = r17;
              r18 = r15[3];
              r17 = r18.set;
              r16 = r16.p;
              r20 = r16[8];
              r16 = r15[7];
              r19 = r16.provider;
              r16 = r15[7];
              r16 = r16.model;
              r16 = Reflect.apply(r20, r11, [r19, r16]);
              r15 = r15[7];
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r1[8] = r13;
              block = 662; continue;
            case 755:
              handler = 1132;
              r15 = r1[6];
              r16 = r1[7];
              r1[4] = r13;
              r18 = r15[3];
              r17 = r18.values;
              r22 = Reflect.apply(r17, r18, []);
              r20 = [];
              r21 = r1[4];
              r23 = r20;
              r17 = H.append(r23, r22, r21);
              r1[4] = r17;
              r19 = r20.slice;
              r17 = r16.p;
              r18 = r17[5];
              r18 = Reflect.apply(r19, r20, [r13, r18]);
              r15[8] = r18;
              r18 = r17[18];
              r17 = r16[0];
              r16 = r15[8];
              r16 = Reflect.apply(r18, r11, [r17, r16]);
              r15 = r15[6];
              if (r15) { block = 900; continue; }
              r15 = r1[7];
              r16 = r15.p;
              r17 = r16[11];
              r16 = r17.has;
              r15 = r15[1];
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 900; continue; }
              r15 = r1[6];
              r16 = r15[2];
              if (!r16) { block = 930; continue; }
              r15 = r15[2];
              r15 = r15.size;
              if (!(r15 > r13)) { block = 930; continue; }
            case 900:
              handler = 1132;
              r15 = r1[6];
              r16 = r1[7];
              r17 = r16.p;
              r17 = r17[19];
              r16 = r16[0];
              r15 = r15[8];
              r15 = Reflect.apply(r17, r11, [r16, r15]);
            case 930:
              handler = 1132;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 949:
              handler = 1132;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 968:
              handler = 1132;
              if (r3 === r5) { block = 1123; continue; }
              if (r3 === r4) { block = 1104; continue; }
              r1[7] = r12;
              r15 = H.scope(null);
              r1[6] = r15;
              r15[1] = r11;
              r15[2] = r11;
              r15[3] = r11;
              r15[4] = r11;
              r15[5] = r11;
              r15[6] = r11;
              r15[7] = r11;
              r15[8] = r11;
              r15[0] = r10;
              r1[8] = r5;
              r15 = r9[16];
              r1[5] = r15;
              r15 = r9[3];
              r17 = r15.default;
              r16 = r17.getItem;
              r18 = r9[7];
              r15 = r12[0];
              r15 = Reflect.apply(r18, r11, [r15]);
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 1104:
              handler = 1132;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1123:
              handler = 1132;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1132:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[9] = r15;
              r15 = r1[8];
              if (r13 === r15) { block = 1184; continue; }
              if (r5 === r15) { block = 1175; continue; }
              if (r4 === r15) { block = 1166; continue; }
              r1[10] = r14;
              block = 60; continue;
            case 1166:
              handler = -1;
              r1[10] = r7;
              block = 60; continue;
            case 1175:
              handler = -1;
              r1[10] = r5;
              block = 60; continue;
            case 1184:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1193:
              handler = -1;
              if (r3 === r5) { block = 1225; continue; }
              if (r3 === r4) { block = 1213; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1213:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1225:
              handler = -1;
              throw r0;
            case 1227:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31760 · ?anon_0_
  function make31760(env) {
    return H.capture(function fn31760(arg1) {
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
              if (r0 === r4) { block = 374; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 337; continue; }
              handler = 326;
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
              handler = 326;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 326;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 326;
              r5 = 1;
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 298; continue; }
              r8 = env.p;
              r10 = r1[0];
              r9 = r8[6];
              r7 = void 0;
              r12 = Reflect.apply(r9, r7, [r10]);
              r11 = r8[14];
              r9 = r11.add;
              r9 = Reflect.apply(r9, r11, [r12]);
              r11 = r8[9];
              r9 = r11.delete;
              r9 = Reflect.apply(r9, r11, [r12]);
              r11 = r8[10];
              r9 = r11.delete;
              r9 = Reflect.apply(r9, r11, [r12]);
              r11 = r8[11];
              r9 = r11.delete;
              r9 = Reflect.apply(r9, r11, [r12]);
              r11 = r8[12];
              r9 = r11.delete;
              r9 = Reflect.apply(r9, r11, [r12]);
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[3];
              r9 = Reflect.apply(r11, r7, [r9]);
              r9 = r9.removeByKey;
              r8 = r8[7];
              r8 = Reflect.apply(r8, r7, [r10]);
              r9 = Reflect.apply(r9, r7, [r8]);
              r8 = r9.catch;
              r7 = make36550(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 298:
              handler = 326;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 317:
              handler = 326;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 326:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 337:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 360; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 360:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 372:
              handler = -1;
              throw r0;
            case 374:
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

  // F36550
  function make36550(env) {
    return H.capture(function fn36550() {
      return void 0;
    }, env);
  }

  return make1485(void 0);
};
