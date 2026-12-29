// Metro 2986 · commitTouches
module.exports = function(H) {
  // F2987
  function make2987(env) {
    return H.capture(function module2986(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_commitTouches = make19063(void 0);
      scope[1] = fn_commitTouches;
      const fn_diffHasChanges = make19064(void 0);
      scope[2] = fn_diffHasChanges;
      const fn_diffResultOf = make19065(void 0);
      scope[3] = fn_diffResultOf;
      const fn_repoTargetPathOf = make19066(void 0);
      scope[4] = fn_repoTargetPathOf;
      scope[11] = make19067(scope);
      scope[12] = make19068(scope);
      const fn_openVersionCompare = make19074(scope);
      scope[13] = fn_openVersionCompare;
      scope[14] = make19075(scope);
      scope[15] = make19077(scope);
      scope[16] = make19078(scope);
      scope[17] = make19079(void 0);
      scope[18] = make19080(scope);
      scope[19] = make19081(scope);
      scope[20] = make19082(scope);
      scope[21] = make19083(scope);
      scope[22] = make19084(void 0);
      scope[23] = make19085(scope);
      scope[24] = make19086(scope);
      scope[25] = make19088(scope);
      scope[26] = make19089(scope);
      scope[27] = make19090(scope);
      scope[28] = make19091(void 0);
      scope[29] = make19092(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_VERSIONS = void 0;
      exports.VERSION_LOG_LIMIT = void 0;
      exports.closeVersionCompare = make19072(scope);
      exports.commitTouches = fn_commitTouches;
      exports.diffHasChanges = fn_diffHasChanges;
      exports.diffResultOf = fn_diffResultOf;
      exports.getVersionCompare = make19069(scope);
      exports.getVersionCompareRevision = make19070(scope);
      exports.openVersionCompare = fn_openVersionCompare;
      exports.openVersionCompareForFile = make19076(scope);
      exports.repoTargetPathOf = fn_repoTargetPathOf;
      exports.selectVersion = make19087(scope);
      exports.setVersionCompareLayout = make19073(scope);
      exports.subscribeVersionCompare = make19071(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      exports.VERSION_LOG_LIMIT = 20;
      scope[5] = 20;
      exports.MAX_VERSIONS = 8;
      scope[6] = 8;
      scope[7] = null;
      scope[8] = 0;
      scope[9] = 0;
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[10] = value6;
      return void 0;
    }, env);
  }

  // F19063 · commitTouches
  function make19063(env) {
    return H.capture(function commitTouches(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r3 = arg2;
      r2[0] = r3;
      r3 = arg1;
      r4 = r3.files;
      r3 = globalThis;
      r5 = H.globalValue("Array");
      r3 = r5.isArray;
      r3 = Reflect.apply(r3, r5, [r4]);
      if (r3) {
        r3 = r4.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r3 = r4.some;
          r2 = make30022(r2);
          r2 = Reflect.apply(r3, r4, [r2]);
          return r2;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19064 · diffHasChanges
  function make19064(env) {
    return H.capture(function diffHasChanges(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r4 = globalThis;
      r6 = H.globalValue("Array");
      r5 = r6.isArray;
      r4 = r3.hunks;
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        r6 = [];
      } else {
        r6 = r3.hunks;
      }
      r5 = r6.some;
      r1 = void 0;
      r4 = make30023(r1);
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        r4 = r3.additions;
        r2 = null;
        if (!(!(r4 == r2))) {
          r4 = 0;
        }
        r0 = 0;
        r1 = r4 > r0;
        if (!(r1)) {
          r3 = r3.deletions;
          if (!(!(r3 == r2))) {
            r3 = 0;
          }
          r1 = r3 > r0;
        }
        return r1;
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F19065 · diffResultOf
  function make19065(env) {
    return H.capture(function diffResultOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = globalThis;
      r4 = H.globalValue("Array");
      r2 = r4.isArray;
      r1 = r3.hunks;
      r2 = Reflect.apply(r2, r4, [r1]);
      r1 = [];
      if (!(r2)) {
        r2 = r1;
      } else {
        r7 = r3.hunks;
        r6 = 0;
        r8 = r1;
        r0 = H.append(r8, r7, r6);
        r2 = r1;
      }
      r1 = {hunks: null, additions: null, deletions: null, tooLarge: false};
      r1.hunks = r2;
      r5 = r3.additions;
      r4 = 0;
      if (!(!(typeof r5 === "number"))) {
        r4 = r3.additions;
      }
      r1.additions = r4;
      r4 = r3.deletions;
      r2 = 0;
      if (!(!(typeof r4 === "number"))) {
        r2 = r3.deletions;
      }
      r1.deletions = r2;
      return r1;
    }, env);
  }

  // F19066 · repoTargetPathOf
  function make19066(env) {
    return H.capture(function repoTargetPathOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.replace;
            r2 = "";
            r3 = new RegExp("[\\\\/]+$", "");
            r3 = Reflect.apply(r4, r5, [r3, r2]);
            if (r3 === r2) { block = 189; continue; }
            r5 = arg2;
            r4 = r5.startsWith;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (!r4) { block = 189; continue; }
            r4 = r5.slice;
            r3 = r3.length;
            r6 = Reflect.apply(r4, r5, [r3]);
            if (r6 === r2) { block = 187; continue; }
            r3 = r6[0];
            r5 = "/";
            if (r3 === r5) { block = 103; continue; }
            r4 = r6[0];
            r3 = "\\";
            if (!(r4 === r3)) { block = 187; continue; }
          case 103:
            r4 = r6.split;
            r3 = new RegExp("[\\\\/]+", "");
            r6 = Reflect.apply(r4, r6, [r3]);
            r4 = r6.filter;
            r1 = void 0;
            r3 = make30024(r1);
            r4 = Reflect.apply(r4, r6, [r3]);
            r3 = r4.length;
            r0 = 0;
            if (r3 === r0) { block = 185; continue; }
            r6 = r4.some;
            r3 = make30025(r1);
            r3 = Reflect.apply(r6, r4, [r3]);
            if (r3) { block = 185; continue; }
            r3 = r4.join;
            r3 = Reflect.apply(r3, r4, [r5]);
            return r3;
          case 185:
            return r2;
          case 187:
            return r2;
          case 189:
            return r2;
        }
      }
    }, env);
  }

  // F19067 · publish
  function make19067(env) {
    return H.capture(function publish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r1 = r3[8];
              r0 = 1;
              r0 = r1 + r0;
              r3[8] = r0;
              r0 = r3[10];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 30:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 62; continue; }
              handler = 55;
              r4 = r3[7];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 30; continue;
            case 55:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 62:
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

  // F19068 · commit
  function make19068(env) {
    return H.capture(function commit(arg1) {
      env[7] = arg1;
      const value = env[11];
      value();
      return void 0;
    }, env);
  }

  // F19069 · getVersionCompare
  function make19069(env) {
    return H.capture(function getVersionCompare() {
      return env[7];
    }, env);
  }

  // F19070 · getVersionCompareRevision
  function make19070(env) {
    return H.capture(function getVersionCompareRevision() {
      return env[8];
    }, env);
  }

  // F19071 · subscribeVersionCompare
  function make19071(env) {
    return H.capture(function subscribeVersionCompare(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[10];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make30026(scope);
    }, env);
  }

  // F19072 · closeVersionCompare
  function make19072(env) {
    return H.capture(function closeVersionCompare() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r1 = r3[9];
      r0 = 1;
      r0 = r1 + r0;
      r3[9] = r0;
      r4 = r3[7];
      r1 = null;
      if (!(r4 === r1)) {
        r3[7] = r1;
        r3 = r3[11];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19073 · setVersionCompareLayout
  function make19073(env) {
    return H.capture(function setVersionCompareLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[7];
      r0 = null;
      if (!(r3 === r0)) {
        r4 = arg1;
        r3 = r3.layout;
        if (!(r3 === r4)) {
          r3 = {};
          r6 = r2[7];
          r7 = r3;
          r5 = H.spread(r7, r6);
          H.own(r3, "layout", r4);
          r2[7] = r3;
          r2 = r2[11];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, []);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19074 · openVersionCompare
  function make19074(env) {
    return H.capture(function openVersionCompare(arg1) {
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

  // F19075 · _openVersionCompare
  function make19075(env) {
    return H.capture(function _openVersionCompare() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make30027(r4);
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

  // F19076 · openVersionCompareForFile
  function make19076(env) {
    return H.capture(function openVersionCompareForFile(arg1) {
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

  // F19077 · _openVersionCompareForFile
  function make19077(env) {
    return H.capture(function _openVersionCompareForFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make30028(r4);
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

  // F19078 · workspaceOfPath
  function make19078(env) {
    return H.capture(function workspaceOfPath(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r5 = arg2;
              r4 = void 0;
              r0 = void 0;
              r6 = void 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = "";
            case 22:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r4) { block = 129; continue; }
              handler = 122;
              r6 = r8;
              r9 = r8.path;
              r8 = r9.trim;
              r8 = Reflect.apply(r8, r9, []);
              if (r8 === r1) { block = 120; continue; }
              r9 = r7[17];
              r8 = r6;
              r8 = r8.path;
              r8 = Reflect.apply(r9, r4, [r8, r5]);
              if (!r8) { block = 120; continue; }
              r8 = r0;
              if (r8 === r4) { block = 115; continue; }
              r8 = r6;
              r8 = r8.path;
              r9 = r8.length;
              r8 = r0;
              r8 = r8.path;
              r8 = r8.length;
              if (!(r9 > r8)) { block = 118; continue; }
            case 115:
              handler = 122;
              r0 = r6;
            case 118:
              handler = 122;
              block = 22; continue;
            case 120:
              handler = 122;
              block = 22; continue;
            case 122:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 129:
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

  // F19079 · pathUnder
  function make19079(env) {
    return H.capture(function pathUnder(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r3 = r7.length;
      r0 = 1;
      r5 = r7;
      if (!(!(r3 > r0))) {
        r6 = r7.replace;
        r4 = "";
        r3 = new RegExp("[\\\\/]+$", "");
        r5 = Reflect.apply(r6, r7, [r3, r4]);
      }
      r3 = "";
      if (!(r5 === r3)) {
        r4 = arg2;
        if (!(r4 === r3)) {
          if (!(r4 === r5)) {
            r7 = "/";
            if (!(r5 === r7)) {
              r6 = "\\";
              if (!(r5 === r6)) {
                r3 = r4.startsWith;
                r3 = Reflect.apply(r3, r4, [r5]);
                if (!(r3)) {
                  r1 = false;
                  return r1;
                }
                r8 = r4.charAt;
                r3 = r5.length;
                r3 = Reflect.apply(r8, r4, [r3]);
                r1 = r3 === r7;
                if (!(r1)) {
                  r1 = r3 === r6;
                }
                return r1;
              }
            }
            r3 = r4.startsWith;
            r3 = Reflect.apply(r3, r4, [r5]);
            return r3;
          }
          r1 = true;
          return r1;
        }
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F19080 · repoRootOf
  function make19080(env) {
    return H.capture(function repoRootOf(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F19081 · _repoRootOf
  function make19081(env) {
    return H.capture(function _repoRootOf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make30029(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F19082 · resolveFileTarget
  function make19082(env) {
    return H.capture(function resolveFileTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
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

  // F19083 · _resolveFileTarget
  function make19083(env) {
    return H.capture(function _resolveFileTarget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make30030(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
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

  // F19084 · scopeOf
  function make19084(env) {
    return H.capture(function scopeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = {workspaceId: null};
      r1 = r3.workspaceId;
      r0.workspaceId = r1;
      r1 = r3.repo;
      if (!(r1)) {
        r1 = {};
      } else {
        r2 = {repo: null};
        r3 = r3.repo;
        r2.repo = r3;
        r1 = r2;
      }
      r5 = r0;
      r4 = r1;
      r1 = H.spread(r5, r4);
      return r0;
    }, env);
  }

  // F19085 · loadVersions
  function make19085(env) {
    return H.capture(function loadVersions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F19086 · _loadVersions
  function make19086(env) {
    return H.capture(function _loadVersions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make30031(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F19087 · selectVersion
  function make19087(env) {
    return H.capture(function selectVersion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F19088 · _selectVersion
  function make19088(env) {
    return H.capture(function _selectVersion() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make30032(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F19089 · loadDiff
  function make19089(env) {
    return H.capture(function loadDiff(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[27];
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

  // F19090 · _loadDiff
  function make19090(env) {
    return H.capture(function _loadDiff() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make30033(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[27] = r2;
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

  // F19091 · statusOfError
  function make19091(env) {
    return H.capture(function statusOfError(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = "";
            r3 = r1;
            if (!(typeof r2 === "object")) { block = 46; continue; }
            r0 = null;
            r3 = r1;
            if (r2 === r0) { block = 46; continue; }
            r2 = r2.code;
            if (!(typeof r2 === "string")) { block = 43; continue; }
            r1 = r2;
          case 43:
            r3 = r1;
          case 46:
            r1 = "NOT_A_REPO";
            if (r3 === r1) { block = 70; continue; }
            r1 = "error";
            r2 = "GIT_UNAVAILABLE";
            if (!(r3 === r2)) { block = 76; continue; }
          case 70:
            r1 = "no-repo";
          case 76:
            return r1;
        }
      }
    }, env);
  }

  // F19092 · messageOf
  function make19092(env) {
    return H.capture(function messageOf(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      if (!(!(typeof r1 === "object"))) {
        r0 = null;
        if (!(r1 === r0)) {
          r2 = r1.message;
          r1 = "";
          if (!(!(typeof r2 === "string"))) {
            r1 = r2;
          }
          return r1;
        }
      }
      r1 = "";
      return r1;
    }, env);
  }

  // F30022
  function make30022(env) {
    return H.capture(function fn30022(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.path;
      r3 = env;
      r3 = r3[0];
      r0 = r4 === r3;
      if (!(r0)) {
        r2 = r2.oldPath;
        r0 = r2 === r3;
      }
      return r0;
    }, env);
  }

  // F30023
  function make30023(env) {
    return H.capture(function fn30023(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Array");
      r4 = r5.isArray;
      r2 = r3.lines;
      r2 = Reflect.apply(r4, r5, [r2]);
      if (r2) {
        r3 = r3.lines;
        r3 = r3.length;
        r0 = 0;
        r2 = r3 > r0;
      }
      return r2;
    }, env);
  }

  // F30024
  function make30024(env) {
    return H.capture(function fn30024(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F30025
  function make30025(env) {
    return H.capture(function fn30025(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "..";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = ".";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F30026
  function make30026(env) {
    return H.capture(function fn30026() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F30027
  function make30027(env) {
    return H.capture(function fn30027(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make35673(scope));
    }, env);
  }

  // F30028
  function make30028(env) {
    return H.capture(function fn30028(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make35674(scope));
    }, env);
  }

  // F30029
  function make30029(env) {
    return H.capture(function fn30029(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[15] = 0;
      scope[16] = 0;
      scope[14] = 0;
      return H.generator(make35675(scope));
    }, env);
  }

  // F30030
  function make30030(env) {
    return H.capture(function fn30030(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make35676(scope));
    }, env);
  }

  // F30031
  function make30031(env) {
    return H.capture(function fn30031(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make35677(scope));
    }, env);
  }

  // F30032
  function make30032(env) {
    return H.capture(function fn30032(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make35678(scope));
    }, env);
  }

  // F30033
  function make30033(env) {
    return H.capture(function fn30033(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make35679(scope));
    }, env);
  }

  // F35673 · ?anon_0_
  function make35673(env) {
    return H.capture(function fn35673(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 288; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 251; continue; }
              handler = 240;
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
              handler = 240;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 240;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 240;
              r5 = 1;
              if (r3 === r5) { block = 231; continue; }
              if (r3 === r4) { block = 212; continue; }
              r7 = env.p;
              r8 = r1[0];
              r9 = r7[9];
              r9 = H.inc(r9);
              r7[9] = r9;
              r11 = r7[12];
              r10 = {target: null, versions: null, selected: 0, layout: "unified", status: "loading"};
              r10.target = r8;
              r8 = [];
              r10.versions = r8;
              r8 = void 0;
              r10 = Reflect.apply(r11, r8, [r10]);
              r7 = r7[23];
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 212:
              handler = 240;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 231:
              handler = 240;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 240:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 251:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 274; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 274:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 286:
              handler = -1;
              throw r0;
            case 288:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F35674 · ?anon_0_
  function make35674(env) {
    return H.capture(function fn35674(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 804; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 767; continue; }
              handler = 756;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 488; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 756;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 756;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 756;
              if (r3 === r5) { block = 479; continue; }
              if (r3 === r4) { block = 460; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[2] = r0;
              r10 = r7[1];
              r9 = r8[9];
              if (!(r10 === r9)) { block = 441; continue; }
              r9 = r8[7];
              r8 = null;
              if (r9 === r8) { block = 441; continue; }
              r7 = r7[2];
              r8 = r7.kind;
              r7 = "ok";
              if (!(r8 === r7)) { block = 318; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[13];
              r8 = {api: null, workspaceId: null, repo: null, path: null, name: null};
              r10 = r7[0];
              r10 = r10.api;
              r8.api = r10;
              r10 = r7[2];
              r10 = r10.workspaceId;
              r8.workspaceId = r10;
              r10 = r7[2];
              r10 = r10.repo;
              r8.repo = r10;
              r10 = r7[2];
              r10 = r10.path;
              r8.path = r10;
              r7 = r7[0];
              r7 = r7.name;
              r8.name = r7;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 318:
              handler = 756;
              r5 = r1[2];
              r9 = r1[3];
              r8 = r9[12];
              r7 = {};
              r15 = r9[7];
              r16 = r7;
              r9 = H.spread(r16, r15);
              r9 = r5[2];
              r9 = r9.kind;
              H.own(r7, "status", r9);
              r5 = r5[2];
              r9 = r5.kind;
              r5 = "error";
              if (r9 === r5) { block = 379; continue; }
              r5 = {};
              block = 405; continue;
            case 379:
              handler = 756;
              r10 = r1[2];
              r9 = {detail: null};
              r10 = r10[2];
              r10 = r10.detail;
              r9.detail = r10;
              r5 = r9;
            case 405:
              handler = 756;
              r16 = r7;
              r15 = r5;
              r5 = H.spread(r16, r15);
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 441:
              handler = 756;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 460:
              handler = 756;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 479:
              handler = 756;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 488:
              handler = 756;
              r5 = 1;
              if (r3 === r5) { block = 747; continue; }
              if (r3 === r4) { block = 728; continue; }
              r7 = env.p;
              r1[3] = r7;
              r11 = H.scope(null);
              r1[2] = r11;
              r9 = r1[0];
              r11[0] = r9;
              r8 = void 0;
              r11[2] = r8;
              r10 = r7[9];
              r10 = H.inc(r10);
              r7[9] = r10;
              r11[1] = r10;
              r11 = r7[12];
              r12 = {api: null, workspaceId: null};
              r10 = r9.api;
              r12.api = r10;
              r13 = r9.workspaceId;
              r1[1] = r13;
              r10 = null;
              if (!(r13 == r10)) { block = 594; continue; }
              r10 = "";
              r1[1] = r10;
            case 594:
              handler = 756;
              r10 = r1[1];
              r12.workspaceId = r10;
              r10 = r9.repo;
              if (r10) { block = 615; continue; }
              r13 = {};
              block = 634; continue;
            case 615:
              handler = 756;
              r10 = {repo: null};
              r14 = r9.repo;
              r10.repo = r14;
              r13 = r10;
            case 634:
              handler = 756;
              r10 = {target: null, versions: null, selected: 0, layout: "unified", status: "loading"};
              r16 = r12;
              r15 = r13;
              r13 = H.spread(r16, r15);
              r13 = "";
              H.own(r12, "path", r13);
              r13 = r9.name;
              H.own(r12, "name", r13);
              r10.target = r12;
              r12 = [];
              r10.versions = r12;
              r10 = Reflect.apply(r11, r8, [r10]);
              r7 = r7[20];
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 728:
              handler = 756;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 747:
              handler = 756;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 756:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 767:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 802; continue; }
              if (r3 === r4) { block = 790; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 790:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 802:
              handler = -1;
              throw r0;
            case 804:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F35675 · ?anon_0_
  function make35675(env) {
    return H.capture(function fn35675(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[16];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1116; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = null;
              r10 = "";
              r9 = env.p;
              r8 = "no-repo";
              if (r14 === r7) { block = 1082; continue; }
            case 61:
              handler = 1047;
              r2 = r4;
              r1[16] = r4;
              r14 = r1[15];
              if (r13 === r14) { block = 422; continue; }
              if (r5 === r14) { block = 316; continue; }
              if (r3 === r5) { block = 307; continue; }
              if (r3 === r4) { block = 284; continue; }
              r14 = r1[11];
              r14[2] = r0;
              r14 = r14[2];
              r14 = r14.isRepo;
              if (r14) { block = 154; continue; }
              r1[14] = r13;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r15 = {kind: "no-repo"};
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 154:
              handler = 1047;
              r14 = r1[11];
              r1[9] = r13;
              r15 = r14[2];
              r15 = r15.root;
              r17 = [];
              r17[0] = r15;
              r15 = r1[9];
              r15 = r15 + r5;
              r1[9] = r15;
              r14 = r14[2];
              r14 = r14.repos;
              r1[10] = r14;
              if (!(r14 == r11)) { block = 218; continue; }
              r14 = [];
              r1[10] = r14;
            case 218:
              handler = 1047;
              r15 = r1[11];
              r18 = r1[10];
              r16 = r18.map;
              r14 = make37983(r12);
              r25 = Reflect.apply(r16, r18, [r14]);
              r24 = r1[9];
              r26 = r17;
              r14 = H.append(r26, r25, r24);
              r1[9] = r14;
              r16 = r17.filter;
              r14 = make37984(r12);
              r14 = Reflect.apply(r16, r17, [r14]);
              r15[1] = r14;
              r1[14] = r13;
              block = 738; continue;
            case 284:
              handler = 1047;
              r1[14] = r13;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 307:
              handler = 1047;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 316:
              handler = 1047;
              r14 = r1[11];
              r15 = r1[12];
              r16 = r1[13];
              r6 = r16;
              r1[14] = r13;
              r14[4] = r16;
              r15 = r15[28];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r12, [r14]);
              if (r14 === r8) { block = 393; continue; }
              r14 = r1[11];
              r16 = r1[12];
              r15 = {kind: "error", detail: null};
              r16 = r16[29];
              r14 = r14[4];
              r14 = Reflect.apply(r16, r12, [r14]);
              r15.detail = r14;
              block = 403; continue;
            case 393:
              handler = 1047;
              r15 = {kind: "no-repo"};
            case 403:
              handler = 1047;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 422:
              handler = 1047;
              if (r3 === r5) { block = 1038; continue; }
              if (r3 === r4) { block = 1019; continue; }
              r1[12] = r9;
              r20 = H.scope(null);
              r1[11] = r20;
              r18 = r1[0];
              r17 = r1[1];
              r19 = r1[2];
              r16 = r1[3];
              r15 = r1[4];
              r20[0] = r15;
              r20[1] = r12;
              r20[2] = r12;
              r20[3] = r12;
              if (r16 === r12) { block = 497; continue; }
              if (!(r16 === r10)) { block = 958; continue; }
            case 497:
              handler = 1047;
              r21 = r17 == r11;
              r14 = void 0;
              if (r21) { block = 512; continue; }
              r14 = r17.git;
            case 512:
              handler = 1047;
              if (r14 === r12) { block = 554; continue; }
              r17 = r14.isRepo;
              if (r17) { block = 554; continue; }
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r21 = {kind: "no-repo"};
              r17 = {value: null, done: true};
              r17.value = r21;
              return r17;
            case 554:
              handler = 1047;
              r1[5] = r13;
              r21 = r14 == r11;
              r17 = void 0;
              if (r21) { block = 573; continue; }
              r17 = r14.root;
            case 573:
              handler = 1047;
              r1[6] = r17;
              if (!(r17 == r11)) { block = 585; continue; }
              r1[6] = r10;
            case 585:
              handler = 1047;
              r17 = r1[6];
              r22 = [];
              r22[0] = r17;
              r17 = r1[5];
              r17 = r17 + r5;
              r1[5] = r17;
              r21 = r14 == r11;
              r17 = void 0;
              if (r21) { block = 624; continue; }
              r17 = r14.repos;
            case 624:
              handler = 1047;
              r1[7] = r17;
              if (!(r17 == r11)) { block = 640; continue; }
              r17 = [];
              r1[7] = r17;
            case 640:
              handler = 1047;
              r23 = r1[7];
              r21 = r23.map;
              r17 = make37981(r12);
              r25 = Reflect.apply(r21, r23, [r17]);
              r24 = r1[5];
              r26 = r22;
              r17 = H.append(r26, r25, r24);
              r1[5] = r17;
              r21 = r22.filter;
              r17 = make37982(r12);
              r17 = Reflect.apply(r21, r22, [r17]);
              r20[1] = r17;
              if (r14 === r12) { block = 867; continue; }
              r14 = r14.repos;
              r1[8] = r14;
              if (!(r14 == r11)) { block = 722; continue; }
              r14 = [];
              r1[8] = r14;
            case 722:
              handler = 1047;
              r14 = r1[8];
              r14 = r14.length;
              if (r14 === r13) { block = 867; continue; }
            case 738:
              handler = 1047;
              r14 = r1[11];
              r21 = r14[1];
              r20 = r21.filter;
              r17 = make37985(r14);
              r21 = Reflect.apply(r20, r21, [r17]);
              r20 = r21.sort;
              r17 = make37986(r12);
              r17 = Reflect.apply(r20, r21, [r17]);
              r14[3] = r17;
              r14 = r14[3];
              r14 = r14.length;
              if (r14 === r13) { block = 838; continue; }
              r14 = r1[11];
              r17 = {kind: "ok", root: null};
              r14 = r14[3];
              r14 = r14[0];
              r17.root = r14;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r17;
              return r14;
            case 838:
              handler = 1047;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r17 = {kind: "no-versions"};
              r14 = {value: null, done: true};
              r14.value = r17;
              return r14;
            case 867:
              handler = 1047;
              r14 = r18.gitRepo;
              if (r14 === r12) { block = 929; continue; }
              r1[14] = r5;
              r17 = r18.gitRepo;
              r14 = {workspaceId: null};
              r14.workspaceId = r19;
              r17 = Reflect.apply(r17, r18, [r14]);
              r1[15] = r4;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r17;
              return r14;
            case 929:
              handler = 1047;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r17 = {kind: "no-repo"};
              r14 = {value: null, done: true};
              r14.value = r17;
              return r14;
            case 958:
              handler = 1047;
              r14 = r9[17];
              r14 = Reflect.apply(r14, r12, [r16, r15]);
              if (r14) { block = 983; continue; }
              r15 = {kind: "no-versions"};
              block = 1000; continue;
            case 983:
              handler = 1047;
              r14 = {kind: "ok", root: null};
              r14.root = r16;
              r15 = r14;
            case 1000:
              handler = 1047;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 1019:
              handler = 1047;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 1038:
              handler = 1047;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1047:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[13] = r14;
              r14 = r1[14];
              if (r13 === r14) { block = 1073; continue; }
              r1[15] = r5;
              block = 61; continue;
            case 1073:
              handler = -1;
              r2 = r7;
              r1[16] = r7;
              throw r6;
            case 1082:
              handler = -1;
              if (r3 === r5) { block = 1114; continue; }
              if (r3 === r4) { block = 1102; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1102:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1114:
              handler = -1;
              throw r0;
            case 1116:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[16] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35676 · ?anon_0_
  function make35676(env) {
    return H.capture(function fn35676(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 1034; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = "";
              r10 = null;
              r9 = env.p;
              r8 = "ok";
              if (r14 === r7) { block = 1000; continue; }
            case 59:
              handler = 965;
              r2 = r4;
              r1[7] = r4;
              r14 = r1[6];
              if (r13 === r14) { block = 574; continue; }
              if (r5 === r14) { block = 509; continue; }
              if (r4 === r14) { block = 320; continue; }
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 292; continue; }
              r14 = r1[2];
              r14[5] = r0;
              r14 = r14[5];
              r14 = r14.kind;
              if (!(r14 === r8)) { block = 265; continue; }
              r14 = r1[2];
              r15 = r1[3];
              r17 = r15[4];
              r15 = r14[5];
              r16 = r15.root;
              r15 = r14[1];
              r15 = Reflect.apply(r17, r12, [r16, r15]);
              r14[6] = r15;
              r14 = r14[6];
              if (r14 === r11) { block = 236; continue; }
              r14 = r1[2];
              r15 = {kind: "ok", workspaceId: null, repo: null, path: null};
              r16 = r14[4];
              r15.workspaceId = r16;
              r16 = r14[5];
              r16 = r16.root;
              r15.repo = r16;
              r14 = r14[6];
              r15.path = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 236:
              handler = 965;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {kind: "no-versions"};
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 265:
              handler = 965;
              r14 = r1[2];
              r15 = r14[5];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 292:
              handler = 965;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 311:
              handler = 965;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 320:
              handler = 965;
              if (r3 === r5) { block = 500; continue; }
              if (r3 === r4) { block = 477; continue; }
              r14 = r1[2];
              r14[3] = r0;
              r1[5] = r13;
              r14 = r14[0];
              r14 = r14.workspaceId;
              if (r14 === r12) { block = 378; continue; }
              r14 = r1[2];
              r14 = r14[0];
              r14 = r14.workspaceId;
              if (!(r14 === r11)) { block = 406; continue; }
            case 378:
              handler = 965;
              r14 = r1[2];
              r15 = r1[3];
              r16 = r15[16];
              r15 = r14[3];
              r14 = r14[1];
              r15 = Reflect.apply(r16, r12, [r15, r14]);
              block = 429; continue;
            case 406:
              handler = 965;
              r14 = r1[2];
              r17 = r14[3];
              r16 = r17.find;
              r14 = make37987(r14);
              r15 = Reflect.apply(r16, r17, [r14]);
            case 429:
              handler = 965;
              r14 = r1[2];
              r14[2] = r15;
              r14 = r14[2];
              if (!(r14 === r12)) { block = 703; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {kind: "no-versions"};
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 477:
              handler = 965;
              r1[5] = r13;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 500:
              handler = 965;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 509:
              handler = 965;
              r15 = r1[2];
              r14 = r1[3];
              r16 = r1[4];
              r6 = r16;
              r1[5] = r13;
              r15[7] = r16;
              r15 = {kind: "error", detail: null};
              r14 = r14[29];
              r14 = Reflect.apply(r14, r12, [r16]);
              r15.detail = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 574:
              handler = 965;
              if (r3 === r5) { block = 956; continue; }
              if (r3 === r4) { block = 937; continue; }
              r1[3] = r9;
              r16 = H.scope(null);
              r1[2] = r16;
              r14 = r1[0];
              r16[0] = r14;
              r16[1] = r12;
              r16[2] = r12;
              r16[3] = r12;
              r16[4] = r12;
              r16[5] = r12;
              r16[6] = r12;
              r17 = r14.path;
              r15 = r17.trim;
              r15 = Reflect.apply(r15, r17, []);
              r16[1] = r15;
              if (r15 === r11) { block = 908; continue; }
              r15 = r14.api;
              r15 = r15.workspaces;
              if (!(r15 === r12)) { block = 862; continue; }
              r15 = r14.workspaceId;
              if (r15 === r12) { block = 833; continue; }
              r15 = r14.workspaceId;
              if (r15 === r11) { block = 833; continue; }
            case 703:
              handler = 965;
              r15 = r1[2];
              r16 = r15[2];
              if (r16 === r12) { block = 727; continue; }
              r16 = r15[2];
              r17 = r16.workspaceId;
              block = 753; continue;
            case 727:
              handler = 965;
              r15 = r15[0];
              r15 = r15.workspaceId;
              r1[1] = r15;
              if (!(r15 == r10)) { block = 749; continue; }
              r1[1] = r11;
            case 749:
              handler = 965;
              r17 = r1[1];
            case 753:
              handler = 965;
              r15 = r1[2];
              r16 = r1[3];
              r15[4] = r17;
              r20 = r16[18];
              r16 = r15[0];
              r25 = r16.api;
              r24 = r15[2];
              r23 = r15[4];
              r16 = r15[0];
              r22 = r16.repo;
              r21 = r15[1];
              r26 = void 0;
              r16 = Reflect.apply(r20, r26, [r25, r24, r23, r22, r21]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 833:
              handler = 965;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {kind: "no-versions"};
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 862:
              handler = 965;
              r1[5] = r5;
              r15 = r14.api;
              r14 = r15.workspaces;
              r15 = Reflect.apply(r14, r15, []);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 908:
              handler = 965;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {kind: "no-versions"};
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 937:
              handler = 965;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 956:
              handler = 965;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 965:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r13 === r14) { block = 991; continue; }
              r1[6] = r5;
              block = 59; continue;
            case 991:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1000:
              handler = -1;
              if (r3 === r5) { block = 1032; continue; }
              if (r3 === r4) { block = 1020; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1020:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1032:
              handler = -1;
              throw r0;
            case 1034:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F35677 · ?anon_0_
  function make35677(env) {
    return H.capture(function fn35677(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2248; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r24 = r2;
              r7 = 3;
              r5 = 1;
              r23 = 4;
              r22 = 6;
              r21 = 0;
              r20 = void 0;
              r19 = env.p;
              r18 = null;
              r17 = 7;
              r16 = 5;
              r15 = true;
              r14 = globalThis;
              r13 = "no-repo";
              r12 = "no-versions";
              r11 = "binary";
              r10 = "ready";
              r9 = 8;
              r8 = "loading";
              if (r24 === r7) { block = 2214; continue; }
            case 94:
              handler = 2140;
              r2 = r4;
              r1[8] = r4;
              r24 = r1[7];
              if (r21 === r24) { block = 1909; continue; }
              if (r5 === r24) { block = 1768; continue; }
              if (r4 === r24) { block = 1114; continue; }
              if (r7 === r24) { block = 1094; continue; }
              if (r23 === r24) { block = 901; continue; }
              if (r16 === r24) { block = 795; continue; }
              if (r22 === r24) { block = 299; continue; }
              if (r17 === r24) { block = 213; continue; }
              if (r3 === r5) { block = 204; continue; }
              if (r3 === r4) { block = 185; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 185:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 204:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 213:
              handler = 2140;
              if (r3 === r5) { block = 290; continue; }
              if (r3 === r4) { block = 267; continue; }
              r24 = r1[3];
              r25 = r1[4];
              r24[10] = r0;
              r25 = r25[2];
              r24 = r24[10];
              r24 = Reflect.apply(r25, r20, [r24]);
              if (!r24) { block = 261; continue; }
              r25 = r1[3];
              r24 = r25[10];
              r25[9] = r24;
            case 261:
              handler = 2140;
              r1[6] = r21;
              block = 303; continue;
            case 267:
              handler = 2140;
              r1[6] = r21;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 290:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 299:
              handler = 2140;
              r1[6] = r21;
            case 303:
              handler = 2140;
              r24 = r1[3];
              r25 = r1[4];
              r27 = r24[0];
              r26 = r25[9];
              if (!(r27 === r26)) { block = 776; continue; }
              r25 = r25[7];
              if (r25 === r18) { block = 776; continue; }
              r25 = r24[4];
              r26 = r25.length;
              r24 = r24[9];
              r25 = 0;
              if (!r24) { block = 358; continue; }
              r25 = r5;
            case 358:
              handler = 2140;
              r24 = r1[3];
              r25 = r26 + r25;
              r24[11] = r25;
              r27 = r24[4];
              r26 = r27.map;
              r25 = make37988(r24);
              r26 = Reflect.apply(r26, r27, [r25]);
              r25 = r26.reverse;
              r25 = Reflect.apply(r25, r26, []);
              r24[12] = r25;
              r24 = r24[9];
              if (!r24) { block = 446; continue; }
              r27 = r1[3];
              r26 = r27[12];
              r25 = r26.push;
              r24 = {version: null, hash: "", shortHash: "", time: "", subject: ""};
              r27 = r27[11];
              r24.version = r27;
              r24 = Reflect.apply(r25, r26, [r24]);
            case 446:
              handler = 2140;
              r24 = r1[3];
              r24 = r24[12];
              r24 = r24.length;
              if (r24 === r21) { block = 711; continue; }
              r24 = r1[3];
              r27 = r1[4];
              r25 = r24[12];
              r25 = r25.length;
              r25 = r25 - r5;
              r24[13] = r25;
              r26 = r27[12];
              r25 = {};
              r31 = r27[7];
              r32 = r25;
              r27 = H.spread(r32, r31);
              r27 = r24[12];
              H.own(r25, "versions", r27);
              r27 = r24[13];
              H.own(r25, "selected", r27);
              H.own(r25, "status", r8);
              r25 = Reflect.apply(r26, r20, [r25]);
              r24 = r24[9];
              r26 = r1[3];
              r27 = r1[4];
              if (r24) { block = 599; continue; }
              r28 = r27[26];
              r25 = r26[0];
              r24 = r26[13];
              r25 = Reflect.apply(r28, r20, [r25, r24]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 599:
              handler = 2140;
              r25 = r27[12];
              r24 = {};
              r31 = r27[7];
              r32 = r24;
              r27 = H.spread(r32, r31);
              r26 = r26[9];
              r26 = r26.binary;
              r27 = r10;
              if (!r26) { block = 635; continue; }
              r27 = r11;
            case 635:
              handler = 2140;
              r26 = r1[3];
              H.own(r24, "status", r27);
              r26 = r26[9];
              r27 = r26.binary;
              r26 = void 0;
              if (r27) { block = 681; continue; }
              r27 = r1[3];
              r28 = r1[4];
              r28 = r28[3];
              r27 = r27[9];
              r26 = Reflect.apply(r28, r20, [r27]);
            case 681:
              handler = 2140;
              H.own(r24, "result", r26);
              r24 = Reflect.apply(r25, r20, [r24]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 711:
              handler = 2140;
              r26 = r1[3];
              r27 = r1[4];
              r25 = r27[12];
              r24 = {};
              r31 = r27[7];
              r32 = r24;
              r27 = H.spread(r32, r31);
              r26 = r26[12];
              H.own(r24, "versions", r26);
              H.own(r24, "status", r12);
              r24 = Reflect.apply(r25, r20, [r24]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 776:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 795:
              handler = 2140;
              if (r3 === r5) { block = 892; continue; }
              if (r3 === r4) { block = 862; continue; }
              r24 = r1[3];
              r25 = r1[4];
              r24[7] = r0;
              r25 = r25[2];
              r24 = r24[7];
              r24 = Reflect.apply(r25, r20, [r24]);
              if (!r24) { block = 853; continue; }
              r24 = r1[3];
              r26 = r24[4];
              r25 = r26.push;
              r24 = r24[5];
              r24 = Reflect.apply(r25, r26, [r24]);
            case 853:
              handler = 2140;
              r1[6] = r4;
              block = 1505; continue;
            case 862:
              handler = 2140;
              r1[6] = r21;
              r24 = r1[1];
              H.close(r24, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 892:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 901:
              handler = 2140;
              r24 = r1[3];
              r25 = r1[4];
              r26 = r1[5];
              r6 = r26;
              r1[6] = r4;
              r24[15] = r26;
              r27 = r24[0];
              r26 = r25[9];
              if (!(r27 === r26)) { block = 1064; continue; }
              r26 = r25[7];
              if (r26 === r18) { block = 1064; continue; }
              r26 = r25[28];
              r25 = r24[15];
              r25 = Reflect.apply(r26, r20, [r25]);
              r24[8] = r25;
              r24 = r24[8];
              if (!(r24 === r13)) { block = 1505; continue; }
              r26 = r1[3];
              r27 = r1[4];
              r25 = r27[12];
              r24 = {};
              r31 = r27[7];
              r32 = r24;
              r28 = H.spread(r32, r31);
              r28 = r26[8];
              H.own(r24, "status", r28);
              r27 = r27[29];
              r26 = r26[15];
              r26 = Reflect.apply(r27, r20, [r26]);
              H.own(r24, "detail", r26);
              r24 = Reflect.apply(r25, r20, [r24]);
              r1[6] = r21;
              r24 = r1[1];
              H.close(r24, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1064:
              handler = 2140;
              r1[6] = r21;
              r24 = r1[1];
              H.close(r24, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1094:
              handler = 2140;
              r24 = r1[5];
              r6 = r24;
              r1[6] = r21;
              r25 = r1[1];
              H.close(r25, true);
              throw r24;
            case 1114:
              handler = 2140;
              if (r3 === r5) { block = 1759; continue; }
              if (r3 === r4) { block = 1736; continue; }
              r24 = r1[3];
              r24[3] = r0;
              r26 = H.globalValue("Array");
              r25 = r26.isArray;
              r24 = r24[3];
              r24 = r24.commits;
              r24 = Reflect.apply(r25, r26, [r24]);
              if (r24) { block = 1171; continue; }
              r25 = [];
              block = 1185; continue;
            case 1171:
              handler = 2140;
              r24 = r1[3];
              r24 = r24[3];
              r25 = r24.commits;
            case 1185:
              handler = 2140;
              r24 = r1[3];
              r24[2] = r25;
              r1[6] = r21;
              r25 = r1[4];
              r27 = r24[0];
              r26 = r25[9];
              if (!(r27 === r26)) { block = 1717; continue; }
              r25 = r25[7];
              if (r25 === r18) { block = 1717; continue; }
              r25 = [];
              r24[4] = r25;
              r24 = r24[2];
              r1[2] = r24;
              r25 = r24;
              r24 = H.begin(r25);
              r1[2] = r25;
              r1[1] = r24;
            case 1257:
              handler = 2140;
              r25 = r1[2];
              r24 = r1[1];
              step = H.next(r24); if (step) { r27 = step.value; } else { r24 = r27 = void 0; };
              r1[1] = r24;
              if (r24 === r20) { block = 1578; continue; }
              r25 = r1[3];
              r26 = r1[4];
              r1[6] = r4;
              r25[5] = r27;
              r28 = r25[0];
              r27 = r26[9];
              if (!(r28 === r27)) { block = 1552; continue; }
              r27 = r26[7];
              if (r27 === r18) { block = 1552; continue; }
              r28 = r26[1];
              r27 = r25[5];
              r26 = r25[1];
              r26 = r26.path;
              r26 = Reflect.apply(r28, r20, [r27, r26]);
              r25[6] = r26;
              r25 = r25[6];
              if (r25 === r15) { block = 1483; continue; }
              r28 = r1[3];
              r25 = r28[6];
              if (!(r25 === r20)) { block = 1505; continue; }
              r29 = r1[4];
              r1[6] = r7;
              r25 = r28[1];
              r27 = r25.api;
              r26 = r27.gitDiff;
              r25 = {};
              r30 = r29[22];
              r29 = r28[1];
              r31 = Reflect.apply(r30, r20, [r29]);
              r32 = r25;
              r29 = H.spread(r32, r31);
              r29 = r28[1];
              r29 = r29.path;
              H.own(r25, "path", r29);
              r28 = r28[5];
              r28 = r28.hash;
              H.own(r25, "commit", r28);
              r26 = Reflect.apply(r26, r27, [r25]);
              r1[7] = r16;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1483:
              handler = 2140;
              r25 = r1[3];
              r27 = r25[4];
              r26 = r27.push;
              r25 = r25[5];
              r25 = Reflect.apply(r26, r27, [r25]);
            case 1505:
              handler = 2140;
              r26 = r1[3];
              r25 = r1[4];
              r26 = r26[4];
              r26 = r26.length;
              r25 = r25[6];
              if (r26 >= r25) { block = 1539; continue; }
              r1[6] = r21;
              block = 1257; continue;
            case 1539:
              handler = 2140;
              r1[6] = r21;
              r25 = r1[1];
              H.close(r25, false);
              block = 1578; continue;
            case 1552:
              handler = 2140;
              r1[6] = r21;
              H.close(r24, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1578:
              handler = 2140;
              r27 = r1[3];
              r28 = r1[4];
              r25 = r27[0];
              r24 = r28[9];
              if (!(r25 === r24)) { block = 1698; continue; }
              r24 = r28[7];
              if (r24 === r18) { block = 1698; continue; }
              r27[9] = r18;
              r1[6] = r23;
              r24 = r27[1];
              r26 = r24.api;
              r25 = r26.gitDiff;
              r24 = {};
              r29 = r28[22];
              r28 = r27[1];
              r31 = Reflect.apply(r29, r20, [r28]);
              r32 = r24;
              r28 = H.spread(r32, r31);
              r27 = r27[1];
              r27 = r27.path;
              H.own(r24, "path", r27);
              r25 = Reflect.apply(r25, r26, [r24]);
              r1[7] = r17;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1698:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1717:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1736:
              handler = 2140;
              r1[6] = r21;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1759:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1768:
              handler = 2140;
              r26 = r1[3];
              r27 = r1[4];
              r24 = r1[5];
              r6 = r24;
              r1[6] = r21;
              r26[14] = r24;
              r25 = r26[0];
              r24 = r27[9];
              if (!(r25 === r24)) { block = 1890; continue; }
              r24 = r27[7];
              if (r24 === r18) { block = 1890; continue; }
              r25 = r27[12];
              r24 = {};
              r31 = r27[7];
              r32 = r24;
              r28 = H.spread(r32, r31);
              r29 = r27[28];
              r28 = r26[14];
              r28 = Reflect.apply(r29, r20, [r28]);
              H.own(r24, "status", r28);
              r27 = r27[29];
              r26 = r26[14];
              r26 = Reflect.apply(r27, r20, [r26]);
              H.own(r24, "detail", r26);
              r24 = Reflect.apply(r25, r20, [r24]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1890:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1909:
              handler = 2140;
              if (r3 === r5) { block = 2131; continue; }
              if (r3 === r4) { block = 2112; continue; }
              r1[4] = r19;
              r24 = H.scope(null);
              r1[3] = r24;
              r25 = r1[0];
              r24[0] = r25;
              r24[1] = r20;
              r24[2] = r20;
              r24[3] = r20;
              r24[4] = r20;
              r24[5] = r20;
              r24[6] = r20;
              r24[7] = r20;
              r24[8] = r20;
              r24[9] = r20;
              r24[10] = r20;
              r24[11] = r20;
              r24[12] = r20;
              r24[13] = r20;
              r25 = r19[7];
              if (r25 === r18) { block = 2093; continue; }
              r25 = r19[7];
              r28 = r25.target;
              r24[1] = r28;
              r1[6] = r5;
              r26 = r28.api;
              r25 = r26.gitLog;
              r24 = {};
              r27 = r19[22];
              r31 = Reflect.apply(r27, r20, [r28]);
              r32 = r24;
              r27 = H.spread(r32, r31);
              r27 = r19[5];
              H.own(r24, "limit", r27);
              r25 = Reflect.apply(r25, r26, [r24]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 2093:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 2112:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 2131:
              handler = 2140;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2140:
              handler = -1;
              r24 = caught;
              r6 = r24;
              r1[5] = r24;
              r24 = r1[6];
              if (r21 === r24) { block = 2205; continue; }
              if (r5 === r24) { block = 2196; continue; }
              if (r4 === r24) { block = 2187; continue; }
              if (r7 === r24) { block = 2178; continue; }
              r1[7] = r22;
              block = 94; continue;
            case 2178:
              handler = -1;
              r1[7] = r23;
              block = 94; continue;
            case 2187:
              handler = -1;
              r1[7] = r7;
              block = 94; continue;
            case 2196:
              handler = -1;
              r1[7] = r5;
              block = 94; continue;
            case 2205:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 2214:
              handler = -1;
              if (r3 === r5) { block = 2246; continue; }
              if (r3 === r4) { block = 2234; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2234:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2246:
              handler = -1;
              throw r0;
            case 2248:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35678 · ?anon_0_
  function make35678(env) {
    return H.capture(function fn35678(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 404; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 367; continue; }
              handler = 356;
              r2 = r4;
              r1[1] = r4;
              r5 = r1[2];
              r8 = 0;
              if (r8 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 356;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 356;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 356;
              r5 = 1;
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 328; continue; }
              r7 = env.p;
              r10 = r1[0];
              r11 = r7[7];
              r9 = null;
              if (r11 === r9) { block = 309; continue; }
              r9 = globalThis;
              r11 = H.globalValue("Number");
              r9 = r11.isInteger;
              r9 = Reflect.apply(r9, r11, [r10]);
              if (!r9) { block = 290; continue; }
              if (r10 < r8) { block = 290; continue; }
              r8 = r7[7];
              r8 = r8.versions;
              r8 = r8.length;
              if (r10 >= r8) { block = 290; continue; }
              r8 = r7[9];
              r9 = H.inc(r8);
              r7[9] = r9;
              r12 = r7[12];
              r11 = {};
              r13 = r7[7];
              r14 = r11;
              r8 = H.spread(r14, r13);
              H.own(r11, "selected", r10);
              r8 = "loading";
              H.own(r11, "status", r8);
              r8 = void 0;
              H.own(r11, "result", r8);
              r11 = Reflect.apply(r12, r8, [r11]);
              r7 = r7[26];
              r7 = Reflect.apply(r7, r8, [r9, r10]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 290:
              handler = 356;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 309:
              handler = 356;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 328:
              handler = 356;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 347:
              handler = 356;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 356:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 367:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 402; continue; }
              if (r3 === r4) { block = 390; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 390:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 402:
              handler = -1;
              throw r0;
            case 404:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35679 · ?anon_0_
  function make35679(env) {
    return H.capture(function fn35679(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 803; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = "";
              r11 = env.p;
              r10 = null;
              r9 = "binary";
              r8 = "ready";
              if (r15 === r7) { block = 769; continue; }
            case 63:
              handler = 734;
              r2 = r4;
              r1[7] = r4;
              r15 = r1[6];
              if (r14 === r15) { block = 474; continue; }
              if (r5 === r15) { block = 333; continue; }
              if (r3 === r5) { block = 324; continue; }
              if (r3 === r4) { block = 301; continue; }
              r15 = r1[2];
              r16 = r1[3];
              r15[1] = r0;
              r18 = r15[0];
              r17 = r16[9];
              if (!(r18 === r17)) { block = 278; continue; }
              r16 = r16[7];
              if (r16 === r10) { block = 278; continue; }
              r15 = r15[1];
              r15 = r15.binary;
              if (r15) { block = 217; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r16 = r18[12];
              r15 = {};
              r21 = r18[7];
              r22 = r15;
              r19 = H.spread(r22, r21);
              H.own(r15, "status", r8);
              r18 = r18[3];
              r17 = r17[1];
              r17 = Reflect.apply(r18, r13, [r17]);
              H.own(r15, "result", r17);
              r15 = Reflect.apply(r16, r13, [r15]);
              r1[5] = r14;
              block = 436; continue;
            case 217:
              handler = 734;
              r17 = r1[3];
              r16 = r17[12];
              r15 = {};
              r21 = r17[7];
              r22 = r15;
              r17 = H.spread(r22, r21);
              H.own(r15, "status", r9);
              H.own(r15, "result", r13);
              r15 = Reflect.apply(r16, r13, [r15]);
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 278:
              handler = 734;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 301:
              handler = 734;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 324:
              handler = 734;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 333:
              handler = 734;
              r17 = r1[2];
              r18 = r1[3];
              r15 = r1[4];
              r6 = r15;
              r1[5] = r14;
              r17[2] = r15;
              r16 = r17[0];
              r15 = r18[9];
              if (!(r16 === r15)) { block = 455; continue; }
              r15 = r18[7];
              if (r15 === r10) { block = 455; continue; }
              r16 = r18[12];
              r15 = {};
              r21 = r18[7];
              r22 = r15;
              r19 = H.spread(r22, r21);
              r20 = r18[28];
              r19 = r17[2];
              r19 = Reflect.apply(r20, r13, [r19]);
              H.own(r15, "status", r19);
              r18 = r18[29];
              r17 = r17[2];
              r17 = Reflect.apply(r18, r13, [r17]);
              H.own(r15, "detail", r17);
              r15 = Reflect.apply(r16, r13, [r15]);
            case 436:
              handler = 734;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 455:
              handler = 734;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 474:
              handler = 734;
              if (r3 === r5) { block = 725; continue; }
              if (r3 === r4) { block = 706; continue; }
              r1[3] = r11;
              r15 = H.scope(null);
              r1[2] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r16 = r1[1];
              r15[1] = r13;
              r15 = r11[7];
              if (r15 === r10) { block = 687; continue; }
              r15 = r11[7];
              r18 = r15.target;
              r15 = r15.versions;
              r19 = r15[r16];
              if (r19 === r13) { block = 668; continue; }
              r1[5] = r5;
              r17 = r18.api;
              r16 = r17.gitDiff;
              r15 = {};
              r20 = r11[22];
              r21 = Reflect.apply(r20, r13, [r18]);
              r22 = r15;
              r20 = H.spread(r22, r21);
              r18 = r18.path;
              H.own(r15, "path", r18);
              r18 = r19.hash;
              if (r18 === r12) { block = 624; continue; }
              r18 = {commit: null};
              r19 = r19.hash;
              r18.commit = r19;
              block = 626; continue;
            case 624:
              handler = 734;
              r18 = {};
            case 626:
              handler = 734;
              r22 = r15;
              r21 = r18;
              r18 = H.spread(r22, r21);
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 668:
              handler = 734;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 687:
              handler = 734;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 706:
              handler = 734;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 725:
              handler = 734;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 734:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r14 === r15) { block = 760; continue; }
              r1[6] = r5;
              block = 63; continue;
            case 760:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 769:
              handler = -1;
              if (r3 === r5) { block = 801; continue; }
              if (r3 === r4) { block = 789; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 789:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 801:
              handler = -1;
              throw r0;
            case 803:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37981
  function make37981(env) {
    return H.capture(function fn37981(arg1) {
      return arg1.root;
    }, env);
  }

  // F37982
  function make37982(env) {
    return H.capture(function fn37982(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F37983
  function make37983(env) {
    return H.capture(function fn37983(arg1) {
      return arg1.root;
    }, env);
  }

  // F37984
  function make37984(env) {
    return H.capture(function fn37984(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F37985
  function make37985(env) {
    return H.capture(function fn37985(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r3 = env;
            r6 = r3[0];
            r3 = r8.length;
            r0 = 1;
            r5 = r8;
            if (!(r3 > r0)) { block = 54; continue; }
            r7 = r8.replace;
            r4 = "";
            r3 = new RegExp("[\\\\/]+$", "");
            r5 = Reflect.apply(r7, r8, [r3, r4]);
          case 54:
            r4 = "";
            r3 = false;
            if (r5 === r4) { block = 151; continue; }
            r3 = false;
            if (r6 === r4) { block = 151; continue; }
            r3 = true;
            if (r6 === r5) { block = 151; continue; }
            r8 = "/";
            if (r5 === r8) { block = 141; continue; }
            r7 = "\\";
            if (r5 === r7) { block = 141; continue; }
            r4 = r6.startsWith;
            r4 = Reflect.apply(r4, r6, [r5]);
            r3 = false;
            if (!r4) { block = 151; continue; }
            r9 = r6.charAt;
            r4 = r5.length;
            r4 = Reflect.apply(r9, r6, [r4]);
            r1 = r4 === r8;
            if (r1) { block = 136; continue; }
            r1 = r4 === r7;
          case 136:
            r3 = r1;
            block = 151; continue;
          case 141:
            r4 = r6.startsWith;
            r3 = Reflect.apply(r4, r6, [r5]);
          case 151:
            return r3;
        }
      }
    }, env);
  }

  // F37986
  function make37986(env) {
    return H.capture(function fn37986(arg1, arg2) {
      const get_length = arg2.length;
      const get_length2 = arg1.length;
      return get_length - get_length2;
    }, env);
  }

  // F37987
  function make37987(env) {
    return H.capture(function fn37987(arg1) {
      const get_workspaceId = arg1.workspaceId;
      const value = env[0];
      const get_workspaceId2 = value.workspaceId;
      return get_workspaceId === get_workspaceId2;
    }, env);
  }

  // F37988
  function make37988(env) {
    return H.capture(function fn37988(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r5 = r3[11];
      r4 = arg2;
      r1 = r5 - r4;
      r3 = r3[9];
      r0 = 0;
      if (r3) {
        r0 = 1;
      }
      r4 = arg1;
      r3 = {version: null, hash: null, shortHash: null, time: null, subject: null};
      r0 = r1 - r0;
      r3.version = r0;
      r5 = r4.hash;
      r3.hash = r5;
      r5 = r4.shortHash;
      r3.shortHash = r5;
      r5 = r4.time;
      r3.time = r5;
      r4 = r4.subject;
      r3.subject = r4;
      return r3;
    }, env);
  }

  return make2987(void 0);
};
