// Metro 1920 · buildMarketRows
module.exports = function(H) {
  // F1921
  function make1921(env) {
    return H.capture(function module1920(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make13574(void 0);
      scope[1] = make13575(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildMarketRows = make13576(scope);
      return void 0;
    }, env);
  }

  // F13574 · sortRows
  function make13574(env) {
    return H.capture(function sortRows(arg1) {
      const get_sort = arg1.sort;
      const value = make24432(void 0);
      return Reflect.apply(get_sort, arg1, [value]);
    }, env);
  }

  // F13575 · rowFromCatalog
  function make13575(env) {
    return H.capture(function rowFromCatalog(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r1 = arg1;
      r5 = arg2;
      r3 = arg3;
      r4 = arg4;
      r6 = r1.source;
      r2 = "store";
      if (!(r6 === r2)) {
        r6 = r1.pkg;
        r2 = {slug: null, name: null, description: null, author: null, versionName: null, releaseNotes: null, capabilities: null, size: null, fileCount: null, apiVersion: null, source: "plugin", catalogVersion: null, installed: null, intact: null, incompatible: null, retired: false, summary: null, pkg: null};
        r7 = r6.slug;
        r2.slug = r7;
        r7 = r6.name;
        r2.name = r7;
        r7 = r6.description;
        r2.description = r7;
        r7 = r6.author;
        r2.author = r7;
        r7 = r6.versionName;
        r2.versionName = r7;
        r7 = r6.releaseNotes;
        r2.releaseNotes = r7;
        r7 = r6.capabilities;
        r2.capabilities = r7;
        r7 = r6.size;
        r2.size = r7;
        r7 = r6.fileCount;
        r2.fileCount = r7;
        r7 = r6.apiVersion;
        r2.apiVersion = r7;
        r7 = r6.versionName;
        r2.catalogVersion = r7;
        r2.installed = r5;
        r2.intact = r3;
        r7 = r6.apiVersion;
        r0 = r7 !== r4;
        r2.incompatible = r0;
        r2.pkg = r6;
        return r2;
      }
      r2 = r1.summary;
      r1 = {slug: null, name: null, description: null, author: null, versionName: null, releaseNotes: null, capabilities: null, size: null, fileCount: null, apiVersion: null, source: "store", catalogVersion: null, installed: null, intact: null, incompatible: null, retired: false, summary: null, pkg: null};
      r6 = r2.slug;
      r1.slug = r6;
      r6 = r2.name;
      r1.name = r6;
      r6 = r2.description;
      r1.description = r6;
      r6 = r2.versionName;
      r1.versionName = r6;
      r6 = r2.releaseNotes;
      r1.releaseNotes = r6;
      r6 = [];
      r1.capabilities = r6;
      r6 = r2.size;
      r1.size = r6;
      r6 = r2.fileCount;
      r1.fileCount = r6;
      r6 = r2.apiVersion;
      r1.apiVersion = r6;
      r6 = r2.versionName;
      r1.catalogVersion = r6;
      r1.installed = r5;
      r1.intact = r3;
      r3 = r2.apiVersion;
      r0 = r3 !== r4;
      r1.incompatible = r0;
      r1.summary = r2;
      return r1;
    }, env);
  }

  // F13576 · buildMarketRows
  function make13576(env) {
    return H.capture(function buildMarketRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r8 = H.scope(env);
              r0 = arg1;
              r3 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r12 = void 0;
              r11 = void 0;
              r9 = void 0;
              r5 = r0.store;
              r6 = r0.plugin;
              r13 = r0.installed;
              r20 = r0.intact;
              r19 = r0.apiVersion;
              r8[0] = r19;
              r0 = globalThis;
              r2 = H.globalValue("Map");
              r4 = void 0;
              r35 = r4;
              r2 = Reflect.construct(r2, []);
              r18 = H.isObject(r2) ? r2 : r4;
              r2 = r5;
              r4 = H.begin(r2);
            case 86:
              handler = -1;
              r7 = r2;
              step = H.next(r4); if (step) { r15 = step.value; } else { r4 = r15 = void 0; };
              r7 = r4;
              if (r7 === r3) { block = 139; continue; }
              handler = 132;
              r14 = r18.set;
              r10 = r15.slug;
              r7 = {source: "store", summary: null, pkg: null};
              r7.summary = r15;
              r7 = Reflect.apply(r14, r18, [r10, r7]);
              block = 86; continue;
            case 132:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 139:
              handler = -1;
              r2 = H.globalValue("Map");
              r4 = void 0;
              r35 = r4;
              r2 = Reflect.construct(r2, []);
              r17 = H.isObject(r2) ? r2 : r4;
              r2 = r6;
              r4 = H.begin(r2);
            case 166:
              handler = -1;
              r7 = r2;
              step = H.next(r4); if (step) { r15 = step.value; } else { r4 = r15 = void 0; };
              r7 = r4;
              if (r7 === r3) { block = 219; continue; }
              handler = 212;
              r14 = r17.set;
              r10 = r15.slug;
              r7 = {source: "plugin", summary: null, pkg: null};
              r7.pkg = r15;
              r7 = Reflect.apply(r14, r17, [r10, r7]);
              block = 166; continue;
            case 212:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 219:
              handler = -1;
              r2 = H.globalValue("Map");
              r4 = void 0;
              r35 = r4;
              r2 = Reflect.construct(r2, []);
              r10 = H.isObject(r2) ? r2 : r4;
              r2 = r6;
              r4 = H.begin(r2);
            case 246:
              handler = -1;
              r6 = r2;
              step = H.next(r4); if (step) { r15 = step.value; } else { r4 = r15 = void 0; };
              r6 = r4;
              if (r6 === r3) { block = 299; continue; }
              handler = 292;
              r14 = r10.set;
              r7 = r15.slug;
              r6 = {source: "plugin", summary: null, pkg: null};
              r6.pkg = r15;
              r6 = Reflect.apply(r14, r10, [r7, r6]);
              block = 246; continue;
            case 292:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 299:
              handler = -1;
              r2 = r5;
              r4 = H.begin(r2);
            case 305:
              handler = -1;
              r5 = r2;
              step = H.next(r4); if (step) { r14 = step.value; } else { r4 = r14 = void 0; };
              r5 = r4;
              if (r5 === r3) { block = 358; continue; }
              handler = 351;
              r7 = r10.set;
              r6 = r14.slug;
              r5 = {source: "store", summary: null, pkg: null};
              r5.summary = r14;
              r5 = Reflect.apply(r7, r10, [r6, r5]);
              block = 305; continue;
            case 351:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 358:
              handler = -1;
              r4 = [];
              r8[1] = r4;
              r5 = H.globalValue("Object");
              r2 = r5.entries;
              r2 = Reflect.apply(r2, r5, [r13]);
              r16 = r2;
              r5 = H.begin(r16);
              r15 = true;
              r14 = ".";
              r7 = 0;
              r2 = "plugin";
              r6 = "dev";
            case 406:
              handler = -1;
              r24 = r16;
              step = H.next(r5); if (step) { r25 = step.value; } else { r5 = r25 = void 0; };
              r24 = r5;
              if (r24 === r3) { block = 781; continue; }
              handler = 774;
              r27 = r25;
              r24 = H.begin(r27);
              r25 = r27;
              step = H.next(r24); if (step) { r28 = step.value; } else { r24 = r28 = void 0; };
              r25 = r24;
              r25 = r25 === r3;
              r26 = void 0;
              if (r25) { block = 451; continue; }
              r26 = r28;
            case 451:
              handler = 774;
              r23 = r26;
              r26 = void 0;
              if (r25) { block = 484; continue; }
              step = H.next(r24); if (step) { r28 = step.value; } else { r24 = r28 = void 0; };
              r27 = r24;
              r27 = r27 === r3;
              r26 = void 0;
              r25 = r27;
              if (r27) { block = 484; continue; }
              r26 = r28;
              r25 = r27;
            case 484:
              handler = 774;
              r22 = r26;
              if (r25) { block = 493; continue; }
              H.close(r24, false);
            case 493:
              handler = 774;
              r24 = r22;
              r24 = r24.origin;
              if (r24 === r6) { block = 769; continue; }
              r24 = r22;
              r24 = r24.origin;
              r26 = r18;
              if (!(r24 === r2)) { block = 528; continue; }
              r26 = r17;
            case 528:
              handler = 774;
              r25 = r26.get;
              r24 = r23;
              r24 = Reflect.apply(r25, r26, [r24]);
              r21 = r24;
              r25 = r4.push;
              if (r24) { block = 729; continue; }
              r24 = {slug: null, name: null, description: null, author: null, versionName: null, releaseNotes: null, capabilities: null, size: null, fileCount: null, apiVersion: null, source: "local", catalogVersion: null, installed: null, intact: null, incompatible: null, retired: null, summary: null, pkg: null};
              r27 = r23;
              r24.slug = r27;
              r26 = r22;
              r28 = r26.name;
              r24.name = r28;
              r28 = r26.versionName;
              r24.versionName = r28;
              r28 = r26.capabilities;
              r24.capabilities = r28;
              r30 = r26.files;
              r29 = r30.reduce;
              r28 = make24433(r3);
              r28 = Reflect.apply(r29, r30, [r28, r7]);
              r24.size = r28;
              r28 = r26.files;
              r28 = r28.length;
              r24.fileCount = r28;
              r28 = r26.apiVersion;
              r24.apiVersion = r28;
              r24.installed = r26;
              r27 = r20[r27];
              r27 = r27 === r15;
              r24.intact = r27;
              r27 = r26.apiVersion;
              r27 = r27 !== r19;
              r24.incompatible = r27;
              r26 = r26.origin;
              r26 = r26 === r2;
              if (!r26) { block = 715; continue; }
              r28 = r23;
              r27 = r28.includes;
              r27 = Reflect.apply(r27, r28, [r14]);
              r26 = !r27;
            case 715:
              handler = 774;
              r24.retired = r26;
              r24 = Reflect.apply(r25, r4, [r24]);
              block = 406; continue;
            case 729:
              handler = 774;
              r28 = r1[1];
              r34 = r21;
              r33 = r22;
              r24 = r23;
              r24 = r20[r24];
              r32 = r24 === r15;
              r35 = void 0;
              r31 = r19;
              r24 = Reflect.apply(r28, r35, [r34, r33, r32, r31]);
              r24 = Reflect.apply(r25, r4, [r24]);
              block = 406; continue;
            case 769:
              handler = 774;
              block = 406; continue;
            case 774:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 781:
              handler = -1;
              r2 = H.globalValue("Set");
              r5 = void 0;
              r35 = r5;
              r2 = Reflect.construct(r2, []);
              r5 = H.isObject(r2) ? r2 : r5;
              r8[2] = r5;
              r2 = H.globalValue("Object");
              r0 = r2.entries;
              r13 = Reflect.apply(r0, r2, [r13]);
              r0 = r13;
              r2 = H.begin(r0);
            case 828:
              handler = -1;
              r13 = r0;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r13 = r2;
              if (r13 === r3) { block = 947; continue; }
              handler = 940;
              r16 = r14;
              r13 = H.begin(r16);
              r14 = r16;
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r14 = r13;
              r14 = r14 === r3;
              r15 = void 0;
              if (r14) { block = 870; continue; }
              r15 = r17;
            case 870:
              handler = 940;
              r12 = r15;
              r15 = void 0;
              if (r14) { block = 903; continue; }
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r16 = r13;
              r16 = r16 === r3;
              r15 = void 0;
              r14 = r16;
              if (r16) { block = 903; continue; }
              r15 = r17;
              r14 = r16;
            case 903:
              handler = 940;
              r11 = r15;
              if (r14) { block = 912; continue; }
              H.close(r13, false);
            case 912:
              handler = 940;
              r13 = r11;
              r13 = r13.origin;
              if (!(r13 === r6)) { block = 938; continue; }
              r14 = r5.add;
              r13 = r12;
              r13 = Reflect.apply(r14, r5, [r13]);
            case 938:
              handler = 940;
              block = 828; continue;
            case 940:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 947:
              handler = -1;
              r2 = [];
              r8[3] = r2;
              r6 = make24434(r8);
              r0 = r10;
              r5 = H.begin(r0);
            case 966:
              handler = -1;
              r10 = r0;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r10 = r5;
              if (r10 === r3) { block = 1074; continue; }
              handler = 1067;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r3;
              r12 = void 0;
              if (r11) { block = 1008; continue; }
              r12 = r14;
            case 1008:
              handler = 1067;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 1041; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r3;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 1041; continue; }
              r12 = r14;
              r11 = r13;
            case 1041:
              handler = 1067;
              r8[4] = r12;
              if (r11) { block = 1051; continue; }
              H.close(r10, false);
            case 1051:
              handler = 1067;
              r10 = r9;
              r10 = Reflect.apply(r6, r3, [r10]);
              if (r10 === r7) { block = 1065; continue; }
              block = 966; continue;
            case 1065:
              handler = 1067;
              block = 966; continue;
            case 1067:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 1074:
              handler = -1;
              r0 = {installed: null, available: null};
              r1 = r1[0];
              r4 = Reflect.apply(r1, r3, [r4]);
              r0.installed = r4;
              r1 = Reflect.apply(r1, r3, [r2]);
              r0.available = r1;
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

  // F24432
  function make24432(env) {
    return H.capture(function fn24432(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r4 = arg2;
      r7 = r5.slug;
      r6 = r4.slug;
      r3 = r7 < r6;
      r0 = -1;
      if (!(r3)) {
        r5 = r5.slug;
        r4 = r4.slug;
        r3 = r5 > r4;
        r1 = 0;
        if (r3) {
          r1 = 1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F24433
  function make24433(env) {
    return H.capture(function fn24433(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F24434 · _loop
  function make24434(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = H.scope(null);
      r8 = arg1;
      r5[0] = r8;
      r7 = r4[2];
      r6 = r7.has;
      r6 = Reflect.apply(r6, r7, [r8]);
      if (!(r6)) {
        r7 = r4[1];
        r6 = r7.some;
        r5 = make32731(r5);
        r5 = Reflect.apply(r6, r7, [r5]);
        if (!(r5)) {
          r6 = r4[3];
          r5 = r6.push;
          r7 = env.p;
          r8 = r7[1];
          r12 = r4[4];
          r9 = r4[0];
          r10 = false;
          r11 = null;
          r3 = void 0;
          r13 = void 0;
          r4 = Reflect.apply(r8, r13, [r12, r11, r10, r9]);
          r4 = Reflect.apply(r5, r6, [r4]);
          return r3;
        }
        r0 = 0;
        return r0;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F32731
  function make32731(env) {
    return H.capture(function fn32731(arg1) {
      const get_slug = arg1.slug;
      const value = env[0];
      return get_slug === value;
    }, env);
  }

  return make1921(void 0);
};
