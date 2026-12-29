// Metro 1768 · noteRequestTraffic
module.exports = function(H) {
  // F1769
  function make1769(env) {
    return H.capture(function module1768(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.noteRequestTraffic = make12199(scope);
      return void 0;
    }, env);
  }

  // F12199 · noteRequestTraffic
  function make12199(env) {
    return H.capture(function noteRequestTraffic(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arg1;
            r9 = r4[0];
            r8 = r4[1];
            r4 = r8[0];
            r1 = void 0;
            r4 = Reflect.apply(r9, r1, [r4]);
            r5 = r4.classifyApiTraffic;
            r4 = r7.path;
            r10 = Reflect.apply(r5, r1, [r4]);
            if (!r10) { block = 52; continue; }
            r4 = r7.deviceId;
            if (r4) { block = 54; continue; }
          case 52:
            return r1;
          case 54:
            r4 = r7.init;
            r2 = null;
            r3 = r4 == r2;
            r6 = void 0;
            if (r3) { block = 76; continue; }
            r6 = r4.body;
          case 76:
            r0 = 0;
            r5 = 0;
            if (!(typeof r6 === "string")) { block = 108; continue; }
            r4 = r8[0];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.utf8Bytes;
            r5 = Reflect.apply(r4, r1, [r6]);
          case 108:
            r6 = r7.response;
            r4 = 0;
            if (!r6) { block = 154; continue; }
            r6 = r8[1];
            r6 = Reflect.apply(r9, r1, [r6]);
            r11 = r6.responseBodyBytes;
            r6 = r7.response;
            r6 = Reflect.apply(r11, r1, [r6]);
            if (!(r6 == r2)) { block = 151; continue; }
            r6 = 0;
          case 151:
            r4 = r6;
          case 154:
            r11 = r5 + r4;
            if (r11 <= r0) { block = 252; continue; }
            r4 = r8[2];
            r4 = Reflect.apply(r9, r1, [r4]);
            r6 = r4.recordTransferBytes;
            r5 = r7.deviceId;
            r4 = {bytes: null, category: null, detail: null, line: null};
            r4.bytes = r11;
            r11 = r10.category;
            r4.category = r11;
            r10 = r10.detail;
            r4.detail = r10;
            r8 = r8[0];
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r8.lineOfChannel;
            r7 = r7.channel;
            r7 = Reflect.apply(r8, r1, [r7]);
            r4.line = r7;
            r4 = Reflect.apply(r6, r1, [r5, r4]);
            return r1;
          case 252:
            return r1;
        }
      }
    }, env);
  }

  return make1769(void 0);
};
