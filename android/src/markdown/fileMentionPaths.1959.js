// Metro 1959 · fileMentionPaths
module.exports = function(H) {
  // F1960
  function make1960(env) {
    return H.capture(function module1959(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.fileMentionPaths = make13742(void 0);
      exports.mentionBaseName = make13743(void 0);
      exports.resolveFileMention = make13744(void 0);
      return void 0;
    }, env);
  }

  // F13742 · fileMentionPaths
  function make13742(env) {
    return H.capture(function fileMentionPaths(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r3 = arg1;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r2 = void 0;
              r10 = r2;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r2;
              r1[0] = r0;
              r0 = [];
              r1[1] = r0;
              r5 = make24592(r1);
              r4 = null;
              if (!(r3 == r4)) { block = 56; continue; }
              r3 = [];
            case 56:
              handler = -1;
              r1 = r3;
              r2 = H.begin(r1);
              r3 = void 0;
            case 64:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r3) { block = 92; continue; }
              handler = 85;
              r6 = Reflect.apply(r5, r3, [r6]);
              block = 64; continue;
            case 85:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 92:
              handler = -1;
              r6 = arg2;
              if (!(r6 == r4)) { block = 103; continue; }
              r6 = [];
            case 103:
              handler = -1;
              r1 = r6;
              r2 = H.begin(r1);
            case 109:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 151; continue; }
              handler = 144;
              r8 = r7 == r4;
              r6 = void 0;
              if (r8) { block = 137; continue; }
              r6 = r7.path;
            case 137:
              handler = 144;
              r6 = Reflect.apply(r5, r3, [r6]);
              block = 109; continue;
            case 144:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 151:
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

  // F13743 · mentionBaseName
  function make13743(env) {
    return H.capture(function mentionBaseName(arg1) {
      const global_String = H.globalValue("String");
      const value = global_String(arg1);
      const get_replace = value.replace;
      const value2 = new RegExp("[\\\\/]+$", "u");
      const value3 = Reflect.apply(get_replace, value, [value2, ""]);
      const get_slice = value3.slice;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_lastIndexOf = value3.lastIndexOf;
      const value4 = Reflect.apply(get_lastIndexOf, value3, ["/"]);
      const get_lastIndexOf2 = value3.lastIndexOf;
      const value5 = Reflect.apply(get_lastIndexOf2, value3, ["\\"]);
      const value6 = Reflect.apply(get_max, global_Math, [value4, value5]);
      const value7 = value6 + 1;
      return Reflect.apply(get_slice, value3, [value7]);
    }, env);
  }

  // F13744 · resolveFileMention
  function make13744(env) {
    return H.capture(function resolveFileMention(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("String");
      r2 = null;
      if (!(!(r5 == r2))) {
        r5 = "";
      }
      r3 = H.scope(env);
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r4 = r5.trim;
      r4 = Reflect.apply(r4, r5, []);
      r3[0] = r4;
      if (r4) {
        r5 = arg2;
        r4 = r5.length;
        r0 = 0;
        if (!(r4 === r0)) {
          r4 = r5.filter;
          r3 = make24593(r3);
          r4 = Reflect.apply(r4, r5, [r3]);
          r5 = r4.length;
          r0 = 1;
          r3 = null;
          if (!(!(r5 === r0))) {
            r3 = r4[0];
          }
          return r3;
        }
      }
      return r2;
    }, env);
  }

  // F24592 · add
  function make24592(env) {
    return H.capture(function add(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r3 = Reflect.apply(r1, r2, []);
        if (r3) {
          r1 = env;
          r4 = r1[0];
          r2 = r4.has;
          r2 = Reflect.apply(r2, r4, [r3]);
          if (!(r2)) {
            r2 = r4.add;
            r2 = Reflect.apply(r2, r4, [r3]);
            r2 = r1[1];
            r1 = r2.push;
            r1 = Reflect.apply(r1, r2, [r3]);
            r0 = void 0;
            return r0;
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24593
  function make24593(env) {
    return H.capture(function fn24593(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arg1;
      r3 = env;
      r4 = r3[0];
      r1 = r6 === r4;
      if (!(r1)) {
        r3 = globalThis;
        r5 = H.globalValue("String");
        r2 = void 0;
        r8 = Reflect.apply(r5, r2, [r6]);
        r7 = r8.replace;
        r6 = "";
        r5 = new RegExp("[\\\\/]+$", "u");
        r6 = Reflect.apply(r7, r8, [r5, r6]);
        r5 = r6.slice;
        r9 = H.globalValue("Math");
        r8 = r9.max;
        r7 = r6.lastIndexOf;
        r3 = "/";
        r7 = Reflect.apply(r7, r6, [r3]);
        r10 = r6.lastIndexOf;
        r3 = "\\";
        r3 = Reflect.apply(r10, r6, [r3]);
        r3 = Reflect.apply(r8, r9, [r7, r3]);
        r0 = 1;
        r3 = r3 + r0;
        r3 = Reflect.apply(r5, r6, [r3]);
        r1 = r3 === r4;
      }
      return r1;
    }, env);
  }

  return make1960(void 0);
};
