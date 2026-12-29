// Metro 1174 · appStoreCheckApplies
module.exports = function(H) {
  // F1175
  function make1175(env) {
    return H.capture(function module1174(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_appStoreCheckApplies = make8948(void 0);
      scope[7] = fn_appStoreCheckApplies;
      scope[8] = make8949(scope);
      scope[9] = make8950(scope);
      scope[10] = make8951(scope);
      scope[11] = make8952(scope);
      scope[12] = make8953(scope);
      scope[13] = make8954(void 0);
      scope[14] = make8956(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.appStoreCheckApplies = fn_appStoreCheckApplies;
      exports.checkAppStoreUpdate = make8955(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      scope[5] = "dsh.mobile.appStoreVersion.v1";
      scope[6] = 4000;
      return void 0;
    }, env);
  }

  // F8948 · appStoreCheckApplies
  function make8948(env) {
    return H.capture(function appStoreCheckApplies() {
      return false;
    }, env);
  }

  // F8949 · readBaseline
  function make8949(env) {
    return H.capture(function readBaseline() {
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

  // F8950 · _readBaseline
  function make8950(env) {
    return H.capture(function _readBaseline() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21673(r4);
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

  // F8951 · writeBaseline
  function make8951(env) {
    return H.capture(function writeBaseline(arg1) {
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

  // F8952 · _writeBaseline
  function make8952(env) {
    return H.capture(function _writeBaseline() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21674(r4);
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

  // F8953 · ownStoreVersion
  function make8953(env) {
    return H.capture(function ownStoreVersion() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              r4 = void 0;
              r1 = void 0;
              handler = 147;
              r0 = env;
              r3 = r0[3];
              r3 = r3.NativeModules;
              r5 = r3.DSHAppMeta;
              r4 = r5;
              r6 = "";
              r3 = r6;
              if (!r5) { block = 70; continue; }
              r5 = r4;
              r5 = r5.getBuildMetadata;
              r3 = r6;
              if (!(typeof r5 === "function")) { block = 70; continue; }
              r5 = r4;
              r4 = r5.getBuildMetadata;
              r3 = Reflect.apply(r4, r5, []);
            case 70:
              handler = 147;
              r1 = r3;
              if (r3) { block = 80; continue; }
              handler = -1;
              r3 = null;
              return r3;
            case 80:
              handler = 147;
              r3 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r3 = Reflect.apply(r3, r4, [r1]);
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[4];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0.normalizeStoreVersion;
              r0 = null;
              r4 = r3 == r0;
              r0 = void 0;
              if (r4) { block = 140; continue; }
              r0 = r3.appStoreVersion;
            case 140:
              handler = 147;
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 147:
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

  // F8954 · storeUpdateInfo
  function make8954(env) {
    return H.capture(function storeUpdateInfo(arg1) {
      const value = {kind: "full", versionName: null, buildNumber: null, fileSize: 0, releaseNotes: null, checksumSha256: "", downloadUrl: null, chunkManifestUrl: null, forceUpdate: false, updatePolicy: "suggested", otaId: null, reason: "app_store_new_version", minNativeBuildNumber: null, assetsManifestUrl: null, assetBaseUrl: null, assetsSha256: null, assetQuerySuffix: ""};
      const get_display = arg1.display;
      value.versionName = get_display;
      const get_display2 = arg1.display;
      value.buildNumber = get_display2;
      return value;
    }, env);
  }

  // F8955 · checkAppStoreUpdate
  function make8955(env) {
    return H.capture(function checkAppStoreUpdate(arg1) {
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

  // F8956 · _checkAppStoreUpdate
  function make8956(env) {
    return H.capture(function _checkAppStoreUpdate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21675(r4);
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

  // F21673
  function make21673(env) {
    return H.capture(function fn21673() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31249(scope));
    }, env);
  }

  // F21674
  function make21674(env) {
    return H.capture(function fn21674(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31250(scope));
    }, env);
  }

  // F21675
  function make21675(env) {
    return H.capture(function fn21675(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      scope[4] = 0;
      return H.generator(make31251(scope));
    }, env);
  }

  // F31249 · ?anon_0_
  function make31249(env) {
    return H.capture(function fn31249() {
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
              if (r0 === r4) { block = 510; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = null;
              r8 = globalThis;
              if (r6 === r7) { block = 476; continue; }
            case 53:
              handler = 448;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r12 === r6) { block = 339; continue; }
              if (r5 === r6) { block = 320; continue; }
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 288; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r13 = r6[0];
              if (r13) { block = 126; continue; }
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 126:
              handler = 448;
              r15 = H.globalValue("JSON");
              r14 = r15.parse;
              r13 = r6[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              r6[1] = r13;
              r13 = r6[1];
              r14 = r13 == r9;
              r6 = void 0;
              if (r14) { block = 169; continue; }
              r6 = r13.nativeBuild;
            case 169:
              handler = 448;
              if (!(typeof r6 === "string")) { block = 269; continue; }
              r6 = r1[0];
              r13 = r6[1];
              r14 = r13 == r9;
              r6 = void 0;
              if (r14) { block = 200; continue; }
              r6 = r13.storeVersion;
            case 200:
              handler = 448;
              if (!(typeof r6 === "string")) { block = 269; continue; }
              r6 = r1[0];
              r13 = {nativeBuild: null, storeVersion: null};
              r14 = r6[1];
              r14 = r14.nativeBuild;
              r13.nativeBuild = r14;
              r6 = r6[1];
              r6 = r6.storeVersion;
              r13.storeVersion = r6;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 269:
              handler = 448;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 288:
              handler = 448;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 311:
              handler = 448;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 320:
              handler = 448;
              r1[2] = r12;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 339:
              handler = 448;
              if (r3 === r5) { block = 439; continue; }
              if (r3 === r4) { block = 420; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r6[1] = r10;
              r1[2] = r5;
              r6 = r11[4];
              r14 = r6.default;
              r13 = r14.getItem;
              r6 = r11[5];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 420:
              handler = 448;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 439:
              handler = 448;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 448:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 467; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 467:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 476:
              handler = -1;
              if (r3 === r5) { block = 508; continue; }
              if (r3 === r4) { block = 496; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 496:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 508:
              handler = -1;
              throw r0;
            case 510:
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

  // F31250 · ?anon_0_
  function make31250(env) {
    return H.capture(function fn31250(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 311; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 277; continue; }
            case 49:
              handler = 249;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 137; continue; }
              if (r5 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[3] = r10;
              block = 118; continue;
            case 82:
              handler = 249;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 114:
              handler = 249;
              r1[3] = r10;
            case 118:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 249;
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 221; continue; }
              r15 = r1[0];
              r1[3] = r5;
              r6 = r9[4];
              r13 = r6.default;
              r12 = r13.setItem;
              r11 = r9[5];
              r14 = H.globalValue("JSON");
              r6 = r14.stringify;
              r6 = Reflect.apply(r6, r14, [r15]);
              r11 = Reflect.apply(r12, r13, [r11, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 221:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 240:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 249:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 268; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 268:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 277:
              handler = -1;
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
              r1[1] = r0;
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

  // F31251 · ?anon_0_
  function make31251(env) {
    return H.capture(function fn31251(arg1) {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1055; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = globalThis;
              r11 = 4;
              r10 = 6;
              r8 = 5;
              if (r16 === r7) { block = 1021; continue; }
            case 60:
              handler = 973;
              r2 = r4;
              r1[7] = r4;
              r16 = r1[6];
              if (r15 === r16) { block = 864; continue; }
              if (r5 === r16) { block = 832; continue; }
              if (r4 === r16) { block = 794; continue; }
              if (r7 === r16) { block = 595; continue; }
              if (r11 === r16) { block = 188; continue; }
              if (r8 === r16) { block = 146; continue; }
              if (r3 === r5) { block = 137; continue; }
              if (!(r3 === r4)) { block = 431; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 137:
              handler = 973;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 146:
              handler = 973;
              if (r3 === r5) { block = 179; continue; }
              r18 = r0;
              if (!(r3 === r4)) { block = 332; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 179:
              handler = 973;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 188:
              handler = 973;
              if (r3 === r5) { block = 586; continue; }
              if (r3 === r4) { block = 544; continue; }
              r16 = r1[1];
              r17 = r1[2];
              r16 = Reflect.apply(r16, r13, [r0]);
              r17[1] = r16;
              r1[4] = r15;
              r16 = r1[2];
              r17 = H.globalValue("clearTimeout");
              r16 = r16[3];
              r16 = Reflect.apply(r17, r13, [r16]);
              r16 = r1[2];
              r17 = r16[1];
              if (r17) { block = 268; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              return r17;
            case 268:
              handler = 973;
              r17 = r1[3];
              r17 = r17[12];
              r17 = Reflect.apply(r17, r13, []);
              r16[5] = r17;
              r16 = r16[5];
              r18 = null;
              if (r16) { block = 332; continue; }
              r16 = r1[3];
              r16 = r16[8];
              r17 = Reflect.apply(r16, r13, []);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 332:
              handler = 973;
              r16 = r1[2];
              r17 = r1[3];
              r16[6] = r18;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[4];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.appStoreUpdateDecision;
              r17 = {baseline: null, nativeBuild: null, storeVersion: null, ownStoreVersion: null};
              r19 = r16[6];
              r17.baseline = r19;
              r19 = r16[0];
              r17.nativeBuild = r19;
              r19 = r16[1];
              r17.storeVersion = r19;
              r19 = r16[5];
              r17.ownStoreVersion = r19;
              r17 = Reflect.apply(r18, r13, [r17]);
              r16[7] = r17;
              r16 = r16[7];
              r16 = r16.writeBaseline;
              if (r16) { block = 490; continue; }
            case 431:
              handler = 973;
              r16 = r1[2];
              r16 = r16[7];
              r16 = r16.remind;
              r17 = null;
              if (!r16) { block = 471; continue; }
              r16 = r1[2];
              r18 = r1[3];
              r18 = r18[13];
              r16 = r16[1];
              r17 = Reflect.apply(r18, r13, [r16]);
            case 471:
              handler = 973;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 490:
              handler = 973;
              r16 = r1[2];
              r17 = r1[3];
              r17 = r17[10];
              r16 = r16[7];
              r16 = r16.writeBaseline;
              r17 = Reflect.apply(r17, r13, [r16]);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 544:
              handler = 973;
              r1[4] = r15;
              r16 = r1[2];
              r17 = H.globalValue("clearTimeout");
              r16 = r16[3];
              r16 = Reflect.apply(r17, r13, [r16]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 586:
              handler = 973;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 595:
              handler = 973;
              if (r3 === r5) { block = 785; continue; }
              if (r3 === r4) { block = 743; continue; }
              r16 = r1[2];
              r16[4] = r0;
              r16 = r16[4];
              r16 = r16.ok;
              if (r16) { block = 667; continue; }
              r1[4] = r15;
              r16 = r1[2];
              r17 = H.globalValue("clearTimeout");
              r16 = r16[3];
              r16 = Reflect.apply(r17, r13, [r16]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 667:
              handler = 973;
              r16 = r1[2];
              r17 = r1[3];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[4];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.parseStoreVersion;
              r1[1] = r17;
              r17 = r16[4];
              r16 = r17.json;
              r17 = Reflect.apply(r16, r17, []);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 743:
              handler = 973;
              r1[4] = r15;
              r16 = r1[2];
              r17 = H.globalValue("clearTimeout");
              r16 = r16[3];
              r16 = Reflect.apply(r17, r13, [r16]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 785:
              handler = 973;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 794:
              handler = 973;
              r1[4] = r15;
              r16 = r1[2];
              r17 = H.globalValue("clearTimeout");
              r16 = r16[3];
              r16 = Reflect.apply(r17, r13, [r16]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 832:
              handler = 973;
              r17 = r1[2];
              r16 = r1[5];
              r6 = r16;
              r1[4] = r15;
              r18 = H.globalValue("clearTimeout");
              r17 = r17[3];
              r17 = Reflect.apply(r18, r13, [r17]);
              throw r16;
            case 864:
              handler = 973;
              if (r3 === r5) { block = 964; continue; }
              if (r3 === r4) { block = 945; continue; }
              r1[3] = r14;
              r16 = H.scope(null);
              r1[2] = r16;
              r17 = r1[0];
              r16[0] = r17;
              r16[1] = r13;
              r16[2] = r13;
              r16[3] = r13;
              r16[4] = r13;
              r16[5] = r13;
              r16[6] = r13;
              r16[7] = r13;
              r16 = r14[7];
              r16 = Reflect.apply(r16, r13, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 945:
              handler = 973;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 964:
              handler = 973;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 973:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[5] = r16;
              r16 = r1[4];
              if (r15 === r16) { block = 1012; continue; }
              if (r5 === r16) { block = 1003; continue; }
              r1[6] = r4;
              block = 60; continue;
            case 1003:
              handler = -1;
              r1[6] = r5;
              block = 60; continue;
            case 1012:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1021:
              handler = -1;
              if (r3 === r5) { block = 1053; continue; }
              if (r3 === r4) { block = 1041; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1041:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1053:
              handler = -1;
              throw r0;
            case 1055:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  return make1175(void 0);
};
