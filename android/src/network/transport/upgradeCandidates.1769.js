// Metro 1769 · upgradeCandidates
module.exports = function(H) {
  // F1770
  function make1770(env) {
    return H.capture(function module1769(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make12200(scope);
      const fn_upgradeCandidates = make12202(void 0);
      scope[9] = fn_upgradeCandidates;
      const fn_upgradePatch = make12203(scope);
      scope[10] = fn_upgradePatch;
      scope[11] = make12205(scope);
      scope[12] = make12207(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.noteCredentialSuccess = make12201(scope);
      exports.recoverRejectedCredential = make12206(scope);
      exports.upgradeCandidates = fn_upgradeCandidates;
      exports.upgradePatch = fn_upgradePatch;
      exports.upgradeSessionCredential = make12204(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 8000;
      scope[4] = 3;
      scope[5] = 600000;
      const global_WeakMap = H.globalValue("WeakMap");
      const value5 = Reflect.construct(global_WeakMap, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[6] = value6;
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[8] = value8;
      return void 0;
    }, env);
  }

  // F12200 · clearCredentialRejectStreak
  function make12200(env) {
    return H.capture(function clearCredentialRejectStreak(arg1) {
      delete arg1["credentialRejectStreak"];
      const value = env[6];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F12201 · noteCredentialSuccess
  function make12201(env) {
    return H.capture(function noteCredentialSuccess(arg1) {
      delete arg1["credentialRejectStreak"];
      const value = env[6];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F12202 · upgradeCandidates
  function make12202(env) {
    return H.capture(function upgradeCandidates(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r6 = void 0;
              r7 = void 0;
              r0 = globalThis;
              r4 = H.globalValue("Set");
              r2 = r1.relayBaseUrl;
              r3 = [];
              r3[0] = r2;
              r2 = r1.customRouteUrl;
              r3[1] = r2;
              r8 = H.globalValue("Array");
              r5 = r8.isArray;
              r2 = r1.relayUrls;
              r2 = Reflect.apply(r5, r8, [r2]);
              if (r2) { block = 70; continue; }
              r5 = [];
              block = 76; continue;
            case 70:
              handler = -1;
              r5 = r1.relayUrls;
            case 76:
              handler = -1;
              r11 = 2;
              r13 = r3;
              r12 = r5;
              r8 = H.append(r13, r12, r11);
              r9 = H.globalValue("Array");
              r5 = r9.isArray;
              r2 = r1.customRoutes;
              r2 = Reflect.apply(r5, r9, [r2]);
              if (r2) { block = 120; continue; }
              r2 = [];
              block = 141; continue;
            case 120:
              handler = -1;
              r10 = r1.customRoutes;
              r9 = r10.map;
              r5 = make23613(r6);
              r2 = Reflect.apply(r9, r10, [r5]);
            case 141:
              handler = -1;
              r5 = make23612(r6);
              r13 = r3;
              r12 = r2;
              r11 = r8;
              r2 = H.append(r13, r12, r11);
              r2 = r3.map;
              r8 = Reflect.apply(r2, r3, [r5]);
              r3 = r8.filter;
              r2 = H.globalValue("Boolean");
              r13 = Reflect.apply(r3, r8, [r2]);
              r3 = void 0;
              r14 = r3;
              r2 = Reflect.construct(r4, [r13]);
              r4 = H.isObject(r2) ? r2 : r3;
              r0 = H.globalValue("Set");
              r2 = void 0;
              r14 = r2;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r2;
              r0 = [];
              r2 = r1.baseUrl;
              r8 = [];
              r8[0] = r2;
              r1 = r1.lanBaseUrl;
              r8[1] = r1;
              r1 = r8;
              r2 = H.begin(r1);
            case 254:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r6) { block = 345; continue; }
              handler = 338;
              r8 = Reflect.apply(r5, r6, [r8]);
              r7 = r8;
              if (!r8) { block = 336; continue; }
              r9 = r3.has;
              r8 = r7;
              r8 = Reflect.apply(r9, r3, [r8]);
              if (r8) { block = 336; continue; }
              r9 = r4.has;
              r8 = r7;
              r8 = Reflect.apply(r9, r4, [r8]);
              if (r8) { block = 336; continue; }
              r8 = r3.add;
              r9 = r7;
              r8 = Reflect.apply(r8, r3, [r9]);
              r8 = r0.push;
              r8 = Reflect.apply(r8, r0, [r9]);
              block = 254; continue;
            case 336:
              handler = 338;
              block = 254; continue;
            case 338:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 345:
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

  // F12203 · upgradePatch
  function make12203(env) {
    return H.capture(function upgradePatch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 412; continue; }
            if (!(typeof r2 === "object")) { block = 412; continue; }
            r1 = r2.ok;
            r0 = true;
            if (!(r1 === r0)) { block = 408; continue; }
            r1 = r2.token;
            r4 = "";
            r8 = r4;
            if (!(typeof r1 === "string")) { block = 58; continue; }
            r8 = r2.token;
          case 58:
            r1 = r2.deviceCredential;
            r5 = r4;
            if (!(typeof r1 === "string")) { block = 81; continue; }
            r5 = r2.deviceCredential;
          case 81:
            r1 = r2.keyId;
            if (!(typeof r1 === "string")) { block = 101; continue; }
            r4 = r2.keyId;
          case 101:
            if (!r8) { block = 122; continue; }
            if (!r5) { block = 122; continue; }
            if (!r4) { block = 122; continue; }
            r3 = arg2;
            r1 = r3.deviceKey;
            if (r1) { block = 126; continue; }
          case 122:
            r0 = null;
            return r0;
          case 126:
            r1 = r3.keyId;
            if (!(r4 === r1)) { block = 404; continue; }
            r1 = {token: null, cookie: null, deviceCredential: null, proto: 2, keyId: null, deviceKey: null};
            r1.token = r8;
            r6 = r2.cookie;
            if (!(typeof r6 === "string")) { block = 176; continue; }
            r6 = r2.cookie;
            if (r6) { block = 202; continue; }
          case 176:
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r7 = r6.concat;
            r6 = "dsh_lan=";
            r6 = Reflect.apply(r7, r6, [r8]);
            block = 208; continue;
          case 202:
            r6 = r2.cookie;
          case 208:
            r1.cookie = r6;
            r1.deviceCredential = r5;
            r1.keyId = r4;
            r3 = r3.deviceKey;
            r1.deviceKey = r3;
            r3 = r2.credentialExpiresAt;
            if (!(typeof r3 === "number")) { block = 256; continue; }
            r3 = r2.credentialExpiresAt;
            r1.credentialExpiresAt = r3;
          case 256:
            r3 = env;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[2];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.sanitizePermissions;
            r3 = r2.permissions;
            r3 = Reflect.apply(r4, r0, [r3]);
            if (r3 === r0) { block = 305; continue; }
            r1.permissions = r3;
          case 305:
            r3 = r2.serverTime;
            if (!(typeof r3 === "number")) { block = 352; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r4 = Reflect.apply(r3, r4, []);
            r3 = r2.serverTime;
            r3 = r4 - r3;
            r1.clockSkewMs = r3;
          case 352:
            r3 = r2.instanceId;
            if (!(typeof r3 === "string")) { block = 402; continue; }
            r4 = r2.instanceId;
            r3 = r4.trim;
            r3 = Reflect.apply(r3, r4, []);
            if (!r3) { block = 402; continue; }
            r3 = r2.instanceId;
            r2 = r3.trim;
            r2 = Reflect.apply(r2, r3, []);
            r1.instanceId = r2;
          case 402:
            return r1;
          case 404:
            r0 = null;
            return r0;
          case 408:
            r0 = null;
            return r0;
          case 412:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F12204 · upgradeSessionCredential
  function make12204(env) {
    return H.capture(function upgradeSessionCredential(arg1) {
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

  // F12205 · _upgradeSessionCredential
  function make12205(env) {
    return H.capture(function _upgradeSessionCredential() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23614(r4);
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

  // F12206 · recoverRejectedCredential
  function make12206(env) {
    return H.capture(function recoverRejectedCredential(arg1, arg2, arg3, arg4) {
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

  // F12207 · _recoverRejectedCredential
  function make12207(env) {
    return H.capture(function _recoverRejectedCredential() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23615(r4);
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

  // F23612 · normalize
  function make23612(env) {
    return H.capture(function normalize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r2)) {
        r2 = "";
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F23613
  function make23613(env) {
    return H.capture(function fn23613(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.url;
      }
      return r1;
    }, env);
  }

  // F23614
  function make23614(env) {
    return H.capture(function fn23614(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make32219(scope));
    }, env);
  }

  // F23615
  function make23615(env) {
    return H.capture(function fn23615(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      return H.generator(make32220(scope));
    }, env);
  }

  // F32219 · ?anon_0_
  function make32219(env) {
    return H.capture(function fn32219(arg1) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1648; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 0;
              r19 = void 0;
              r18 = 4;
              r17 = "";
              r16 = globalThis;
              r15 = 96;
              r14 = "default";
              r13 = env.p;
              r12 = 8;
              r11 = 5;
              r10 = 6;
              r9 = 405;
              r8 = 404;
              if (r21 === r7) { block = 1614; continue; }
            case 86:
              handler = 1566;
              r2 = r4;
              r1[8] = r4;
              r21 = r1[7];
              if (r20 === r21) { block = 968; continue; }
              if (r5 === r21) { block = 802; continue; }
              if (r4 === r21) { block = 782; continue; }
              if (r7 === r21) { block = 773; continue; }
              if (r18 === r21) { block = 496; continue; }
              if (r11 === r21) { block = 294; continue; }
              if (r3 === r5) { block = 285; continue; }
              if (r3 === r4) { block = 255; continue; }
              r21 = r1[3];
              r22 = r1[4];
              r21[8] = r0;
              r24 = r22[10];
              r23 = r21[8];
              r22 = r21[3];
              r22 = Reflect.apply(r24, r19, [r23, r22]);
              r21[9] = r22;
              r21 = r21[9];
              if (!r21) { block = 217; continue; }
              r21 = r1[3];
              r22 = r1[4];
              r23 = r22[8];
              r22 = r23.delete;
              r21 = r21[2];
              r21 = Reflect.apply(r22, r23, [r21]);
            case 217:
              handler = 1566;
              r21 = r1[3];
              r22 = r21[9];
              r1[6] = r20;
              r21 = r1[1];
              H.close(r21, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 255:
              handler = 1566;
              r1[6] = r20;
              r21 = r1[1];
              H.close(r21, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 285:
              handler = 1566;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 294:
              handler = 1566;
              if (r3 === r5) { block = 487; continue; }
              if (r3 === r4) { block = 457; continue; }
              r21 = r1[3];
              r21[7] = r0;
              r21 = r21[7];
              r21 = r21.status;
              if (r21 === r8) { block = 431; continue; }
              r21 = r1[3];
              r21 = r21[7];
              r21 = r21.status;
              if (r21 === r9) { block = 431; continue; }
              r21 = r1[3];
              r21 = r21[7];
              r21 = r21.ok;
              if (r21) { block = 371; continue; }
              r1[6] = r20;
              block = 1403; continue;
            case 371:
              handler = 1566;
              r21 = r1[3];
              r22 = r21[7];
              r21 = r22.json;
              r23 = Reflect.apply(r21, r22, []);
              r22 = r23.catch;
              r21 = make36803(r19);
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 431:
              handler = 1566;
              r1[6] = r20;
              r21 = r1[1];
              H.close(r21, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              return r21;
            case 457:
              handler = 1566;
              r1[6] = r20;
              r21 = r1[1];
              H.close(r21, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 487:
              handler = 1566;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 496:
              handler = 1566;
              if (r3 === r5) { block = 764; continue; }
              if (r3 === r4) { block = 734; continue; }
              if (r0) { block = 522; continue; }
              r1[6] = r20;
              block = 1403; continue;
            case 522:
              handler = 1566;
              r25 = r1[3];
              r21 = r1[4];
              r23 = r21[0];
              r22 = r21[1];
              r22 = r22[7];
              r22 = Reflect.apply(r23, r19, [r22]);
              r24 = r22.requestWithTimeout;
              r27 = r25[6];
              r23 = r21[0];
              r22 = r21[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r19, [r22]);
              r26 = r22.API_BASE;
              r23 = r21[0];
              r22 = r21[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.PATH;
              r23 = r22.deviceCredentialUpgrade;
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r23 = Reflect.apply(r22, r17, [r27, r26, r23]);
              r22 = {method: "POST", headers: null, body: null};
              r26 = {"content-type": "application/json"};
              r28 = r21[0];
              r27 = r21[1];
              r27 = r27[9];
              r27 = Reflect.apply(r28, r19, [r27]);
              r28 = r27.authHeaders;
              r27 = r25[0];
              r30 = Reflect.apply(r28, r19, [r27]);
              r31 = r26;
              r27 = H.spread(r31, r30);
              r22.headers = r26;
              r25 = r25[5];
              r22.body = r25;
              r21 = r21[3];
              r22 = Reflect.apply(r24, r19, [r23, r22, r21]);
              r1[7] = r11;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 734:
              handler = 1566;
              r1[6] = r20;
              r21 = r1[1];
              H.close(r21, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 764:
              handler = 1566;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 773:
              handler = 1566;
              r1[6] = r20;
              block = 1403; continue;
            case 782:
              handler = 1566;
              r21 = r1[5];
              r6 = r21;
              r1[6] = r20;
              r22 = r1[1];
              H.close(r22, true);
              throw r21;
            case 802:
              handler = 1566;
              if (r3 === r5) { block = 959; continue; }
              if (r3 === r4) { block = 940; continue; }
              r21 = r1[3];
              r22 = r1[4];
              r24 = r22[0];
              r23 = r22[1];
              r23 = r23[4];
              r23 = Reflect.apply(r24, r19, [r23]);
              r25 = r23.createDeviceSecret;
              r24 = r22[0];
              r23 = r22[1];
              r23 = r23[3];
              r23 = Reflect.apply(r24, r19, [r23]);
              r23 = r23.randomKey;
              r24 = Reflect.apply(r23, r19, []);
              r26 = r22[0];
              r23 = r22[1];
              r23 = r23[3];
              r23 = Reflect.apply(r26, r19, [r23]);
              r23 = r23.randomBytes;
              r23 = Reflect.apply(r23, r19, [r12]);
              r23 = Reflect.apply(r25, r19, [r24, r23]);
              r21[3] = r23;
              r24 = r22[8];
              r23 = r24.set;
              r22 = r21[2];
              r21 = r21[3];
              r21 = Reflect.apply(r23, r24, [r22, r21]);
              block = 1192; continue;
            case 940:
              handler = 1566;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 959:
              handler = 1566;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 968:
              handler = 1566;
              if (r3 === r5) { block = 1557; continue; }
              if (r3 === r4) { block = 1538; continue; }
              r1[4] = r13;
              r21 = H.scope(null);
              r1[3] = r21;
              r22 = r1[0];
              r21[0] = r22;
              r21[1] = r19;
              r21[2] = r19;
              r21[3] = r19;
              r21[4] = r19;
              r21[5] = r19;
              r21[6] = r19;
              r21[7] = r19;
              r21[8] = r19;
              r21[9] = r19;
              r23 = r22.proto;
              if (r23 === r4) { block = 1523; continue; }
              r23 = r13[9];
              r23 = Reflect.apply(r23, r19, [r22]);
              r21[1] = r23;
              r23 = r23.length;
              if (r23) { block = 1089; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              return r23;
            case 1089:
              handler = 1566;
              r24 = r22.deviceId;
              if (r24) { block = 1102; continue; }
              r24 = r22.instanceId;
            case 1102:
              handler = 1566;
              if (r24) { block = 1108; continue; }
              r24 = r14;
            case 1108:
              handler = 1566;
              r21[2] = r24;
              r23 = r13[8];
              r22 = r23.get;
              r22 = Reflect.apply(r22, r23, [r24]);
              r21[3] = r22;
              r21 = r21[3];
              if (r21) { block = 1192; continue; }
              r22 = r13[0];
              r21 = r13[1];
              r21 = r21[3];
              r21 = Reflect.apply(r22, r19, [r21]);
              r21 = r21.warmUpRandom;
              r22 = Reflect.apply(r21, r19, [r15]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1192:
              handler = 1566;
              r21 = r1[3];
              r22 = r1[4];
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[5];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.deviceIdentity;
              r22 = Reflect.apply(r22, r19, []);
              r21[4] = r22;
              r24 = H.globalValue("JSON");
              r23 = r24.stringify;
              r21 = r21[0];
              r26 = r21.deviceId;
              if (r26) { block = 1257; continue; }
              r26 = r17;
            case 1257:
              handler = 1566;
              r22 = {device: null, deviceKey: null, keyId: null};
              r25 = {deviceId: null, model: null, platform: null, osVersion: null, appVersion: null};
              r21 = r1[3];
              r25.deviceId = r26;
              r26 = r21[4];
              r26 = r26.model;
              r25.model = r26;
              r26 = r21[4];
              r26 = r26.platform;
              r25.platform = r26;
              r26 = r21[4];
              r26 = r26.osVersion;
              r25.osVersion = r26;
              r26 = r21[4];
              r26 = r26.appVersion;
              r25.appVersion = r26;
              r22.device = r25;
              r25 = r21[3];
              r25 = r25.deviceKey;
              r22.deviceKey = r25;
              r25 = r21[3];
              r25 = r25.keyId;
              r22.keyId = r25;
              r22 = Reflect.apply(r23, r24, [r22]);
              r21[5] = r22;
              r21 = r21[1];
              r1[2] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[2] = r22;
              r1[1] = r21;
            case 1403:
              handler = 1566;
              r21 = r1[2];
              r22 = r1[1];
              step = H.next(r22); if (step) { r21 = step.value; } else { r22 = r21 = void 0; };
              r1[1] = r22;
              if (r22 === r19) { block = 1508; continue; }
              r22 = r1[3];
              r22[6] = r21;
              r21 = r1[4];
              r1[6] = r4;
              r24 = r21[0];
              r23 = r21[1];
              r23 = r23[6];
              r23 = Reflect.apply(r24, r19, [r23]);
              r24 = r23.credentialTargetMatches;
              r23 = r22[0];
              r22 = r22[6];
              r21 = r21[3];
              r22 = Reflect.apply(r24, r19, [r23, r22, r21]);
              r1[7] = r18;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1508:
              handler = 1566;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              return r21;
            case 1523:
              handler = 1566;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              return r21;
            case 1538:
              handler = 1566;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1557:
              handler = 1566;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1566:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[5] = r21;
              r21 = r1[6];
              if (r20 === r21) { block = 1605; continue; }
              if (r5 === r21) { block = 1596; continue; }
              r1[7] = r7;
              block = 86; continue;
            case 1596:
              handler = -1;
              r1[7] = r4;
              block = 86; continue;
            case 1605:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1614:
              handler = -1;
              if (r3 === r5) { block = 1646; continue; }
              if (r3 === r4) { block = 1634; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1634:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1646:
              handler = -1;
              throw r0;
            case 1648:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F32220 · ?anon_0_
  function make32220(env) {
    return H.capture(function fn32220(arg1, arg2, arg3, arg4) {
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
              if (r0 === r4) { block = 490; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 453; continue; }
              handler = 442;
              r2 = r4;
              r1[5] = r4;
              r13 = 1;
              if (r3 === r13) { block = 433; continue; }
              if (r3 === r4) { block = 414; continue; }
              r8 = r1[0];
              r9 = r1[1];
              r11 = r1[2];
              r12 = r1[3];
              r10 = null;
              r14 = r12 == r10;
              r7 = void 0;
              r5 = void 0;
              if (r14) { block = 98; continue; }
              r5 = r12.aborted;
            case 98:
              handler = 442;
              if (r5) { block = 395; continue; }
              r5 = 401;
              if (!(r11 === r5)) { block = 395; continue; }
              r5 = "unauthorized";
              if (r9 === r5) { block = 140; continue; }
              r5 = "e2ee-unknown-device";
              if (!(r9 === r5)) { block = 376; continue; }
            case 140:
              handler = 442;
              r5 = r8.credentialRevokedAt;
              if (r5) { block = 357; continue; }
              r5 = env.p;
              r9 = globalThis;
              r14 = H.globalValue("Date");
              r11 = r14.now;
              r15 = Reflect.apply(r11, r14, []);
              r14 = r5[6];
              r11 = r14.get;
              r11 = Reflect.apply(r11, r14, [r8]);
              r17 = r11 !== r7;
              if (!r17) { block = 205; continue; }
              r16 = r15 - r11;
              r11 = r5[5];
              r17 = r16 > r11;
            case 205:
              handler = 442;
              r16 = 0;
              r11 = 0;
              if (r17) { block = 234; continue; }
              r17 = r8.credentialRejectStreak;
              r1[4] = r17;
              if (!(r17 == r10)) { block = 230; continue; }
              r1[4] = r16;
            case 230:
              handler = 442;
              r11 = r1[4];
            case 234:
              handler = 442;
              r11 = r11 + r13;
              r8.credentialRejectStreak = r11;
              r13 = r14.set;
              r13 = Reflect.apply(r13, r14, [r8, r15]);
              r13 = r12 == r10;
              r10 = void 0;
              if (r13) { block = 270; continue; }
              r10 = r12.aborted;
            case 270:
              handler = 442;
              if (r10) { block = 338; continue; }
              r10 = r5[4];
              if (r11 < r10) { block = 338; continue; }
              r10 = H.globalValue("Date");
              r9 = r10.now;
              r9 = Reflect.apply(r9, r10, []);
              r8.credentialRevokedAt = r9;
              r9 = "unpaired";
              r8.credentialRevokedReason = r9;
              r5 = r5[7];
              r5 = Reflect.apply(r5, r7, [r8]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 338:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 357:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 376:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 395:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 414:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 433:
              handler = 442;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 442:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 453:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 488; continue; }
              if (r3 === r4) { block = 476; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 476:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 488:
              handler = -1;
              throw r0;
            case 490:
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

  // F36803
  function make36803(env) {
    return H.capture(function fn36803() {
      return null;
    }, env);
  }

  return make1770(void 0);
};
