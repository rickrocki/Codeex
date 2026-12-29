// Metro 2898 · applyWorktreeAction
module.exports = function(H) {
  // F2899
  function make2899(env) {
    return H.capture(function module2898(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make18724(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyWorktreeAction = make18723(scope);
      exports.worktreeHasLifecycle = make18721(void 0);
      exports.worktreePollMs = make18722(void 0);
      exports.worktreeReceiptReady = make18720(void 0);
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

  // F18720 · worktreeReceiptReady
  function make18720(env) {
    return H.capture(function worktreeReceiptReady(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r3 = arg2;
      r0 = !r4;
      if (r4) {
        r4 = r3.isolated;
        r1 = true;
        r0 = r4 === r1;
      }
      if (!(r0)) {
        r4 = r3.worktreeRequested;
        r1 = true;
        r1 = r4 === r1;
        if (r1) {
          r4 = r3.worktreeOwner;
          r3 = "host";
          r1 = r4 === r3;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F18721 · worktreeHasLifecycle
  function make18721(env) {
    return H.capture(function worktreeHasLifecycle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r4;
      if (r1) {
        r3 = r4.request;
        if (!(r3)) {
          r3 = r4.creation;
        }
        if (!(r3)) {
          r3 = r4.failure;
        }
        if (!(r3)) {
          r3 = r4.missing;
        }
        if (!(r3)) {
          r3 = r4.restoration;
        }
        if (!(r3)) {
          r3 = r4.waiting;
        }
        r1 = r3;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F18722 · worktreePollMs
  function make18722(env) {
    return H.capture(function worktreePollMs(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      if (!(r2)) {
        r0 = 0;
        return r0;
      }
      r3 = r2.creation;
      if (!(r3)) {
        r3 = r2.restoration;
        if (!(r3)) {
          r3 = r2.waiting;
          if (!(r3)) {
            r3 = r2.request;
            if (!(r3)) {
              r3 = r2.failure;
              if (!(r3)) {
                r3 = r2.missing;
                if (!(r3)) {
                  r2 = r2.created;
                  r0 = 0;
                  if (r2) {
                    r0 = 15000;
                  }
                  return r0;
                }
              }
            }
            r0 = 5000;
            return r0;
          }
        }
      }
      r0 = 1500;
      return r0;
    }, env);
  }

  // F18723 · applyWorktreeAction
  function make18723(env) {
    return H.capture(function applyWorktreeAction(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[1];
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

  // F18724 · _applyWorktreeAction
  function make18724(env) {
    return H.capture(function _applyWorktreeAction() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29550(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[1] = r2;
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

  // F29550
  function make29550(env) {
    return H.capture(function fn29550(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make35364(scope));
    }, env);
  }

  // F35364 · ?anon_0_
  function make35364(env) {
    return H.capture(function fn35364(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 275; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 238; continue; }
              handler = 227;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 128; continue; }
              r5 = 1;
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r5 = r1[3];
              r7 = r5[0];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, []);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 100:
              handler = 227;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 119:
              handler = 227;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 128:
              handler = 227;
              r5 = 1;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 199; continue; }
              r10 = H.scope(null);
              r1[3] = r10;
              r9 = r1[0];
              r8 = r1[1];
              r7 = r1[2];
              r10[0] = r7;
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 199:
              handler = 227;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 218:
              handler = 227;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 227:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 238:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 261; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 261:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 273:
              handler = -1;
              throw r0;
            case 275:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2899(void 0);
};
