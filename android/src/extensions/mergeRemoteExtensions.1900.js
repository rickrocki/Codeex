// Metro 1900 · mergeRemoteExtensions
module.exports = function(H) {
  // F1901
  function make1901(env) {
    return H.capture(function module1900(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_mergeRemoteExtensions = make13418(void 0);
      scope[2] = fn_mergeRemoteExtensions;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.REMOTE_POLL_MS = void 0;
      exports.buildRemoteRows = make13419(scope);
      exports.changedRows = make13422(void 0);
      exports.mergeRemoteExtensions = fn_mergeRemoteExtensions;
      exports.pendingInstallRows = make13420(void 0);
      exports.rowSignature = make13423(scope);
      exports.shouldAutoInstall = make13421(void 0);
      exports.REMOTE_POLL_MS = 4000;
      return void 0;
    }, env);
  }

  // F13418 · mergeRemoteExtensions
  function make13418(env) {
    return H.capture(function mergeRemoteExtensions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r6 = void 0;
              r5 = void 0;
              r1 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r15 = r2;
              r1 = Reflect.construct(r1, []);
              r2 = H.isObject(r1) ? r1 : r2;
              r1 = arg1;
              r3 = H.begin(r1);
              r4 = "";
            case 39:
              handler = -1;
              r7 = r1;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r0) { block = 169; continue; }
              handler = 162;
              r6 = r7;
              if (!r7) { block = 160; continue; }
              r7 = r6;
              r7 = r7.slug;
              if (!(typeof r7 === "string")) { block = 160; continue; }
              r7 = r6;
              r7 = r7.slug;
              if (r7 === r4) { block = 160; continue; }
              r9 = r2.set;
              r10 = r6;
              r8 = r10.slug;
              r7 = {slug: null, name: null, versionName: null, origin: "plugin", devServer: null, files: null, plugin: null, dev: null};
              r11 = r10.slug;
              r7.slug = r11;
              r11 = r10.name;
              r7.name = r11;
              r11 = r10.versionName;
              r7.versionName = r11;
              r11 = r10.files;
              r7.files = r11;
              r7.plugin = r10;
              r7 = Reflect.apply(r9, r2, [r8, r7]);
              block = 39; continue;
            case 160:
              handler = 162;
              block = 39; continue;
            case 162:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 169:
              handler = -1;
              r6 = arg2;
              r1 = r6;
              r3 = H.begin(r1);
            case 178:
              handler = -1;
              r6 = r1;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r7 = r3;
              if (r7 === r0) { block = 327; continue; }
              handler = 320;
              r5 = r6;
              if (!r6) { block = 315; continue; }
              r6 = r5;
              r6 = r6.slug;
              if (!(typeof r6 === "string")) { block = 315; continue; }
              r6 = r5;
              r6 = r6.slug;
              if (r6 === r4) { block = 315; continue; }
              r8 = r2.set;
              r9 = r5;
              r7 = r9.slug;
              r6 = {slug: null, name: null, versionName: null, origin: "dev", devServer: null, files: null, plugin: null, dev: null};
              r10 = r9.slug;
              r6.slug = r10;
              r10 = r9.name;
              r6.name = r10;
              r10 = r9.versionName;
              r6.versionName = r10;
              r10 = r9.devServer;
              r6.devServer = r10;
              r10 = r9.files;
              r6.files = r10;
              r6.dev = r9;
              r6 = Reflect.apply(r8, r2, [r7, r6]);
              block = 178; continue;
            case 315:
              handler = 320;
              block = 178; continue;
            case 320:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 327:
              handler = -1;
              r1 = r2.values;
              r13 = Reflect.apply(r1, r2, []);
              r2 = [];
              r12 = 0;
              r14 = r2;
              r1 = H.append(r14, r13, r12);
              r1 = r2.sort;
              r0 = make24384(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F13419 · buildRemoteRows
  function make13419(env) {
    return H.capture(function buildRemoteRows(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_plugin = arg1.plugin;
      const get_dev = arg1.dev;
      const value2 = value(get_plugin, get_dev);
      const get_map = value2.map;
      const value3 = make24385(scope);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F13420 · pendingInstallRows
  function make13420(env) {
    return H.capture(function pendingInstallRows(arg1) {
      const get_filter = arg1.filter;
      const value = make24386(void 0);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F13421 · shouldAutoInstall
  function make13421(env) {
    return H.capture(function shouldAutoInstall(arg1) {
      const get_installed = arg1.installed;
      return !get_installed;
    }, env);
  }

  // F13422 · changedRows
  function make13422(env) {
    return H.capture(function changedRows(arg1) {
      const get_filter = arg1.filter;
      const value = make24387(void 0);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F13423 · rowSignature
  function make13423(env) {
    return H.capture(function rowSignature(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_packageSignature = value4.packageSignature;
      const get_files = arg1.files;
      return get_packageSignature(get_files);
    }, env);
  }

  // F24384
  function make24384(env) {
    return H.capture(function fn24384(arg1, arg2) {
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

  // F24385
  function make24385(env) {
    return H.capture(function fn24385(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arg1;
      r5 = env;
      r5 = r5[0];
      r7 = r5.installed;
      r5 = r6.slug;
      r7 = r7[r5];
      r1 = void 0;
      r2 = r7 !== r1;
      if (r2) {
        r0 = null;
        r2 = r7 !== r0;
      }
      r3 = null;
      r8 = null;
      if (r2) {
        r5 = r7.origin;
        if (!(!(r5 == r3))) {
          r5 = "store";
        }
        r8 = r5;
      }
      r0 = r2;
      if (r2) {
        r5 = r6.origin;
        r0 = r8 === r5;
      }
      if (r0) {
        r5 = r7.files;
        r0 = r5 != r3;
      }
      if (r0) {
        r5 = env.p;
        r9 = r5[0];
        r5 = r5[1];
        r5 = r5[0];
        r5 = Reflect.apply(r9, r1, [r5]);
        r10 = r5.samePackageFiles;
        r9 = r7.files;
        r5 = r6.files;
        r5 = Reflect.apply(r10, r1, [r9, r5]);
        r0 = !r5;
      }
      r1 = r2;
      if (r1) {
        r9 = r6.origin;
        r5 = "dev";
        r1 = r9 === r5;
      }
      if (r1) {
        r5 = "dev";
        r1 = r8 !== r5;
      }
      r5 = {};
      r12 = r5;
      r11 = r6;
      r6 = H.spread(r12, r11);
      H.own(r5, "installed", r2);
      r6 = null;
      if (r2) {
        r7 = r7.versionName;
        if (!(!(r7 == r3))) {
          r7 = null;
        }
        r6 = r7;
      }
      H.own(r5, "installedVersion", r6);
      H.own(r5, "changed", r0);
      H.own(r5, "takeover", r1);
      return r5;
    }, env);
  }

  // F24386
  function make24386(env) {
    return H.capture(function fn24386(arg1) {
      const get_installed = arg1.installed;
      return !get_installed;
    }, env);
  }

  // F24387
  function make24387(env) {
    return H.capture(function fn24387(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = r1.changed;
      if (!(r0)) {
        r0 = r1.takeover;
      }
      return r0;
    }, env);
  }

  return make1901(void 0);
};
