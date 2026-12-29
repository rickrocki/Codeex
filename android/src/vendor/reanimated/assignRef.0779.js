// Metro 779 · assignRef
module.exports = function(H) {
  // F780
  function make780(env) {
    return H.capture(function module779(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.assignRef = make6900(void 0);
      exports.isFirstReactRender = make6903(scope);
      exports.isReactRendering = make6902(scope);
      exports.mergeRefs = make6901(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F6900 · assignRef
  function make6900(env) {
    return H.capture(function assignRef(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = arg2;
      if (!(typeof r2 === "function")) {
        if (r2) {
          r2.current = r1;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r1 = void 0;
      if (!(!(typeof r2 === "function"))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F6901 · mergeRefs
  function make6901(env) {
    return H.capture(function mergeRefs() {
      "use strict";
      const scope = H.scope(env);
      const value = H.rest(arguments, 0);
      scope[0] = value;
      return make20814(scope);
    }, env);
  }

  // F6902 · isReactRendering
  function make6902(env) {
    return H.capture(function isReactRendering() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[0];
      r3 = r4.default;
      r5 = r3.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
      r0 = null;
      r2 = r5 == r0;
      r3 = void 0;
      if (!(r2)) {
        r6 = r5.A;
        r2 = r6 == r0;
        r3 = void 0;
        if (!(r2)) {
          r5 = r6.getOwner;
          r2 = r5 == r0;
          r3 = void 0;
          if (!(r2)) {
            r3 = Reflect.apply(r5, r6, []);
          }
        }
      }
      if (!(r3)) {
        r5 = r4.default;
        r6 = r5.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        r2 = r6 == r0;
        r5 = void 0;
        if (!(r2)) {
          r6 = r6.ReactCurrentOwner;
          r2 = r6 == r0;
          r5 = void 0;
          if (!(r2)) {
            r5 = r6.current;
          }
        }
        r3 = r5;
      }
      if (!(r3)) {
        r4 = r4.default;
        r5 = r4.__SERVER_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
        r2 = r5 == r0;
        r4 = void 0;
        if (!(r2)) {
          r5 = r5.ReactCurrentOwner;
          r0 = r5 == r0;
          r4 = void 0;
          if (!(r0)) {
            r4 = r5.current;
          }
        }
        r3 = r4;
      }
      r0 = !r3;
      r0 = !r0;
      return r0;
    }, env);
  }

  // F6903 · isFirstReactRender
  function make6903(env) {
    return H.capture(function isFirstReactRender() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r2 = r2[0];
      r3 = r2.default;
      r5 = r3.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
      r0 = null;
      r1 = r5 == r0;
      r4 = void 0;
      if (!(r1)) {
        r6 = r5.A;
        r1 = r6 == r0;
        r4 = void 0;
        if (!(r1)) {
          r5 = r6.getOwner;
          r1 = r5 == r0;
          r4 = void 0;
          if (!(r1)) {
            r4 = Reflect.apply(r5, r6, []);
          }
        }
      }
      if (!(r4)) {
        r5 = r2.default;
        r6 = r5.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        r1 = r6 == r0;
        r5 = void 0;
        if (!(r1)) {
          r6 = r6.ReactCurrentOwner;
          r1 = r6 == r0;
          r5 = void 0;
          if (!(r1)) {
            r5 = r6.current;
          }
        }
        r4 = r5;
      }
      if (!(r4)) {
        r2 = r2.default;
        r5 = r2.__SERVER_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
        r1 = r5 == r0;
        r2 = void 0;
        if (!(r1)) {
          r5 = r5.ReactCurrentOwner;
          r1 = r5 == r0;
          r2 = void 0;
          if (!(r1)) {
            r2 = r5.current;
          }
        }
        r4 = r2;
      }
      r2 = r4;
      if (r2) {
        r0 = r4 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = r4.alternate;
        }
        r2 = !r3;
      }
      return r2;
    }, env);
  }

  // F20814
  function make20814(env) {
    return H.capture(function fn20814(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      const get_map = value.map;
      const value2 = make30970(scope);
      const value3 = Reflect.apply(get_map, value, [value2]);
      scope[1] = value3;
      return make30971(scope);
    }, env);
  }

  // F30970
  function make30970(env) {
    return H.capture(function fn30970(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(null);
            r4 = arg1;
            r2[0] = r4;
            r1 = env;
            r3 = r1[0];
            if (typeof r4 === "function") { block = 43; continue; }
            r1 = void 0;
            if (!r4) { block = 66; continue; }
            r4.current = r3;
            r1 = void 0;
            block = 66; continue;
          case 43:
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r3]);
            r3 = void 0;
            if (!(typeof r4 === "function")) { block = 63; continue; }
            r3 = r4;
          case 63:
            r1 = r3;
          case 66:
            r0 = null;
            if (!(r1 == r0)) { block = 77; continue; }
            r1 = make36184(r2);
          case 77:
            return r1;
        }
      }
    }, env);
  }

  // F30971
  function make30971(env) {
    return H.capture(function fn30971() {
      "use strict";
      const value = env[1];
      const get_forEach = value.forEach;
      const value2 = make36185(void 0);
      return Reflect.apply(get_forEach, value, [value2]);
    }, env);
  }

  // F36184
  function make36184(env) {
    return H.capture(function fn36184() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            if (typeof r3 === "function") { block = 32; continue; }
            r2 = void 0;
            if (!r3) { block = 57; continue; }
            r1 = null;
            r3.current = r1;
            r2 = void 0;
            block = 57; continue;
          case 32:
            r1 = null;
            r0 = void 0;
            r4 = Reflect.apply(r3, r0, [r1]);
            r3 = void 0;
            if (!(typeof r4 === "function")) { block = 54; continue; }
            r3 = r4;
          case 54:
            r2 = r3;
          case 57:
            return r2;
        }
      }
    }, env);
  }

  // F36185
  function make36185(env) {
    return H.capture(function fn36185(arg1) {
      "use strict";
      return arg1();
    }, env);
  }

  return make780(void 0);
};
