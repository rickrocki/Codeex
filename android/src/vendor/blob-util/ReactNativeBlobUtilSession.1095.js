// Metro 1095 · ReactNativeBlobUtilSession
module.exports = function(H) {
  // F1096
  function make1096(env) {
    return H.capture(function module1095(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = metroRequire;
      r3[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = {};
      r3[2] = r1;
      r1 = make8157(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "getSession";
      r4 = make8158(r3);
      H.own(r1, r6, r4, false);
      r6 = "setSession";
      r4 = make8159(r3);
      H.own(r1, r6, r4, false);
      r6 = "removeSession";
      r4 = make8160(r3);
      H.own(r1, r6, r4, false);
      r6 = "add";
      r4 = make8161(r3);
      H.own(r5, r6, r4, false);
      r6 = "remove";
      r4 = make8162(r3);
      H.own(r5, r6, r4, false);
      r6 = "list";
      r4 = make8163(r3);
      H.own(r5, r6, r4, false);
      r4 = "dispose";
      r3 = make8164(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F8157 · ReactNativeBlobUtilSession
  function make8157(env) {
    return H.capture(function ReactNativeBlobUtilSession(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = new.target;
      r0 = r0.prototype;
      r0 = H.objectOf(r0);
      r3 = arg1;
      r0.name = r3;
      r1 = env;
      r2 = r1[2];
      r1 = r2[r3];
      if (!(r1)) {
        r1 = arg2;
        r4 = globalThis;
        r5 = H.globalValue("Array");
        r4 = r5.isArray;
        r4 = Reflect.apply(r4, r5, [r1]);
        if (!(r4)) {
          r4 = [];
          r2[r3] = r4;
        } else {
          r2[r3] = r1;
        }
      }
      return r0;
    }, env);
  }

  // F8158 · getSession
  function make8158(env) {
    return H.capture(function getSession(arg1) {
      "use strict";
      const value = env[2];
      return value[arg1];
    }, env);
  }

  // F8159 · setSession
  function make8159(env) {
    return H.capture(function setSession(arg1, arg2) {
      "use strict";
      const value = env[2];
      value[arg1] = arg2;
      return void 0;
    }, env);
  }

  // F8160 · removeSession
  function make8160(env) {
    return H.capture(function removeSession(arg1) {
      "use strict";
      const value = env[2];
      delete value[arg1];
      return void 0;
    }, env);
  }

  // F8161 · add
  function make8161(env) {
    return H.capture(function add(arg1) {
      "use strict";
      const value = env[2];
      const get_name = this.name;
      const value2 = value[get_name];
      const get_push = value2.push;
      Reflect.apply(get_push, value2, [arg1]);
      return this;
    }, env);
  }

  // F8162 · remove
  function make8162(env) {
    return H.capture(function remove(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r6 = env;
            r9 = arg1;
            r8 = r6[2];
            r7 = r5.name;
            r8 = r8[r7];
            r7 = r8.length;
            r0 = 0;
            r4 = r0 < r7;
            r2 = 1;
            if (!r4) { block = 90; continue; }
          case 39:
            r7 = r8[r0];
            r1 = r0;
            if (r7 === r9) { block = 65; continue; }
            r0 = r1 + r2;
            r7 = r8.length;
            if (r0 < r7) { block = 39; continue; }
            block = 90; continue;
          case 65:
            r7 = r6[2];
            r6 = r5.name;
            r7 = r7[r6];
            r6 = r7.splice;
            r6 = Reflect.apply(r6, r7, [r1, r2]);
          case 90:
            return r5;
        }
      }
    }, env);
  }

  // F8163 · list
  function make8163(env) {
    return H.capture(function list() {
      "use strict";
      const value = env[2];
      const get_name = this.name;
      return value[get_name];
    }, env);
  }

  // F8164 · dispose
  function make8164(env) {
    return H.capture(function dispose() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r5 = env;
      r1 = H.scope(env);
      r1[0] = r2;
      r4 = r5[0];
      r3 = r5[1];
      r3 = r3[0];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.requireNativeModule;
      r4 = Reflect.apply(r3, r0, []);
      r3 = r4.removeSession;
      r5 = r5[2];
      r2 = r2.name;
      r2 = r5[r2];
      if (!(r2)) {
        r2 = [];
      }
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.then;
      r1 = make21260(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F21260
  function make21260(env) {
    return H.capture(function fn21260() {
      "use strict";
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      const get_name = value2.name;
      delete value[get_name];
      return void 0;
    }, env);
  }

  return make1096(void 0);
};
