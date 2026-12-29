// Metro 1261 · collectProvenance
module.exports = function(H) {
  // F1262
  function make1262(env) {
    return H.capture(function module1261(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make9729(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.COPY_MAX_FILES = void 0;
      exports.SHARE_FOOTER_MAX_CHARS = void 0;
      exports.collectProvenance = make9730(scope);
      exports.copiedBlock = make9735(scope);
      exports.exportHeaderLine = make9734(scope);
      exports.provenanceLine = make9732(scope);
      exports.shareFooterLine = make9733(scope);
      exports.truncateMiddle = make9731(scope);
      exports.SHARE_FOOTER_MAX_CHARS = 80;
      scope[2] = 80;
      exports.COPY_MAX_FILES = 20;
      scope[3] = 20;
      scope[4] = " · ";
      scope[5] = " / ";
      scope[6] = "…";
      return void 0;
    }, env);
  }

  // F9729 · clean
  function make9729(env) {
    return H.capture(function clean(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F9730 · collectProvenance
  function make9730(env) {
    return H.capture(function collectProvenance(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r5 = r3.sessionTitle;
      r2 = "";
      r4 = r2;
      if (!(!(typeof r5 === "string"))) {
        r1 = r5.trim;
        r4 = Reflect.apply(r1, r5, []);
      }
      r1 = {};
      if (r4) {
        r1.sessionTitle = r4;
      }
      r6 = r3.projectPath;
      r5 = r2;
      if (!(!(typeof r6 === "string"))) {
        r4 = r6.trim;
        r5 = Reflect.apply(r4, r6, []);
      }
      if (r5) {
        r4 = env;
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[0];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.basenameOf;
        r5 = Reflect.apply(r4, r0, [r5]);
        r4 = r5.trim;
        r4 = Reflect.apply(r4, r5, []);
        if (r4) {
          r1.project = r4;
        }
      }
      r6 = r3.device;
      r4 = r2;
      if (!(!(typeof r6 === "string"))) {
        r5 = r6.trim;
        r4 = Reflect.apply(r5, r6, []);
      }
      if (r4) {
        r1.device = r4;
      }
      r4 = r3.model;
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.trim;
        r2 = Reflect.apply(r3, r4, []);
      }
      if (r2) {
        r1.model = r2;
      }
      return r1;
    }, env);
  }

  // F9731 · truncateMiddle
  function make9731(env) {
    return H.capture(function truncateMiddle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r5 = arguments[1];
      r2 = void 0;
      if (!(!(r5 === r2))) {
        r5 = r4[2];
      }
      r7 = arg1;
      r9 = "";
      r3 = r9;
      if (!(!(typeof r7 === "string"))) {
        r6 = r7.trim;
        r3 = Reflect.apply(r6, r7, []);
      }
      r6 = r3.length;
      if (!(r6 <= r5)) {
        r0 = 1;
        if (!(r5 <= r0)) {
          r0 = r5 - r0;
          r5 = globalThis;
          r7 = H.globalValue("Math");
          r6 = r7.ceil;
          r1 = 2;
          r1 = r0 / r1;
          r7 = Reflect.apply(r6, r7, [r1]);
          r0 = r0 - r7;
          r6 = r3.slice;
          r1 = 0;
          r8 = Reflect.apply(r6, r3, [r1, r7]);
          r7 = r4[6];
          r6 = r9;
          if (!(!(r1 < r0))) {
            r10 = r3.slice;
            r11 = r3.length;
            r0 = r11 - r0;
            r6 = Reflect.apply(r10, r3, [r0]);
          }
          r5 = H.globalValue("HermesInternal");
          r5 = r5.concat;
          r5 = Reflect.apply(r5, r9, [r8, r7, r6]);
          return r5;
        }
        r4 = r4[6];
        return r4;
      }
      return r3;
    }, env);
  }

  // F9732 · provenanceLine
  function make9732(env) {
    return H.capture(function provenanceLine(arg1, arg2) {
      const get_sessionTitle = arg1.sessionTitle;
      const value = [];
      value[0] = get_sessionTitle;
      const get_project = arg1.project;
      value[1] = get_project;
      const get_device = arg1.device;
      value[2] = get_device;
      const get_model = arg1.model;
      value[3] = get_model;
      value[4] = arg2;
      const value2 = env[4];
      const get_map = value.map;
      const value3 = env[7];
      const value4 = Reflect.apply(get_map, value, [value3]);
      const get_filter = value4.filter;
      const value5 = make22128(void 0);
      const value6 = Reflect.apply(get_filter, value4, [value5]);
      const get_join = value6.join;
      return Reflect.apply(get_join, value6, [value2]);
    }, env);
  }

  // F9733 · shareFooterLine
  function make9733(env) {
    return H.capture(function shareFooterLine(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = arg1;
      r2 = null;
      if (!(!(r3 == r2))) {
        r3 = {};
      }
      r4 = env;
      r5 = arg2;
      r7 = [];
      r7[0] = r5;
      r5 = r3.sessionTitle;
      r7[1] = r5;
      r5 = r3.project;
      r7[2] = r5;
      r3 = r3.model;
      r7[3] = r3;
      r6 = r4[4];
      r5 = r7.map;
      r3 = r4[7];
      r7 = Reflect.apply(r5, r7, [r3]);
      r5 = r7.filter;
      r2 = void 0;
      r3 = make22128(r2);
      r5 = Reflect.apply(r5, r7, [r3]);
      r3 = r5.join;
      r5 = Reflect.apply(r3, r5, [r6]);
      r2 = r4[2];
      r9 = "";
      r11 = r9;
      if (!(!(typeof r5 === "string"))) {
        r3 = r5.trim;
        r11 = Reflect.apply(r3, r5, []);
      }
      r5 = r11.length;
      r3 = r11;
      if (!(r5 <= r2)) {
        r0 = 1;
        if (!(r2 <= r0)) {
          r0 = r2 - r0;
          r5 = globalThis;
          r7 = H.globalValue("Math");
          r6 = r7.ceil;
          r1 = 2;
          r1 = r0 / r1;
          r7 = Reflect.apply(r6, r7, [r1]);
          r0 = r0 - r7;
          r6 = r11.slice;
          r1 = 0;
          r8 = Reflect.apply(r6, r11, [r1, r7]);
          r7 = r4[6];
          r6 = r9;
          if (!(!(r1 < r0))) {
            r10 = r11.slice;
            r12 = r11.length;
            r0 = r12 - r0;
            r6 = Reflect.apply(r10, r11, [r0]);
          }
          r5 = H.globalValue("HermesInternal");
          r5 = r5.concat;
          r3 = Reflect.apply(r5, r9, [r8, r7, r6]);
        } else {
          r3 = r4[6];
        }
      }
      return r3;
    }, env);
  }

  // F9734 · exportHeaderLine
  function make9734(env) {
    return H.capture(function exportHeaderLine(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = {};
      }
      r4 = env;
      r3 = r1.project;
      r2 = [];
      r2[0] = r3;
      r3 = r1.device;
      r2[1] = r3;
      r1 = r1.model;
      r2[2] = r1;
      r3 = r4[5];
      r1 = r2.map;
      r4 = r4[7];
      r5 = Reflect.apply(r1, r2, [r4]);
      r2 = r5.filter;
      r0 = void 0;
      r1 = make22128(r0);
      r2 = Reflect.apply(r2, r5, [r1]);
      r1 = r2.join;
      r5 = Reflect.apply(r1, r2, [r3]);
      if (!(r5)) {
        r1 = "";
        return r1;
      }
      r1 = arg2;
      r2 = [];
      r2[0] = r5;
      r2[1] = r1;
      r1 = r2.map;
      r4 = Reflect.apply(r1, r2, [r4]);
      r2 = r4.filter;
      r1 = make22128(r0);
      r2 = Reflect.apply(r2, r4, [r1]);
      r1 = r2.join;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F9735 · copiedBlock
  function make9735(env) {
    return H.capture(function copiedBlock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r9 = env;
      r5 = arg1;
      r8 = r5.provenance;
      r6 = r5.stamp;
      r4 = r5.labels;
      r10 = r9[0];
      r7 = r9[1];
      r7 = r7[1];
      r2 = void 0;
      r7 = Reflect.apply(r10, r2, [r7]);
      r11 = r7.shareCardCopy;
      r10 = r5.question;
      r7 = r5.answer;
      r7 = Reflect.apply(r11, r2, [r10, r7]);
      r10 = r8.sessionTitle;
      r11 = [];
      r11[0] = r10;
      r10 = r8.project;
      r11[1] = r10;
      r10 = r8.device;
      r11[2] = r10;
      r8 = r8.model;
      r11[3] = r8;
      r11[4] = r6;
      r10 = r9[4];
      r8 = r11.map;
      r6 = r9[7];
      r11 = Reflect.apply(r8, r11, [r6]);
      r8 = r11.filter;
      r6 = make22128(r2);
      r8 = Reflect.apply(r8, r11, [r6]);
      r6 = r8.join;
      r10 = Reflect.apply(r6, r8, [r10]);
      r6 = [];
      if (r10) {
        r8 = r6.push;
        r8 = Reflect.apply(r8, r6, [r10]);
      }
      r8 = r7.question;
      if (r8) {
        r10 = r6.push;
        r14 = r4.question;
        r13 = r7.question;
        r8 = globalThis;
        r8 = H.globalValue("HermesInternal");
        r12 = r8.concat;
        r11 = "\n";
        r8 = "";
        r8 = Reflect.apply(r12, r8, [r14, r11, r13]);
        r8 = Reflect.apply(r10, r6, [r8]);
      }
      r8 = r7.answer;
      if (r8) {
        r8 = r6.push;
        r14 = r4.answer;
        r13 = r7.answer;
        r7 = r7.truncated;
        r12 = "";
        r11 = r12;
        if (r7) {
          r15 = r4.truncated;
          r7 = globalThis;
          r7 = H.globalValue("HermesInternal");
          r10 = r7.concat;
          r7 = "\n";
          r11 = Reflect.apply(r10, r7, [r15]);
        }
        r7 = globalThis;
        r7 = H.globalValue("HermesInternal");
        r10 = r7.concat;
        r18 = "\n";
        r20 = r12;
        r19 = r14;
        r17 = r13;
        r16 = r11;
        r7 = Reflect.apply(r10, r20, [r19, r18, r17, r16]);
        r7 = Reflect.apply(r8, r6, [r7]);
      }
      r7 = r5.files;
      r7 = r7.length;
      r0 = 0;
      if (!(!(r7 > r0))) {
        r8 = r5.files;
        r7 = r8.slice;
        r3 = r9[3];
        r9 = Reflect.apply(r7, r8, [r0, r3]);
        r8 = r9.map;
        r7 = make22130(r2);
        r7 = Reflect.apply(r8, r9, [r7]);
        r5 = r5.files;
        r5 = r5.length;
        r1 = r5 - r3;
        if (!(!(r0 < r1))) {
          r8 = r7.push;
          r11 = r4.more;
          r9 = {count: null};
          r9.count = r1;
          r5 = H.scope(null);
          r5[0] = r9;
          r10 = r11.replace;
          r9 = make22129(r5);
          r5 = new RegExp("\\{(\\w+)\\}", "g");
          r5 = Reflect.apply(r10, r11, [r5, r9]);
          r5 = Reflect.apply(r8, r7, [r5]);
        }
        r5 = r6.push;
        r10 = r4.files;
        r4 = r7.join;
        r9 = "\n";
        r8 = Reflect.apply(r4, r7, [r9]);
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r4 = "";
        r4 = Reflect.apply(r7, r4, [r10, r9, r8]);
        r4 = Reflect.apply(r5, r6, [r4]);
      }
      r5 = r6.join;
      r4 = "\n\n";
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F22128
  function make22128(env) {
    return H.capture(function fn22128(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F22129
  function make22129(env) {
    return H.capture(function fn22129(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r4 = arg2;
      r2 = env;
      r2 = r2[0];
      r0 = r4 in r2;
      if (r0) {
        r3 = globalThis;
        r3 = H.globalValue("String");
        r2 = r2[r4];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F22130
  function make22130(env) {
    return H.capture(function fn22130(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "- ", [arg1]);
    }, env);
  }

  return make1262(void 0);
};
