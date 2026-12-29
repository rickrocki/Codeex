// Metro 1850 · normalizeOfficeFile
module.exports = function(H) {
  // F1851
  function make1851(env) {
    return H.capture(function module1850(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make12899(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "MAX_OFFICE_PREVIEW_BYTES", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make12900(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "PDF_RANGE_MIN_BYTES", value3]);
      exports.normalizeOfficeFile = make12898(scope);
      exports.officeKindOfFileName = make12897(scope);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make12901(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "officePreviewTooLarge", value4]);
      const value5 = [];
      const value6 = {suffix: ".docx", kind: "docx"};
      value5[0] = value6;
      const value7 = {suffix: ".xlsx", kind: "xlsx"};
      value5[1] = value7;
      const value8 = {suffix: ".pptx", kind: "pptx"};
      value5[2] = value8;
      const value9 = {suffix: ".pdf", kind: "pdf"};
      value5[3] = value9;
      scope[2] = value5;
      return void 0;
    }, env);
  }

  // F12897 · officeKindOfFileName
  function make12897(env) {
    return H.capture(function officeKindOfFileName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = H.scope(null);
      r2 = arg1;
      r1 = r2.trim;
      r2 = Reflect.apply(r1, r2, []);
      r1 = r2.toLowerCase;
      r1 = Reflect.apply(r1, r2, []);
      r0[0] = r1;
      r1 = env;
      r2 = r1[2];
      r1 = r2.find;
      r0 = make24061(r0);
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = null;
      if (r1) {
        r0 = r1.kind;
      }
      return r0;
    }, env);
  }

  // F12898 · normalizeOfficeFile
  function make12898(env) {
    return H.capture(function normalizeOfficeFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r6 = env;
      r9 = arg1;
      r10 = r9.fileName;
      r7 = H.scope(null);
      r2 = void 0;
      r7[0] = r2;
      r8 = r10.trim;
      r10 = Reflect.apply(r8, r10, []);
      r8 = r10.toLowerCase;
      r8 = Reflect.apply(r8, r10, []);
      r7[0] = r8;
      r10 = r6[2];
      r8 = r10.find;
      r7 = make24061(r7);
      r7 = Reflect.apply(r8, r10, [r7]);
      r3 = null;
      r11 = null;
      if (r7) {
        r11 = r7.kind;
      }
      if (!(!(r11 == r3))) {
        r11 = r9.kind;
      }
      if (!(!(r11 == r3))) {
        r11 = null;
      }
      if (!(r11)) {
        return r3;
      }
      r7 = "pdf";
      r8 = void 0;
      if (!(!(r11 === r7))) {
        r8 = r9.stream;
      }
      r10 = r9.base64;
      if (!(!(r10 == r3))) {
        r10 = "";
      }
      r5 = r8 === r2;
      if (r5) {
        if (!(r10)) {
          return r3;
        }
      }
      r7 = r9.byteLength;
      if (!(!(r7 == r3))) {
        r4 = r8 == r3;
        r12 = void 0;
        if (!(r4)) {
          r12 = r8.totalBytes;
        }
        r7 = r12;
      }
      if (!(!(r7 == r3))) {
        r12 = globalThis;
        r13 = H.globalValue("Math");
        r12 = r13.floor;
        r14 = r10.length;
        r0 = 3;
        r1 = r14 * r0;
        r0 = 4;
        r0 = r1 / r0;
        r7 = Reflect.apply(r12, r13, [r0]);
      }
      r12 = r6[0];
      r6 = r6[1];
      r6 = r6[0];
      r6 = Reflect.apply(r12, r2, [r6]);
      r6 = r6.officePreviewTooLarge;
      r6 = Reflect.apply(r6, r2, [r7, r11]);
      if (!(r6)) {
        r6 = {fileName: null, kind: null, base64: null, byteLength: null};
        r12 = r9.fileName;
        r6.fileName = r12;
        r6.kind = r11;
        r6.base64 = r10;
        r6.byteLength = r7;
        if (!(r5)) {
          r7 = {stream: null};
          r7.stream = r8;
        } else {
          r7 = {};
        }
        r16 = r6;
        r15 = r7;
        r7 = H.spread(r16, r15);
        r7 = r9.bookmark;
        if (!(r7)) {
          r7 = {};
        } else {
          r8 = {bookmark: null};
          r9 = r9.bookmark;
          r8.bookmark = r9;
          r7 = r8;
        }
        r16 = r6;
        r15 = r7;
        r7 = H.spread(r16, r15);
        return r6;
      }
      return r3;
    }, env);
  }

  // F12899 · get
  function make12899(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.MAX_OFFICE_PREVIEW_BYTES;
    }, env);
  }

  // F12900 · get
  function make12900(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.PDF_RANGE_MIN_BYTES;
    }, env);
  }

  // F12901 · get
  function make12901(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.officePreviewTooLarge;
    }, env);
  }

  // F24061
  function make24061(env) {
    return H.capture(function fn24061(arg1) {
      const value = env[0];
      const get_endsWith = value.endsWith;
      const get_suffix = arg1.suffix;
      return Reflect.apply(get_endsWith, value, [get_suffix]);
    }, env);
  }

  return make1851(void 0);
};
