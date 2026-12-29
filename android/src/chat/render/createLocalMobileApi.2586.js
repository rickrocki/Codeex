// Metro 2586 · createLocalMobileApi
module.exports = function(H) {
  // F2587
  function make2587(env) {
    return H.capture(function module2586(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOCAL_MOBILE_DEVICE_ID = void 0;
      exports.LOCAL_MOBILE_INSTANCE_ID = void 0;
      exports.createLocalMobileApi = make17541(scope);
      exports.localDraftKey = make17540(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.LOCAL_MOBILE_INSTANCE_ID = "local";
      scope[3] = "local";
      exports.LOCAL_MOBILE_DEVICE_ID = "local";
      scope[4] = "local";
      const value5 = {mode: "relay", baseUrl: "local://device", instanceId: "local", deviceId: "local", name: "", token: "local", cookie: ""};
      scope[5] = value5;
      return void 0;
    }, env);
  }

  // F17540 · localDraftKey
  function make17540(env) {
    return H.capture(function localDraftKey(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_draftKeyOf = value4.draftKeyOf;
      const value5 = env[3];
      return get_draftKeyOf(value5, arg1);
    }, env);
  }

  // F17541 · createLocalMobileApi
  function make17541(env) {
    return H.capture(function createLocalMobileApi() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arguments[0];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = {};
      }
      r2 = env;
      r3 = r1.identityId;
      if (!(!(r3 === r0))) {
        r3 = r2[4];
      }
      r1 = r2[4];
      if (!(r3 === r1)) {
        r1 = {};
        r5 = r2[5];
        r6 = r1;
        r4 = H.spread(r6, r5);
        H.own(r1, "deviceId", r3);
        r3 = r1;
      } else {
        r3 = r2[5];
      }
      r1 = {session: null, subagents: null, sessionChildren: null, browseDirectory: null, fileReferences: null, sessionReferences: null, agentPresets: null, goalAction: null, fork: null, extensionCards: null, send: null, messages: null, sessionLogExport: null, hostSettings: null, mutateHostSetting: null, stats: null, narration: null, setNarration: null, monitor: null, queueUpdate: null, hostWeb: null, cancelJob: null, sessionStopSummary: null, sessionAttachment: null, sessionAttachmentTarget: null, sessionAttachmentDims: null, sessionFile: null};
      r1.session = r3;
      r3 = make27934(r2);
      r1.subagents = r3;
      r3 = make27935(r2);
      r1.sessionChildren = r3;
      r3 = make27936(r2);
      r1.browseDirectory = r3;
      r3 = make27937(r2);
      r1.fileReferences = r3;
      r3 = make27938(r2);
      r1.sessionReferences = r3;
      r3 = make27939(r2);
      r1.agentPresets = r3;
      r3 = make27940(r2);
      r1.goalAction = r3;
      r3 = make27941(r2);
      r1.fork = r3;
      r3 = make27942(r2);
      r1.extensionCards = r3;
      r3 = make27943(r2);
      r1.send = r3;
      r3 = make27944(r2);
      r1.messages = r3;
      r3 = make27945(r0);
      r1.sessionLogExport = r3;
      r3 = make27946(r2);
      r1.hostSettings = r3;
      r3 = make27947(r2);
      r1.mutateHostSetting = r3;
      r3 = make27948(r2);
      r1.stats = r3;
      r3 = make27949(r2);
      r1.narration = r3;
      r3 = make27950(r2);
      r1.setNarration = r3;
      r3 = make27951(r2);
      r1.monitor = r3;
      r3 = make27952(r2);
      r1.queueUpdate = r3;
      r3 = make27953(r2);
      r1.hostWeb = r3;
      r3 = make27954(r2);
      r1.cancelJob = r3;
      r3 = make27955(r2);
      r1.sessionStopSummary = r3;
      r3 = make27956(r2);
      r1.sessionAttachment = r3;
      r3 = make27957(r0);
      r1.sessionAttachmentTarget = r3;
      r3 = make27958(r2);
      r1.sessionAttachmentDims = r3;
      r2 = make27959(r2);
      r1.sessionFile = r2;
      return r1;
    }, env);
  }

  // F27934 · subagents
  function make27934(env) {
    return H.capture(function subagents() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34555(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27935 · sessionChildren
  function make27935(env) {
    return H.capture(function sessionChildren() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34556(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27936 · browseDirectory
  function make27936(env) {
    return H.capture(function browseDirectory() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34557(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27937 · fileReferences
  function make27937(env) {
    return H.capture(function fileReferences() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34558(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27938 · sessionReferences
  function make27938(env) {
    return H.capture(function sessionReferences() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34559(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27939 · agentPresets
  function make27939(env) {
    return H.capture(function agentPresets() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34560(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27940 · goalAction
  function make27940(env) {
    return H.capture(function goalAction() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34561(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27941 · fork
  function make27941(env) {
    return H.capture(function fork() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34562(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27942 · extensionCards
  function make27942(env) {
    return H.capture(function extensionCards() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34563(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27943 · send
  function make27943(env) {
    return H.capture(function send() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34564(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27944 · messages
  function make27944(env) {
    return H.capture(function messages() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34565(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27945 · sessionLogExport
  function make27945(env) {
    return H.capture(function sessionLogExport() {
      const value = {url: "", headers: null, e2ee: null};
      const value2 = {};
      value.headers = value2;
      return value;
    }, env);
  }

  // F27946 · hostSettings
  function make27946(env) {
    return H.capture(function hostSettings() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34566(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27947 · mutateHostSetting
  function make27947(env) {
    return H.capture(function mutateHostSetting(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[2];
      const get_default = value.default;
      const value2 = make34567(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27948 · stats
  function make27948(env) {
    return H.capture(function stats() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34568(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27949 · narration
  function make27949(env) {
    return H.capture(function narration() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34569(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27950 · setNarration
  function make27950(env) {
    return H.capture(function setNarration() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34570(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27951 · monitor
  function make27951(env) {
    return H.capture(function monitor() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34571(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27952 · queueUpdate
  function make27952(env) {
    return H.capture(function queueUpdate() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34572(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27953 · hostWeb
  function make27953(env) {
    return H.capture(function hostWeb() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34573(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27954 · cancelJob
  function make27954(env) {
    return H.capture(function cancelJob() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34574(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27955 · sessionStopSummary
  function make27955(env) {
    return H.capture(function sessionStopSummary() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34575(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27956 · sessionAttachment
  function make27956(env) {
    return H.capture(function sessionAttachment() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34576(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27957 · sessionAttachmentTarget
  function make27957(env) {
    return H.capture(function sessionAttachmentTarget() {
      const value = {url: "", headers: null, e2ee: null, body: ""};
      const value2 = {};
      value.headers = value2;
      return value;
    }, env);
  }

  // F27958 · sessionAttachmentDims
  function make27958(env) {
    return H.capture(function sessionAttachmentDims() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34577(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F27959 · sessionFile
  function make27959(env) {
    return H.capture(function sessionFile() {
      const value = env[2];
      const get_default = value.default;
      const value2 = make34578(void 0);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F34555
  function make34555(env) {
    return H.capture(function fn34555() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37669(scope));
    }, env);
  }

  // F34556
  function make34556(env) {
    return H.capture(function fn34556() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37670(scope));
    }, env);
  }

  // F34557
  function make34557(env) {
    return H.capture(function fn34557() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37671(scope));
    }, env);
  }

  // F34558
  function make34558(env) {
    return H.capture(function fn34558() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37672(scope));
    }, env);
  }

  // F34559
  function make34559(env) {
    return H.capture(function fn34559() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37673(scope));
    }, env);
  }

  // F34560
  function make34560(env) {
    return H.capture(function fn34560() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37674(scope));
    }, env);
  }

  // F34561
  function make34561(env) {
    return H.capture(function fn34561() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37675(scope));
    }, env);
  }

  // F34562
  function make34562(env) {
    return H.capture(function fn34562() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37676(scope));
    }, env);
  }

  // F34563
  function make34563(env) {
    return H.capture(function fn34563() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37677(scope));
    }, env);
  }

  // F34564
  function make34564(env) {
    return H.capture(function fn34564() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37678(scope));
    }, env);
  }

  // F34565
  function make34565(env) {
    return H.capture(function fn34565() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37679(scope));
    }, env);
  }

  // F34566
  function make34566(env) {
    return H.capture(function fn34566() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37680(scope));
    }, env);
  }

  // F34567
  function make34567(env) {
    return H.capture(function fn34567() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37681(scope));
    }, env);
  }

  // F34568
  function make34568(env) {
    return H.capture(function fn34568() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37682(scope));
    }, env);
  }

  // F34569
  function make34569(env) {
    return H.capture(function fn34569() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37683(scope));
    }, env);
  }

  // F34570
  function make34570(env) {
    return H.capture(function fn34570() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37684(scope));
    }, env);
  }

  // F34571
  function make34571(env) {
    return H.capture(function fn34571() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37685(scope));
    }, env);
  }

  // F34572
  function make34572(env) {
    return H.capture(function fn34572() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37686(scope));
    }, env);
  }

  // F34573
  function make34573(env) {
    return H.capture(function fn34573() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37687(scope));
    }, env);
  }

  // F34574
  function make34574(env) {
    return H.capture(function fn34574() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37688(scope));
    }, env);
  }

  // F34575
  function make34575(env) {
    return H.capture(function fn34575() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37689(scope));
    }, env);
  }

  // F34576
  function make34576(env) {
    return H.capture(function fn34576() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37690(scope));
    }, env);
  }

  // F34577
  function make34577(env) {
    return H.capture(function fn34577() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37691(scope));
    }, env);
  }

  // F34578
  function make34578(env) {
    return H.capture(function fn34578() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37692(scope));
    }, env);
  }

  // F37669 · ?anon_0_
  function make37669(env) {
    return H.capture(function fn37669() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 167; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 130; continue; }
              handler = 119;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 110; continue; }
              if (r3 === r4) { block = 91; continue; }
              r7 = {entries: null, parentAvailable: false};
              r5 = [];
              r7.entries = r5;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 91:
              handler = 119;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 110:
              handler = 119;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 119:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 130:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 153; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 153:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 165:
              handler = -1;
              throw r0;
            case 167:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37670 · ?anon_0_
  function make37670(env) {
    return H.capture(function fn37670() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 153; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 116; continue; }
              handler = 105;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 96; continue; }
              if (r3 === r4) { block = 77; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = [];
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 77:
              handler = 105;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 96:
              handler = 105;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 105:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 116:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 139; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 139:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 151:
              handler = -1;
              throw r0;
            case 153:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37671 · ?anon_0_
  function make37671(env) {
    return H.capture(function fn37671() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 175; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 138; continue; }
              handler = 127;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 99; continue; }
              r7 = {path: "", home: "", crumbs: null, entries: null, truncated: false};
              r5 = [];
              r7.crumbs = r5;
              r5 = [];
              r7.entries = r5;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 99:
              handler = 127;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 118:
              handler = 127;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 127:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 138:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 161; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 161:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 173:
              handler = -1;
              throw r0;
            case 175:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37672 · ?anon_0_
  function make37672(env) {
    return H.capture(function fn37672() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 153; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 116; continue; }
              handler = 105;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 96; continue; }
              if (r3 === r4) { block = 77; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = [];
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 77:
              handler = 105;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 96:
              handler = 105;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 105:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 116:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 139; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 139:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 151:
              handler = -1;
              throw r0;
            case 153:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37673 · ?anon_0_
  function make37673(env) {
    return H.capture(function fn37673() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 153; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 116; continue; }
              handler = 105;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 96; continue; }
              if (r3 === r4) { block = 77; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = [];
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 77:
              handler = 105;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 96:
              handler = 105;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 105:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 116:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 139; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 139:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 151:
              handler = -1;
              throw r0;
            case 153:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37674 · ?anon_0_
  function make37674(env) {
    return H.capture(function fn37674() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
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
              if (r0 === r4) { block = 181; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 144; continue; }
              handler = 133;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 105; continue; }
              r7 = {items: null, revision: "", unchanged: false};
              r5 = {presets: null, authorable: false, hasDocument: false};
              r8 = [];
              r5.presets = r8;
              r7.items = r5;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 105:
              handler = 133;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 124:
              handler = 133;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 133:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 144:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 179; continue; }
              if (r3 === r4) { block = 167; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 167:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 179:
              handler = -1;
              throw r0;
            case 181:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F37675 · ?anon_0_
  function make37675(env) {
    return H.capture(function fn37675() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37676 · ?anon_0_
  function make37676(env) {
    return H.capture(function fn37676() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: "", done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37677 · ?anon_0_
  function make37677(env) {
    return H.capture(function fn37677() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 153; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 116; continue; }
              handler = 105;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 96; continue; }
              if (r3 === r4) { block = 77; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = [];
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 77:
              handler = 105;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 96:
              handler = 105;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 105:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 116:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 139; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 139:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 151:
              handler = -1;
              throw r0;
            case 153:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37678 · ?anon_0_
  function make37678(env) {
    return H.capture(function fn37678() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37679 · ?anon_0_
  function make37679(env) {
    return H.capture(function fn37679() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 167; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 130; continue; }
              handler = 119;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 110; continue; }
              if (r3 === r4) { block = 91; continue; }
              r7 = {items: null, hasMore: false, lastSeq: 0};
              r5 = [];
              r7.items = r5;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 91:
              handler = 119;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 110:
              handler = 119;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 119:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 130:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 153; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 153:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 165:
              handler = -1;
              throw r0;
            case 167:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37680 · ?anon_0_
  function make37680(env) {
    return H.capture(function fn37680() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 167; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 130; continue; }
              handler = 119;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 110; continue; }
              if (r3 === r4) { block = 91; continue; }
              r7 = {writable: false, hasDocument: false, namespaces: null};
              r5 = [];
              r7.namespaces = r5;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 91:
              handler = 119;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 110:
              handler = 119;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 119:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 130:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 153; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 153:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 165:
              handler = -1;
              throw r0;
            case 167:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37681 · ?anon_0_
  function make37681(env) {
    return H.capture(function fn37681() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              r7 = {ns: null, value: null, applies: "live", revision: 0, secrets: null};
              r5 = env.p;
              r5 = r5[0];
              r7.ns = r5;
              r5 = [];
              r7.secrets = r5;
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
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37682 · ?anon_0_
  function make37682(env) {
    return H.capture(function fn37682() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 151; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 114; continue; }
              handler = 103;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 94; continue; }
              if (r3 === r4) { block = 75; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = {};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 75:
              handler = 103;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 94:
              handler = 103;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 103:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 114:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 137; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 137:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 149:
              handler = -1;
              throw r0;
            case 151:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37683 · ?anon_0_
  function make37683(env) {
    return H.capture(function fn37683() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37684 · ?anon_0_
  function make37684(env) {
    return H.capture(function fn37684() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37685 · ?anon_0_
  function make37685(env) {
    return H.capture(function fn37685() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 163; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 126; continue; }
              handler = 115;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 106; continue; }
              if (r3 === r4) { block = 87; continue; }
              r7 = {items: null};
              r5 = [];
              r7.items = r5;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 87:
              handler = 115;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 106:
              handler = 115;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 115:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 126:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 161; continue; }
              if (r3 === r4) { block = 149; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 149:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 161:
              handler = -1;
              throw r0;
            case 163:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37686 · ?anon_0_
  function make37686(env) {
    return H.capture(function fn37686() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37687 · ?anon_0_
  function make37687(env) {
    return H.capture(function fn37687() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 159; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 122; continue; }
              handler = 111;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 102; continue; }
              if (r3 === r4) { block = 83; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = {status: "unavailable", reason: "local-agent"};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 83:
              handler = 111;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 102:
              handler = 111;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 111:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 122:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 157; continue; }
              if (r3 === r4) { block = 145; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 145:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 157:
              handler = -1;
              throw r0;
            case 159:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37688 · ?anon_0_
  function make37688(env) {
    return H.capture(function fn37688() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37689 · ?anon_0_
  function make37689(env) {
    return H.capture(function fn37689() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 163; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 126; continue; }
              handler = 115;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 106; continue; }
              if (r3 === r4) { block = 87; continue; }
              r7 = {did: null};
              r5 = [];
              r7.did = r5;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 87:
              handler = 115;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 106:
              handler = 115;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 115:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 126:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 161; continue; }
              if (r3 === r4) { block = 149; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 149:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 161:
              handler = -1;
              throw r0;
            case 163:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37690 · ?anon_0_
  function make37690(env) {
    return H.capture(function fn37690() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 159; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 122; continue; }
              handler = 111;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 102; continue; }
              if (r3 === r4) { block = 83; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = {mediaType: "", data: ""};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 83:
              handler = 111;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 102:
              handler = 111;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 111:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 122:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 157; continue; }
              if (r3 === r4) { block = 145; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 145:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 157:
              handler = -1;
              throw r0;
            case 159:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37691 · ?anon_0_
  function make37691(env) {
    return H.capture(function fn37691() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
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
              if (r0 === r4) { block = 151; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 114; continue; }
              handler = 103;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 94; continue; }
              if (r3 === r4) { block = 75; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = {};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 75:
              handler = 103;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 94:
              handler = 103;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 103:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 114:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 137; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 137:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 149:
              handler = -1;
              throw r0;
            case 151:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37692 · ?anon_0_
  function make37692(env) {
    return H.capture(function fn37692() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 188; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 151; continue; }
              handler = 140;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 112; continue; }
              r7 = {mediaType: "", bytes: null};
              r5 = globalThis;
              r9 = H.globalValue("Uint8Array");
              r8 = void 0;
              r10 = 0;
              r11 = r8;
              r5 = Reflect.construct(r9, [r10]);
              r5 = H.isObject(r5) ? r5 : r8;
              r7.bytes = r5;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 112:
              handler = 140;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 131:
              handler = 140;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 140:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 151:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 186; continue; }
              if (r3 === r4) { block = 174; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 174:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 186:
              handler = -1;
              throw r0;
            case 188:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2587(void 0);
};
