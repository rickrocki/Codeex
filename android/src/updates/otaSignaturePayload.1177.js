// Metro 1177 · otaSignaturePayload
module.exports = function(H) {
  // F1178
  function make1178(env) {
    return H.capture(function module1177(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make8966(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OTA_SIGNING_PUBLIC_KEY = void 0;
      exports.hasOtaSigningKey = void 0;
      exports.otaSignaturePayload = make8965(void 0);
      exports.verifyOtaSignature = make8967(scope);
      exports.OTA_SIGNING_PUBLIC_KEY = "MCowBQYDK2VwAyEA4du/+Q9mHK3YW/Jdhncp+Pzk5YjFkY+G5Hv3D5fFTJ0=";
      scope[2] = "MCowBQYDK2VwAyEA4du/+Q9mHK3YW/Jdhncp+Pzk5YjFkY+G5Hv3D5fFTJ0=";
      const value2 = "MCowBQYDK2VwAyEA4du/+Q9mHK3YW/Jdhncp+Pzk5YjFkY+G5Hv3D5fFTJ0=".length;
      const value3 = value2 > 0;
      exports.hasOtaSigningKey = value3;
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F8965 · otaSignaturePayload
  function make8965(env) {
    return H.capture(function otaSignaturePayload(arg1, arg2, arg3) {
      const get_toLowerCase = arg3.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg3, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "dsh-app-ota-v1\n", [arg1, "\n", arg2, "\n", value]);
    }, env);
  }

  // F8966 · publicKeyBytes
  function make8966(env) {
    return H.capture(function publicKeyBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r0 = void 0;
              handler = 262;
              r1 = env;
              r4 = r1[0];
              r2 = r1[1];
              r2 = r2[0];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.base64ToBytes;
              r4 = r1[2];
              r1 = r4.trim;
              r1 = Reflect.apply(r1, r4, []);
              r0 = Reflect.apply(r2, r3, [r1]);
              handler = -1;
              r1 = r0;
              r2 = r1.length;
              r1 = 32;
              if (r2 === r1) { block = 260; continue; }
              r1 = r0;
              r2 = r1.length;
              r1 = 44;
              if (!(r2 === r1)) { block = 237; continue; }
              r1 = r0;
              r1 = r1[0];
              r2 = 48;
              if (!(r1 === r2)) { block = 237; continue; }
              r1 = r0;
              r1 = r1[2];
              if (!(r1 === r2)) { block = 237; continue; }
              r1 = r0;
              r2 = r1[3];
              r1 = 5;
              if (!(r2 === r1)) { block = 237; continue; }
              r1 = r0;
              r2 = r1[4];
              r1 = 6;
              if (!(r2 === r1)) { block = 237; continue; }
              r1 = r0;
              r1 = r1[5];
              r2 = 3;
              if (!(r1 === r2)) { block = 237; continue; }
              r1 = r0;
              r3 = r1[6];
              r1 = 43;
              if (!(r3 === r1)) { block = 237; continue; }
              r1 = r0;
              r3 = r1[7];
              r1 = 101;
              if (!(r3 === r1)) { block = 237; continue; }
              r1 = r0;
              r3 = r1[8];
              r1 = 112;
              if (!(r3 === r1)) { block = 237; continue; }
              r1 = r0;
              r1 = r1[9];
              if (!(r1 === r2)) { block = 237; continue; }
              r1 = r0;
              r2 = r1[10];
              r1 = 33;
              if (!(r2 === r1)) { block = 237; continue; }
              r1 = r0;
              r2 = r1[11];
              r1 = 0;
              if (r2 === r1) { block = 241; continue; }
            case 237:
              handler = -1;
              r1 = null;
              return r1;
            case 241:
              handler = -1;
              r3 = r0;
              r2 = r3.subarray;
              r1 = 12;
              r1 = Reflect.apply(r2, r3, [r1]);
              return r1;
            case 260:
              handler = -1;
              return r0;
            case 262:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F8967 · verifyOtaSignature
  function make8967(env) {
    return H.capture(function verifyOtaSignature(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = void 0;
              r1 = void 0;
              r2 = r0[3];
              if (r2) { block = 18; continue; }
              r2 = false;
              return r2;
            case 18:
              handler = -1;
              r2 = r0[4];
              r4 = Reflect.apply(r2, r6, []);
              if (r4) { block = 33; continue; }
              r2 = false;
              return r2;
            case 33:
              handler = 132;
              r5 = arg2;
              r7 = r0[0];
              r0 = r0[1];
              r2 = r0[0];
              r2 = Reflect.apply(r7, r6, [r2]);
              r3 = r2.base64ToBytes;
              r2 = r5.trim;
              r2 = Reflect.apply(r2, r5, []);
              r1 = Reflect.apply(r3, r6, [r2]);
              handler = 126;
              r5 = arg1;
              r2 = r0[1];
              r2 = Reflect.apply(r7, r6, [r2]);
              r3 = r2.ed25519;
              r2 = r3.verify;
              r0 = r0[0];
              r0 = Reflect.apply(r7, r6, [r0]);
              r0 = r0.utf8Bytes;
              r0 = Reflect.apply(r0, r6, [r5]);
              r0 = Reflect.apply(r2, r3, [r1, r0, r4]);
              handler = -1;
              return r0;
            case 126:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 132:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  return make1178(void 0);
};
