// Metro 1226 · compressPlain
module.exports = function(H) {
  // F1227
  function make1227(env) {
    return H.capture(function module1226(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ACCEPT_ENC_HEADER = void 0;
      exports.ACCEPT_ENC_VALUE = void 0;
      exports.PLAIN_GZIP_MIN_BYTES = void 0;
      exports.PLAIN_Z_GZIP = void 0;
      exports.compressPlain = make9378(scope);
      exports.decompressPlain = make9379(scope);
      exports.PLAIN_GZIP_MIN_BYTES = 1024;
      scope[2] = 1024;
      exports.PLAIN_Z_GZIP = "g";
      scope[3] = "g";
      exports.ACCEPT_ENC_HEADER = "X-Dsh-Accept-Enc";
      exports.ACCEPT_ENC_VALUE = "g";
      return void 0;
    }, env);
  }

  // F9378 · compressPlain
  function make9378(env) {
    return H.capture(function compressPlain(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = arg1;
              r4 = void 0;
              r3 = void 0;
              r5 = r1.length;
              r0 = r2[2];
              if (r5 < r0) { block = 114; continue; }
              handler = 100;
              r5 = r2[0];
              r0 = r2[1];
              r0 = r0[0];
              r0 = Reflect.apply(r5, r4, [r0]);
              r0 = r0.gzipSync;
              r3 = Reflect.apply(r0, r4, [r1]);
              handler = -1;
              r0 = r3;
              r4 = r0.length;
              r0 = r1.length;
              if (r4 >= r0) { block = 88; continue; }
              r0 = {payload: null, z: null};
              r0.payload = r3;
              r2 = r2[3];
              r0.z = r2;
              return r0;
            case 88:
              handler = -1;
              r0 = {payload: null};
              r0.payload = r1;
              return r0;
            case 100:
              handler = -1;
              r0 = caught;
              r0 = {payload: null};
              r0.payload = r1;
              return r0;
            case 114:
              handler = -1;
              r0 = {payload: null};
              r0.payload = r1;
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

  // F9379 · decompressPlain
  function make9379(env) {
    return H.capture(function decompressPlain(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r8 = arg2;
      r0 = void 0;
      if (!(r8 === r0)) {
        r1 = null;
        if (!(r8 === r1)) {
          r4 = "";
          if (!(r8 === r4)) {
            r4 = env;
            r5 = r4[3];
            if (!(r8 === r5)) {
              r5 = globalThis;
              r7 = H.globalValue("Error");
              r6 = H.globalValue("String");
              r8 = Reflect.apply(r6, r0, [r8]);
              r5 = H.globalValue("HermesInternal");
              r6 = r5.concat;
              r5 = "unknown plain compression: ";
              r10 = Reflect.apply(r6, r5, [r8]);
              r6 = void 0;
              r11 = r6;
              r5 = Reflect.construct(r7, [r10]);
              r5 = H.isObject(r5) ? r5 : r6;
              throw r5;
            }
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[1];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.measureSync;
            r4 = "e2ee.gunzip";
            r3 = make21973(r3);
            r3 = Reflect.apply(r5, r0, [r4, r3]);
            return r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F21973
  function make21973(env) {
    return H.capture(function fn21973() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_gunzipSync = value4.gunzipSync;
      const value5 = env[0];
      return get_gunzipSync(value5);
    }, env);
  }

  return make1227(void 0);
};
