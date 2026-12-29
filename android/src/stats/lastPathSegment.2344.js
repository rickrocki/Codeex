// Metro 2344 · lastPathSegment
module.exports = function(H) {
  // F2345
  function make2345(env) {
    return H.capture(function module2344(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.lastPathSegment = make16326(void 0);
      exports.sessionDisplayName = make16327(void 0);
      exports.sessionStatusKind = make16324(void 0);
      exports.shortCwd = make16325(void 0);
      return void 0;
    }, env);
  }

  // F16324 · sessionStatusKind
  function make16324(env) {
    return H.capture(function sessionStatusKind(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.lastTurnError;
      if (!(r1)) {
        r1 = r0.pendingInteraction;
        if (!(r1)) {
          r1 = r0.running;
          if (!(r1)) {
            r1 = r0.completed;
            if (!(r1)) {
              r2 = r0.scheduled;
              r1 = "empty";
              if (r2) {
                r1 = "clock";
              }
              return r1;
            }
          }
          r1 = r0.running;
          r0 = "completed";
          if (r1) {
            r0 = "running";
          }
          return r0;
        }
        r0 = "attention";
        return r0;
      }
      r0 = "error";
      return r0;
    }, env);
  }

  // F16325 · shortCwd
  function make16325(env) {
    return H.capture(function shortCwd(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arguments[1];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = "";
      }
      r2 = arg1;
      if (!(r2)) {
        return r3;
      }
      r3 = r2.split;
      r6 = "/";
      r7 = Reflect.apply(r3, r2, [r6]);
      r5 = r7.filter;
      r3 = globalThis;
      r4 = H.globalValue("Boolean");
      r5 = Reflect.apply(r5, r7, [r4]);
      r4 = r5.length;
      r0 = 3;
      if (!(r4 <= r0)) {
        r4 = r5.slice;
        r0 = -3;
        r5 = Reflect.apply(r4, r5, [r0]);
        r4 = r5.join;
        r5 = Reflect.apply(r4, r5, [r6]);
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "…/";
        r3 = Reflect.apply(r4, r3, [r5]);
        return r3;
      }
      return r2;
    }, env);
  }

  // F16326 · lastPathSegment
  function make16326(env) {
    return H.capture(function lastPathSegment(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r3 = "";
      if (!(r4)) {
        return r3;
      }
      r2 = r4.replace;
      r1 = new RegExp("[\\\\/]+$", "");
      r4 = Reflect.apply(r2, r4, [r1, r3]);
      r1 = globalThis;
      r5 = H.globalValue("Math");
      r3 = r5.max;
      r2 = r4.lastIndexOf;
      r1 = "/";
      r2 = Reflect.apply(r2, r4, [r1]);
      r6 = r4.lastIndexOf;
      r1 = "\\";
      r1 = Reflect.apply(r6, r4, [r1]);
      r2 = Reflect.apply(r3, r5, [r2, r1]);
      r0 = 0;
      r1 = r4;
      if (!(!(r2 >= r0))) {
        r3 = r4.slice;
        r0 = 1;
        r2 = r2 + r0;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F16327 · sessionDisplayName
  function make16327(env) {
    return H.capture(function sessionDisplayName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg1;
      r1 = arg2;
      r2 = r3.blank;
      if (!(r2)) {
        r4 = r3.title;
        if (!(r4)) {
          r4 = "";
        }
        r2 = r4.trim;
        r2 = Reflect.apply(r2, r4, []);
        if (!(r2)) {
          r7 = r3.cwd;
          r6 = "";
          r3 = r6;
          if (r7) {
            r5 = r7.replace;
            r4 = new RegExp("[\\\\/]+$", "");
            r7 = Reflect.apply(r5, r7, [r4, r6]);
            r4 = globalThis;
            r8 = H.globalValue("Math");
            r6 = r8.max;
            r5 = r7.lastIndexOf;
            r4 = "/";
            r5 = Reflect.apply(r5, r7, [r4]);
            r9 = r7.lastIndexOf;
            r4 = "\\";
            r4 = Reflect.apply(r9, r7, [r4]);
            r5 = Reflect.apply(r6, r8, [r5, r4]);
            r0 = 0;
            r4 = r7;
            if (!(!(r5 >= r0))) {
              r6 = r7.slice;
              r0 = 1;
              r5 = r5 + r0;
              r4 = Reflect.apply(r6, r7, [r5]);
            }
            r3 = r4;
          }
          if (!(r3)) {
            r3 = r1.untitled;
          }
          return r3;
        }
        return r2;
      }
      r1 = r1.newSession;
      return r1;
    }, env);
  }

  return make2345(void 0);
};
