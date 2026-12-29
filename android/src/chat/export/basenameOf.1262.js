// Metro 1262 · basenameOf
module.exports = function(H) {
  // F1263
  function make1263(env) {
    return H.capture(function module1262(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.basenameOf = make9741(void 0);
      exports.browseStartOf = make9740(void 0);
      exports.crumbsOf = make9742(void 0);
      exports.driveRootOfPath = make9738(void 0);
      exports.isAbsolutePath = make9736(void 0);
      exports.normalizeTypedPath = make9737(void 0);
      exports.splitTargetPath = make9739(void 0);
      return void 0;
    }, env);
  }

  // F9736 · isAbsolutePath
  function make9736(env) {
    return H.capture(function isAbsolutePath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r0 = r1.trim;
      r3 = Reflect.apply(r0, r1, []);
      r1 = r3.startsWith;
      r0 = "/";
      r0 = Reflect.apply(r1, r3, [r0]);
      if (!(r0)) {
        r2 = new RegExp("^[A-Za-z]:[\\\\/]", "");
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F9737 · normalizeTypedPath
  function make9737(env) {
    return H.capture(function normalizeTypedPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r0 = r1.trim;
      r0 = Reflect.apply(r0, r1, []);
      r2 = new RegExp("^([A-Za-z]):$", "");
      r1 = r2.exec;
      r1 = Reflect.apply(r1, r2, [r0]);
      if (r1) {
        r2 = r1[1];
        r1 = r2.toUpperCase;
        r4 = Reflect.apply(r1, r2, []);
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r2 = ":\\";
        r1 = "";
        r0 = Reflect.apply(r3, r1, [r4, r2]);
      }
      return r0;
    }, env);
  }

  // F9738 · driveRootOfPath
  function make9738(env) {
    return H.capture(function driveRootOfPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = new RegExp("^([A-Za-z]):[\\\\/]", "");
      r1 = r2.exec;
      r0 = r3.trim;
      r0 = Reflect.apply(r0, r3, []);
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = null;
      if (r1) {
        r2 = r1[1];
        r1 = r2.toUpperCase;
        r4 = Reflect.apply(r1, r2, []);
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r2 = ":\\";
        r1 = "";
        r0 = Reflect.apply(r3, r1, [r4, r2]);
      }
      return r0;
    }, env);
  }

  // F9739 · splitTargetPath
  function make9739(env) {
    return H.capture(function splitTargetPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = r4.trim;
            r6 = Reflect.apply(r3, r4, []);
            r5 = r6.replace;
            r4 = "";
            r3 = new RegExp("[/\\\\]+$", "");
            r7 = Reflect.apply(r5, r6, [r3, r4]);
            if (!r7) { block = 97; continue; }
            r3 = r7.trim;
            r8 = Reflect.apply(r3, r7, []);
            r3 = r8.startsWith;
            r6 = "/";
            r3 = Reflect.apply(r3, r8, [r6]);
            if (r3) { block = 94; continue; }
            r5 = new RegExp("^[A-Za-z]:[\\\\/]", "");
            r4 = r5.test;
            r3 = Reflect.apply(r4, r5, [r8]);
          case 94:
            if (r3) { block = 101; continue; }
          case 97:
            r2 = null;
            return r2;
          case 101:
            r3 = globalThis;
            r8 = H.globalValue("Math");
            r5 = r8.max;
            r3 = r7.lastIndexOf;
            r4 = Reflect.apply(r3, r7, [r6]);
            r9 = r7.lastIndexOf;
            r3 = "\\";
            r3 = Reflect.apply(r9, r7, [r3]);
            r5 = Reflect.apply(r5, r8, [r4, r3]);
            r1 = 0;
            if (r5 < r1) { block = 291; continue; }
            r4 = r7.slice;
            r0 = 1;
            r3 = r5 + r0;
            r4 = Reflect.apply(r4, r7, [r3]);
            if (!r4) { block = 287; continue; }
            r3 = ".";
            if (r4 === r3) { block = 287; continue; }
            r3 = "..";
            if (r4 === r3) { block = 287; continue; }
            r3 = r7.slice;
            r5 = Reflect.apply(r3, r7, [r1, r5]);
            if (r5) { block = 214; continue; }
            r5 = r6;
          case 214:
            if (r5 === r6) { block = 271; continue; }
            r3 = r5.trim;
            r8 = Reflect.apply(r3, r5, []);
            r3 = r8.startsWith;
            r3 = Reflect.apply(r3, r8, [r6]);
            if (r3) { block = 264; continue; }
            r7 = new RegExp("^[A-Za-z]:[\\\\/]", "");
            r6 = r7.test;
            r3 = Reflect.apply(r6, r7, [r8]);
          case 264:
            if (r3) { block = 271; continue; }
            r2 = null;
            return r2;
          case 271:
            r3 = {parent: null, name: null};
            r3.parent = r5;
            r3.name = r4;
            return r3;
          case 287:
            r2 = null;
            return r2;
          case 291:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F9740 · browseStartOf
  function make9740(env) {
    return H.capture(function browseStartOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      r3 = r2;
      if (!(r1)) {
        r1 = {path: void 0, missing: true};
      } else {
        r2 = {path: null, missing: false};
        r2.path = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F9741 · basenameOf
  function make9741(env) {
    return H.capture(function basenameOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r4 = r2.replace;
      r3 = "";
      r1 = new RegExp("[/\\\\]+$", "");
      r4 = Reflect.apply(r4, r2, [r1, r3]);
      r3 = r4.split;
      r1 = new RegExp("[/\\\\]", "");
      r1 = Reflect.apply(r3, r4, [r1]);
      r3 = r1.length;
      r0 = 1;
      r0 = r3 - r0;
      r1 = r1[r0];
      if (!(r1)) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F9742 · crumbsOf
  function make9742(env) {
    return H.capture(function crumbsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r6 = arguments[1];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = "";
      }
      if (!(r2)) {
        r4 = [];
        return r4;
      }
      r5 = r2.crumbs;
      r4 = r5.findIndex;
      r3 = make22131(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = -1;
      if (!(r3 === r0)) {
        r7 = r2.crumbs;
        r5 = r7.slice;
        r0 = 1;
        r4 = r3 + r0;
        r5 = Reflect.apply(r5, r7, [r4]);
      } else {
        r5 = r2.crumbs;
      }
      r0 = 0;
      if (!(r3 >= r0)) {
        r3 = [];
      } else {
        r4 = {label: null, path: null};
        r4.label = r6;
        r2 = r2.home;
        r4.path = r2;
        r2 = [];
        r2[0] = r4;
        r3 = r2;
      }
      r2 = [];
      r10 = r2;
      r9 = r3;
      r8 = 0;
      r8 = H.append(r10, r9, r8);
      r4 = r5.map;
      r3 = make22132(r1);
      r9 = Reflect.apply(r4, r5, [r3]);
      r10 = r2;
      r0 = H.append(r10, r9, r8);
      return r2;
    }, env);
  }

  // F22131
  function make22131(env) {
    return H.capture(function fn22131(arg1) {
      const get_path = arg1.path;
      const value = env[0];
      const get_home = value.home;
      return get_path === get_home;
    }, env);
  }

  // F22132
  function make22132(env) {
    return H.capture(function fn22132(arg1) {
      const value = {label: null, path: null};
      const get_name = arg1.name;
      value.label = get_name;
      const get_path = arg1.path;
      value.path = get_path;
      return value;
    }, env);
  }

  return make1263(void 0);
};
