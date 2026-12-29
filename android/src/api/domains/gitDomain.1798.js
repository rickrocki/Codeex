// Metro 1798 · gitDomain
module.exports = function(H) {
  // F1799
  function make1799(env) {
    return H.capture(function module1798(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make12508(void 0);
      scope[4] = make12509(scope);
      scope[5] = make12510(scope);
      scope[6] = make12511(scope);
      scope[7] = make12512(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.gitDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {gitRepo: null, gitStatus: null, gitDiff: null, gitLog: null, gitShow: null, gitBranches: null, gitOverview: null, gitStage: null, gitUnstage: null, gitCommit: null, gitPush: null, gitCommitMessage: null, gitCheckout: null, gitPrs: null, gitPrChecks: null, gitPrReady: null, gitPrMerge: null, gitPrComments: null, gitForgeCapabilities: null, gitForgeState: null, gitForgeTrack: null, gitForgeDismiss: null, gitForgeDiff: null, gitForgeChecks: null, gitForgeCommits: null, gitForgeReview: null, gitForgeViewed: null, gitForgeReviewers: null, gitForgeReviewWrite: null, gitForgeSubmitReview: null, gitForgeSetViewed: null, gitForgeRerunChecks: null, gitForgeRequestReviews: null, gitForgeUpdateBranch: null, gitForgeReady: null, gitForgeMerge: null, gitWorktreeState: null, gitWorktreeCleanup: null, gitWorktreeRequest: null, gitWorktreeCancel: null, gitWorktreeStop: null, gitWorktreeRetry: null, gitWorktreeRestore: null, gitWorktreeContinue: null};
      value5.gitRepo = make12513(scope);
      value5.gitStatus = make12514(scope);
      value5.gitDiff = make12515(scope);
      value5.gitLog = make12516(scope);
      value5.gitShow = make12517(scope);
      value5.gitBranches = make12518(scope);
      value5.gitOverview = make12519(scope);
      value5.gitStage = make12520(scope);
      value5.gitUnstage = make12521(scope);
      value5.gitCommit = make12522(scope);
      value5.gitPush = make12523(scope);
      value5.gitCommitMessage = make12524(scope);
      value5.gitCheckout = make12525(scope);
      value5.gitPrs = make12526(scope);
      value5.gitPrChecks = make12527(scope);
      value5.gitPrReady = make12528(scope);
      value5.gitPrMerge = make12529(scope);
      value5.gitPrComments = make12530(scope);
      value5.gitForgeCapabilities = make12531(scope);
      value5.gitForgeState = make12532(scope);
      value5.gitForgeTrack = make12533(scope);
      value5.gitForgeDismiss = make12534(scope);
      value5.gitForgeDiff = make12535(scope);
      value5.gitForgeChecks = make12536(scope);
      value5.gitForgeCommits = make12537(scope);
      value5.gitForgeReview = make12538(scope);
      value5.gitForgeViewed = make12539(scope);
      value5.gitForgeReviewers = make12540(scope);
      value5.gitForgeReviewWrite = make12541(scope);
      value5.gitForgeSubmitReview = make12542(scope);
      value5.gitForgeSetViewed = make12543(scope);
      value5.gitForgeRerunChecks = make12544(scope);
      value5.gitForgeRequestReviews = make12545(scope);
      value5.gitForgeUpdateBranch = make12546(scope);
      value5.gitForgeReady = make12547(scope);
      value5.gitForgeMerge = make12548(scope);
      value5.gitWorktreeState = make12549(scope);
      value5.gitWorktreeCleanup = make12550(scope);
      value5.gitWorktreeRequest = make12551(scope);
      value5.gitWorktreeCancel = make12552(scope);
      value5.gitWorktreeStop = make12553(scope);
      value5.gitWorktreeRetry = make12554(scope);
      value5.gitWorktreeRestore = make12555(scope);
      value5.gitWorktreeContinue = make12556(scope);
      exports.gitDomain = value5;
      return void 0;
    }, env);
  }

  // F12508 · query
  function make12508(env) {
    return H.capture(function query(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = globalThis;
              r0 = H.globalValue("URLSearchParams");
              r2 = void 0;
              r15 = r2;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r2;
              r4 = H.globalValue("Object");
              r2 = r4.entries;
              r0 = arg1;
              r0 = Reflect.apply(r2, r4, [r0]);
              r2 = r0;
              r4 = H.begin(r2);
              r0 = "";
            case 58:
              handler = -1;
              r8 = r2;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r8 = r4;
              if (r8 === r5) { block = 204; continue; }
              handler = 197;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r5;
              r10 = void 0;
              if (r9) { block = 103; continue; }
              r10 = r12;
            case 103:
              handler = 197;
              r7 = r10;
              r10 = void 0;
              if (r9) { block = 136; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r5;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 136; continue; }
              r10 = r12;
              r9 = r11;
            case 136:
              handler = 197;
              r6 = r10;
              if (r9) { block = 145; continue; }
              H.close(r8, false);
            case 145:
              handler = 197;
              r8 = r6;
              if (r8 === r5) { block = 192; continue; }
              r8 = r6;
              if (r8 === r0) { block = 192; continue; }
              r10 = r3.set;
              r9 = r7;
              r11 = H.globalValue("String");
              r8 = r6;
              r8 = Reflect.apply(r11, r5, [r8]);
              r8 = Reflect.apply(r10, r3, [r9, r8]);
              block = 58; continue;
            case 192:
              handler = 197;
              block = 58; continue;
            case 197:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 204:
              handler = -1;
              r2 = r3.toString;
              r3 = Reflect.apply(r2, r3, []);
              if (!r3) { block = 238; continue; }
              r1 = H.globalValue("HermesInternal");
              r2 = r1.concat;
              r1 = "?";
              r0 = Reflect.apply(r2, r1, [r3]);
            case 238:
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

  // F12509 · forgeRead
  function make12509(env) {
    return H.capture(function forgeRead(arg1, arg2, arg3) {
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

  // F12510 · _forgeRead
  function make12510(env) {
    return H.capture(function _forgeRead() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23763(r4);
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

  // F12511 · forgeWrite
  function make12511(env) {
    return H.capture(function forgeWrite(arg1, arg2, arg3) {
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

  // F12512 · _forgeWrite
  function make12512(env) {
    return H.capture(function _forgeWrite() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23764(r4);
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

  // F12513 · gitRepo
  function make12513(env) {
    return H.capture(function gitRepo(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23765(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12514 · gitStatus
  function make12514(env) {
    return H.capture(function gitStatus(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23766(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12515 · gitDiff
  function make12515(env) {
    return H.capture(function gitDiff(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23767(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12516 · gitLog
  function make12516(env) {
    return H.capture(function gitLog(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23768(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12517 · gitShow
  function make12517(env) {
    return H.capture(function gitShow(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23769(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12518 · gitBranches
  function make12518(env) {
    return H.capture(function gitBranches(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23770(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12519 · gitOverview
  function make12519(env) {
    return H.capture(function gitOverview(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23771(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12520 · gitStage
  function make12520(env) {
    return H.capture(function gitStage(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23772(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12521 · gitUnstage
  function make12521(env) {
    return H.capture(function gitUnstage(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23773(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12522 · gitCommit
  function make12522(env) {
    return H.capture(function gitCommit(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23774(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12523 · gitPush
  function make12523(env) {
    return H.capture(function gitPush(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23775(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12524 · gitCommitMessage
  function make12524(env) {
    return H.capture(function gitCommitMessage(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23776(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12525 · gitCheckout
  function make12525(env) {
    return H.capture(function gitCheckout(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23777(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12526 · gitPrs
  function make12526(env) {
    return H.capture(function gitPrs(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23778(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12527 · gitPrChecks
  function make12527(env) {
    return H.capture(function gitPrChecks(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23779(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12528 · gitPrReady
  function make12528(env) {
    return H.capture(function gitPrReady(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23780(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12529 · gitPrMerge
  function make12529(env) {
    return H.capture(function gitPrMerge(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23781(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12530 · gitPrComments
  function make12530(env) {
    return H.capture(function gitPrComments(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23782(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12531 · gitForgeCapabilities
  function make12531(env) {
    return H.capture(function gitForgeCapabilities() {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeCapabilities = get_PATH.gitForgeCapabilities;
      const value6 = {};
      const value7 = H.thisArg(this);
      return value(value7, get_gitForgeCapabilities, value6);
    }, env);
  }

  // F12532 · gitForgeState
  function make12532(env) {
    return H.capture(function gitForgeState(arg1) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeState = get_PATH.gitForgeState;
      const value6 = {sessionId: null};
      value6.sessionId = arg1;
      const value7 = H.thisArg(this);
      return value(value7, get_gitForgeState, value6);
    }, env);
  }

  // F12533 · gitForgeTrack
  function make12533(env) {
    return H.capture(function gitForgeTrack(arg1, arg2) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeTrack = get_PATH.gitForgeTrack;
      const value6 = {sessionId: null, url: null};
      value6.sessionId = arg1;
      value6.url = arg2;
      const value7 = H.thisArg(this);
      return value(value7, get_gitForgeTrack, value6);
    }, env);
  }

  // F12534 · gitForgeDismiss
  function make12534(env) {
    return H.capture(function gitForgeDismiss(arg1, arg2) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeDismiss = get_PATH.gitForgeDismiss;
      const value6 = {sessionId: null, url: null};
      value6.sessionId = arg1;
      value6.url = arg2;
      const value7 = H.thisArg(this);
      return value(value7, get_gitForgeDismiss, value6);
    }, env);
  }

  // F12535 · gitForgeDiff
  function make12535(env) {
    return H.capture(function gitForgeDiff(arg1) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeDiff = get_PATH.gitForgeDiff;
      const value6 = {};
      H.spread(value6, arg1);
      const value7 = H.thisArg(this);
      return value(value7, get_gitForgeDiff, value6);
    }, env);
  }

  // F12536 · gitForgeChecks
  function make12536(env) {
    return H.capture(function gitForgeChecks(arg1) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeChecks = get_PATH.gitForgeChecks;
      const value6 = {};
      H.spread(value6, arg1);
      const value7 = H.thisArg(this);
      return value(value7, get_gitForgeChecks, value6);
    }, env);
  }

  // F12537 · gitForgeCommits
  function make12537(env) {
    return H.capture(function gitForgeCommits(arg1) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeCommits = get_PATH.gitForgeCommits;
      const value6 = {};
      H.spread(value6, arg1);
      const value7 = H.thisArg(this);
      return value(value7, get_gitForgeCommits, value6);
    }, env);
  }

  // F12538 · gitForgeReview
  function make12538(env) {
    return H.capture(function gitForgeReview(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r3 = arg1;
      r6 = r4[4];
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[2];
      r2 = void 0;
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.PATH;
      r5 = r4.gitForgeReview;
      r4 = {};
      r10 = r4;
      r9 = r3;
      r7 = H.spread(r10, r9);
      r3 = r3.fresh;
      r1 = void 0;
      if (r3) {
        r1 = 1;
      }
      r3 = H.thisArg(this);
      H.own(r4, "fresh", r1);
      r3 = Reflect.apply(r6, r2, [r3, r5, r4]);
      return r3;
    }, env);
  }

  // F12539 · gitForgeViewed
  function make12539(env) {
    return H.capture(function gitForgeViewed(arg1) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeViewed = get_PATH.gitForgeViewed;
      const value6 = {};
      H.spread(value6, arg1);
      const value7 = H.thisArg(this);
      return value(value7, get_gitForgeViewed, value6);
    }, env);
  }

  // F12540 · gitForgeReviewers
  function make12540(env) {
    return H.capture(function gitForgeReviewers(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23783(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12541 · gitForgeReviewWrite
  function make12541(env) {
    return H.capture(function gitForgeReviewWrite(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeReviewWrite = get_PATH.gitForgeReviewWrite;
      const value6 = H.thisArg(this);
      return value(value6, get_gitForgeReviewWrite, arg1);
    }, env);
  }

  // F12542 · gitForgeSubmitReview
  function make12542(env) {
    return H.capture(function gitForgeSubmitReview(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeSubmitReview = get_PATH.gitForgeSubmitReview;
      const value6 = H.thisArg(this);
      return value(value6, get_gitForgeSubmitReview, arg1);
    }, env);
  }

  // F12543 · gitForgeSetViewed
  function make12543(env) {
    return H.capture(function gitForgeSetViewed(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeViewed = get_PATH.gitForgeViewed;
      const value6 = H.thisArg(this);
      return value(value6, get_gitForgeViewed, arg1);
    }, env);
  }

  // F12544 · gitForgeRerunChecks
  function make12544(env) {
    return H.capture(function gitForgeRerunChecks(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeRerunChecks = get_PATH.gitForgeRerunChecks;
      const value6 = H.thisArg(this);
      return value(value6, get_gitForgeRerunChecks, arg1);
    }, env);
  }

  // F12545 · gitForgeRequestReviews
  function make12545(env) {
    return H.capture(function gitForgeRequestReviews(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeRequestReviews = get_PATH.gitForgeRequestReviews;
      const value6 = H.thisArg(this);
      return value(value6, get_gitForgeRequestReviews, arg1);
    }, env);
  }

  // F12546 · gitForgeUpdateBranch
  function make12546(env) {
    return H.capture(function gitForgeUpdateBranch(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeUpdateBranch = get_PATH.gitForgeUpdateBranch;
      const value6 = H.thisArg(this);
      return value(value6, get_gitForgeUpdateBranch, arg1);
    }, env);
  }

  // F12547 · gitForgeReady
  function make12547(env) {
    return H.capture(function gitForgeReady(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeReady = get_PATH.gitForgeReady;
      const value6 = H.thisArg(this);
      return value(value6, get_gitForgeReady, arg1);
    }, env);
  }

  // F12548 · gitForgeMerge
  function make12548(env) {
    return H.capture(function gitForgeMerge(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitForgeMerge = get_PATH.gitForgeMerge;
      const value6 = H.thisArg(this);
      return value(value6, get_gitForgeMerge, arg1);
    }, env);
  }

  // F12549 · gitWorktreeState
  function make12549(env) {
    return H.capture(function gitWorktreeState(arg1) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitWorktreeState = get_PATH.gitWorktreeState;
      const value6 = {sessionId: null};
      value6.sessionId = arg1;
      const value7 = H.thisArg(this);
      return value(value7, get_gitWorktreeState, value6);
    }, env);
  }

  // F12550 · gitWorktreeCleanup
  function make12550(env) {
    return H.capture(function gitWorktreeCleanup(arg1, arg2) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitWorktreeCleanup = get_PATH.gitWorktreeCleanup;
      const value6 = {sessionId: null, revision: null};
      value6.sessionId = arg1;
      value6.revision = arg2;
      const value7 = H.thisArg(this);
      return value(value7, get_gitWorktreeCleanup, value6);
    }, env);
  }

  // F12551 · gitWorktreeRequest
  function make12551(env) {
    return H.capture(function gitWorktreeRequest(arg1, arg2) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitWorktreeRequest = get_PATH.gitWorktreeRequest;
      const value6 = {sessionId: null, from: null};
      value6.sessionId = arg1;
      value6.from = arg2;
      const value7 = H.thisArg(this);
      return value(value7, get_gitWorktreeRequest, value6);
    }, env);
  }

  // F12552 · gitWorktreeCancel
  function make12552(env) {
    return H.capture(function gitWorktreeCancel(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitWorktreeCancel = get_PATH.gitWorktreeCancel;
      const value6 = {sessionId: null};
      value6.sessionId = arg1;
      const value7 = H.thisArg(this);
      return value(value7, get_gitWorktreeCancel, value6);
    }, env);
  }

  // F12553 · gitWorktreeStop
  function make12553(env) {
    return H.capture(function gitWorktreeStop(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitWorktreeStop = get_PATH.gitWorktreeStop;
      const value6 = {sessionId: null};
      value6.sessionId = arg1;
      const value7 = H.thisArg(this);
      return value(value7, get_gitWorktreeStop, value6);
    }, env);
  }

  // F12554 · gitWorktreeRetry
  function make12554(env) {
    return H.capture(function gitWorktreeRetry(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitWorktreeRetry = get_PATH.gitWorktreeRetry;
      const value6 = {sessionId: null};
      value6.sessionId = arg1;
      const value7 = H.thisArg(this);
      return value(value7, get_gitWorktreeRetry, value6);
    }, env);
  }

  // F12555 · gitWorktreeRestore
  function make12555(env) {
    return H.capture(function gitWorktreeRestore(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitWorktreeRestore = get_PATH.gitWorktreeRestore;
      const value6 = {sessionId: null};
      value6.sessionId = arg1;
      const value7 = H.thisArg(this);
      return value(value7, get_gitWorktreeRestore, value6);
    }, env);
  }

  // F12556 · gitWorktreeContinue
  function make12556(env) {
    return H.capture(function gitWorktreeContinue(arg1) {
      const value = env[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_PATH = value5.PATH;
      const get_gitWorktreeContinue = get_PATH.gitWorktreeContinue;
      const value6 = {sessionId: null};
      value6.sessionId = arg1;
      const value7 = H.thisArg(this);
      return value(value7, get_gitWorktreeContinue, value6);
    }, env);
  }

  // F23763
  function make23763(env) {
    return H.capture(function fn23763(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32338(scope));
    }, env);
  }

  // F23764
  function make23764(env) {
    return H.capture(function fn23764(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32339(scope));
    }, env);
  }

  // F23765
  function make23765(env) {
    return H.capture(function fn23765() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32340(scope));
    }, env);
  }

  // F23766
  function make23766(env) {
    return H.capture(function fn23766() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32341(scope));
    }, env);
  }

  // F23767
  function make23767(env) {
    return H.capture(function fn23767() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32342(scope));
    }, env);
  }

  // F23768
  function make23768(env) {
    return H.capture(function fn23768() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32343(scope));
    }, env);
  }

  // F23769
  function make23769(env) {
    return H.capture(function fn23769() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32344(scope));
    }, env);
  }

  // F23770
  function make23770(env) {
    return H.capture(function fn23770() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32345(scope));
    }, env);
  }

  // F23771
  function make23771(env) {
    return H.capture(function fn23771() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32346(scope));
    }, env);
  }

  // F23772
  function make23772(env) {
    return H.capture(function fn23772() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32347(scope));
    }, env);
  }

  // F23773
  function make23773(env) {
    return H.capture(function fn23773() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32348(scope));
    }, env);
  }

  // F23774
  function make23774(env) {
    return H.capture(function fn23774() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32349(scope));
    }, env);
  }

  // F23775
  function make23775(env) {
    return H.capture(function fn23775() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32350(scope));
    }, env);
  }

  // F23776
  function make23776(env) {
    return H.capture(function fn23776() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32351(scope));
    }, env);
  }

  // F23777
  function make23777(env) {
    return H.capture(function fn23777() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32352(scope));
    }, env);
  }

  // F23778
  function make23778(env) {
    return H.capture(function fn23778() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32353(scope));
    }, env);
  }

  // F23779
  function make23779(env) {
    return H.capture(function fn23779() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32354(scope));
    }, env);
  }

  // F23780
  function make23780(env) {
    return H.capture(function fn23780() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32355(scope));
    }, env);
  }

  // F23781
  function make23781(env) {
    return H.capture(function fn23781() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32356(scope));
    }, env);
  }

  // F23782
  function make23782(env) {
    return H.capture(function fn23782() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32357(scope));
    }, env);
  }

  // F23783
  function make23783(env) {
    return H.capture(function fn23783() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make32358(scope));
    }, env);
  }

  // F32338 · ?anon_0_
  function make32338(env) {
    return H.capture(function fn32338(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 390; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 353; continue; }
              handler = 342;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 140; continue; }
              r5 = 1;
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 112; continue; }
              r5 = r1[3];
              r5[1] = r0;
              r8 = r5[0];
              r7 = r8.unwrap;
              r5 = r5[1];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 112:
              handler = 342;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 131:
              handler = 342;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 140:
              handler = 342;
              r5 = 1;
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 314; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[3] = r8;
              r10 = r1[0];
              r8[0] = r10;
              r14 = r1[1];
              r12 = r1[2];
              r11 = void 0;
              r8[1] = r11;
              r9 = r10.request;
              r8 = r10.base;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r11, [r13]);
              r13 = r13.API_BASE;
              r7 = r7[3];
              r12 = Reflect.apply(r7, r11, [r12]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r11 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r11, r7, [r13, r14, r12]);
              r8 = Reflect.apply(r8, r10, [r7]);
              r7 = {headers: null};
              r11 = r10.headers;
              r11 = Reflect.apply(r11, r10, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 314:
              handler = 342;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 333:
              handler = 342;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 342:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 353:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 376; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 376:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 388:
              handler = -1;
              throw r0;
            case 390:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32339 · ?anon_0_
  function make32339(env) {
    return H.capture(function fn32339(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 407; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 370; continue; }
              handler = 359;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 140; continue; }
              r5 = 1;
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 112; continue; }
              r5 = r1[3];
              r5[1] = r0;
              r8 = r5[0];
              r7 = r8.unwrap;
              r5 = r5[1];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 112:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 131:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 140:
              handler = 359;
              r5 = 1;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 331; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[3] = r8;
              r10 = r1[0];
              r8[0] = r10;
              r15 = r1[1];
              r13 = r1[2];
              r12 = void 0;
              r8[1] = r12;
              r9 = r10.request;
              r8 = r10.base;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r12, [r7]);
              r14 = r7.API_BASE;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r12 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r12, r7, [r14, r15]);
              r8 = Reflect.apply(r8, r10, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r14 = r10.headers;
              r12 = true;
              r12 = Reflect.apply(r14, r10, [r12]);
              r7.headers = r12;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r11 = Reflect.apply(r11, r12, [r13]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 331:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 350:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 359:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 370:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 405; continue; }
              if (r3 === r4) { block = 393; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 393:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 405:
              handler = -1;
              throw r0;
            case 407:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32340 · ?anon_0_
  function make32340(env) {
    return H.capture(function fn32340() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 431; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 394; continue; }
              handler = 383;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 383;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r16 = r13[2];
              r16 = Reflect.apply(r15, r14, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.gitRepo;
              r13 = r7[3];
              r7 = {};
              r19 = r11[0];
              r20 = r7;
              r17 = H.spread(r20, r19);
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 355:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 374:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 383:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 394:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 417; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 417:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 429:
              handler = -1;
              throw r0;
            case 431:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32341 · ?anon_0_
  function make32341(env) {
    return H.capture(function fn32341() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 431; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 394; continue; }
              handler = 383;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 383;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r16 = r13[2];
              r16 = Reflect.apply(r15, r14, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.gitStatus;
              r13 = r7[3];
              r7 = {};
              r19 = r11[0];
              r20 = r7;
              r17 = H.spread(r20, r19);
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 355:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 374:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 383:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 394:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 417; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 417:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 429:
              handler = -1;
              throw r0;
            case 431:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32342 · ?anon_0_
  function make32342(env) {
    return H.capture(function fn32342() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 496; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 459; continue; }
              handler = 448;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 448;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 448;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 448;
              r5 = 1;
              if (r3 === r5) { block = 439; continue; }
              if (r3 === r4) { block = 420; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r9 = r11[0];
              r12 = r9.path;
              r13 = r9.staged;
              r10 = r9.commit;
              r19 = {};
              r7 = null;
              r17 = Object.setPrototypeOf({path: 0, staged: 0, commit: 0}, r7);
              r18 = r9;
              r18 = H.spread(r19, r18, r17);
              r7 = r11.p;
              r9 = r7[3];
              r8 = {};
              r19 = r8;
              r15 = H.spread(r19, r18);
              H.own(r8, "path", r12);
              r12 = void 0;
              if (!r13) { block = 258; continue; }
              r12 = r5;
            case 258:
              handler = 448;
              H.own(r8, "staged", r12);
              H.own(r8, "commit", r10);
              r16 = Reflect.apply(r9, r14, [r8]);
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r13 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r13, r14, [r15]);
              r15 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.gitDiff;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14, r16]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 420:
              handler = 448;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 439:
              handler = 448;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 448:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 459:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 494; continue; }
              if (r3 === r4) { block = 482; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 482:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 494:
              handler = -1;
              throw r0;
            case 496:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32343 · ?anon_0_
  function make32343(env) {
    return H.capture(function fn32343() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 431; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 394; continue; }
              handler = 383;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 383;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r16 = r13[2];
              r16 = Reflect.apply(r15, r14, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.gitLog;
              r13 = r7[3];
              r7 = {};
              r19 = r11[0];
              r20 = r7;
              r17 = H.spread(r20, r19);
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 355:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 374:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 383:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 394:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 417; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 417:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 429:
              handler = -1;
              throw r0;
            case 431:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32344 · ?anon_0_
  function make32344(env) {
    return H.capture(function fn32344() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 431; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 394; continue; }
              handler = 383;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 383;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r16 = r13[2];
              r16 = Reflect.apply(r15, r14, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.gitShow;
              r13 = r7[3];
              r7 = {};
              r19 = r11[0];
              r20 = r7;
              r17 = H.spread(r20, r19);
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 355:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 374:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 383:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 394:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 417; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 417:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 429:
              handler = -1;
              throw r0;
            case 431:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32345 · ?anon_0_
  function make32345(env) {
    return H.capture(function fn32345() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 431; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 394; continue; }
              handler = 383;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 383;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r16 = r13[2];
              r16 = Reflect.apply(r15, r14, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.gitBranches;
              r13 = r7[3];
              r7 = {};
              r19 = r11[0];
              r20 = r7;
              r17 = H.spread(r20, r19);
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 355:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 374:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 383:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 394:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 417; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 417:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 429:
              handler = -1;
              throw r0;
            case 431:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32346 · ?anon_0_
  function make32346(env) {
    return H.capture(function fn32346() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 473; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 436; continue; }
              handler = 425;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 425;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 425;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 425;
              r5 = 1;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 397; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r9 = r11[0];
              r18 = r9.fresh;
              r21 = {};
              r7 = null;
              r19 = Object.setPrototypeOf({fresh: 0}, r7);
              r20 = r9;
              r20 = H.spread(r21, r20, r19);
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r16 = r13[2];
              r16 = Reflect.apply(r15, r14, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.gitOverview;
              r13 = r7[3];
              r7 = {};
              r21 = r7;
              r17 = H.spread(r21, r20);
              r17 = void 0;
              if (!r18) { block = 301; continue; }
              r17 = r5;
            case 301:
              handler = 425;
              H.own(r7, "fresh", r17);
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null, longRequest: true};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 397:
              handler = 425;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 416:
              handler = 425;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 425:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 436:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 459; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 459:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 471:
              handler = -1;
              throw r0;
            case 473:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32347 · ?anon_0_
  function make32347(env) {
    return H.capture(function fn32347() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 439; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 402; continue; }
              handler = 391;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 391;
              r5 = 1;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.gitStage;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 363:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 391:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 402:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 425; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 425:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 437:
              handler = -1;
              throw r0;
            case 439:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32348 · ?anon_0_
  function make32348(env) {
    return H.capture(function fn32348() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 439; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 402; continue; }
              handler = 391;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 391;
              r5 = 1;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.gitUnstage;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 363:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 391:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 402:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 425; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 425:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 437:
              handler = -1;
              throw r0;
            case 439:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32349 · ?anon_0_
  function make32349(env) {
    return H.capture(function fn32349() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 439; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 402; continue; }
              handler = 391;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 391;
              r5 = 1;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.gitCommit;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 363:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 391:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 402:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 425; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 425:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 437:
              handler = -1;
              throw r0;
            case 439:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32350 · ?anon_0_
  function make32350(env) {
    return H.capture(function fn32350() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 439; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 402; continue; }
              handler = 391;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 391;
              r5 = 1;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.gitPush;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 363:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 391:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 402:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 425; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 425:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 437:
              handler = -1;
              throw r0;
            case 439:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32351 · ?anon_0_
  function make32351(env) {
    return H.capture(function fn32351() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 439; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 402; continue; }
              handler = 391;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 391;
              r5 = 1;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.gitCommitMessage;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null, longRequest: true};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 363:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 391:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 402:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 425; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 425:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 437:
              handler = -1;
              throw r0;
            case 439:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32352 · ?anon_0_
  function make32352(env) {
    return H.capture(function fn32352() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 439; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 402; continue; }
              handler = 391;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 391;
              r5 = 1;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.gitCheckout;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 363:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 391:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 402:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 425; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 425:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 437:
              handler = -1;
              throw r0;
            case 439:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32353 · ?anon_0_
  function make32353(env) {
    return H.capture(function fn32353() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 431; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 394; continue; }
              handler = 383;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 383;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r16 = r13[2];
              r16 = Reflect.apply(r15, r14, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.gitPrs;
              r13 = r7[3];
              r7 = {};
              r19 = r11[0];
              r20 = r7;
              r17 = H.spread(r20, r19);
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 355:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 374:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 383:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 394:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 417; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 417:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 429:
              handler = -1;
              throw r0;
            case 431:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32354 · ?anon_0_
  function make32354(env) {
    return H.capture(function fn32354() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 431; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 394; continue; }
              handler = 383;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 383;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r16 = r13[2];
              r16 = Reflect.apply(r15, r14, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.gitPrChecks;
              r13 = r7[3];
              r7 = {};
              r19 = r11[0];
              r20 = r7;
              r17 = H.spread(r20, r19);
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 355:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 374:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 383:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 394:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 417; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 417:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 429:
              handler = -1;
              throw r0;
            case 431:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32355 · ?anon_0_
  function make32355(env) {
    return H.capture(function fn32355() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 439; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 402; continue; }
              handler = 391;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 391;
              r5 = 1;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.gitPrReady;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 363:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 391:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 402:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 425; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 425:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 437:
              handler = -1;
              throw r0;
            case 439:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32356 · ?anon_0_
  function make32356(env) {
    return H.capture(function fn32356() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 439; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 402; continue; }
              handler = 391;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 391;
              r5 = 1;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.gitPrMerge;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 363:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 391;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 391:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 402:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 425; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 425:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 437:
              handler = -1;
              throw r0;
            case 439:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32357 · ?anon_0_
  function make32357(env) {
    return H.capture(function fn32357() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 431; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 394; continue; }
              handler = 383;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 383;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r16 = r13[2];
              r16 = Reflect.apply(r15, r14, [r16]);
              r16 = r16.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r13 = r13.PATH;
              r15 = r13.gitPrComments;
              r13 = r7[3];
              r7 = {};
              r19 = r11[0];
              r20 = r7;
              r17 = H.spread(r20, r19);
              r14 = Reflect.apply(r13, r14, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 355:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 374:
              handler = 383;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 383:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 394:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 429; continue; }
              if (r3 === r4) { block = 417; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 417:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 429:
              handler = -1;
              throw r0;
            case 431:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32358 · ?anon_0_
  function make32358(env) {
    return H.capture(function fn32358() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 330; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 293; continue; }
              handler = 282;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 134; continue; }
              r5 = 1;
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 106; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.reviewers;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 106:
              handler = 282;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 125:
              handler = 282;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 134:
              handler = 282;
              r5 = 1;
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 254; continue; }
              r12 = env.p;
              r7 = H.scope(null);
              r1[0] = r7;
              r11 = void 0;
              r7[0] = r11;
              r7 = r12.p;
              r10 = r7[4];
              r9 = r12[1];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r8, r11, [r7]);
              r7 = r7.PATH;
              r8 = r7.gitForgeReviewers;
              r7 = {};
              r14 = r12[0];
              r15 = r7;
              r12 = H.spread(r15, r14);
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 254:
              handler = 282;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 273:
              handler = 282;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 282:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 293:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 328; continue; }
              if (r3 === r4) { block = 316; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 316:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 328:
              handler = -1;
              throw r0;
            case 330:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  return make1799(void 0);
};
