// Metro 1170 · isTrustedManifestUrl
module.exports = function(H) {
  // F1171
  function make1171(env) {
    return H.capture(function module1170(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isTrustedManifestUrl = make8908(scope);
      scope[11] = fn_isTrustedManifestUrl;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FULL_PROBE_BYTES = void 0;
      exports.FULL_PROBE_MIN_BYTES = void 0;
      exports.FULL_PROBE_TIMEOUT_MS = void 0;
      exports.FULL_ROUTE_MIN_BYTES_PER_SECOND = void 0;
      exports.GITHUB_BETA_CN_MANIFEST_URL = void 0;
      exports.GITHUB_BETA_MANIFEST_URL = void 0;
      exports.GITHUB_CN_MANIFEST_URL = void 0;
      exports.GITHUB_MANIFEST_URL = void 0;
      exports.GITHUB_MIRROR_PREFIXES = void 0;
      exports.GITHUB_OTA_TAG = void 0;
      exports.MANIFEST_TIMEOUT_MS = void 0;
      exports.PLATFORM_ORIGIN = void 0;
      exports.TESTFLIGHT_LATEST_URL = void 0;
      exports.UPDATE_ORIGINS = void 0;
      exports.fullProbeRange = make8911(scope);
      exports.githubManifestUrl = make8907(scope);
      exports.githubOtaManifestFile = make8902(void 0);
      exports.githubOtaManifestUrl = make8903(scope);
      exports.isTrustedManifestUrl = fn_isTrustedManifestUrl;
      exports.manifestUpdate = make8913(void 0);
      exports.mirroredApkUrls = make8905(scope);
      exports.otaManifestUpdate = make8916(void 0);
      exports.otaMirrorMatches = make8914(void 0);
      exports.paidManifestUrl = make8904(void 0);
      exports.parseOtaManifest = make8915(scope);
      exports.parseReleaseManifest = make8909(scope);
      exports.pickFullRoute = make8910(scope);
      exports.pickNewestManifest = make8906(void 0);
      exports.shouldProbeFullRoute = make8912(void 0);
      scope[2] = make8917(scope);
      const value2 = ["platform", "github"];
      exports.UPDATE_ORIGINS = value2;
      exports.PLATFORM_ORIGIN = "https://app.wnluo.com";
      scope[3] = "https://app.wnluo.com";
      exports.GITHUB_MANIFEST_URL = "https://github.com/WNLUO/dsh-mobile-plugin/releases/latest/download/app-release.json";
      scope[4] = "https://github.com/WNLUO/dsh-mobile-plugin/releases/latest/download/app-release.json";
      exports.GITHUB_BETA_MANIFEST_URL = "https://github.com/WNLUO/dsh-mobile-plugin/releases/latest/download/app-release-beta.json";
      scope[5] = "https://github.com/WNLUO/dsh-mobile-plugin/releases/latest/download/app-release-beta.json";
      exports.GITHUB_CN_MANIFEST_URL = "https://github.com/WNLUO/dsh-mobile-plugin/releases/latest/download/app-release-cn.json";
      scope[6] = "https://github.com/WNLUO/dsh-mobile-plugin/releases/latest/download/app-release-cn.json";
      exports.GITHUB_BETA_CN_MANIFEST_URL = "https://github.com/WNLUO/dsh-mobile-plugin/releases/latest/download/app-release-beta-cn.json";
      scope[7] = "https://github.com/WNLUO/dsh-mobile-plugin/releases/latest/download/app-release-beta-cn.json";
      exports.GITHUB_OTA_TAG = "ota";
      scope[8] = "ota";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "https://github.com/WNLUO/dsh-mobile-plugin/releases/download/", ["ota", "/testflight-latest.json"]);
      exports.TESTFLIGHT_LATEST_URL = value3;
      const value4 = ["https://gh-proxy.org", "https://cors.isteed.cc", "https://github.boki.moe", "https://gh.chjina.com"];
      exports.GITHUB_MIRROR_PREFIXES = value4;
      scope[9] = value4;
      const value5 = ["github.com", "objects.githubusercontent.com", "raw.githubusercontent.com"];
      scope[10] = value5;
      exports.MANIFEST_TIMEOUT_MS = 4500;
      exports.FULL_PROBE_BYTES = 262144;
      scope[12] = 262144;
      exports.FULL_PROBE_TIMEOUT_MS = 4000;
      exports.FULL_PROBE_MIN_BYTES = 32768;
      exports.FULL_ROUTE_MIN_BYTES_PER_SECOND = 204800;
      scope[13] = 204800;
      return void 0;
    }, env);
  }

  // F8902 · githubOtaManifestFile
  function make8902(env) {
    return H.capture(function githubOtaManifestFile(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r2 = arg2;
      r1 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r6 = r0.concat;
      r5 = ".json";
      r3 = "-r";
      r0 = arg3;
      r3 = Reflect.apply(r6, r3, [r0, r5]);
      r0 = "ios";
      if (!(r4 === r0)) {
        r0 = "harmony";
        if (!(r4 === r0)) {
          r0 = "beta";
          if (!(r2 === r0)) {
            r0 = H.globalValue("HermesInternal");
            r4 = r0.concat;
            r0 = "ota-release-cn";
            r0 = Reflect.apply(r4, r0, [r3]);
          } else {
            r4 = H.globalValue("HermesInternal");
            r5 = r4.concat;
            r4 = "ota-release-beta-cn";
            r0 = Reflect.apply(r5, r4, [r3]);
          }
          return r0;
        }
        r0 = "beta";
        if (!(r2 === r0)) {
          r0 = H.globalValue("HermesInternal");
          r4 = r0.concat;
          r0 = "ota-release-harmony-cn";
          r0 = Reflect.apply(r4, r0, [r3]);
        } else {
          r4 = H.globalValue("HermesInternal");
          r5 = r4.concat;
          r4 = "ota-release-harmony-beta-cn";
          r0 = Reflect.apply(r5, r4, [r3]);
        }
        return r0;
      }
      r0 = "beta";
      if (!(r2 === r0)) {
        r0 = H.globalValue("HermesInternal");
        r2 = r0.concat;
        r0 = "ota-release-ios-cn";
        r0 = Reflect.apply(r2, r0, [r3]);
      } else {
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "ota-release-ios-beta-cn";
        r0 = Reflect.apply(r2, r1, [r3]);
      }
      return r0;
    }, env);
  }

  // F8903 · githubOtaManifestUrl
  function make8903(env) {
    return H.capture(function githubOtaManifestUrl(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = arg2;
            r0 = env;
            r4 = r0[8];
            r0 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r7 = r1.concat;
            r6 = ".json";
            r5 = "-r";
            r1 = arg3;
            r6 = Reflect.apply(r7, r5, [r1, r6]);
            r1 = "ios";
            if (r3 === r1) { block = 187; continue; }
            r1 = "harmony";
            if (r3 === r1) { block = 126; continue; }
            r1 = "beta";
            if (r2 === r1) { block = 102; continue; }
            r1 = H.globalValue("HermesInternal");
            r3 = r1.concat;
            r1 = "ota-release-cn";
            r3 = Reflect.apply(r3, r1, [r6]);
            block = 124; continue;
          case 102:
            r1 = H.globalValue("HermesInternal");
            r5 = r1.concat;
            r1 = "ota-release-beta-cn";
            r3 = Reflect.apply(r5, r1, [r6]);
          case 124:
            block = 246; continue;
          case 126:
            r1 = "beta";
            if (r2 === r1) { block = 160; continue; }
            r1 = H.globalValue("HermesInternal");
            r5 = r1.concat;
            r1 = "ota-release-harmony-cn";
            r1 = Reflect.apply(r5, r1, [r6]);
            block = 182; continue;
          case 160:
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "ota-release-harmony-beta-cn";
            r1 = Reflect.apply(r7, r5, [r6]);
          case 182:
            r3 = r1;
            block = 246; continue;
          case 187:
            r1 = "beta";
            if (r2 === r1) { block = 221; continue; }
            r1 = H.globalValue("HermesInternal");
            r2 = r1.concat;
            r1 = "ota-release-ios-cn";
            r1 = Reflect.apply(r2, r1, [r6]);
            block = 243; continue;
          case 221:
            r2 = H.globalValue("HermesInternal");
            r5 = r2.concat;
            r2 = "ota-release-ios-beta-cn";
            r1 = Reflect.apply(r5, r2, [r6]);
          case 243:
            r3 = r1;
          case 246:
            r0 = H.globalValue("HermesInternal");
            r2 = r0.concat;
            r1 = "/";
            r0 = "https://github.com/WNLUO/dsh-mobile-plugin/releases/download/";
            r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
            return r0;
        }
      }
    }, env);
  }

  // F8904 · paidManifestUrl
  function make8904(env) {
    return H.capture(function paidManifestUrl(arg1, arg2) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\/+$", "");
      const value2 = Reflect.apply(get_replace, arg1, [value, ""]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value2, "/api/public/paid-manifest?channel=", arg2]);
    }, env);
  }

  // F8905 · mirroredApkUrls
  function make8905(env) {
    return H.capture(function mirroredApkUrls(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[9];
      const get_map = value.map;
      const value2 = make21654(scope);
      return Reflect.apply(get_map, value, [value2]);
    }, env);
  }

  // F8906 · pickNewestManifest
  function make8906(env) {
    return H.capture(function pickNewestManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r5 = void 0;
              r0 = null;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = "stable";
            case 18:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 136; continue; }
              handler = 129;
              r5 = r6;
              if (r6) { block = 40; continue; }
              block = 18; continue;
            case 40:
              handler = 129;
              r7 = r0;
              r6 = r5;
              if (r7) { block = 54; continue; }
              r0 = r6;
              block = 18; continue;
            case 54:
              handler = 129;
              r7 = r6.buildNumber;
              r6 = r0;
              r6 = r6.buildNumber;
              if (!(r7 === r6)) { block = 102; continue; }
              r6 = r0;
              r6 = r6.channel;
              if (r6 === r1) { block = 100; continue; }
              r6 = r5;
              r6 = r6.channel;
              if (!(r6 === r1)) { block = 100; continue; }
              r0 = r5;
            case 100:
              handler = 129;
              block = 18; continue;
            case 102:
              handler = 129;
              r6 = r5;
              r7 = r6.buildNumber;
              r6 = r0;
              r6 = r6.buildNumber;
              if (!(r7 > r6)) { block = 127; continue; }
              r0 = r5;
            case 127:
              handler = 129;
              block = 18; continue;
            case 129:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 136:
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

  // F8907 · githubManifestUrl
  function make8907(env) {
    return H.capture(function githubManifestUrl(arg1, arg2) {
      var r0, r1, r2, r3;
      r1 = env;
      r0 = arg2;
      r3 = "beta";
      r2 = arg1;
      if (!(r2 === r3)) {
        if (!(r0)) {
          r2 = r1[6];
        } else {
          r2 = r1[4];
        }
        return r2;
      }
      if (!(r0)) {
        r0 = r1[7];
      } else {
        r0 = r1[5];
      }
      return r0;
    }, env);
  }

  // F8908 · isTrustedManifestUrl
  function make8908(env) {
    return H.capture(function isTrustedManifestUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r5 = arguments[2];
              r2 = void 0;
              if (!(r5 === r2)) { block = 16; continue; }
              r5 = r1[3];
            case 16:
              handler = -1;
              r0 = H.scope(null);
              r3 = void 0;
              r0[0] = r2;
              handler = 210;
              r8 = arg1;
              r2 = globalThis;
              r4 = H.globalValue("URL");
              r6 = void 0;
              r9 = r6;
              r4 = Reflect.construct(r4, [r8]);
              r3 = H.isObject(r4) ? r4 : r6;
              handler = -1;
              r4 = r3;
              r6 = r4.protocol;
              r4 = "https:";
              if (!(r6 === r4)) { block = 206; continue; }
              r4 = r3;
              r4 = r4.username;
              if (r4) { block = 202; continue; }
              r4 = r3;
              r4 = r4.password;
              if (r4) { block = 202; continue; }
              r6 = arg2;
              r4 = r3.hostname;
              r3 = r4.toLowerCase;
              r3 = Reflect.apply(r3, r4, []);
              r0[0] = r3;
              r4 = "github";
              if (r6 === r4) { block = 181; continue; }
              handler = 175;
              r2 = H.globalValue("URL");
              r4 = void 0;
              r9 = r4;
              r8 = r5;
              r2 = Reflect.construct(r2, [r8]);
              r2 = H.isObject(r2) ? r2 : r4;
              r4 = r2.hostname;
              r2 = r4.toLowerCase;
              r2 = Reflect.apply(r2, r4, []);
              handler = -1;
              r2 = r3 === r2;
              return r2;
            case 175:
              handler = -1;
              r2 = caught;
              r2 = false;
              return r2;
            case 181:
              handler = -1;
              r2 = r1[10];
              r1 = r2.some;
              r0 = make21655(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 202:
              handler = -1;
              r0 = false;
              return r0;
            case 206:
              handler = -1;
              r0 = false;
              return r0;
            case 210:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F8909 · parseReleaseManifest
  function make8909(env) {
    return H.capture(function parseReleaseManifest(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r5 = env;
      r18 = arguments[2];
      r1 = void 0;
      if (!(!(r18 === r1))) {
        r18 = r5[3];
      }
      r6 = arguments[3];
      if (!(!(r6 === r1))) {
        r6 = r5[2];
      }
      r4 = arg1;
      if (r4) {
        if (!(!(typeof r4 === "object"))) {
          r7 = r4.versionName;
          r8 = "";
          r9 = r8;
          if (!(!(typeof r7 === "string"))) {
            r10 = r4.versionName;
            r7 = r10.trim;
            r9 = Reflect.apply(r7, r10, []);
          }
          r10 = new RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)$", "");
          r7 = r10.test;
          r7 = Reflect.apply(r7, r10, [r9]);
          r16 = r9;
          if (!(r7)) {
            r7 = {ok: false, reason: null};
            r9 = "svc.update.srcVersion";
            r9 = Reflect.apply(r6, r1, [r9]);
            r7.reason = r9;
            return r7;
          }
          r7 = r4.buildNumber;
          r2 = null;
          r15 = null;
          if (!(!(typeof r7 === "number"))) {
            r9 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isSafeInteger;
            r9 = Reflect.apply(r9, r10, [r7]);
            r15 = null;
            if (r9) {
              r0 = 0;
              r3 = r7 > r0;
              r15 = null;
              if (r3) {
                r15 = r7;
              }
            }
          }
          if (!(r15 === r2)) {
            r7 = r4.apkUrl;
            r9 = r8;
            if (!(!(typeof r7 === "string"))) {
              r9 = r4.apkUrl;
            }
            r17 = arg2;
            r5 = r5[11];
            r7 = Reflect.apply(r5, r1, [r9, r17, r18]);
            r14 = r9;
            if (!(r7)) {
              r7 = {ok: false, reason: null};
              r9 = "svc.update.srcApkUrl";
              r9 = Reflect.apply(r6, r1, [r9]);
              r7.reason = r9;
              return r7;
            }
            r7 = r4.apkSize;
            r13 = null;
            if (!(!(typeof r7 === "number"))) {
              r9 = globalThis;
              r10 = H.globalValue("Number");
              r9 = r10.isSafeInteger;
              r9 = Reflect.apply(r9, r10, [r7]);
              r13 = null;
              if (r9) {
                r0 = 0;
                r3 = r7 > r0;
                r13 = null;
                if (r3) {
                  r13 = r7;
                }
              }
            }
            if (!(r13 === r2)) {
              r7 = r4.apkSha256;
              r9 = r8;
              if (!(!(typeof r7 === "string"))) {
                r10 = r4.apkSha256;
                r7 = r10.toLowerCase;
                r9 = Reflect.apply(r7, r10, []);
              }
              r10 = new RegExp("^[a-f0-9]{64}$", "");
              r7 = r10.test;
              r7 = Reflect.apply(r7, r10, [r9]);
              r12 = r9;
              if (!(r7)) {
                r7 = {ok: false, reason: null};
                r9 = "svc.update.srcApkSha";
                r9 = Reflect.apply(r6, r1, [r9]);
                r7.reason = r9;
                return r7;
              }
              r7 = r4.runtimeVersion;
              r9 = r8;
              if (!(!(typeof r7 === "string"))) {
                r10 = r4.runtimeVersion;
                r7 = r10.trim;
                r9 = Reflect.apply(r7, r10, []);
              }
              if (!(r9)) {
                r7 = {ok: false, reason: null};
                r10 = "svc.update.srcRuntime";
                r10 = Reflect.apply(r6, r1, [r10]);
                r7.reason = r10;
                return r7;
              }
              r10 = r4.otaUrl;
              r7 = null;
              if (!(!(typeof r10 === "string"))) {
                r10 = r4.otaUrl;
                r10 = r10.length;
                r0 = 0;
                r3 = r10 > r0;
                r7 = null;
                if (r3) {
                  r7 = r4.otaUrl;
                }
              }
              r10 = null;
              r11 = null;
              if (!(r7 === r2)) {
                r5 = Reflect.apply(r5, r1, [r7, r17, r18]);
                if (!(r5)) {
                  r5 = {ok: false, reason: null};
                  r17 = "svc.update.srcOtaUrl";
                  r17 = Reflect.apply(r6, r1, [r17]);
                  r5.reason = r17;
                  return r5;
                }
                r5 = r4.otaSha256;
                r17 = r8;
                if (!(!(typeof r5 === "string"))) {
                  r18 = r4.otaSha256;
                  r5 = r18.toLowerCase;
                  r17 = Reflect.apply(r5, r18, []);
                }
                r18 = new RegExp("^[a-f0-9]{64}$", "");
                r5 = r18.test;
                r5 = Reflect.apply(r5, r18, [r17]);
                r10 = r17;
                r11 = r7;
                if (!(r5)) {
                  r5 = {ok: false, reason: null};
                  r7 = "svc.update.srcOtaSha";
                  r7 = Reflect.apply(r6, r1, [r7]);
                  r5.reason = r7;
                  return r5;
                }
              }
              r5 = r4.releasedAt;
              if (!(!(typeof r5 === "string"))) {
                r8 = r4.releasedAt;
              }
              r5 = r4.releaseNotes;
              r7 = null;
              if (r5) {
                r5 = r4.releaseNotes;
                r7 = null;
                if (!(!(typeof r5 === "object"))) {
                  r5 = globalThis;
                  r18 = H.globalValue("Object");
                  r17 = r18.fromEntries;
                  r20 = H.globalValue("Object");
                  r19 = r20.entries;
                  r5 = r4.releaseNotes;
                  r20 = Reflect.apply(r19, r20, [r5]);
                  r19 = r20.filter;
                  r5 = make21656(r1);
                  r5 = Reflect.apply(r19, r20, [r5]);
                  r7 = Reflect.apply(r17, r18, [r5]);
                }
              }
              r5 = {versionName: null, buildNumber: null, apkUrl: null, apkSize: null, apkSha256: null, otaUrl: null, otaSha256: null, runtimeVersion: null, releasedAt: null, releaseNotes: null, channel: null};
              r5.versionName = r16;
              r5.buildNumber = r15;
              r5.apkUrl = r14;
              r5.apkSize = r13;
              r5.apkSha256 = r12;
              r5.otaUrl = r11;
              r5.otaSha256 = r10;
              r5.runtimeVersion = r9;
              r5.releasedAt = r8;
              r5.releaseNotes = r7;
              r8 = r4.channel;
              r7 = "stable";
              r4 = "beta";
              if (!(!(r8 === r4))) {
                r7 = r4;
              }
              r4 = {ok: true, manifest: null};
              r5.channel = r7;
              r4.manifest = r5;
              return r4;
            }
            r4 = {ok: false, reason: null};
            r5 = "svc.update.srcApkSize";
            r5 = Reflect.apply(r6, r1, [r5]);
            r4.reason = r5;
            return r4;
          }
          r4 = {ok: false, reason: null};
          r5 = "svc.update.srcBuild";
          r5 = Reflect.apply(r6, r1, [r5]);
          r4.reason = r5;
          return r4;
        }
      }
      r4 = {ok: false, reason: null};
      r5 = "svc.update.srcNotJson";
      r5 = Reflect.apply(r6, r1, [r5]);
      r4.reason = r5;
      return r4;
    }, env);
  }

  // F8910 · pickFullRoute
  function make8910(env) {
    return H.capture(function pickFullRoute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r4 = r7.filter;
            r1 = void 0;
            r3 = make21657(r1);
            r6 = Reflect.apply(r4, r7, [r3]);
            r4 = r6.find;
            r3 = make21658(r1);
            r3 = Reflect.apply(r4, r6, [r3]);
            if (!r3) { block = 55; continue; }
            r5 = env;
            r4 = r3.bytesPerSecond;
            r2 = r5[13];
            if (r4 >= r2) { block = 128; continue; }
          case 55:
            r5 = r7.find;
            r4 = make21659(r1);
            r4 = Reflect.apply(r5, r7, [r4]);
            if (r4) { block = 126; continue; }
            r5 = r6.length;
            r0 = 0;
            r2 = r5 > r0;
            r5 = null;
            if (!r2) { block = 124; continue; }
            r8 = [];
            r11 = r8;
            r10 = r6;
            r9 = 0;
            r0 = H.append(r11, r10, r9);
            r7 = r8.sort;
            r6 = make21660(r1);
            r6 = Reflect.apply(r7, r8, [r6]);
            r5 = r6[0];
          case 124:
            return r5;
          case 126:
            return r4;
          case 128:
            return r3;
        }
      }
    }, env);
  }

  // F8911 · fullProbeRange
  function make8911(env) {
    return H.capture(function fullProbeRange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isFinite;
      r4 = Reflect.apply(r4, r5, [r6]);
      r0 = 0;
      r8 = 0;
      if (r4) {
        r2 = r6 > r0;
        r8 = 0;
        if (r2) {
          r5 = H.globalValue("Math");
          r4 = r5.floor;
          r8 = Reflect.apply(r4, r5, [r6]);
        }
      }
      r7 = env;
      if (!(r8 > r0)) {
        r5 = r7[12];
      } else {
        r6 = H.globalValue("Math");
        r4 = r6.min;
        r2 = r7[12];
        r5 = Reflect.apply(r4, r6, [r2, r8]);
      }
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r4 = r8 - r5;
      r7 = Reflect.apply(r6, r7, [r4, r0]);
      r6 = H.globalValue("Math");
      r4 = r6.floor;
      r1 = 0.3;
      r1 = r8 * r1;
      r9 = Reflect.apply(r4, r6, [r1]);
      r6 = H.globalValue("Math");
      r4 = r6.min;
      r8 = H.globalValue("Math");
      r3 = r8.max;
      r3 = Reflect.apply(r3, r8, [r9, r0]);
      r4 = Reflect.apply(r4, r6, [r3, r7]);
      r3 = {start: null, end: null};
      r3.start = r4;
      r4 = r4 + r5;
      r0 = 1;
      r0 = r4 - r0;
      r3.end = r0;
      return r3;
    }, env);
  }

  // F8912 · shouldProbeFullRoute
  function make8912(env) {
    return H.capture(function shouldProbeFullRoute(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r3 = r2.cachedAt;
      r1 = null;
      if (!(r3 === r1)) {
        r4 = r2.cachedBuild;
        r3 = r2.buildNumber;
        if (!(!(r4 === r3))) {
          r3 = r2.cachedNetworkKey;
          if (!(r3 === r1)) {
            r4 = r2.cachedNetworkKey;
            r3 = r2.networkKey;
            if (!(!(r4 === r3))) {
              r3 = r2.now;
              r2 = r2.cachedAt;
              r2 = r3 - r2;
              r0 = 86400000;
              r1 = r2 >= r0;
              return r1;
            }
          }
          r1 = true;
          return r1;
        }
        r1 = true;
        return r1;
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F8913 · manifestUpdate
  function make8913(env) {
    return H.capture(function manifestUpdate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = arg2;
            r6 = r4.buildNumber;
            r5 = r3.nativeBuildNumber;
            if (r6 > r5) { block = 160; continue; }
            r5 = r4.otaUrl;
            if (!r5) { block = 43; continue; }
            r5 = r4.otaSha256;
            if (r5) { block = 47; continue; }
          case 43:
            r1 = null;
            return r1;
          case 47:
            r6 = r4.runtimeVersion;
            r5 = r3.runtimeVersion;
            if (!(r6 === r5)) { block = 156; continue; }
            r5 = r3.appliedOtaBuild;
            r1 = null;
            if (!(r5 == r1)) { block = 77; continue; }
            r5 = 0;
          case 77:
            r3 = r4.buildNumber;
            if (r3 <= r5) { block = 154; continue; }
            r3 = {kind: "ota", buildNumber: null, versionName: null, downloadUrl: null, checksumSha256: null, fileSize: 0};
            r5 = globalThis;
            r6 = H.globalValue("String");
            r5 = r4.buildNumber;
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r3.buildNumber = r5;
            r5 = r4.versionName;
            r3.versionName = r5;
            r5 = r4.otaUrl;
            r3.downloadUrl = r5;
            r5 = r4.otaSha256;
            r3.checksumSha256 = r5;
            return r3;
          case 154:
            return r1;
          case 156:
            r1 = null;
            return r1;
          case 160:
            r3 = {kind: "full", buildNumber: null, versionName: null, downloadUrl: null, checksumSha256: null, fileSize: null};
            r5 = globalThis;
            r6 = H.globalValue("String");
            r5 = r4.buildNumber;
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r3.buildNumber = r5;
            r5 = r4.versionName;
            r3.versionName = r5;
            r5 = r4.apkUrl;
            r3.downloadUrl = r5;
            r5 = r4.apkSha256;
            r3.checksumSha256 = r5;
            r4 = r4.apkSize;
            r3.fileSize = r4;
            return r3;
        }
      }
    }, env);
  }

  // F8914 · otaMirrorMatches
  function make8914(env) {
    return H.capture(function otaMirrorMatches(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = arg2;
      r0 = !r3;
      r0 = !r0;
      if (r0) {
        r5 = r3.platform;
        r4 = r2.platform;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.runtimeVersion;
        r4 = r2.runtimeVersion;
        r0 = r5 === r4;
      }
      if (r0) {
        r4 = globalThis;
        r5 = H.globalValue("String");
        r4 = r3.buildNumber;
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r4]);
        r4 = r2.buildNumber;
        r0 = r5 === r4;
      }
      if (r0) {
        r4 = r3.bundleSha256;
        r3 = r4.toLowerCase;
        r3 = Reflect.apply(r3, r4, []);
        r4 = r2.checksumSha256;
        r2 = r4.toLowerCase;
        r2 = Reflect.apply(r2, r4, []);
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F8915 · parseOtaManifest
  function make8915(env) {
    return H.capture(function parseOtaManifest(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r21 = arguments[2];
            r1 = void 0;
            if (!(r21 === r1)) { block = 16; continue; }
            r21 = r4[3];
          case 16:
            r5 = arguments[3];
            if (!(r5 === r1)) { block = 27; continue; }
            r5 = r4[2];
          case 27:
            r3 = arg1;
            if (!r3) { block = 1030; continue; }
            if (!(typeof r3 === "object")) { block = 1030; continue; }
            r19 = r3.platform;
            r6 = "android";
            if (r19 === r6) { block = 79; continue; }
            r6 = "ios";
            if (r19 === r6) { block = 79; continue; }
            r6 = "harmony";
            if (!(r19 === r6)) { block = 1018; continue; }
          case 79:
            r6 = r3.versionName;
            r7 = "";
            r8 = r7;
            if (!(typeof r6 === "string")) { block = 115; continue; }
            r9 = r3.versionName;
            r6 = r9.trim;
            r8 = Reflect.apply(r6, r9, []);
          case 115:
            r9 = new RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)$", "");
            r6 = r9.test;
            r6 = Reflect.apply(r6, r9, [r8]);
            r18 = r8;
            if (r6) { block = 170; continue; }
            r6 = {ok: false, reason: null};
            r8 = "svc.update.srcVersion";
            r8 = Reflect.apply(r5, r1, [r8]);
            r6.reason = r8;
            return r6;
          case 170:
            r6 = r3.buildNumber;
            r10 = null;
            r17 = null;
            if (!(typeof r6 === "number")) { block = 226; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isSafeInteger;
            r8 = Reflect.apply(r8, r9, [r6]);
            r17 = null;
            if (!r8) { block = 226; continue; }
            r0 = 0;
            r2 = r6 > r0;
            r17 = null;
            if (!r2) { block = 226; continue; }
            r17 = r6;
          case 226:
            if (r17 === r10) { block = 993; continue; }
            r6 = r3.runtimeVersion;
            r16 = r7;
            if (!(typeof r6 === "string")) { block = 265; continue; }
            r8 = r3.runtimeVersion;
            r6 = r8.trim;
            r16 = Reflect.apply(r6, r8, []);
          case 265:
            if (r16) { block = 293; continue; }
            r6 = {ok: false, reason: null};
            r8 = "svc.update.srcRuntime";
            r8 = Reflect.apply(r5, r1, [r8]);
            r6.reason = r8;
            return r6;
          case 293:
            r6 = r3.bundleUrl;
            r8 = r7;
            if (!(typeof r6 === "string")) { block = 316; continue; }
            r8 = r3.bundleUrl;
          case 316:
            r20 = arg2;
            r4 = r4[11];
            r6 = Reflect.apply(r4, r1, [r8, r20, r21]);
            r15 = r8;
            if (r6) { block = 361; continue; }
            r6 = {ok: false, reason: null};
            r8 = "svc.update.srcOtaUrl";
            r8 = Reflect.apply(r5, r1, [r8]);
            r6.reason = r8;
            return r6;
          case 361:
            r6 = r3.bundleSha256;
            r8 = r7;
            if (!(typeof r6 === "string")) { block = 393; continue; }
            r9 = r3.bundleSha256;
            r6 = r9.toLowerCase;
            r8 = Reflect.apply(r6, r9, []);
          case 393:
            r9 = new RegExp("^[a-f0-9]{64}$", "");
            r6 = r9.test;
            r6 = Reflect.apply(r6, r9, [r8]);
            r14 = r8;
            if (r6) { block = 448; continue; }
            r6 = {ok: false, reason: null};
            r8 = "svc.update.srcOtaSha";
            r8 = Reflect.apply(r5, r1, [r8]);
            r6.reason = r8;
            return r6;
          case 448:
            r6 = r3.bundleSize;
            r12 = null;
            if (!(typeof r6 === "number")) { block = 502; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isSafeInteger;
            r8 = Reflect.apply(r8, r9, [r6]);
            r12 = null;
            if (!r8) { block = 502; continue; }
            r0 = 0;
            r2 = r6 > r0;
            r12 = null;
            if (!r2) { block = 502; continue; }
            r12 = r6;
          case 502:
            if (!(r12 == r10)) { block = 508; continue; }
            r12 = 0;
          case 508:
            r6 = r3.bundleSignature;
            r13 = r7;
            if (!(typeof r6 === "string")) { block = 540; continue; }
            r8 = r3.bundleSignature;
            r6 = r8.trim;
            r13 = Reflect.apply(r6, r8, []);
          case 540:
            r6 = r3.signatureKeyId;
            r11 = r7;
            if (!(typeof r6 === "string")) { block = 572; continue; }
            r8 = r3.signatureKeyId;
            r6 = r8.trim;
            r11 = Reflect.apply(r6, r8, []);
          case 572:
            r8 = r3.assetsUrl;
            r6 = null;
            if (!(typeof r8 === "string")) { block = 616; continue; }
            r8 = r3.assetsUrl;
            r8 = r8.length;
            r0 = 0;
            r2 = r8 > r0;
            r6 = null;
            if (!r2) { block = 616; continue; }
            r6 = r3.assetsUrl;
          case 616:
            r8 = null;
            r9 = null;
            if (r6 === r10) { block = 752; continue; }
            r4 = Reflect.apply(r4, r1, [r6, r20, r21]);
            if (r4) { block = 662; continue; }
            r4 = {ok: false, reason: null};
            r20 = "svc.update.srcOtaUrl";
            r20 = Reflect.apply(r5, r1, [r20]);
            r4.reason = r20;
            return r4;
          case 662:
            r4 = r3.assetsSha256;
            r20 = r7;
            if (!(typeof r4 === "string")) { block = 694; continue; }
            r21 = r3.assetsSha256;
            r4 = r21.toLowerCase;
            r20 = Reflect.apply(r4, r21, []);
          case 694:
            r21 = new RegExp("^[a-f0-9]{64}$", "");
            r4 = r21.test;
            r4 = Reflect.apply(r4, r21, [r20]);
            r8 = r20;
            r9 = r6;
            if (r4) { block = 752; continue; }
            r4 = {ok: false, reason: null};
            r6 = "svc.update.srcOtaSha";
            r6 = Reflect.apply(r5, r1, [r6]);
            r4.reason = r6;
            return r4;
          case 752:
            r4 = r3.releasedAt;
            if (!(typeof r4 === "string")) { block = 772; continue; }
            r7 = r3.releasedAt;
          case 772:
            r4 = r3.releaseNotes;
            r6 = null;
            if (!r4) { block = 855; continue; }
            r4 = r3.releaseNotes;
            r6 = null;
            if (!(typeof r4 === "object")) { block = 855; continue; }
            r4 = globalThis;
            r21 = H.globalValue("Object");
            r20 = r21.fromEntries;
            r23 = H.globalValue("Object");
            r22 = r23.entries;
            r4 = r3.releaseNotes;
            r23 = Reflect.apply(r22, r23, [r4]);
            r22 = r23.filter;
            r4 = make21661(r1);
            r4 = Reflect.apply(r22, r23, [r4]);
            r6 = Reflect.apply(r20, r21, [r4]);
          case 855:
            r4 = {platform: null, versionName: null, buildNumber: null, runtimeVersion: null, bundleUrl: null, bundleSha256: null, bundleSize: null, bundleSignature: null, signatureKeyId: null, assetsUrl: null, assetsSha256: null, channel: null, releasedAt: null, releaseNotes: null};
            r4.platform = r19;
            r4.versionName = r18;
            r4.buildNumber = r17;
            r4.runtimeVersion = r16;
            r4.bundleUrl = r15;
            r4.bundleSha256 = r14;
            r4.bundleSize = r12;
            r12 = r13.length;
            r0 = 0;
            r2 = r12 > r0;
            r12 = null;
            if (!r2) { block = 912; continue; }
            r12 = r13;
          case 912:
            r4.bundleSignature = r12;
            r12 = r11.length;
            r2 = r12 > r0;
            r10 = null;
            if (!r2) { block = 933; continue; }
            r10 = r11;
          case 933:
            r4.signatureKeyId = r10;
            r4.assetsUrl = r9;
            r4.assetsSha256 = r8;
            r9 = r3.channel;
            r8 = "stable";
            r3 = "beta";
            if (!(r9 === r3)) { block = 969; continue; }
            r8 = r3;
          case 969:
            r3 = {ok: true, manifest: null};
            r4.channel = r8;
            r4.releasedAt = r7;
            r4.releaseNotes = r6;
            r3.manifest = r4;
            return r3;
          case 993:
            r3 = {ok: false, reason: null};
            r4 = "svc.update.srcBuild";
            r4 = Reflect.apply(r5, r1, [r4]);
            r3.reason = r4;
            return r3;
          case 1018:
            r3 = {ok: false, reason: "platform"};
            return r3;
          case 1030:
            r3 = {ok: false, reason: null};
            r4 = "svc.update.srcNotJson";
            r4 = Reflect.apply(r5, r1, [r4]);
            r3.reason = r4;
            return r3;
        }
      }
    }, env);
  }

  // F8916 · otaManifestUpdate
  function make8916(env) {
    return H.capture(function otaManifestUpdate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = arg2;
      r6 = r4.platform;
      r5 = r3.platform;
      if (!(!(r6 === r5))) {
        r6 = r4.runtimeVersion;
        r5 = r3.runtimeVersion;
        if (!(!(r6 === r5))) {
          r6 = r4.buildNumber;
          r5 = r3.nativeBuildNumber;
          if (!(r6 <= r5)) {
            r5 = r4.buildNumber;
            r3 = r3.appliedOtaBuild;
            r1 = null;
            if (!(!(r3 == r1))) {
              r3 = 0;
            }
            if (!(r5 <= r3)) {
              r3 = {kind: "ota", versionName: null, buildNumber: null, downloadUrl: null, checksumSha256: null, fileSize: null};
              r5 = r4.versionName;
              r3.versionName = r5;
              r5 = globalThis;
              r6 = H.globalValue("String");
              r5 = r4.buildNumber;
              r2 = void 0;
              r5 = Reflect.apply(r6, r2, [r5]);
              r3.buildNumber = r5;
              r5 = r4.bundleUrl;
              r3.downloadUrl = r5;
              r5 = r4.bundleSha256;
              r3.checksumSha256 = r5;
              r4 = r4.bundleSize;
              r3.fileSize = r4;
              return r3;
            }
            return r1;
          }
          r1 = null;
          return r1;
        }
        r1 = null;
        return r1;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F8917 · sourceCoreText
  function make8917(env) {
    return H.capture(function sourceCoreText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F21654
  function make21654(env) {
    return H.capture(function fn21654(arg1) {
      const value = env[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "/", value]);
    }, env);
  }

  // F21655
  function make21655(env) {
    return H.capture(function fn21655(arg1) {
      const value = env[0];
      return value === arg1;
    }, env);
  }

  // F21656
  function make21656(env) {
    return H.capture(function fn21656(arg1) {
      const value = arg1[1];
      return typeof value === "string";
    }, env);
  }

  // F21657
  function make21657(env) {
    return H.capture(function fn21657(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.bytesPerSecond;
      r1 = null;
      r1 = r4 !== r1;
      if (r1) {
        r3 = r3.bytesPerSecond;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F21658
  function make21658(env) {
    return H.capture(function fn21658(arg1) {
      const get_origin = arg1.origin;
      return get_origin === "github";
    }, env);
  }

  // F21659
  function make21659(env) {
    return H.capture(function fn21659(arg1) {
      const get_origin = arg1.origin;
      return get_origin === "platform";
    }, env);
  }

  // F21660
  function make21660(env) {
    return H.capture(function fn21660(arg1, arg2) {
      const get_bytesPerSecond = arg2.bytesPerSecond;
      const get_bytesPerSecond2 = arg1.bytesPerSecond;
      return get_bytesPerSecond - get_bytesPerSecond2;
    }, env);
  }

  // F21661
  function make21661(env) {
    return H.capture(function fn21661(arg1) {
      const value = arg1[1];
      return typeof value === "string";
    }, env);
  }

  return make1171(void 0);
};
