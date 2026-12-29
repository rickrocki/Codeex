// Metro 505 · NativeOutboxUnavailable
module.exports = function(H) {
  // F506
  function make506(env) {
    return H.capture(function module505(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make5699(scope);
      scope[6] = make5700(scope);
      scope[7] = make5702(void 0);
      scope[8] = make5705(scope);
      scope[9] = make5706(scope);
      scope[10] = make5707(scope);
      scope[11] = make5711(void 0);
      scope[12] = make5713(scope);
      scope[13] = make5715(void 0);
      scope[14] = make5717(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NATIVE_OUTBOX_EVENTS = void 0;
      exports.NativeOutboxUnavailable = void 0;
      exports.appendNativeOutboxEntry = make5708(scope);
      exports.canNativeOutbox = make5701(scope);
      exports.canNativeOutboxAttachments = make5703(scope);
      exports.clearNativeOutbox = make5719(scope);
      exports.getNativeOutboxState = make5716(scope);
      exports.nativeOutboxAttachmentsUnsupported = make5704(scope);
      exports.outboxEntryFromNative = make5710(void 0);
      exports.readNativeOutboxEntries = make5712(scope);
      exports.retryNativeOutbox = make5718(scope);
      exports.settleNativeOutboxLease = make5709(scope);
      exports.subscribeNativeOutboxSignal = make5720(scope);
      exports.syncNativeOutbox = make5714(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {signal: "dsh.outbox.signal"};
      exports.NATIVE_OUTBOX_EVENTS = value5;
      scope[3] = value5;
      const global_Error = H.globalValue("Error");
      const value6 = H.derived(make5721(scope), global_Error);
      scope[15] = value6;
      scope[4] = value6;
      exports.NativeOutboxUnavailable = value6;
      return void 0;
    }, env);
  }

  // F5699 · rn
  function make5699(env) {
    return H.capture(function rn() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      return value(value3);
    }, env);
  }

  // F5700 · _module
  function make5700(env) {
    return H.capture(function _module() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r1 = void 0;
              handler = 55;
              r2 = env;
              r2 = r2[5];
              r2 = Reflect.apply(r2, r0, []);
              r2 = r2.NativeModules;
              r2 = r2.DSHOutbox;
              r1 = r2;
              if (!r2) { block = 53; continue; }
              r2 = r1;
              r2 = r2.sync;
              if (!(typeof r2 === "function")) { block = 53; continue; }
              handler = -1;
              return r1;
            case 53:
              handler = -1;
              return r0;
            case 55:
              handler = -1;
              r1 = caught;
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

  // F5701 · canNativeOutbox
  function make5701(env) {
    return H.capture(function canNativeOutbox() {
      const value = env[6];
      const value2 = value();
      return value2 !== void 0;
    }, env);
  }

  // F5702 · attachmentsCapabilityOf
  function make5702(env) {
    return H.capture(function attachmentsCapabilityOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r1 = void 0;
              r3 = void 0;
              if (r0) { block = 12; continue; }
              return r1;
            case 12:
              handler = -1;
              r2 = r0.supportsAttachments;
              if (typeof r2 === "boolean") { block = 84; continue; }
              handler = 80;
              r2 = r0.getConstants;
              r5 = null;
              r6 = r2 == r5;
              r4 = void 0;
              if (r6) { block = 62; continue; }
              r2 = Reflect.apply(r2, r0, []);
              r5 = r2 == r5;
              r4 = void 0;
              if (r5) { block = 62; continue; }
              r4 = r2.supportsAttachments;
            case 62:
              handler = 80;
              r3 = r4;
              r2 = void 0;
              if (!(typeof r4 === "boolean")) { block = 78; continue; }
              r2 = r3;
            case 78:
              handler = -1;
              return r2;
            case 80:
              handler = -1;
              r2 = caught;
              return r1;
            case 84:
              handler = -1;
              r0 = r0.supportsAttachments;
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

  // F5703 · canNativeOutboxAttachments
  function make5703(env) {
    return H.capture(function canNativeOutboxAttachments() {
      const value = env[7];
      const value2 = env[6];
      const value3 = value2();
      const value4 = value(value3);
      return value4 === true;
    }, env);
  }

  // F5704 · nativeOutboxAttachmentsUnsupported
  function make5704(env) {
    return H.capture(function nativeOutboxAttachmentsUnsupported() {
      const value = env[7];
      const value2 = env[6];
      const value3 = value2();
      const value4 = value(value3);
      return value4 === false;
    }, env);
  }

  // F5705 · monitorTargets
  function make5705(env) {
    return H.capture(function monitorTargets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r1 = void 0;
              handler = 80;
              r0 = env;
              r2 = r0[0];
              r0 = r0[1];
              r0 = r0[3];
              r2 = Reflect.apply(r2, r3, [r0]);
              r0 = r2.getNativeTaskMonitorConfigs;
              r4 = null;
              r4 = r0 == r4;
              r3 = void 0;
              if (r4) { block = 45; continue; }
              r3 = Reflect.apply(r0, r2, []);
            case 45:
              handler = 80;
              r1 = r3;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r0 = Reflect.apply(r0, r2, [r3]);
              if (r0) { block = 75; continue; }
              r0 = [];
              block = 78; continue;
            case 75:
              handler = 80;
              r0 = r1;
            case 78:
              handler = -1;
              return r0;
            case 80:
              handler = -1;
              r0 = caught;
              r0 = [];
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

  // F5706 · nativeScopeOf
  function make5706(env) {
    return H.capture(function nativeScopeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              handler = 53;
              r1 = env;
              r3 = r1[0];
              r1 = r1[1];
              r2 = r1[3];
              r1 = void 0;
              r3 = Reflect.apply(r3, r1, [r2]);
              r2 = r3.nativeTaskScopeOf;
              r4 = null;
              r4 = r2 == r4;
              if (r4) { block = 45; continue; }
              r1 = Reflect.apply(r2, r3, [r0]);
            case 45:
              handler = 53;
              if (r1) { block = 51; continue; }
              r1 = r0;
            case 51:
              handler = -1;
              return r1;
            case 53:
              handler = -1;
              r1 = caught;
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

  // F5707 · toNativeEntry
  function make5707(env) {
    return H.capture(function toNativeEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r2 = {id: null, scope: null, sessionId: null};
      r3 = r5.clientMessageId;
      r2.id = r3;
      r3 = env;
      r4 = r3[9];
      r3 = r5.deviceId;
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r2.scope = r3;
      r3 = r5.sessionId;
      r2.sessionId = r3;
      r3 = r5.subagentParentId;
      if (!(r3)) {
        r3 = {};
      } else {
        r4 = {subagentParentId: null};
        r6 = r5.subagentParentId;
        r4.subagentParentId = r6;
        r3 = r4;
      }
      r9 = r2;
      r8 = r3;
      r3 = H.spread(r9, r8);
      r3 = r5.text;
      H.own(r2, "text", r3);
      r3 = r5.mode;
      if (!(r3)) {
        r3 = {};
      } else {
        r4 = {mode: null};
        r6 = r5.mode;
        r4.mode = r6;
        r3 = r4;
      }
      r9 = r2;
      r8 = r3;
      r3 = H.spread(r9, r8);
      r3 = r5.seq;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {seq: null};
        r6 = r5.seq;
        r4.seq = r6;
        r3 = r4;
      }
      r9 = r2;
      r8 = r3;
      r3 = H.spread(r9, r8);
      r3 = r5.localSeq;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {localSeq: null};
        r6 = r5.localSeq;
        r4.localSeq = r6;
        r3 = r4;
      }
      r9 = r2;
      r8 = r3;
      r3 = H.spread(r9, r8);
      r3 = r5.modelSelection;
      if (!(r3)) {
        r3 = {};
      } else {
        r4 = {modelSelection: null};
        r6 = r5.modelSelection;
        r4.modelSelection = r6;
        r3 = r4;
      }
      r9 = r2;
      r8 = r3;
      r3 = H.spread(r9, r8);
      r3 = r5.createdAt;
      H.own(r2, "createdAt", r3);
      r3 = r5.attempts;
      H.own(r2, "attempts", r3);
      r3 = r5.nextAt;
      H.own(r2, "nextAt", r3);
      r3 = r5.state;
      H.own(r2, "state", r3);
      r3 = r5.inflightSince;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {inflightSince: null};
        r6 = r5.inflightSince;
        r4.inflightSince = r6;
        r3 = r4;
      }
      r9 = r2;
      r8 = r3;
      r3 = H.spread(r9, r8);
      r3 = r5.lastError;
      if (!(r3)) {
        r3 = {};
      } else {
        r4 = {lastError: null};
        r6 = r5.lastError;
        r4.lastError = r6;
        r3 = r4;
      }
      r9 = r2;
      r8 = r3;
      r3 = H.spread(r9, r8);
      r3 = r5.attachments;
      r3 = r3.length;
      r0 = 0;
      if (!(r3 > r0)) {
        r3 = {};
      } else {
        r4 = {attachments: null};
        r7 = r5.attachments;
        r6 = r7.map;
        r5 = make20181(r1);
        r5 = Reflect.apply(r6, r7, [r5]);
        r4.attachments = r5;
        r3 = r4;
      }
      r9 = r2;
      r8 = r3;
      r3 = H.spread(r9, r8);
      return r2;
    }, env);
  }

  // F5708 · appendNativeOutboxEntry
  function make5708(env) {
    return H.capture(function appendNativeOutboxEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arguments[1];
              r0 = void 0;
              if (!(r2 === r0)) { block = 26; continue; }
              r1 = globalThis;
              r3 = H.globalValue("Date");
              r1 = r3.now;
              r2 = Reflect.apply(r1, r3, []);
            case 26:
              handler = -1;
              r1 = env;
              r3 = r1[6];
              r3 = Reflect.apply(r3, r0, []);
              r5 = null;
              r6 = r3 == r5;
              r4 = void 0;
              if (r6) { block = 54; continue; }
              r4 = r3.appendEntry;
            case 54:
              handler = -1;
              if (!(typeof r4 === "function")) { block = 379; continue; }
              r7 = arg1;
              r6 = {clientMessageId: null, deviceId: null, sessionId: null, text: null, attachments: null};
              r4 = r7.clientMessageId;
              r6.clientMessageId = r4;
              r4 = r7.deviceId;
              r6.deviceId = r4;
              r4 = r7.sessionId;
              r6.sessionId = r4;
              r4 = r7.text;
              r6.text = r4;
              r4 = r7.attachments;
              if (!(r4 == r5)) { block = 126; continue; }
              r4 = [];
            case 126:
              handler = -1;
              r6.attachments = r4;
              r4 = r7.mode;
              if (r4) { block = 142; continue; }
              r4 = {};
              block = 160; continue;
            case 142:
              handler = -1;
              r5 = {mode: null};
              r8 = r7.mode;
              r5.mode = r8;
              r4 = r5;
            case 160:
              handler = -1;
              r10 = r6;
              r9 = r4;
              r4 = H.spread(r10, r9);
              r4 = r7.subagentParentId;
              if (r4) { block = 183; continue; }
              r4 = {};
              block = 202; continue;
            case 183:
              handler = -1;
              r5 = {subagentParentId: null};
              r8 = r7.subagentParentId;
              r5.subagentParentId = r8;
              r4 = r5;
            case 202:
              handler = -1;
              r10 = r6;
              r9 = r4;
              r4 = H.spread(r10, r9);
              r4 = r7.modelSelection;
              if (r4) { block = 225; continue; }
              r4 = {};
              block = 244; continue;
            case 225:
              handler = -1;
              r5 = {modelSelection: null};
              r8 = r7.modelSelection;
              r5.modelSelection = r8;
              r4 = r5;
            case 244:
              handler = -1;
              r10 = r6;
              r9 = r4;
              r4 = H.spread(r10, r9);
              r4 = r7.seq;
              if (typeof r4 === "number") { block = 271; continue; }
              r4 = {};
              block = 289; continue;
            case 271:
              handler = -1;
              r5 = {seq: null};
              r7 = r7.seq;
              r5.seq = r7;
              r4 = r5;
            case 289:
              handler = -1;
              r10 = r6;
              r9 = r4;
              r4 = H.spread(r10, r9);
              H.own(r6, "createdAt", r2);
              r4 = 0;
              H.own(r6, "attempts", r4);
              H.own(r6, "nextAt", r2);
              r4 = "waiting";
              H.own(r6, "state", r4);
              H.own(r6, "inflightSince", r2);
              handler = 375;
              r2 = r3.appendEntry;
              r4 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.stringify;
              r1 = r1[10];
              r1 = Reflect.apply(r1, r0, [r6]);
              r1 = Reflect.apply(r4, r5, [r1]);
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 377; continue;
            case 375:
              handler = -1;
              r1 = caught;
            case 377:
              handler = -1;
              return r0;
            case 379:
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

  // F5709 · settleNativeOutboxLease
  function make5709(env) {
    return H.capture(function settleNativeOutboxLease(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[6];
              r0 = void 0;
              r3 = Reflect.apply(r1, r0, []);
              r1 = null;
              r2 = r3 == r1;
              r1 = void 0;
              if (r2) { block = 30; continue; }
              r1 = r3.settleLease;
            case 30:
              handler = -1;
              if (!(typeof r1 === "function")) { block = 58; continue; }
              handler = 54;
              r2 = arg1;
              r1 = r3.settleLease;
              r1 = Reflect.apply(r1, r3, [r2]);
              block = 56; continue;
            case 54:
              handler = -1;
              r1 = caught;
            case 56:
              handler = -1;
              return r0;
            case 58:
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

  // F5710 · outboxEntryFromNative
  function make5710(env) {
    return H.capture(function outboxEntryFromNative(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arguments[1];
            r1 = void 0;
            if (!(r7 === r1)) { block = 26; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r7 = Reflect.apply(r3, r4, []);
          case 26:
            r6 = arg1;
            r3 = {clientMessageId: null, deviceId: null, sessionId: null, text: null, attachments: null};
            r4 = r6.id;
            r3.clientMessageId = r4;
            r4 = r6.scope;
            r3.deviceId = r4;
            r4 = r6.sessionId;
            r3.sessionId = r4;
            r4 = r6.text;
            r3.text = r4;
            r8 = r6.attachments;
            r2 = null;
            if (!(r8 == r2)) { block = 92; continue; }
            r8 = [];
          case 92:
            r5 = r8.map;
            r4 = make20182(r1);
            r4 = Reflect.apply(r5, r8, [r4]);
            r3.attachments = r4;
            r5 = r6.mode;
            r4 = "queue";
            if (r5 === r4) { block = 141; continue; }
            r5 = r6.mode;
            r4 = "steer";
            if (r5 === r4) { block = 141; continue; }
            r4 = {};
            block = 159; continue;
          case 141:
            r5 = {mode: null};
            r8 = r6.mode;
            r5.mode = r8;
            r4 = r5;
          case 159:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r4 = r6.subagentParentId;
            if (r4) { block = 182; continue; }
            r4 = {};
            block = 201; continue;
          case 182:
            r5 = {subagentParentId: null};
            r8 = r6.subagentParentId;
            r5.subagentParentId = r8;
            r4 = r5;
          case 201:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r4 = r6.modelSelection;
            if (r4) { block = 224; continue; }
            r4 = {};
            block = 243; continue;
          case 224:
            r5 = {modelSelection: null};
            r8 = r6.modelSelection;
            r5.modelSelection = r8;
            r4 = r5;
          case 243:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r4 = r6.seq;
            if (typeof r4 === "number") { block = 270; continue; }
            r4 = {};
            block = 288; continue;
          case 270:
            r5 = {seq: null};
            r8 = r6.seq;
            r5.seq = r8;
            r4 = r5;
          case 288:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r4 = r6.localSeq;
            if (typeof r4 === "number") { block = 316; continue; }
            r4 = {};
            block = 335; continue;
          case 316:
            r5 = {localSeq: null};
            r8 = r6.localSeq;
            r5.localSeq = r8;
            r4 = r5;
          case 335:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r4 = r6.inflightSince;
            if (typeof r4 === "number") { block = 363; continue; }
            r4 = {};
            block = 382; continue;
          case 363:
            r5 = {inflightSince: null};
            r8 = r6.inflightSince;
            r5.inflightSince = r8;
            r4 = r5;
          case 382:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r5 = r6.createdAt;
            r4 = r7;
            if (!(typeof r5 === "number")) { block = 445; continue; }
            r5 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r5 = r6.createdAt;
            r5 = Reflect.apply(r8, r9, [r5]);
            r4 = r7;
            if (!r5) { block = 445; continue; }
            r4 = r6.createdAt;
          case 445:
            H.own(r3, "createdAt", r4);
            r5 = r6.attempts;
            r4 = 0;
            if (!(typeof r5 === "number")) { block = 502; continue; }
            r5 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r5 = r6.attempts;
            r5 = Reflect.apply(r8, r9, [r5]);
            r4 = 0;
            if (!r5) { block = 502; continue; }
            r4 = r6.attempts;
          case 502:
            H.own(r3, "attempts", r4);
            r5 = r6.nextAt;
            r4 = r7;
            if (!(typeof r5 === "number")) { block = 561; continue; }
            r5 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r5 = r6.nextAt;
            r5 = Reflect.apply(r8, r9, [r5]);
            r4 = r7;
            if (!r5) { block = 561; continue; }
            r4 = r6.nextAt;
          case 561:
            H.own(r3, "nextAt", r4);
            r7 = r6.state;
            r4 = "waiting";
            r5 = "blocked";
            if (!(r7 === r5)) { block = 587; continue; }
            r4 = r5;
          case 587:
            H.own(r3, "state", r4);
            r4 = r6.lastError;
            if (r4) { block = 606; continue; }
            r4 = {};
            block = 625; continue;
          case 606:
            r5 = {lastError: null};
            r6 = r6.lastError;
            r5.lastError = r6;
            r4 = r5;
          case 625:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            return r3;
        }
      }
    }, env);
  }

  // F5711 · parseReadEntries
  function make5711(env) {
    return H.capture(function parseReadEntries(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r3 = void 0;
              r5 = void 0;
              r4 = void 0;
              r1 = r6;
              if (!(typeof r6 === "string")) { block = 38; continue; }
              handler = 239;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r0 = r2.parse;
              r1 = Reflect.apply(r0, r2, [r6]);
            case 38:
              handler = -1;
              r2 = globalThis;
              r7 = H.globalValue("Array");
              r6 = r7.isArray;
              r0 = r1;
              r6 = Reflect.apply(r6, r7, [r0]);
              r0 = r1;
              if (r6) { block = 119; continue; }
              if (!r0) { block = 106; continue; }
              r6 = r1;
              if (!(typeof r6 === "object")) { block = 106; continue; }
              r7 = H.globalValue("Array");
              r6 = r7.isArray;
              r2 = r1;
              r2 = r2.entries;
              r2 = Reflect.apply(r6, r7, [r2]);
              if (r2) { block = 112; continue; }
            case 106:
              handler = -1;
              r6 = [];
              block = 117; continue;
            case 112:
              handler = -1;
              r6 = r1.entries;
            case 117:
              handler = -1;
              block = 122; continue;
            case 119:
              handler = -1;
              r6 = r0;
            case 122:
              handler = -1;
              r0 = [];
              r1 = r6;
              r2 = H.begin(r1);
            case 132:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r3) { block = 237; continue; }
              handler = 230;
              r5 = r6;
              if (!r6) { block = 228; continue; }
              r6 = r5;
              if (!(typeof r6 === "object")) { block = 228; continue; }
              r6 = r5;
              r4 = r6;
              r6 = r6.id;
              if (!(typeof r6 === "string")) { block = 226; continue; }
              r6 = r4;
              r6 = r6.id;
              if (!r6) { block = 226; continue; }
              r6 = r4;
              r6 = r6.text;
              if (!(typeof r6 === "string")) { block = 224; continue; }
              r7 = r0.push;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
              block = 132; continue;
            case 224:
              handler = 230;
              block = 132; continue;
            case 226:
              handler = 230;
              block = 132; continue;
            case 228:
              handler = 230;
              block = 132; continue;
            case 230:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 237:
              handler = -1;
              return r0;
            case 239:
              handler = -1;
              r0 = caught;
              r0 = [];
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

  // F5712 · readNativeOutboxEntries
  function make5712(env) {
    return H.capture(function readNativeOutboxEntries() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F5713 · _readNativeOutboxEntries
  function make5713(env) {
    return H.capture(function _readNativeOutboxEntries() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20183(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F5714 · syncNativeOutbox
  function make5714(env) {
    return H.capture(function syncNativeOutbox(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = r2[6];
              r0 = void 0;
              r3 = Reflect.apply(r1, r0, []);
              if (r3) { block = 18; continue; }
              return r0;
            case 18:
              handler = -1;
              r1 = arg2;
              r4 = null;
              if (!(r1 == r4)) { block = 35; continue; }
              r4 = r2[8];
              r1 = Reflect.apply(r4, r0, []);
            case 35:
              handler = -1;
              r5 = r1.length;
              r4 = 0;
              if (r5 === r4) { block = 137; continue; }
              r7 = arg1;
              r5 = {targets: null, outbox: null};
              r5.targets = r1;
              r1 = {entries: null};
              r6 = r7.filter;
              r4 = make20184(r0);
              r6 = Reflect.apply(r6, r7, [r4]);
              r4 = r6.map;
              r2 = r2[10];
              r2 = Reflect.apply(r4, r6, [r2]);
              r1.entries = r2;
              r5.outbox = r1;
              handler = 133;
              r2 = r3.sync;
              r1 = globalThis;
              r4 = H.globalValue("JSON");
              r1 = r4.stringify;
              r1 = Reflect.apply(r1, r4, [r5]);
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 135; continue;
            case 133:
              handler = -1;
              r1 = caught;
            case 135:
              handler = -1;
              return r0;
            case 137:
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

  // F5715 · parseState
  function make5715(env) {
    return H.capture(function parseState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r7 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r2 = r3;
              if (!(typeof r3 === "string")) { block = 40; continue; }
              handler = 483;
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r2 = Reflect.apply(r0, r1, [r3]);
            case 40:
              handler = -1;
              r6 = globalThis;
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r0 = r2;
              r1 = Reflect.apply(r1, r3, [r0]);
              r0 = r2;
              if (r1) { block = 121; continue; }
              if (!r0) { block = 108; continue; }
              r1 = r2;
              if (!(typeof r1 === "object")) { block = 108; continue; }
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r1 = r2;
              r1 = r1.entries;
              r1 = Reflect.apply(r3, r4, [r1]);
              if (r1) { block = 114; continue; }
            case 108:
              handler = -1;
              r1 = [];
              block = 119; continue;
            case 114:
              handler = -1;
              r1 = r2.entries;
            case 119:
              handler = -1;
              block = 124; continue;
            case 121:
              handler = -1;
              r1 = r0;
            case 124:
              handler = -1;
              r0 = [];
              r5 = r1;
              r2 = H.begin(r5);
              r3 = "waiting";
              r1 = "";
            case 142:
              handler = -1;
              r11 = r5;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r7) { block = 481; continue; }
              handler = 474;
              r10 = r11;
              if (!r11) { block = 469; continue; }
              r11 = r10;
              if (!(typeof r11 === "object")) { block = 469; continue; }
              r11 = r10;
              r9 = r11;
              r12 = r11.id;
              r11 = r1;
              if (!(typeof r12 === "string")) { block = 209; continue; }
              r12 = r9;
              r11 = r12.id;
            case 209:
              handler = 474;
              r8 = r11;
              if (r11) { block = 217; continue; }
              block = 142; continue;
            case 217:
              handler = 474;
              r12 = r0.push;
              r11 = {id: null, state: null, attempts: null, nextAt: null};
              r13 = r8;
              r11.id = r13;
              r13 = r9;
              r14 = r13.state;
              r13 = r3;
              if (!(typeof r14 === "string")) { block = 266; continue; }
              r14 = r9;
              r13 = r14.state;
            case 266:
              handler = 474;
              r11.state = r13;
              r13 = r9;
              r14 = r13.attempts;
              r13 = 0;
              if (!(typeof r14 === "number")) { block = 328; continue; }
              r16 = H.globalValue("Number");
              r15 = r16.isFinite;
              r14 = r9;
              r14 = r14.attempts;
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = 0;
              if (!r14) { block = 328; continue; }
              r14 = r9;
              r13 = r14.attempts;
            case 328:
              handler = 474;
              r11.attempts = r13;
              r13 = r9;
              r14 = r13.nextAt;
              r13 = 0;
              if (!(typeof r14 === "number")) { block = 390; continue; }
              r16 = H.globalValue("Number");
              r15 = r16.isFinite;
              r14 = r9;
              r14 = r14.nextAt;
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = 0;
              if (!r14) { block = 390; continue; }
              r14 = r9;
              r13 = r14.nextAt;
            case 390:
              handler = 474;
              r11.nextAt = r13;
              r13 = r9;
              r13 = r13.lastError;
              if (!(typeof r13 === "string")) { block = 423; continue; }
              r13 = r9;
              r13 = r13.lastError;
              if (r13) { block = 427; continue; }
            case 423:
              handler = 474;
              r13 = {};
              block = 449; continue;
            case 427:
              handler = 474;
              r14 = {lastError: null};
              r15 = r9;
              r15 = r15.lastError;
              r14.lastError = r15;
              r13 = r14;
            case 449:
              handler = 474;
              r18 = r11;
              r17 = r13;
              r13 = H.spread(r18, r17);
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 142; continue;
            case 469:
              handler = 474;
              block = 142; continue;
            case 474:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 481:
              handler = -1;
              return r0;
            case 483:
              handler = -1;
              r0 = caught;
              r0 = [];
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

  // F5716 · getNativeOutboxState
  function make5716(env) {
    return H.capture(function getNativeOutboxState() {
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

  // F5717 · _getNativeOutboxState
  function make5717(env) {
    return H.capture(function _getNativeOutboxState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20185(r4);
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

  // F5718 · retryNativeOutbox
  function make5718(env) {
    return H.capture(function retryNativeOutbox(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[6];
              r0 = void 0;
              r5 = Reflect.apply(r1, r0, []);
              if (r5) { block = 18; continue; }
              return r0;
            case 18:
              handler = 69;
              r4 = arg1;
              r1 = globalThis;
              r3 = H.globalValue("Promise");
              r2 = r3.resolve;
              r1 = r5.retryNow;
              r1 = Reflect.apply(r1, r5, [r4]);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.catch;
              r1 = make20186(r0);
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 71; continue;
            case 69:
              handler = -1;
              r1 = caught;
            case 71:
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

  // F5719 · clearNativeOutbox
  function make5719(env) {
    return H.capture(function clearNativeOutbox() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[6];
              r0 = void 0;
              r4 = Reflect.apply(r1, r0, []);
              if (r4) { block = 18; continue; }
              return r0;
            case 18:
              handler = 63;
              r1 = globalThis;
              r3 = H.globalValue("Promise");
              r2 = r3.resolve;
              r1 = r4.clear;
              r1 = Reflect.apply(r1, r4, []);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.catch;
              r1 = make20187(r0);
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 65; continue;
            case 63:
              handler = -1;
              r1 = caught;
            case 65:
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

  // F5720 · subscribeNativeOutboxSignal
  function make5720(env) {
    return H.capture(function subscribeNativeOutboxSignal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = H.scope(null);
              r0 = arg1;
              r1[0] = r0;
              r3 = r2[6];
              r0 = void 0;
              r5 = Reflect.apply(r3, r0, []);
              if (r5) { block = 36; continue; }
              r3 = make20188(r0);
              return r3;
            case 36:
              handler = 105;
              r3 = r2[5];
              r3 = Reflect.apply(r3, r0, []);
              r3 = r3.NativeEventEmitter;
              r4 = void 0;
              r8 = r4;
              r7 = r5;
              r3 = Reflect.construct(r3, [r7]);
              r5 = H.isObject(r3) ? r3 : r4;
              r4 = r5.addListener;
              r2 = r2[3];
              r3 = r2.signal;
              r2 = make20189(r1);
              r2 = Reflect.apply(r4, r5, [r3, r2]);
              r1[1] = r2;
              handler = -1;
              r1 = make20190(r1);
              return r1;
            case 105:
              handler = -1;
              r1 = caught;
              r0 = make20191(r0);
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

  // F5721 · NativeOutboxUnavailable
  function make5721(env) {
    return H.capture(function NativeOutboxUnavailable() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "native outbox is not available";
      }
      r1 = env;
      r3 = new.target;
      r1 = r1[15];
      r1 = H.proto(r1);
      r2 = void 0;
      r6 = r2;
      r5 = r4;
      r1 = Reflect.construct(r1, [r5], r3);
      r1 = H.isObject(r1) ? r1 : r2;
      r2 = H.EMPTY;
      if (r2 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = "NativeOutboxUnavailable";
      r1.name = r2;
      return r1;
    }, env);
  }

  // F20181
  function make20181(env) {
    return H.capture(function fn20181(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = {mediaType: null};
      r1 = r3.mediaType;
      r0.mediaType = r1;
      r1 = r3.uri;
      if (!(r1)) {
        r1 = {};
      } else {
        r2 = {uri: null};
        r4 = r3.uri;
        r2.uri = r4;
        r1 = r2;
      }
      r6 = r0;
      r5 = r1;
      r1 = H.spread(r6, r5);
      r1 = r3.name;
      if (!(r1)) {
        r1 = {};
      } else {
        r2 = {name: null};
        r3 = r3.name;
        r2.name = r3;
        r1 = r2;
      }
      r6 = r0;
      r5 = r1;
      r1 = H.spread(r6, r5);
      return r0;
    }, env);
  }

  // F20182
  function make20182(env) {
    return H.capture(function fn20182(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r1 = {mediaType: null};
      r3 = r2.mediaType;
      r1.mediaType = r3;
      r3 = r2.uri;
      if (!(r3)) {
        r3 = {};
      } else {
        r4 = {uri: null};
        r5 = r2.uri;
        r4.uri = r5;
        r3 = r4;
      }
      r7 = r1;
      r6 = r3;
      r3 = H.spread(r7, r6);
      r3 = r2.name;
      if (!(r3)) {
        r3 = {};
      } else {
        r4 = {name: null};
        r5 = r2.name;
        r4.name = r5;
        r3 = r4;
      }
      r7 = r1;
      r6 = r3;
      r3 = H.spread(r7, r6);
      r3 = r2.width;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {width: null};
        r5 = r2.width;
        r4.width = r5;
        r3 = r4;
      }
      r7 = r1;
      r6 = r3;
      r3 = H.spread(r7, r6);
      r3 = r2.height;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {height: null};
        r5 = r2.height;
        r4.height = r5;
        r3 = r4;
      }
      r7 = r1;
      r6 = r3;
      r3 = H.spread(r7, r6);
      r3 = r2.takenAt;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {takenAt: null};
        r5 = r2.takenAt;
        r4.takenAt = r5;
        r3 = r4;
      }
      r7 = r1;
      r6 = r3;
      r3 = H.spread(r7, r6);
      r3 = r2.originalWidth;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {originalWidth: null};
        r5 = r2.originalWidth;
        r4.originalWidth = r5;
        r3 = r4;
      }
      r7 = r1;
      r6 = r3;
      r3 = H.spread(r7, r6);
      r3 = r2.originalHeight;
      if (!(typeof r3 === "number")) {
        r3 = {};
      } else {
        r4 = {originalHeight: null};
        r5 = r2.originalHeight;
        r4.originalHeight = r5;
        r3 = r4;
      }
      r7 = r1;
      r6 = r3;
      r3 = H.spread(r7, r6);
      r2 = r2.raw;
      r0 = true;
      if (!(r2 === r0)) {
        r2 = {};
      } else {
        r2 = {raw: true};
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  // F20183
  function make20183(env) {
    return H.capture(function fn20183() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make30778(scope));
    }, env);
  }

  // F20184
  function make20184(env) {
    return H.capture(function fn20184(arg1) {
      const get_state = arg1.state;
      return get_state !== "blocked";
    }, env);
  }

  // F20185
  function make20185(env) {
    return H.capture(function fn20185() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make30779(scope));
    }, env);
  }

  // F20186
  function make20186(env) {
    return H.capture(function fn20186() {
      return void 0;
    }, env);
  }

  // F20187
  function make20187(env) {
    return H.capture(function fn20187() {
      return void 0;
    }, env);
  }

  // F20188
  function make20188(env) {
    return H.capture(function fn20188() {
      return void 0;
    }, env);
  }

  // F20189
  function make20189(env) {
    return H.capture(function fn20189(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r2 = null;
            if (!r5) { block = 181; continue; }
            r2 = null;
            if (!(typeof r5 === "object")) { block = 181; continue; }
            r1 = r5.id;
            r3 = "";
            r4 = r3;
            if (!(typeof r1 === "string")) { block = 46; continue; }
            r4 = r5.id;
          case 46:
            r1 = r5.type;
            if (!(typeof r1 === "string")) { block = 64; continue; }
            r3 = r5.type;
          case 64:
            r2 = null;
            if (!r4) { block = 181; continue; }
            r1 = "sending";
            if (r3 === r1) { block = 111; continue; }
            r1 = "waiting";
            if (r3 === r1) { block = 111; continue; }
            r1 = "accepted";
            if (r3 === r1) { block = 111; continue; }
            r1 = "blocked";
            if (r3 === r1) { block = 111; continue; }
            r1 = "dropped";
            r2 = null;
            if (!(r3 === r1)) { block = 181; continue; }
          case 111:
            r1 = {id: null, type: null};
            r1.id = r4;
            r1.type = r3;
            r3 = r5.error;
            if (!(typeof r3 === "string")) { block = 146; continue; }
            r3 = r5.error;
            if (r3) { block = 150; continue; }
          case 146:
            r3 = {};
            block = 168; continue;
          case 150:
            r4 = {error: null};
            r5 = r5.error;
            r4.error = r5;
            r3 = r4;
          case 168:
            r7 = r1;
            r6 = r3;
            r3 = H.spread(r7, r6);
            r2 = r1;
          case 181:
            if (!r2) { block = 198; continue; }
            r1 = env;
            r1 = r1[0];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
          case 198:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F20190
  function make20190(env) {
    return H.capture(function fn20190() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 19;
              r0 = env;
              r1 = r0[1];
              r0 = r1.remove;
              r0 = Reflect.apply(r0, r1, []);
              block = 21; continue;
            case 19:
              handler = -1;
              r0 = caught;
            case 21:
              handler = -1;
              r0 = void 0;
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

  // F20191
  function make20191(env) {
    return H.capture(function fn20191() {
      return void 0;
    }, env);
  }

  // F30778 · ?anon_0_
  function make30778(env) {
    return H.capture(function fn30778() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 314; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 277; continue; }
              handler = 266;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 125; continue; }
              r5 = 1;
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 97; continue; }
              r7 = r1[0];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r0]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 97:
              handler = 266;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 116:
              handler = 266;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 125:
              handler = 266;
              r8 = 1;
              if (r3 === r8) { block = 257; continue; }
              if (r3 === r4) { block = 238; continue; }
              r5 = env.p;
              r9 = r5[6];
              r7 = void 0;
              r10 = Reflect.apply(r9, r7, []);
              r9 = null;
              r11 = r10 == r9;
              r9 = void 0;
              if (r11) { block = 169; continue; }
              r9 = r10.readEntries;
            case 169:
              handler = 266;
              if (!(typeof r9 === "function")) { block = 222; continue; }
              r9 = r5[11];
              r1[0] = r9;
              r9 = r10.readEntries;
              r9 = Reflect.apply(r9, r10, []);
              r1[1] = r8;
              r2 = r8;
              r1[2] = r8;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 222:
              handler = 266;
              r5 = r5[4];
              r8 = void 0;
              r13 = void 0;
              r5 = Reflect.construct(r5, []);
              throw r5;
            case 238:
              handler = 266;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 257:
              handler = 266;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 266:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 277:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 300; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 300:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 312:
              handler = -1;
              throw r0;
            case 314:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F30779 · ?anon_0_
  function make30779(env) {
    return H.capture(function fn30779() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 291; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 254; continue; }
              handler = 243;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 125; continue; }
              r5 = 1;
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 97; continue; }
              r7 = r1[0];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r0]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 97:
              handler = 243;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 116:
              handler = 243;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 125:
              handler = 243;
              r5 = 1;
              if (r3 === r5) { block = 234; continue; }
              if (r3 === r4) { block = 215; continue; }
              r7 = env.p;
              r8 = r7[6];
              r10 = void 0;
              r8 = Reflect.apply(r8, r10, []);
              if (r8) { block = 168; continue; }
              r9 = r7[4];
              r11 = void 0;
              r13 = void 0;
              r9 = Reflect.construct(r9, []);
              throw r9;
            case 168:
              handler = 243;
              r7 = r7[13];
              r1[0] = r7;
              r7 = r8.getState;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 215:
              handler = 243;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 234:
              handler = 243;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 243:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 254:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 289; continue; }
              if (r3 === r4) { block = 277; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 277:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 289:
              handler = -1;
              throw r0;
            case 291:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  return make506(void 0);
};
