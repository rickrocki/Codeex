// Metro 1211 · dismissUpdate
module.exports = function(H) {
  // F1212
  function make1212(env) {
    return H.capture(function module1211(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[6] = make9256(scope);
      scope[7] = make9261(scope);
      scope[8] = make9263(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dismissUpdate = make9262(scope);
      exports.getDismissedUpdate = make9258(scope);
      exports.isUpdateDismissed = make9264(void 0);
      exports.loadDismissedUpdate = make9260(scope);
      exports.subscribeDismissedUpdate = make9259(scope);
      exports.updateDismissKey = make9257(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      scope[2] = "@dsh/update-dismissed/v1";
      scope[3] = null;
      scope[4] = false;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      return void 0;
    }, env);
  }

  // F9256 · emit
  function make9256(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[5];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F9257 · updateDismissKey
  function make9257(env) {
    return H.capture(function updateDismissKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = arg1;
      r7 = r1.kind;
      r6 = r1.versionName;
      r5 = r1.buildNumber;
      r4 = r1.otaId;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ":";
      r15 = "";
      r14 = r7;
      r13 = r2;
      r12 = r6;
      r11 = r2;
      r10 = r5;
      r9 = r2;
      r8 = r4;
      r1 = Reflect.apply(r3, r15, [r14, r13, r12, r11, r10, r9, r8]);
      return r1;
    }, env);
  }

  // F9258 · getDismissedUpdate
  function make9258(env) {
    return H.capture(function getDismissedUpdate() {
      return env[3];
    }, env);
  }

  // F9259 · subscribeDismissedUpdate
  function make9259(env) {
    return H.capture(function subscribeDismissedUpdate(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make21917(scope);
    }, env);
  }

  // F9260 · loadDismissedUpdate
  function make9260(env) {
    return H.capture(function loadDismissedUpdate() {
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

  // F9261 · _loadDismissedUpdate
  function make9261(env) {
    return H.capture(function _loadDismissedUpdate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21918(r4);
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

  // F9262 · dismissUpdate
  function make9262(env) {
    return H.capture(function dismissUpdate(arg1) {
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

  // F9263 · _dismissUpdate
  function make9263(env) {
    return H.capture(function _dismissUpdate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21919(r4);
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

  // F9264 · isUpdateDismissed
  function make9264(env) {
    return H.capture(function isUpdateDismissed(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = arg2;
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r1 = arg1;
      r3 = r1.forceUpdate;
      if (!(r3)) {
        r4 = r1.updatePolicy;
        r3 = "mandatory";
        if (!(r4 === r3)) {
          r8 = r1.kind;
          r7 = r1.versionName;
          r6 = r1.buildNumber;
          r5 = r1.otaId;
          r0 = null;
          if (!(!(r5 == r0))) {
            r5 = "";
          }
          r1 = globalThis;
          r1 = H.globalValue("HermesInternal");
          r4 = r1.concat;
          r3 = ":";
          r16 = "";
          r15 = r8;
          r14 = r3;
          r13 = r7;
          r12 = r3;
          r11 = r6;
          r10 = r3;
          r9 = r5;
          r1 = Reflect.apply(r4, r16, [r15, r14, r13, r12, r11, r10, r9]);
          r0 = r1 === r2;
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F21917
  function make21917(env) {
    return H.capture(function fn21917() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F21918
  function make21918(env) {
    return H.capture(function fn21918() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31368(scope));
    }, env);
  }

  // F21919
  function make21919(env) {
    return H.capture(function fn21919(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31369(scope));
    }, env);
  }

  // F31368 · ?anon_0_
  function make31368(env) {
    return H.capture(function fn31368() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 428; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = true;
              r10 = null;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 394; continue; }
            case 53:
              handler = 366;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 216; continue; }
              if (r5 === r6) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r1[2] = r12;
              block = 133; continue;
            case 97:
              handler = 366;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 120:
              handler = 366;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 129:
              handler = 366;
              r1[2] = r12;
            case 133:
              handler = 366;
              r6 = r1[0];
              r13 = r6[0];
              if (!r13) { block = 189; continue; }
              r6 = r6[0];
              r6 = r6.length;
              if (!(r6 > r12)) { block = 189; continue; }
              r6 = r1[1];
              r13 = r6[3];
              if (!(r13 === r10)) { block = 189; continue; }
              r13 = r1[0];
              r13 = r13[0];
              r6[3] = r13;
              r6 = r6[6];
              r6 = Reflect.apply(r6, r8, []);
            case 189:
              handler = 366;
              r6 = r1[1];
              r13 = r6[3];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 216:
              handler = 366;
              if (r3 === r5) { block = 357; continue; }
              if (r3 === r4) { block = 338; continue; }
              r1[1] = r9;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r8;
              r13 = r9[4];
              if (r13) { block = 315; continue; }
              r9[4] = r11;
              r6[0] = r10;
              r1[2] = r5;
              r6 = r9[1];
              r14 = r6.default;
              r13 = r14.getItem;
              r6 = r9[2];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 315:
              handler = 366;
              r13 = r9[3];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 338:
              handler = 366;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 357:
              handler = 366;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 366:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 385; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 385:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 394:
              handler = -1;
              if (r3 === r5) { block = 426; continue; }
              if (r3 === r4) { block = 414; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 414:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 426:
              handler = -1;
              throw r0;
            case 428:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31369 · ?anon_0_
  function make31369(env) {
    return H.capture(function fn31369(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 313; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = true;
              r8 = void 0;
              if (r6 === r7) { block = 279; continue; }
            case 51:
              handler = 251;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 251;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 251;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 251;
              r1[3] = r11;
            case 120:
              handler = 251;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 251;
              if (r3 === r5) { block = 242; continue; }
              if (r3 === r4) { block = 223; continue; }
              r14 = r1[0];
              r10[3] = r14;
              r10[4] = r9;
              r6 = r10[6];
              r6 = Reflect.apply(r6, r8, []);
              r1[3] = r5;
              r6 = r10[1];
              r13 = r6.default;
              r12 = r13.setItem;
              r6 = r10[2];
              r12 = Reflect.apply(r12, r13, [r6, r14]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 223:
              handler = 251;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 242:
              handler = 251;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 251:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 270; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 270:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 279:
              handler = -1;
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 299; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 299:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 311:
              handler = -1;
              throw r0;
            case 313:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  return make1212(void 0);
};
