// Metro 1901 · samePackageFiles
module.exports = function(H) {
  // F1902
  function make1902(env) {
    return H.capture(function module1901(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_samePackageFiles = make13424(void 0);
      scope[4] = fn_samePackageFiles;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEV_RELOAD_BUDGET = void 0;
      exports.DEV_WATCH_INTERVAL_MS = void 0;
      exports.DEV_WATCH_RETRY_MS = void 0;
      exports.packageSignature = make13427(void 0);
      exports.resolveDevServer = make13426(scope);
      exports.samePackageFiles = fn_samePackageFiles;
      exports.shouldReloadDev = make13425(scope);
      exports.DEV_WATCH_INTERVAL_MS = 1500;
      scope[2] = 1500;
      exports.DEV_WATCH_RETRY_MS = 6000;
      scope[3] = 6000;
      exports.DEV_RELOAD_BUDGET = 1000;
      scope[5] = 1000;
      return void 0;
    }, env);
  }

  // F13424 · samePackageFiles
  function make13424(env) {
    return H.capture(function samePackageFiles(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r7 = void 0;
              r12 = void 0;
              r9 = void 0;
              r8 = void 0;
              r6 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r0 = Reflect.apply(r0, r1, [r2]);
              if (!r0) { block = 54; continue; }
              r10 = arg2;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r0 = Reflect.apply(r0, r1, [r10]);
              if (r0) { block = 58; continue; }
            case 54:
              handler = -1;
              r0 = true;
              return r0;
            case 58:
              handler = -1;
              r0 = r2.length;
              r1 = 0;
              if (r0 === r1) { block = 477; continue; }
              r0 = r10.length;
              if (r0 === r1) { block = 477; continue; }
              r0 = H.globalValue("Map");
              r3 = void 0;
              r18 = r3;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r3;
              r3 = r2;
              r11 = H.begin(r3);
              r5 = "";
              r4 = null;
            case 117:
              handler = -1;
              r13 = r3;
              step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
              r13 = r11;
              if (r13 === r7) { block = 206; continue; }
              handler = 199;
              r12 = r14;
              r15 = r14 == r4;
              r13 = void 0;
              if (r15) { block = 148; continue; }
              r13 = r14.path;
            case 148:
              handler = 199;
              if (!(typeof r13 === "string")) { block = 189; continue; }
              r13 = r12;
              r13 = r13.path;
              if (r13 === r5) { block = 189; continue; }
              r15 = r0.set;
              r14 = r12;
              r13 = r14.path;
              r13 = Reflect.apply(r15, r0, [r13, r14]);
              block = 117; continue;
            case 189:
              handler = -1;
              r3 = r11;
              H.close(r3, false);
              r3 = true;
              return r3;
            case 199:
              handler = -1;
              r3 = caught;
              H.close(r11, true);
              throw r3;
            case 206:
              handler = -1;
              r3 = r2.length;
              r2 = r10.length;
              if (!(r3 === r2)) { block = 473; continue; }
              r2 = r10;
              r3 = H.begin(r2);
            case 229:
              handler = -1;
              r10 = r2;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r10 = r3;
              if (r10 === r7) { block = 462; continue; }
              handler = 455;
              r9 = r11;
              r12 = r11 == r4;
              r10 = void 0;
              if (r12) { block = 263; continue; }
              r10 = r11.path;
            case 263:
              handler = 455;
              if (!(typeof r10 === "string")) { block = 445; continue; }
              r10 = r9;
              r10 = r10.path;
              if (r10 === r5) { block = 445; continue; }
              r11 = r0.get;
              r10 = r9;
              r10 = r10.path;
              r10 = Reflect.apply(r11, r0, [r10]);
              r8 = r10;
              if (r10) { block = 320; continue; }
              handler = -1;
              r10 = r3;
              H.close(r10, false);
              r10 = false;
              return r10;
            case 320:
              handler = 455;
              r10 = r8;
              r11 = r10.size;
              r10 = r9;
              r10 = r10.size;
              if (!(r11 === r10)) { block = 435; continue; }
              r11 = H.globalValue("String");
              r10 = r8;
              r10 = r10.sha256;
              r11 = Reflect.apply(r11, r7, [r10]);
              r10 = r11.toLowerCase;
              r11 = Reflect.apply(r10, r11, []);
              r12 = H.globalValue("String");
              r10 = r9;
              r10 = r10.sha256;
              r12 = Reflect.apply(r12, r7, [r10]);
              r10 = r12.toLowerCase;
              r10 = Reflect.apply(r10, r12, []);
              if (!(r11 === r10)) { block = 425; continue; }
              r11 = r0.delete;
              r10 = r9;
              r10 = r10.path;
              r10 = Reflect.apply(r11, r0, [r10]);
              block = 229; continue;
            case 425:
              handler = -1;
              r2 = r3;
              H.close(r2, false);
              r2 = false;
              return r2;
            case 435:
              handler = -1;
              r2 = r3;
              H.close(r2, false);
              r2 = false;
              return r2;
            case 445:
              handler = -1;
              r2 = r3;
              H.close(r2, false);
              r2 = true;
              return r2;
            case 455:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 462:
              handler = -1;
              r0 = r0.size;
              r0 = r0 === r1;
              return r0;
            case 473:
              handler = -1;
              r0 = false;
              return r0;
            case 477:
              handler = -1;
              r0 = true;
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

  // F13425 · shouldReloadDev
  function make13425(env) {
    return H.capture(function shouldReloadDev(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r5 = r3.reloads;
            if (!(typeof r5 === "number")) { block = 37; continue; }
            r5 = r3.reloads;
            r1 = r4[5];
            if (r5 >= r1) { block = 237; continue; }
          case 37:
            r7 = r4[4];
            r6 = r3.installed;
            r5 = r3.remote;
            r1 = void 0;
            r2 = Reflect.apply(r7, r1, [r6, r5]);
            if (r2) { block = 233; continue; }
            r5 = r3.lastInstalledSignature;
            if (!r5) { block = 189; continue; }
            r6 = r3.lastInstalledSignature;
            r9 = r3.remote;
            r5 = globalThis;
            r7 = H.globalValue("Array");
            r5 = r7.isArray;
            r7 = Reflect.apply(r5, r7, [r9]);
            r8 = "";
            r5 = r8;
            if (!r7) { block = 185; continue; }
            r7 = r9.length;
            r0 = 0;
            r5 = r8;
            if (r7 === r0) { block = 185; continue; }
            r8 = r9.filter;
            r7 = make24388(r1);
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.map;
            r7 = make24389(r1);
            r8 = Reflect.apply(r8, r9, [r7]);
            r7 = r8.sort;
            r9 = Reflect.apply(r7, r8, []);
            r8 = r9.join;
            r7 = "|";
            r5 = Reflect.apply(r8, r9, [r7]);
          case 185:
            if (r6 === r5) { block = 229; continue; }
          case 189:
            r5 = r3.lastFailed;
            if (r5) { block = 204; continue; }
            r1 = r4[2];
            block = 208; continue;
          case 204:
            r1 = r4[3];
          case 208:
            r4 = r3.now;
            r3 = r3.lastAttemptAt;
            r3 = r4 - r3;
            r1 = r3 >= r1;
            return r1;
          case 229:
            r1 = false;
            return r1;
          case 233:
            r1 = false;
            return r1;
          case 237:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F13426 · resolveDevServer
  function make13426(env) {
    return H.capture(function resolveDevServer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.origin;
            r1 = "dev";
            if (r3 === r1) { block = 64; continue; }
            r3 = r2.origin;
            r1 = "plugin";
            if (!(r3 === r1)) { block = 40; continue; }
            r1 = r2.devMode;
            if (r1) { block = 44; continue; }
          case 40:
            r0 = null;
            return r0;
          case 44:
            r1 = r2.fromDevCatalog;
            r0 = null;
            if (!(r1 == r0)) { block = 62; continue; }
            r1 = r2.fromPluginManifest;
          case 62:
            return r1;
          case 64:
            r1 = r2.devMode;
            if (r1) { block = 127; continue; }
            r1 = env;
            r3 = r1[0];
            r1 = r1[1];
            r1 = r1[0];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r4 = r1.isPublicDevServer;
            r3 = r2.fromDevCatalog;
            r1 = null;
            if (!(r3 == r1)) { block = 117; continue; }
            r3 = "";
          case 117:
            r3 = Reflect.apply(r4, r0, [r3]);
            r1 = null;
            if (r3) { block = 133; continue; }
          case 127:
            r1 = r2.fromDevCatalog;
          case 133:
            return r1;
        }
      }
    }, env);
  }

  // F13427 · packageSignature
  function make13427(env) {
    return H.capture(function packageSignature(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("Array");
      r2 = r3.isArray;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (r2) {
        r2 = r4.length;
        r0 = 0;
        if (!(r2 === r0)) {
          r3 = r4.filter;
          r1 = void 0;
          r2 = make24388(r1);
          r4 = Reflect.apply(r3, r4, [r2]);
          r3 = r4.map;
          r2 = make24389(r1);
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.sort;
          r4 = Reflect.apply(r2, r3, []);
          r3 = r4.join;
          r2 = "|";
          r2 = Reflect.apply(r3, r4, [r2]);
          return r2;
        }
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F24388
  function make24388(env) {
    return H.capture(function fn24388(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.path;
      }
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r2.path;
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F24389
  function make24389(env) {
    return H.capture(function fn24389(arg1) {
      const get_path = arg1.path;
      const get_size = arg1.size;
      const global_String = H.globalValue("String");
      const get_sha256 = arg1.sha256;
      const value = global_String(get_sha256);
      const get_toLowerCase = value.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, value, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_path, ":", get_size, ":", value2]);
    }, env);
  }

  return make1902(void 0);
};
