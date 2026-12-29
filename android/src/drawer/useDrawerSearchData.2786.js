// Metro 2786 · useDrawerSearchData
module.exports = function(H) {
  // F2787
  function make2787(env) {
    return H.capture(function module2786(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make18311(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDrawerSearchData = make18310(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = {devices: null, workspaces: null};
      const value5 = [];
      value4.devices = value5;
      const value6 = [];
      value4.workspaces = value6;
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F18310 · useDrawerSearchData
  function make18310(env) {
    return H.capture(function useDrawerSearchData(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r4 = arg1;
              r9 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r2 = r5[0];
              r0 = r5[1];
              r1 = r0[2];
              r1 = Reflect.apply(r2, r9, [r1]);
              r3 = r1.c;
              r1 = 23;
              r3 = Reflect.apply(r3, r9, [r1]);
              r1 = r4.chrome;
              r14 = r4.deviceGroups;
              r13 = r4.singleDevice;
              r0 = r0[3];
              r0 = Reflect.apply(r2, r9, [r0]);
              r0 = r0.useT;
              r2 = Reflect.apply(r0, r9, []);
              r0 = r1.searching;
              r6 = void 0;
              if (!r0) { block = 331; continue; }
              r0 = r3[0];
              if (!(r0 === r14)) { block = 113; continue; }
              r0 = r3[1];
              block = 328; continue;
            case 113:
              handler = -1;
              r4 = globalThis;
              r4 = H.globalValue("Map");
              r7 = void 0;
              r25 = r7;
              r4 = Reflect.construct(r4, []);
              r4 = H.isObject(r4) ? r4 : r7;
              r12 = null;
              r7 = r14;
              if (!(r14 == r12)) { block = 149; continue; }
              r7 = [];
            case 149:
              handler = -1;
              r11 = r7;
              r10 = H.begin(r11);
              r8 = "";
              r7 = 1;
            case 162:
              handler = -1;
              r19 = r11;
              step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
              r20 = r10;
              if (r20 === r9) { block = 315; continue; }
              handler = 308;
              r18 = r19;
              r20 = r19.remark;
              r19 = r20 == r12;
              r21 = void 0;
              if (r19) { block = 206; continue; }
              r19 = r20.trim;
              r21 = Reflect.apply(r19, r20, []);
            case 206:
              handler = 308;
              if (r21) { block = 238; continue; }
              r19 = r18;
              r22 = r19.name;
              r20 = r22 == r12;
              r19 = void 0;
              if (r20) { block = 235; continue; }
              r20 = r22.trim;
              r19 = Reflect.apply(r20, r22, []);
            case 235:
              handler = 308;
              r21 = r19;
            case 238:
              handler = 308;
              if (r21) { block = 249; continue; }
              r19 = r18;
              r21 = r19.deviceId;
            case 249:
              handler = 308;
              r17 = r21;
              r20 = r4.set;
              r19 = r18;
              r19 = r19.deviceId;
              r19 = Reflect.apply(r20, r4, [r19, r21]);
              r20 = r14 == r12;
              r19 = void 0;
              if (r20) { block = 285; continue; }
              r19 = r14.length;
            case 285:
              handler = 308;
              if (!(r19 === r7)) { block = 303; continue; }
              r20 = r4.set;
              r19 = r17;
              r19 = Reflect.apply(r20, r4, [r8, r19]);
            case 303:
              handler = 308;
              block = 162; continue;
            case 308:
              handler = -1;
              r8 = caught;
              H.close(r10, true);
              throw r8;
            case 315:
              handler = -1;
              r8 = 0;
              r3[r8] = r14;
              r3[r7] = r4;
              r0 = r4;
            case 328:
              handler = -1;
              r6 = r0;
            case 331:
              handler = -1;
              r0 = r1.searchFilterOpen;
              if (r0) { block = 349; continue; }
              r4 = r5[2];
              block = 930; continue;
            case 349:
              handler = -1;
              r8 = H.scope(null);
              r0 = r3[2];
              if (!(r0 === r14)) { block = 392; continue; }
              r0 = r3[3];
              if (!(r0 === r13)) { block = 392; continue; }
              r11 = r3[4];
              r7 = r3[5];
              r8[0] = r7;
              r10 = r3[6];
              block = 532; continue;
            case 392:
              handler = -1;
              if (!r14) { block = 409; continue; }
              r17 = r14.length;
              r12 = 0;
              r0 = r14;
              if (r17 > r12) { block = 432; continue; }
            case 409:
              handler = -1;
              if (r13) { block = 418; continue; }
              r12 = [];
              block = 429; continue;
            case 418:
              handler = -1;
              r17 = [];
              r17[0] = r13;
              r12 = r17;
            case 429:
              handler = -1;
              r0 = r12;
            case 432:
              handler = -1;
              r12 = globalThis;
              r17 = H.globalValue("Map");
              r12 = r0.map;
              r5 = r5[3];
              r24 = Reflect.apply(r12, r0, [r5]);
              r12 = void 0;
              r25 = r12;
              r5 = Reflect.construct(r17, [r24]);
              r5 = H.isObject(r5) ? r5 : r12;
              r8[0] = r5;
              r12 = r0.map;
              r8 = make29012(r8);
              r8 = Reflect.apply(r12, r0, [r8]);
              r12 = 2;
              r3[r12] = r14;
              r12 = 3;
              r3[r12] = r13;
              r12 = 4;
              r3[r12] = r0;
              r12 = 5;
              r3[r12] = r5;
              r12 = 6;
              r3[r12] = r8;
              r11 = r0;
              r10 = r8;
              r7 = r5;
            case 532:
              handler = -1;
              r0 = r3[7];
              if (!(r0 === r11)) { block = 579; continue; }
              r5 = r3[8];
              r0 = r1.groups;
              if (!(r5 === r0)) { block = 579; continue; }
              r0 = r3[9];
              if (!(r0 === r7)) { block = 579; continue; }
              r0 = r3[10];
              if (!(r0 === r2)) { block = 579; continue; }
              r8 = r3[11];
              block = 867; continue;
            case 579:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r5 = void 0;
              r25 = r5;
              r0 = Reflect.construct(r0, []);
              r14 = H.isObject(r0) ? r0 : r5;
              r0 = [];
              r5 = r1.groups;
              r13 = r5;
              r12 = H.begin(r13);
              r5 = 1;
            case 621:
              handler = -1;
              r17 = r13;
              step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
              r18 = r12;
              if (r18 === r9) { block = 823; continue; }
              handler = 816;
              r16 = r17;
              r18 = r14.has;
              r17 = r17.key;
              r17 = Reflect.apply(r18, r14, [r17]);
              if (r17) { block = 811; continue; }
              r19 = r14.add;
              r17 = r16;
              r18 = r17.key;
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r17.deviceId;
              r17 = void 0;
              if (!r18) { block = 708; continue; }
              r19 = r7.get;
              r18 = r16;
              r18 = r18.deviceId;
              r17 = Reflect.apply(r19, r7, [r18]);
            case 708:
              handler = 816;
              r15 = r17;
              r18 = r0.push;
              r17 = {key: null, name: null, sub: null};
              r19 = r16;
              r20 = r19.key;
              r17.key = r20;
              r19 = r19.nameKey;
              r20 = r16;
              if (r19) { block = 757; continue; }
              r19 = r20.name;
              block = 768; continue;
            case 757:
              handler = 816;
              r20 = r20.nameKey;
              r19 = Reflect.apply(r2, r9, [r20]);
            case 768:
              handler = 816;
              r17.name = r19;
              r19 = r11.length;
              r20 = r19 > r5;
              r19 = void 0;
              if (!r20) { block = 797; continue; }
              r20 = r15;
              r19 = void 0;
              if (!r20) { block = 797; continue; }
              r19 = r15;
            case 797:
              handler = 816;
              r17.sub = r19;
              r17 = Reflect.apply(r18, r0, [r17]);
              block = 621; continue;
            case 811:
              handler = 816;
              block = 621; continue;
            case 816:
              handler = -1;
              r5 = caught;
              H.close(r12, true);
              throw r5;
            case 823:
              handler = -1;
              r5 = 7;
              r3[r5] = r11;
              r11 = r1.groups;
              r5 = 8;
              r3[r5] = r11;
              r5 = 9;
              r3[r5] = r7;
              r5 = 10;
              r3[r5] = r2;
              r5 = 11;
              r3[r5] = r0;
              r8 = r0;
            case 867:
              handler = -1;
              r0 = r3[12];
              if (!(r0 === r10)) { block = 889; continue; }
              r0 = r3[13];
              if (!(r0 === r8)) { block = 889; continue; }
              r0 = r3[14];
              block = 927; continue;
            case 889:
              handler = -1;
              r5 = {devices: null, workspaces: null};
              r5.devices = r10;
              r5.workspaces = r8;
              r7 = 12;
              r3[r7] = r10;
              r7 = 13;
              r3[r7] = r8;
              r7 = 14;
              r3[r7] = r5;
              r0 = r5;
            case 927:
              handler = -1;
              r4 = r0;
            case 930:
              handler = -1;
              r5 = r3[15];
              r0 = r1.searchScope;
              if (!(r5 === r0)) { block = 972; continue; }
              r5 = r3[16];
              r0 = r1.searching;
              if (!(r5 === r0)) { block = 972; continue; }
              r0 = r3[17];
              if (!(r0 === r2)) { block = 972; continue; }
              r5 = r3[18];
              block = 1090; continue;
            case 972:
              handler = -1;
              r7 = r1.searching;
              r0 = void 0;
              if (!r7) { block = 1047; continue; }
              r7 = r1.searchScope;
              r8 = r7.kind;
              r7 = "all";
              if (r8 === r7) { block = 1035; continue; }
              r8 = {name: null};
              r7 = r1.searchScope;
              r7 = r7.name;
              r8.name = r7;
              r7 = "drawer.searchScope.active";
              r7 = Reflect.apply(r2, r9, [r7, r8]);
              block = 1044; continue;
            case 1035:
              handler = -1;
              r8 = "drawer.searchCachedNote";
              r7 = Reflect.apply(r2, r9, [r8]);
            case 1044:
              handler = -1;
              r0 = r7;
            case 1047:
              handler = -1;
              r8 = r1.searchScope;
              r7 = 15;
              r3[r7] = r8;
              r7 = r1.searching;
              r1 = 16;
              r3[r1] = r7;
              r1 = 17;
              r3[r1] = r2;
              r1 = 18;
              r3[r1] = r0;
              r5 = r0;
            case 1090:
              handler = -1;
              r0 = r3[19];
              if (!(r0 === r6)) { block = 1120; continue; }
              r0 = r3[20];
              if (!(r0 === r5)) { block = 1120; continue; }
              r0 = r3[21];
              if (!(r0 === r4)) { block = 1120; continue; }
              r0 = r3[22];
              block = 1173; continue;
            case 1120:
              handler = -1;
              r1 = {deviceNames: null, scopeOptions: null, footnote: null};
              r1.deviceNames = r6;
              r1.scopeOptions = r4;
              r1.footnote = r5;
              r2 = 19;
              r3[r2] = r6;
              r2 = 20;
              r3[r2] = r5;
              r2 = 21;
              r3[r2] = r4;
              r2 = 22;
              r3[r2] = r1;
              r0 = r1;
            case 1173:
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

  // F18311 · _temp
  function make18311(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = r4.deviceId;
      r2 = [];
      r2[0] = r3;
      r7 = r4.remark;
      r0 = null;
      r1 = r7 == r0;
      r3 = void 0;
      if (!(r1)) {
        r6 = r7.trim;
        r3 = Reflect.apply(r6, r7, []);
      }
      if (!(r3)) {
        r7 = r4.name;
        r0 = r7 == r0;
        r5 = void 0;
        if (!(r0)) {
          r6 = r7.trim;
          r5 = Reflect.apply(r6, r7, []);
        }
        r3 = r5;
      }
      if (!(r3)) {
        r3 = r4.deviceId;
      }
      r2[1] = r3;
      return r2;
    }, env);
  }

  // F29012
  function make29012(env) {
    return H.capture(function fn29012(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r1 = {key: null, name: null};
      r2 = r3.deviceId;
      r1.key = r2;
      r2 = env;
      r5 = r2[0];
      r4 = r5.get;
      r2 = r3.deviceId;
      r2 = Reflect.apply(r4, r5, [r2]);
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r3.deviceId;
      }
      r1.name = r2;
      return r1;
    }, env);
  }

  return make2787(void 0);
};
