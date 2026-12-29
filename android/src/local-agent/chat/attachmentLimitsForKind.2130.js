// Metro 2130 · attachmentLimitsForKind
module.exports = function(H) {
  // F2131
  function make2131(env) {
    return H.capture(function module2130(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ATTACHMENT_MAX_FILE_BYTES = void 0;
      exports.ATTACHMENT_MAX_TOTAL_BYTES = void 0;
      exports.VIDEO_MAX_FILE_BYTES = void 0;
      exports.VIDEO_MAX_TOTAL_BYTES = void 0;
      exports.attachmentLimitsForKind = make14992(scope);
      exports.formatAttachmentSize = make14993(void 0);
      exports.ATTACHMENT_MAX_FILE_BYTES = 10485760;
      scope[0] = 10485760;
      exports.ATTACHMENT_MAX_TOTAL_BYTES = 20971520;
      scope[1] = 20971520;
      exports.VIDEO_MAX_FILE_BYTES = 52428800;
      scope[2] = 52428800;
      exports.VIDEO_MAX_TOTAL_BYTES = 104857600;
      scope[3] = 104857600;
      return void 0;
    }, env);
  }

  // F14992 · attachmentLimitsForKind
  function make14992(env) {
    return H.capture(function attachmentLimitsForKind(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r2 = "video";
      r1 = arg1;
      if (!(r1 === r2)) {
        r1 = {maxFileBytes: null, maxTotalBytes: null};
        r0 = r3[0];
        r1.maxFileBytes = r0;
        r0 = r3[1];
        r1.maxTotalBytes = r0;
      } else {
        r2 = {maxFileBytes: null, maxTotalBytes: null};
        r0 = r3[2];
        r2.maxFileBytes = r0;
        r0 = r3[3];
        r2.maxTotalBytes = r0;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F14993 · formatAttachmentSize
  function make14993(env) {
    return H.capture(function formatAttachmentSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r1 = 1048576;
      if (!(r2 >= r1)) {
        r0 = 1024;
        if (!(r2 >= r0)) {
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "B";
          r3 = "";
          r3 = Reflect.apply(r5, r3, [r2, r4]);
          return r3;
        }
        r3 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.round;
        r0 = r2 / r0;
        r6 = Reflect.apply(r4, r5, [r0]);
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = "KB";
        r3 = "";
        r3 = Reflect.apply(r5, r3, [r6, r4]);
        return r3;
      }
      r0 = r2 / r1;
      r2 = r0.toFixed;
      r1 = 1;
      r5 = Reflect.apply(r2, r0, [r1]);
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = "MB";
      r2 = "";
      r2 = Reflect.apply(r4, r2, [r5, r3]);
      return r2;
    }, env);
  }

  return make2131(void 0);
};
