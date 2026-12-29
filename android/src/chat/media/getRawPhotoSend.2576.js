// Metro 2576 · getRawPhotoSend
module.exports = function(H) {
  // F2577
  function make2577(env) {
    return H.capture(function module2576(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[7] = make17513(scope);
      scope[8] = make17517(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RAW_PHOTO_SEND_DEFAULT = void 0;
      exports.RAW_PHOTO_SEND_DEFAULTS = void 0;
      exports.RAW_PHOTO_SEND_KEYS = void 0;
      exports.RAW_PHOTO_SEND_LEGACY_KEY = void 0;
      exports.getRawPhotoSend = make17514(scope);
      exports.parseRawPhotoSend = make17518(void 0);
      exports.setRawPhotoSend = make17516(scope);
      exports.subscribeRawPhotoSend = make17515(scope);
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
      const value8 = {camera: "dsh.ui.rawPhotoSend.camera.v1", library: "dsh.ui.rawPhotoSend.library.v1"};
      exports.RAW_PHOTO_SEND_KEYS = value8;
      scope[2] = value8;
      exports.RAW_PHOTO_SEND_LEGACY_KEY = "dsh.ui.rawPhotoSend.v1";
      scope[3] = "dsh.ui.rawPhotoSend.v1";
      exports.RAW_PHOTO_SEND_DEFAULT = false;
      const value9 = {camera: false, library: false};
      exports.RAW_PHOTO_SEND_DEFAULTS = value9;
      const value10 = {};
      H.spread(value10, value9);
      scope[4] = value10;
      scope[5] = false;
      const global_Set = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[6] = value12;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value13 = Reflect.apply(get_resolve, global_Promise, []);
      const get_then = value13.then;
      const value14 = make17519(scope);
      const value15 = Reflect.apply(get_then, value13, [value14]);
      const get_then2 = value15.then;
      const value16 = make17520(scope);
      const value17 = Reflect.apply(get_then2, value15, [value16]);
      const get_catch = value17.catch;
      const value18 = make17521(void 0);
      Reflect.apply(get_catch, value17, [value18]);
      return void 0;
    }, env);
  }

  // F17513 · emit
  function make17513(env) {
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
              r0 = r0[6];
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

  // F17514 · getRawPhotoSend
  function make17514(env) {
    return H.capture(function getRawPhotoSend() {
      return env[4];
    }, env);
  }

  // F17515 · subscribeRawPhotoSend
  function make17515(env) {
    return H.capture(function subscribeRawPhotoSend(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[6];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27907(scope);
    }, env);
  }

  // F17516 · setRawPhotoSend
  function make17516(env) {
    return H.capture(function setRawPhotoSend(arg1, arg2) {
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

  // F17517 · _setRawPhotoSend
  function make17517(env) {
    return H.capture(function _setRawPhotoSend() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make27908(r4);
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

  // F17518 · parseRawPhotoSend
  function make17518(env) {
    return H.capture(function parseRawPhotoSend(arg1) {
      return arg1 === "true";
    }, env);
  }

  // F17519
  function make17519(env) {
    return H.capture(function fn17519() {
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const value = env[1];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = env[2];
      const get_camera = value2.camera;
      const value3 = Reflect.apply(get_getItem, get_default, [get_camera]);
      const value4 = [];
      value4[0] = value3;
      const get_default2 = value.default;
      const get_getItem2 = get_default2.getItem;
      const get_library = value2.library;
      const value5 = Reflect.apply(get_getItem2, get_default2, [get_library]);
      value4[1] = value5;
      const get_default3 = value.default;
      const get_getItem3 = get_default3.getItem;
      const value6 = env[3];
      const value7 = Reflect.apply(get_getItem3, get_default3, [value6]);
      value4[2] = value7;
      return Reflect.apply(get_all, global_Promise, [value4]);
    }, env);
  }

  // F17520
  function make17520(env) {
    return H.capture(function fn17520(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r5 = H.begin(r7);
            r6 = r7;
            step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
            r6 = r5;
            r2 = void 0;
            r0 = r6 === r2;
            r6 = void 0;
            if (r0) { block = 30; continue; }
            r6 = r8;
          case 30:
            r8 = void 0;
            if (r0) { block = 63; continue; }
            r9 = r7;
            step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
            r10 = r5;
            r1 = r10 === r2;
            r8 = void 0;
            r0 = r1;
            if (r1) { block = 63; continue; }
            r8 = r9;
            r0 = r1;
          case 63:
            r9 = void 0;
            if (r0) { block = 93; continue; }
            step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
            r10 = r5;
            r1 = r10 === r2;
            r9 = void 0;
            r0 = r1;
            if (r1) { block = 93; continue; }
            r9 = r7;
            r0 = r1;
          case 93:
            if (r0) { block = 99; continue; }
            H.close(r5, false);
          case 99:
            r5 = env;
            r0 = r5[5];
            if (r0) { block = 225; continue; }
            r7 = "true";
            r1 = r9 === r7;
            r3 = null;
            r0 = r1;
            if (r6 === r3) { block = 137; continue; }
            r0 = r1;
            if (r6 === r2) { block = 137; continue; }
            r0 = r6 === r7;
          case 137:
            r6 = {camera: null, library: null};
            r6.camera = r0;
            r0 = r1;
            if (r8 === r3) { block = 165; continue; }
            r0 = r1;
            if (r8 === r2) { block = 165; continue; }
            r0 = r8 === r7;
          case 165:
            r6.library = r0;
            r8 = r6.camera;
            r7 = r5[4];
            r7 = r7.camera;
            if (!(r8 === r7)) { block = 209; continue; }
            r8 = r6.library;
            r7 = r5[4];
            r7 = r7.library;
            if (r8 === r7) { block = 223; continue; }
          case 209:
            r5[4] = r6;
            r5 = r5[7];
            r0 = Reflect.apply(r5, r2, []);
            return r2;
          case 223:
            return r2;
          case 225:
            return r2;
        }
      }
    }, env);
  }

  // F17521
  function make17521(env) {
    return H.capture(function fn17521() {
      return void 0;
    }, env);
  }

  // F27907
  function make27907(env) {
    return H.capture(function fn27907() {
      const get_p = env.p;
      const value = get_p[6];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27908
  function make27908(env) {
    return H.capture(function fn27908(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      scope[4] = 0;
      return H.generator(make34534(scope));
    }, env);
  }

  // F34534 · ?anon_0_
  function make34534(env) {
    return H.capture(function fn34534(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 389; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = true;
              r10 = void 0;
              r9 = globalThis;
              r8 = env.p;
              if (r6 === r7) { block = 355; continue; }
            case 53:
              handler = 327;
              r2 = r4;
              r1[2] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 141; continue; }
              if (r5 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[4] = r12;
              block = 122; continue;
            case 86:
              handler = 327;
              r1[4] = r12;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 327;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 118:
              handler = 327;
              r1[4] = r12;
            case 122:
              handler = 327;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 327;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 299; continue; }
              r13 = r1[0];
              r16 = r1[1];
              r6 = r8[4];
              r6 = r6[r13];
              if (r6 === r16) { block = 280; continue; }
              r8[5] = r11;
              r6 = {};
              r17 = r8[4];
              r18 = r6;
              r14 = H.spread(r18, r17);
              H.own(r6, r13, r16, true);
              r8[4] = r6;
              r6 = r8[7];
              r6 = Reflect.apply(r6, r10, []);
              r1[4] = r5;
              r6 = r8[1];
              r15 = r6.default;
              r14 = r15.setItem;
              r6 = r8[2];
              r13 = r6[r13];
              r6 = H.globalValue("String");
              r6 = Reflect.apply(r6, r10, [r16]);
              r13 = Reflect.apply(r14, r15, [r13, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 280:
              handler = 327;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 299:
              handler = 327;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 318:
              handler = 327;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 327:
              handler = -1;
              r6 = caught;
              r13 = r1[4];
              if (r12 === r13) { block = 346; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 346:
              handler = -1;
              r2 = r7;
              r1[2] = r7;
              throw r6;
            case 355:
              handler = -1;
              if (r3 === r5) { block = 387; continue; }
              if (r3 === r4) { block = 375; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 375:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 387:
              handler = -1;
              throw r0;
            case 389:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  return make2577(void 0);
};
