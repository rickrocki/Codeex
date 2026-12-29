// Metro 2858 · commandMenuEntry
module.exports = function(H) {
  // F2859
  function make2859(env) {
    return H.capture(function module2858(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.commandMenuEntry = make18548(void 0);
      exports.commandMenuInsert = make18546(void 0);
      exports.commandMenuName = make18547(void 0);
      exports.commandMenuSummary = make18549(void 0);
      exports.leadingCommandHint = make18550(void 0);
      exports.splitCommandDraft = make18551(void 0);
      return void 0;
    }, env);
  }

  // F18546 · commandMenuInsert
  function make18546(env) {
    return H.capture(function commandMenuInsert(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, " "]);
    }, env);
  }

  // F18547 · commandMenuName
  function make18547(env) {
    return H.capture(function commandMenuName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (!(!(typeof r1 === "string"))) {
        r0 = r1.trim;
        r3 = Reflect.apply(r0, r1, []);
        if (!(r3)) {
          r0 = "";
          return r0;
        }
        r0 = r3.startsWith;
        r2 = "/";
        r1 = Reflect.apply(r0, r3, [r2]);
        r0 = r3;
        if (!(r1)) {
          r1 = globalThis;
          r1 = H.globalValue("HermesInternal");
          r1 = r1.concat;
          r0 = Reflect.apply(r1, r2, [r3]);
        }
        return r0;
      }
      r0 = "";
      return r0;
    }, env);
  }

  // F18548 · commandMenuEntry
  function make18548(env) {
    return H.capture(function commandMenuEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r3 = r1.name;
          r6 = "";
          r5 = r6;
          if (!(!(typeof r3 === "string"))) {
            r2 = r3.trim;
            r7 = Reflect.apply(r2, r3, []);
            r5 = r6;
            if (r7) {
              r2 = r7.startsWith;
              r4 = "/";
              r3 = Reflect.apply(r2, r7, [r4]);
              r2 = r7;
              if (!(r3)) {
                r3 = globalThis;
                r3 = H.globalValue("HermesInternal");
                r3 = r3.concat;
                r2 = Reflect.apply(r3, r4, [r7]);
              }
              r5 = r2;
            }
          }
          if (!(r5)) {
            r0 = null;
            return r0;
          }
          r2 = r1.description;
          r3 = r6;
          if (!(!(typeof r2 === "string"))) {
            r3 = r1.description;
          }
          r2 = r1.input;
          r0 = null;
          r0 = r2 == r0;
          r4 = void 0;
          if (!(r0)) {
            r4 = r2.hint;
          }
          r2 = r6;
          if (!(!(typeof r4 === "string"))) {
            r1 = r1.input;
            r4 = r1.hint;
            r1 = r4.trim;
            r2 = Reflect.apply(r1, r4, []);
          }
          r1 = {name: null, description: null, insert: null};
          r1.name = r5;
          r1.description = r3;
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r4 = r3.concat;
          r3 = " ";
          r3 = Reflect.apply(r4, r6, [r5, r3]);
          r1.insert = r3;
          if (r2) {
            r1.hint = r2;
          }
          return r1;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F18549 · commandMenuSummary
  function make18549(env) {
    return H.capture(function commandMenuSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = arg1;
      if (r0) {
        if (!(!(typeof r0 === "object"))) {
          r1 = r0.description;
          r5 = "";
          r4 = r5;
          if (!(!(typeof r1 === "string"))) {
            r4 = r0.description;
          }
          r1 = r0.hint;
          r3 = r5;
          if (!(!(typeof r1 === "string"))) {
            r1 = r0.hint;
            r0 = r1.trim;
            r3 = Reflect.apply(r0, r1, []);
          }
          if (!(r3)) {
            return r4;
          }
          r0 = r3;
          if (r4) {
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r2 = r1.concat;
            r1 = " · ";
            r0 = Reflect.apply(r2, r5, [r3, r1, r4]);
          }
          return r0;
        }
      }
      r0 = "";
      return r0;
    }, env);
  }

  // F18550 · leadingCommandHint
  function make18550(env) {
    return H.capture(function leadingCommandHint(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = void 0;
              r5 = void 0;
              r4 = "";
              r2 = r4;
              if (!(typeof r1 === "string")) { block = 25; continue; }
              r2 = r1;
            case 25:
              handler = -1;
              r3 = r2.startsWith;
              r1 = "/";
              r1 = Reflect.apply(r3, r2, [r1]);
              r7 = r2;
              if (r1) { block = 47; continue; }
              return r0;
            case 47:
              handler = -1;
              r2 = r7.search;
              r1 = new RegExp("\\s", "");
              r3 = Reflect.apply(r2, r7, [r1]);
              r1 = -1;
              if (r3 === r1) { block = 250; continue; }
              r1 = r7.slice;
              r2 = Reflect.apply(r1, r7, [r3]);
              r1 = r2.trim;
              r1 = Reflect.apply(r1, r2, []);
              if (!(r1 === r4)) { block = 248; continue; }
              r6 = arg2;
              r2 = r7.slice;
              r1 = 0;
              r3 = Reflect.apply(r2, r7, [r1, r3]);
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r6]);
              if (r1) { block = 150; continue; }
              return r0;
            case 150:
              handler = -1;
              r1 = r6;
              r2 = H.begin(r1);
            case 156:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 246; continue; }
              handler = 239;
              r5 = r6;
              if (!r6) { block = 237; continue; }
              r6 = r5;
              r6 = r6.name;
              if (!(r6 === r3)) { block = 237; continue; }
              r6 = r5;
              r7 = r6.hint;
              r6 = r4;
              if (!(typeof r7 === "string")) { block = 224; continue; }
              r7 = r5;
              r8 = r7.hint;
              r7 = r8.trim;
              r6 = Reflect.apply(r7, r8, []);
            case 224:
              handler = 239;
              if (r6) { block = 229; continue; }
              r6 = void 0;
            case 229:
              handler = -1;
              r7 = r2;
              H.close(r7, false);
              return r6;
            case 237:
              handler = 239;
              block = 156; continue;
            case 239:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 246:
              handler = -1;
              return r0;
            case 248:
              handler = -1;
              return r0;
            case 250:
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

  // F18551 · splitCommandDraft
  function make18551(env) {
    return H.capture(function splitCommandDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = arg1;
      r6 = "";
      r3 = r6;
      if (!(!(typeof r2 === "string"))) {
        r3 = r2;
      }
      r4 = r3.startsWith;
      r2 = "/";
      r2 = Reflect.apply(r4, r3, [r2]);
      r5 = r3;
      if (!(r2)) {
        r1 = null;
        return r1;
      }
      r3 = r5.search;
      r2 = new RegExp("\\s", "");
      r4 = Reflect.apply(r3, r5, [r2]);
      r0 = -1;
      if (!(r4 === r0)) {
        r2 = H.scope(env);
        r8 = arg2;
        r3 = r5.slice;
        r0 = 0;
        r3 = Reflect.apply(r3, r5, [r0, r4]);
        r2[0] = r3;
        r7 = globalThis;
        r9 = H.globalValue("Array");
        r7 = r9.isArray;
        r7 = Reflect.apply(r7, r9, [r8]);
        if (!(r7)) {
          r1 = null;
          return r1;
        }
        r7 = r8.some;
        r2 = make29354(r2);
        r2 = Reflect.apply(r7, r8, [r2]);
        if (!(r2)) {
          r1 = null;
          return r1;
        }
        r2 = {token: null, body: null};
        r2.token = r3;
        r3 = r5.slice;
        r5 = Reflect.apply(r3, r5, [r4]);
        r4 = r5.replace;
        r3 = new RegExp("^\\s+", "");
        r3 = Reflect.apply(r4, r5, [r3, r6]);
        r2.body = r3;
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F29354
  function make29354(env) {
    return H.capture(function fn29354(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r2 = env;
        r3 = r3.name;
        r2 = r2[0];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  return make2859(void 0);
};
