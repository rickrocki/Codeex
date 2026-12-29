// Metro 1717 · bookmarkImageRefs
module.exports = function(H) {
  // F1718
  function make1718(env) {
    return H.capture(function module1717(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.bookmarkImageRefs = make11809(scope);
      exports.rewriteBookmarkImages = make11808(void 0);
      return void 0;
    }, env);
  }

  // F11808 · rewriteBookmarkImages
  function make11808(env) {
    return H.capture(function rewriteBookmarkImages(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = null;
      const get_split = arg1.split;
      const value = Reflect.apply(get_split, arg1, ["\n"]);
      const get_map = value.map;
      const value2 = make23378(scope);
      const value3 = Reflect.apply(get_map, value, [value2]);
      const get_join = value3.join;
      return Reflect.apply(get_join, value3, ["\n"]);
    }, env);
  }

  // F11809 · bookmarkImageRefs
  function make11809(env) {
    return H.capture(function bookmarkImageRefs(arg1) {
      const scope = H.scope(env);
      const value = [];
      scope[0] = value;
      const scope2 = H.scope(null);
      scope2[0] = make23379(scope);
      scope2[1] = null;
      const get_split = arg1.split;
      const value2 = Reflect.apply(get_split, arg1, ["\n"]);
      const get_map = value2.map;
      const value3 = make23378(scope2);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const get_join = value4.join;
      Reflect.apply(get_join, value4, ["\n"]);
      const get_flatMap = value.flatMap;
      const value5 = make23380(env);
      return Reflect.apply(get_flatMap, value, [value5]);
    }, env);
  }

  // F23378
  function make23378(env) {
    return H.capture(function fn23378(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = arg1;
      r4 = new RegExp("^ {0,3}(`{3,}|~{3,})", "u");
      r3 = r4.exec;
      r3 = Reflect.apply(r3, r4, [r1]);
      r4 = r2[1];
      r0 = null;
      if (!(!(r4 === r0))) {
        if (!(r3)) {
          r5 = r1.split;
          r4 = new RegExp("(`+[^`]*`+)", "u");
          r6 = Reflect.apply(r5, r1, [r4]);
          r5 = r6.map;
          r4 = make32087(r2);
          r6 = Reflect.apply(r5, r6, [r4]);
          r5 = r6.join;
          r4 = "";
          r4 = Reflect.apply(r5, r6, [r4]);
          return r4;
        }
        r4 = r3[1];
        r2[1] = r4;
        return r1;
      }
      if (r3) {
        r4 = r3[1];
        r5 = r4[0];
        r4 = r2[1];
        r4 = r4[0];
        if (!(!(r5 === r4))) {
          r3 = r3[1];
          r4 = r3.length;
          r3 = r2[1];
          r3 = r3.length;
          if (!(!(r4 >= r3))) {
            r2[1] = r0;
          }
        }
      }
      return r1;
    }, env);
  }

  // F23379
  function make23379(env) {
    return H.capture(function fn23379(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = env;
      r2 = r1[0];
      r1 = r2.includes;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = r2.push;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23380
  function make23380(env) {
    return H.capture(function fn23380(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_markdownAssetRefs = value4.markdownAssetRefs;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "![](<", [arg1, ">)"]);
      const value6 = get_markdownAssetRefs(value5);
      const get_map = value6.map;
      const value7 = make32088(void 0);
      return Reflect.apply(get_map, value6, [value7]);
    }, env);
  }

  // F32087
  function make32087(env) {
    return H.capture(function fn32087(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r0 = 2;
      r2 = arg2;
      r1 = r2 % r0;
      r0 = 1;
      r2 = r7;
      if (!(r1 === r0)) {
        r3 = env;
        r6 = r7.replace;
        r5 = make36725(r3);
        r4 = new RegExp("!\\[([^\\]]*)\\]\\(\\s*(?:(<[^>]*>)|([^)\\s]+))([^)]*)\\)", "gu");
        r6 = Reflect.apply(r6, r7, [r4, r5]);
        r5 = r6.replace;
        r4 = make36726(r3);
        r3 = new RegExp("<img\\b([^>]*?)\\bsrc\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)')([^>]*)>", "giu");
        r2 = Reflect.apply(r5, r6, [r3, r4]);
      }
      return r2;
    }, env);
  }

  // F32088
  function make32088(env) {
    return H.capture(function fn32088(arg1) {
      return arg1.raw;
    }, env);
  }

  // F36725
  function make36725(env) {
    return H.capture(function fn36725(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = arg3;
      r3 = env;
      r5 = r3[0];
      if (!(r6)) {
        r4 = arg4;
        r2 = null;
        if (!(!(r4 == r2))) {
          r4 = "";
        }
      } else {
        r3 = r6.slice;
        r0 = -1;
        r1 = 1;
        r4 = Reflect.apply(r3, r6, [r1, r0]);
      }
      r3 = arg1;
      r2 = void 0;
      r10 = Reflect.apply(r5, r2, [r4]);
      if (r10) {
        r9 = arg5;
        r2 = null;
        if (!(!(r9 == r2))) {
          r9 = "";
        }
        r15 = arg2;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r11 = ")";
        r14 = "](";
        r16 = "![";
        r13 = r10;
        r12 = r9;
        r3 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
      }
      return r3;
    }, env);
  }

  // F36726
  function make36726(env) {
    return H.capture(function fn36726(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = arg3;
      r2 = env;
      r3 = r2[0];
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = arg4;
      }
      if (!(!(r4 == r1))) {
        r4 = "";
      }
      r2 = arg1;
      r0 = void 0;
      r10 = Reflect.apply(r3, r0, [r4]);
      if (r10) {
        r9 = arg5;
        if (!(!(r9 == r1))) {
          r9 = "";
        }
        r16 = arg2;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r11 = ">";
        r13 = "\"";
        r15 = "src=\"";
        r17 = "<img";
        r14 = r10;
        r12 = r9;
        r2 = Reflect.apply(r7, r17, [r16, r15, r14, r13, r12, r11]);
      }
      return r2;
    }, env);
  }

  return make1718(void 0);
};
