// Metro 2458 · identitySyncPatch
module.exports = function(H) {
  // F2459
  function make2459(env) {
    return H.capture(function module2458(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_identitySyncPatch = make16973(scope);
      scope[3] = fn_identitySyncPatch;
      scope[4] = make16975(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.identitySyncPatch = fn_identitySyncPatch;
      exports.requestIdentitySync = make16974(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F16973 · identitySyncPatch
  function make16973(env) {
    return H.capture(function identitySyncPatch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 382; continue; }
            if (!(typeof r2 === "object")) { block = 382; continue; }
            r1 = r2.ok;
            r0 = true;
            if (!(r1 === r0)) { block = 378; continue; }
            r1 = r2.instanceId;
            r3 = "";
            r5 = r3;
            if (!(typeof r1 === "string")) { block = 65; continue; }
            r4 = r2.instanceId;
            r1 = r4.trim;
            r5 = Reflect.apply(r1, r4, []);
          case 65:
            r1 = r2.token;
            r7 = r3;
            if (!(typeof r1 === "string")) { block = 88; continue; }
            r7 = r2.token;
          case 88:
            r1 = r2.deviceCredential;
            r4 = r3;
            if (!(typeof r1 === "string")) { block = 111; continue; }
            r4 = r2.deviceCredential;
          case 111:
            if (!r5) { block = 120; continue; }
            if (!r7) { block = 120; continue; }
            if (r4) { block = 124; continue; }
          case 120:
            r0 = null;
            return r0;
          case 124:
            r1 = r2.keyId;
            if (!(typeof r1 === "string")) { block = 144; continue; }
            r3 = r2.keyId;
          case 144:
            r1 = arg2;
            if (!r1) { block = 160; continue; }
            if (!r3) { block = 160; continue; }
            if (!(r3 === r1)) { block = 374; continue; }
          case 160:
            r1 = {instanceId: null, token: null, cookie: null, deviceCredential: null};
            r1.instanceId = r5;
            r1.token = r7;
            r5 = r2.cookie;
            if (!(typeof r5 === "string")) { block = 201; continue; }
            r5 = r2.cookie;
            if (r5) { block = 227; continue; }
          case 201:
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "dsh_lan=";
            r5 = Reflect.apply(r6, r5, [r7]);
            block = 233; continue;
          case 227:
            r5 = r2.cookie;
          case 233:
            r1.cookie = r5;
            r1.deviceCredential = r4;
            if (!r3) { block = 250; continue; }
            r1.keyId = r3;
          case 250:
            r3 = r2.credentialExpiresAt;
            if (!(typeof r3 === "number")) { block = 276; continue; }
            r3 = r2.credentialExpiresAt;
            r1.credentialExpiresAt = r3;
          case 276:
            r3 = env;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[2];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.sanitizePermissions;
            r3 = r2.permissions;
            r3 = Reflect.apply(r4, r0, [r3]);
            if (r3 === r0) { block = 325; continue; }
            r1.permissions = r3;
          case 325:
            r3 = r2.serverTime;
            if (!(typeof r3 === "number")) { block = 372; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Date");
            r3 = r4.now;
            r3 = Reflect.apply(r3, r4, []);
            r2 = r2.serverTime;
            r2 = r3 - r2;
            r1.clockSkewMs = r2;
          case 372:
            return r1;
          case 374:
            r0 = null;
            return r0;
          case 378:
            r0 = null;
            return r0;
          case 382:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F16974 · requestIdentitySync
  function make16974(env) {
    return H.capture(function requestIdentitySync(arg1, arg2) {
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

  // F16975 · _requestIdentitySync
  function make16975(env) {
    return H.capture(function _requestIdentitySync() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27387(r4);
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

  // F27387
  function make27387(env) {
    return H.capture(function fn27387(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make34264(scope));
    }, env);
  }

  // F34264 · ?anon_0_
  function make34264(env) {
    return H.capture(function fn34264(arg1, arg2) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 690; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = globalThis;
              r11 = "";
              r10 = true;
              r9 = 405;
              r8 = 404;
              if (r6 === r7) { block = 656; continue; }
            case 69:
              handler = 628;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r15 === r6) { block = 403; continue; }
              if (r5 === r6) { block = 384; continue; }
              if (r4 === r6) { block = 197; continue; }
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 165; continue; }
              r6 = r1[2];
              r16 = r1[3];
              r6[3] = r0;
              r17 = r16[3];
              r16 = r6[3];
              r6 = r6[1];
              r6 = r6.keyId;
              r16 = Reflect.apply(r17, r13, [r16, r6]);
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 165:
              handler = 628;
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 188:
              handler = 628;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 197:
              handler = 628;
              if (r3 === r5) { block = 375; continue; }
              if (r3 === r4) { block = 352; continue; }
              r6 = r1[2];
              r6[2] = r0;
              r6 = r6[2];
              r6 = r6.status;
              if (r6 === r8) { block = 333; continue; }
              r6 = r1[2];
              r6 = r6[2];
              r6 = r6.status;
              if (r6 === r9) { block = 333; continue; }
              r6 = r1[2];
              r6 = r6[2];
              r6 = r6.ok;
              if (r6) { block = 284; continue; }
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 284:
              handler = 628;
              r6 = r1[2];
              r17 = r6[0];
              r16 = r17.unwrap;
              r6 = r6[2];
              r16 = Reflect.apply(r16, r17, [r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 333:
              handler = 628;
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 352:
              handler = 628;
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 375:
              handler = 628;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 384:
              handler = 628;
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 403:
              handler = 628;
              if (r3 === r5) { block = 619; continue; }
              if (r3 === r4) { block = 600; continue; }
              r1[3] = r14;
              r6 = H.scope(null);
              r1[2] = r6;
              r18 = r1[0];
              r6[0] = r18;
              r21 = r1[1];
              r6[1] = r21;
              r6[2] = r13;
              r6[3] = r13;
              r1[4] = r5;
              r17 = r18.request;
              r22 = r14[0];
              r20 = r14[1];
              r6 = r20[3];
              r6 = Reflect.apply(r22, r13, [r6]);
              r19 = r6.API_BASE;
              r6 = r20[3];
              r6 = Reflect.apply(r22, r13, [r6]);
              r6 = r6.PATH;
              r16 = r6.deviceCredentialSyncIdentity;
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r16 = Reflect.apply(r6, r11, [r19, r16]);
              r6 = {method: "POST", headers: null, body: "{}"};
              r19 = {};
              r20 = r20[4];
              r20 = Reflect.apply(r22, r13, [r20]);
              r20 = r20.authHeaders;
              r23 = Reflect.apply(r20, r13, [r21, r10]);
              r24 = r19;
              r20 = H.spread(r24, r23);
              r6.headers = r19;
              r16 = Reflect.apply(r17, r18, [r16, r6]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 600:
              handler = 628;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 619:
              handler = 628;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 628:
              handler = -1;
              r6 = caught;
              r16 = r1[4];
              if (r15 === r16) { block = 647; continue; }
              r1[5] = r5;
              block = 69; continue;
            case 647:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 656:
              handler = -1;
              if (r3 === r5) { block = 688; continue; }
              if (r3 === r4) { block = 676; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 676:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 688:
              handler = -1;
              throw r0;
            case 690:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  return make2459(void 0);
};
