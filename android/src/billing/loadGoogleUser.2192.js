// Metro 2192 · loadGoogleUser
module.exports = function(H) {
  // F2193
  function make2193(env) {
    return H.capture(function module2192(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make15449(void 0);
      scope[3] = make15450(scope);
      const fn_loadGoogleUser = make15453(scope);
      scope[6] = fn_loadGoogleUser;
      scope[7] = make15454(scope);
      scope[8] = make15456(scope);
      scope[9] = make15458(scope);
      scope[10] = make15460(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cachedGoogleUser = make15452(scope);
      exports.ensureGoogleUser = make15455(scope);
      exports.googleAuthAvailable = make15451(scope);
      exports.loadGoogleUser = fn_loadGoogleUser;
      exports.signInGoogle = make15457(scope);
      exports.signOutGoogle = make15459(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      scope[4] = null;
      scope[5] = false;
      return void 0;
    }, env);
  }

  // F15449 · normalize
  function make15449(env) {
    return H.capture(function normalize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r5 = arg1;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r2 = r5.idToken;
          r1 = "";
          r4 = r1;
          if (!(!(typeof r2 === "string"))) {
            r4 = r5.idToken;
          }
          r2 = r5.email;
          r3 = r1;
          if (!(!(typeof r2 === "string"))) {
            r3 = r5.email;
          }
          r6 = r5.sub;
          r2 = r1;
          if (!(!(typeof r6 === "string"))) {
            r2 = r5.sub;
          }
          if (!(r4 === r1)) {
            if (!(r3 === r1)) {
              if (!(r2 === r1)) {
                r1 = {idToken: null, email: null, sub: null};
                r1.idToken = r4;
                r1.email = r3;
                r1.sub = r2;
                return r1;
              }
            }
          }
          r0 = null;
          return r0;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F15450 · loadBridge
  function make15450(env) {
    return H.capture(function loadBridge() {
      var r0, r1, r2, r3;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = void 0;
              handler = 73;
              r0 = env;
              r0 = r0[1];
              r0 = r0.NativeModules;
              r2 = r0.DSHGoogleAuth;
              r1 = r2;
              r0 = null;
              if (!r2) { block = 71; continue; }
              r2 = r1;
              r2 = r2.signIn;
              r0 = null;
              if (!(typeof r2 === "function")) { block = 71; continue; }
              r2 = r1;
              r2 = r2.getCurrentUser;
              r0 = null;
              if (!(typeof r2 === "function")) { block = 71; continue; }
              r0 = r1;
            case 71:
              handler = -1;
              return r0;
            case 73:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F15451 · googleAuthAvailable
  function make15451(env) {
    return H.capture(function googleAuthAvailable() {
      const value = env[3];
      const value2 = value();
      return value2 !== null;
    }, env);
  }

  // F15452 · cachedGoogleUser
  function make15452(env) {
    return H.capture(function cachedGoogleUser() {
      return env[4];
    }, env);
  }

  // F15453 · loadGoogleUser
  function make15453(env) {
    return H.capture(function loadGoogleUser() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F15454 · _loadGoogleUser
  function make15454(env) {
    return H.capture(function _loadGoogleUser() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26025(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F15455 · ensureGoogleUser
  function make15455(env) {
    return H.capture(function ensureGoogleUser() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F15456 · _ensureGoogleUser
  function make15456(env) {
    return H.capture(function _ensureGoogleUser() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26026(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F15457 · signInGoogle
  function make15457(env) {
    return H.capture(function signInGoogle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F15458 · _signInGoogle
  function make15458(env) {
    return H.capture(function _signInGoogle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26027(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F15459 · signOutGoogle
  function make15459(env) {
    return H.capture(function signOutGoogle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F15460 · _signOutGoogle
  function make15460(env) {
    return H.capture(function _signOutGoogle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26028(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F26025
  function make26025(env) {
    return H.capture(function fn26025() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make33512(scope));
    }, env);
  }

  // F26026
  function make26026(env) {
    return H.capture(function fn26026() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make33513(scope));
    }, env);
  }

  // F26027
  function make26027(env) {
    return H.capture(function fn26027() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[3] = 0;
      return H.generator(make33514(scope));
    }, env);
  }

  // F26028
  function make26028(env) {
    return H.capture(function fn26028() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make33515(scope));
    }, env);
  }

  // F33512 · ?anon_0_
  function make33512(env) {
    return H.capture(function fn33512() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 363; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = null;
              r10 = true;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 329; continue; }
            case 53:
              handler = 301;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 178; continue; }
              if (r5 === r6) { block = 135; continue; }
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 103; continue; }
              r6 = r1[0];
              r13 = r1[1];
              r6 = Reflect.apply(r6, r8, [r0]);
              r13[4] = r6;
              r1[2] = r12;
              block = 147; continue;
            case 103:
              handler = 301;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 126:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 135:
              handler = 301;
              r6 = r1[1];
              r1[2] = r12;
              r6[4] = r11;
            case 147:
              handler = 301;
              r6 = r1[1];
              r6[5] = r10;
              r13 = r6[4];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 178:
              handler = 301;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 273; continue; }
              r1[1] = r9;
              r6 = r9[3];
              r13 = Reflect.apply(r6, r8, []);
              if (r13) { block = 224; continue; }
              r9[4] = r11;
              r9[5] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 224:
              handler = 301;
              r1[2] = r5;
              r6 = r9[2];
              r1[0] = r6;
              r6 = r13.getCurrentUser;
              r13 = Reflect.apply(r6, r13, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 273:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 292:
              handler = 301;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 301:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 320; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 320:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 329:
              handler = -1;
              if (r3 === r5) { block = 361; continue; }
              if (r3 === r4) { block = 349; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 349:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 361:
              handler = -1;
              throw r0;
            case 363:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33513 · ?anon_0_
  function make33513(env) {
    return H.capture(function fn33513() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 192; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 155; continue; }
              handler = 144;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = env.p;
              r7 = r5[5];
              if (r7) { block = 93; continue; }
              r8 = r5[6];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 93:
              handler = 144;
              r7 = r5[4];
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 144;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 144;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 144:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 155:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 178; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 178:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 190:
              handler = -1;
              throw r0;
            case 192:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33514 · ?anon_0_
  function make33514(env) {
    return H.capture(function fn33514() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 549; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = true;
              if (r13 === r7) { block = 515; continue; }
            case 53:
              handler = 480;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[5];
              if (r12 === r13) { block = 334; continue; }
              if (r5 === r13) { block = 235; continue; }
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 203; continue; }
              r14 = r1[0];
              r13 = r1[1];
              r14 = Reflect.apply(r14, r10, [r0]);
              r13[0] = r14;
              r13 = r13[0];
              if (r13) { block = 146; continue; }
              r1[3] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {ok: false, user: null, error: "incomplete"};
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 146:
              handler = 480;
              r13 = r1[1];
              r14 = r1[2];
              r15 = r13[0];
              r14[4] = r15;
              r14[5] = r8;
              r14 = {ok: true, user: null, error: null};
              r13 = r13[0];
              r14.user = r13;
              r1[3] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 203:
              handler = 480;
              r1[3] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 226:
              handler = 480;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 235:
              handler = 480;
              r13 = r1[1];
              r14 = r1[4];
              r6 = r14;
              r1[3] = r12;
              r13[1] = r14;
              r14 = r13[1];
              r13 = H.globalValue("Error");
              r13 = r14 instanceof r13;
              r14 = r1[1];
              if (r13) { block = 292; continue; }
              r15 = H.globalValue("String");
              r13 = r14[1];
              r13 = Reflect.apply(r15, r10, [r13]);
              block = 301; continue;
            case 292:
              handler = 480;
              r14 = r14[1];
              r13 = r14.message;
            case 301:
              handler = 480;
              r14 = {ok: false, user: null, error: null};
              r14.error = r13;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 334:
              handler = 480;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 452; continue; }
              r1[2] = r11;
              r13 = H.scope(null);
              r1[1] = r13;
              r13[0] = r10;
              r13 = r11[3];
              r14 = Reflect.apply(r13, r10, []);
              if (r14) { block = 403; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {ok: false, user: null, error: "unavailable"};
              r13 = {value: null, done: true};
              r13.value = r15;
              return r13;
            case 403:
              handler = 480;
              r1[3] = r5;
              r13 = r11[2];
              r1[0] = r13;
              r13 = r14.signIn;
              r14 = Reflect.apply(r13, r14, []);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 452:
              handler = 480;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 471:
              handler = 480;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 480:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[4] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 506; continue; }
              r1[5] = r5;
              block = 53; continue;
            case 506:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 515:
              handler = -1;
              if (r3 === r5) { block = 547; continue; }
              if (r3 === r4) { block = 535; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 535:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 547:
              handler = -1;
              throw r0;
            case 549:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33515 · ?anon_0_
  function make33515(env) {
    return H.capture(function fn33515() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 320; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = null;
              r8 = true;
              if (r6 === r7) { block = 286; continue; }
            case 53:
              handler = 258;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r12 === r6) { block = 141; continue; }
              if (r5 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[2] = r12;
              block = 122; continue;
            case 86:
              handler = 258;
              r1[2] = r12;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 258;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 118:
              handler = 258;
              r1[2] = r12;
            case 122:
              handler = 258;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 258;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r6 = r11[3];
              r13 = Reflect.apply(r6, r10, []);
              r11[4] = r9;
              r11[5] = r8;
              if (r13) { block = 187; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 187:
              handler = 258;
              r1[2] = r5;
              r6 = r13.signOut;
              r13 = Reflect.apply(r6, r13, []);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 230:
              handler = 258;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 249:
              handler = 258;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 258:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 277; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 277:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 286:
              handler = -1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 318:
              handler = -1;
              throw r0;
            case 320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2193(void 0);
};
