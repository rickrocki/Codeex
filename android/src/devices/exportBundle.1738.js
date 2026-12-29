// Metro 1738 · exportBundle
module.exports = function(H) {
  // F1739
  function make1739(env) {
    return H.capture(function module1738(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make11939(void 0);
      scope[6] = make11940(scope);
      scope[7] = make11941(scope);
      scope[8] = make11942(scope);
      scope[9] = make11943(void 0);
      scope[10] = make11944(scope);
      scope[11] = make11945(scope);
      scope[12] = make11946(scope);
      scope[13] = make11947(scope);
      scope[14] = make11948(scope);
      scope[15] = make11949(scope);
      scope[16] = make11951(scope);
      scope[17] = make11953(scope);
      scope[18] = make11955(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.exportBundle = make11950(scope);
      exports.importPayload = make11952(scope);
      exports.pollImportAcks = make11954(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = "dsh-sync-v1";
      scope[4] = 600000;
      return void 0;
    }, env);
  }

  // F11939 · messageOf
  function make11939(env) {
    return H.capture(function messageOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("String");
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.message;
      }
      if (!(r2)) {
        r2 = r4;
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F11940 · apiFor
  function make11940(env) {
    return H.capture(function apiFor(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_MobileApi = value4.MobileApi;
      const get_session = arg1.session;
      const value5 = make23463(scope);
      const value6 = Reflect.construct(get_MobileApi, [get_session, value5]);
      return H.isObject(value6) ? value6 : void 0;
    }, env);
  }

  // F11941 · encryptRecord
  function make11941(env) {
    return H.capture(function encryptRecord(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_base64UrlToBytes = value4.base64UrlToBytes;
      const value5 = get_base64UrlToBytes(arg1);
      const value6 = value2[4];
      const value7 = value(value6);
      const get_seal = value7.seal;
      const value8 = value2[5];
      const value9 = value(value8);
      const get_randomBytes = value9.randomBytes;
      const value10 = get_randomBytes(12);
      const value11 = value2[4];
      const value12 = value(value11);
      const get_utf8Bytes = value12.utf8Bytes;
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value13 = Reflect.apply(get_stringify, global_JSON, [arg2]);
      const value14 = get_utf8Bytes(value13);
      const value15 = env[3];
      const value16 = get_seal(value5, value10, value14, value15);
      const value17 = value2[4];
      const value18 = value(value17);
      const get_bytesToBase64 = value18.bytesToBase64;
      return get_bytesToBase64(value16);
    }, env);
  }

  // F11942 · decryptRecord
  function make11942(env) {
    return H.capture(function decryptRecord(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_base64UrlToBytes = value4.base64UrlToBytes;
      const value5 = get_base64UrlToBytes(arg1);
      const value6 = value2[4];
      const value7 = value(value6);
      const get_open = value7.open;
      const value8 = value2[4];
      const value9 = value(value8);
      const get_base64ToBytes = value9.base64ToBytes;
      const value10 = get_base64ToBytes(arg2);
      const value11 = env[3];
      const value12 = get_open(value5, value10, value11);
      const global_JSON = H.globalValue("JSON");
      const get_parse = global_JSON.parse;
      const value13 = value2[4];
      const value14 = value(value13);
      const get_utf8Text = value14.utf8Text;
      const value15 = get_utf8Text(value12);
      return Reflect.apply(get_parse, global_JSON, [value15]);
    }, env);
  }

  // F11943 · entryFromHost
  function make11943(env) {
    return H.capture(function entryFromHost(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (r4) { block = 8; continue; }
            r4 = {};
          case 8:
            r2 = r4.name;
            if (!r2) { block = 30; continue; }
            r3 = r4.name;
            r1 = r3.trim;
            r2 = Reflect.apply(r1, r3, []);
          case 30:
            if (r2) { block = 36; continue; }
            r2 = arg4;
          case 36:
            r1 = {name: null, instanceId: null};
            r1.name = r2;
            r3 = r4.instanceId;
            if (!r3) { block = 68; continue; }
            r5 = r4.instanceId;
            r2 = r5.trim;
            r3 = Reflect.apply(r2, r5, []);
          case 68:
            r2 = arg2;
            if (r3) { block = 79; continue; }
            r3 = r2.instanceId;
          case 79:
            if (r3) { block = 86; continue; }
            r3 = "";
          case 86:
            r1.instanceId = r3;
            r3 = r4.proto;
            r0 = null;
            if (r3 == r0) { block = 107; continue; }
            if (r3) { block = 120; continue; }
            block = 116; continue;
          case 107:
            r3 = r2.proto;
            if (r3) { block = 120; continue; }
          case 116:
            r3 = {};
            block = 149; continue;
          case 120:
            r6 = r4.proto;
            if (!(r6 == r0)) { block = 136; continue; }
            r6 = r2.proto;
          case 136:
            r5 = {proto: null};
            r5.proto = r6;
            r3 = r5;
          case 149:
            r9 = r1;
            r8 = r3;
            r3 = H.spread(r9, r8);
            r3 = r4.relayUrl;
            if (r3) { block = 181; continue; }
            r3 = r2.relayBaseUrl;
            if (r3) { block = 181; continue; }
            r3 = {};
            block = 209; continue;
          case 181:
            r6 = r4.relayUrl;
            if (r6) { block = 196; continue; }
            r6 = r2.relayBaseUrl;
          case 196:
            r5 = {relayUrl: null};
            r5.relayUrl = r6;
            r3 = r5;
          case 209:
            r9 = r1;
            r8 = r3;
            r3 = H.spread(r9, r8);
            r3 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r5 = r4.lanUrls;
            r5 = Reflect.apply(r6, r7, [r5]);
            if (!r5) { block = 260; continue; }
            r5 = r4.lanUrls;
            r5 = r5.length;
            if (r5) { block = 264; continue; }
          case 260:
            r5 = {};
            block = 283; continue;
          case 264:
            r6 = {lanUrls: null};
            r7 = r4.lanUrls;
            r6.lanUrls = r7;
            r5 = r6;
          case 283:
            r9 = r1;
            r8 = r5;
            r5 = H.spread(r9, r8);
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r3 = r4.ipv6Candidates;
            r3 = Reflect.apply(r5, r6, [r3]);
            if (!r3) { block = 332; continue; }
            r3 = r4.ipv6Candidates;
            r3 = r3.length;
            if (r3) { block = 336; continue; }
          case 332:
            r3 = {};
            block = 355; continue;
          case 336:
            r5 = {ipv6Candidates: null};
            r6 = r4.ipv6Candidates;
            r5.ipv6Candidates = r6;
            r3 = r5;
          case 355:
            r9 = r1;
            r8 = r3;
            r3 = H.spread(r9, r8);
            r3 = r4.hostPlatform;
            if (r3) { block = 387; continue; }
            r3 = r2.hostPlatform;
            if (r3) { block = 387; continue; }
            r3 = {};
            block = 415; continue;
          case 387:
            r4 = r4.hostPlatform;
            if (r4) { block = 402; continue; }
            r4 = r2.hostPlatform;
          case 402:
            r2 = {hostPlatform: null};
            r2.hostPlatform = r4;
            r3 = r2;
          case 415:
            r2 = arg3;
            r9 = r1;
            r8 = r3;
            r3 = H.spread(r9, r8);
            r3 = r2.ticket;
            H.own(r1, "ticket", r3);
            r2 = r2.ticketId;
            H.own(r1, "ticketId", r2);
            return r1;
        }
      }
    }, env);
  }

  // F11944 · pairFromEntry
  function make11944(env) {
    return H.capture(function pairFromEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F11945 · _pairFromEntry
  function make11945(env) {
    return H.capture(function _pairFromEntry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23464(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F11946 · generateSgk
  function make11946(env) {
    return H.capture(function generateSgk() {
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

  // F11947 · _generateSgk
  function make11947(env) {
    return H.capture(function _generateSgk() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23465(r4);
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

  // F11948 · claimEntryFor
  function make11948(env) {
    return H.capture(function claimEntryFor(arg1) {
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

  // F11949 · _claimEntryFor
  function make11949(env) {
    return H.capture(function _claimEntryFor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23466(r4);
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

  // F11950 · exportBundle
  function make11950(env) {
    return H.capture(function exportBundle(arg1) {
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

  // F11951 · _exportBundle
  function make11951(env) {
    return H.capture(function _exportBundle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23467(r4);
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

  // F11952 · importPayload
  function make11952(env) {
    return H.capture(function importPayload(arg1, arg2) {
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

  // F11953 · _importPayload
  function make11953(env) {
    return H.capture(function _importPayload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23468(r4);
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

  // F11954 · pollImportAcks
  function make11954(env) {
    return H.capture(function pollImportAcks(arg1) {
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

  // F11955 · _pollImportAcks
  function make11955(env) {
    return H.capture(function _pollImportAcks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23469(r4);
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

  // F23463
  function make23463(env) {
    return H.capture(function fn23463(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_updateDevice = value4.updateDevice;
      const value5 = env[0];
      const get_deviceId = value5.deviceId;
      const value6 = {session: null};
      value6.session = arg1;
      get_updateDevice(get_deviceId, value6);
      return void 0;
    }, env);
  }

  // F23464
  function make23464(env) {
    return H.capture(function fn23464(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      return H.generator(make32135(scope));
    }, env);
  }

  // F23465
  function make23465(env) {
    return H.capture(function fn23465() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make32136(scope));
    }, env);
  }

  // F23466
  function make23466(env) {
    return H.capture(function fn23466(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32137(scope));
    }, env);
  }

  // F23467
  function make23467(env) {
    return H.capture(function fn23467(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32138(scope));
    }, env);
  }

  // F23468
  function make23468(env) {
    return H.capture(function fn23468(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[13] = 0;
      scope[14] = 0;
      scope[11] = 0;
      return H.generator(make32139(scope));
    }, env);
  }

  // F23469
  function make23469(env) {
    return H.capture(function fn23469(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make32140(scope));
    }, env);
  }

  // F32135 · ?anon_0_
  function make32135(env) {
    return H.capture(function fn32135(arg1) {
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
              if (r0 === r4) { block = 572; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 535; continue; }
              handler = 524;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 515; continue; }
              if (r3 === r4) { block = 496; continue; }
              r7 = r1[0];
              r10 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r5 = r7.lanUrls;
              r5 = Reflect.apply(r8, r9, [r5]);
              if (r5) { block = 100; continue; }
              r11 = [];
              block = 123; continue;
            case 100:
              handler = 524;
              r9 = r7.lanUrls;
              r8 = r9.filter;
              r5 = void 0;
              r5 = make36748(r5);
              r11 = Reflect.apply(r8, r9, [r5]);
            case 123:
              handler = 524;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r5 = r7.ipv6Candidates;
              r5 = Reflect.apply(r8, r9, [r5]);
              if (r5) { block = 154; continue; }
              r5 = [];
              block = 177; continue;
            case 154:
              handler = 524;
              r12 = r7.ipv6Candidates;
              r9 = r12.filter;
              r8 = void 0;
              r8 = make36749(r8);
              r5 = Reflect.apply(r9, r12, [r8]);
            case 177:
              handler = 524;
              r8 = r7.relayUrl;
              r12 = "";
              r9 = r12;
              if (!(typeof r8 === "string")) { block = 234; continue; }
              r13 = r7.relayUrl;
              r8 = r13.trim;
              r8 = Reflect.apply(r8, r13, []);
              r9 = r12;
              if (!r8) { block = 234; continue; }
              r12 = r7.relayUrl;
              r8 = r12.trim;
              r9 = Reflect.apply(r8, r12, []);
            case 234:
              handler = 524;
              r8 = r11[0];
              if (r9) { block = 280; continue; }
              if (r8) { block = 280; continue; }
              r12 = r5[0];
              if (r12) { block = 280; continue; }
              r13 = H.globalValue("Error");
              r12 = void 0;
              r15 = "sync-no-address";
              r16 = r12;
              r10 = Reflect.construct(r13, [r15]);
              r10 = H.isObject(r10) ? r10 : r12;
              throw r10;
            case 280:
              handler = 524;
              r10 = {lanUrls: null, ipv6Candidates: null, instanceId: null, code: "", proto: null, ticket: null, ticketId: null};
              r10.lanUrls = r11;
              r10.ipv6Candidates = r5;
              r5 = r7.instanceId;
              r10.instanceId = r5;
              r11 = r7.proto;
              r1[1] = r11;
              r5 = null;
              if (!(r11 == r5)) { block = 327; continue; }
              r1[1] = r4;
            case 327:
              handler = 524;
              r5 = r1[1];
              r10.proto = r5;
              r5 = r7.ticket;
              r10.ticket = r5;
              r5 = r7.ticketId;
              r10.ticketId = r5;
              r5 = {};
              r15 = r5;
              r14 = r10;
              r10 = H.spread(r15, r14);
              if (r9) { block = 408; continue; }
              r10 = "lan";
              H.own(r5, "mode", r10);
              H.own(r5, "baseUrl", r8);
              H.own(r5, "lanBaseUrl", r8);
              r8 = r7.name;
              H.own(r5, "deviceName", r8);
              r8 = r5;
              block = 444; continue;
            case 408:
              handler = 524;
              r10 = "relay";
              H.own(r5, "mode", r10);
              H.own(r5, "baseUrl", r9);
              H.own(r5, "relayBaseUrl", r9);
              r7 = r7.name;
              H.own(r5, "deviceName", r7);
              r8 = r5;
            case 444:
              handler = 524;
              r5 = env.p;
              r9 = r5[0];
              r5 = r5[1];
              r5 = r5[6];
              r7 = void 0;
              r5 = Reflect.apply(r9, r7, [r5]);
              r5 = r5.doPair;
              r7 = Reflect.apply(r5, r7, [r8]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 496:
              handler = 524;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 515:
              handler = 524;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 524:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 535:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 570; continue; }
              if (r3 === r4) { block = 558; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 558:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 570:
              handler = -1;
              throw r0;
            case 572:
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

  // F32136 · ?anon_0_
  function make32136(env) {
    return H.capture(function fn32136() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 336; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 299; continue; }
              handler = 288;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 182; continue; }
              r5 = 1;
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 154; continue; }
              r5 = r1[0];
              r9 = r5[0];
              r7 = r5[1];
              r7 = r7[4];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.bytesToBase64Url;
              r9 = r5[0];
              r5 = r5[1];
              r5 = r5[5];
              r5 = Reflect.apply(r9, r8, [r5]);
              r9 = r5.randomBytes;
              r5 = 32;
              r5 = Reflect.apply(r9, r8, [r5]);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 154:
              handler = 288;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 173:
              handler = 288;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 182:
              handler = 288;
              r5 = 1;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 260; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.warmUpRandom;
              r7 = 64;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 260:
              handler = 288;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 279:
              handler = 288;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 288:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 299:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 322; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 322:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 334:
              handler = -1;
              throw r0;
            case 336:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F32137 · ?anon_0_
  function make32137(env) {
    return H.capture(function fn32137(arg1) {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 716; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 682; continue; }
            case 51:
              handler = 654;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 512; continue; }
              if (r5 === r6) { block = 479; continue; }
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 447; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r12 = r6[1];
              if (!r12) { block = 117; continue; }
              r6 = r6[1];
              r6 = r6.ok;
              if (r6) { block = 150; continue; }
            case 117:
              handler = 654;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {ok: false, reason: "offline"};
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 150:
              handler = 654;
              r6 = r1[1];
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r6 = r6[1];
              r6 = r6.tickets;
              r6 = Reflect.apply(r12, r13, [r6]);
              r12 = void 0;
              if (!r6) { block = 203; continue; }
              r6 = r1[1];
              r6 = r6[1];
              r6 = r6.tickets;
              r12 = r6[0];
            case 203:
              handler = 654;
              r6 = r1[1];
              r6[2] = r12;
              r12 = r6[2];
              if (!r12) { block = 248; continue; }
              r6 = r6[2];
              r6 = r6.ticket;
              if (!r6) { block = 248; continue; }
              r6 = r1[1];
              r6 = r6[2];
              r6 = r6.ticketId;
              if (r6) { block = 281; continue; }
            case 248:
              handler = 654;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {ok: false, reason: "outdated"};
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 281:
              handler = 654;
              r6 = r1[1];
              r12 = r1[2];
              r16 = r12[9];
              r13 = r6[1];
              r15 = r13.host;
              r13 = r6[0];
              r20 = r13.session;
              r19 = r6[2];
              r17 = r12[0];
              r12 = r12[1];
              r12 = r12[8];
              r12 = Reflect.apply(r17, r9, [r12]);
              r17 = r12.deviceDisplayName;
              r12 = r6[0];
              r18 = Reflect.apply(r17, r9, [r12]);
              r22 = void 0;
              r21 = r15;
              r12 = Reflect.apply(r16, r22, [r21, r20, r19, r18]);
              r6[3] = r12;
              r6 = r6[3];
              r6 = r6.instanceId;
              if (r6) { block = 406; continue; }
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {ok: false, reason: "outdated"};
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 406:
              handler = 654;
              r6 = r1[1];
              r12 = {ok: true, entry: null};
              r6 = r6[3];
              r12.entry = r6;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 447:
              handler = 654;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 470:
              handler = 654;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 479:
              handler = 654;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {ok: false, reason: "offline"};
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 512:
              handler = 654;
              if (r3 === r5) { block = 645; continue; }
              if (r3 === r4) { block = 626; continue; }
              r1[2] = r10;
              r6 = H.scope(null);
              r1[1] = r6;
              r13 = r1[0];
              r6[0] = r13;
              r6[1] = r9;
              r6[2] = r9;
              r6[3] = r9;
              r1[3] = r5;
              r12 = r10[0];
              r6 = r10[1];
              r6 = r6[7];
              r6 = Reflect.apply(r12, r9, [r6]);
              r12 = r6.claimSyncTickets;
              r6 = r10[6];
              r6 = Reflect.apply(r6, r9, [r13]);
              r12 = Reflect.apply(r12, r9, [r6, r5]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 626:
              handler = 654;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 645:
              handler = 654;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 654:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 673; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 673:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 682:
              handler = -1;
              if (r3 === r5) { block = 714; continue; }
              if (r3 === r4) { block = 702; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 702:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 714:
              handler = -1;
              throw r0;
            case 716:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32138 · ?anon_0_
  function make32138(env) {
    return H.capture(function fn32138(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 1083; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1046; continue; }
              handler = 1035;
              r2 = r4;
              r1[4] = r4;
              r8 = r1[3];
              r9 = 0;
              if (r9 === r8) { block = 868; continue; }
              r5 = 1;
              if (r5 === r8) { block = 749; continue; }
              if (r4 === r8) { block = 445; continue; }
              if (r6 === r8) { block = 406; continue; }
              r7 = 4;
              if (r7 === r8) { block = 367; continue; }
              if (r3 === r5) { block = 358; continue; }
              if (r3 === r4) { block = 339; continue; }
              r7 = r1[1];
              r10 = r1[2];
              r7[6] = r0;
              r8 = [];
              r7[7] = r8;
              r8 = [];
              r7[8] = r8;
              r8 = [];
              r7[9] = r8;
              r12 = r7[6];
              r11 = r12.forEach;
              r8 = make36752(r7);
              r8 = Reflect.apply(r11, r12, [r8]);
              r8 = {v: null, group: null, exp: null, devices: null};
              r13 = r10[0];
              r11 = r10[1];
              r11 = r11[11];
              r12 = void 0;
              r11 = Reflect.apply(r13, r12, [r11]);
              r11 = r11.SYNC_PAYLOAD_VERSION;
              r8.v = r11;
              r11 = r7[3];
              r8.group = r11;
              r11 = globalThis;
              r13 = H.globalValue("Date");
              r11 = r13.now;
              r13 = Reflect.apply(r11, r13, []);
              r11 = r10[4];
              r11 = r13 + r11;
              r8.exp = r11;
              r11 = r7[7];
              r8.devices = r11;
              r7[10] = r8;
              r8 = {frames: null, included: null, missing: null, group: null};
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[11];
              r10 = Reflect.apply(r11, r12, [r10]);
              r11 = r10.encodeSyncFrames;
              r10 = r7[10];
              r10 = Reflect.apply(r11, r12, [r10]);
              r8.frames = r10;
              r10 = r7[8];
              r8.included = r10;
              r10 = r7[9];
              r8.missing = r10;
              r7 = r7[3];
              r8.group = r7;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 339:
              handler = 1035;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 358:
              handler = 1035;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 367:
              handler = 1035;
              if (r3 === r5) { block = 397; continue; }
              if (!(r3 === r4)) { block = 598; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 397:
              handler = 1035;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 406:
              handler = 1035;
              if (r3 === r5) { block = 436; continue; }
              r8 = r0;
              if (!(r3 === r4)) { block = 515; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 436:
              handler = 1035;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 445:
              handler = 1035;
              if (r3 === r5) { block = 740; continue; }
              if (r3 === r4) { block = 721; continue; }
              r7 = r1[1];
              r7[2] = r0;
              r8 = r7[2];
              if (r8) { block = 515; continue; }
              r7 = r1[2];
              r10 = r7[12];
              r7 = void 0;
              r10 = Reflect.apply(r10, r7, []);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r10;
              return r7;
            case 515:
              handler = 1035;
              r7 = r1[1];
              r7[3] = r8;
              r8 = r7[2];
              if (r8) { block = 598; continue; }
              r8 = r1[2];
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r10 = void 0;
              r8 = Reflect.apply(r11, r10, [r8]);
              r8 = r8.setSgk;
              r7 = r7[3];
              r8 = Reflect.apply(r8, r10, [r7]);
              r7 = 4;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 598:
              handler = 1035;
              r7 = r1[1];
              r8 = r1[2];
              r10 = r7[1];
              r10 = r10.length;
              r7[4] = r10;
              r7[5] = r9;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[10];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.mapWithLimit;
              r9 = r7[1];
              r12 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r12, r11, [r8]);
              r8 = r8.MIGRATION_TICKET_CONCURRENCY;
              r7 = make36751(r7);
              r7 = Reflect.apply(r7, r11, []);
              r8 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r7 = 5;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 721:
              handler = 1035;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 740:
              handler = 1035;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 749:
              handler = 1035;
              if (r3 === r5) { block = 859; continue; }
              if (r3 === r4) { block = 840; continue; }
              r10 = r1[1];
              r7 = r1[2];
              r11 = r0.filter;
              r8 = void 0;
              r9 = make36750(r8);
              r9 = Reflect.apply(r11, r0, [r9]);
              r10[1] = r9;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[9];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.getSgk;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 840:
              handler = 1035;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 859:
              handler = 1035;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 868:
              handler = 1035;
              r5 = 1;
              if (r3 === r5) { block = 1026; continue; }
              if (r3 === r4) { block = 1007; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(r7);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9[4] = r8;
              r9[5] = r8;
              r9[6] = r8;
              r9[7] = r8;
              r9[8] = r8;
              r9[9] = r8;
              r9[10] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.loadDevices;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1007:
              handler = 1035;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1026:
              handler = 1035;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1035:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 1046:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1081; continue; }
              if (r3 === r4) { block = 1069; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1069:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1081:
              handler = -1;
              throw r0;
            case 1083:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32139 · ?anon_0_
  function make32139(env) {
    return H.capture(function fn32139(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2710; continue; }
              r0 = arg2;
              r3 = arg1;
              r25 = r2;
              r7 = 3;
              r5 = 1;
              r24 = 4;
              r23 = 6;
              r22 = 7;
              r21 = 10;
              r20 = 11;
              r19 = 5;
              r18 = 0;
              r17 = void 0;
              r16 = 12;
              r15 = globalThis;
              r14 = env.p;
              r13 = "?";
              r12 = 64;
              r11 = 9;
              r10 = 8;
              r9 = "already";
              r8 = "bad";
              if (r25 === r7) { block = 2676; continue; }
            case 95:
              handler = 2576;
              r2 = r4;
              r1[14] = r4;
              r25 = r1[13];
              switch (r25) {
                case 0: block = 1769; break;
                case 1: block = 1760; break;
                case 2: block = 1711; break;
                case 3: block = 1022; break;
                case 4: block = 1002; break;
                case 5: block = 400; break;
                case 6: block = 380; break;
                case 7: block = 371; break;
                case 8: block = 325; break;
                case 9: block = 153; break;
                case 10: block = 133; break;
                case 11: block = 124; break;
                default: block = 2283;
              }
              continue;
            case 124:
              handler = 2576;
              r1[11] = r19;
              block = 2301; continue;
            case 133:
              handler = 2576;
              r25 = r1[12];
              r6 = r25;
              r1[11] = r24;
              r26 = r1[6];
              H.close(r26, true);
              throw r25;
            case 153:
              handler = 2576;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 293; continue; }
              r25 = r1[9];
              r26 = r1[10];
              r29 = r26[7];
              r28 = r25[19];
              r27 = {kind: "ack", at: null, count: null};
              r31 = H.globalValue("Date");
              r30 = r31.now;
              r30 = Reflect.apply(r30, r31, []);
              r27.at = r30;
              r30 = r25[2];
              r30 = r30.length;
              r27.count = r30;
              r27 = Reflect.apply(r29, r17, [r28, r27]);
              r25[20] = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[12];
              r26 = Reflect.apply(r27, r17, [r26]);
              r26 = r26.randomUuid;
              r26 = Reflect.apply(r26, r17, []);
              r25[21] = r26;
              r25 = r25[2];
              r1[7] = r25;
              r26 = r25;
              r25 = H.begin(r26);
              r1[7] = r26;
              r1[6] = r25;
              block = 2305; continue;
            case 293:
              handler = 2576;
              r1[11] = r18;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 316:
              handler = 2576;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 325:
              handler = 2576;
              if (r3 === r5) { block = 362; continue; }
              r26 = r0;
              if (!(r3 === r4)) { block = 897; continue; }
              r1[11] = r18;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 362:
              handler = 2576;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 371:
              handler = 2576;
              r1[11] = r18;
              block = 2476; continue;
            case 380:
              handler = 2576;
              r25 = r1[12];
              r6 = r25;
              r1[11] = r18;
              r27 = r1[4];
              H.close(r27, true);
              throw r25;
            case 400:
              handler = 2576;
              if (r3 === r5) { block = 993; continue; }
              if (r3 === r4) { block = 974; continue; }
              r25 = r1[9];
              r25[15] = r0;
              r25[16] = r18;
              r25 = r25[8];
              r1[5] = r25;
              r27 = r25;
              r25 = H.begin(r27);
              r1[5] = r27;
              r1[4] = r25;
            case 448:
              handler = 2576;
              r27 = r1[5];
              r25 = r1[4];
              step = H.next(r25); if (step) { r27 = step.value; } else { r25 = r27 = void 0; };
              r1[4] = r25;
              if (r25 === r17) { block = 767; continue; }
              r25 = r1[9];
              r1[11] = r7;
              r25[17] = r27;
              r25 = r25[17];
              r25 = r25.kind;
              if (r25 === r8) { block = 717; continue; }
              r25 = r1[9];
              r25 = r25[17];
              r25 = r25.kind;
              if (r25 === r9) { block = 681; continue; }
              r25 = r1[9];
              r28 = r25[15];
              r27 = r25[16];
              r27 = r28[r27];
              r25[18] = r27;
              r27 = r25[16];
              r27 = r27 + r5;
              r25[16] = r27;
              r25 = r25[18];
              if (r25) { block = 564; continue; }
              r1[11] = r18;
              block = 448; continue;
            case 564:
              handler = 2576;
              r25 = r1[9];
              r25 = r25[18];
              r27 = r25.ok;
              r25 = r1[9];
              if (r27) { block = 649; continue; }
              r29 = r25[4];
              r28 = r29.push;
              r27 = {name: null, reason: null, message: null};
              r30 = r25[18];
              r30 = r30.name;
              r27.name = r30;
              r30 = r25[18];
              r30 = r30.reason;
              r27.reason = r30;
              r30 = r25[18];
              r30 = r30.message;
              r27.message = r30;
              r27 = Reflect.apply(r28, r29, [r27]);
              block = 672; continue;
            case 649:
              handler = 2576;
              r28 = r25[2];
              r27 = r28.push;
              r25 = r25[18];
              r25 = r25.session;
              r25 = Reflect.apply(r27, r28, [r25]);
            case 672:
              handler = 2576;
              r1[11] = r18;
              block = 448; continue;
            case 681:
              handler = 2576;
              r25 = r1[9];
              r28 = r25[3];
              r27 = r28.push;
              r25 = r25[17];
              r25 = r25.name;
              r25 = Reflect.apply(r27, r28, [r25]);
              r1[11] = r18;
              block = 448; continue;
            case 717:
              handler = 2576;
              r29 = r1[9];
              r28 = r29[4];
              r27 = r28.push;
              r25 = {name: null, reason: "failed", message: "bad-entry"};
              r29 = r29[17];
              r29 = r29.name;
              r25.name = r29;
              r25 = Reflect.apply(r27, r28, [r25]);
              r1[11] = r18;
              block = 448; continue;
            case 767:
              handler = 2576;
              r25 = r1[9];
              r25 = r25[2];
              r25 = r25.length;
              if (!r25) { block = 2476; continue; }
              r27 = r1[9];
              r1[11] = r24;
              r25 = r27[0];
              if (!r25) { block = 816; continue; }
              r27 = r27[0];
              r27 = r27.group;
              r25 = typeof r27 === "string";
            case 816:
              handler = 2576;
              if (!r25) { block = 833; continue; }
              r27 = r1[9];
              r27 = r27[0];
              r25 = r27.group;
            case 833:
              handler = 2576;
              r26 = r25;
              if (r26) { block = 897; continue; }
              r25 = r1[10];
              r27 = r25[0];
              r25 = r25[1];
              r25 = r25[9];
              r25 = Reflect.apply(r27, r17, [r25]);
              r25 = r25.getSgk;
              r27 = Reflect.apply(r25, r17, []);
              r1[13] = r10;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r27;
              return r25;
            case 897:
              handler = 2576;
              r25 = r1[9];
              r25[19] = r26;
              r25 = r25[19];
              if (!r25) { block = 2472; continue; }
              r25 = r1[10];
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[5];
              r25 = Reflect.apply(r26, r17, [r25]);
              r25 = r25.warmUpRandom;
              r26 = Reflect.apply(r25, r17, [r12]);
              r1[13] = r11;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 974:
              handler = 2576;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 993:
              handler = 2576;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1002:
              handler = 2576;
              r25 = r1[12];
              r6 = r25;
              r1[11] = r18;
              r26 = r1[2];
              H.close(r26, true);
              throw r25;
            case 1022:
              handler = 2576;
              if (r3 === r5) { block = 1702; continue; }
              if (r3 === r4) { block = 1683; continue; }
              r28 = r1[8];
              r25 = r1[9];
              r27 = r0.map;
              r26 = make36753(r17);
              r34 = Reflect.apply(r27, r0, [r26]);
              r27 = void 0;
              r35 = r27;
              r26 = Reflect.construct(r28, [r34]);
              r26 = H.isObject(r26) ? r26 : r27;
              r25[6] = r26;
              r26 = H.globalValue("Set");
              r27 = void 0;
              r35 = r27;
              r26 = Reflect.construct(r26, []);
              r26 = H.isObject(r26) ? r26 : r27;
              r25[7] = r26;
              r26 = [];
              r25[8] = r26;
              r25 = r25[5];
              r1[3] = r25;
              r26 = r25;
              r25 = H.begin(r26);
              r1[3] = r26;
              r1[2] = r25;
            case 1133:
              handler = 2576;
              r26 = r1[3];
              r25 = r1[2];
              step = H.next(r25); if (step) { r26 = step.value; } else { r25 = r26 = void 0; };
              r1[2] = r25;
              if (r25 === r17) { block = 1542; continue; }
              r25 = r1[9];
              r1[11] = r4;
              r25[9] = r26;
              r26 = r25[9];
              if (!r26) { block = 1467; continue; }
              r25 = r25[9];
              r25 = r25.instanceId;
              if (!(typeof r25 === "string")) { block = 1467; continue; }
              r25 = r1[9];
              r25 = r25[9];
              r25 = r25.instanceId;
              if (!r25) { block = 1467; continue; }
              r25 = r1[9];
              r25 = r25[9];
              r25 = r25.ticket;
              if (!r25) { block = 1467; continue; }
              r25 = r1[9];
              r25 = r25[9];
              r25 = r25.ticketId;
              if (!r25) { block = 1467; continue; }
              r25 = r1[9];
              r25 = r25[9];
              r26 = r25.name;
              if (r26) { block = 1283; continue; }
              r25 = r1[9];
              r25 = r25[9];
              r26 = r25.instanceId;
            case 1283:
              handler = 2576;
              r25 = r1[9];
              r25[11] = r26;
              r27 = r25[7];
              r26 = r27.has;
              r25 = r25[9];
              r25 = r25.instanceId;
              r25 = Reflect.apply(r26, r27, [r25]);
              if (r25) { block = 1458; continue; }
              r25 = r1[9];
              r28 = r25[7];
              r27 = r28.add;
              r26 = r25[9];
              r26 = r26.instanceId;
              r26 = Reflect.apply(r27, r28, [r26]);
              r27 = r25[6];
              r26 = r27.has;
              r25 = r25[9];
              r25 = r25.instanceId;
              r25 = Reflect.apply(r26, r27, [r25]);
              r28 = r1[9];
              r27 = r28[8];
              r26 = r27.push;
              if (r25) { block = 1426; continue; }
              r25 = {kind: "pair", name: null, dev: null};
              r29 = r28[11];
              r25.name = r29;
              r29 = r28[9];
              r25.dev = r29;
              r25 = Reflect.apply(r26, r27, [r25]);
              r1[11] = r18;
              block = 1133; continue;
            case 1426:
              handler = 2576;
              r25 = {kind: "already", name: null};
              r28 = r28[11];
              r25.name = r28;
              r25 = Reflect.apply(r26, r27, [r25]);
              r1[11] = r18;
              block = 1133; continue;
            case 1458:
              handler = 2576;
              r1[11] = r18;
              block = 1133; continue;
            case 1467:
              handler = 2576;
              r26 = r1[9];
              r25 = r26[9];
              if (!r25) { block = 1487; continue; }
              r26 = r26[9];
              r25 = r26.name;
            case 1487:
              handler = 2576;
              if (r25) { block = 1493; continue; }
              r25 = r13;
            case 1493:
              handler = 2576;
              r28 = r1[9];
              r28[10] = r25;
              r27 = r28[8];
              r26 = r27.push;
              r25 = {kind: "bad", name: null};
              r28 = r28[10];
              r25.name = r28;
              r25 = Reflect.apply(r26, r27, [r25]);
              r1[11] = r18;
              block = 1133; continue;
            case 1542:
              handler = 2576;
              r25 = r1[9];
              r26 = r1[10];
              r29 = r25[8];
              r28 = r29.filter;
              r27 = make36754(r17);
              r27 = Reflect.apply(r28, r29, [r27]);
              r25[12] = r27;
              r27 = r25[12];
              r27 = r27.length;
              r25[13] = r27;
              r25[14] = r18;
              r28 = r26[0];
              r27 = r26[1];
              r27 = r27[10];
              r27 = Reflect.apply(r28, r17, [r27]);
              r28 = r27.mapWithLimit;
              r27 = r25[12];
              r29 = r26[0];
              r26 = r26[1];
              r26 = r26[10];
              r26 = Reflect.apply(r29, r17, [r26]);
              r26 = r26.MIGRATION_PAIR_CONCURRENCY;
              r25 = make36755(r25);
              r25 = Reflect.apply(r25, r17, []);
              r26 = Reflect.apply(r28, r17, [r27, r26, r25]);
              r1[13] = r19;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1683:
              handler = 2576;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1702:
              handler = 2576;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1711:
              handler = 2576;
              if (r3 === r5) { block = 1751; continue; }
              if (r3 === r4) { block = 1728; continue; }
              r1[11] = r18;
              block = 1977; continue;
            case 1728:
              handler = 2576;
              r1[11] = r18;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1751:
              handler = 2576;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1760:
              handler = 2576;
              r1[11] = r18;
              block = 1977; continue;
            case 1769:
              handler = 2576;
              if (r3 === r5) { block = 2274; continue; }
              if (r3 === r4) { block = 2255; continue; }
              r1[10] = r14;
              r26 = H.scope(r14);
              r1[9] = r26;
              r25 = r1[0];
              r26[0] = r25;
              r27 = r1[1];
              r26[1] = r27;
              r26[2] = r17;
              r26[3] = r17;
              r26[4] = r17;
              r26[5] = r17;
              r26[6] = r17;
              r26[7] = r17;
              r26[8] = r17;
              r26[9] = r17;
              r26[10] = r17;
              r26[11] = r17;
              r26[12] = r17;
              r26[13] = r17;
              r26[14] = r17;
              r26[15] = r17;
              r26[16] = r17;
              r26[17] = r17;
              r26[18] = r17;
              r26[19] = r17;
              r26[20] = r17;
              r26[21] = r17;
              r26[22] = r17;
              r27 = r14[0];
              r26 = r14[1];
              r26 = r26[10];
              r26 = Reflect.apply(r27, r17, [r26]);
              r27 = r26.isPayloadExpired;
              r28 = H.globalValue("Date");
              r26 = r28.now;
              r26 = Reflect.apply(r26, r28, []);
              r26 = Reflect.apply(r27, r17, [r25, r26]);
              if (r26) { block = 2202; continue; }
              if (!r25) { block = 1977; continue; }
              r26 = r25.group;
              if (!(typeof r26 === "string")) { block = 1977; continue; }
              r26 = r25.group;
              if (r26) { block = 2137; continue; }
            case 1977:
              handler = 2576;
              r26 = r1[9];
              r27 = [];
              r26[2] = r27;
              r27 = [];
              r26[3] = r27;
              r27 = [];
              r26[4] = r27;
              r27 = r26[0];
              if (!r27) { block = 2041; continue; }
              r28 = H.globalValue("Array");
              r27 = r28.isArray;
              r26 = r26[0];
              r26 = r26.devices;
              r26 = Reflect.apply(r27, r28, [r26]);
              if (r26) { block = 2047; continue; }
            case 2041:
              handler = 2576;
              r28 = [];
              block = 2061; continue;
            case 2047:
              handler = 2576;
              r26 = r1[9];
              r26 = r26[0];
              r28 = r26.devices;
            case 2061:
              handler = 2576;
              r27 = r1[9];
              r26 = r1[10];
              r27[5] = r28;
              r27 = H.globalValue("Set");
              r1[8] = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[3];
              r26 = Reflect.apply(r27, r17, [r26]);
              r26 = r26.loadDevices;
              r27 = Reflect.apply(r26, r17, []);
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 2137:
              handler = 2576;
              r1[11] = r5;
              r27 = r14[0];
              r26 = r14[1];
              r26 = r26[9];
              r26 = Reflect.apply(r27, r17, [r26]);
              r26 = r26.setSgk;
              r25 = r25.group;
              r26 = Reflect.apply(r26, r17, [r25]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 2202:
              handler = 2576;
              r26 = {sessions: null, already: null, failed: null, expired: true};
              r25 = [];
              r26.sessions = r25;
              r25 = [];
              r26.already = r25;
              r25 = [];
              r26.failed = r25;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 2255:
              handler = 2576;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 2274:
              handler = 2576;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 2283:
              handler = 2576;
              if (r3 === r5) { block = 2567; continue; }
              if (r3 === r4) { block = 2533; continue; }
              r1[11] = r19;
            case 2301:
              handler = 2576;
              r1[11] = r24;
            case 2305:
              handler = 2576;
              r25 = r1[7];
              r26 = r1[6];
              step = H.next(r26); if (step) { r25 = step.value; } else { r26 = r25 = void 0; };
              r1[6] = r26;
              if (r26 === r17) { block = 2472; continue; }
              r26 = r1[9];
              r26[22] = r25;
              r25 = r1[10];
              r1[11] = r23;
              r28 = r25[0];
              r27 = r25[1];
              r27 = r27[7];
              r27 = Reflect.apply(r28, r17, [r27]);
              r27 = r27.writeSyncAck;
              r28 = r25[0];
              r25 = r25[1];
              r25 = r25[2];
              r25 = Reflect.apply(r28, r17, [r25]);
              r29 = r25.MobileApi;
              r34 = r26[22];
              r28 = void 0;
              r35 = r28;
              r25 = Reflect.construct(r29, [r34]);
              r29 = {cid: null, blob: null};
              r30 = r26[21];
              r29.cid = r30;
              r26 = r26[20];
              r29.blob = r26;
              r26 = [];
              r26[0] = r29;
              r25 = H.isObject(r25) ? r25 : r28;
              r26 = Reflect.apply(r27, r17, [r25, r26]);
              r1[13] = r16;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 2472:
              handler = 2576;
              r1[11] = r18;
            case 2476:
              handler = 2576;
              r25 = r1[9];
              r26 = {sessions: null, already: null, failed: null, expired: false};
              r27 = r25[2];
              r26.sessions = r27;
              r27 = r25[3];
              r26.already = r27;
              r25 = r25[4];
              r26.failed = r25;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 2533:
              handler = 2576;
              r1[11] = r24;
              r25 = r1[6];
              H.close(r25, false);
              r1[11] = r18;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 2567:
              handler = 2576;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 2576:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[12] = r25;
              r25 = r1[11];
              if (r18 === r25) { block = 2667; continue; }
              if (r5 === r25) { block = 2658; continue; }
              if (r4 === r25) { block = 2649; continue; }
              if (r7 === r25) { block = 2640; continue; }
              if (r24 === r25) { block = 2631; continue; }
              if (r19 === r25) { block = 2622; continue; }
              r1[13] = r20;
              block = 95; continue;
            case 2622:
              handler = -1;
              r1[13] = r21;
              block = 95; continue;
            case 2631:
              handler = -1;
              r1[13] = r22;
              block = 95; continue;
            case 2640:
              handler = -1;
              r1[13] = r23;
              block = 95; continue;
            case 2649:
              handler = -1;
              r1[13] = r24;
              block = 95; continue;
            case 2658:
              handler = -1;
              r1[13] = r5;
              block = 95; continue;
            case 2667:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 2676:
              handler = -1;
              if (r3 === r5) { block = 2708; continue; }
              if (r3 === r4) { block = 2696; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2696:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2708:
              handler = -1;
              throw r0;
            case 2710:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32140 · ?anon_0_
  function make32140(env) {
    return H.capture(function fn32140(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1214; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r15 = 4;
              r14 = 6;
              r13 = 7;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = 5;
              r8 = globalThis;
              if (r16 === r7) { block = 1180; continue; }
            case 63:
              handler = 1106;
              r2 = r4;
              r1[10] = r4;
              r16 = r1[9];
              if (r12 === r16) { block = 963; continue; }
              if (r5 === r16) { block = 839; continue; }
              if (r4 === r16) { block = 633; continue; }
              if (r7 === r16) { block = 613; continue; }
              if (r15 === r16) { block = 603; continue; }
              if (r9 === r16) { block = 146; continue; }
              if (r14 === r16) { block = 126; continue; }
              r1[8] = r4;
              block = 254; continue;
            case 126:
              handler = 1106;
              r16 = r1[7];
              r6 = r16;
              r1[8] = r4;
              r17 = r1[3];
              H.close(r17, true);
              throw r16;
            case 146:
              handler = 1106;
              if (r3 === r5) { block = 594; continue; }
              if (r3 === r4) { block = 564; continue; }
              r16 = r1[5];
              r16[4] = r0;
              r16 = r16[4];
              r16 = r16.ok;
              if (!r16) { block = 213; continue; }
              r16 = r1[5];
              r18 = H.globalValue("Array");
              r17 = r18.isArray;
              r16 = r16[4];
              r16 = r16.records;
              r16 = Reflect.apply(r17, r18, [r16]);
              if (r16) { block = 222; continue; }
            case 213:
              handler = 1106;
              r1[8] = r12;
              block = 692; continue;
            case 222:
              handler = 1106;
              r16 = r1[5];
              r16 = r16[4];
              r16 = r16.records;
              r1[4] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[4] = r17;
              r1[3] = r16;
            case 254:
              handler = 1106;
              r17 = r1[4];
              r16 = r1[3];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[3] = r16;
              if (r16 === r10) { block = 558; continue; }
              r16 = r1[5];
              r1[8] = r7;
              r16[5] = r17;
              r17 = r16[5];
              if (!r17) { block = 549; continue; }
              r16 = r16[5];
              r16 = r16.blob;
              if (!(typeof r16 === "string")) { block = 549; continue; }
              r17 = r1[5];
              r17[6] = r10;
              r16 = r1[6];
              r1[8] = r15;
              r19 = r16[8];
              r18 = r17[1];
              r16 = r17[5];
              r16 = r16.blob;
              r16 = Reflect.apply(r19, r10, [r18, r16]);
              r17[6] = r16;
              r1[8] = r7;
              r16 = r1[5];
              r16 = r16[6];
              r17 = r16.kind;
              r16 = "ack";
              if (!(r17 === r16)) { block = 540; continue; }
              r16 = r1[5];
              r16 = r16[6];
              r16 = r16.at;
              if (!(typeof r16 === "number")) { block = 540; continue; }
              r16 = r1[5];
              r17 = r16[6];
              r17 = r17.at;
              r16 = r16[0];
              if (r17 < r16) { block = 540; continue; }
              r16 = r1[5];
              r17 = r16[6];
              r17 = r17.count;
              r16[7] = r17;
              r16 = r16[7];
              r17 = 0;
              if (!(typeof r16 === "number")) { block = 499; continue; }
              r16 = r1[5];
              r19 = H.globalValue("Number");
              r18 = r19.isFinite;
              r16 = r16[7];
              r16 = Reflect.apply(r18, r19, [r16]);
              r17 = 0;
              if (!r16) { block = 499; continue; }
              r16 = r1[5];
              r17 = r16[7];
            case 499:
              handler = 1106;
              r1[8] = r4;
              r16 = r1[3];
              H.close(r16, false);
              r1[8] = r12;
              r16 = r1[1];
              H.close(r16, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 540:
              handler = 1106;
              r1[8] = r4;
              block = 254; continue;
            case 549:
              handler = 1106;
              r1[8] = r4;
              block = 254; continue;
            case 558:
              handler = 1106;
              r1[8] = r5;
              block = 607; continue;
            case 564:
              handler = 1106;
              r1[8] = r12;
              r16 = r1[1];
              H.close(r16, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 594:
              handler = 1106;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 603:
              handler = 1106;
              r1[8] = r5;
            case 607:
              handler = 1106;
              r1[8] = r12;
              block = 692; continue;
            case 613:
              handler = 1106;
              r16 = r1[7];
              r6 = r16;
              r1[8] = r12;
              r17 = r1[1];
              H.close(r17, true);
              throw r16;
            case 633:
              handler = 1106;
              if (r3 === r5) { block = 830; continue; }
              if (r3 === r4) { block = 811; continue; }
              r16 = r1[5];
              r18 = r0.filter;
              r17 = make36756(r10);
              r17 = Reflect.apply(r18, r0, [r17]);
              r16[2] = r17;
              r16 = r16[2];
              r1[2] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[2] = r17;
              r1[1] = r16;
            case 692:
              handler = 1106;
              r17 = r1[2];
              r16 = r1[1];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[1] = r16;
              if (r16 === r10) { block = 796; continue; }
              r16 = r1[5];
              r16[3] = r17;
              r18 = r1[6];
              r1[8] = r4;
              r19 = r18[0];
              r17 = r18[1];
              r17 = r17[7];
              r17 = Reflect.apply(r19, r10, [r17]);
              r17 = r17.readSyncAck;
              r18 = r18[6];
              r16 = r16[3];
              r16 = Reflect.apply(r18, r10, [r16]);
              r17 = Reflect.apply(r17, r10, [r16]);
              r1[9] = r9;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 796:
              handler = 1106;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 811:
              handler = 1106;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 830:
              handler = 1106;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 839:
              handler = 1106;
              if (r3 === r5) { block = 954; continue; }
              if (r3 === r4) { block = 935; continue; }
              r16 = r1[5];
              r16[1] = r0;
              r16 = r16[1];
              if (r16) { block = 877; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              return r16;
            case 877:
              handler = 1106;
              r16 = r1[6];
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[3];
              r16 = Reflect.apply(r17, r10, [r16]);
              r16 = r16.loadDevices;
              r17 = Reflect.apply(r16, r10, []);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 935:
              handler = 1106;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 954:
              handler = 1106;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 963:
              handler = 1106;
              if (r3 === r5) { block = 1097; continue; }
              if (r3 === r4) { block = 1078; continue; }
              r1[6] = r11;
              r16 = H.scope(null);
              r1[5] = r16;
              r17 = r1[0];
              r16[0] = r17;
              r16[1] = r10;
              r16[2] = r10;
              r16[3] = r10;
              r16[4] = r10;
              r16[5] = r10;
              r16[6] = r10;
              r16[7] = r10;
              r17 = r11[0];
              r16 = r11[1];
              r16 = r16[9];
              r16 = Reflect.apply(r17, r10, [r16]);
              r16 = r16.getSgk;
              r17 = Reflect.apply(r16, r10, []);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1078:
              handler = 1106;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1097:
              handler = 1106;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1106:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[7] = r16;
              r16 = r1[8];
              if (r12 === r16) { block = 1171; continue; }
              if (r5 === r16) { block = 1162; continue; }
              if (r4 === r16) { block = 1153; continue; }
              if (r7 === r16) { block = 1144; continue; }
              r1[9] = r13;
              block = 63; continue;
            case 1144:
              handler = -1;
              r1[9] = r14;
              block = 63; continue;
            case 1153:
              handler = -1;
              r1[9] = r15;
              block = 63; continue;
            case 1162:
              handler = -1;
              r1[9] = r7;
              block = 63; continue;
            case 1171:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1180:
              handler = -1;
              if (r3 === r5) { block = 1212; continue; }
              if (r3 === r4) { block = 1200; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1200:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1212:
              handler = -1;
              throw r0;
            case 1214:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F36748
  function make36748(env) {
    return H.capture(function fn36748(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = typeof r2 === "string";
      if (!(!(typeof r2 === "string"))) {
        r1 = !r2;
        r0 = !r1;
      }
      return r0;
    }, env);
  }

  // F36749
  function make36749(env) {
    return H.capture(function fn36749(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = typeof r2 === "string";
      if (!(!(typeof r2 === "string"))) {
        r1 = !r2;
        r0 = !r1;
      }
      return r0;
    }, env);
  }

  // F36750
  function make36750(env) {
    return H.capture(function fn36750(arg1) {
      const get_enabled = arg1.enabled;
      return get_enabled !== false;
    }, env);
  }

  // F36751
  function make36751(env) {
    return H.capture(function fn36751() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38326(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38327(scope);
    }, env);
  }

  // F36752
  function make36752(env) {
    return H.capture(function fn36752(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            if (!r1) { block = 17; continue; }
            r3 = r1.ok;
            if (r3) { block = 120; continue; }
          case 17:
            r4 = "offline";
            r6 = r4;
            if (!r1) { block = 46; continue; }
            r3 = r1.ok;
            r0 = false;
            r6 = r4;
            if (!(r3 === r0)) { block = 46; continue; }
            r6 = r1.reason;
          case 46:
            r9 = arg2;
            r5 = r2[9];
            r4 = r5.push;
            r3 = {name: null, reason: null};
            r7 = env.p;
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[8];
            r0 = void 0;
            r7 = Reflect.apply(r8, r0, [r7]);
            r8 = r7.deviceDisplayName;
            r7 = r2[1];
            r7 = r7[r9];
            r7 = Reflect.apply(r8, r0, [r7]);
            r3.name = r7;
            r3.reason = r6;
            r3 = Reflect.apply(r4, r5, [r3]);
            return r0;
          case 120:
            r5 = r2[7];
            r4 = r5.push;
            r3 = r1.entry;
            r3 = Reflect.apply(r4, r5, [r3]);
            r3 = r2[8];
            r2 = r3.push;
            r1 = r1.entry;
            r1 = r1.instanceId;
            r1 = Reflect.apply(r2, r3, [r1]);
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F36753
  function make36753(env) {
    return H.capture(function fn36753(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F36754
  function make36754(env) {
    return H.capture(function fn36754(arg1) {
      const get_kind = arg1.kind;
      return get_kind === "pair";
    }, env);
  }

  // F36755
  function make36755(env) {
    return H.capture(function fn36755() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38328(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38329(scope);
    }, env);
  }

  // F36756
  function make36756(env) {
    return H.capture(function fn36756(arg1) {
      const get_enabled = arg1.enabled;
      return get_enabled !== false;
    }, env);
  }

  // F38326
  function make38326(env) {
    return H.capture(function fn38326(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38922(scope));
    }, env);
  }

  // F38327
  function make38327(env) {
    return H.capture(function fn38327(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F38328
  function make38328(env) {
    return H.capture(function fn38328(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38923(scope));
    }, env);
  }

  // F38329
  function make38329(env) {
    return H.capture(function fn38329(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F38922 · ?anon_0_
  function make38922(env) {
    return H.capture(function fn38922(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 452; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p.p;
              r5 = 1;
              r8 = null;
              if (r6 === r7) { block = 418; continue; }
            case 55:
              handler = 390;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 292; continue; }
              if (r5 === r6) { block = 86; continue; }
              r1[3] = r12;
              block = 237; continue;
            case 86:
              handler = 390;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 264; continue; }
              r13 = r1[1];
              r6 = r1[2];
              r13[1] = r0;
              r6 = r6.p;
              r13 = r6[5];
              r13 = r13 + r5;
              r6[5] = r13;
              r1[3] = r5;
              r14 = r6[0];
              if (r14 == r8) { block = 233; continue; }
              r13 = r14.onProgress;
              if (r13 == r8) { block = 233; continue; }
              r15 = r1[1];
              r16 = r1[2];
              r6 = {done: null, total: null, name: null};
              r17 = r16.p;
              r18 = r17[5];
              r6.done = r18;
              r17 = r17[4];
              r6.total = r17;
              r16 = r16.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[8];
              r16 = Reflect.apply(r17, r10, [r16]);
              r16 = r16.deviceDisplayName;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r10, [r15]);
              r6.name = r15;
              r6 = Reflect.apply(r13, r14, [r6]);
            case 233:
              handler = 390;
              r1[3] = r12;
            case 237:
              handler = 390;
              r6 = r1[1];
              r13 = r6[1];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 264:
              handler = 390;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 283:
              handler = 390;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 292:
              handler = 390;
              if (r3 === r5) { block = 381; continue; }
              if (r3 === r4) { block = 362; continue; }
              r1[2] = r11;
              r6 = H.scope(null);
              r1[1] = r6;
              r13 = r1[0];
              r6[0] = r13;
              r6[1] = r10;
              r6 = r9[14];
              r13 = Reflect.apply(r6, r10, [r13]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 362:
              handler = 390;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 381:
              handler = 390;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 390:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 409; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 409:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 418:
              handler = -1;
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
              r1[5] = r0;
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

  // F38923 · ?anon_0_
  function make38923(env) {
    return H.capture(function fn38923(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 659; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = null;
              if (r13 === r7) { block = 625; continue; }
            case 55:
              handler = 577;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[5];
              if (r12 === r13) { block = 401; continue; }
              if (r5 === r13) { block = 165; continue; }
              if (r4 === r13) { block = 156; continue; }
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 124; continue; }
              r14 = r1[1];
              r14[2] = r0;
              r13 = {ok: true, session: null};
              r15 = r14[2];
              r13.session = r15;
              r14[1] = r13;
              r1[4] = r12;
              block = 272; continue;
            case 124:
              handler = 577;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 147:
              handler = 577;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 156:
              handler = 577;
              r1[4] = r12;
              block = 374; continue;
            case 165:
              handler = 577;
              r14 = r1[1];
              r15 = r1[2];
              r13 = r1[3];
              r6 = r13;
              r1[4] = r12;
              r14[3] = r13;
              r13 = {ok: false, name: null, reason: null, message: null};
              r16 = r14[0];
              r16 = r16.name;
              r13.name = r16;
              r15 = r15.p.p;
              r17 = r15[0];
              r16 = r15[1];
              r16 = r16[10];
              r16 = Reflect.apply(r17, r11, [r16]);
              r17 = r16.failureReasonOf;
              r16 = r14[3];
              r16 = Reflect.apply(r17, r11, [r16]);
              r13.reason = r16;
              r16 = r15[5];
              r15 = r14[3];
              r15 = Reflect.apply(r16, r11, [r15]);
              r13.message = r15;
              r14[1] = r13;
            case 272:
              handler = 577;
              r13 = r1[2];
              r13 = r13.p;
              r14 = r13[14];
              r14 = r14 + r5;
              r13[14] = r14;
              r1[4] = r4;
              r15 = r13[1];
              if (r15 == r8) { block = 370; continue; }
              r14 = r15.onProgress;
              if (r14 == r8) { block = 370; continue; }
              r16 = r1[1];
              r17 = r1[2];
              r13 = {done: null, total: null, name: null};
              r17 = r17.p;
              r18 = r17[14];
              r13.done = r18;
              r17 = r17[13];
              r13.total = r17;
              r16 = r16[0];
              r16 = r16.name;
              r13.name = r16;
              r13 = Reflect.apply(r14, r15, [r13]);
            case 370:
              handler = 577;
              r1[4] = r12;
            case 374:
              handler = 577;
              r13 = r1[1];
              r14 = r13[1];
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 401:
              handler = 577;
              if (r3 === r5) { block = 568; continue; }
              if (r3 === r4) { block = 549; continue; }
              r1[2] = r10;
              r14 = H.scope(null);
              r1[1] = r14;
              r13 = r1[0];
              r14[0] = r13;
              r14[1] = r11;
              r14[2] = r11;
              r15 = r9[1];
              r16 = r15 == r8;
              r14 = void 0;
              if (r16) { block = 464; continue; }
              r14 = r15.shouldContinue;
            case 464:
              handler = 577;
              if (!r14) { block = 499; continue; }
              r15 = r9[1];
              r14 = r15.shouldContinue;
              r14 = Reflect.apply(r14, r15, []);
              if (r14) { block = 499; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 499:
              handler = 577;
              r1[4] = r5;
              r14 = r10.p.p;
              r14 = r14[10];
              r13 = r13.dev;
              r14 = Reflect.apply(r14, r11, [r13]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 549:
              handler = 577;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 568:
              handler = 577;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 577:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 616; continue; }
              if (r5 === r13) { block = 607; continue; }
              r1[5] = r4;
              block = 55; continue;
            case 607:
              handler = -1;
              r1[5] = r5;
              block = 55; continue;
            case 616:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 625:
              handler = -1;
              if (r3 === r5) { block = 657; continue; }
              if (r3 === r4) { block = 645; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 645:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 657:
              handler = -1;
              throw r0;
            case 659:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  return make1739(void 0);
};
