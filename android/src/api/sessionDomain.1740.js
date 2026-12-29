// Metro 1740 · sessionDomain
module.exports = function(H) {
  // F1741
  function make1741(env) {
    return H.capture(function module1740(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make11961(scope);
      scope[5] = make11962(scope);
      scope[6] = make11963(scope);
      scope[7] = make11964(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.sessionDomain = void 0;
      exports.takeNewSessionCacheHint = make11960(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      const value7 = {sessionsPage: null, sessionHead: null, sessions: null, sessionChildren: null, monitor: null, archivedSessions: null, messages: null, sessionStep: null, sessionTurnSteps: null, sessionTurnOutline: null, sessionChanges: null, sessionStopSummary: null, sessionRunTimeline: null, sessionAnswerSources: null, sessionAttachment: null, sessionAttachmentTarget: null, sessionAttachmentDims: null, sessionLocalImage: null, sessionFile: null, sessionArtifacts: null, sessionOverview: null, rename: null, markSessionRead: null, fork: null, newSession: null, stop: null, archiveSession: null, unarchiveSession: null, pinSession: null, clearArchivedSessions: null};
      value7.sessionsPage = make11965(scope);
      value7.sessionHead = make11966(scope);
      value7.sessions = make11967(scope);
      value7.sessionChildren = make11968(scope);
      value7.monitor = make11969(scope);
      value7.archivedSessions = make11970(scope);
      value7.messages = make11971(scope);
      value7.sessionStep = make11972(scope);
      value7.sessionTurnSteps = make11973(scope);
      value7.sessionTurnOutline = make11974(scope);
      value7.sessionChanges = make11975(scope);
      value7.sessionStopSummary = make11976(scope);
      value7.sessionRunTimeline = make11977(scope);
      value7.sessionAnswerSources = make11978(scope);
      value7.sessionAttachment = make11979(scope);
      value7.sessionAttachmentTarget = make11980(scope);
      value7.sessionAttachmentDims = make11981(scope);
      value7.sessionLocalImage = make11982(scope);
      value7.sessionFile = make11983(scope);
      value7.sessionArtifacts = make11984(scope);
      value7.sessionOverview = make11985(scope);
      value7.rename = make11986(scope);
      value7.markSessionRead = make11987(scope);
      value7.fork = make11988(scope);
      value7.newSession = make11989(scope);
      value7.stop = make11990(scope);
      value7.archiveSession = make11991(scope);
      value7.unarchiveSession = make11992(scope);
      value7.pinSession = make11993(scope);
      value7.clearArchivedSessions = make11994(scope);
      exports.sessionDomain = value7;
      return void 0;
    }, env);
  }

  // F11960 · takeNewSessionCacheHint
  function make11960(env) {
    return H.capture(function takeNewSessionCacheHint(arg1) {
      const value = env[3];
      const get_delete = value.delete;
      return Reflect.apply(get_delete, value, [arg1]);
    }, env);
  }

  // F11961 · requestSessionListPage
  function make11961(env) {
    return H.capture(function requestSessionListPage(arg1, arg2, arg3, arg4, arg5, arg6) {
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

  // F11962 · _requestSessionListPage
  function make11962(env) {
    return H.capture(function _requestSessionListPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23470(r4);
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

  // F11963 · loadSessionListPage
  function make11963(env) {
    return H.capture(function loadSessionListPage(arg1, arg2) {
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

  // F11964 · _loadSessionListPage
  function make11964(env) {
    return H.capture(function _loadSessionListPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23471(r4);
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

  // F11965 · sessionsPage
  function make11965(env) {
    return H.capture(function sessionsPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23472(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F11966 · sessionHead
  function make11966(env) {
    return H.capture(function sessionHead(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23473(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11967 · sessions
  function make11967(env) {
    return H.capture(function sessions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23474(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F11968 · sessionChildren
  function make11968(env) {
    return H.capture(function sessionChildren(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23475(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11969 · monitor
  function make11969(env) {
    return H.capture(function monitor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23476(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F11970 · archivedSessions
  function make11970(env) {
    return H.capture(function archivedSessions(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23477(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11971 · messages
  function make11971(env) {
    return H.capture(function messages(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23478(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F11972 · sessionStep
  function make11972(env) {
    return H.capture(function sessionStep(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = H.thisArg(this);
      scope[4] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23479(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11973 · sessionTurnSteps
  function make11973(env) {
    return H.capture(function sessionTurnSteps(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      const value = H.thisArg(this);
      scope[6] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23480(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11974 · sessionTurnOutline
  function make11974(env) {
    return H.capture(function sessionTurnOutline(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23481(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11975 · sessionChanges
  function make11975(env) {
    return H.capture(function sessionChanges(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23482(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11976 · sessionStopSummary
  function make11976(env) {
    return H.capture(function sessionStopSummary(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23483(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11977 · sessionRunTimeline
  function make11977(env) {
    return H.capture(function sessionRunTimeline(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23484(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11978 · sessionAnswerSources
  function make11978(env) {
    return H.capture(function sessionAnswerSources(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23485(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11979 · sessionAttachment
  function make11979(env) {
    return H.capture(function sessionAttachment(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23486(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11980 · sessionAttachmentTarget
  function make11980(env) {
    return H.capture(function sessionAttachmentTarget(arg1, arg2) {
      const value = H.thisArg(this);
      const value2 = {url: null, headers: null, e2ee: null, body: null};
      const get_base = value.base;
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[2];
      const value6 = value3(value5);
      const get_API_BASE = value6.API_BASE;
      const value7 = value4[2];
      const value8 = value3(value7);
      const get_PATH = value8.PATH;
      const get_sessionAttachment = get_PATH.sessionAttachment;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "", [get_API_BASE, get_sessionAttachment]);
      const value10 = Reflect.apply(get_base, value, [value9]);
      value2.url = value10;
      const get_headers = value.headers;
      const value11 = Reflect.apply(get_headers, value, [true]);
      value2.headers = value11;
      const get_envelopeContext = value.envelopeContext;
      const value12 = Reflect.apply(get_envelopeContext, value, []);
      value2.e2ee = value12;
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value13 = {sessionId: null, attachmentId: null, raw: true};
      value13.sessionId = arg1;
      value13.attachmentId = arg2;
      const value14 = Reflect.apply(get_stringify, global_JSON, [value13]);
      value2.body = value14;
      return value2;
    }, env);
  }

  // F11981 · sessionAttachmentDims
  function make11981(env) {
    return H.capture(function sessionAttachmentDims(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23487(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11982 · sessionLocalImage
  function make11982(env) {
    return H.capture(function sessionLocalImage(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23488(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11983 · sessionFile
  function make11983(env) {
    return H.capture(function sessionFile(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23489(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11984 · sessionArtifacts
  function make11984(env) {
    return H.capture(function sessionArtifacts(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23490(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11985 · sessionOverview
  function make11985(env) {
    return H.capture(function sessionOverview(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23491(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11986 · rename
  function make11986(env) {
    return H.capture(function rename(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23492(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11987 · markSessionRead
  function make11987(env) {
    return H.capture(function markSessionRead(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23493(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11988 · fork
  function make11988(env) {
    return H.capture(function fork(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23494(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11989 · newSession
  function make11989(env) {
    return H.capture(function newSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23495(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F11990 · stop
  function make11990(env) {
    return H.capture(function stop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23496(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11991 · archiveSession
  function make11991(env) {
    return H.capture(function archiveSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23497(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F11992 · unarchiveSession
  function make11992(env) {
    return H.capture(function unarchiveSession(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23498(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F11993 · pinSession
  function make11993(env) {
    return H.capture(function pinSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23499(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F11994 · clearArchivedSessions
  function make11994(env) {
    return H.capture(function clearArchivedSessions() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23500(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23470
  function make23470(env) {
    return H.capture(function fn23470(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[8] = 0;
      scope[9] = 0;
      return H.generator(make32141(scope));
    }, env);
  }

  // F23471
  function make23471(env) {
    return H.capture(function fn23471(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      const value2 = arguments[3];
      scope[3] = value2;
      const value3 = arguments[4];
      scope[4] = value3;
      const value4 = arguments[5];
      scope[5] = value4;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      const value5 = H.generator(make32142(scope));
      const get_next = value5.next;
      Reflect.apply(get_next, value5, []);
      return value5;
    }, env);
  }

  // F23472
  function make23472(env) {
    return H.capture(function fn23472() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      const value3 = arguments[2];
      scope[2] = value3;
      scope[5] = 0;
      scope[6] = 0;
      const value4 = H.generator(make32143(scope));
      const get_next = value4.next;
      Reflect.apply(get_next, value4, []);
      return value4;
    }, env);
  }

  // F23473
  function make23473(env) {
    return H.capture(function fn23473() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32144(scope));
    }, env);
  }

  // F23474
  function make23474(env) {
    return H.capture(function fn23474() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32145(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23475
  function make23475(env) {
    return H.capture(function fn23475() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32146(scope));
    }, env);
  }

  // F23476
  function make23476(env) {
    return H.capture(function fn23476(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[5] = 0;
      scope[6] = 0;
      const value3 = H.generator(make32147(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F23477
  function make23477(env) {
    return H.capture(function fn23477() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make32148(scope));
    }, env);
  }

  // F23478
  function make23478(env) {
    return H.capture(function fn23478(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      const value2 = arguments[3];
      scope[3] = value2;
      const value3 = arguments[4];
      scope[4] = value3;
      const value4 = arguments[5];
      scope[5] = value4;
      const value5 = arguments[6];
      scope[6] = value5;
      const value6 = arguments[7];
      scope[7] = value6;
      const value7 = arguments[8];
      scope[8] = value7;
      const value8 = arguments[9];
      scope[9] = value8;
      scope[12] = 0;
      scope[13] = 0;
      const value9 = H.generator(make32149(scope));
      const get_next = value9.next;
      Reflect.apply(get_next, value9, []);
      return value9;
    }, env);
  }

  // F23479
  function make23479(env) {
    return H.capture(function fn23479() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32150(scope));
    }, env);
  }

  // F23480
  function make23480(env) {
    return H.capture(function fn23480() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32151(scope));
    }, env);
  }

  // F23481
  function make23481(env) {
    return H.capture(function fn23481() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32152(scope));
    }, env);
  }

  // F23482
  function make23482(env) {
    return H.capture(function fn23482() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32153(scope));
    }, env);
  }

  // F23483
  function make23483(env) {
    return H.capture(function fn23483() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32154(scope));
    }, env);
  }

  // F23484
  function make23484(env) {
    return H.capture(function fn23484() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32155(scope));
    }, env);
  }

  // F23485
  function make23485(env) {
    return H.capture(function fn23485() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32156(scope));
    }, env);
  }

  // F23486
  function make23486(env) {
    return H.capture(function fn23486() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32157(scope));
    }, env);
  }

  // F23487
  function make23487(env) {
    return H.capture(function fn23487() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make32158(scope));
    }, env);
  }

  // F23488
  function make23488(env) {
    return H.capture(function fn23488() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32159(scope));
    }, env);
  }

  // F23489
  function make23489(env) {
    return H.capture(function fn23489() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32160(scope));
    }, env);
  }

  // F23490
  function make23490(env) {
    return H.capture(function fn23490() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32161(scope));
    }, env);
  }

  // F23491
  function make23491(env) {
    return H.capture(function fn23491() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32162(scope));
    }, env);
  }

  // F23492
  function make23492(env) {
    return H.capture(function fn23492() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make32163(scope));
    }, env);
  }

  // F23493
  function make23493(env) {
    return H.capture(function fn23493() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32164(scope));
    }, env);
  }

  // F23494
  function make23494(env) {
    return H.capture(function fn23494() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32165(scope));
    }, env);
  }

  // F23495
  function make23495(env) {
    return H.capture(function fn23495() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32166(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23496
  function make23496(env) {
    return H.capture(function fn23496() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32167(scope));
    }, env);
  }

  // F23497
  function make23497(env) {
    return H.capture(function fn23497(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32168(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23498
  function make23498(env) {
    return H.capture(function fn23498() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32169(scope));
    }, env);
  }

  // F23499
  function make23499(env) {
    return H.capture(function fn23499(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32170(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23500
  function make23500(env) {
    return H.capture(function fn23500() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make32171(scope));
    }, env);
  }

  // F32141 · ?anon_0_
  function make32141(env) {
    return H.capture(function fn32141(arg1, arg2, arg3, arg4, arg5, arg6) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1323; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1286; continue; }
              handler = 1275;
              r2 = r4;
              r1[9] = r4;
              r7 = r1[8];
              r9 = 0;
              if (r9 === r7) { block = 799; continue; }
              r5 = 1;
              if (r5 === r7) { block = 661; continue; }
              if (r3 === r5) { block = 652; continue; }
              if (r3 === r4) { block = 633; continue; }
              r7 = r1[6];
              r8 = r1[7];
              r7[3] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r11 = void 0;
              r8 = Reflect.apply(r10, r11, [r8]);
              r10 = r8.throwIfAborted;
              r8 = r7[1];
              r8 = Reflect.apply(r10, r11, [r8]);
              r8 = globalThis;
              r12 = H.globalValue("Array");
              r10 = r12.isArray;
              r7 = r7[3];
              r7 = r7.items;
              r7 = Reflect.apply(r10, r12, [r7]);
              if (r7) { block = 165; continue; }
              r10 = [];
              block = 178; continue;
            case 165:
              handler = 1275;
              r7 = r1[6];
              r7 = r7[3];
              r10 = r7.items;
            case 178:
              handler = 1275;
              r7 = r1[6];
              r12 = r1[7];
              r7[4] = r10;
              r10 = r7[3];
              r13 = r10.hasMore;
              r10 = true;
              r13 = r13 === r10;
              r7[5] = r13;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[4];
              r12 = Reflect.apply(r13, r11, [r12]);
              r13 = r12.mirrorEnvelopeOf;
              r12 = r7[3];
              r12 = Reflect.apply(r13, r11, [r12]);
              r7[6] = r12;
              r12 = false;
              r7[7] = r12;
              r12 = H.globalValue("Array");
              r8 = r12.isArray;
              r7 = r7[3];
              r7 = r7.items;
              r7 = Reflect.apply(r8, r12, [r7]);
              if (r7) { block = 514; continue; }
              r7 = r1[6];
              r8 = r7[6];
              if (!r8) { block = 514; continue; }
              r7 = r7[0];
              r7 = r7.session;
              r8 = r7.historyKey;
              r7 = null;
              if (!r8) { block = 391; continue; }
              r8 = r1[6];
              r12 = r1[7];
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[4];
              r12 = Reflect.apply(r13, r11, [r12]);
              r15 = r12.openMirrorList;
              r12 = r8[0];
              r12 = r12.session;
              r25 = r12.historyKey;
              r12 = r8[0];
              r12 = r12.session;
              r23 = r12.instanceId;
              r22 = r8[6];
              r24 = "sessions";
              r26 = void 0;
              r7 = Reflect.apply(r15, r26, [r25, r24, r23, r22]);
            case 391:
              handler = 1275;
              r8 = r1[6];
              r8[8] = r7;
              r7 = r8[8];
              if (r7) { block = 466; continue; }
              r7 = r1[7];
              r12 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r12, r11, [r7]);
              r14 = r7.ApiError;
              r12 = void 0;
              r25 = "mirror-envelope-unreadable";
              r24 = {key: "err.e2ee.mirrorEnvelopeUnreadable"};
              r26 = r12;
              r7 = Reflect.construct(r14, [r25, r24]);
              r7 = H.isObject(r7) ? r7 : r12;
              throw r7;
            case 466:
              handler = 1275;
              r7 = r8[8];
              r7 = r7.items;
              r8[4] = r7;
              r7 = r8[8];
              r7 = r7.hasMore;
              r7 = r7 === r10;
              r8[5] = r7;
              r7 = r8[4];
              r7 = r7.length;
              r7 = r7 === r9;
              r8[7] = r7;
            case 514:
              handler = 1275;
              r7 = r1[6];
              r9 = r1[7];
              r8 = {};
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[6];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.readListMeta;
              r9 = r7[3];
              r24 = Reflect.apply(r10, r11, [r9]);
              r25 = r8;
              r9 = H.spread(r25, r24);
              r9 = r7[4];
              H.own(r8, "items", r9);
              r9 = r7[5];
              H.own(r8, "hasMore", r9);
              r7 = r7[7];
              if (r7) { block = 594; continue; }
              r7 = {};
              block = 604; continue;
            case 594:
              handler = 1275;
              r7 = {emptyConfirmed: true};
            case 604:
              handler = 1275;
              r25 = r8;
              r24 = r7;
              r7 = H.spread(r25, r24);
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 633:
              handler = 1275;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 652:
              handler = 1275;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 661:
              handler = 1275;
              if (r3 === r5) { block = 790; continue; }
              if (r3 === r4) { block = 771; continue; }
              r7 = r1[6];
              r8 = r1[7];
              r7[2] = r0;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.throwIfAborted;
              r8 = r7[1];
              r8 = Reflect.apply(r9, r10, [r8]);
              r11 = r7[0];
              r10 = r11.unwrap;
              r9 = r7[2];
              r8 = r7[1];
              r7 = false;
              r7 = Reflect.apply(r10, r11, [r9, r7, r8]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 771:
              handler = 1275;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 790:
              handler = 1275;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 799:
              handler = 1275;
              r5 = 1;
              if (r3 === r5) { block = 1266; continue; }
              if (r3 === r4) { block = 1247; continue; }
              r12 = env.p;
              r1[7] = r12;
              r13 = H.scope(null);
              r1[6] = r13;
              r10 = r1[0];
              r13[0] = r10;
              r8 = r1[1];
              r7 = r1[2];
              r9 = r1[3];
              r16 = r1[4];
              r11 = r1[5];
              r13[1] = r11;
              r17 = void 0;
              r13[2] = r17;
              r13[3] = r17;
              r13[4] = r17;
              r13[5] = r17;
              r13[6] = r17;
              r13[7] = r17;
              r13[8] = r17;
              r15 = "";
              r13 = r15;
              if (!r8) { block = 911; continue; }
              r13 = "?fresh=1";
            case 911:
              handler = 1275;
              r20 = r15 + r13;
              r14 = r20;
              if (!r7) { block = 980; continue; }
              r19 = "?";
              if (!r20) { block = 955; continue; }
              r13 = globalThis;
              r13 = H.globalValue("HermesInternal");
              r18 = r13.concat;
              r13 = "&";
              r19 = Reflect.apply(r18, r15, [r20, r13]);
            case 955:
              handler = 1275;
              r13 = globalThis;
              r13 = H.globalValue("HermesInternal");
              r18 = r13.concat;
              r13 = "archived=1";
              r14 = Reflect.apply(r18, r15, [r19, r13]);
            case 980:
              handler = 1275;
              r13 = r15;
              if (!r7) { block = 1035; continue; }
              r13 = r15;
              if (!r9) { block = 1035; continue; }
              r21 = r9.offset;
              r20 = r9.limit;
              r9 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r19 = r9.concat;
              r18 = "&limit=";
              r9 = "&offset=";
              r13 = Reflect.apply(r19, r9, [r21, r18, r20]);
            case 1035:
              handler = 1275;
              r9 = r15;
              if (r8) { block = 1088; continue; }
              r9 = r15;
              if (r7) { block = 1088; continue; }
              r9 = r15;
              if (!r16) { block = 1088; continue; }
              r7 = globalThis;
              r8 = H.globalValue("encodeURIComponent");
              r16 = Reflect.apply(r8, r17, [r16]);
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "?rev=";
              r9 = Reflect.apply(r8, r7, [r16]);
            case 1088:
              handler = 1275;
              r7 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r8 = r8.concat;
              r14 = Reflect.apply(r8, r15, [r14, r13, r9]);
              r9 = r10.request;
              r8 = r10.base;
              r16 = r12[0];
              r13 = r12[1];
              r13 = r13[2];
              r13 = Reflect.apply(r16, r17, [r13]);
              r13 = r13.API_BASE;
              r16 = r12[0];
              r12 = r12[1];
              r12 = r12[2];
              r12 = Reflect.apply(r16, r17, [r12]);
              r12 = r12.PATH;
              r12 = r12.sessions;
              r7 = H.globalValue("HermesInternal");
              r7 = r7.concat;
              r7 = Reflect.apply(r7, r15, [r13, r12, r14]);
              r8 = Reflect.apply(r8, r10, [r7]);
              r7 = {headers: null, signal: null};
              r12 = r10.headers;
              r12 = Reflect.apply(r12, r10, []);
              r7.headers = r12;
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1247:
              handler = 1275;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1266:
              handler = 1275;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1275:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[9] = r6;
              throw r5;
            case 1286:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1321; continue; }
              if (r3 === r4) { block = 1309; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1309:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1321:
              handler = -1;
              throw r0;
            case 1323:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F32142 · ?anon_0_
  function make32142(env) {
    return H.capture(function fn32142(arg1, arg2) {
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
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1067; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 0;
              r12 = void 0;
              r5 = 1;
              r10 = env.p;
              r8 = null;
              if (r14 === r7) { block = 1033; continue; }
            case 51:
              handler = 998;
              r2 = r4;
              r1[11] = r4;
              r14 = r1[10];
              if (r13 === r14) { block = 823; continue; }
              if (r5 === r14) { block = 294; continue; }
              if (r4 === r14) { block = 237; continue; }
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 161; continue; }
              r1[9] = r13;
              r14 = r1[6];
              r15 = r14[8];
              r15 = Reflect.apply(r15, r12, []);
              r15 = r14[0];
              r15 = r15.sessionsInFlight;
              r14 = r14[10];
              if (!(r15 === r14)) { block = 142; continue; }
              r14 = r1[6];
              r14 = r14[0];
              r14.sessionsInFlight = r8;
            case 142:
              handler = 998;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 161:
              handler = 998;
              r1[9] = r13;
              r14 = r1[6];
              r15 = r14[8];
              r15 = Reflect.apply(r15, r12, []);
              r15 = r14[0];
              r15 = r15.sessionsInFlight;
              r14 = r14[10];
              if (!(r15 === r14)) { block = 209; continue; }
              r14 = r1[6];
              r14 = r14[0];
              r14.sessionsInFlight = r8;
            case 209:
              handler = 998;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 228:
              handler = 998;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 237:
              handler = 998;
              r15 = r1[6];
              r14 = r1[8];
              r6 = r14;
              r1[9] = r13;
              r16 = r15[8];
              r16 = Reflect.apply(r16, r12, []);
              r16 = r15[0];
              r16 = r16.sessionsInFlight;
              r15 = r15[10];
              if (!(r16 === r15)) { block = 292; continue; }
              r15 = r1[6];
              r15 = r15[0];
              r15.sessionsInFlight = r8;
            case 292:
              handler = 998;
              throw r14;
            case 294:
              handler = 998;
              if (r3 === r5) { block = 814; continue; }
              if (r3 === r4) { block = 795; continue; }
              r14 = r1[6];
              r15 = r1[7];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r12, [r15]);
              r16 = r15.throwIfAborted;
              r15 = r14[5];
              r15 = r15.signal;
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = r14[2];
              r14 = r1[6];
              if (r15) { block = 739; continue; }
              r15 = r14[0];
              r15 = r15.sessionsInFlight;
              r14[6] = r15;
              r15 = r14[6];
              if (!r15) { block = 472; continue; }
              r15 = r1[6];
              r15 = r15[6];
              r15 = r15.controller;
              r15 = r15.signal;
              r15 = r15.aborted;
              if (r15) { block = 472; continue; }
              r15 = r1[6];
              r16 = r15[1];
              if (r16) { block = 472; continue; }
              r15 = r15[5];
              r15 = r15.replace;
              if (r15) { block = 472; continue; }
              r15 = r1[6];
              r15 = r15[6];
              r16 = r15.promise;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 472:
              handler = 998;
              r15 = r1[6];
              r15 = r15[5];
              r15 = r15.replace;
              if (!r15) { block = 544; continue; }
              r16 = r1[6];
              r15 = r16[6];
              if (!r15) { block = 544; continue; }
              r15 = r16[1];
              if (r15) { block = 520; continue; }
              r15 = r16[6];
              r15 = r15.fresh;
              r16[1] = r15;
            case 520:
              handler = 998;
              r15 = r1[6];
              r15 = r15[6];
              r16 = r15.controller;
              r15 = r16.abort;
              r15 = Reflect.apply(r15, r16, []);
            case 544:
              handler = 998;
              r15 = r1[6];
              r16 = r1[7];
              r18 = r16[0];
              r17 = r16[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r12, [r17]);
              r18 = r17.listReadController;
              r17 = r15[5];
              r17 = r17.signal;
              r17 = Reflect.apply(r18, r12, [r17]);
              r18 = r17.controller;
              r15[7] = r18;
              r17 = r17.detach;
              r15[8] = r17;
              r20 = r16[4];
              r26 = r15[0];
              r25 = r15[1];
              r22 = r15[4];
              r16 = r15[7];
              r21 = r16.signal;
              r27 = void 0;
              r24 = false;
              r23 = void 0;
              r16 = Reflect.apply(r20, r27, [r26, r25, r24, r23, r22, r21]);
              r15[9] = r16;
              r16 = {promise: null, controller: null, fresh: null};
              r17 = r15[9];
              r16.promise = r17;
              r17 = r15[7];
              r16.controller = r17;
              r17 = r15[1];
              r16.fresh = r17;
              r15[10] = r16;
              r16 = r15[0];
              r15 = r15[10];
              r16.sessionsInFlight = r15;
              r15 = r1[6];
              r1[9] = r5;
              r16 = r15[9];
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 739:
              handler = 998;
              r15 = r1[7];
              r17 = r15[4];
              r26 = r14[0];
              r23 = r14[3];
              r14 = r14[5];
              r21 = r14.signal;
              r27 = void 0;
              r25 = true;
              r24 = true;
              r22 = void 0;
              r15 = Reflect.apply(r17, r27, [r26, r25, r24, r23, r22, r21]);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 795:
              handler = 998;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 814:
              handler = 998;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 823:
              handler = 998;
              if (r3 === r5) { block = 989; continue; }
              if (r3 === r4) { block = 970; continue; }
              r1[7] = r10;
              r14 = H.scope(null);
              r1[6] = r14;
              r14[2] = r12;
              r14[3] = r12;
              r14[4] = r12;
              r14[5] = r12;
              r15 = r1[0];
              r14[0] = r15;
              r15 = r1[1];
              r14[1] = r15;
              r15 = r1[2];
              if (!(r15 === r12)) { block = 893; continue; }
              r15 = false;
            case 893:
              handler = 998;
              r14[2] = r15;
              r15 = r1[3];
              r14[3] = r15;
              r15 = r1[4];
              r14[4] = r15;
              r15 = r1[5];
              if (!(r15 === r12)) { block = 923; continue; }
              r15 = {};
            case 923:
              handler = 998;
              r14[5] = r15;
              r14[6] = r12;
              r14[7] = r12;
              r14[8] = r12;
              r14[9] = r12;
              r14[10] = r12;
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r14 = {value: void 0, done: false};
              return r14;
            case 970:
              handler = 998;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 989:
              handler = 998;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 998:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[8] = r14;
              r14 = r1[9];
              if (r13 === r14) { block = 1024; continue; }
              r1[10] = r4;
              block = 51; continue;
            case 1024:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1033:
              handler = -1;
              if (r3 === r5) { block = 1065; continue; }
              if (r3 === r4) { block = 1053; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1053:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1065:
              handler = -1;
              throw r0;
            case 1067:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F32143 · ?anon_0_
  function make32143(env) {
    return H.capture(function fn32143() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 327; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 290; continue; }
              handler = 279;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 156; continue; }
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 128; continue; }
              r5 = r1[3];
              r7 = r1[4];
              r8 = r7.p;
              r12 = r8[6];
              r18 = r7[0];
              r17 = r5[0];
              r14 = r5[1];
              r13 = r5[2];
              r16 = false;
              r19 = void 0;
              r15 = void 0;
              r7 = Reflect.apply(r12, r19, [r18, r17, r16, r15, r14, r13]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 128:
              handler = 279;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 147:
              handler = 279;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 156:
              handler = 279;
              r5 = 1;
              if (r3 === r5) { block = 270; continue; }
              if (r3 === r4) { block = 251; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r9 = void 0;
              r8[0] = r9;
              r8[1] = r9;
              r8[2] = r9;
              r7 = r1[0];
              if (!(r7 === r9)) { block = 208; continue; }
              r7 = false;
            case 208:
              handler = 279;
              r8[0] = r7;
              r7 = r1[1];
              r8[1] = r7;
              r7 = r1[2];
              r8[2] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 251:
              handler = 279;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 270:
              handler = 279;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 279:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 290:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 313; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 313:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 325:
              handler = -1;
              throw r0;
            case 327:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32144 · ?anon_0_
  function make32144(env) {
    return H.capture(function fn32144() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 761; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 724; continue; }
              handler = 713;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r8 = 0;
              if (r8 === r7) { block = 356; continue; }
              r5 = 1;
              if (r5 === r7) { block = 263; continue; }
              if (r3 === r5) { block = 254; continue; }
              if (r3 === r4) { block = 235; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r7 = r7.seq;
              r9 = 0;
              if (!(typeof r7 === "number")) { block = 182; continue; }
              r7 = r1[0];
              r10 = globalThis;
              r11 = H.globalValue("Number");
              r10 = r11.isSafeInteger;
              r7 = r7[1];
              r7 = r7.seq;
              r7 = Reflect.apply(r10, r11, [r7]);
              r9 = 0;
              if (!r7) { block = 182; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.seq;
              r7 = r7 > r8;
              r9 = 0;
              if (!r7) { block = 182; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r9 = r7.seq;
            case 182:
              handler = 713;
              r8 = {seq: null, known: null};
              r7 = r1[0];
              r8.seq = r9;
              r7 = r7[1];
              r9 = r7.known;
              r7 = true;
              r7 = r9 === r7;
              r8.known = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 235:
              handler = 713;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 254:
              handler = 713;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 263:
              handler = 713;
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 328; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[3];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 328:
              handler = 713;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 347:
              handler = 713;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 356:
              handler = 713;
              r5 = 1;
              if (r3 === r5) { block = 704; continue; }
              if (r3 === r4) { block = 685; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r19 = void 0;
              r7[0] = r19;
              r7[1] = r19;
              r8 = r11[1];
              r18 = "";
              r17 = r18;
              if (!r8) { block = 479; continue; }
              r7 = globalThis;
              r10 = H.globalValue("encodeURIComponent");
              r9 = r8.parentSessionId;
              r12 = Reflect.apply(r10, r19, [r9]);
              r9 = H.globalValue("encodeURIComponent");
              r8 = r8.mode;
              r10 = Reflect.apply(r9, r19, [r8]);
              r7 = H.globalValue("HermesInternal");
              r9 = r7.concat;
              r8 = "&mode=";
              r7 = "&parentSessionId=";
              r17 = Reflect.apply(r9, r7, [r12, r8, r10]);
            case 479:
              handler = 713;
              r10 = r11[3];
              r9 = r10.request;
              r12 = r11[3];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r13, r19, [r14]);
              r16 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r19, [r7]);
              r7 = r7.PATH;
              r23 = r7.sessionHead;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r21 = Reflect.apply(r14, r19, [r13]);
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r22 = "?sessionId=";
              r25 = r18;
              r24 = r16;
              r20 = r17;
              r7 = Reflect.apply(r13, r25, [r24, r23, r22, r21, r20]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r13 = r11[3];
              r12 = r13.headers;
              r12 = Reflect.apply(r12, r13, []);
              r7.headers = r12;
              r13 = r11[2];
              if (r13) { block = 629; continue; }
              r11 = {};
              block = 642; continue;
            case 629:
              handler = 713;
              r12 = {signal: null};
              r12.signal = r13;
              r11 = r12;
            case 642:
              handler = 713;
              r24 = r7;
              r23 = r11;
              r11 = H.spread(r24, r23);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 685:
              handler = 713;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 704:
              handler = 713;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 713:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 724:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 759; continue; }
              if (r3 === r4) { block = 747; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 747:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 759:
              handler = -1;
              throw r0;
            case 761:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32145 · ?anon_0_
  function make32145(env) {
    return H.capture(function fn32145() {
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
              if (r0 === r4) { block = 368; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 331; continue; }
              handler = 320;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 221; continue; }
              r5 = 1;
              if (r5 === r7) { block = 126; continue; }
              if (r3 === r5) { block = 117; continue; }
              if (r3 === r4) { block = 98; continue; }
              r8 = r0.items;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 98:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 117:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 126:
              handler = 320;
              if (r3 === r5) { block = 212; continue; }
              if (r3 === r4) { block = 193; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8.p;
              r10 = r9[6];
              r9 = r8[0];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 193:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 212:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 221:
              handler = 320;
              r5 = 1;
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 292; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = void 0;
              r8[0] = r9;
              r7 = r1[0];
              if (!(r7 === r9)) { block = 265; continue; }
              r7 = false;
            case 265:
              handler = 320;
              r8[0] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 292:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 311:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 320:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 331:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 354; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 354:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 366:
              handler = -1;
              throw r0;
            case 368:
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

  // F32146 · ?anon_0_
  function make32146(env) {
    return H.capture(function fn32146() {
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
              if (r0 === r4) { block = 611; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 574; continue; }
              handler = 563;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 317; continue; }
              r5 = 1;
              if (r5 === r7) { block = 224; continue; }
              if (r3 === r5) { block = 215; continue; }
              if (r3 === r4) { block = 196; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = globalThis;
              r10 = H.globalValue("Array");
              r9 = r10.isArray;
              r11 = r7[1];
              r7 = null;
              r12 = r11 == r7;
              r7 = void 0;
              r8 = void 0;
              if (r12) { block = 123; continue; }
              r8 = r11.items;
            case 123:
              handler = 563;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 137; continue; }
              r9 = [];
              block = 150; continue;
            case 137:
              handler = 563;
              r8 = r1[0];
              r8 = r8[1];
              r9 = r8.items;
            case 150:
              handler = 563;
              r8 = r1[0];
              r8[2] = r9;
              r9 = r8[2];
              r8 = r9.filter;
              r7 = make36757(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 196:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 215:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 224:
              handler = 563;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 289; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 289:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 308:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 317:
              handler = 563;
              r5 = 1;
              if (r3 === r5) { block = 554; continue; }
              if (r3 === r4) { block = 535; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r7[2] = r15;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r13, r15, [r14]);
              r17 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r20 = r7.sessionChildren;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r18 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?sessionId=";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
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
            case 535:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 554:
              handler = 563;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 563:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 574:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 609; continue; }
              if (r3 === r4) { block = 597; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 597:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 609:
              handler = -1;
              throw r0;
            case 611:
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

  // F32147 · ?anon_0_
  function make32147(env) {
    return H.capture(function fn32147(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 959; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 922; continue; }
              handler = 911;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r10 = 0;
              if (r10 === r7) { block = 769; continue; }
              r5 = 1;
              if (r5 === r7) { block = 384; continue; }
              if (r4 === r7) { block = 291; continue; }
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 263; continue; }
              r7 = r1[3];
              r7[6] = r0;
              r8 = globalThis;
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r13 = r7[6];
              r9 = null;
              r14 = r13 == r9;
              r7 = void 0;
              r8 = void 0;
              if (r14) { block = 133; continue; }
              r8 = r13.items;
            case 133:
              handler = 911;
              r8 = Reflect.apply(r11, r12, [r8]);
              if (r8) { block = 147; continue; }
              r8 = [];
              block = 160; continue;
            case 147:
              handler = 911;
              r11 = r1[3];
              r11 = r11[6];
              r8 = r11.items;
            case 160:
              handler = 911;
              r11 = r1[3];
              r11[7] = r8;
              r8 = {items: null, revision: null};
              r14 = r11[7];
              r13 = r14.filter;
              r12 = make36758(r7);
              r12 = Reflect.apply(r13, r14, [r12]);
              r8.items = r12;
              r11 = r11[6];
              r12 = r11 == r9;
              r9 = void 0;
              if (r12) { block = 216; continue; }
              r9 = r11.revision;
            case 216:
              handler = 911;
              r7 = void 0;
              if (!(typeof r9 === "string")) { block = 240; continue; }
              r9 = r1[3];
              r9 = r9[6];
              r7 = r9.revision;
            case 240:
              handler = 911;
              r8.revision = r7;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 263:
              handler = 911;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 282:
              handler = 911;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 291:
              handler = 911;
              if (r3 === r5) { block = 375; continue; }
              if (r3 === r4) { block = 356; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r7[5] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[5];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 356:
              handler = 911;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 375:
              handler = 911;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 384:
              handler = 911;
              if (r3 === r5) { block = 760; continue; }
              if (r3 === r4) { block = 741; continue; }
              r9 = r1[3];
              r8 = r9[0];
              r18 = "";
              r7 = r18;
              if (!r8) { block = 491; continue; }
              r8 = globalThis;
              r13 = H.globalValue("encodeURIComponent");
              r11 = r9[0];
              r12 = void 0;
              r13 = Reflect.apply(r13, r12, [r11]);
              r11 = H.globalValue("encodeURIComponent");
              r14 = H.globalValue("String");
              r9 = r9[1];
              r9 = Reflect.apply(r14, r12, [r9]);
              r12 = Reflect.apply(r11, r12, [r9]);
              r8 = H.globalValue("HermesInternal");
              r11 = r8.concat;
              r9 = "&wait=";
              r8 = "?rev=";
              r7 = Reflect.apply(r11, r8, [r13, r9, r12]);
            case 491:
              handler = 911;
              r9 = r1[3];
              r9[3] = r7;
              r7 = r9[2];
              r8 = r18;
              if (!r7) { block = 571; continue; }
              r7 = r9[3];
              r12 = "?";
              if (!r7) { block = 528; continue; }
              r12 = "&";
            case 528:
              handler = 911;
              r7 = globalThis;
              r13 = H.globalValue("encodeURIComponent");
              r11 = r9[2];
              r9 = void 0;
              r11 = Reflect.apply(r13, r9, [r11]);
              r7 = H.globalValue("HermesInternal");
              r9 = r7.concat;
              r7 = "sessionId=";
              r8 = Reflect.apply(r9, r18, [r12, r7, r11]);
            case 571:
              handler = 911;
              r7 = r1[3];
              r12 = r1[4];
              r7[4] = r8;
              r11 = r12[0];
              r9 = r11.request;
              r13 = r12[0];
              r8 = r13.base;
              r14 = r12.p;
              r16 = r14[0];
              r14 = r14[1];
              r17 = r14[2];
              r15 = void 0;
              r17 = Reflect.apply(r16, r15, [r17]);
              r17 = r17.API_BASE;
              r14 = r14[2];
              r14 = Reflect.apply(r16, r15, [r14]);
              r14 = r14.PATH;
              r21 = r14.monitor;
              r20 = r7[3];
              r19 = r7[4];
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r7 = r7.concat;
              r23 = r18;
              r22 = r17;
              r7 = Reflect.apply(r7, r23, [r22, r21, r20, r19]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {headers: null};
              r13 = r12[0];
              r12 = r13.headers;
              r12 = Reflect.apply(r12, r13, []);
              r7.headers = r12;
              r7 = Reflect.apply(r9, r11, [r8, r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 741:
              handler = 911;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 760:
              handler = 911;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 769:
              handler = 911;
              r5 = 1;
              if (r3 === r5) { block = 902; continue; }
              if (r3 === r4) { block = 883; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[1] = r7;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 828; continue; }
              r9 = 0;
            case 828:
              handler = 911;
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 883:
              handler = 911;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 902:
              handler = 911;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 911:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 922:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 957; continue; }
              if (r3 === r4) { block = 945; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 945:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 957:
              handler = -1;
              throw r0;
            case 959:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32148 · ?anon_0_
  function make32148(env) {
    return H.capture(function fn32148() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 178; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 141; continue; }
              handler = 130;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 121; continue; }
              if (r3 === r4) { block = 102; continue; }
              r5 = env.p;
              r7 = r5.p;
              r10 = r7[6];
              r14 = r5[1];
              r11 = r5[0];
              r15 = void 0;
              r13 = true;
              r12 = true;
              r7 = Reflect.apply(r10, r15, [r14, r13, r12, r11]);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 102:
              handler = 130;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 121:
              handler = 130;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 130:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 141:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 176; continue; }
              if (r3 === r4) { block = 164; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 164:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 176:
              handler = -1;
              throw r0;
            case 178:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F32149 · ?anon_0_
  function make32149(env) {
    return H.capture(function fn32149(arg1, arg2) {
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
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1162; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1125; continue; }
              handler = 1114;
              r2 = r4;
              r1[13] = r4;
              r7 = r1[12];
              r5 = 0;
              if (r5 === r7) { block = 866; continue; }
              r5 = 1;
              if (r5 === r7) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 123; continue; }
              r7 = r1[10];
              r8 = r1[11];
              r7[15] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[15];
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[13] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 123:
              handler = 1114;
              r2 = r6;
              r1[13] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 142:
              handler = 1114;
              r2 = r6;
              r1[13] = r6;
              throw r0;
            case 151:
              handler = 1114;
              if (r3 === r5) { block = 857; continue; }
              if (r3 === r4) { block = 838; continue; }
              r9 = r1[10];
              r7 = r9[4];
              r19 = "";
              r8 = r19;
              if (!r7) { block = 258; continue; }
              r7 = globalThis;
              r12 = H.globalValue("encodeURIComponent");
              r10 = r9[4];
              r10 = r10.parentSessionId;
              r11 = void 0;
              r12 = Reflect.apply(r12, r11, [r10]);
              r10 = H.globalValue("encodeURIComponent");
              r9 = r9[4];
              r9 = r9.mode;
              r11 = Reflect.apply(r10, r11, [r9]);
              r7 = H.globalValue("HermesInternal");
              r10 = r7.concat;
              r9 = "&mode=";
              r7 = "&parentSessionId=";
              r8 = Reflect.apply(r10, r7, [r12, r9, r11]);
            case 258:
              handler = 1114;
              r7 = r1[10];
              r7[10] = r8;
              r9 = r7[5];
              r8 = r19;
              if (!r9) { block = 282; continue; }
              r8 = "&fresh=1";
            case 282:
              handler = 1114;
              r7[11] = r8;
              r9 = r7[6];
              r8 = r19;
              if (!r9) { block = 302; continue; }
              r8 = "&thin=1";
            case 302:
              handler = 1114;
              r7[12] = r8;
              r17 = r7[10];
              r8 = r7[1];
              r16 = void 0;
              r15 = r19;
              if (r8 === r16) { block = 351; continue; }
              r9 = r7[1];
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "&beforeSeq=";
              r15 = Reflect.apply(r8, r7, [r9]);
            case 351:
              handler = 1114;
              r7 = r1[10];
              r8 = r7[3];
              r14 = r19;
              if (r8 === r16) { block = 394; continue; }
              r9 = r7[3];
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "&afterSeq=";
              r14 = Reflect.apply(r8, r7, [r9]);
            case 394:
              handler = 1114;
              r8 = r1[10];
              r7 = globalThis;
              r11 = H.globalValue("Math");
              r10 = r11.max;
              r18 = H.globalValue("Math");
              r13 = r18.min;
              r12 = r8[2];
              r9 = 200;
              r9 = Reflect.apply(r13, r18, [r9, r12]);
              r22 = Reflect.apply(r10, r11, [r5, r9]);
              r21 = r8[11];
              r20 = r8[12];
              r9 = H.globalValue("HermesInternal");
              r10 = r9.concat;
              r23 = "&limit=";
              r27 = r19;
              r26 = r17;
              r25 = r15;
              r24 = r14;
              r9 = Reflect.apply(r10, r27, [r26, r25, r24, r23, r22, r21, r20]);
              r8[13] = r9;
              r8 = r8[7];
              if (r8) { block = 533; continue; }
              r10 = r1[10];
              r9 = r10[1];
              r9 = r9 === r16;
              if (!r9) { block = 516; continue; }
              r11 = r10[3];
              r9 = r11 === r16;
            case 516:
              handler = 1114;
              if (!r9) { block = 530; continue; }
              r11 = r10[2];
              r10 = 100;
              r9 = r11 >= r10;
            case 530:
              handler = 1114;
              r8 = r9;
            case 533:
              handler = 1114;
              r11 = r1[10];
              r12 = r1[11];
              r11[14] = r8;
              r10 = r12[0];
              r9 = r10.request;
              r13 = r12[0];
              r8 = r13.base;
              r14 = r12.p;
              r15 = r14[0];
              r14 = r14[1];
              r17 = r14[2];
              r17 = Reflect.apply(r15, r16, [r17]);
              r18 = r17.API_BASE;
              r14 = r14[2];
              r14 = Reflect.apply(r15, r16, [r14]);
              r14 = r14.PATH;
              r25 = r14.messages;
              r15 = H.globalValue("encodeURIComponent");
              r14 = r11[0];
              r23 = Reflect.apply(r15, r16, [r14]);
              r22 = r11[13];
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r24 = "?sessionId=";
              r27 = r19;
              r26 = r18;
              r7 = Reflect.apply(r14, r27, [r26, r25, r24, r23, r22]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {headers: null};
              r13 = r12[0];
              r12 = r13.headers;
              r12 = Reflect.apply(r12, r13, []);
              r7.headers = r12;
              r11 = r11[14];
              if (r11) { block = 693; continue; }
              r12 = {};
              block = 703; continue;
            case 693:
              handler = 1114;
              r12 = {longRequest: true};
            case 703:
              handler = 1114;
              r11 = r1[10];
              r26 = r7;
              r25 = r12;
              r12 = H.spread(r26, r25);
              r11 = r11[8];
              if (r11) { block = 728; continue; }
              r12 = {};
              block = 749; continue;
            case 728:
              handler = 1114;
              r13 = r1[10];
              r11 = {priority: null};
              r13 = r13[8];
              r11.priority = r13;
              r12 = r11;
            case 749:
              handler = 1114;
              r11 = r1[10];
              r26 = r7;
              r25 = r12;
              r12 = H.spread(r26, r25);
              r11 = r11[9];
              if (r11) { block = 774; continue; }
              r11 = {};
              block = 795; continue;
            case 774:
              handler = 1114;
              r13 = r1[10];
              r12 = {signal: null};
              r13 = r13[9];
              r12.signal = r13;
              r11 = r12;
            case 795:
              handler = 1114;
              r26 = r7;
              r25 = r11;
              r11 = H.spread(r26, r25);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[12] = r4;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 838:
              handler = 1114;
              r2 = r6;
              r1[13] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 857:
              handler = 1114;
              r2 = r6;
              r1[13] = r6;
              throw r0;
            case 866:
              handler = 1114;
              r5 = 1;
              if (r3 === r5) { block = 1105; continue; }
              if (r3 === r4) { block = 1086; continue; }
              r7 = env.p;
              r1[11] = r7;
              r8 = H.scope(null);
              r1[10] = r8;
              r7 = void 0;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 961; continue; }
              r9 = 50;
            case 961:
              handler = 1114;
              r8[2] = r9;
              r9 = r1[3];
              r8[3] = r9;
              r9 = r1[4];
              r8[4] = r9;
              r9 = r1[5];
              if (!(r9 === r7)) { block = 991; continue; }
              r9 = false;
            case 991:
              handler = 1114;
              r8[5] = r9;
              r9 = r1[6];
              if (!(r9 === r7)) { block = 1005; continue; }
              r9 = false;
            case 1005:
              handler = 1114;
              r8[6] = r9;
              r9 = r1[7];
              if (!(r9 === r7)) { block = 1019; continue; }
              r9 = false;
            case 1019:
              handler = 1114;
              r8[7] = r9;
              r9 = r1[8];
              r8[8] = r9;
              r9 = r1[9];
              r8[9] = r9;
              r8[10] = r7;
              r8[11] = r7;
              r8[12] = r7;
              r8[13] = r7;
              r8[14] = r7;
              r8[15] = r7;
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1086:
              handler = 1114;
              r2 = r6;
              r1[13] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1105:
              handler = 1114;
              r2 = r6;
              r1[13] = r6;
              throw r0;
            case 1114:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[13] = r6;
              throw r5;
            case 1125:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1160; continue; }
              if (r3 === r4) { block = 1148; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1148:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1160:
              handler = -1;
              throw r0;
            case 1162:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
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

  // F32150 · ?anon_0_
  function make32150(env) {
    return H.capture(function fn32150() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1048; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1011; continue; }
              handler = 1000;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 323; continue; }
              r5 = 1;
              if (r5 === r7) { block = 181; continue; }
              if (r3 === r5) { block = 172; continue; }
              if (r3 === r4) { block = 153; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r9 = r8.p;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[3];
              r10 = void 0;
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.throwIfAborted;
              r8 = r8[3];
              r8 = Reflect.apply(r9, r10, [r8]);
              r7 = r7[1];
              r8 = r7.step;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 153:
              handler = 1000;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 172:
              handler = 1000;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 181:
              handler = 1000;
              if (r3 === r5) { block = 314; continue; }
              if (r3 === r4) { block = 295; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[0] = r0;
              r9 = r7.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[3];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.throwIfAborted;
              r9 = r7[3];
              r9 = Reflect.apply(r10, r11, [r9]);
              r11 = r7[4];
              r10 = r11.unwrap;
              r9 = r8[0];
              r8 = r7[3];
              r7 = false;
              r7 = Reflect.apply(r10, r11, [r9, r7, r8]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 295:
              handler = 1000;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 314:
              handler = 1000;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 323:
              handler = 1000;
              r5 = 1;
              if (r3 === r5) { block = 991; continue; }
              if (r3 === r4) { block = 972; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r18 = void 0;
              r7[0] = r18;
              r7[1] = r18;
              r13 = r11.p;
              r8 = r13[0];
              r7 = r13[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r18, [r7]);
              r8 = r7.throwIfAborted;
              r7 = r11[3];
              r7 = Reflect.apply(r8, r18, [r7]);
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r10 = Reflect.apply(r9, r18, [r8]);
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "sessionId=";
              r8 = Reflect.apply(r9, r8, [r10]);
              r10 = [];
              r10[0] = r8;
              r9 = r11[1];
              r14 = r9.kind;
              r8 = H.globalValue("HermesInternal");
              r12 = r8.concat;
              r8 = "kind=";
              r8 = Reflect.apply(r12, r8, [r14]);
              r10[1] = r8;
              r12 = r9.callId;
              r17 = "";
              r8 = r17;
              if (!r12) { block = 540; continue; }
              r14 = H.globalValue("encodeURIComponent");
              r12 = r9.callId;
              r15 = Reflect.apply(r14, r18, [r12]);
              r12 = H.globalValue("HermesInternal");
              r14 = r12.concat;
              r12 = "callId=";
              r8 = Reflect.apply(r14, r12, [r15]);
            case 540:
              handler = 1000;
              r10[2] = r8;
              r12 = r9.index;
              r8 = r17;
              if (r12 === r18) { block = 583; continue; }
              r15 = r9.index;
              r12 = H.globalValue("HermesInternal");
              r14 = r12.concat;
              r12 = "index=";
              r8 = Reflect.apply(r14, r12, [r15]);
            case 583:
              handler = 1000;
              r10[3] = r8;
              r12 = r9.seq;
              r8 = r17;
              if (r12 === r18) { block = 626; continue; }
              r15 = r9.seq;
              r12 = H.globalValue("HermesInternal");
              r14 = r12.concat;
              r12 = "seq=";
              r8 = Reflect.apply(r14, r12, [r15]);
            case 626:
              handler = 1000;
              r10[4] = r8;
              r12 = r9.resultSeq;
              r8 = r17;
              if (r12 === r18) { block = 671; continue; }
              r14 = r9.resultSeq;
              r9 = H.globalValue("HermesInternal");
              r12 = r9.concat;
              r9 = "resultSeq=";
              r8 = Reflect.apply(r12, r9, [r14]);
            case 671:
              handler = 1000;
              r10[5] = r8;
              r9 = r11[2];
              r8 = r17;
              if (!r9) { block = 724; continue; }
              r14 = H.globalValue("encodeURIComponent");
              r12 = r9.parentSessionId;
              r15 = Reflect.apply(r14, r18, [r12]);
              r12 = H.globalValue("HermesInternal");
              r14 = r12.concat;
              r12 = "parentSessionId=";
              r8 = Reflect.apply(r14, r12, [r15]);
            case 724:
              handler = 1000;
              r10[6] = r8;
              r8 = r17;
              if (!r9) { block = 772; continue; }
              r12 = H.globalValue("encodeURIComponent");
              r9 = r9.mode;
              r14 = Reflect.apply(r12, r18, [r9]);
              r9 = H.globalValue("HermesInternal");
              r12 = r9.concat;
              r9 = "mode=";
              r8 = Reflect.apply(r12, r9, [r14]);
            case 772:
              handler = 1000;
              r10[7] = r8;
              r9 = r10.filter;
              r8 = H.globalValue("Boolean");
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r10.join;
              r8 = "&";
              r19 = Reflect.apply(r9, r10, [r8]);
              r10 = r11[4];
              r9 = r10.request;
              r12 = r11[4];
              r8 = r12.base;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r18, [r14]);
              r15 = r14.API_BASE;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r18, [r13]);
              r13 = r13.PATH;
              r21 = r13.sessionStep;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r20 = "?";
              r23 = r17;
              r22 = r15;
              r7 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null, signal: null};
              r13 = r11[4];
              r12 = r13.headers;
              r12 = Reflect.apply(r12, r13, []);
              r7.headers = r12;
              r11 = r11[3];
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 972:
              handler = 1000;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 991:
              handler = 1000;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1000:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 1011:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1046; continue; }
              if (r3 === r4) { block = 1034; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1034:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1046:
              handler = -1;
              throw r0;
            case 1048:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32151 · ?anon_0_
  function make32151(env) {
    return H.capture(function fn32151() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1263; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1226; continue; }
              handler = 1215;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r10 = 0;
              if (r10 === r7) { block = 643; continue; }
              r5 = 1;
              if (r5 === r7) { block = 501; continue; }
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 473; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r9 = r8.p;
              r12 = r9[0];
              r9 = r9[1];
              r9 = r9[3];
              r11 = void 0;
              r9 = Reflect.apply(r12, r11, [r9]);
              r9 = r9.throwIfAborted;
              r8 = r8[5];
              r8 = Reflect.apply(r9, r11, [r8]);
              r11 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[1];
              r7 = r7.steps;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 170; continue; }
              r8 = [];
              block = 184; continue;
            case 170:
              handler = 1215;
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.steps;
            case 184:
              handler = 1215;
              r7 = r1[0];
              r7[2] = r8;
              r8 = {steps: null, hasMore: null};
              r9 = r7[2];
              r8.steps = r9;
              r9 = r7[1];
              r12 = r9.hasMore;
              r9 = true;
              r9 = r12 === r9;
              r8.hasMore = r9;
              r7 = r7[1];
              r7 = r7.nextCursor;
              if (!(typeof r7 === "string")) { block = 261; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.nextCursor;
              if (r7) { block = 265; continue; }
            case 261:
              handler = 1215;
              r9 = {};
              block = 292; continue;
            case 265:
              handler = 1215;
              r12 = r1[0];
              r7 = {nextCursor: null};
              r12 = r12[1];
              r12 = r12.nextCursor;
              r7.nextCursor = r12;
              r9 = r7;
            case 292:
              handler = 1215;
              r7 = r1[0];
              r22 = r8;
              r21 = r9;
              r9 = H.spread(r22, r21);
              r7 = r7[1];
              r7 = r7.count;
              r9 = 0;
              if (!(typeof r7 === "number")) { block = 372; continue; }
              r7 = r1[0];
              r13 = H.globalValue("Number");
              r12 = r13.isFinite;
              r7 = r7[1];
              r7 = r7.count;
              r7 = Reflect.apply(r12, r13, [r7]);
              r9 = 0;
              if (!r7) { block = 372; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r9 = r7.count;
            case 372:
              handler = 1215;
              r7 = r1[0];
              H.own(r8, "count", r9);
              r7 = r7[1];
              r9 = r7.bytes;
              r7 = 0;
              if (!(typeof r9 === "number")) { block = 448; continue; }
              r9 = r1[0];
              r12 = H.globalValue("Number");
              r11 = r12.isFinite;
              r9 = r9[1];
              r9 = r9.bytes;
              r9 = Reflect.apply(r11, r12, [r9]);
              r7 = 0;
              if (!r9) { block = 448; continue; }
              r9 = r1[0];
              r9 = r9[1];
              r7 = r9.bytes;
            case 448:
              handler = 1215;
              H.own(r8, "bytes", r7);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 473:
              handler = 1215;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 492:
              handler = 1215;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 501:
              handler = 1215;
              if (r3 === r5) { block = 634; continue; }
              if (r3 === r4) { block = 615; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[0] = r0;
              r9 = r7.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[3];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.throwIfAborted;
              r9 = r7[5];
              r9 = Reflect.apply(r10, r11, [r9]);
              r11 = r7[6];
              r10 = r11.unwrap;
              r9 = r8[0];
              r8 = r7[5];
              r7 = false;
              r7 = Reflect.apply(r10, r11, [r9, r7, r8]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 615:
              handler = 1215;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 634:
              handler = 1215;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 643:
              handler = 1215;
              r5 = 1;
              if (r3 === r5) { block = 1206; continue; }
              if (r3 === r4) { block = 1187; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r18 = void 0;
              r7[0] = r18;
              r7[1] = r18;
              r7[2] = r18;
              r13 = r11.p;
              r8 = r13[0];
              r7 = r13[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r18, [r7]);
              r8 = r7.throwIfAborted;
              r7 = r11[5];
              r7 = Reflect.apply(r8, r18, [r7]);
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r10 = Reflect.apply(r9, r18, [r8]);
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "sessionId=";
              r8 = Reflect.apply(r9, r8, [r10]);
              r10 = [];
              r10[0] = r8;
              r12 = r11[1];
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "turn=";
              r8 = Reflect.apply(r9, r8, [r12]);
              r10[1] = r8;
              r12 = r11[2];
              r17 = "";
              r8 = r17;
              if (r12 === r18) { block = 852; continue; }
              r9 = H.globalValue("encodeURIComponent");
              r14 = Reflect.apply(r9, r18, [r12]);
              r9 = H.globalValue("HermesInternal");
              r12 = r9.concat;
              r9 = "cursor=";
              r8 = Reflect.apply(r12, r9, [r14]);
            case 852:
              handler = 1215;
              r10[2] = r8;
              r12 = r11[3];
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "limit=";
              r8 = Reflect.apply(r9, r8, [r12]);
              r10[3] = r8;
              r9 = r11[4];
              r8 = r17;
              if (!r9) { block = 935; continue; }
              r14 = H.globalValue("encodeURIComponent");
              r12 = r9.parentSessionId;
              r15 = Reflect.apply(r14, r18, [r12]);
              r12 = H.globalValue("HermesInternal");
              r14 = r12.concat;
              r12 = "parentSessionId=";
              r8 = Reflect.apply(r14, r12, [r15]);
            case 935:
              handler = 1215;
              r10[4] = r8;
              r8 = r17;
              if (!r9) { block = 983; continue; }
              r12 = H.globalValue("encodeURIComponent");
              r9 = r9.mode;
              r14 = Reflect.apply(r12, r18, [r9]);
              r9 = H.globalValue("HermesInternal");
              r12 = r9.concat;
              r9 = "mode=";
              r8 = Reflect.apply(r12, r9, [r14]);
            case 983:
              handler = 1215;
              r10[5] = r8;
              r9 = r10.filter;
              r8 = H.globalValue("Boolean");
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r10.join;
              r8 = "&";
              r19 = Reflect.apply(r9, r10, [r8]);
              r10 = r11[6];
              r9 = r10.request;
              r12 = r11[6];
              r8 = r12.base;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r18, [r14]);
              r15 = r14.API_BASE;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r18, [r13]);
              r13 = r13.PATH;
              r21 = r13.sessionTurnSteps;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r20 = "?";
              r23 = r17;
              r22 = r15;
              r7 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null, signal: null, longRequest: true};
              r13 = r11[6];
              r12 = r13.headers;
              r12 = Reflect.apply(r12, r13, []);
              r7.headers = r12;
              r11 = r11[5];
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1187:
              handler = 1215;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1206:
              handler = 1215;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 1215:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 1226:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1261; continue; }
              if (r3 === r4) { block = 1249; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1249:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1261:
              handler = -1;
              throw r0;
            case 1263:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32152 · ?anon_0_
  function make32152(env) {
    return H.capture(function fn32152() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 739; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 702; continue; }
              handler = 691;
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
              r8 = r7[2];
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
              handler = 691;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 691;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 691;
              r5 = 1;
              if (r3 === r5) { block = 682; continue; }
              if (r3 === r4) { block = 663; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r18 = void 0;
              r7[0] = r18;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r10 = Reflect.apply(r9, r18, [r8]);
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "sessionId=";
              r8 = Reflect.apply(r9, r8, [r10]);
              r10 = [];
              r10[0] = r8;
              r9 = r11[1];
              r12 = r9.cursor;
              r17 = "";
              r8 = r17;
              if (r12 === r18) { block = 280; continue; }
              r14 = r9.cursor;
              r12 = H.globalValue("HermesInternal");
              r13 = r12.concat;
              r12 = "cursor=";
              r8 = Reflect.apply(r13, r12, [r14]);
            case 280:
              handler = 691;
              r10[1] = r8;
              r13 = r9.limit;
              r8 = H.globalValue("HermesInternal");
              r12 = r8.concat;
              r8 = "limit=";
              r8 = Reflect.apply(r12, r8, [r13]);
              r10[2] = r8;
              r12 = r9.q;
              r8 = r17;
              if (!r12) { block = 367; continue; }
              r13 = H.globalValue("encodeURIComponent");
              r12 = r9.q;
              r14 = Reflect.apply(r13, r18, [r12]);
              r12 = H.globalValue("HermesInternal");
              r13 = r12.concat;
              r12 = "q=";
              r8 = Reflect.apply(r13, r12, [r14]);
            case 367:
              handler = 691;
              r10[3] = r8;
              r12 = r9.parentSessionId;
              r8 = r17;
              if (!r12) { block = 422; continue; }
              r13 = H.globalValue("encodeURIComponent");
              r12 = r9.parentSessionId;
              r14 = Reflect.apply(r13, r18, [r12]);
              r12 = H.globalValue("HermesInternal");
              r13 = r12.concat;
              r12 = "parentSessionId=";
              r8 = Reflect.apply(r13, r12, [r14]);
            case 422:
              handler = 691;
              r10[4] = r8;
              r12 = r9.mode;
              r8 = r17;
              if (!r12) { block = 475; continue; }
              r12 = H.globalValue("encodeURIComponent");
              r9 = r9.mode;
              r13 = Reflect.apply(r12, r18, [r9]);
              r9 = H.globalValue("HermesInternal");
              r12 = r9.concat;
              r9 = "mode=";
              r8 = Reflect.apply(r12, r9, [r13]);
            case 475:
              handler = 691;
              r10[5] = r8;
              r9 = r10.filter;
              r8 = H.globalValue("Boolean");
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r10.join;
              r8 = "&";
              r19 = Reflect.apply(r9, r10, [r8]);
              r10 = r11[2];
              r9 = r10.request;
              r12 = r11[2];
              r8 = r12.base;
              r13 = r11.p;
              r14 = r13[0];
              r13 = r13[1];
              r15 = r13[2];
              r15 = Reflect.apply(r14, r18, [r15]);
              r15 = r15.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r18, [r13]);
              r13 = r13.PATH;
              r21 = r13.sessionTurnOutline;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r20 = "?";
              r23 = r17;
              r22 = r15;
              r7 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[2];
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
            case 663:
              handler = 691;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 682:
              handler = 691;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 691:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 702:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 737; continue; }
              if (r3 === r4) { block = 725; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 725:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 737:
              handler = -1;
              throw r0;
            case 739:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32153 · ?anon_0_
  function make32153(env) {
    return H.capture(function fn32153() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 626; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 589; continue; }
              handler = 578;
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
              r8 = r7[3];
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
              handler = 578;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 578;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 578;
              r5 = 1;
              if (r3 === r5) { block = 569; continue; }
              if (r3 === r4) { block = 550; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r18 = void 0;
              r7[0] = r18;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r10 = Reflect.apply(r9, r18, [r8]);
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "sessionId=";
              r8 = Reflect.apply(r9, r8, [r10]);
              r10 = [];
              r10[0] = r8;
              r12 = r11[1];
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "turn=";
              r8 = Reflect.apply(r9, r8, [r12]);
              r10[1] = r8;
              r9 = r11[2];
              r17 = "";
              r8 = r17;
              if (!r9) { block = 314; continue; }
              r13 = H.globalValue("encodeURIComponent");
              r12 = r9.parentSessionId;
              r14 = Reflect.apply(r13, r18, [r12]);
              r12 = H.globalValue("HermesInternal");
              r13 = r12.concat;
              r12 = "parentSessionId=";
              r8 = Reflect.apply(r13, r12, [r14]);
            case 314:
              handler = 578;
              r10[2] = r8;
              r8 = r17;
              if (!r9) { block = 362; continue; }
              r12 = H.globalValue("encodeURIComponent");
              r9 = r9.mode;
              r13 = Reflect.apply(r12, r18, [r9]);
              r9 = H.globalValue("HermesInternal");
              r12 = r9.concat;
              r9 = "mode=";
              r8 = Reflect.apply(r12, r9, [r13]);
            case 362:
              handler = 578;
              r10[3] = r8;
              r9 = r10.filter;
              r8 = H.globalValue("Boolean");
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r10.join;
              r8 = "&";
              r19 = Reflect.apply(r9, r10, [r8]);
              r10 = r11[3];
              r9 = r10.request;
              r12 = r11[3];
              r8 = r12.base;
              r13 = r11.p;
              r14 = r13[0];
              r13 = r13[1];
              r15 = r13[2];
              r15 = Reflect.apply(r14, r18, [r15]);
              r15 = r15.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r18, [r13]);
              r13 = r13.PATH;
              r21 = r13.sessionChanges;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r20 = "?";
              r23 = r17;
              r22 = r15;
              r7 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[3];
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
            case 550:
              handler = 578;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 569:
              handler = 578;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 578:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 589:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 624; continue; }
              if (r3 === r4) { block = 612; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 612:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 624:
              handler = -1;
              throw r0;
            case 626:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32154 · ?anon_0_
  function make32154(env) {
    return H.capture(function fn32154() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 684; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 647; continue; }
              handler = 636;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 327; continue; }
              r5 = 1;
              if (r5 === r7) { block = 234; continue; }
              if (r3 === r5) { block = 225; continue; }
              if (r3 === r4) { block = 206; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = r7[1];
              r8 = r8.summary;
              r7[2] = r8;
              r7 = r7[2];
              if (!r7) { block = 146; continue; }
              r7 = r1[0];
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[2];
              r7 = r7.did;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 179; continue; }
            case 146:
              handler = 636;
              r8 = {did: null};
              r7 = [];
              r8.did = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 179:
              handler = 636;
              r7 = r1[0];
              r8 = r7[2];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 206:
              handler = 636;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 225:
              handler = 636;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 234:
              handler = 636;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 299; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 299:
              handler = 636;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 318:
              handler = 636;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 327:
              handler = 636;
              r5 = 1;
              if (r3 === r5) { block = 627; continue; }
              if (r3 === r4) { block = 608; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r18 = void 0;
              r7[0] = r18;
              r7[1] = r18;
              r7[2] = r18;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r12 = Reflect.apply(r9, r18, [r8]);
              r13 = r11[1];
              r17 = "";
              r10 = r17;
              if (!(typeof r13 === "number")) { block = 433; continue; }
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "&turn=";
              r10 = Reflect.apply(r9, r8, [r13]);
            case 433:
              handler = 636;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "sessionId=";
              r19 = Reflect.apply(r9, r8, [r12, r10]);
              r10 = r11[2];
              r9 = r10.request;
              r12 = r11[2];
              r8 = r12.base;
              r13 = r11.p;
              r14 = r13[0];
              r13 = r13[1];
              r15 = r13[2];
              r15 = Reflect.apply(r14, r18, [r15]);
              r15 = r15.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r18, [r13]);
              r13 = r13.PATH;
              r21 = r13.sessionStopSummary;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r20 = "?";
              r23 = r17;
              r22 = r15;
              r7 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[2];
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
            case 608:
              handler = 636;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 627:
              handler = 636;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 636:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 647:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 682; continue; }
              if (r3 === r4) { block = 670; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 670:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 682:
              handler = -1;
              throw r0;
            case 684:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32155 · ?anon_0_
  function make32155(env) {
    return H.capture(function fn32155() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 685; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 648; continue; }
              handler = 637;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 332; continue; }
              r5 = 1;
              if (r5 === r7) { block = 239; continue; }
              if (r3 === r5) { block = 230; continue; }
              if (r3 === r4) { block = 211; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = r7[1];
              r8 = r8.run;
              r7[2] = r8;
              r7 = r7[2];
              if (!r7) { block = 147; continue; }
              r7 = r1[0];
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[2];
              r7 = r7.steps;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 184; continue; }
            case 147:
              handler = 637;
              r8 = {id: "", title: "", status: "done", steps: null};
              r7 = [];
              r8.steps = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 184:
              handler = 637;
              r7 = r1[0];
              r8 = r7[2];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 211:
              handler = 637;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 230:
              handler = 637;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 239:
              handler = 637;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 304; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 304:
              handler = 637;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 323:
              handler = 637;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 332:
              handler = 637;
              r5 = 1;
              if (r3 === r5) { block = 628; continue; }
              if (r3 === r4) { block = 609; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r18 = void 0;
              r7[0] = r18;
              r7[1] = r18;
              r7[2] = r18;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r12 = Reflect.apply(r9, r18, [r8]);
              r13 = r11[1];
              r17 = "";
              r10 = r17;
              if (r13 === r18) { block = 434; continue; }
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "&turn=";
              r10 = Reflect.apply(r9, r8, [r13]);
            case 434:
              handler = 637;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "sessionId=";
              r19 = Reflect.apply(r9, r8, [r12, r10]);
              r10 = r11[2];
              r9 = r10.request;
              r12 = r11[2];
              r8 = r12.base;
              r13 = r11.p;
              r14 = r13[0];
              r13 = r13[1];
              r15 = r13[2];
              r15 = Reflect.apply(r14, r18, [r15]);
              r15 = r15.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r18, [r13]);
              r13 = r13.PATH;
              r21 = r13.sessionRunTimeline;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r20 = "?";
              r23 = r17;
              r22 = r15;
              r7 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[2];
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
            case 609:
              handler = 637;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 628:
              handler = 637;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 637:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 648:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 683; continue; }
              if (r3 === r4) { block = 671; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 671:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 683:
              handler = -1;
              throw r0;
            case 685:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32156 · ?anon_0_
  function make32156(env) {
    return H.capture(function fn32156() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 893; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 856; continue; }
              handler = 845;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 392; continue; }
              r5 = 1;
              if (r5 === r7) { block = 299; continue; }
              if (r3 === r5) { block = 290; continue; }
              if (r3 === r4) { block = 271; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[1];
              r7 = r7.sources;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 188; continue; }
              r7 = r1[1];
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[5];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r10 = r7.ApiError;
              r8 = void 0;
              r22 = "invalid-response";
              r21 = {key: "err.file.invalidSources"};
              r23 = r8;
              r7 = Reflect.construct(r10, [r22, r21]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 188:
              handler = 845;
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.turn;
              r9 = null;
              if (!(typeof r7 === "number")) { block = 224; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r9 = r7.turn;
            case 224:
              handler = 845;
              r8 = {turn: null, sources: null};
              r7 = r1[0];
              r8.turn = r9;
              r7 = r7[1];
              r7 = r7.sources;
              r8.sources = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 271:
              handler = 845;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 290:
              handler = 845;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 299:
              handler = 845;
              if (r3 === r5) { block = 383; continue; }
              if (r3 === r4) { block = 364; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[3];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 364:
              handler = 845;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 383:
              handler = 845;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 392:
              handler = 845;
              r5 = 1;
              if (r3 === r5) { block = 836; continue; }
              if (r3 === r4) { block = 817; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r18 = void 0;
              r7[0] = r18;
              r7[1] = r18;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r10 = Reflect.apply(r9, r18, [r8]);
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "sessionId=";
              r8 = Reflect.apply(r9, r8, [r10]);
              r10 = [];
              r10[0] = r8;
              r13 = r11[1];
              r17 = "";
              r8 = r17;
              if (r13 === r18) { block = 520; continue; }
              r9 = H.globalValue("HermesInternal");
              r12 = r9.concat;
              r9 = "turn=";
              r8 = Reflect.apply(r12, r9, [r13]);
            case 520:
              handler = 845;
              r10[1] = r8;
              r9 = r11[2];
              r8 = r17;
              if (!r9) { block = 573; continue; }
              r13 = H.globalValue("encodeURIComponent");
              r12 = r9.parentSessionId;
              r14 = Reflect.apply(r13, r18, [r12]);
              r12 = H.globalValue("HermesInternal");
              r13 = r12.concat;
              r12 = "parentSessionId=";
              r8 = Reflect.apply(r13, r12, [r14]);
            case 573:
              handler = 845;
              r10[2] = r8;
              r8 = r17;
              if (!r9) { block = 621; continue; }
              r12 = H.globalValue("encodeURIComponent");
              r9 = r9.mode;
              r13 = Reflect.apply(r12, r18, [r9]);
              r9 = H.globalValue("HermesInternal");
              r12 = r9.concat;
              r9 = "mode=";
              r8 = Reflect.apply(r12, r9, [r13]);
            case 621:
              handler = 845;
              r10[3] = r8;
              r9 = r10.filter;
              r8 = H.globalValue("Boolean");
              r10 = Reflect.apply(r9, r10, [r8]);
              r9 = r10.join;
              r8 = "&";
              r19 = Reflect.apply(r9, r10, [r8]);
              r10 = r11[3];
              r9 = r10.request;
              r12 = r11[3];
              r8 = r12.base;
              r13 = r11.p;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r18, [r14]);
              r15 = r14.API_BASE;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r18, [r13]);
              r13 = r13.PATH;
              r21 = r13.sessionAnswerSources;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r20 = "?";
              r23 = r17;
              r22 = r15;
              r7 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[3];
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
            case 817:
              handler = 845;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 836:
              handler = 845;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 845:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 856:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 891; continue; }
              if (r3 === r4) { block = 879; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 879:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 891:
              handler = -1;
              throw r0;
            case 893:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32157 · ?anon_0_
  function make32157(env) {
    return H.capture(function fn32157() {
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
              if (r0 === r4) { block = 634; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 597; continue; }
              handler = 586;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 317; continue; }
              r5 = 1;
              if (r5 === r7) { block = 224; continue; }
              if (r3 === r5) { block = 215; continue; }
              if (r3 === r4) { block = 196; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = {mediaType: null, data: null};
              r9 = r7[1];
              r9 = r9.mediaType;
              r8.mediaType = r9;
              r9 = r7[1];
              r9 = r9.data;
              r8.data = r9;
              r7 = r7[1];
              r7 = r7.name;
              if (typeof r7 === "string") { block = 141; continue; }
              r7 = {};
              block = 167; continue;
            case 141:
              handler = 586;
              r10 = r1[0];
              r9 = {name: null};
              r10 = r10[1];
              r10 = r10.name;
              r9.name = r10;
              r7 = r9;
            case 167:
              handler = 586;
              r18 = r8;
              r17 = r7;
              r7 = H.spread(r18, r17);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 196:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 215:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 224:
              handler = 586;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 289; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 289:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 308:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 317:
              handler = 586;
              r5 = 1;
              if (r3 === r5) { block = 577; continue; }
              if (r3 === r4) { block = 558; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[2];
              r9 = r10.request;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.sessionAttachment;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, attachmentId: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r14 = r14[1];
              r11.attachmentId = r14;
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
            case 558:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 577:
              handler = 586;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 586:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 597:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 632; continue; }
              if (r3 === r4) { block = 620; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 620:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 632:
              handler = -1;
              throw r0;
            case 634:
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

  // F32158 · ?anon_0_
  function make32158(env) {
    return H.capture(function fn32158() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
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
              if (r0 === r4) { block = 1135; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r14 = 0;
              r13 = void 0;
              r12 = globalThis;
              r11 = "";
              r10 = true;
              r5 = 1;
              r9 = env.p;
              r8 = null;
              if (r15 === r7) { block = 1101; continue; }
            case 59:
              handler = 1066;
              r2 = r4;
              r1[9] = r4;
              r15 = r1[8];
              if (r14 === r15) { block = 737; continue; }
              if (r5 === r15) { block = 644; continue; }
              if (r4 === r15) { block = 108; continue; }
              r15 = r1[6];
              r6 = r15;
              r1[7] = r14;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 108:
              handler = 1066;
              if (r3 === r5) { block = 635; continue; }
              if (r3 === r4) { block = 616; continue; }
              r15 = r1[4];
              r15[1] = r0;
              r16 = r15[1];
              if (!r16) { block = 172; continue; }
              r15 = r15[1];
              r15 = r15.dims;
              if (!(typeof r15 === "object")) { block = 172; continue; }
              r15 = r1[4];
              r15 = r15[1];
              r15 = r15.dims;
              if (r15) { block = 176; continue; }
            case 172:
              handler = 1066;
              r16 = {};
              block = 190; continue;
            case 176:
              handler = 1066;
              r15 = r1[4];
              r15 = r15[1];
              r16 = r15.dims;
            case 190:
              handler = 1066;
              r15 = r1[4];
              r15[2] = r16;
              r16 = {};
              r15[3] = r16;
              r17 = H.globalValue("Object");
              r16 = r17.entries;
              r15 = r15[2];
              r15 = Reflect.apply(r16, r17, [r15]);
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 242:
              handler = 1066;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[0] = r15;
              if (r15 === r13) { block = 589; continue; }
              r1[7] = r5;
              r1[2] = r16;
              r15 = r16;
              r17 = H.begin(r15);
              r1[2] = r15;
              r1[3] = r13;
              r16 = r17;
              step = H.next(r16); if (step) { r15 = step.value; } else { r16 = r15 = void 0; };
              r19 = r16;
              r16 = r19 === r13;
              if (r16) { block = 308; continue; }
              r1[3] = r15;
            case 308:
              handler = 1066;
              r17 = r1[4];
              r15 = r1[3];
              r17[4] = r15;
              r1[3] = r13;
              r15 = r19;
              if (r16) { block = 364; continue; }
              r18 = r1[2];
              r17 = r19;
              step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
              r18 = r17 === r13;
              r16 = r18;
              r15 = r17;
              if (r18) { block = 364; continue; }
              r1[3] = r19;
              r16 = r18;
              r15 = r17;
            case 364:
              handler = 1066;
              r18 = r1[4];
              r17 = r1[3];
              r18[5] = r17;
              if (r16) { block = 382; continue; }
              H.close(r15, false);
            case 382:
              handler = 1066;
              r15 = r1[4];
              r16 = r15[5];
              r15[6] = r16;
              r17 = H.globalValue("Number");
              r15 = r15[6];
              r18 = r15 == r8;
              r16 = void 0;
              if (r18) { block = 418; continue; }
              r16 = r15.width;
            case 418:
              handler = 1066;
              r15 = r1[4];
              r16 = Reflect.apply(r17, r13, [r16]);
              r15[7] = r16;
              r17 = H.globalValue("Number");
              r15 = r15[6];
              r18 = r15 == r8;
              r16 = void 0;
              if (r18) { block = 455; continue; }
              r16 = r15.height;
            case 455:
              handler = 1066;
              r15 = r1[4];
              r16 = Reflect.apply(r17, r13, [r16]);
              r15[8] = r16;
              r17 = H.globalValue("Number");
              r16 = r17.isFinite;
              r15 = r15[7];
              r15 = Reflect.apply(r16, r17, [r15]);
              if (!r15) { block = 580; continue; }
              r15 = r1[4];
              r17 = H.globalValue("Number");
              r16 = r17.isFinite;
              r15 = r15[8];
              r15 = Reflect.apply(r16, r17, [r15]);
              if (!r15) { block = 580; continue; }
              r15 = r1[4];
              r15 = r15[7];
              if (!(r15 > r14)) { block = 580; continue; }
              r15 = r1[4];
              r15 = r15[8];
              if (!(r15 > r14)) { block = 580; continue; }
              r18 = r1[4];
              r17 = r18[3];
              r16 = r18[4];
              r15 = {width: null, height: null};
              r19 = r18[7];
              r15.width = r19;
              r18 = r18[8];
              r15.height = r18;
              r17[r16] = r15;
            case 580:
              handler = 1066;
              r1[7] = r14;
              block = 242; continue;
            case 589:
              handler = 1066;
              r15 = r1[4];
              r16 = r15[3];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 616:
              handler = 1066;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 635:
              handler = 1066;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 644:
              handler = 1066;
              if (r3 === r5) { block = 728; continue; }
              if (r3 === r4) { block = 709; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r15[0] = r0;
              r17 = r16[2];
              r16 = r17.unwrap;
              r15 = r15[0];
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 709:
              handler = 1066;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 728:
              handler = 1066;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 737:
              handler = 1066;
              if (r3 === r5) { block = 1057; continue; }
              if (r3 === r4) { block = 1038; continue; }
              r1[5] = r9;
              r15 = H.scope(null);
              r1[4] = r15;
              r15[0] = r13;
              r15[1] = r13;
              r15[2] = r13;
              r15[3] = r13;
              r15[4] = r13;
              r15[5] = r13;
              r15[6] = r13;
              r15[7] = r13;
              r15[8] = r13;
              r17 = r9[1];
              r16 = r17.filter;
              r15 = make36759(r13);
              r22 = Reflect.apply(r16, r17, [r15]);
              r15 = r22.length;
              if (r15 === r14) { block = 1017; continue; }
              r18 = r9[2];
              r17 = r18.request;
              r19 = r9[2];
              r16 = r19.base;
              r15 = r9.p;
              r20 = r15[0];
              r15 = r15[1];
              r21 = r15[2];
              r21 = Reflect.apply(r20, r13, [r21]);
              r21 = r21.API_BASE;
              r15 = r15[2];
              r15 = Reflect.apply(r20, r13, [r15]);
              r15 = r15.PATH;
              r20 = r15.sessionAttachment;
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r11, [r21, r20]);
              r16 = Reflect.apply(r16, r19, [r15]);
              r15 = {method: "POST", headers: null, body: null};
              r20 = r9[2];
              r19 = r20.headers;
              r19 = Reflect.apply(r19, r20, [r10]);
              r15.headers = r19;
              r21 = H.globalValue("JSON");
              r20 = r21.stringify;
              r19 = {sessionId: null, attachmentIds: null};
              r23 = r9[0];
              r19.sessionId = r23;
              r19.attachmentIds = r22;
              r19 = Reflect.apply(r20, r21, [r19]);
              r15.body = r19;
              r16 = Reflect.apply(r17, r18, [r16, r15]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 1017:
              handler = 1066;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {};
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 1038:
              handler = 1066;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1057:
              handler = 1066;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1066:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[6] = r15;
              r15 = r1[7];
              if (r14 === r15) { block = 1092; continue; }
              r1[8] = r7;
              block = 59; continue;
            case 1092:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1101:
              handler = -1;
              if (r3 === r5) { block = 1133; continue; }
              if (r3 === r4) { block = 1121; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1121:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1133:
              handler = -1;
              throw r0;
            case 1135:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F32159 · ?anon_0_
  function make32159(env) {
    return H.capture(function fn32159() {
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
              if (r0 === r4) { block = 837; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 800; continue; }
              handler = 789;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r10 = 0;
              if (r10 === r7) { block = 520; continue; }
              r5 = 1;
              if (r5 === r7) { block = 427; continue; }
              if (r3 === r5) { block = 418; continue; }
              if (r3 === r4) { block = 399; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r7 = r7.width;
              r8 = void 0;
              if (!(typeof r7 === "number")) { block = 145; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.width;
              r7 = r7 > r10;
              r8 = void 0;
              if (!r7) { block = 145; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.width;
            case 145:
              handler = 789;
              r7 = r1[0];
              r7[2] = r8;
              r7 = r7[1];
              r7 = r7.height;
              r8 = void 0;
              if (!(typeof r7 === "number")) { block = 207; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.height;
              r7 = r7 > r10;
              r8 = void 0;
              if (!r7) { block = 207; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.height;
            case 207:
              handler = 789;
              r7 = r1[0];
              r7[3] = r8;
              r7 = r7[1];
              r7 = r7.mediaType;
              r8 = "image/png";
              r9 = r8;
              if (!(typeof r7 === "string")) { block = 271; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.mediaType;
              r9 = r8;
              if (!r7) { block = 271; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r9 = r7.mediaType;
            case 271:
              handler = 789;
              r8 = {mediaType: null, data: null};
              r7 = r1[0];
              r8.mediaType = r9;
              r7 = r7[1];
              r9 = r7.data;
              r7 = "";
              if (!(typeof r9 === "string")) { block = 319; continue; }
              r9 = r1[0];
              r9 = r9[1];
              r7 = r9.data;
            case 319:
              handler = 789;
              r10 = r1[0];
              r8.data = r7;
              r7 = r10[2];
              if (!r7) { block = 341; continue; }
              r7 = r10[3];
              if (r7) { block = 345; continue; }
            case 341:
              handler = 789;
              r7 = {};
              block = 370; continue;
            case 345:
              handler = 789;
              r9 = {width: null, height: null};
              r11 = r10[2];
              r9.width = r11;
              r10 = r10[3];
              r9.height = r10;
              r7 = r9;
            case 370:
              handler = 789;
              r18 = r8;
              r17 = r7;
              r7 = H.spread(r18, r17);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 399:
              handler = 789;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 418:
              handler = 789;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 427:
              handler = 789;
              if (r3 === r5) { block = 511; continue; }
              if (r3 === r4) { block = 492; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 492:
              handler = 789;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 511:
              handler = 789;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 520:
              handler = 789;
              r5 = 1;
              if (r3 === r5) { block = 780; continue; }
              if (r3 === r4) { block = 761; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r7[2] = r13;
              r7[3] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.sessionLocalImage;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {id: null};
              r14 = r14[0];
              r11.id = r14;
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
            case 761:
              handler = 789;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 780:
              handler = 789;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 789:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 800:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 835; continue; }
              if (r3 === r4) { block = 823; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 823:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 835:
              handler = -1;
              throw r0;
            case 837:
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

  // F32160 · ?anon_0_
  function make32160(env) {
    return H.capture(function fn32160() {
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
              if (r0 === r4) { block = 965; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 928; continue; }
              handler = 917;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 640; continue; }
              r5 = 1;
              if (r5 === r7) { block = 411; continue; }
              if (r4 === r7) { block = 164; continue; }
              if (r3 === r5) { block = 155; continue; }
              if (r3 === r4) { block = 136; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r9 = void 0;
              r18 = r9;
              r17 = r0;
              r7 = Reflect.construct(r7, [r17]);
              r7 = H.isObject(r7) ? r7 : r9;
              H.own(r8, "bytes", r7);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r8 = r1[1];
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 136:
              handler = 917;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 155:
              handler = 917;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 164:
              handler = 917;
              if (r3 === r5) { block = 402; continue; }
              if (r3 === r4) { block = 383; continue; }
              r7 = r1[3];
              r7[1] = r0;
              r8 = r7[1];
              if (!r8) { block = 231; continue; }
              r7 = r7[1];
              r7 = r7.error;
              if (!r7) { block = 231; continue; }
              r7 = r1[3];
              r7 = r7[1];
              r7 = r7.error;
              r7 = r7.message;
              if (typeof r7 === "string") { block = 270; continue; }
            case 231:
              handler = 917;
              r8 = r1[3];
              r9 = {key: "err.file.http", params: null};
              r7 = {status: null};
              r8 = r8[0];
              r8 = r8.status;
              r7.status = r8;
              r9.params = r7;
              block = 288; continue;
            case 270:
              handler = 917;
              r7 = r1[3];
              r7 = r7[1];
              r7 = r7.error;
              r9 = r7.message;
            case 288:
              handler = 917;
              r7 = r1[3];
              r8 = r1[2];
              r7[2] = r9;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r9 = r8[5];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r10 = r8.ApiError;
              r8 = r7[0];
              r11 = r8.status;
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "http-";
              r17 = Reflect.apply(r9, r8, [r11]);
              r16 = r7[2];
              r8 = void 0;
              r18 = r8;
              r7 = Reflect.construct(r10, [r17, r16]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 383:
              handler = 917;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 402:
              handler = 917;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 411:
              handler = 917;
              if (r3 === r5) { block = 631; continue; }
              if (r3 === r4) { block = 612; continue; }
              r7 = r1[3];
              r7[0] = r0;
              r7 = r7[0];
              r8 = r7.ok;
              r7 = r1[3];
              r7 = r7[0];
              if (r8) { block = 507; continue; }
              r8 = r7.json;
              r10 = Reflect.apply(r8, r7, []);
              r9 = r10.catch;
              r8 = void 0;
              r8 = make36760(r8);
              r9 = Reflect.apply(r9, r10, [r8]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 507:
              handler = 917;
              r9 = r7.headers;
              r8 = r9.get;
              r7 = "content-type";
              r8 = Reflect.apply(r8, r9, [r7]);
              if (r8) { block = 535; continue; }
              r8 = "application/octet-stream";
            case 535:
              handler = 917;
              r7 = r1[3];
              r7[3] = r8;
              r9 = {};
              r1[1] = r9;
              r8 = r7[3];
              H.own(r9, "mediaType", r8);
              r8 = globalThis;
              r8 = H.globalValue("Uint8Array");
              r1[0] = r8;
              r8 = r7[0];
              r7 = r8.arrayBuffer;
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 612:
              handler = 917;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 631:
              handler = 917;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 640:
              handler = 917;
              r5 = 1;
              if (r3 === r5) { block = 908; continue; }
              if (r3 === r4) { block = 889; continue; }
              r14 = env.p;
              r1[2] = r14;
              r7 = H.scope(null);
              r1[3] = r7;
              r12 = void 0;
              r7[0] = r12;
              r7[1] = r12;
              r7[2] = r12;
              r7[3] = r12;
              r10 = r14[2];
              r9 = r10.request;
              r8 = r10.base;
              r7 = r14.p;
              r13 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r13, r12, [r11]);
              r15 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r12, [r7]);
              r7 = r7.PATH;
              r13 = r7.sessionFile;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r12 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r12, r7, [r15, r13]);
              r8 = Reflect.apply(r8, r10, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r13 = r10.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r10, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, path: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r14 = r14[1];
              r11.path = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 889:
              handler = 917;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 908:
              handler = 917;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 917:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 928:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 963; continue; }
              if (r3 === r4) { block = 951; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 951:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 963:
              handler = -1;
              throw r0;
            case 965:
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

  // F32161 · ?anon_0_
  function make32161(env) {
    return H.capture(function fn32161() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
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
              if (r0 === r4) { block = 1131; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = r16.p;
              r13 = globalThis;
              r12 = "";
              r11 = true;
              r5 = 1;
              r10 = "ok";
              r9 = "missing";
              r8 = "denied";
              if (r18 === r7) { block = 1097; continue; }
            case 73:
              handler = 1062;
              r2 = r4;
              r1[7] = r4;
              r18 = r1[6];
              if (r17 === r18) { block = 789; continue; }
              if (r5 === r18) { block = 696; continue; }
              if (r4 === r18) { block = 122; continue; }
              r18 = r1[4];
              r6 = r18;
              r1[5] = r17;
              r19 = r1[0];
              H.close(r19, true);
              throw r18;
            case 122:
              handler = 1062;
              if (r3 === r5) { block = 687; continue; }
              if (r3 === r4) { block = 668; continue; }
              r18 = r1[2];
              r18[1] = r0;
              r20 = H.globalValue("Array");
              r19 = r20.isArray;
              r18 = r18[1];
              r18 = r18.items;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (r18) { block = 178; continue; }
              r19 = [];
              block = 191; continue;
            case 178:
              handler = 1062;
              r18 = r1[2];
              r18 = r18[1];
              r19 = r18.items;
            case 191:
              handler = 1062;
              r18 = r1[2];
              r18[2] = r19;
              r19 = [];
              r18[3] = r19;
              r18 = r18[2];
              r1[1] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[1] = r19;
              r1[0] = r18;
            case 229:
              handler = 1062;
              r19 = r1[1];
              r18 = r1[0];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[0] = r18;
              if (r18 === r15) { block = 641; continue; }
              r18 = r1[2];
              r1[5] = r5;
              r18[4] = r19;
              r19 = r18[4];
              if (!r19) { block = 632; continue; }
              r18 = r18[4];
              r18 = r18.path;
              if (!(typeof r18 === "string")) { block = 632; continue; }
              r18 = r1[2];
              r18 = r18[4];
              r18 = r18.status;
              if (r18 === r10) { block = 328; continue; }
              r18 = r1[2];
              r18 = r18[4];
              r18 = r18.status;
              r19 = r9;
              if (!(r18 === r8)) { block = 341; continue; }
            case 328:
              handler = 1062;
              r18 = r1[2];
              r18 = r18[4];
              r19 = r18.status;
            case 341:
              handler = 1062;
              r18 = r1[2];
              r18[5] = r19;
              r18 = r18[4];
              r18 = r18.size;
              r19 = void 0;
              if (!(typeof r18 === "number")) { block = 403; continue; }
              r18 = r1[2];
              r18 = r18[4];
              r18 = r18.size;
              r18 = r18 >= r17;
              r19 = void 0;
              if (!r18) { block = 403; continue; }
              r18 = r1[2];
              r18 = r18[4];
              r19 = r18.size;
            case 403:
              handler = 1062;
              r18 = r1[2];
              r18[6] = r19;
              r18 = r18[4];
              r19 = r18.mtime;
              r18 = void 0;
              if (!(typeof r19 === "number")) { block = 468; continue; }
              r19 = r1[2];
              r19 = r19[4];
              r19 = r19.mtime;
              r19 = r19 > r17;
              r18 = void 0;
              if (!r19) { block = 468; continue; }
              r19 = r1[2];
              r19 = r19[4];
              r18 = r19.mtime;
            case 468:
              handler = 1062;
              r21 = r1[2];
              r21[7] = r18;
              r20 = r21[3];
              r19 = r20.push;
              r18 = {path: null, status: null};
              r22 = r21[4];
              r22 = r22.path;
              r18.path = r22;
              r22 = r21[5];
              r18.status = r22;
              r21 = r21[5];
              if (!(r21 === r10)) { block = 532; continue; }
              r23 = r1[2];
              r21 = r23[6];
              if (!(r21 === r15)) { block = 536; continue; }
            case 532:
              handler = 1062;
              r22 = {};
              block = 553; continue;
            case 536:
              handler = 1062;
              r21 = {size: null};
              r23 = r23[6];
              r21.size = r23;
              r22 = r21;
            case 553:
              handler = 1062;
              r21 = r1[2];
              r27 = r18;
              r26 = r22;
              r22 = H.spread(r27, r26);
              r21 = r21[5];
              if (!(r21 === r10)) { block = 587; continue; }
              r23 = r1[2];
              r21 = r23[7];
              if (!(r21 === r15)) { block = 591; continue; }
            case 587:
              handler = 1062;
              r21 = {};
              block = 608; continue;
            case 591:
              handler = 1062;
              r22 = {mtime: null};
              r23 = r23[7];
              r22.mtime = r23;
              r21 = r22;
            case 608:
              handler = 1062;
              r27 = r18;
              r26 = r21;
              r21 = H.spread(r27, r26);
              r18 = Reflect.apply(r19, r20, [r18]);
              r1[5] = r17;
              block = 229; continue;
            case 632:
              handler = 1062;
              r1[5] = r17;
              block = 229; continue;
            case 641:
              handler = 1062;
              r18 = r1[2];
              r19 = r18[3];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 668:
              handler = 1062;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 687:
              handler = 1062;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 696:
              handler = 1062;
              if (r3 === r5) { block = 780; continue; }
              if (r3 === r4) { block = 761; continue; }
              r18 = r1[2];
              r19 = r1[3];
              r18[0] = r0;
              r20 = r19[2];
              r19 = r20.unwrap;
              r18 = r18[0];
              r19 = Reflect.apply(r19, r20, [r18]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 761:
              handler = 1062;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 780:
              handler = 1062;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 789:
              handler = 1062;
              if (r3 === r5) { block = 1053; continue; }
              if (r3 === r4) { block = 1034; continue; }
              r1[3] = r16;
              r18 = H.scope(null);
              r1[2] = r18;
              r18[0] = r15;
              r18[1] = r15;
              r18[2] = r15;
              r18[3] = r15;
              r18[4] = r15;
              r18[5] = r15;
              r18[6] = r15;
              r18[7] = r15;
              r21 = r16[2];
              r20 = r21.request;
              r22 = r16[2];
              r19 = r22.base;
              r23 = r14[0];
              r18 = r14[1];
              r24 = r18[2];
              r24 = Reflect.apply(r23, r15, [r24]);
              r24 = r24.API_BASE;
              r18 = r18[2];
              r18 = Reflect.apply(r23, r15, [r18]);
              r18 = r18.PATH;
              r23 = r18.artifacts;
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r18 = Reflect.apply(r18, r12, [r24, r23]);
              r19 = Reflect.apply(r19, r22, [r18]);
              r18 = {method: "POST", headers: null, body: null};
              r23 = r16[2];
              r22 = r23.headers;
              r22 = Reflect.apply(r22, r23, [r11]);
              r18.headers = r22;
              r24 = H.globalValue("JSON");
              r23 = r24.stringify;
              r22 = {sessionId: null, paths: null};
              r25 = r16[0];
              r22.sessionId = r25;
              r25 = r16[1];
              r22.paths = r25;
              r22 = Reflect.apply(r23, r24, [r22]);
              r18.body = r22;
              r19 = Reflect.apply(r20, r21, [r19, r18]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1034:
              handler = 1062;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1053:
              handler = 1062;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1062:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[4] = r18;
              r18 = r1[5];
              if (r17 === r18) { block = 1088; continue; }
              r1[6] = r7;
              block = 73; continue;
            case 1088:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1097:
              handler = -1;
              if (r3 === r5) { block = 1129; continue; }
              if (r3 === r4) { block = 1117; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1117:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1129:
              handler = -1;
              throw r0;
            case 1131:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32162 · ?anon_0_
  function make32162(env) {
    return H.capture(function fn32162() {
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
              if (r0 === r4) { block = 683; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 646; continue; }
              handler = 635;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 394; continue; }
              r5 = 1;
              if (r5 === r7) { block = 301; continue; }
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 273; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = {title: null, cwd: null, blank: null};
              r9 = r7[1];
              r9 = r9.session;
              r9 = r9.title;
              r8.title = r9;
              r9 = r7[1];
              r9 = r9.session;
              r9 = r9.cwd;
              r8.cwd = r9;
              r9 = r7[1];
              r9 = r9.session;
              r10 = r9.blank;
              r9 = true;
              r9 = r10 === r9;
              r8.blank = r9;
              r7 = r7[1];
              r7 = r7.session;
              r7 = r7.agentPreset;
              if (!(typeof r7 === "string")) { block = 208; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.session;
              r7 = r7.agentPreset;
              if (r7) { block = 212; continue; }
            case 208:
              handler = 635;
              r7 = {};
              block = 244; continue;
            case 212:
              handler = 635;
              r10 = r1[0];
              r9 = {agentPreset: null};
              r10 = r10[1];
              r10 = r10.session;
              r10 = r10.agentPreset;
              r9.agentPreset = r10;
              r7 = r9;
            case 244:
              handler = 635;
              r21 = r8;
              r20 = r7;
              r7 = H.spread(r21, r20);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 273:
              handler = 635;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 292:
              handler = 635;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 301:
              handler = 635;
              if (r3 === r5) { block = 385; continue; }
              if (r3 === r4) { block = 366; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 366:
              handler = 635;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 385:
              handler = 635;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 394:
              handler = 635;
              r5 = 1;
              if (r3 === r5) { block = 626; continue; }
              if (r3 === r4) { block = 607; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r13, r15, [r14]);
              r17 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r20 = r7.session;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r18 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?sessionId=";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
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
            case 607:
              handler = 635;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 626:
              handler = 635;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 635:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 646:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 681; continue; }
              if (r3 === r4) { block = 669; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 669:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 681:
              handler = -1;
              throw r0;
            case 683:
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

  // F32163 · ?anon_0_
  function make32163(env) {
    return H.capture(function fn32163() {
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
              if (r0 === r4) { block = 377; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 340; continue; }
              handler = 329;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 154; continue; }
              r5 = 1;
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
              r5 = r1[0];
              r5[1] = r0;
              r7 = {title: null, seq: null};
              r8 = r5[1];
              r8 = r8.title;
              r7.title = r8;
              r5 = r5[1];
              r5 = r5.seq;
              r7.seq = r5;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 126:
              handler = 329;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 145:
              handler = 329;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 154:
              handler = 329;
              r5 = 1;
              if (r3 === r5) { block = 320; continue; }
              if (r3 === r4) { block = 301; continue; }
              r8 = env.p;
              r7 = H.scope(r8);
              r1[0] = r7;
              r9 = void 0;
              r7[0] = r9;
              r7[1] = r9;
              r10 = r8.p;
              r11 = r10[0];
              r8 = r10[1];
              r12 = r8[7];
              r12 = Reflect.apply(r11, r9, [r12]);
              r13 = r12.newRequestId;
              r12 = "rename";
              r12 = Reflect.apply(r13, r9, [r12]);
              r7[0] = r12;
              r8 = r8[8];
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36761(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 301:
              handler = 329;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 320:
              handler = 329;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 329:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 340:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 375; continue; }
              if (r3 === r4) { block = 363; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 363:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 375:
              handler = -1;
              throw r0;
            case 377:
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

  // F32164 · ?anon_0_
  function make32164(env) {
    return H.capture(function fn32164() {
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
              if (r0 === r4) { block = 519; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 482; continue; }
              handler = 471;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 471;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 471;
              r5 = 1;
              if (r3 === r5) { block = 462; continue; }
              if (r3 === r4) { block = 443; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.sessionRead;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null};
              r14 = r14[0];
              r11.sessionId = r14;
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
            case 443:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 462:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 471:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 482:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 505; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 505:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 517:
              handler = -1;
              throw r0;
            case 519:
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

  // F32165 · ?anon_0_
  function make32165(env) {
    return H.capture(function fn32165() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 585; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p;
              r8 = "fork";
              r5 = 1;
              if (r6 === r7) { block = 551; continue; }
            case 57:
              handler = 523;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 348; continue; }
              if (r5 === r6) { block = 138; continue; }
              if (r4 === r6) { block = 132; continue; }
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 100; continue; }
              r1[2] = r12;
              block = 224; continue;
            case 100:
              handler = 523;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 123:
              handler = 523;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 132:
              handler = 523;
              r1[2] = r12;
              block = 224; continue;
            case 138:
              handler = 523;
              if (r3 === r5) { block = 339; continue; }
              if (r3 === r4) { block = 320; continue; }
              r14 = r1[0];
              r6 = r1[1];
              r14[1] = r0;
              r13 = r6.p;
              r15 = r13[0];
              r13 = r13[1];
              r13 = r13[9];
              r13 = Reflect.apply(r15, r10, [r13]);
              r15 = r13.forkChildTitle;
              r13 = r6[2];
              r13 = Reflect.apply(r15, r10, [r13]);
              r14[2] = r13;
              r6 = r6[1];
              if (r6 === r10) { block = 224; continue; }
              r6 = r1[0];
              r13 = r6[2];
              if (!(r13 === r10)) { block = 256; continue; }
            case 224:
              handler = 523;
              r13 = r1[0];
              r13 = r13[1];
              r14 = r13.sessionId;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 256:
              handler = 523;
              r13 = r1[1];
              r1[2] = r5;
              r15 = r13[3];
              r14 = r15.rename;
              r13 = r6[1];
              r13 = r13.sessionId;
              r6 = r6[2];
              r13 = Reflect.apply(r14, r15, [r13, r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 320:
              handler = 523;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 339:
              handler = 523;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 348:
              handler = 523;
              if (r3 === r5) { block = 514; continue; }
              if (r3 === r4) { block = 495; continue; }
              r1[1] = r11;
              r6 = H.scope(r11);
              r1[0] = r6;
              r6[0] = r10;
              r6[1] = r10;
              r6[2] = r10;
              r14 = r9[0];
              r13 = r9[1];
              r13 = r13[7];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.newRequestId;
              r13 = Reflect.apply(r13, r10, [r8]);
              r6[0] = r13;
              r14 = r9[0];
              r13 = r9[1];
              r13 = r13[8];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.withWriteRetry;
              r14 = r9[2];
              r14 = r14.default;
              r6 = make36762(r6);
              r6 = Reflect.apply(r14, r10, [r6]);
              r13 = Reflect.apply(r13, r10, [r6]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 495:
              handler = 523;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 514:
              handler = 523;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 523:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 542; continue; }
              r1[3] = r4;
              block = 57; continue;
            case 542:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 551:
              handler = -1;
              if (r3 === r5) { block = 583; continue; }
              if (r3 === r4) { block = 571; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 571:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 583:
              handler = -1;
              throw r0;
            case 585:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32166 · ?anon_0_
  function make32166(env) {
    return H.capture(function fn32166() {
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
              if (r0 === r4) { block = 909; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 872; continue; }
              handler = 861;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 733; continue; }
              r5 = 1;
              if (r5 === r7) { block = 209; continue; }
              if (r3 === r5) { block = 200; continue; }
              if (r3 === r4) { block = 181; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[7] = r0;
              r8 = r8.p;
              r11 = r8[3];
              r10 = r11.add;
              r9 = r7[7];
              r9 = r9.sessionId;
              r9 = Reflect.apply(r10, r11, [r9]);
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.watchBlankSession;
              r8 = r7[7];
              r8 = r8.sessionId;
              r8 = Reflect.apply(r9, r10, [r8]);
              r8 = r7[7];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 181:
              handler = 861;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 200:
              handler = 861;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 209:
              handler = 861;
              if (r3 === r5) { block = 724; continue; }
              if (r3 === r4) { block = 705; continue; }
              r7 = r1[1];
              r8 = r7[0];
              r9 = r8.cwd;
              r7[1] = r9;
              r9 = r8.workspaceId;
              r7[2] = r9;
              r9 = r8.agentPreset;
              r7[3] = r9;
              r8 = r8.isolate;
              r7[4] = r8;
              r8 = {};
              r7[5] = r8;
              r8 = r7[4];
              r7 = r1[1];
              if (r8) { block = 405; continue; }
              r8 = r7[2];
              if (!r8) { block = 311; continue; }
              r9 = r7[2];
              r8 = r9.trim;
              r8 = Reflect.apply(r8, r9, []);
              if (r8) { block = 376; continue; }
            case 311:
              handler = 861;
              r8 = r1[1];
              r9 = r8[1];
              if (!r9) { block = 527; continue; }
              r9 = r8[1];
              r8 = r9.trim;
              r8 = Reflect.apply(r8, r9, []);
              if (!r8) { block = 527; continue; }
              r8 = r1[1];
              r9 = r8[5];
              r10 = r8[1];
              r8 = r10.trim;
              r8 = Reflect.apply(r8, r10, []);
              r9.cwd = r8;
              block = 527; continue;
            case 376:
              handler = 861;
              r8 = r1[1];
              r9 = r8[5];
              r10 = r8[2];
              r8 = r10.trim;
              r8 = Reflect.apply(r8, r10, []);
              r9.workspaceId = r8;
              block = 527; continue;
            case 405:
              handler = 861;
              r9 = r7[5];
              r8 = true;
              r9.isolate = r8;
              r7 = r7[2];
              if (!r7) { block = 444; continue; }
              r7 = r1[1];
              r8 = r7[2];
              r7 = r8.trim;
              r7 = Reflect.apply(r7, r8, []);
              if (r7) { block = 500; continue; }
            case 444:
              handler = 861;
              r7 = r1[1];
              r8 = r7[1];
              if (!r8) { block = 527; continue; }
              r8 = r7[1];
              r7 = r8.trim;
              r7 = Reflect.apply(r7, r8, []);
              if (!r7) { block = 527; continue; }
              r7 = r1[1];
              r8 = r7[5];
              r9 = r7[1];
              r7 = r9.trim;
              r7 = Reflect.apply(r7, r9, []);
              r8.cwd = r7;
              block = 527; continue;
            case 500:
              handler = 861;
              r7 = r1[1];
              r8 = r7[5];
              r9 = r7[2];
              r7 = r9.trim;
              r7 = Reflect.apply(r7, r9, []);
              r8.workspaceId = r7;
            case 527:
              handler = 861;
              r7 = r1[1];
              r8 = r7[3];
              if (!r8) { block = 581; continue; }
              r8 = r7[3];
              r7 = r8.trim;
              r7 = Reflect.apply(r7, r8, []);
              if (!r7) { block = 581; continue; }
              r7 = r1[1];
              r8 = r7[5];
              r9 = r7[3];
              r7 = r9.trim;
              r7 = Reflect.apply(r7, r9, []);
              r8.agentPreset = r7;
            case 581:
              handler = 861;
              r7 = r1[1];
              r8 = r1[2];
              r10 = r8.p;
              r11 = r10[0];
              r8 = r10[1];
              r8 = r8[7];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r11 = r8.newRequestId;
              r8 = "new";
              r8 = Reflect.apply(r11, r9, [r8]);
              r7[6] = r8;
              r11 = r10[0];
              r8 = r10[1];
              r8 = r8[8];
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36763(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 705:
              handler = 861;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 724:
              handler = 861;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 733:
              handler = 861;
              r5 = 1;
              if (r3 === r5) { block = 852; continue; }
              if (r3 === r4) { block = 833; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(r7);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 778; continue; }
              r9 = {};
            case 778:
              handler = 861;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 833:
              handler = 861;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 852:
              handler = 861;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 861:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 872:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 907; continue; }
              if (r3 === r4) { block = 895; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 895:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 907:
              handler = -1;
              throw r0;
            case 909:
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

  // F32167 · ?anon_0_
  function make32167(env) {
    return H.capture(function fn32167() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 284; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 247; continue; }
              handler = 236;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 236;
              r5 = 1;
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 208; continue; }
              r7 = env.p;
              r10 = r7.p;
              r11 = r10[0];
              r8 = r10[1];
              r8 = r8[8];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              // Replaying a stop after a timeout would resolve the active turn again.
              const sessionId = r7[0];
              const stopOnce = r10(make36764(r7));
              r7 = typeof sessionId === "string" && sessionId.startsWith("codex-")
                ? stopOnce() : r8(stopOnce);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 208:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 227:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 236:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 247:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 270; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 270:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 282:
              handler = -1;
              throw r0;
            case 284:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F32168 · ?anon_0_
  function make32168(env) {
    return H.capture(function fn32168(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 436; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 399; continue; }
              handler = 388;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 276; continue; }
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
              handler = 388;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 388;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 388;
              if (r3 === r5) { block = 267; continue; }
              if (r3 === r4) { block = 248; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r10 = r8.p;
              r11 = r10[0];
              r8 = r10[1];
              r12 = r8[7];
              r9 = void 0;
              r12 = Reflect.apply(r11, r9, [r12]);
              r13 = r12.newRequestId;
              r12 = "archive";
              r12 = Reflect.apply(r13, r9, [r12]);
              r7[2] = r12;
              r8 = r8[8];
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36765(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 248:
              handler = 388;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 267:
              handler = 388;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 276:
              handler = 388;
              r5 = 1;
              if (r3 === r5) { block = 379; continue; }
              if (r3 === r4) { block = 360; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(r7);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 329; continue; }
              r9 = {};
            case 329:
              handler = 388;
              r8[1] = r9;
              r8[2] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 360:
              handler = 388;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 379:
              handler = 388;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 388:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 399:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 434; continue; }
              if (r3 === r4) { block = 422; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 422:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 434:
              handler = -1;
              throw r0;
            case 436:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32169 · ?anon_0_
  function make32169(env) {
    return H.capture(function fn32169() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 322; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 285; continue; }
              handler = 274;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 274;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 274;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 274;
              r5 = 1;
              if (r3 === r5) { block = 265; continue; }
              if (r3 === r4) { block = 246; continue; }
              r8 = env.p;
              r7 = H.scope(r8);
              r10 = r8.p;
              r11 = r10[0];
              r8 = r10[1];
              r12 = r8[7];
              r9 = void 0;
              r12 = Reflect.apply(r11, r9, [r12]);
              r13 = r12.newRequestId;
              r12 = "unarchive";
              r12 = Reflect.apply(r13, r9, [r12]);
              r7[0] = r12;
              r8 = r8[8];
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36766(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 246:
              handler = 274;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 265:
              handler = 274;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 274:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 285:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 320; continue; }
              if (r3 === r4) { block = 308; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 308:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 320:
              handler = -1;
              throw r0;
            case 322:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F32170 · ?anon_0_
  function make32170(env) {
    return H.capture(function fn32170(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 472; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 435; continue; }
              handler = 424;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 312; continue; }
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
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 424;
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 284; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r11 = r8.newRequestId;
              r7 = r7[1];
              r10 = "unpin";
              if (!r7) { block = 189; continue; }
              r10 = "pin";
            case 189:
              handler = 424;
              r7 = r1[2];
              r8 = r1[3];
              r10 = Reflect.apply(r11, r9, [r10]);
              r7[2] = r10;
              r10 = r8.p;
              r11 = r10[0];
              r8 = r10[1];
              r8 = r8[8];
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36767(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 284:
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 303:
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 312:
              handler = 424;
              r5 = 1;
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 396; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(r7);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 365; continue; }
              r9 = true;
            case 365:
              handler = 424;
              r8[1] = r9;
              r8[2] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 396:
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 415:
              handler = 424;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 424:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 435:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 458; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 458:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 470:
              handler = -1;
              throw r0;
            case 472:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32171 · ?anon_0_
  function make32171(env) {
    return H.capture(function fn32171() {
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
              if (r0 === r4) { block = 391; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 354; continue; }
              handler = 343;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 166; continue; }
              r7 = 1;
              if (r3 === r7) { block = 157; continue; }
              if (r3 === r4) { block = 138; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r7 = r7.deleted;
              r5 = 0;
              if (!(typeof r7 === "number")) { block = 109; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r5 = r7.deleted;
            case 109:
              handler = 343;
              r7 = {deleted: null};
              r7.deleted = r5;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 138:
              handler = 343;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 157:
              handler = 343;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 166:
              handler = 343;
              r5 = 1;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 315; continue; }
              r8 = env.p;
              r7 = H.scope(r8);
              r1[0] = r7;
              r9 = void 0;
              r7[0] = r9;
              r7[1] = r9;
              r10 = r8.p;
              r11 = r10[0];
              r8 = r10[1];
              r12 = r8[7];
              r12 = Reflect.apply(r11, r9, [r12]);
              r13 = r12.newRequestId;
              r12 = "clear-archived";
              r12 = Reflect.apply(r13, r9, [r12]);
              r7[0] = r12;
              r8 = r8[8];
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36768(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 315:
              handler = 343;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 334:
              handler = 343;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 343:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 354:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 389; continue; }
              if (r3 === r4) { block = 377; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 377:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 389:
              handler = -1;
              throw r0;
            case 391:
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

  // F36757
  function make36757(env) {
    return H.capture(function fn36757(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      if (r1) {
        r1 = typeof r2 === "object";
      }
      return r1;
    }, env);
  }

  // F36758
  function make36758(env) {
    return H.capture(function fn36758(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      if (r1) {
        r1 = typeof r2 === "object";
      }
      return r1;
    }, env);
  }

  // F36759
  function make36759(env) {
    return H.capture(function fn36759(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = typeof r1 === "string";
      if (!(!(typeof r1 === "string"))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F36760
  function make36760(env) {
    return H.capture(function fn36760() {
      return null;
    }, env);
  }

  // F36761
  function make36761(env) {
    return H.capture(function fn36761() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38330(scope));
    }, env);
  }

  // F36762
  function make36762(env) {
    return H.capture(function fn36762() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38331(scope));
    }, env);
  }

  // F36763
  function make36763(env) {
    return H.capture(function fn36763() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38332(scope));
    }, env);
  }

  // F36764
  function make36764(env) {
    return H.capture(function fn36764() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38333(scope));
    }, env);
  }

  // F36765
  function make36765(env) {
    return H.capture(function fn36765() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38334(scope));
    }, env);
  }

  // F36766
  function make36766(env) {
    return H.capture(function fn36766() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38335(scope));
    }, env);
  }

  // F36767
  function make36767(env) {
    return H.capture(function fn36767() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38336(scope));
    }, env);
  }

  // F36768
  function make36768(env) {
    return H.capture(function fn36768() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38337(scope));
    }, env);
  }

  // F38330 · ?anon_0_
  function make38330(env) {
    return H.capture(function fn38330() {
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
              if (r0 === r4) { block = 470; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 433; continue; }
              handler = 422;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 148; continue; }
              r5 = 1;
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 120; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r7 = r7.p;
              r8 = r7[2];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 120:
              handler = 422;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 139:
              handler = 422;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 148:
              handler = 422;
              r5 = 1;
              if (r3 === r5) { block = 413; continue; }
              if (r3 === r4) { block = 394; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r14 = r12.p;
              r10 = r14[2];
              r9 = r10.request;
              r13 = r14[2];
              r8 = r13.base;
              r7 = r12.p.p;
              r11 = r7[0];
              r7 = r7[1];
              r16 = r7[2];
              r16 = Reflect.apply(r11, r15, [r16]);
              r17 = r16.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r15, [r7]);
              r7 = r7.PATH;
              r16 = r7.rename;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r16 = r14[2];
              r15 = r16.headers;
              r13 = r12[0];
              r12 = true;
              r12 = Reflect.apply(r15, r16, [r12, r13]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, title: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r14 = r14[1];
              r11.title = r14;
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
            case 394:
              handler = 422;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 413:
              handler = 422;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 422:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 433:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 468; continue; }
              if (r3 === r4) { block = 456; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 456:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 468:
              handler = -1;
              throw r0;
            case 470:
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

  // F38331 · ?anon_0_
  function make38331(env) {
    return H.capture(function fn38331() {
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
              if (r0 === r4) { block = 494; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 457; continue; }
              handler = 446;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 148; continue; }
              r5 = 1;
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 120; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r7 = r7.p;
              r8 = r7[3];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 120:
              handler = 446;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 139:
              handler = 446;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 148:
              handler = 446;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 418; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r15 = r12.p;
              r10 = r15[3];
              r9 = r10.request;
              r13 = r15[3];
              r8 = r13.base;
              r7 = r12.p.p;
              r11 = r7[0];
              r7 = r7[1];
              r16 = r7[2];
              r16 = Reflect.apply(r11, r14, [r16]);
              r18 = r16.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r14, [r7]);
              r7 = r7.PATH;
              r17 = r7.fork;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r16 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r16, r7, [r18, r17]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r17 = r15[3];
              r16 = r17.headers;
              r13 = r12[0];
              r12 = true;
              r12 = Reflect.apply(r16, r17, [r12, r13]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null};
              r16 = r15[0];
              r11.sessionId = r16;
              r15 = r15[1];
              if (r15 === r14) { block = 364; continue; }
              r14 = {atSeq: null, increaseTitle: true};
              r14.atSeq = r15;
              block = 366; continue;
            case 364:
              handler = 446;
              r14 = {};
            case 366:
              handler = 446;
              r20 = r11;
              r19 = r14;
              r14 = H.spread(r20, r19);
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
            case 418:
              handler = 446;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 437:
              handler = 446;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 446:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 457:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 480; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 480:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 492:
              handler = -1;
              throw r0;
            case 494:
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

  // F38332 · ?anon_0_
  function make38332(env) {
    return H.capture(function fn38332() {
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
              if (r0 === r4) { block = 452; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 415; continue; }
              handler = 404;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 148; continue; }
              r5 = 1;
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 120; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 120:
              handler = 404;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 139:
              handler = 404;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 148:
              handler = 404;
              r5 = 1;
              if (r3 === r5) { block = 395; continue; }
              if (r3 === r4) { block = 376; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r13 = r11.p;
              r10 = r13[0];
              r9 = r10.request;
              r14 = r13[0];
              r8 = r14.base;
              r7 = r11.p.p;
              r12 = r7[0];
              r7 = r7[1];
              r16 = r7[2];
              r16 = Reflect.apply(r12, r15, [r16]);
              r17 = r16.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r15, [r7]);
              r7 = r7.PATH;
              r16 = r7.new;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r14, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r16 = r13[0];
              r15 = r16.headers;
              r14 = r11[6];
              r13 = true;
              r13 = Reflect.apply(r15, r16, [r13, r14]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[5];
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
            case 376:
              handler = 404;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 395:
              handler = 404;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 404:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 415:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 438; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 438:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 450:
              handler = -1;
              throw r0;
            case 452:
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

  // F38333 · ?anon_0_
  function make38333(env) {
    return H.capture(function fn38333() {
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
              if (r0 === r4) { block = 519; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 482; continue; }
              handler = 471;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 471;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 471;
              r5 = 1;
              if (r3 === r5) { block = 462; continue; }
              if (r3 === r4) { block = 443; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[1];
              r9 = H.pilot.codeexControlRequest;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.stop;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null};
              r14 = r14[0];
              r11.sessionId = r14;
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
            case 443:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 462:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 471:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 482:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 505; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 505:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 517:
              handler = -1;
              throw r0;
            case 519:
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

  // F38334 · ?anon_0_
  function make38334(env) {
    return H.capture(function fn38334() {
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
              if (r0 === r4) { block = 570; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 533; continue; }
              handler = 522;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 218; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 522;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 522;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 522;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r8 = r8.p;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 522;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 522;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 218:
              handler = 522;
              r5 = 1;
              if (r3 === r5) { block = 513; continue; }
              if (r3 === r4) { block = 494; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r12 = r14.p;
              r10 = r12[0];
              r9 = r10.request;
              r13 = r12[0];
              r8 = r13.base;
              r7 = r14.p.p;
              r11 = r7[0];
              r7 = r7[1];
              r16 = r7[2];
              r16 = Reflect.apply(r11, r15, [r16]);
              r17 = r16.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r15, [r7]);
              r7 = r7.PATH;
              r16 = r7.workspaceArchiveSession;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r16 = r12[0];
              r13 = r16.headers;
              r12 = r14[2];
              r15 = true;
              r12 = Reflect.apply(r13, r16, [r15, r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null};
              r16 = r14[0];
              r11.sessionId = r16;
              r14 = r14[1];
              r14 = r14.stopActivity;
              if (r14 === r15) { block = 432; continue; }
              r14 = {};
              block = 442; continue;
            case 432:
              handler = 522;
              r14 = {stopActivity: true};
            case 442:
              handler = 522;
              r19 = r11;
              r18 = r14;
              r14 = H.spread(r19, r18);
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
            case 494:
              handler = 522;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 513:
              handler = 522;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 522:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 533:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 568; continue; }
              if (r3 === r4) { block = 556; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 556:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 568:
              handler = -1;
              throw r0;
            case 570:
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

  // F38335 · ?anon_0_
  function make38335(env) {
    return H.capture(function fn38335() {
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
              if (r0 === r4) { block = 532; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 495; continue; }
              handler = 484;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 218; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 484;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 484;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 484;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r8 = r8.p;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 484;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 484;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 218:
              handler = 484;
              r5 = 1;
              if (r3 === r5) { block = 475; continue; }
              if (r3 === r4) { block = 456; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r14 = r12.p;
              r10 = r14[1];
              r9 = r10.request;
              r13 = r14[1];
              r8 = r13.base;
              r7 = r12.p.p;
              r11 = r7[0];
              r7 = r7[1];
              r16 = r7[2];
              r16 = Reflect.apply(r11, r15, [r16]);
              r17 = r16.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r15, [r7]);
              r7 = r7.PATH;
              r16 = r7.workspaceUnarchiveSession;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r16 = r14[1];
              r15 = r16.headers;
              r13 = r12[0];
              r12 = true;
              r12 = Reflect.apply(r15, r16, [r12, r13]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null};
              r14 = r14[0];
              r11.sessionId = r14;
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
            case 456:
              handler = 484;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 475:
              handler = 484;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 484:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 495:
              handler = -1;
              r5 = 1;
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

  // F38336 · ?anon_0_
  function make38336(env) {
    return H.capture(function fn38336() {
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
              if (r0 === r4) { block = 547; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 510; continue; }
              handler = 499;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 218; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 499;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r8 = r8.p;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 218:
              handler = 499;
              r5 = 1;
              if (r3 === r5) { block = 490; continue; }
              if (r3 === r4) { block = 471; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r16 = void 0;
              r7[0] = r16;
              r12 = r14.p;
              r10 = r12[0];
              r9 = r10.request;
              r13 = r12[0];
              r8 = r13.base;
              r7 = r14.p.p;
              r15 = r7[0];
              r7 = r7[1];
              r11 = r7[2];
              r11 = Reflect.apply(r15, r16, [r11]);
              r17 = r11.API_BASE;
              r11 = r14[1];
              r7 = r7[2];
              r7 = Reflect.apply(r15, r16, [r7]);
              r7 = r7.PATH;
              if (r11) { block = 335; continue; }
              r16 = r7.workspaceUnpinSession;
              block = 341; continue;
            case 335:
              handler = 499;
              r16 = r7.workspacePinSession;
            case 341:
              handler = 499;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r16 = r12[0];
              r15 = r16.headers;
              r13 = r14[2];
              r12 = true;
              r12 = Reflect.apply(r15, r16, [r12, r13]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null};
              r14 = r14[0];
              r11.sessionId = r14;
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
            case 471:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 490:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 499:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 510:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 545; continue; }
              if (r3 === r4) { block = 533; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 533:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 545:
              handler = -1;
              throw r0;
            case 547:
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

  // F38337 · ?anon_0_
  function make38337(env) {
    return H.capture(function fn38337() {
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
              if (r0 === r4) { block = 458; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 421; continue; }
              handler = 410;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 148; continue; }
              r5 = 1;
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 120; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 120:
              handler = 410;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 139:
              handler = 410;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 148:
              handler = 410;
              r5 = 1;
              if (r3 === r5) { block = 401; continue; }
              if (r3 === r4) { block = 382; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r13 = r12.p;
              r10 = r13[0];
              r9 = r10.request;
              r14 = r13[0];
              r8 = r14.base;
              r7 = r12.p.p;
              r11 = r7[0];
              r7 = r7[1];
              r16 = r7[2];
              r16 = Reflect.apply(r11, r15, [r16]);
              r17 = r16.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r15, [r7]);
              r7 = r7.PATH;
              r16 = r7.workspaceClearArchived;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r14, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r13[0];
              r14 = r15.headers;
              r13 = r12[0];
              r12 = true;
              r12 = Reflect.apply(r14, r15, [r12, r13]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {confirm: true};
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
            case 382:
              handler = 410;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 401:
              handler = 410;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 410:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 421:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 456; continue; }
              if (r3 === r4) { block = 444; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 444:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 456:
              handler = -1;
              throw r0;
            case 458:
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

  return make1741(void 0);
};
