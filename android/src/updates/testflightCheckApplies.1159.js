// Metro 1159 · testflightCheckApplies
module.exports = function(H) {
  // F1160
  function make1160(env) {
    return H.capture(function module1159(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_testflightCheckApplies = make8859(void 0);
      scope[3] = fn_testflightCheckApplies;
      scope[4] = make8861(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.checkTestflightUpdate = make8860(scope);
      exports.testflightCheckApplies = fn_testflightCheckApplies;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      metroRequire(value5);
      return void 0;
    }, env);
  }

  // F8859 · testflightCheckApplies
  function make8859(env) {
    return H.capture(function testflightCheckApplies() {
      return false;
    }, env);
  }

  // F8860 · checkTestflightUpdate
  function make8860(env) {
    return H.capture(function checkTestflightUpdate(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F8861 · _checkTestflightUpdate
  function make8861(env) {
    return H.capture(function _checkTestflightUpdate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21620(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F21620
  function make21620(env) {
    return H.capture(function fn21620(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31210(scope));
    }, env);
  }

  // F31210 · ?anon_0_
  function make31210(env) {
    return H.capture(function fn31210(arg1) {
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
              if (r0 === r4) { block = 401; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 364; continue; }
              handler = 353;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 256; continue; }
              r5 = 1;
              if (r3 === r5) { block = 247; continue; }
              if (r3 === r4) { block = 228; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r5[1] = r0;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r10 = void 0;
              r7 = Reflect.apply(r8, r10, [r7]);
              r9 = r7.testflightUpdateDecision;
              r8 = r5[1];
              r7 = r5[0];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r5[2] = r7;
              r5 = r5[2];
              if (r5) { block = 153; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 153:
              handler = 353;
              r5 = r1[1];
              r7 = {kind: "full", versionName: null, buildNumber: null, fileSize: 0, releaseNotes: null, checksumSha256: "", downloadUrl: null, chunkManifestUrl: null, forceUpdate: false, updatePolicy: "suggested", otaId: null, releaseChannel: "beta", reason: "testflight_new_build", testflightJoinUrl: null, minNativeBuildNumber: null, assetsManifestUrl: null, assetBaseUrl: null, assetsSha256: null, assetQuerySuffix: ""};
              r8 = r5[2];
              r8 = r8.versionName;
              r7.versionName = r8;
              r8 = r5[2];
              r8 = r8.buildNumber;
              r7.buildNumber = r8;
              r5 = r5[2];
              r5 = r5.joinUrl;
              r7.testflightJoinUrl = r5;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 228:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 247:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 256:
              handler = 353;
              r5 = 1;
              if (r3 === r5) { block = 344; continue; }
              if (r3 === r4) { block = 325; continue; }
              r5 = env.p;
              r1[2] = r5;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = r1[0];
              r8[0] = r7;
              r7 = void 0;
              r8[1] = r7;
              r8[2] = r7;
              r5 = r5[3];
              r5 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 325:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 344:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 353:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 364:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 387; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 387:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 399:
              handler = -1;
              throw r0;
            case 401:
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

  return make1160(void 0);
};
