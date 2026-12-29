// Metro 2849 · getRecentPhotoPreview
module.exports = function(H) {
  // F2850
  function make2850(env) {
    return H.capture(function module2849(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[6] = make18511(scope);
      scope[7] = make18515(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RECENT_PHOTO_PREVIEW_DEFAULT = void 0;
      exports.RECENT_PHOTO_PREVIEW_KEY = void 0;
      exports.getRecentPhotoPreview = make18512(scope);
      exports.parseRecentPhotoPreview = make18516(void 0);
      exports.setRecentPhotoPreview = make18514(scope);
      exports.subscribeRecentPhotoPreview = make18513(scope);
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
      exports.RECENT_PHOTO_PREVIEW_KEY = "dsh.ui.recentPhotoPreview.v1";
      scope[2] = "dsh.ui.recentPhotoPreview.v1";
      exports.RECENT_PHOTO_PREVIEW_DEFAULT = false;
      scope[3] = false;
      scope[4] = false;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value10 = Reflect.apply(get_resolve, global_Promise, []);
      const get_then = value10.then;
      const value11 = make18517(scope);
      const value12 = Reflect.apply(get_then, value10, [value11]);
      const get_then2 = value12.then;
      const value13 = make18518(scope);
      const value14 = Reflect.apply(get_then2, value12, [value13]);
      const get_catch = value14.catch;
      const value15 = make18519(void 0);
      Reflect.apply(get_catch, value14, [value15]);
      return void 0;
    }, env);
  }

  // F18511 · emit
  function make18511(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = env;
              r0 = r0[5];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 33:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r3 = Reflect.apply(r3, r0, []);
              block = 33; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F18512 · getRecentPhotoPreview
  function make18512(env) {
    return H.capture(function getRecentPhotoPreview() {
      return env[3];
    }, env);
  }

  // F18513 · subscribeRecentPhotoPreview
  function make18513(env) {
    return H.capture(function subscribeRecentPhotoPreview(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make29326(scope);
    }, env);
  }

  // F18514 · setRecentPhotoPreview
  function make18514(env) {
    return H.capture(function setRecentPhotoPreview(arg1) {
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

  // F18515 · _setRecentPhotoPreview
  function make18515(env) {
    return H.capture(function _setRecentPhotoPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29327(r4);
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

  // F18516 · parseRecentPhotoPreview
  function make18516(env) {
    return H.capture(function parseRecentPhotoPreview(arg1) {
      return arg1 === "true";
    }, env);
  }

  // F18517
  function make18517(env) {
    return H.capture(function fn18517() {
      const value = env[1];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = env[2];
      return Reflect.apply(get_getItem, get_default, [value2]);
    }, env);
  }

  // F18518
  function make18518(env) {
    return H.capture(function fn18518(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r0 = r2[4];
      if (!(r0)) {
        r4 = arg1;
        r3 = "true";
        r0 = r4 === r3;
        r3 = r2[3];
        if (!(r0 === r3)) {
          r2[3] = r0;
          r2 = r2[6];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, []);
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F18519
  function make18519(env) {
    return H.capture(function fn18519() {
      return void 0;
    }, env);
  }

  // F29326
  function make29326(env) {
    return H.capture(function fn29326() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F29327
  function make29327(env) {
    return H.capture(function fn29327(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make35239(scope));
    }, env);
  }

  // F35239 · ?anon_0_
  function make35239(env) {
    return H.capture(function fn35239(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 356; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = true;
              r10 = void 0;
              r9 = globalThis;
              r8 = env.p;
              if (r6 === r7) { block = 322; continue; }
            case 53:
              handler = 294;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r12 === r6) { block = 141; continue; }
              if (r5 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[3] = r12;
              block = 122; continue;
            case 86:
              handler = 294;
              r1[3] = r12;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 294;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 118:
              handler = 294;
              r1[3] = r12;
            case 122:
              handler = 294;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 294;
              if (r3 === r5) { block = 285; continue; }
              if (r3 === r4) { block = 266; continue; }
              r16 = r1[0];
              r6 = r8[3];
              if (r6 === r16) { block = 247; continue; }
              r8[4] = r11;
              r8[3] = r16;
              r6 = r8[6];
              r6 = Reflect.apply(r6, r10, []);
              r1[3] = r5;
              r6 = r8[1];
              r15 = r6.default;
              r14 = r15.setItem;
              r13 = r8[2];
              r6 = H.globalValue("String");
              r6 = Reflect.apply(r6, r10, [r16]);
              r13 = Reflect.apply(r14, r15, [r13, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 247:
              handler = 294;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 266:
              handler = 294;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 285:
              handler = 294;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 294:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 313; continue; }
              r1[2] = r5;
              block = 53; continue;
            case 313:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 322:
              handler = -1;
              if (r3 === r5) { block = 354; continue; }
              if (r3 === r4) { block = 342; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 342:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 354:
              handler = -1;
              throw r0;
            case 356:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2850(void 0);
};
