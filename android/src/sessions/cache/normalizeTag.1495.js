// Metro 1495 · normalizeTag
module.exports = function(H) {
  // F1496
  function make1496(env) {
    return H.capture(function module1495(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_normalizeTag = make10780(scope);
      scope[2] = fn_normalizeTag;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_TAGS_PER_SESSION = void 0;
      exports.MAX_TAG_LENGTH = void 0;
      exports.normalizeTag = fn_normalizeTag;
      exports.parseTags = make10781(scope);
      exports.tagMatches = make10783(void 0);
      exports.tagQueryOf = make10782(scope);
      exports.MAX_TAGS_PER_SESSION = 6;
      scope[0] = 6;
      exports.MAX_TAG_LENGTH = 12;
      scope[1] = 12;
      return void 0;
    }, env);
  }

  // F10780 · normalizeTag
  function make10780(env) {
    return H.capture(function normalizeTag(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r3 = r5.replace;
      r4 = "";
      r2 = new RegExp("^#+", "");
      r6 = Reflect.apply(r3, r5, [r2, r4]);
      r5 = r6.replace;
      r3 = " ";
      r2 = new RegExp("\\s+", "g");
      r3 = Reflect.apply(r5, r6, [r2, r3]);
      r2 = r3.trim;
      r6 = Reflect.apply(r2, r3, []);
      if (!(r6)) {
        return r4;
      }
      r5 = env;
      r2 = globalThis;
      r3 = H.globalValue("Array");
      r2 = r3.from;
      r3 = Reflect.apply(r2, r3, [r6]);
      r2 = r3.slice;
      r1 = r5[1];
      r0 = 0;
      r3 = Reflect.apply(r2, r3, [r0, r1]);
      r2 = r3.join;
      r2 = Reflect.apply(r2, r3, [r4]);
      return r2;
    }, env);
  }

  // F10781 · parseTags
  function make10781(env) {
    return H.capture(function parseTags(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r2 = arg1;
              r3 = void 0;
              r4 = void 0;
              r1 = r2.split;
              r0 = new RegExp("[,，、\\s]+", "");
              r6 = Reflect.apply(r1, r2, [r0]);
              r0 = [];
              r1 = r6;
              r2 = H.begin(r1);
            case 44:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 134; continue; }
              handler = 127;
              r6 = r5[2];
              r6 = Reflect.apply(r6, r3, [r7]);
              r4 = r6;
              if (r6) { block = 75; continue; }
              block = 44; continue;
            case 75:
              handler = 127;
              r7 = r0.includes;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
              if (r6) { block = 104; continue; }
              r7 = r0.push;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
            case 104:
              handler = 127;
              r7 = r0.length;
              r6 = r5[0];
              if (r7 >= r6) { block = 119; continue; }
              block = 44; continue;
            case 119:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 134; continue;
            case 127:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 134:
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

  // F10782 · tagQueryOf
  function make10782(env) {
    return H.capture(function tagQueryOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r2 = r3.trim;
      r4 = Reflect.apply(r2, r3, []);
      r3 = r4.startsWith;
      r2 = "#";
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r1 = null;
        return r1;
      }
      r3 = r4.replace;
      r5 = "";
      r2 = new RegExp("^#+", "");
      r6 = Reflect.apply(r3, r4, [r2, r5]);
      r4 = r6.replace;
      r3 = " ";
      r2 = new RegExp("\\s+", "g");
      r3 = Reflect.apply(r4, r6, [r2, r3]);
      r2 = r3.trim;
      r7 = Reflect.apply(r2, r3, []);
      r3 = r5;
      if (r7) {
        r6 = env;
        r2 = globalThis;
        r4 = H.globalValue("Array");
        r2 = r4.from;
        r4 = Reflect.apply(r2, r4, [r7]);
        r2 = r4.slice;
        r1 = r6[1];
        r0 = 0;
        r4 = Reflect.apply(r2, r4, [r0, r1]);
        r2 = r4.join;
        r3 = Reflect.apply(r2, r4, [r5]);
      }
      r2 = null;
      if (r3) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F10783 · tagMatches
  function make10783(env) {
    return H.capture(function tagMatches(arg1, arg2) {
      const scope = H.scope(env);
      const get_toLowerCase = arg2.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg2, []);
      scope[0] = value;
      const get_some = arg1.some;
      const value2 = make22785(scope);
      return Reflect.apply(get_some, arg1, [value2]);
    }, env);
  }

  // F22785
  function make22785(env) {
    return H.capture(function fn22785(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      const get_includes = value.includes;
      const value2 = env[0];
      return Reflect.apply(get_includes, value, [value2]);
    }, env);
  }

  return make1496(void 0);
};
