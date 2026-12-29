// Metro 2897 · forgeAvailable
module.exports = function(H) {
  // F2898
  function make2898(env) {
    return H.capture(function module2897(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make18700(scope);
      scope[2] = make18702(scope);
      scope[3] = make18704(scope);
      scope[4] = make18706(scope);
      scope[5] = make18708(scope);
      scope[6] = make18710(scope);
      scope[7] = make18712(scope);
      scope[8] = make18714(scope);
      scope[9] = make18716(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.forgeAvailable = make18698(void 0);
      exports.forgeDiffHunks = make18717(void 0);
      exports.forgeErrorCode = make18718(void 0);
      exports.forgeMutationNeedsRead = make18719(void 0);
      exports.loadForgeChecks = make18703(scope);
      exports.loadForgeDiff = make18701(scope);
      exports.loadForgeReview = make18705(scope);
      exports.loadForgeState = make18699(scope);
      exports.loadWorktree = make18711(scope);
      exports.submitForgeReview = make18709(scope);
      exports.worktreeAction = make18713(scope);
      exports.worktreeCleanup = make18715(scope);
      exports.writeForgeReview = make18707(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F18698 · forgeAvailable
  function make18698(env) {
    return H.capture(function forgeAvailable(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.available;
      }
      r0 = true;
      r0 = r1 === r0;
      return r0;
    }, env);
  }

  // F18699 · loadForgeState
  function make18699(env) {
    return H.capture(function loadForgeState(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[1];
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

  // F18700 · _loadForgeState
  function make18700(env) {
    return H.capture(function _loadForgeState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29540(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[1] = r2;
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

  // F18701 · loadForgeDiff
  function make18701(env) {
    return H.capture(function loadForgeDiff(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[2];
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

  // F18702 · _loadForgeDiff
  function make18702(env) {
    return H.capture(function _loadForgeDiff() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29541(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[2] = r2;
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

  // F18703 · loadForgeChecks
  function make18703(env) {
    return H.capture(function loadForgeChecks(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[3];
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

  // F18704 · _loadForgeChecks
  function make18704(env) {
    return H.capture(function _loadForgeChecks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29542(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[3] = r2;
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

  // F18705 · loadForgeReview
  function make18705(env) {
    return H.capture(function loadForgeReview(arg1, arg2) {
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

  // F18706 · _loadForgeReview
  function make18706(env) {
    return H.capture(function _loadForgeReview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29543(r4);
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

  // F18707 · writeForgeReview
  function make18707(env) {
    return H.capture(function writeForgeReview(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F18708 · _writeForgeReview
  function make18708(env) {
    return H.capture(function _writeForgeReview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29544(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F18709 · submitForgeReview
  function make18709(env) {
    return H.capture(function submitForgeReview(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F18710 · _submitForgeReview
  function make18710(env) {
    return H.capture(function _submitForgeReview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29545(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F18711 · loadWorktree
  function make18711(env) {
    return H.capture(function loadWorktree(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F18712 · _loadWorktree
  function make18712(env) {
    return H.capture(function _loadWorktree() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29546(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F18713 · worktreeAction
  function make18713(env) {
    return H.capture(function worktreeAction(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F18714 · _worktreeAction
  function make18714(env) {
    return H.capture(function _worktreeAction() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29547(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F18715 · worktreeCleanup
  function make18715(env) {
    return H.capture(function worktreeCleanup(arg1, arg2, arg3) {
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

  // F18716 · _worktreeCleanup
  function make18716(env) {
    return H.capture(function _worktreeCleanup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29548(r0);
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

  // F18717 · forgeDiffHunks
  function make18717(env) {
    return H.capture(function forgeDiffHunks(arg1) {
      const get_hunks = arg1.hunks;
      const get_map = get_hunks.map;
      const value = make29549(void 0);
      return Reflect.apply(get_map, get_hunks, [value]);
    }, env);
  }

  // F18718 · forgeErrorCode
  function make18718(env) {
    return H.capture(function forgeErrorCode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (!r1) { block = 25; continue; }
            if (!(typeof r1 === "object")) { block = 25; continue; }
            r2 = "code";
            r0 = r2 in r1;
            if (r0) { block = 51; continue; }
          case 25:
            r2 = globalThis;
            r2 = H.globalValue("Error");
            r0 = r1 instanceof r2;
            r2 = "";
            if (!r0) { block = 49; continue; }
            r2 = r1.message;
          case 49:
            return r2;
          case 51:
            r2 = globalThis;
            r2 = H.globalValue("String");
            r1 = r1.code;
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F18719 · forgeMutationNeedsRead
  function make18719(env) {
    return H.capture(function forgeMutationNeedsRead(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 25; continue; }
            if (!(typeof r2 === "object")) { block = 25; continue; }
            r3 = "code";
            r0 = r3 in r2;
            if (r0) { block = 51; continue; }
          case 25:
            r3 = globalThis;
            r3 = H.globalValue("Error");
            r0 = r2 instanceof r3;
            r3 = "";
            if (!r0) { block = 49; continue; }
            r3 = r2.message;
          case 49:
            block = 71; continue;
          case 51:
            r4 = globalThis;
            r4 = H.globalValue("String");
            r2 = r2.code;
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r2]);
          case 71:
            r2 = "forge-stale";
            r0 = r3 === r2;
            if (r0) { block = 94; continue; }
            r2 = "forge-unknown";
            r0 = r3 === r2;
          case 94:
            if (r0) { block = 105; continue; }
            r2 = "stale";
            r0 = r3 === r2;
          case 105:
            if (r0) { block = 116; continue; }
            r2 = "unknown";
            r0 = r3 === r2;
          case 116:
            return r0;
        }
      }
    }, env);
  }

  // F29540
  function make29540(env) {
    return H.capture(function fn29540(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = 0;
      return H.generator(make35353(scope));
    }, env);
  }

  // F29541
  function make29541(env) {
    return H.capture(function fn29541(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make35354(scope));
    }, env);
  }

  // F29542
  function make29542(env) {
    return H.capture(function fn29542(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make35355(scope));
    }, env);
  }

  // F29543
  function make29543(env) {
    return H.capture(function fn29543(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make35356(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F29544
  function make29544(env) {
    return H.capture(function fn29544(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make35357(scope));
    }, env);
  }

  // F29545
  function make29545(env) {
    return H.capture(function fn29545(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make35358(scope));
    }, env);
  }

  // F29546
  function make29546(env) {
    return H.capture(function fn29546(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = 0;
      return H.generator(make35359(scope));
    }, env);
  }

  // F29547
  function make29547(env) {
    return H.capture(function fn29547(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make35360(scope));
    }, env);
  }

  // F29548
  function make29548(env) {
    return H.capture(function fn29548(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make35361(scope));
    }, env);
  }

  // F29549
  function make29549(env) {
    return H.capture(function fn29549(arg1) {
      const scope = H.scope(env);
      const get_oldStart = arg1.oldStart;
      scope[0] = get_oldStart;
      const get_newStart = arg1.newStart;
      scope[1] = get_newStart;
      const value = {header: null, lines: null};
      const get_oldStart2 = arg1.oldStart;
      const get_oldLines = arg1.oldLines;
      const get_newStart2 = arg1.newStart;
      const get_newLines = arg1.newLines;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "@@ -", [get_oldStart2, ",", get_oldLines, " +", get_newStart2, ",", get_newLines, " @@"]);
      value.header = value2;
      const get_lines = arg1.lines;
      const get_filter = get_lines.filter;
      const value3 = make35362(void 0);
      const value4 = Reflect.apply(get_filter, get_lines, [value3]);
      const get_map = value4.map;
      const value5 = make35363(scope);
      const value6 = Reflect.apply(get_map, value4, [value5]);
      value.lines = value6;
      return value;
    }, env);
  }

  // F35353 · ?anon_0_
  function make35353(env) {
    return H.capture(function fn35353(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 168; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 131; continue; }
              handler = 120;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 111; continue; }
              if (r3 === r4) { block = 92; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r5 = r8.gitForgeState;
              r7 = Reflect.apply(r5, r8, [r7]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 92:
              handler = 120;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 111:
              handler = 120;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 120:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 131:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 166; continue; }
              if (r3 === r4) { block = 154; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 154:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 166:
              handler = -1;
              throw r0;
            case 168:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35354 · ?anon_0_
  function make35354(env) {
    return H.capture(function fn35354(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 427; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 390; continue; }
              handler = 379;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 188; continue; }
              r5 = 1;
              if (r3 === r5) { block = 179; continue; }
              if (r3 === r4) { block = 160; continue; }
              r5 = r1[4];
              r5[1] = r0;
              r7 = r5[1];
              r7 = r7.headSha;
              r5 = r5[0];
              r5 = r5.headSha;
              if (!(r7 === r5)) { block = 129; continue; }
              r5 = r1[4];
              r7 = r5[1];
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 129:
              handler = 379;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r15 = "forge-stale";
              r16 = r7;
              r5 = Reflect.construct(r8, [r15]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 160:
              handler = 379;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 179:
              handler = 379;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 188:
              handler = 379;
              r5 = 1;
              if (r3 === r5) { block = 370; continue; }
              if (r3 === r4) { block = 351; continue; }
              r8 = H.scope(null);
              r1[4] = r8;
              r9 = r1[0];
              r10 = r1[1];
              r8[0] = r10;
              r13 = r1[2];
              r12 = r1[3];
              r7 = void 0;
              r8[1] = r7;
              r8 = r9.gitForgeDiff;
              r7 = {};
              r15 = r7;
              r14 = r10;
              r10 = H.spread(r15, r14);
              if (r13) { block = 266; continue; }
              r10 = {};
              block = 279; continue;
            case 266:
              handler = 379;
              r11 = {from: null};
              r11.from = r13;
              r10 = r11;
            case 279:
              handler = 379;
              r15 = r7;
              r14 = r10;
              r10 = H.spread(r15, r14);
              if (r12) { block = 296; continue; }
              r10 = {};
              block = 309; continue;
            case 296:
              handler = 379;
              r11 = {to: null};
              r11.to = r12;
              r10 = r11;
            case 309:
              handler = 379;
              r15 = r7;
              r14 = r10;
              r10 = H.spread(r15, r14);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 351:
              handler = 379;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 370:
              handler = 379;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 379:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 390:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 425; continue; }
              if (r3 === r4) { block = 413; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 413:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 425:
              handler = -1;
              throw r0;
            case 427:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35355 · ?anon_0_
  function make35355(env) {
    return H.capture(function fn35355(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 341; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 304; continue; }
              handler = 293;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 188; continue; }
              r5 = 1;
              if (r3 === r5) { block = 179; continue; }
              if (r3 === r4) { block = 160; continue; }
              r5 = r1[2];
              r5[1] = r0;
              r7 = r5[1];
              r7 = r7.headSha;
              r5 = r5[0];
              r5 = r5.headSha;
              if (!(r7 === r5)) { block = 129; continue; }
              r5 = r1[2];
              r7 = r5[1];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 129:
              handler = 293;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r11 = "forge-stale";
              r12 = r7;
              r5 = Reflect.construct(r8, [r11]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 160:
              handler = 293;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 179:
              handler = 293;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 188:
              handler = 293;
              r5 = 1;
              if (r3 === r5) { block = 284; continue; }
              if (r3 === r4) { block = 265; continue; }
              r10 = H.scope(null);
              r1[2] = r10;
              r9 = r1[0];
              r8 = r1[1];
              r10[0] = r8;
              r7 = void 0;
              r10[1] = r7;
              r7 = r9.gitForgeChecks;
              r7 = Reflect.apply(r7, r9, [r8]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 265:
              handler = 293;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 284:
              handler = 293;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 293:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 304:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 339; continue; }
              if (r3 === r4) { block = 327; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 327:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 339:
              handler = -1;
              throw r0;
            case 341:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35356 · ?anon_0_
  function make35356(env) {
    return H.capture(function fn35356(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 460; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 423; continue; }
              handler = 412;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 300; continue; }
              r5 = 1;
              if (r5 === r7) { block = 195; continue; }
              if (r3 === r5) { block = 186; continue; }
              if (r3 === r4) { block = 167; continue; }
              r7 = r1[3];
              r7[3] = r0;
              r8 = r7[3];
              r8 = r8.headSha;
              r7 = r7[1];
              r7 = r7.headSha;
              if (!(r8 === r7)) { block = 136; continue; }
              r7 = r1[3];
              r8 = r7[3];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 136:
              handler = 412;
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = void 0;
              r13 = "forge-stale";
              r14 = r8;
              r7 = Reflect.construct(r9, [r13]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 167:
              handler = 412;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 186:
              handler = 412;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 195:
              handler = 412;
              if (r3 === r5) { block = 291; continue; }
              if (r3 === r4) { block = 272; continue; }
              r10 = r1[3];
              r9 = r10[0];
              r8 = r9.gitForgeReview;
              r7 = {};
              r12 = r10[1];
              r13 = r7;
              r11 = H.spread(r13, r12);
              r10 = r10[2];
              H.own(r7, "fresh", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 272:
              handler = 412;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 291:
              handler = 412;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 300:
              handler = 412;
              r5 = 1;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 384; continue; }
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 353; continue; }
              r9 = false;
            case 353:
              handler = 412;
              r8[2] = r9;
              r8[3] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 384:
              handler = 412;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 403:
              handler = 412;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 412:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 423:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 458; continue; }
              if (r3 === r4) { block = 446; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 446:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 458:
              handler = -1;
              throw r0;
            case 460:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F35357 · ?anon_0_
  function make35357(env) {
    return H.capture(function fn35357(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 283; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 246; continue; }
              handler = 235;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 120; continue; }
              r5 = 1;
              if (r3 === r5) { block = 111; continue; }
              if (r3 === r4) { block = 92; continue; }
              r7 = r0.result;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 92:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 111:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 120:
              handler = 235;
              r5 = 1;
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 207; continue; }
              r9 = r1[0];
              r12 = r1[1];
              r11 = r1[2];
              r10 = r1[3];
              r8 = r9.gitForgeReviewWrite;
              r7 = {sessionId: null, url: null, write: null};
              r7.sessionId = r12;
              r7.url = r11;
              r7.write = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 207:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 226:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 235:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 246:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 269; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 269:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 281:
              handler = -1;
              throw r0;
            case 283:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F35358 · ?anon_0_
  function make35358(env) {
    return H.capture(function fn35358(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 283; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 246; continue; }
              handler = 235;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 120; continue; }
              r5 = 1;
              if (r3 === r5) { block = 111; continue; }
              if (r3 === r4) { block = 92; continue; }
              r7 = r0.result;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 92:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 111:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 120:
              handler = 235;
              r5 = 1;
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 207; continue; }
              r9 = r1[0];
              r12 = r1[1];
              r11 = r1[2];
              r10 = r1[3];
              r8 = r9.gitForgeSubmitReview;
              r7 = {sessionId: null, url: null, request: null};
              r7.sessionId = r12;
              r7.url = r11;
              r7.request = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 207:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 226:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 235:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 246:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 269; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 269:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 281:
              handler = -1;
              throw r0;
            case 283:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F35359 · ?anon_0_
  function make35359(env) {
    return H.capture(function fn35359(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 168; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 131; continue; }
              handler = 120;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 111; continue; }
              if (r3 === r4) { block = 92; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r5 = r8.gitWorktreeState;
              r7 = Reflect.apply(r5, r8, [r7]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 92:
              handler = 120;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 111:
              handler = 120;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 120:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 131:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 166; continue; }
              if (r3 === r4) { block = 154; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 154:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 166:
              handler = -1;
              throw r0;
            case 168:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35360 · ?anon_0_
  function make35360(env) {
    return H.capture(function fn35360(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 628; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 591; continue; }
              handler = 580;
              r2 = r4;
              r1[3] = r4;
              r8 = r1[4];
              r5 = 0;
              if (r5 === r8) { block = 289; continue; }
              r5 = 1;
              if (r5 === r8) { block = 234; continue; }
              if (r4 === r8) { block = 198; continue; }
              if (r6 === r8) { block = 162; continue; }
              r7 = 4;
              if (r7 === r8) { block = 126; continue; }
              if (r3 === r5) { block = 117; continue; }
              if (!(r3 === r4)) { block = 242; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 117:
              handler = 580;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 126:
              handler = 580;
              if (r3 === r5) { block = 153; continue; }
              if (!(r3 === r4)) { block = 242; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 153:
              handler = 580;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 162:
              handler = 580;
              if (r3 === r5) { block = 189; continue; }
              if (!(r3 === r4)) { block = 242; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 189:
              handler = 580;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 198:
              handler = 580;
              if (r3 === r5) { block = 225; continue; }
              if (!(r3 === r4)) { block = 242; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 225:
              handler = 580;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 234:
              handler = 580;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 261; continue; }
            case 242:
              handler = 580;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 261:
              handler = 580;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 280:
              handler = 580;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 289:
              handler = 580;
              r5 = 1;
              if (r3 === r5) { block = 571; continue; }
              if (r3 === r4) { block = 552; continue; }
              r9 = r1[0];
              r8 = r1[1];
              r10 = r1[2];
              r7 = "cancel";
              if (r10 === r7) { block = 514; continue; }
              r7 = "stop";
              if (r10 === r7) { block = 476; continue; }
              r7 = "retry";
              if (r10 === r7) { block = 438; continue; }
              r7 = "restore";
              if (r10 === r7) { block = 397; continue; }
              r7 = r9.gitWorktreeContinue;
              r10 = Reflect.apply(r7, r9, [r8]);
              r7 = 5;
              r1[4] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r10;
              return r7;
            case 397:
              handler = 580;
              r7 = r9.gitWorktreeRestore;
              r10 = Reflect.apply(r7, r9, [r8]);
              r7 = 4;
              r1[4] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r10;
              return r7;
            case 438:
              handler = 580;
              r7 = r9.gitWorktreeRetry;
              r10 = Reflect.apply(r7, r9, [r8]);
              r1[4] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r10;
              return r7;
            case 476:
              handler = 580;
              r7 = r9.gitWorktreeStop;
              r10 = Reflect.apply(r7, r9, [r8]);
              r1[4] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r10;
              return r7;
            case 514:
              handler = 580;
              r7 = r9.gitWorktreeCancel;
              r7 = Reflect.apply(r7, r9, [r8]);
              r1[4] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 552:
              handler = 580;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 571:
              handler = 580;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 580:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 591:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 626; continue; }
              if (r3 === r4) { block = 614; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 614:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 626:
              handler = -1;
              throw r0;
            case 628:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35361 · ?anon_0_
  function make35361(env) {
    return H.capture(function fn35361(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 173; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 136; continue; }
              handler = 125;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 97; continue; }
              r9 = r1[0];
              r8 = r1[1];
              r7 = r1[2];
              r5 = r9.gitWorktreeCleanup;
              r7 = Reflect.apply(r5, r9, [r8, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 97:
              handler = 125;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 116:
              handler = 125;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 125:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 136:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 171; continue; }
              if (r3 === r4) { block = 159; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 159:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 171:
              handler = -1;
              throw r0;
            case 173:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35362
  function make35362(env) {
    return H.capture(function fn35362(arg1) {
      const get_startsWith = arg1.startsWith;
      const value = Reflect.apply(get_startsWith, arg1, ["\\"]);
      return !value;
    }, env);
  }

  // F35363
  function make35363(env) {
    return H.capture(function fn35363(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r2 = r6.startsWith;
      r1 = "+";
      r1 = Reflect.apply(r2, r6, [r1]);
      r5 = "add";
      r4 = r5;
      if (!(r1)) {
        r2 = r6.startsWith;
        r1 = "-";
        r2 = Reflect.apply(r2, r6, [r1]);
        r1 = "context";
        if (r2) {
          r1 = "del";
        }
        r4 = r1;
      }
      r3 = env;
      r1 = {kind: null, text: null, oldLine: null, newLine: null};
      r1.kind = r4;
      r2 = r6.slice;
      r0 = 1;
      r2 = Reflect.apply(r2, r6, [r0]);
      r1.text = r2;
      r2 = null;
      if (!(r4 === r5)) {
        r2 = r3[0];
      }
      r1.oldLine = r2;
      r2 = "del";
      r6 = null;
      if (!(r4 === r2)) {
        r6 = r3[1];
      }
      r1.newLine = r6;
      if (!(r4 === r5)) {
        r5 = r3[0];
        r5 = r5 + r0;
        r3[0] = r5;
      }
      if (!(r4 === r2)) {
        r2 = r3[1];
        r2 = r2 + r0;
        r3[1] = r2;
      }
      return r1;
    }, env);
  }

  return make2898(void 0);
};
