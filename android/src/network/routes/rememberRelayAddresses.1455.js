// Metro 1455 · rememberRelayAddresses
module.exports = function(H) {
  // F1456
  function make1456(env) {
    return H.capture(function module1455(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_rememberRelayAddresses = make10254(scope);
      scope[5] = fn_rememberRelayAddresses;
      const fn_normalizeRelayAddress = make10256(void 0);
      scope[6] = fn_normalizeRelayAddress;
      const fn_looksLikeRelayAddress = make10257(void 0);
      scope[7] = fn_looksLikeRelayAddress;
      const fn_normalizeRelayAddressList = make10258(scope);
      scope[8] = fn_normalizeRelayAddressList;
      const fn_relayAddressesWithPrimary = make10261(scope);
      scope[9] = fn_relayAddressesWithPrimary;
      const fn_relayAddressUpdate = make10264(void 0);
      scope[11] = fn_relayAddressUpdate;
      const fn_relayPrepareVerdict = make10267(void 0);
      scope[12] = fn_relayPrepareVerdict;
      scope[13] = make10269(scope);
      const fn_configuredRelayAddresses = make10272(scope);
      scope[15] = fn_configuredRelayAddresses;
      const fn_applyConfiguredRelayAddresses = make10275(scope);
      scope[16] = fn_applyConfiguredRelayAddresses;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_CANDIDATE_ADDRESSES = void 0;
      exports.RELAY_MIGRATE_ADOPT_MS = void 0;
      exports.RELAY_SAVE_SETTLE_MS = void 0;
      exports.RELAY_VERIFY_TIMEOUT_MS = void 0;
      exports.applyConfiguredRelayAddresses = fn_applyConfiguredRelayAddresses;
      exports.applyRelayAddressList = make10266(scope);
      exports.applyReportedRelayAddress = make10276(scope);
      exports.commitRelayAddress = make10268(scope);
      exports.configuredRelayAddresses = fn_configuredRelayAddresses;
      exports.looksLikeRelayAddress = fn_looksLikeRelayAddress;
      exports.mergeAddressCandidates = make10253(scope);
      exports.normalizeRelayAddress = fn_normalizeRelayAddress;
      exports.normalizeRelayAddressList = fn_normalizeRelayAddressList;
      exports.relayAddressUpdate = fn_relayAddressUpdate;
      exports.relayAddressesOf = make10259(scope);
      exports.relayAddressesUpdate = make10265(scope);
      exports.relayAddressesWithPrimary = fn_relayAddressesWithPrimary;
      exports.relayDiscoveryBase = make10274(scope);
      exports.relayHoldAfterSave = make10263(scope);
      exports.relayHoldOf = make10262(void 0);
      exports.relayMigrateRecentAt = make10270(scope);
      exports.relayMigrationTargetKnown = make10255(scope);
      exports.relayMigrationUpdate = make10271(void 0);
      exports.relayPrepareVerdict = fn_relayPrepareVerdict;
      exports.rememberRelayAddresses = fn_rememberRelayAddresses;
      exports.routableRelayAddresses = make10273(scope);
      exports.storedRelayAddressesOf = make10260(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.MAX_CANDIDATE_ADDRESSES = 32;
      scope[3] = 32;
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[4] = value6;
      exports.RELAY_SAVE_SETTLE_MS = 90000;
      scope[10] = 90000;
      exports.RELAY_VERIFY_TIMEOUT_MS = 4000;
      exports.RELAY_MIGRATE_ADOPT_MS = 300000;
      scope[14] = 300000;
      return void 0;
    }, env);
  }

  // F10253 · mergeAddressCandidates
  function make10253(env) {
    return H.capture(function mergeAddressCandidates(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arguments[1];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = [];
      }
      r8 = arguments[2];
      if (!(!(r8 === r2))) {
        r8 = [];
      }
      r5 = env;
      r7 = arg1;
      r4 = r5[8];
      r3 = [];
      r1 = 0;
      r11 = r3;
      r10 = r8;
      r9 = 0;
      r9 = H.append(r11, r10, r9);
      r11 = r3;
      r10 = r7;
      r9 = H.append(r11, r10, r9);
      r11 = r3;
      r10 = r6;
      r0 = H.append(r11, r10, r9);
      r4 = Reflect.apply(r4, r2, [r3]);
      r3 = r4.slice;
      r2 = r5[3];
      r3 = Reflect.apply(r3, r4, [r1, r2]);
      return r3;
    }, env);
  }

  // F10254 · rememberRelayAddresses
  function make10254(env) {
    return H.capture(function rememberRelayAddresses(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r2 = r3[8];
              r0 = void 0;
              r1 = arg1;
              r4 = Reflect.apply(r2, r0, [r1]);
              r1 = r4;
              r2 = H.begin(r1);
            case 23:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r5 = r3[4];
              r4 = r5.add;
              r4 = Reflect.apply(r4, r5, [r6]);
              block = 23; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F10255 · relayMigrationTargetKnown
  function make10255(env) {
    return H.capture(function relayMigrationTargetKnown(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg2;
      r5 = "";
      r6 = r5;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
        r3 = r4.replace;
        r2 = new RegExp("\\/+$", "");
        r6 = Reflect.apply(r3, r4, [r2, r5]);
      }
      if (!(r6)) {
        r0 = false;
        return r0;
      }
      r2 = env;
      r5 = arg1;
      r4 = r2[5];
      r3 = r2[15];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r5]);
      r1 = Reflect.apply(r4, r0, [r3]);
      r7 = r5.connectedRelayUrl;
      r3 = [];
      r3[0] = r7;
      r7 = r5.baseUrl;
      r3[1] = r7;
      r5 = r5.relayBaseUrl;
      r3[2] = r5;
      r1 = Reflect.apply(r4, r0, [r3]);
      r4 = r2[4];
      r3 = r4.has;
      r3 = Reflect.apply(r3, r4, [r6]);
      if (!(r3)) {
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.noteDiagnosticError;
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r2 = "relay migration target ignored (not a known candidate): ";
        r9 = Reflect.apply(r4, r2, [r6]);
        r4 = void 0;
        r10 = r4;
        r2 = Reflect.construct(r5, [r9]);
        r2 = H.isObject(r2) ? r2 : r4;
        r2 = Reflect.apply(r3, r0, [r2]);
        r0 = false;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F10256 · normalizeRelayAddress
  function make10256(env) {
    return H.capture(function normalizeRelayAddress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (!(!(typeof r1 === "string"))) {
        r0 = r1.trim;
        r3 = Reflect.apply(r0, r1, []);
        r2 = r3.replace;
        r1 = "";
        r0 = new RegExp("\\/+$", "");
        r0 = Reflect.apply(r2, r3, [r0, r1]);
        return r0;
      }
      r0 = "";
      return r0;
    }, env);
  }

  // F10257 · looksLikeRelayAddress
  function make10257(env) {
    return H.capture(function looksLikeRelayAddress(arg1) {
      const value = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F10258 · normalizeRelayAddressList
  function make10258(env) {
    return H.capture(function normalizeRelayAddressList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r6 = arg1;
              r3 = void 0;
              r4 = void 0;
              r0 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r1 = Reflect.apply(r0, r1, [r6]);
              r0 = [];
              if (r1) { block = 37; continue; }
              return r0;
            case 37:
              handler = -1;
              r1 = r6;
              r2 = H.begin(r1);
            case 43:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 129; continue; }
              handler = 122;
              r6 = r5[6];
              r6 = Reflect.apply(r6, r3, [r7]);
              r4 = r6;
              if (!r6) { block = 87; continue; }
              r7 = r5[7];
              r6 = r4;
              r6 = Reflect.apply(r7, r3, [r6]);
              if (r6) { block = 89; continue; }
            case 87:
              handler = 122;
              block = 43; continue;
            case 89:
              handler = 122;
              r7 = r0.includes;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
              if (r6) { block = 120; continue; }
              r7 = r0.push;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
              block = 43; continue;
            case 120:
              handler = 122;
              block = 43; continue;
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

  // F10259 · relayAddressesOf
  function make10259(env) {
    return H.capture(function relayAddressesOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = env;
            r3 = r1[8];
            r1 = r2.relayUrls;
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r3 = r1.length;
            if (r3) { block = 135; continue; }
            r3 = r2.relayBaseUrl;
            r6 = "";
            r4 = r6;
            if (!(typeof r3 === "string")) { block = 86; continue; }
            r2 = r3.trim;
            r5 = Reflect.apply(r2, r3, []);
            r3 = r5.replace;
            r2 = new RegExp("\\/+$", "");
            r4 = Reflect.apply(r3, r5, [r2, r6]);
          case 86:
            if (!r4) { block = 116; continue; }
            r3 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
            r2 = r3.test;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 122; continue; }
          case 116:
            r2 = [];
            block = 133; continue;
          case 122:
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 133:
            return r2;
          case 135:
            return r1;
        }
      }
    }, env);
  }

  // F10260 · storedRelayAddressesOf
  function make10260(env) {
    return H.capture(function storedRelayAddressesOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = env;
            r3 = r1[8];
            r1 = r2.relayUrls;
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            r3 = r1.length;
            if (r3) { block = 136; continue; }
            r3 = r2.relayBaseUrl;
            r6 = "";
            r4 = r6;
            if (!(typeof r3 === "string")) { block = 86; continue; }
            r2 = r3.trim;
            r5 = Reflect.apply(r2, r3, []);
            r3 = r5.replace;
            r2 = new RegExp("\\/+$", "");
            r4 = Reflect.apply(r3, r5, [r2, r6]);
          case 86:
            if (!r4) { block = 116; continue; }
            r3 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
            r2 = r3.test;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 122; continue; }
          case 116:
            r2 = [];
            block = 133; continue;
          case 122:
            r3 = [];
            r3[0] = r4;
            r2 = r3;
          case 133:
            r1 = r2;
          case 136:
            return r1;
        }
      }
    }, env);
  }

  // F10261 · relayAddressesWithPrimary
  function make10261(env) {
    return H.capture(function relayAddressesWithPrimary(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg2;
            r6 = "";
            r7 = r6;
            if (!(typeof r4 === "string")) { block = 52; continue; }
            r3 = r4.trim;
            r5 = Reflect.apply(r3, r4, []);
            r4 = r5.replace;
            r3 = new RegExp("\\/+$", "");
            r7 = Reflect.apply(r4, r5, [r3, r6]);
          case 52:
            r5 = env;
            r3 = H.scope(null);
            r6 = arg1;
            r3[0] = r7;
            if (!r7) { block = 98; continue; }
            r8 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
            r4 = r8.test;
            r4 = Reflect.apply(r4, r8, [r7]);
            if (r4) { block = 111; continue; }
          case 98:
            r4 = r5[8];
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, [r6]);
            return r4;
          case 111:
            r4 = r5[8];
            r2 = void 0;
            r8 = Reflect.apply(r4, r2, [r6]);
            r6 = r8.filter;
            r3 = make22554(r3);
            r10 = Reflect.apply(r6, r8, [r3]);
            r6 = [];
            r6[0] = r7;
            r9 = 1;
            r11 = r6;
            r0 = H.append(r11, r10, r9);
            r3 = [];
            r0 = 0;
            r10 = [];
            r11 = r3;
            r9 = 0;
            r9 = H.append(r11, r10, r9);
            r11 = r3;
            r10 = r6;
            r9 = H.append(r11, r10, r9);
            r10 = [];
            r11 = r3;
            r1 = H.append(r11, r10, r9);
            r4 = Reflect.apply(r4, r2, [r3]);
            r3 = r4.slice;
            r2 = r5[3];
            r3 = Reflect.apply(r3, r4, [r0, r2]);
            return r3;
        }
      }
    }, env);
  }

  // F10262 · relayHoldOf
  function make10262(env) {
    return H.capture(function relayHoldOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arguments[1];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r1 = Reflect.apply(r2, r3, []);
      }
      r4 = arg1;
      r5 = r4.relayHoldAddress;
      r7 = "";
      r3 = r7;
      if (!(!(typeof r5 === "string"))) {
        r2 = r5.trim;
        r6 = Reflect.apply(r2, r5, []);
        r5 = r6.replace;
        r2 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r5, r6, [r2, r7]);
      }
      r5 = r4.relayHoldUntil;
      r2 = 0;
      if (!(!(typeof r5 === "number"))) {
        r2 = r4.relayHoldUntil;
      }
      if (r3) {
        if (!(r2 <= r1)) {
          r1 = {address: null, until: null};
          r1.address = r3;
          r1.until = r2;
          return r1;
        }
      }
      return r0;
    }, env);
  }

  // F10263 · relayHoldAfterSave
  function make10263(env) {
    return H.capture(function relayHoldAfterSave(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = globalThis;
        r3 = H.globalValue("Date");
        r1 = r3.now;
        r2 = Reflect.apply(r1, r3, []);
      }
      r3 = arg1;
      r6 = "";
      r4 = r6;
      if (!(!(typeof r3 === "string"))) {
        r1 = r3.trim;
        r5 = Reflect.apply(r1, r3, []);
        r3 = r5.replace;
        r1 = new RegExp("\\/+$", "");
        r4 = Reflect.apply(r3, r5, [r1, r6]);
      }
      if (!(r4)) {
        return r0;
      }
      r3 = env;
      r1 = {address: null, until: null};
      r1.address = r4;
      r0 = r3[10];
      r2 = r2 + r0;
      r1.until = r2;
      return r1;
    }, env);
  }

  // F10264 · relayAddressUpdate
  function make10264(env) {
    return H.capture(function relayAddressUpdate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arguments[3];
            r0 = void 0;
            if (!(r4 === r0)) { block = 26; continue; }
            r1 = globalThis;
            r2 = H.globalValue("Date");
            r1 = r2.now;
            r4 = Reflect.apply(r1, r2, []);
          case 26:
            r3 = arg1;
            r6 = "";
            r1 = r6;
            if (!(typeof r3 === "string")) { block = 78; continue; }
            r2 = r3.trim;
            r5 = Reflect.apply(r2, r3, []);
            r3 = r5.replace;
            r2 = new RegExp("\\/+$", "");
            r1 = Reflect.apply(r3, r5, [r2, r6]);
          case 78:
            if (!r1) { block = 108; continue; }
            r3 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
            r2 = r3.test;
            r2 = Reflect.apply(r2, r3, [r1]);
            if (r2) { block = 112; continue; }
          case 108:
            r0 = null;
            return r0;
          case 112:
            r2 = arg3;
            if (!r2) { block = 183; continue; }
            r3 = r2.until;
            if (!(r3 > r4)) { block = 183; continue; }
            r4 = r2.address;
            r2 = r6;
            if (!(typeof r4 === "string")) { block = 179; continue; }
            r3 = r4.trim;
            r5 = Reflect.apply(r3, r4, []);
            r4 = r5.replace;
            r3 = new RegExp("\\/+$", "");
            r2 = Reflect.apply(r4, r5, [r3, r6]);
          case 179:
            if (!(r1 === r2)) { block = 241; continue; }
          case 183:
            r4 = arg2;
            r2 = r6;
            if (!(typeof r4 === "string")) { block = 231; continue; }
            r3 = r4.trim;
            r5 = Reflect.apply(r3, r4, []);
            r4 = r5.replace;
            r3 = new RegExp("\\/+$", "");
            r2 = Reflect.apply(r4, r5, [r3, r6]);
          case 231:
            if (r1 === r2) { block = 237; continue; }
            return r1;
          case 237:
            r0 = null;
            return r0;
          case 241:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F10265 · relayAddressesUpdate
  function make10265(env) {
    return H.capture(function relayAddressesUpdate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arguments[3];
            r1 = void 0;
            if (!(r12 === r1)) { block = 26; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r12 = Reflect.apply(r3, r4, []);
          case 26:
            r4 = arg2;
            r3 = null;
            if (!(r4 == r3)) { block = 37; continue; }
            r4 = {};
          case 37:
            r6 = env;
            r7 = r6[8];
            r5 = r4.relayUrls;
            r5 = Reflect.apply(r7, r1, [r5]);
            r8 = r5.length;
            if (r8) { block = 168; continue; }
            r8 = r4.relayBaseUrl;
            r11 = "";
            r9 = r11;
            if (!(typeof r8 === "string")) { block = 118; continue; }
            r4 = r8.trim;
            r10 = Reflect.apply(r4, r8, []);
            r8 = r10.replace;
            r4 = new RegExp("\\/+$", "");
            r9 = Reflect.apply(r8, r10, [r4, r11]);
          case 118:
            if (!r9) { block = 148; continue; }
            r8 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
            r4 = r8.test;
            r4 = Reflect.apply(r4, r8, [r9]);
            if (r4) { block = 154; continue; }
          case 148:
            r4 = [];
            block = 165; continue;
          case 154:
            r8 = [];
            r8[0] = r9;
            r4 = r8;
          case 165:
            r5 = r4;
          case 168:
            r8 = r5[0];
            if (!(r8 == r3)) { block = 180; continue; }
            r8 = "";
          case 180:
            r10 = arg1;
            r2 = r10 == r3;
            r4 = void 0;
            if (r2) { block = 198; continue; }
            r4 = r10.relayUrls;
          case 198:
            r4 = Reflect.apply(r7, r1, [r4]);
            r2 = r10 == r3;
            r11 = void 0;
            if (r2) { block = 218; continue; }
            r11 = r10.relayUrl;
          case 218:
            r14 = "";
            r9 = r14;
            if (!(typeof r11 === "string")) { block = 267; continue; }
            r7 = r11.trim;
            r13 = Reflect.apply(r7, r11, []);
            r11 = r13.replace;
            r7 = new RegExp("\\/+$", "");
            r9 = Reflect.apply(r11, r13, [r7, r14]);
          case 267:
            r11 = r4[0];
            if (!(r11 == r3)) { block = 317; continue; }
            r7 = r14;
            if (!r9) { block = 314; continue; }
            r15 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
            r13 = r15.test;
            r13 = Reflect.apply(r13, r15, [r9]);
            r7 = r14;
            if (!r13) { block = 314; continue; }
            r7 = r9;
          case 314:
            r11 = r7;
          case 317:
            r2 = r10 == r3;
            r7 = void 0;
            if (r2) { block = 334; continue; }
            r7 = r10.remoteEnabled;
          case 334:
            r2 = true;
            r7 = r7 === r2;
            if (!r7) { block = 376; continue; }
            r13 = globalThis;
            r15 = H.globalValue("Array");
            r14 = r15.isArray;
            r2 = r10 == r3;
            r13 = void 0;
            if (r2) { block = 371; continue; }
            r13 = r10.relayUrls;
          case 371:
            r7 = Reflect.apply(r14, r15, [r13]);
          case 376:
            if (!r7) { block = 396; continue; }
            r10 = r10.relayUrls;
            r10 = r10.length;
            r0 = 0;
            r7 = r10 === r0;
          case 396:
            r10 = arg3;
            if (r11) { block = 444; continue; }
            if (r7) { block = 407; continue; }
            return r3;
          case 407:
            if (!r10) { block = 420; continue; }
            r7 = r10.until;
            if (r7 > r12) { block = 442; continue; }
          case 420:
            r7 = r5.length;
            r0 = 0;
            r2 = r7 > r0;
            r7 = null;
            if (!r2) { block = 440; continue; }
            r7 = [];
          case 440:
            return r7;
          case 442:
            return r3;
          case 444:
            r7 = r6[11];
            r21 = void 0;
            r20 = r11;
            r19 = r8;
            r18 = r10;
            r17 = r12;
            r7 = Reflect.apply(r7, r21, [r20, r19, r18, r17]);
            if (!(r7 == r3)) { block = 473; continue; }
            r7 = r8;
          case 473:
            if (r7) { block = 478; continue; }
            return r3;
          case 478:
            r6 = r6[9];
            r8 = r4.length;
            if (r8) { block = 501; continue; }
            r8 = [];
            r8[0] = r9;
            r4 = r8;
          case 501:
            r4 = Reflect.apply(r6, r1, [r4, r7]);
            r6 = r4.length;
            if (r6) { block = 517; continue; }
            return r3;
          case 517:
            r6 = H.scope(null);
            r6[0] = r5;
            r7 = r4.length;
            r5 = r5.length;
            r5 = r7 === r5;
            if (!r5) { block = 560; continue; }
            r7 = r4.every;
            r6 = make22555(r6);
            r5 = Reflect.apply(r7, r4, [r6]);
          case 560:
            r3 = null;
            if (r5) { block = 568; continue; }
            r3 = r4;
          case 568:
            return r3;
        }
      }
    }, env);
  }

  // F10266 · applyRelayAddressList
  function make10266(env) {
    return H.capture(function applyRelayAddressList(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = env;
      r5 = arg1;
      r6 = r7[8];
      r4 = [];
      r1 = 0;
      r10 = [];
      r11 = r4;
      r9 = 0;
      r9 = H.append(r11, r10, r9);
      r10 = arg2;
      r11 = r4;
      r9 = H.append(r11, r10, r9);
      r10 = [];
      r11 = r4;
      r0 = H.append(r11, r10, r9);
      r3 = void 0;
      r6 = Reflect.apply(r6, r3, [r4]);
      r4 = r6.slice;
      r2 = r7[3];
      r4 = Reflect.apply(r4, r6, [r1, r2]);
      r6 = r4.length;
      if (!(r6)) {
        r6 = "relayBaseUrl";
        r2 = delete r5[r6];
        r6 = "relayUrls";
        r2 = delete r5[r6];
      } else {
        r6 = r4[0];
        r5.relayBaseUrl = r6;
        r5.relayUrls = r4;
      }
      return r3;
    }, env);
  }

  // F10267 · relayPrepareVerdict
  function make10267(env) {
    return H.capture(function relayPrepareVerdict(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r2 = r1.verified;
          r0 = true;
          if (!(!(r2 === r0))) {
            r3 = r1.target;
            r5 = "";
            r2 = r5;
            if (!(!(typeof r3 === "string"))) {
              r1 = r3.trim;
              r4 = Reflect.apply(r1, r3, []);
              r3 = r4.replace;
              r1 = new RegExp("\\/+$", "");
              r2 = Reflect.apply(r3, r4, [r1, r5]);
            }
            r3 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
            r1 = r3.test;
            r1 = Reflect.apply(r1, r3, [r2]);
            if (!(r1)) {
              r1 = {mode: "unverified"};
              return r1;
            }
            r1 = {mode: "two-phase", target: null};
            r1.target = r2;
            return r1;
          }
          r1 = {mode: "unverified"};
          return r1;
        }
      }
      r1 = {mode: "unverified"};
      return r1;
    }, env);
  }

  // F10268 · commitRelayAddress
  function make10268(env) {
    return H.capture(function commitRelayAddress(arg1) {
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

  // F10269 · _commitRelayAddress
  function make10269(env) {
    return H.capture(function _commitRelayAddress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22556(r4);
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

  // F10270 · relayMigrateRecentAt
  function make10270(env) {
    return H.capture(function relayMigrateRecentAt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arguments[1];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r2 = globalThis;
        r4 = H.globalValue("Date");
        r2 = r4.now;
        r3 = Reflect.apply(r2, r4, []);
      }
      r4 = arg1;
      r5 = r4.relayMigratedAt;
      r0 = 0;
      r2 = 0;
      if (!(!(typeof r5 === "number"))) {
        r2 = r4.relayMigratedAt;
      }
      if (!(r2 <= r0)) {
        r4 = env;
        r3 = r3 - r2;
        r1 = r4[14];
        if (!(r3 >= r1)) {
          return r2;
        }
      }
      return r0;
    }, env);
  }

  // F10271 · relayMigrationUpdate
  function make10271(env) {
    return H.capture(function relayMigrationUpdate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = arguments[2];
      r9 = void 0;
      if (!(!(r2 === r9))) {
        r2 = 0;
      }
      r3 = arguments[3];
      if (!(!(r3 === r9))) {
        r4 = globalThis;
        r5 = H.globalValue("Date");
        r4 = r5.now;
        r3 = Reflect.apply(r4, r5, []);
      }
      r5 = arg1;
      r8 = "";
      r4 = r8;
      if (r5) {
        r4 = r8;
        if (!(!(typeof r5 === "object"))) {
          r7 = r5.error;
          r6 = void 0;
          if (r7) {
            r7 = r5.error;
            r6 = void 0;
            if (!(!(typeof r7 === "object"))) {
              r6 = r5.error;
            }
          }
          r7 = r5.code;
          if (!(typeof r7 === "string")) {
            r1 = null;
            r1 = r6 == r1;
            r7 = void 0;
            if (!(r1)) {
              r7 = r6.code;
            }
            r10 = r8;
            if (!(!(typeof r7 === "string"))) {
              r10 = r6.code;
            }
          } else {
            r10 = r5.code;
          }
          r7 = "migrated";
          r4 = r8;
          if (!(!(r10 === r7))) {
            r7 = r5.to;
            if (!(typeof r7 === "string")) {
              r1 = null;
              r1 = r6 == r1;
              r9 = void 0;
              if (!(r1)) {
                r9 = r6.to;
              }
              r7 = r8;
              if (!(!(typeof r9 === "string"))) {
                r7 = r6.to;
              }
            } else {
              r7 = r5.to;
            }
            r5 = r8;
            if (!(!(typeof r7 === "string"))) {
              r6 = r7.trim;
              r9 = Reflect.apply(r6, r7, []);
              r7 = r9.replace;
              r6 = new RegExp("\\/+$", "");
              r5 = Reflect.apply(r7, r9, [r6, r8]);
            }
            r7 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
            r6 = r7.test;
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r5;
            r5 = r8;
            if (r7) {
              r9 = new RegExp("^https:\\/\\/", "i");
              r7 = r9.test;
              r7 = Reflect.apply(r7, r9, [r6]);
              r5 = r8;
              if (r7) {
                r5 = r6;
              }
            }
            r4 = r5;
          }
        }
      }
      if (!(r4)) {
        r1 = null;
        return r1;
      }
      r0 = 0;
      if (!(r2 > r0)) {
        r6 = arg2;
        r2 = r8;
        if (!(!(typeof r6 === "string"))) {
          r5 = r6.trim;
          r7 = Reflect.apply(r5, r6, []);
          r6 = r7.replace;
          r5 = new RegExp("\\/+$", "");
          r2 = Reflect.apply(r6, r7, [r5, r8]);
        }
        if (!(r4 === r2)) {
          r2 = {address: null, at: null};
          r2.address = r4;
          r2.at = r3;
          return r2;
        }
        r1 = null;
        return r1;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F10272 · configuredRelayAddresses
  function make10272(env) {
    return H.capture(function configuredRelayAddresses(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r7 = r3.relayConfiguredUrls;
            r2 = null;
            if (!(r7 == r2)) { block = 19; continue; }
            r7 = [];
          case 19:
            r5 = env;
            r4 = r5[8];
            r6 = r3.relayUrls;
            r2 = void 0;
            r6 = Reflect.apply(r4, r2, [r6]);
            r8 = r6.length;
            if (r8) { block = 152; continue; }
            r8 = r3.relayBaseUrl;
            r11 = "";
            r9 = r11;
            if (!(typeof r8 === "string")) { block = 102; continue; }
            r3 = r8.trim;
            r10 = Reflect.apply(r3, r8, []);
            r8 = r10.replace;
            r3 = new RegExp("\\/+$", "");
            r9 = Reflect.apply(r8, r10, [r3, r11]);
          case 102:
            if (!r9) { block = 132; continue; }
            r8 = new RegExp("^https?:\\/\\/[^/\\s]+", "i");
            r3 = r8.test;
            r3 = Reflect.apply(r3, r8, [r9]);
            if (r3) { block = 138; continue; }
          case 132:
            r3 = [];
            block = 149; continue;
          case 138:
            r8 = [];
            r8[0] = r9;
            r3 = r8;
          case 149:
            r6 = r3;
          case 152:
            r3 = [];
            r1 = 0;
            r13 = [];
            r14 = r3;
            r12 = 0;
            r12 = H.append(r14, r13, r12);
            r14 = r3;
            r13 = r7;
            r12 = H.append(r14, r13, r12);
            r14 = r3;
            r13 = r6;
            r0 = H.append(r14, r13, r12);
            r4 = Reflect.apply(r4, r2, [r3]);
            r3 = r4.slice;
            r2 = r5[3];
            r3 = Reflect.apply(r3, r4, [r1, r2]);
            return r3;
        }
      }
    }, env);
  }

  // F10273 · routableRelayAddresses
  function make10273(env) {
    return H.capture(function routableRelayAddresses(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (r4) { block = 12; continue; }
            r1 = [];
            return r1;
          case 12:
            r1 = r4.connectedRelayUrl;
            r0 = null;
            if (r1 === r0) { block = 166; continue; }
            r1 = env;
            r5 = r1[8];
            r3 = r4.connectedRelayUrl;
            r2 = [];
            r2[0] = r3;
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r2]);
            r3 = r2[0];
            r1 = r1[15];
            r2 = Reflect.apply(r1, r0, [r4]);
            r6 = r4.baseUrl;
            r1 = [];
            r1[0] = r6;
            r1 = Reflect.apply(r5, r0, [r1]);
            r6 = r1[0];
            if (!r6) { block = 134; continue; }
            r1 = r2.includes;
            r5 = Reflect.apply(r1, r2, [r6]);
            r1 = r6;
            if (r5) { block = 138; continue; }
            r5 = r2.length;
            if (r5) { block = 134; continue; }
            r5 = r4.connectionChannel;
            r4 = "relay";
            r1 = r6;
            if (r5 === r4) { block = 138; continue; }
          case 134:
            r1 = r2[0];
          case 138:
            if (r3) { block = 144; continue; }
            r3 = r1;
          case 144:
            if (r3) { block = 153; continue; }
            r1 = [];
            block = 164; continue;
          case 153:
            r2 = [];
            r2[0] = r3;
            r1 = r2;
          case 164:
            return r1;
          case 166:
            r1 = [];
            return r1;
        }
      }
    }, env);
  }

  // F10274 · relayDiscoveryBase
  function make10274(env) {
    return H.capture(function relayDiscoveryBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (r5) { block = 12; continue; }
            r4 = "";
            return r4;
          case 12:
            r6 = env;
            if (r5) { block = 27; continue; }
            r4 = [];
            block = 185; continue;
          case 27:
            r7 = r5.connectedRelayUrl;
            r1 = null;
            if (r7 === r1) { block = 181; continue; }
            r10 = r6[8];
            r8 = r5.connectedRelayUrl;
            r7 = [];
            r7[0] = r8;
            r1 = void 0;
            r7 = Reflect.apply(r10, r1, [r7]);
            r9 = r7[0];
            r7 = r6[15];
            r8 = Reflect.apply(r7, r1, [r5]);
            r11 = r5.baseUrl;
            r7 = [];
            r7[0] = r11;
            r7 = Reflect.apply(r10, r1, [r7]);
            r12 = r7[0];
            if (!r12) { block = 146; continue; }
            r7 = r8.includes;
            r10 = Reflect.apply(r7, r8, [r12]);
            r7 = r12;
            if (r10) { block = 150; continue; }
            r10 = r8.length;
            if (r10) { block = 146; continue; }
            r11 = r5.connectionChannel;
            r10 = "relay";
            r7 = r12;
            if (r11 === r10) { block = 150; continue; }
          case 146:
            r7 = r8[0];
          case 150:
            if (r9) { block = 156; continue; }
            r9 = r7;
          case 156:
            if (r9) { block = 165; continue; }
            r7 = [];
            block = 176; continue;
          case 165:
            r8 = [];
            r8[0] = r9;
            r7 = r8;
          case 176:
            r4 = r7;
            block = 185; continue;
          case 181:
            r4 = [];
          case 185:
            r4 = r4[0];
            if (r4) { block = 371; continue; }
            r7 = r6[15];
            r2 = void 0;
            r8 = Reflect.apply(r7, r2, [r5]);
            r7 = r6[8];
            r9 = r5.baseUrl;
            r6 = [];
            r6[0] = r9;
            r6 = Reflect.apply(r7, r2, [r6]);
            r10 = r6[0];
            r6 = "";
            r9 = r6;
            if (!r10) { block = 286; continue; }
            r11 = r8.includes;
            r11 = Reflect.apply(r11, r8, [r10]);
            if (r11) { block = 283; continue; }
            r11 = r8.length;
            r9 = r6;
            if (r11) { block = 286; continue; }
            r12 = r5.connectionChannel;
            r11 = "relay";
            r9 = r6;
            if (!(r12 === r11)) { block = 286; continue; }
          case 283:
            r9 = r10;
          case 286:
            r10 = r5.relayConfiguredUrls;
            r1 = null;
            r3 = r10 == r1;
            r11 = void 0;
            if (r3) { block = 308; continue; }
            r11 = r10.length;
          case 308:
            r10 = r9;
            if (!r11) { block = 318; continue; }
            r10 = r8[0];
          case 318:
            r11 = r5.connectedRelayUrl;
            r5 = [];
            r5[0] = r11;
            r5[1] = r10;
            r5[2] = r9;
            r13 = 3;
            r15 = r5;
            r14 = r8;
            r0 = H.append(r15, r14, r13);
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5[0];
            if (!(r5 == r1)) { block = 369; continue; }
            r5 = r6;
          case 369:
            return r5;
          case 371:
            return r4;
        }
      }
    }, env);
  }

  // F10275 · applyConfiguredRelayAddresses
  function make10275(env) {
    return H.capture(function applyConfiguredRelayAddresses(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = env;
      r8 = arg2;
      r6 = r9[5];
      r2 = null;
      r5 = r8;
      if (!(!(r8 == r2))) {
        r5 = [];
      }
      r3 = void 0;
      r4 = Reflect.apply(r6, r3, [r5]);
      if (!(!(r8 == r2))) {
        r8 = [];
      }
      r6 = arg1;
      r7 = r9[8];
      r5 = [];
      r1 = 0;
      r12 = [];
      r13 = r5;
      r11 = 0;
      r11 = H.append(r13, r12, r11);
      r13 = r5;
      r12 = r8;
      r11 = H.append(r13, r12, r11);
      r12 = [];
      r13 = r5;
      r0 = H.append(r13, r12, r11);
      r8 = Reflect.apply(r7, r3, [r5]);
      r5 = r8.slice;
      r2 = r9[3];
      r8 = Reflect.apply(r5, r8, [r1, r2]);
      r6.relayConfiguredUrls = r8;
      r5 = [];
      r12 = [];
      r13 = r5;
      r11 = 0;
      r11 = H.append(r13, r12, r11);
      r13 = r5;
      r12 = r8;
      r11 = H.append(r13, r12, r11);
      r12 = [];
      r13 = r5;
      r0 = H.append(r13, r12, r11);
      r7 = Reflect.apply(r7, r3, [r5]);
      r5 = r7.slice;
      r5 = Reflect.apply(r5, r7, [r1, r2]);
      r7 = r5.length;
      if (!(r7)) {
        r7 = "relayBaseUrl";
        r2 = delete r6[r7];
        r7 = "relayUrls";
        r2 = delete r6[r7];
      } else {
        r7 = r5[0];
        r6.relayBaseUrl = r7;
        r6.relayUrls = r5;
      }
      return r3;
    }, env);
  }

  // F10276 · applyReportedRelayAddress
  function make10276(env) {
    return H.capture(function applyReportedRelayAddress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg2;
            r6 = arg1;
            r8 = void 0;
            r9 = H.pilot.codeexRelayNote;
            r5 = Reflect.apply(r9, r8, [r6, r8, r7]);
            r7 = arg2;
            if (!r7) { block = 375; continue; }
            r5 = r7.relayDeclared;
            r4 = false;
            if (r5 === r4) { block = 375; continue; }
            r5 = r7.relayUrl;
            r2 = void 0;
            if (!(r5 === r2)) { block = 86; continue; }
            r5 = globalThis;
            r8 = H.globalValue("Array");
            r6 = r8.isArray;
            r5 = r7.relayUrls;
            r5 = Reflect.apply(r6, r8, [r5]);
            if (!r5) { block = 375; continue; }
          case 86:
            r11 = env;
            r6 = r11[5];
            r8 = r7.relayUrl;
            r5 = [];
            r5[0] = r8;
            r10 = r11[8];
            r8 = r7.relayUrls;
            r16 = Reflect.apply(r10, r2, [r8]);
            r0 = 1;
            r17 = r5;
            r15 = r0;
            r1 = H.append(r17, r16, r15);
            r3 = Reflect.apply(r6, r2, [r5]);
            r6 = r7.relayUrl;
            r5 = [];
            r5[0] = r6;
            r5 = Reflect.apply(r10, r2, [r5]);
            r5 = r5[0];
            r6 = r7.relayUrl;
            if (!(r6 === r2)) { block = 198; continue; }
            r6 = r7.relayUrls;
            r6 = Reflect.apply(r10, r2, [r6]);
            r6 = r6[0];
            r3 = null;
            if (!(r6 == r3)) { block = 196; continue; }
            r6 = null;
          case 196:
            block = 212; continue;
          case 198:
            r3 = null;
            r8 = r5;
            if (!(r8 == r3)) { block = 209; continue; }
            r8 = null;
          case 209:
            r6 = r8;
          case 212:
            r8 = r7.relayUrl;
            if (!r8) { block = 226; continue; }
            if (r5) { block = 226; continue; }
            return r4;
          case 226:
            r9 = arg1;
            r5 = r9.connectedRelayUrl;
            r9.connectedRelayUrl = r6;
            if (!r6) { block = 369; continue; }
            r8 = r11[16];
            r13 = [];
            r13[0] = r6;
            r7 = r7.relayUrls;
            r16 = Reflect.apply(r10, r2, [r7]);
            r17 = r13;
            r15 = r0;
            r0 = H.append(r17, r16, r15);
            r7 = r11[15];
            r12 = Reflect.apply(r7, r2, [r9]);
            r14 = [];
            r14[0] = r6;
            if (!(r12 === r2)) { block = 305; continue; }
            r12 = [];
          case 305:
            r7 = [];
            r0 = 0;
            r17 = r7;
            r16 = r14;
            r15 = 0;
            r15 = H.append(r17, r16, r15);
            r17 = r7;
            r16 = r13;
            r15 = H.append(r17, r16, r15);
            r17 = r7;
            r16 = r12;
            r1 = H.append(r17, r16, r15);
            r10 = Reflect.apply(r10, r2, [r7]);
            r7 = r10.slice;
            r4 = r11[3];
            r7 = Reflect.apply(r7, r10, [r0, r4]);
            r2 = Reflect.apply(r8, r2, [r9, r7]);
          case 369:
            r2 = r5 !== r6;
            return r2;
          case 375:
            r2 = false;
            return r2;
        }
      }
    }, env);
  }

  // F22554
  function make22554(env) {
    return H.capture(function fn22554(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F22555
  function make22555(env) {
    return H.capture(function fn22555(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F22556
  function make22556(env) {
    return H.capture(function fn22556(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31683(scope));
    }, env);
  }

  // F31683 · ?anon_0_
  function make31683(env) {
    return H.capture(function fn31683(arg1) {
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
              if (r0 === r4) { block = 631; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 594; continue; }
              handler = 583;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 472; continue; }
              r5 = 1;
              if (r5 === r7) { block = 294; continue; }
              if (r4 === r7) { block = 155; continue; }
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 127; continue; }
              r7 = r1[1];
              r8 = {ok: true, mode: "two-phase", target: null};
              r7 = r7[2];
              r7 = r7.target;
              r8.target = r7;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 127:
              handler = 583;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 146:
              handler = 583;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 155:
              handler = 583;
              if (r3 === r5) { block = 285; continue; }
              if (r3 === r4) { block = 266; continue; }
              r7 = r1[1];
              if (r0) { block = 215; continue; }
              r9 = {ok: false, step: "healthz", target: null};
              r8 = r7[2];
              r8 = r8.target;
              r9.target = r8;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 215:
              handler = 583;
              r9 = r7[0];
              r8 = r9.commit;
              r7 = r7[2];
              r7 = r7.target;
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 266:
              handler = 583;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 285:
              handler = 583;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 294:
              handler = 583;
              if (r3 === r5) { block = 463; continue; }
              if (r3 === r4) { block = 444; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r10 = r8[12];
              r9 = r7[1];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r7[2] = r8;
              r7 = r7[2];
              r8 = r7.mode;
              r7 = "unverified";
              if (r8 === r7) { block = 415; continue; }
              r7 = r1[1];
              r9 = r7[0];
              r8 = r9.healthz;
              r7 = r7[2];
              r7 = r7.target;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 415:
              handler = 583;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {ok: false, step: "unverified"};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 444:
              handler = 583;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 463:
              handler = 583;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 472:
              handler = 583;
              r5 = 1;
              if (r3 === r5) { block = 574; continue; }
              if (r3 === r4) { block = 555; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r7 = void 0;
              r9[1] = r7;
              r9[2] = r7;
              r7 = r8.prepare;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 555:
              handler = 583;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 574:
              handler = 583;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 583:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 594:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 629; continue; }
              if (r3 === r4) { block = 617; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 617:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 629:
              handler = -1;
              throw r0;
            case 631:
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

  return make1456(void 0);
};
