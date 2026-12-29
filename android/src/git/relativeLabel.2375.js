// Metro 2375 · relativeLabel
module.exports = function(H) {
  // F2376
  function make2376(env) {
    return H.capture(function module2375(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make16447(void 0);
      scope[5] = make16448(void 0);
      scope[6] = make16449(scope);
      scope[7] = make16450(void 0);
      const fn_relativeLabel = make16451(scope);
      scope[8] = fn_relativeLabel;
      scope[9] = make16452(scope);
      scope[10] = make16453(scope);
      scope[12] = make16454(void 0);
      scope[13] = make16457(scope);
      scope[14] = make16459(scope);
      scope[15] = make16461(scope);
      scope[16] = make16463(scope);
      scope[17] = make16465(scope);
      scope[18] = make16467(scope);
      scope[19] = make16469(scope);
      scope[20] = make16471(scope);
      scope[21] = make16473(scope);
      scope[22] = make16475(scope);
      scope[23] = make16476(void 0);
      scope[24] = make16478(scope);
      scope[26] = make16479(scope);
      scope[27] = make16480(scope);
      scope[28] = make16482(scope);
      scope[29] = make16484(scope);
      scope[30] = make16486(scope);
      scope[31] = make16488(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cachedGitOverview = make16455(scope);
      exports.changeStaging = make16464(scope);
      exports.changeStagingAll = make16466(scope);
      exports.checkoutBranch = make16474(scope);
      exports.commitChanges = make16468(scope);
      exports.generateCommitMessage = make16470(scope);
      exports.loadCommitFiles = make16460(scope);
      exports.loadFileDiff = make16462(scope);
      exports.loadGitOverview = make16456(scope);
      exports.loadGitRepo = make16458(scope);
      exports.loadPrChecks = make16485(scope);
      exports.loadPrComments = make16487(scope);
      exports.loadPullRequests = make16477(scope);
      exports.markPrReady = make16481(scope);
      exports.mergePullRequest = make16483(scope);
      exports.pushBranch = make16472(scope);
      exports.relativeLabel = fn_relativeLabel;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = make16489(scope);
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[11] = value6;
      const value7 = ["PR_NOT_FOUND", "NO_PR", "CHECKS_FAILING", "MERGE_NOT_ALLOWED", "ALREADY_MERGED", "GH_AUTH", "GH_RATE_LIMITED", "GH_UNAVAILABLE"];
      scope[25] = value7;
      return void 0;
    }, env);
  }

  // F16447 · targetOf
  function make16447(env) {
    return H.capture(function targetOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = r4.workspaceId;
      if (!(r1)) {
        r0 = null;
        return r0;
      }
      r1 = {workspaceId: null};
      r2 = r4.workspaceId;
      r1.workspaceId = r2;
      r2 = r4.repo;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {repo: null};
        r4 = r4.repo;
        r3.repo = r4;
        r2 = r3;
      }
      r6 = r1;
      r5 = r2;
      r2 = H.spread(r6, r5);
      return r1;
    }, env);
  }

  // F16448 · toPageFile
  function make16448(env) {
    return H.capture(function toPageFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = {path: null};
            r2 = r1.path;
            r0.path = r2;
            r2 = r1.oldPath;
            if (r2) { block = 31; continue; }
            r2 = {};
            block = 50; continue;
          case 31:
            r3 = {oldPath: null};
            r4 = r1.oldPath;
            r3.oldPath = r4;
            r2 = r3;
          case 50:
            r8 = r0;
            r7 = r2;
            r2 = H.spread(r8, r7);
            r5 = r1.status;
            r4 = "A";
            r2 = r4;
            if (r5 === r4) { block = 122; continue; }
            r3 = "?";
            r2 = r4;
            if (r5 === r3) { block = 122; continue; }
            r2 = "D";
            if (r5 === r2) { block = 122; continue; }
            r3 = "R";
            if (r5 === r3) { block = 119; continue; }
            r2 = "M";
            r4 = "C";
            if (!(r5 === r4)) { block = 122; continue; }
          case 119:
            r2 = r3;
          case 122:
            H.own(r0, "status", r2);
            r2 = r1.additions;
            H.own(r0, "additions", r2);
            r2 = r1.deletions;
            H.own(r0, "deletions", r2);
            r2 = r1.binary;
            H.own(r0, "binary", r2);
            r1 = r1.stage;
            H.own(r0, "stage", r1);
            r1 = [];
            H.own(r0, "hunks", r1);
            return r0;
        }
      }
    }, env);
  }

  // F16449 · pageFilesOf
  function make16449(env) {
    return H.capture(function pageFilesOf(arg1) {
      const get_staged = arg1.staged;
      const get_map = get_staged.map;
      const value = env[5];
      const value2 = Reflect.apply(get_map, get_staged, [value]);
      const value3 = [];
      const value4 = H.append(value3, value2, 0);
      const get_unstaged = arg1.unstaged;
      const get_map2 = get_unstaged.map;
      const value5 = Reflect.apply(get_map2, get_unstaged, [value]);
      const value6 = H.append(value3, value5, value4);
      const get_untracked = arg1.untracked;
      const get_map3 = get_untracked.map;
      const value7 = Reflect.apply(get_map3, get_untracked, [value]);
      const value8 = H.append(value3, value7, value6);
      const get_conflicted = arg1.conflicted;
      const get_map4 = get_conflicted.map;
      const value9 = make27021(void 0);
      const value10 = Reflect.apply(get_map4, get_conflicted, [value9]);
      H.append(value3, value10, value8);
      return value3;
    }, env);
  }

  // F16450 · toPageRepo
  function make16450(env) {
    return H.capture(function toPageRepo(arg1) {
      const value = {root: null, name: null, relative: null, kind: null, branch: null, detached: null, main: null};
      const get_root = arg1.root;
      value.root = get_root;
      const get_name = arg1.name;
      value.name = get_name;
      const get_relative = arg1.relative;
      value.relative = get_relative;
      const get_kind = arg1.kind;
      value.kind = get_kind;
      const get_branch = arg1.branch;
      value.branch = get_branch;
      const get_detached = arg1.detached;
      value.detached = get_detached;
      const get_main = arg1.main;
      value.main = get_main;
      return value;
    }, env);
  }

  // F16451 · relativeLabel
  function make16451(env) {
    return H.capture(function relativeLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r9 = arguments[1];
      r1 = void 0;
      if (!(!(r9 === r1))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r9 = Reflect.apply(r2, r3, []);
      }
      r3 = arguments[2];
      if (!(!(r3 === r1))) {
        r2 = env;
        r3 = r2[3];
      }
      r5 = arg1;
      if (!(r5)) {
        r2 = "";
        return r2;
      }
      r7 = globalThis;
      r4 = H.globalValue("Date");
      r2 = r4.parse;
      r8 = Reflect.apply(r2, r4, [r5]);
      r4 = H.globalValue("Number");
      r2 = r4.isFinite;
      r2 = Reflect.apply(r2, r4, [r8]);
      if (!(r2)) {
        r2 = "";
        return r2;
      }
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r6 = H.globalValue("Math");
      r2 = r6.round;
      r8 = r9 - r8;
      r0 = 60000;
      r0 = r8 / r0;
      r2 = Reflect.apply(r2, r6, [r0]);
      r0 = 0;
      r2 = Reflect.apply(r4, r5, [r0, r2]);
      r0 = 1;
      if (!(r2 < r0)) {
        r0 = 60;
        if (!(r2 < r0)) {
          r5 = H.globalValue("Math");
          r4 = r5.round;
          r0 = r2 / r0;
          r4 = Reflect.apply(r4, r5, [r0]);
          r0 = 24;
          if (!(r4 < r0)) {
            r6 = H.globalValue("Math");
            r5 = r6.round;
            r0 = r4 / r0;
            r5 = Reflect.apply(r5, r6, [r0]);
            r0 = 30;
            if (!(r5 < r0)) {
              r8 = H.globalValue("Math");
              r6 = r8.round;
              r0 = r5 / r0;
              r6 = Reflect.apply(r6, r8, [r0]);
              r0 = 12;
              if (!(r6 < r0)) {
                r8 = {count: null};
                r9 = H.globalValue("Math");
                r7 = r9.round;
                r0 = r6 / r0;
                r7 = Reflect.apply(r7, r9, [r0]);
                r8.count = r7;
                r7 = "git.time.yearsAgo";
                r7 = Reflect.apply(r3, r1, [r7, r8]);
                return r7;
              }
              r7 = {count: null};
              r7.count = r6;
              r6 = "git.time.monthsAgo";
              r6 = Reflect.apply(r3, r1, [r6, r7]);
              return r6;
            }
            r6 = {count: null};
            r6.count = r5;
            r5 = "git.time.daysAgo";
            r5 = Reflect.apply(r3, r1, [r5, r6]);
            return r5;
          }
          r5 = {count: null};
          r5.count = r4;
          r4 = "git.time.hoursAgo";
          r4 = Reflect.apply(r3, r1, [r4, r5]);
          return r4;
        }
        r4 = {count: null};
        r4.count = r2;
        r2 = "git.time.minutesAgo";
        r2 = Reflect.apply(r3, r1, [r2, r4]);
        return r2;
      }
      r2 = "git.time.justNow";
      r2 = Reflect.apply(r3, r1, [r2]);
      return r2;
    }, env);
  }

  // F16452 · toPageCommits
  function make16452(env) {
    return H.capture(function toPageCommits(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      const get_map = arg1.map;
      const value = make27022(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F16453 · toPageOverview
  function make16453(env) {
    return H.capture(function toPageOverview(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r7 = arg3;
      r2 = r3.remote;
      if (!(r2)) {
        r1 = "git.repo.local";
        r0 = void 0;
        r2 = Reflect.apply(r7, r0, [r1]);
      }
      r1 = {remote: null};
      r1.remote = r2;
      r2 = r3.githubRepo;
      if (!(r2)) {
        r2 = {};
      } else {
        r4 = {githubRepo: null};
        r5 = r3.githubRepo;
        r4.githubRepo = r5;
        r2 = r4;
      }
      r10 = r1;
      r9 = r2;
      r2 = H.spread(r10, r9);
      r2 = r3.githubError;
      if (!(r2)) {
        r2 = {};
      } else {
        r4 = {githubError: null};
        r5 = r3.githubError;
        r4.githubError = r5;
        r2 = r4;
      }
      r10 = r1;
      r9 = r2;
      r2 = H.spread(r10, r9);
      r2 = r3.github;
      if (!(r2)) {
        r2 = {};
      } else {
        r4 = {github: null};
        r5 = {owner: null, repo: null, stars: null, forks: null, watchers: null};
        r6 = r3.github;
        r6 = r6.owner;
        r5.owner = r6;
        r6 = r3.github;
        r6 = r6.repo;
        r5.repo = r6;
        r6 = r3.github;
        r6 = r6.stars;
        r5.stars = r6;
        r6 = r3.github;
        r6 = r6.forks;
        r5.forks = r6;
        r6 = r3.github;
        r6 = r6.watchers;
        r5.watchers = r6;
        r4.github = r5;
        r2 = r4;
      }
      r4 = env;
      r6 = arg2;
      r10 = r1;
      r9 = r2;
      r2 = H.spread(r10, r9);
      r2 = r3.languages;
      H.own(r1, "languages", r2);
      r2 = {files: null, lines: null, commits: null, contributors: null, additions30d: null, deletions30d: null, firstCommit: null, lastCommit: null, tags: null, weeklyCommits: null, truncated: null};
      r5 = r3.code;
      r5 = r5.files;
      r2.files = r5;
      r5 = r3.code;
      r5 = r5.lines;
      r2.lines = r5;
      r5 = r3.code;
      r5 = r5.commits;
      r2.commits = r5;
      r5 = r3.code;
      r5 = r5.contributors;
      r2.contributors = r5;
      r5 = r3.code;
      r5 = r5.additions30d;
      r2.additions30d = r5;
      r5 = r3.code;
      r5 = r5.deletions30d;
      r2.deletions30d = r5;
      r5 = r4[8];
      r4 = r3.code;
      r4 = r4.firstCommit;
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4, r6, r7]);
      r2.firstCommit = r4;
      r4 = r3.code;
      r4 = r4.lastCommit;
      r4 = Reflect.apply(r5, r0, [r4, r6, r7]);
      r2.lastCommit = r4;
      r4 = r3.code;
      r4 = r4.tags;
      r2.tags = r4;
      r4 = r3.code;
      r4 = r4.weeklyCommits;
      r2.weeklyCommits = r4;
      r3 = r3.code;
      r3 = r3.truncated;
      r2.truncated = r3;
      H.own(r1, "code", r2);
      return r1;
    }, env);
  }

  // F16454 · overviewCacheKey
  function make16454(env) {
    return H.capture(function overviewCacheKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r0 = arg1;
      r5 = r0.deviceId;
      if (!(r5)) {
        r5 = "";
      }
      r4 = r0.workspaceId;
      if (!(r4)) {
        r4 = "";
      }
      r3 = r0.repo;
      if (!(r3)) {
        r3 = "";
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r11 = "";
      r10 = r5;
      r9 = r1;
      r8 = r4;
      r7 = r1;
      r6 = r3;
      r0 = Reflect.apply(r2, r11, [r10, r9, r8, r7, r6]);
      return r0;
    }, env);
  }

  // F16455 · cachedGitOverview
  function make16455(env) {
    return H.capture(function cachedGitOverview(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = arg1;
      r2 = env;
      r3 = r2[11];
      r2 = r3.get;
      r8 = r1.deviceId;
      if (!(r8)) {
        r8 = "";
      }
      r7 = r1.workspaceId;
      if (!(r7)) {
        r7 = "";
      }
      r6 = r1.repo;
      if (!(r6)) {
        r6 = "";
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = ":";
      r14 = "";
      r13 = r8;
      r12 = r4;
      r11 = r7;
      r10 = r4;
      r9 = r6;
      r1 = Reflect.apply(r5, r14, [r13, r12, r11, r10, r9]);
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F16456 · loadGitOverview
  function make16456(env) {
    return H.capture(function loadGitOverview(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F16457 · _loadGitOverview
  function make16457(env) {
    return H.capture(function _loadGitOverview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27023(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F16458 · loadGitRepo
  function make16458(env) {
    return H.capture(function loadGitRepo(arg1, arg2) {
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

  // F16459 · _loadGitRepo
  function make16459(env) {
    return H.capture(function _loadGitRepo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27024(r4);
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

  // F16460 · loadCommitFiles
  function make16460(env) {
    return H.capture(function loadCommitFiles(arg1, arg2, arg3) {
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

  // F16461 · _loadCommitFiles
  function make16461(env) {
    return H.capture(function _loadCommitFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27025(r4);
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

  // F16462 · loadFileDiff
  function make16462(env) {
    return H.capture(function loadFileDiff(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F16463 · _loadFileDiff
  function make16463(env) {
    return H.capture(function _loadFileDiff() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27026(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F16464 · changeStaging
  function make16464(env) {
    return H.capture(function changeStaging(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F16465 · _changeStaging
  function make16465(env) {
    return H.capture(function _changeStaging() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27027(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F16466 · changeStagingAll
  function make16466(env) {
    return H.capture(function changeStagingAll(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F16467 · _changeStagingAll
  function make16467(env) {
    return H.capture(function _changeStagingAll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27028(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F16468 · commitChanges
  function make16468(env) {
    return H.capture(function commitChanges(arg1, arg2, arg3) {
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

  // F16469 · _commitChanges
  function make16469(env) {
    return H.capture(function _commitChanges() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27029(r4);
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

  // F16470 · generateCommitMessage
  function make16470(env) {
    return H.capture(function generateCommitMessage(arg1, arg2, arg3, arg4) {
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

  // F16471 · _generateCommitMessage
  function make16471(env) {
    return H.capture(function _generateCommitMessage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27030(r4);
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

  // F16472 · pushBranch
  function make16472(env) {
    return H.capture(function pushBranch(arg1, arg2) {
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

  // F16473 · _pushBranch
  function make16473(env) {
    return H.capture(function _pushBranch() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27031(r4);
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

  // F16474 · checkoutBranch
  function make16474(env) {
    return H.capture(function checkoutBranch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F16475 · _checkoutBranch
  function make16475(env) {
    return H.capture(function _checkoutBranch() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27032(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F16476 · prScope
  function make16476(env) {
    return H.capture(function prScope(arg1) {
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

  // F16477 · loadPullRequests
  function make16477(env) {
    return H.capture(function loadPullRequests(arg1, arg2) {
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

  // F16478 · _loadPullRequests
  function make16478(env) {
    return H.capture(function _loadPullRequests() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27033(r4);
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

  // F16479 · prErrorMessage
  function make16479(env) {
    return H.capture(function prErrorMessage(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r3 = "";
      r2 = r3;
      if (r1) {
        r2 = r3;
        if (!(!(typeof r1 === "object"))) {
          r4 = "code";
          r0 = r4 in r1;
          r2 = r3;
          if (r0) {
            r3 = globalThis;
            r3 = H.globalValue("String");
            r1 = r1.code;
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r1]);
          }
        }
      }
      r1 = env;
      r3 = r1[25];
      r1 = r3.includes;
      r1 = Reflect.apply(r1, r3, [r2]);
      r4 = r2;
      if (!(r1)) {
        r1 = arg2;
        return r1;
      }
      r2 = arg3;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r1 = "git.pr.code.";
      r1 = Reflect.apply(r3, r1, [r4]);
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F16480 · requirePrScope
  function make16480(env) {
    return H.capture(function requirePrScope(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = r4.workspaceId;
      if (!(r1)) {
        r1 = env;
        r2 = arg2;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[5];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r5 = r1.ApiError;
        r1 = "git.repo.notRegisteredShort";
        r6 = Reflect.apply(r2, r0, [r1]);
        r2 = void 0;
        r7 = "NOT_A_REPO";
        r8 = r2;
        r1 = Reflect.construct(r5, [r7, r6]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r1 = {workspaceId: null};
      r2 = r4.workspaceId;
      r1.workspaceId = r2;
      r2 = r4.repo;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {repo: null};
        r4 = r4.repo;
        r3.repo = r4;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  // F16481 · markPrReady
  function make16481(env) {
    return H.capture(function markPrReady(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[28];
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

  // F16482 · _markPrReady
  function make16482(env) {
    return H.capture(function _markPrReady() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27034(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[28] = r2;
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

  // F16483 · mergePullRequest
  function make16483(env) {
    return H.capture(function mergePullRequest(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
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

  // F16484 · _mergePullRequest
  function make16484(env) {
    return H.capture(function _mergePullRequest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27035(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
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

  // F16485 · loadPrChecks
  function make16485(env) {
    return H.capture(function loadPrChecks(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[30];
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

  // F16486 · _loadPrChecks
  function make16486(env) {
    return H.capture(function _loadPrChecks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27036(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[30] = r2;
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

  // F16487 · loadPrComments
  function make16487(env) {
    return H.capture(function loadPrComments(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[31];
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

  // F16488 · _loadPrComments
  function make16488(env) {
    return H.capture(function _loadPrComments() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27037(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[31] = r2;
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

  // F16489 · sourceText
  function make16489(env) {
    return H.capture(function sourceText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[4];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F27021
  function make27021(env) {
    return H.capture(function fn27021(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = {path: null};
            r0 = r2.path;
            r1.path = r0;
            r0 = r2.oldPath;
            if (r0) { block = 31; continue; }
            r0 = {};
            block = 50; continue;
          case 31:
            r3 = {oldPath: null};
            r4 = r2.oldPath;
            r3.oldPath = r4;
            r0 = r3;
          case 50:
            r8 = r1;
            r7 = r0;
            r0 = H.spread(r8, r7);
            r5 = r2.status;
            r4 = "A";
            r3 = r4;
            if (r5 === r4) { block = 122; continue; }
            r0 = "?";
            r3 = r4;
            if (r5 === r0) { block = 122; continue; }
            r3 = "D";
            if (r5 === r3) { block = 122; continue; }
            r0 = "R";
            if (r5 === r0) { block = 119; continue; }
            r3 = "M";
            r4 = "C";
            if (!(r5 === r4)) { block = 122; continue; }
          case 119:
            r3 = r0;
          case 122:
            r0 = {};
            H.own(r1, "status", r3);
            r3 = r2.additions;
            H.own(r1, "additions", r3);
            r3 = r2.deletions;
            H.own(r1, "deletions", r3);
            r3 = r2.binary;
            H.own(r1, "binary", r3);
            r2 = r2.stage;
            H.own(r1, "stage", r2);
            r2 = [];
            H.own(r1, "hunks", r2);
            r8 = r0;
            r7 = r1;
            r1 = H.spread(r8, r7);
            r1 = "M";
            H.own(r0, "status", r1);
            return r0;
        }
      }
    }, env);
  }

  // F27022
  function make27022(env) {
    return H.capture(function fn27022(arg1) {
      const value = {hash: null, shortHash: null, author: null, time: null, subject: null, filesChanged: null, additions: null, deletions: null, files: null};
      const get_hash = arg1.hash;
      value.hash = get_hash;
      const get_shortHash = arg1.shortHash;
      value.shortHash = get_shortHash;
      const get_author = arg1.author;
      value.author = get_author;
      const get_p = env.p;
      const value2 = get_p[8];
      const get_time = arg1.time;
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value2(get_time, value3, value4);
      value.time = value5;
      const get_subject = arg1.subject;
      value.subject = get_subject;
      const get_filesChanged = arg1.filesChanged;
      value.filesChanged = get_filesChanged;
      const get_additions = arg1.additions;
      value.additions = get_additions;
      const get_deletions = arg1.deletions;
      value.deletions = get_deletions;
      const value6 = [];
      value.files = value6;
      return value;
    }, env);
  }

  // F27023
  function make27023(env) {
    return H.capture(function fn27023(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      const value2 = arguments[3];
      scope[3] = value2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value3 = H.generator(make34023(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F27024
  function make27024(env) {
    return H.capture(function fn27024(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[11] = 0;
      scope[12] = 0;
      scope[10] = 0;
      const value2 = H.generator(make34024(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27025
  function make27025(env) {
    return H.capture(function fn27025(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make34025(scope));
    }, env);
  }

  // F27026
  function make27026(env) {
    return H.capture(function fn27026(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = 0;
      return H.generator(make34026(scope));
    }, env);
  }

  // F27027
  function make27027(env) {
    return H.capture(function fn27027(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make34027(scope));
    }, env);
  }

  // F27028
  function make27028(env) {
    return H.capture(function fn27028(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make34028(scope));
    }, env);
  }

  // F27029
  function make27029(env) {
    return H.capture(function fn27029(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = 0;
      return H.generator(make34029(scope));
    }, env);
  }

  // F27030
  function make27030(env) {
    return H.capture(function fn27030(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make34030(scope));
    }, env);
  }

  // F27031
  function make27031(env) {
    return H.capture(function fn27031(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make34031(scope));
    }, env);
  }

  // F27032
  function make27032(env) {
    return H.capture(function fn27032(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[6] = 0;
      scope[7] = 0;
      const value2 = H.generator(make34032(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27033
  function make27033(env) {
    return H.capture(function fn27033(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make34033(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27034
  function make27034(env) {
    return H.capture(function fn27034(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make34034(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27035
  function make27035(env) {
    return H.capture(function fn27035(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make34035(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27036
  function make27036(env) {
    return H.capture(function fn27036(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make34036(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27037
  function make27037(env) {
    return H.capture(function fn27037(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make34037(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F34023 · ?anon_0_
  function make34023(env) {
    return H.capture(function fn34023(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 868; continue; }
              r0 = arg2;
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r15 = 0;
              r14 = void 0;
              r5 = 1;
              r12 = env.p;
              r11 = "git.repo.notRegistered";
              r10 = "git.repo.overviewFailed";
              r9 = "git.repo.offline";
              r8 = globalThis;
              if (r16 === r7) { block = 834; continue; }
            case 63:
              handler = 799;
              r2 = r4;
              r1[9] = r4;
              r16 = r1[8];
              if (r15 === r16) { block = 657; continue; }
              if (r5 === r16) { block = 447; continue; }
              if (r4 === r16) { block = 264; continue; }
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 232; continue; }
              r16 = r1[4];
              r17 = r1[5];
              r16[5] = r0;
              r21 = r17[10];
              r20 = r16[5];
              r19 = H.globalValue("Date");
              r18 = r19.now;
              r19 = Reflect.apply(r18, r19, []);
              r18 = r16[3];
              r18 = Reflect.apply(r21, r14, [r20, r19, r18]);
              r16[6] = r18;
              r20 = r17[11];
              r19 = r20.set;
              r18 = r17[12];
              r17 = r16[1];
              r18 = Reflect.apply(r18, r14, [r17]);
              r17 = r16[6];
              r17 = Reflect.apply(r19, r20, [r18, r17]);
              r17 = {kind: "ready", overview: null};
              r16 = r16[6];
              r17.overview = r16;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 232:
              handler = 799;
              r1[7] = r15;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 255:
              handler = 799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 264:
              handler = 799;
              r17 = r1[4];
              r16 = r1[5];
              r18 = r1[6];
              r6 = r18;
              r1[7] = r15;
              r17[7] = r18;
              r17 = r17[7];
              r18 = r16[0];
              r16 = r16[1];
              r16 = r16[5];
              r16 = Reflect.apply(r18, r14, [r16]);
              r16 = r16.ApiError;
              r18 = r17 instanceof r16;
              r16 = r1[4];
              r17 = {kind: "error", message: null};
              if (r18) { block = 367; continue; }
              r18 = r16[3];
              r18 = Reflect.apply(r18, r14, [r9]);
              r17.message = r18;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r17;
              return r18;
            case 367:
              handler = 799;
              r18 = r1[5];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[6];
              r18 = Reflect.apply(r19, r14, [r18]);
              r19 = r18.errMsg;
              r18 = r16[7];
              r16 = r16[3];
              r16 = Reflect.apply(r19, r14, [r18, r16]);
              if (r16) { block = 424; continue; }
              r18 = r1[4];
              r18 = r18[3];
              r16 = Reflect.apply(r18, r14, [r10]);
            case 424:
              handler = 799;
              r17.message = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 447:
              handler = 799;
              if (r3 === r5) { block = 648; continue; }
              if (r3 === r4) { block = 629; continue; }
              r16 = r1[4];
              r17 = r1[5];
              r18 = r17[4];
              r17 = r16[1];
              r17 = Reflect.apply(r18, r14, [r17]);
              r16[4] = r17;
              r16 = r16[4];
              r19 = r1[4];
              if (r16) { block = 539; continue; }
              r17 = {kind: "error", message: null};
              r16 = r19[3];
              r16 = Reflect.apply(r16, r14, [r11]);
              r17.message = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 539:
              handler = 799;
              r1[7] = r5;
              r18 = r19[0];
              r17 = r18.gitOverview;
              r16 = {};
              r23 = r19[4];
              r24 = r16;
              r20 = H.spread(r24, r23);
              r19 = r19[2];
              if (r19) { block = 577; continue; }
              r19 = {};
              block = 587; continue;
            case 577:
              handler = 799;
              r19 = {fresh: true};
            case 587:
              handler = 799;
              r24 = r16;
              r23 = r19;
              r19 = H.spread(r24, r23);
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 629:
              handler = 799;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 648:
              handler = 799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 657:
              handler = 799;
              if (r3 === r5) { block = 790; continue; }
              if (r3 === r4) { block = 771; continue; }
              r1[5] = r12;
              r16 = H.scope(null);
              r1[4] = r16;
              r16[2] = r14;
              r16[3] = r14;
              r17 = r1[0];
              r16[0] = r17;
              r17 = r1[1];
              r16[1] = r17;
              r17 = r1[2];
              if (!(r17 === r14)) { block = 716; continue; }
              r17 = false;
            case 716:
              handler = 799;
              r16[2] = r17;
              r17 = r1[3];
              if (!(r17 === r14)) { block = 732; continue; }
              r17 = r12[3];
            case 732:
              handler = 799;
              r16[3] = r17;
              r16[4] = r14;
              r16[5] = r14;
              r16[6] = r14;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: void 0, done: false};
              return r16;
            case 771:
              handler = 799;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 790:
              handler = 799;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 799:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[6] = r16;
              r16 = r1[7];
              if (r15 === r16) { block = 825; continue; }
              r1[8] = r4;
              block = 63; continue;
            case 825:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 834:
              handler = -1;
              if (r3 === r5) { block = 866; continue; }
              if (r3 === r4) { block = 854; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 854:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 866:
              handler = -1;
              throw r0;
            case 868:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34024 · ?anon_0_
  function make34024(env) {
    return H.capture(function fn34024(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1584; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r20 = 0;
              r19 = void 0;
              r5 = 1;
              r18 = env.p;
              r17 = globalThis;
              r16 = 30;
              r15 = "git.repo.notRegistered";
              r14 = "git.repo.readFailed";
              r13 = "GIT_UNAVAILABLE";
              r12 = "NOT_A_REPO";
              r11 = "git.repo.offline";
              r10 = null;
              r9 = "";
              r8 = "detached@";
              if (r21 === r7) { block = 1550; continue; }
            case 90:
              handler = 1515;
              r2 = r4;
              r1[12] = r4;
              r21 = r1[11];
              if (r20 === r21) { block = 1378; continue; }
              if (r5 === r21) { block = 1076; continue; }
              if (r4 === r21) { block = 771; continue; }
              if (r3 === r5) { block = 762; continue; }
              if (r3 === r4) { block = 739; continue; }
              r1[3] = r0;
              r21 = r0;
              r23 = H.begin(r21);
              r1[3] = r21;
              r1[4] = r19;
              r22 = r23;
              step = H.next(r22); if (step) { r21 = step.value; } else { r22 = r21 = void 0; };
              r25 = r22;
              r22 = r25 === r19;
              if (r22) { block = 175; continue; }
              r1[4] = r21;
            case 175:
              handler = 1515;
              r23 = r1[7];
              r21 = r1[4];
              r23[5] = r21;
              r1[4] = r19;
              r24 = r25;
              if (r22) { block = 231; continue; }
              r23 = r1[3];
              r21 = r25;
              step = H.next(r21); if (step) { r25 = step.value; } else { r21 = r25 = void 0; };
              r23 = r21 === r19;
              r22 = r23;
              r24 = r21;
              if (r23) { block = 231; continue; }
              r1[4] = r25;
              r22 = r23;
              r24 = r21;
            case 231:
              handler = 1515;
              r23 = r1[7];
              r21 = r1[4];
              r23[6] = r21;
              r1[4] = r19;
              r25 = r24;
              if (r22) { block = 287; continue; }
              r23 = r1[3];
              r21 = r24;
              step = H.next(r21); if (step) { r24 = step.value; } else { r21 = r24 = void 0; };
              r23 = r21 === r19;
              r22 = r23;
              r25 = r21;
              if (r23) { block = 287; continue; }
              r1[4] = r24;
              r22 = r23;
              r25 = r21;
            case 287:
              handler = 1515;
              r23 = r1[7];
              r21 = r1[4];
              r23[7] = r21;
              r1[4] = r19;
              r21 = r25;
              if (r22) { block = 343; continue; }
              r24 = r1[3];
              r23 = r25;
              step = H.next(r23); if (step) { r25 = step.value; } else { r23 = r25 = void 0; };
              r24 = r23 === r19;
              r22 = r24;
              r21 = r23;
              if (r24) { block = 343; continue; }
              r1[4] = r25;
              r22 = r24;
              r21 = r23;
            case 343:
              handler = 1515;
              r24 = r1[7];
              r23 = r1[4];
              r24[8] = r23;
              if (r22) { block = 361; continue; }
              H.close(r21, false);
            case 361:
              handler = 1515;
              r22 = r1[7];
              r21 = {project: null, branch: null, upstream: null, ahead: null, behind: null, author: "", files: null, commits: null, branches: null, repos: null, reposTruncated: null};
              r23 = r22[1];
              r23 = r23.name;
              r21.project = r23;
              r22 = r22[5];
              r23 = r22.detached;
              r22 = r1[7];
              r22 = r22[5];
              if (r23) { block = 423; continue; }
              r23 = r22.branch;
              if (r23) { block = 421; continue; }
              r23 = r9;
            case 421:
              handler = 1515;
              block = 451; continue;
            case 423:
              handler = 1515;
              r24 = r22.head;
              if (r24) { block = 435; continue; }
              r24 = r9;
            case 435:
              handler = 1515;
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r23 = Reflect.apply(r22, r8, [r24]);
            case 451:
              handler = 1515;
              r22 = r1[7];
              r21.branch = r23;
              r22 = r22[5];
              r23 = r22.upstream;
              if (r23) { block = 475; continue; }
              r23 = r9;
            case 475:
              handler = 1515;
              r22 = r1[7];
              r21.upstream = r23;
              r22 = r22[5];
              r22 = r22.ahead;
              r1[5] = r22;
              if (!(r22 == r10)) { block = 505; continue; }
              r1[5] = r20;
            case 505:
              handler = 1515;
              r22 = r1[7];
              r23 = r1[5];
              r21.ahead = r23;
              r22 = r22[5];
              r22 = r22.behind;
              r1[6] = r22;
              if (!(r22 == r10)) { block = 539; continue; }
              r1[6] = r20;
            case 539:
              handler = 1515;
              r22 = r1[7];
              r23 = r1[8];
              r24 = r1[6];
              r21.behind = r24;
              r25 = r23[6];
              r24 = r22[6];
              r24 = Reflect.apply(r25, r19, [r24]);
              r21.files = r24;
              r26 = r23[9];
              r23 = r22[7];
              r25 = r23.commits;
              r24 = r22[4];
              r23 = r22[2];
              r23 = Reflect.apply(r26, r19, [r25, r24, r23]);
              r21.commits = r23;
              r23 = r22[8];
              r25 = r23.branches;
              r24 = r25.map;
              r23 = make37394(r22);
              r23 = Reflect.apply(r24, r25, [r23]);
              r21.branches = r23;
              r22 = r22[5];
              r26 = r22.repos;
              if (r26) { block = 651; continue; }
              r26 = [];
            case 651:
              handler = 1515;
              r22 = {kind: "ready", repo: null};
              r23 = r1[7];
              r24 = r1[8];
              r25 = r26.map;
              r24 = r24[7];
              r24 = Reflect.apply(r25, r26, [r24]);
              r21.repos = r24;
              r24 = H.globalValue("Boolean");
              r23 = r23[5];
              r23 = r23.truncated;
              r23 = Reflect.apply(r24, r19, [r23]);
              r21.reposTruncated = r23;
              r22.repo = r21;
              r1[10] = r20;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 739:
              handler = 1515;
              r1[10] = r20;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 762:
              handler = 1515;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 771:
              handler = 1515;
              r22 = r1[7];
              r21 = r1[8];
              r23 = r1[9];
              r6 = r23;
              r1[10] = r20;
              r22[9] = r23;
              r22 = r22[9];
              r23 = r21[0];
              r21 = r21[1];
              r21 = r21[5];
              r21 = Reflect.apply(r23, r19, [r21]);
              r21 = r21.ApiError;
              r22 = r22 instanceof r21;
              r21 = r1[7];
              if (r22) { block = 874; continue; }
              r23 = {kind: "error", message: null};
              r22 = r21[2];
              r22 = Reflect.apply(r22, r19, [r11]);
              r23.message = r22;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 874:
              handler = 1515;
              r21 = r21[9];
              r21 = r21.code;
              if (r21 === r12) { block = 998; continue; }
              r21 = r1[7];
              r21 = r21[9];
              r21 = r21.code;
              if (r21 === r13) { block = 998; continue; }
              r21 = r1[7];
              r22 = r1[8];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[6];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.errMsg;
              r22 = r21[9];
              r21 = r21[2];
              r21 = Reflect.apply(r23, r19, [r22, r21]);
              if (r21) { block = 965; continue; }
              r22 = r1[7];
              r22 = r22[2];
              r21 = Reflect.apply(r22, r19, [r14]);
            case 965:
              handler = 1515;
              r22 = {kind: "error", message: null};
              r22.message = r21;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 998:
              handler = 1515;
              r21 = r1[7];
              r23 = r1[8];
              r22 = {kind: "unavailable", reason: null};
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[6];
              r23 = Reflect.apply(r24, r19, [r23]);
              r24 = r23.errMsg;
              r23 = r21[9];
              r21 = r21[2];
              r21 = Reflect.apply(r24, r19, [r23, r21]);
              r22.reason = r21;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 1076:
              handler = 1515;
              if (r3 === r5) { block = 1369; continue; }
              if (r3 === r4) { block = 1350; continue; }
              r21 = r1[7];
              r22 = r1[8];
              r23 = r22[4];
              r22 = r21[1];
              r22 = Reflect.apply(r23, r19, [r22]);
              r21[3] = r22;
              r21 = r21[3];
              r22 = r1[7];
              if (r21) { block = 1168; continue; }
              r23 = {kind: "unavailable", reason: null};
              r21 = r22[2];
              r21 = Reflect.apply(r21, r19, [r15]);
              r23.reason = r21;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r23;
              return r21;
            case 1168:
              handler = 1515;
              r23 = H.globalValue("Date");
              r21 = r23.now;
              r21 = Reflect.apply(r21, r23, []);
              r22[4] = r21;
              r24 = r1[7];
              r1[10] = r5;
              r23 = H.globalValue("Promise");
              r22 = r23.all;
              r26 = r24[0];
              r25 = r26.gitRepo;
              r21 = r24[3];
              r25 = Reflect.apply(r25, r26, [r21]);
              r21 = [];
              r21[0] = r25;
              r27 = r24[0];
              r26 = r27.gitStatus;
              r25 = r24[3];
              r25 = Reflect.apply(r26, r27, [r25]);
              r21[1] = r25;
              r27 = r24[0];
              r26 = r27.gitLog;
              r25 = {};
              r30 = r24[3];
              r31 = r25;
              r28 = H.spread(r31, r30);
              H.own(r25, "limit", r16);
              r25 = Reflect.apply(r26, r27, [r25]);
              r21[2] = r25;
              r26 = r24[0];
              r25 = r26.gitBranches;
              r24 = r24[3];
              r24 = Reflect.apply(r25, r26, [r24]);
              r21[3] = r24;
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[11] = r7;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1350:
              handler = 1515;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1369:
              handler = 1515;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1378:
              handler = 1515;
              if (r3 === r5) { block = 1506; continue; }
              if (r3 === r4) { block = 1487; continue; }
              r1[8] = r18;
              r21 = H.scope(r18);
              r1[7] = r21;
              r21[2] = r19;
              r22 = r1[0];
              r21[0] = r22;
              r22 = r1[1];
              r21[1] = r22;
              r22 = r1[2];
              if (!(r22 === r19)) { block = 1436; continue; }
              r22 = r18[3];
            case 1436:
              handler = 1515;
              r21[2] = r22;
              r21[3] = r19;
              r21[4] = r19;
              r21[5] = r19;
              r21[6] = r19;
              r21[7] = r19;
              r21[8] = r19;
              r1[11] = r5;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: void 0, done: false};
              return r21;
            case 1487:
              handler = 1515;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1506:
              handler = 1515;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1515:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[9] = r21;
              r21 = r1[10];
              if (r20 === r21) { block = 1541; continue; }
              r1[11] = r4;
              block = 90; continue;
            case 1541:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1550:
              handler = -1;
              if (r3 === r5) { block = 1582; continue; }
              if (r3 === r4) { block = 1570; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1570:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1582:
              handler = -1;
              throw r0;
            case 1584:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34025 · ?anon_0_
  function make34025(env) {
    return H.capture(function fn34025(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 370; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 333; continue; }
              handler = 322;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 155; continue; }
              r5 = 1;
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 127; continue; }
              r5 = r1[3];
              r7 = r0.commit;
              r5[0] = r7;
              r5 = r5[0];
              r8 = r5.files;
              r7 = r8.map;
              r5 = void 0;
              r5 = make37395(r5);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 127:
              handler = 322;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 146:
              handler = 322;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 155:
              handler = 322;
              r5 = 1;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 294; continue; }
              r7 = H.scope(null);
              r1[3] = r7;
              r9 = r1[0];
              r11 = r1[1];
              r10 = r1[2];
              r8 = void 0;
              r7[0] = r8;
              r7 = env.p;
              r7 = r7[4];
              r11 = Reflect.apply(r7, r8, [r11]);
              if (r11) { block = 238; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = [];
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 238:
              handler = 322;
              r8 = r9.gitShow;
              r7 = {};
              r13 = r7;
              r12 = r11;
              r11 = H.spread(r13, r12);
              H.own(r7, "hash", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 294:
              handler = 322;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 313:
              handler = 322;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 322:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 333:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 368; continue; }
              if (r3 === r4) { block = 356; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 356:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 368:
              handler = -1;
              throw r0;
            case 370:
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

  // F34026 · ?anon_0_
  function make34026(env) {
    return H.capture(function fn34026(arg1, arg2, arg3, arg4) {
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
              if (r0 === r4) { block = 296; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 259; continue; }
              handler = 248;
              r2 = r4;
              r1[4] = r4;
              r5 = 1;
              if (r3 === r5) { block = 239; continue; }
              if (r3 === r4) { block = 220; continue; }
              r8 = r1[0];
              r11 = r1[1];
              r10 = r1[2];
              r7 = r1[3];
              r5 = env.p;
              r9 = r5[4];
              r5 = void 0;
              r11 = Reflect.apply(r9, r5, [r11]);
              if (r11) { block = 111; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 111:
              handler = 248;
              if (r7) { block = 144; continue; }
              r9 = r10.stage;
              r5 = "staged";
              if (r9 === r5) { block = 132; continue; }
              r9 = {};
              block = 142; continue;
            case 132:
              handler = 248;
              r9 = {staged: true};
            case 142:
              handler = 248;
              block = 157; continue;
            case 144:
              handler = 248;
              r5 = {commit: null};
              r5.commit = r7;
              r9 = r5;
            case 157:
              handler = 248;
              r7 = r8.gitDiff;
              r5 = {};
              r13 = r5;
              r12 = r11;
              r11 = H.spread(r13, r12);
              r10 = r10.path;
              H.own(r5, "path", r10);
              r13 = r5;
              r12 = r9;
              r9 = H.spread(r13, r12);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 220:
              handler = 248;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 239:
              handler = 248;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 248:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 259:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 294; continue; }
              if (r3 === r4) { block = 282; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 282:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 294:
              handler = -1;
              throw r0;
            case 296:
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

  // F34027 · ?anon_0_
  function make34027(env) {
    return H.capture(function fn34027(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 504; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 467; continue; }
              handler = 456;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 189; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 110; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 456;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 102:
              handler = 456;
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 161; continue; }
            case 110:
              handler = 456;
              r5 = r1[3];
              r7 = r1[4];
              r5[0] = r0;
              r8 = r7[6];
              r5 = r5[0];
              r7 = r5.status;
              r5 = void 0;
              r7 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 161:
              handler = 456;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 180:
              handler = 456;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 189:
              handler = 456;
              r5 = 1;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 428; continue; }
              r7 = env.p;
              r1[4] = r7;
              r12 = H.scope(null);
              r1[3] = r12;
              r9 = r1[0];
              r11 = r1[1];
              r10 = r1[2];
              r8 = void 0;
              r12[0] = r8;
              r7 = r7[4];
              r11 = Reflect.apply(r7, r8, [r11]);
              if (r11) { block = 276; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r8 = [];
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 276:
              handler = 456;
              r8 = r10.stage;
              r7 = "staged";
              if (r8 === r7) { block = 359; continue; }
              r8 = r9.gitStage;
              r7 = {};
              r15 = r7;
              r14 = r11;
              r12 = H.spread(r15, r14);
              r13 = r10.path;
              r12 = [];
              r12[0] = r13;
              H.own(r7, "paths", r12);
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 359:
              handler = 456;
              r8 = r9.gitUnstage;
              r7 = {};
              r15 = r7;
              r14 = r11;
              r11 = H.spread(r15, r14);
              r11 = r10.path;
              r10 = [];
              r10[0] = r11;
              H.own(r7, "paths", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 428:
              handler = 456;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 447:
              handler = 456;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 456:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 467:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 502; continue; }
              if (r3 === r4) { block = 490; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 490:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 502:
              handler = -1;
              throw r0;
            case 504:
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

  // F34028 · ?anon_0_
  function make34028(env) {
    return H.capture(function fn34028(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 476; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 439; continue; }
              handler = 428;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 189; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 110; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 428;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 102:
              handler = 428;
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 161; continue; }
            case 110:
              handler = 428;
              r5 = r1[3];
              r7 = r1[4];
              r5[0] = r0;
              r8 = r7[6];
              r5 = r5[0];
              r7 = r5.status;
              r5 = void 0;
              r7 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 161:
              handler = 428;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 180:
              handler = 428;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 189:
              handler = 428;
              r5 = 1;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 400; continue; }
              r7 = env.p;
              r1[4] = r7;
              r12 = H.scope(null);
              r1[3] = r12;
              r9 = r1[0];
              r11 = r1[1];
              r8 = r1[2];
              r10 = void 0;
              r12[0] = r10;
              r7 = r7[4];
              r10 = Reflect.apply(r7, r10, [r11]);
              if (r10) { block = 276; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r11 = [];
              r7 = {value: null, done: true};
              r7.value = r11;
              return r7;
            case 276:
              handler = 428;
              r7 = "stage";
              if (r8 === r7) { block = 342; continue; }
              r8 = r9.gitUnstage;
              r7 = {};
              r14 = r7;
              r13 = r10;
              r11 = H.spread(r14, r13);
              r11 = true;
              H.own(r7, "all", r11);
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 342:
              handler = 428;
              r8 = r9.gitStage;
              r7 = {};
              r14 = r7;
              r13 = r10;
              r10 = H.spread(r14, r13);
              r10 = true;
              H.own(r7, "all", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 400:
              handler = 428;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 419:
              handler = 428;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 428:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 439:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 474; continue; }
              if (r3 === r4) { block = 462; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 462:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 474:
              handler = -1;
              throw r0;
            case 476:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F34029 · ?anon_0_
  function make34029(env) {
    return H.capture(function fn34029(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 275; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 238; continue; }
              handler = 227;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 199; continue; }
              r5 = env.p;
              r8 = r1[0];
              r10 = r1[1];
              r9 = r1[2];
              r7 = r5[4];
              r11 = void 0;
              r10 = Reflect.apply(r7, r11, [r10]);
              if (r10) { block = 151; continue; }
              r12 = r5[0];
              r7 = r5[1];
              r7 = r7[5];
              r7 = Reflect.apply(r12, r11, [r7]);
              r12 = r7.ApiError;
              r7 = r5[3];
              r5 = "git.repo.notRegisteredShort";
              r13 = Reflect.apply(r7, r11, [r5]);
              r7 = void 0;
              r14 = "NOT_A_REPO";
              r15 = r7;
              r5 = Reflect.construct(r12, [r14, r13]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 151:
              handler = 227;
              r7 = r8.gitCommit;
              r5 = {};
              r14 = r5;
              r13 = r10;
              r10 = H.spread(r14, r13);
              H.own(r5, "message", r9);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 199:
              handler = 227;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 218:
              handler = 227;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 227:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 238:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 261; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 261:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 273:
              handler = -1;
              throw r0;
            case 275:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F34030 · ?anon_0_
  function make34030(env) {
    return H.capture(function fn34030(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 392; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 355; continue; }
              handler = 344;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 131; continue; }
              r5 = 1;
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 103; continue; }
              r5 = r1[4];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.message;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 103:
              handler = 344;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 122:
              handler = 344;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 131:
              handler = 344;
              r5 = 1;
              if (r3 === r5) { block = 335; continue; }
              if (r3 === r4) { block = 316; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[4] = r8;
              r9 = r1[0];
              r12 = r1[1];
              r11 = r1[2];
              r10 = r1[3];
              r13 = void 0;
              r8[0] = r13;
              r8 = r7[4];
              r12 = Reflect.apply(r8, r13, [r12]);
              if (r12) { block = 254; continue; }
              r14 = r7[0];
              r8 = r7[1];
              r8 = r8[5];
              r8 = Reflect.apply(r14, r13, [r8]);
              r14 = r8.ApiError;
              r8 = r7[3];
              r7 = "git.repo.notRegisteredShort";
              r15 = Reflect.apply(r8, r13, [r7]);
              r8 = void 0;
              r16 = "NOT_A_REPO";
              r17 = r8;
              r7 = Reflect.construct(r14, [r16, r15]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 254:
              handler = 344;
              r8 = r9.gitCommitMessage;
              r7 = {};
              r16 = r7;
              r15 = r12;
              r12 = H.spread(r16, r15);
              H.own(r7, "provider", r11);
              H.own(r7, "model", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 316:
              handler = 344;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 335:
              handler = 344;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 344:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 355:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 390; continue; }
              if (r3 === r4) { block = 378; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 378:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 390:
              handler = -1;
              throw r0;
            case 392:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F34031 · ?anon_0_
  function make34031(env) {
    return H.capture(function fn34031(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 329; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 292; continue; }
              handler = 281;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 281;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 281;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 281;
              r5 = 1;
              if (r3 === r5) { block = 272; continue; }
              if (r3 === r4) { block = 253; continue; }
              r7 = env.p;
              r9 = r1[0];
              r10 = r1[1];
              r8 = r7[4];
              r11 = void 0;
              r8 = Reflect.apply(r8, r11, [r10]);
              if (r8) { block = 215; continue; }
              r12 = r7[0];
              r10 = r7[1];
              r10 = r10[5];
              r10 = Reflect.apply(r12, r11, [r10]);
              r12 = r10.ApiError;
              r10 = r7[3];
              r7 = "git.repo.notRegisteredShort";
              r13 = Reflect.apply(r10, r11, [r7]);
              r10 = void 0;
              r14 = "NOT_A_REPO";
              r15 = r10;
              r7 = Reflect.construct(r12, [r14, r13]);
              r7 = H.isObject(r7) ? r7 : r10;
              throw r7;
            case 215:
              handler = 281;
              r7 = r9.gitPush;
              r7 = Reflect.apply(r7, r9, [r8]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 253:
              handler = 281;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 272:
              handler = 281;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 281:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 292:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 315; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 315:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 327:
              handler = -1;
              throw r0;
            case 329:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F34032 · ?anon_0_
  function make34032(env) {
    return H.capture(function fn34032(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 535; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 498; continue; }
              handler = 487;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 360; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 487;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 487;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 121:
              handler = 487;
              if (r3 === r5) { block = 351; continue; }
              if (r3 === r4) { block = 332; continue; }
              r7 = r1[4];
              r8 = r1[5];
              r10 = r8[4];
              r8 = r7[1];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r7[4] = r8;
              r7 = r7[4];
              if (r7) { block = 232; continue; }
              r7 = r1[5];
              r10 = r7[0];
              r8 = r7[1];
              r8 = r8[5];
              r8 = Reflect.apply(r10, r9, [r8]);
              r10 = r8.ApiError;
              r8 = r7[3];
              r7 = "git.repo.notRegisteredShort";
              r12 = Reflect.apply(r8, r9, [r7]);
              r8 = void 0;
              r13 = "NOT_A_REPO";
              r14 = r8;
              r7 = Reflect.construct(r10, [r13, r12]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 232:
              handler = 487;
              r10 = r1[4];
              r9 = r10[0];
              r8 = r9.gitCheckout;
              r7 = {};
              r12 = r10[4];
              r13 = r7;
              r11 = H.spread(r13, r12);
              r11 = r10[2];
              H.own(r7, "branch", r11);
              r10 = r10[3];
              if (r10) { block = 280; continue; }
              r10 = {};
              block = 290; continue;
            case 280:
              handler = 487;
              r10 = {create: true};
            case 290:
              handler = 487;
              r13 = r7;
              r12 = r10;
              r10 = H.spread(r13, r12);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 332:
              handler = 487;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 351:
              handler = 487;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 360:
              handler = 487;
              r5 = 1;
              if (r3 === r5) { block = 478; continue; }
              if (r3 === r4) { block = 459; continue; }
              r7 = env.p;
              r1[5] = r7;
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = void 0;
              r8[3] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              if (!(r9 === r7)) { block = 428; continue; }
              r9 = false;
            case 428:
              handler = 487;
              r8[3] = r9;
              r8[4] = r7;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 459:
              handler = 487;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 478:
              handler = 487;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 487:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 498:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 533; continue; }
              if (r3 === r4) { block = 521; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 521:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 533:
              handler = -1;
              throw r0;
            case 535:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F34033 · ?anon_0_
  function make34033(env) {
    return H.capture(function fn34033(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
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
              if (r0 === r4) { block = 1026; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r22 = 0;
              r21 = void 0;
              r5 = 1;
              r20 = env.p;
              r19 = "open";
              r18 = "git.repo.notRegistered";
              r17 = globalThis;
              r16 = "git.pr.code.";
              r15 = "git.pr.fail.load";
              r14 = "GH_UNAVAILABLE";
              r13 = "GH_RATE_LIMITED";
              r12 = "GH_AUTH";
              r11 = "PR_NOT_FOUND";
              r10 = "NO_PR";
              r9 = "NOT_A_REPO";
              r8 = "git.pr.fail.offline";
              if (r23 === r7) { block = 992; continue; }
            case 109:
              handler = 957;
              r2 = r4;
              r1[8] = r4;
              r23 = r1[7];
              if (r22 === r23) { block = 840; continue; }
              if (r5 === r23) { block = 657; continue; }
              if (r4 === r23) { block = 310; continue; }
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 278; continue; }
              r23 = r1[3];
              r23[3] = r0;
              r25 = H.globalValue("Array");
              r24 = r25.isArray;
              r23 = r23[3];
              r23 = r23.prs;
              r23 = Reflect.apply(r24, r25, [r23]);
              if (r23) { block = 198; continue; }
              r25 = [];
              block = 212; continue;
            case 198:
              handler = 957;
              r23 = r1[3];
              r23 = r23[3];
              r25 = r23.prs;
            case 212:
              handler = 957;
              r24 = {kind: "ready", prs: null, notGithub: null};
              r23 = r1[3];
              r24.prs = r25;
              r25 = H.globalValue("Boolean");
              r23 = r23[3];
              r23 = r23.notGithub;
              r23 = Reflect.apply(r25, r21, [r23]);
              r24.notGithub = r23;
              r1[6] = r22;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 278:
              handler = 957;
              r1[6] = r22;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 301:
              handler = 957;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 310:
              handler = 957;
              r24 = r1[3];
              r23 = r1[4];
              r25 = r1[5];
              r6 = r25;
              r1[6] = r22;
              r24[5] = r25;
              r24 = r24[5];
              r25 = r23[0];
              r23 = r23[1];
              r23 = r23[5];
              r23 = Reflect.apply(r25, r21, [r23]);
              r23 = r23.ApiError;
              r24 = r24 instanceof r23;
              r23 = r1[3];
              if (r24) { block = 413; continue; }
              r25 = {kind: "error", message: null};
              r24 = r23[2];
              r24 = Reflect.apply(r24, r21, [r8]);
              r25.message = r24;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 413:
              handler = 957;
              r24 = r23[5];
              r24 = r24.code;
              r23[4] = r24;
              r23 = r23[4];
              if (r23 === r9) { block = 591; continue; }
              r23 = r1[3];
              r24 = r23[4];
              if (r24 === r10) { block = 591; continue; }
              r24 = r23[4];
              if (r24 === r11) { block = 591; continue; }
              r24 = r23[4];
              if (r24 === r12) { block = 529; continue; }
              r24 = r23[4];
              if (r24 === r13) { block = 529; continue; }
              r24 = r23[4];
              if (r24 === r14) { block = 529; continue; }
              r25 = {kind: "error", message: null};
              r24 = r23[2];
              r24 = Reflect.apply(r24, r21, [r15]);
              r25.message = r24;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 529:
              handler = 957;
              r24 = {kind: "unavailable", reason: null};
              r25 = r23[2];
              r26 = r23[4];
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r16, [r26]);
              r23 = Reflect.apply(r25, r21, [r23]);
              r24.reason = r23;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 591:
              handler = 957;
              r23 = r1[3];
              r24 = {kind: "unavailable", reason: null};
              r25 = r23[2];
              r26 = r23[4];
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r16, [r26]);
              r23 = Reflect.apply(r25, r21, [r23]);
              r24.reason = r23;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 657:
              handler = 957;
              if (r3 === r5) { block = 831; continue; }
              if (r3 === r4) { block = 812; continue; }
              r23 = r1[3];
              r23 = r23[1];
              r23 = r23.workspaceId;
              r26 = r1[3];
              if (r23) { block = 734; continue; }
              r24 = {kind: "unavailable", reason: null};
              r23 = r26[2];
              r23 = Reflect.apply(r23, r21, [r18]);
              r24.reason = r23;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 734:
              handler = 957;
              r27 = r1[4];
              r1[6] = r5;
              r25 = r26[0];
              r24 = r25.gitPrs;
              r23 = {};
              r27 = r27[23];
              r26 = r26[1];
              r28 = Reflect.apply(r27, r21, [r26]);
              r29 = r23;
              r26 = H.spread(r29, r28);
              H.own(r23, "state", r19);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 812:
              handler = 957;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 831:
              handler = 957;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 840:
              handler = 957;
              if (r3 === r5) { block = 948; continue; }
              if (r3 === r4) { block = 929; continue; }
              r1[4] = r20;
              r23 = H.scope(null);
              r1[3] = r23;
              r23[2] = r21;
              r24 = r1[0];
              r23[0] = r24;
              r24 = r1[1];
              r23[1] = r24;
              r24 = r1[2];
              if (!(r24 === r21)) { block = 894; continue; }
              r24 = r20[3];
            case 894:
              handler = 957;
              r23[2] = r24;
              r23[3] = r21;
              r23[4] = r21;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: void 0, done: false};
              return r23;
            case 929:
              handler = 957;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 948:
              handler = 957;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 957:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[5] = r23;
              r23 = r1[6];
              if (r22 === r23) { block = 983; continue; }
              r1[7] = r4;
              block = 109; continue;
            case 983:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 992:
              handler = -1;
              if (r3 === r5) { block = 1024; continue; }
              if (r3 === r4) { block = 1012; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1012:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1024:
              handler = -1;
              throw r0;
            case 1026:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34034 · ?anon_0_
  function make34034(env) {
    return H.capture(function fn34034(arg1, arg2) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 532; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r5 = 1;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = "git.pr.fail.ready";
              if (r13 === r7) { block = 498; continue; }
            case 55:
              handler = 463;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 354; continue; }
              if (r5 === r13) { block = 221; continue; }
              if (r4 === r13) { block = 147; continue; }
              if (r3 === r5) { block = 138; continue; }
              if (r3 === r4) { block = 115; continue; }
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 115:
              handler = 463;
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 138:
              handler = 463;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 147:
              handler = 463;
              r13 = r1[3];
              r14 = r1[4];
              r15 = r1[5];
              r6 = r15;
              r1[6] = r12;
              r13[3] = r15;
              r15 = H.globalValue("Error");
              r17 = r14[26];
              r16 = r13[3];
              r14 = r13[2];
              r14 = Reflect.apply(r14, r10, [r8]);
              r13 = r13[2];
              r22 = Reflect.apply(r17, r10, [r16, r14, r13]);
              r14 = void 0;
              r23 = r14;
              r13 = Reflect.construct(r15, [r22]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 221:
              handler = 463;
              if (r3 === r5) { block = 345; continue; }
              if (r3 === r4) { block = 326; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r1[6] = r5;
              r15 = r16[0];
              r14 = r15.gitPrReady;
              r13 = {};
              r19 = r17[27];
              r18 = r16[1];
              r17 = r16[2];
              r21 = Reflect.apply(r19, r10, [r18, r17]);
              r22 = r13;
              r17 = H.spread(r22, r21);
              r16 = r16[1];
              r16 = r16.number;
              H.own(r13, "number", r16);
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 326:
              handler = 463;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 345:
              handler = 463;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 354:
              handler = 463;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 435; continue; }
              r1[4] = r11;
              r14 = H.scope(null);
              r1[3] = r14;
              r14[2] = r10;
              r13 = r1[0];
              r14[0] = r13;
              r13 = r1[1];
              r14[1] = r13;
              r13 = r1[2];
              if (!(r13 === r10)) { block = 408; continue; }
              r13 = r11[3];
            case 408:
              handler = 463;
              r14[2] = r13;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 435:
              handler = 463;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 454:
              handler = 463;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 463:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 489; continue; }
              r1[7] = r4;
              block = 55; continue;
            case 489:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 498:
              handler = -1;
              if (r3 === r5) { block = 530; continue; }
              if (r3 === r4) { block = 518; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 518:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 530:
              handler = -1;
              throw r0;
            case 532:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F34035 · ?anon_0_
  function make34035(env) {
    return H.capture(function fn34035(arg1, arg2) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 550; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r5 = 1;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = "git.pr.fail.merge";
              if (r13 === r7) { block = 516; continue; }
            case 55:
              handler = 481;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 372; continue; }
              if (r5 === r13) { block = 221; continue; }
              if (r4 === r13) { block = 147; continue; }
              if (r3 === r5) { block = 138; continue; }
              if (r3 === r4) { block = 115; continue; }
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 115:
              handler = 481;
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 138:
              handler = 481;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 147:
              handler = 481;
              r13 = r1[3];
              r14 = r1[4];
              r15 = r1[5];
              r6 = r15;
              r1[6] = r12;
              r13[3] = r15;
              r15 = H.globalValue("Error");
              r17 = r14[26];
              r16 = r13[3];
              r14 = r13[2];
              r14 = Reflect.apply(r14, r10, [r8]);
              r13 = r13[2];
              r22 = Reflect.apply(r17, r10, [r16, r14, r13]);
              r14 = void 0;
              r23 = r14;
              r13 = Reflect.construct(r15, [r22]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 221:
              handler = 481;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 344; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r1[6] = r5;
              r15 = r16[0];
              r14 = r15.gitPrMerge;
              r13 = {};
              r19 = r17[27];
              r18 = r16[1];
              r17 = r16[2];
              r21 = Reflect.apply(r19, r10, [r18, r17]);
              r22 = r13;
              r17 = H.spread(r22, r21);
              r17 = r16[1];
              r17 = r17.number;
              H.own(r13, "number", r17);
              r16 = r16[1];
              r16 = r16.method;
              H.own(r13, "method", r16);
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 344:
              handler = 481;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 363:
              handler = 481;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 372:
              handler = 481;
              if (r3 === r5) { block = 472; continue; }
              if (r3 === r4) { block = 453; continue; }
              r1[4] = r11;
              r14 = H.scope(null);
              r1[3] = r14;
              r14[2] = r10;
              r13 = r1[0];
              r14[0] = r13;
              r13 = r1[1];
              r14[1] = r13;
              r13 = r1[2];
              if (!(r13 === r10)) { block = 426; continue; }
              r13 = r11[3];
            case 426:
              handler = 481;
              r14[2] = r13;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 453:
              handler = 481;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 472:
              handler = 481;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 481:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 507; continue; }
              r1[7] = r4;
              block = 55; continue;
            case 507:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 516:
              handler = -1;
              if (r3 === r5) { block = 548; continue; }
              if (r3 === r4) { block = 536; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 536:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 548:
              handler = -1;
              throw r0;
            case 550:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F34036 · ?anon_0_
  function make34036(env) {
    return H.capture(function fn34036(arg1, arg2) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 606; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r11 = void 0;
              r5 = 1;
              r10 = env.p;
              r9 = globalThis;
              r8 = "git.pr.fail.checks";
              if (r13 === r7) { block = 572; continue; }
            case 55:
              handler = 537;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 424; continue; }
              if (r5 === r13) { block = 291; continue; }
              if (r4 === r13) { block = 217; continue; }
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 185; continue; }
              r13 = r1[3];
              r13[3] = r0;
              r15 = H.globalValue("Array");
              r14 = r15.isArray;
              r13 = r13[3];
              r13 = r13.checks;
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 138; continue; }
              r13 = [];
              block = 152; continue;
            case 138:
              handler = 537;
              r14 = r1[3];
              r14 = r14[3];
              r13 = r14.checks;
            case 152:
              handler = 537;
              r14 = {checks: null};
              r14.checks = r13;
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 185:
              handler = 537;
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 208:
              handler = 537;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 217:
              handler = 537;
              r13 = r1[3];
              r14 = r1[4];
              r15 = r1[5];
              r6 = r15;
              r1[6] = r12;
              r13[4] = r15;
              r15 = H.globalValue("Error");
              r17 = r14[26];
              r16 = r13[4];
              r14 = r13[2];
              r14 = Reflect.apply(r14, r11, [r8]);
              r13 = r13[2];
              r22 = Reflect.apply(r17, r11, [r16, r14, r13]);
              r14 = void 0;
              r23 = r14;
              r13 = Reflect.construct(r15, [r22]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 291:
              handler = 537;
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 396; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r1[6] = r5;
              r15 = r16[0];
              r14 = r15.gitPrChecks;
              r13 = {};
              r19 = r17[27];
              r18 = r16[1];
              r17 = r16[2];
              r21 = Reflect.apply(r19, r11, [r18, r17]);
              r22 = r13;
              r17 = H.spread(r22, r21);
              r16 = r16[1];
              r16 = r16.number;
              H.own(r13, "number", r16);
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 396:
              handler = 537;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 415:
              handler = 537;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 424:
              handler = 537;
              if (r3 === r5) { block = 528; continue; }
              if (r3 === r4) { block = 509; continue; }
              r1[4] = r10;
              r13 = H.scope(null);
              r1[3] = r13;
              r13[2] = r11;
              r14 = r1[0];
              r13[0] = r14;
              r14 = r1[1];
              r13[1] = r14;
              r14 = r1[2];
              if (!(r14 === r11)) { block = 478; continue; }
              r14 = r10[3];
            case 478:
              handler = 537;
              r13[2] = r14;
              r13[3] = r11;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 509:
              handler = 537;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 528:
              handler = 537;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 537:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 563; continue; }
              r1[7] = r4;
              block = 55; continue;
            case 563:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 572:
              handler = -1;
              if (r3 === r5) { block = 604; continue; }
              if (r3 === r4) { block = 592; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 592:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 604:
              handler = -1;
              throw r0;
            case 606:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F34037 · ?anon_0_
  function make34037(env) {
    return H.capture(function fn34037(arg1, arg2) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 606; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r11 = void 0;
              r5 = 1;
              r10 = env.p;
              r9 = globalThis;
              r8 = "git.pr.fail.comments";
              if (r13 === r7) { block = 572; continue; }
            case 55:
              handler = 537;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 424; continue; }
              if (r5 === r13) { block = 291; continue; }
              if (r4 === r13) { block = 217; continue; }
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 185; continue; }
              r13 = r1[3];
              r13[3] = r0;
              r15 = H.globalValue("Array");
              r14 = r15.isArray;
              r13 = r13[3];
              r13 = r13.comments;
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 138; continue; }
              r13 = [];
              block = 152; continue;
            case 138:
              handler = 537;
              r14 = r1[3];
              r14 = r14[3];
              r13 = r14.comments;
            case 152:
              handler = 537;
              r14 = {comments: null};
              r14.comments = r13;
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 185:
              handler = 537;
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 208:
              handler = 537;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 217:
              handler = 537;
              r13 = r1[3];
              r14 = r1[4];
              r15 = r1[5];
              r6 = r15;
              r1[6] = r12;
              r13[4] = r15;
              r15 = H.globalValue("Error");
              r17 = r14[26];
              r16 = r13[4];
              r14 = r13[2];
              r14 = Reflect.apply(r14, r11, [r8]);
              r13 = r13[2];
              r22 = Reflect.apply(r17, r11, [r16, r14, r13]);
              r14 = void 0;
              r23 = r14;
              r13 = Reflect.construct(r15, [r22]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 291:
              handler = 537;
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 396; continue; }
              r16 = r1[3];
              r17 = r1[4];
              r1[6] = r5;
              r15 = r16[0];
              r14 = r15.gitPrComments;
              r13 = {};
              r19 = r17[27];
              r18 = r16[1];
              r17 = r16[2];
              r21 = Reflect.apply(r19, r11, [r18, r17]);
              r22 = r13;
              r17 = H.spread(r22, r21);
              r16 = r16[1];
              r16 = r16.number;
              H.own(r13, "number", r16);
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 396:
              handler = 537;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 415:
              handler = 537;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 424:
              handler = 537;
              if (r3 === r5) { block = 528; continue; }
              if (r3 === r4) { block = 509; continue; }
              r1[4] = r10;
              r13 = H.scope(null);
              r1[3] = r13;
              r13[2] = r11;
              r14 = r1[0];
              r13[0] = r14;
              r14 = r1[1];
              r13[1] = r14;
              r14 = r1[2];
              if (!(r14 === r11)) { block = 478; continue; }
              r14 = r10[3];
            case 478:
              handler = 537;
              r13[2] = r14;
              r13[3] = r11;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 509:
              handler = 537;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 528:
              handler = 537;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 537:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 563; continue; }
              r1[7] = r4;
              block = 55; continue;
            case 563:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 572:
              handler = -1;
              if (r3 === r5) { block = 604; continue; }
              if (r3 === r4) { block = 592; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 592:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 604:
              handler = -1;
              throw r0;
            case 606:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F37394
  function make37394(env) {
    return H.capture(function fn37394(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r5 = arg1;
      r6 = r1[4];
      r4 = r1[2];
      r1 = r5.lastCommitShort;
      r3 = [];
      r3[0] = r1;
      r1 = env.p;
      r2 = r1[8];
      r1 = r5.lastCommitTime;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1, r6, r4]);
      r3[1] = r1;
      r2 = r3.filter;
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.join;
      r1 = " · ";
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = {name: null, current: null, remote: null};
      r3 = r5.name;
      r1.name = r3;
      r3 = r5.current;
      r1.current = r3;
      r3 = r5.remote;
      r1.remote = r3;
      r3 = r5.upstream;
      if (!(r3)) {
        r3 = {};
      } else {
        r4 = {upstream: null};
        r6 = r5.upstream;
        r4.upstream = r6;
        r3 = r4;
      }
      r9 = r1;
      r8 = r3;
      r3 = H.spread(r9, r8);
      r3 = r5.ahead;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {ahead: null};
        r6 = r5.ahead;
        r4.ahead = r6;
        r3 = r4;
      }
      r9 = r1;
      r8 = r3;
      r3 = H.spread(r9, r8);
      r3 = r5.behind;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {behind: null};
        r5 = r5.behind;
        r4.behind = r5;
        r3 = r4;
      }
      r9 = r1;
      r8 = r3;
      r3 = H.spread(r9, r8);
      H.own(r1, "lastCommitLabel", r2);
      return r1;
    }, env);
  }

  // F37395
  function make37395(env) {
    return H.capture(function fn37395(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = {path: null};
            r2 = r1.path;
            r0.path = r2;
            r2 = r1.oldPath;
            if (r2) { block = 31; continue; }
            r2 = {};
            block = 50; continue;
          case 31:
            r3 = {oldPath: null};
            r4 = r1.oldPath;
            r3.oldPath = r4;
            r2 = r3;
          case 50:
            r8 = r0;
            r7 = r2;
            r2 = H.spread(r8, r7);
            r5 = r1.status;
            r4 = "A";
            r2 = r4;
            if (r5 === r4) { block = 122; continue; }
            r3 = "?";
            r2 = r4;
            if (r5 === r3) { block = 122; continue; }
            r2 = "D";
            if (r5 === r2) { block = 122; continue; }
            r3 = "R";
            if (r5 === r3) { block = 119; continue; }
            r2 = "M";
            r4 = "C";
            if (!(r5 === r4)) { block = 122; continue; }
          case 119:
            r2 = r3;
          case 122:
            H.own(r0, "status", r2);
            r2 = r1.additions;
            H.own(r0, "additions", r2);
            r2 = r1.deletions;
            H.own(r0, "deletions", r2);
            r1 = r1.binary;
            H.own(r0, "binary", r1);
            r1 = [];
            H.own(r0, "hunks", r1);
            return r0;
        }
      }
    }, env);
  }

  return make2376(void 0);
};
