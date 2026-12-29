// Metro 2413 · clearShareInbox
module.exports = function(H) {
  // F2414
  function make2414(env) {
    return H.capture(function module2413(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make16649(scope);
      scope[13] = make16650(void 0);
      scope[14] = make16651(scope);
      scope[15] = make16652(scope);
      scope[16] = make16653(scope);
      scope[17] = make16654(scope);
      scope[18] = make16655(scope);
      scope[19] = make16656(scope);
      scope[20] = make16657(scope);
      scope[21] = make16658(scope);
      scope[22] = make16659(scope);
      scope[23] = make16661(scope);
      scope[24] = make16663(scope);
      scope[25] = make16665(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SHARE_INBOX_TTL_MS = void 0;
      exports.clearShareInbox = make16667(scope);
      exports.ingestSharedContent = make16664(scope);
      exports.loadShareInbox = make16660(scope);
      exports.refreshShareInbox = make16662(scope);
      exports.removeShareInboxItem = make16666(scope);
      exports.shareInboxSnapshot = make16669(scope);
      exports.subscribeShareInbox = make16668(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      scope[5] = "@dsh/share-inbox/v1";
      exports.SHARE_INBOX_TTL_MS = 86400000;
      scope[6] = 86400000;
      scope[7] = null;
      scope[8] = false;
      scope[9] = null;
      const global_Set = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[10] = value12;
      const value13 = [];
      scope[11] = value13;
      return void 0;
    }, env);
  }

  // F16649 · notify
  function make16649(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[10];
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

  // F16650 · isItem
  function make16650(env) {
    return H.capture(function isItem(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r3 = r2.id;
          r0 = typeof r3 === "string";
          if (!(!(typeof r3 === "string"))) {
            r3 = r2.name;
            r0 = typeof r3 === "string";
          }
          if (r0) {
            r3 = r2.mediaType;
            r0 = typeof r3 === "string";
          }
          if (r0) {
            r3 = r2.kind;
            r0 = typeof r3 === "string";
          }
          if (r0) {
            r2 = r2.receivedAt;
            r0 = typeof r2 === "number";
          }
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F16651 · fileExists
  function make16651(env) {
    return H.capture(function fileExists(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F16652 · _fileExists
  function make16652(env) {
    return H.capture(function _fileExists() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27199(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F16653 · pruneExpired
  function make16653(env) {
    return H.capture(function pruneExpired(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F16654 · _pruneExpired
  function make16654(env) {
    return H.capture(function _pruneExpired() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27200(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F16655 · load
  function make16655(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F16656 · _load
  function make16656(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27201(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F16657 · ensureLoaded
  function make16657(env) {
    return H.capture(function ensureLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[7];
      if (!(r1)) {
        r1 = r3[9];
        if (!(r1)) {
          r2 = r3[18];
          r0 = void 0;
          r5 = Reflect.apply(r2, r0, []);
          r4 = r5.finally;
          r2 = make27202(r3);
          r2 = Reflect.apply(r4, r5, [r2]);
          r3[9] = r2;
          r1 = r2;
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F16658 · persist
  function make16658(env) {
    return H.capture(function persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F16659 · _persist
  function make16659(env) {
    return H.capture(function _persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27203(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F16660 · loadShareInbox
  function make16660(env) {
    return H.capture(function loadShareInbox() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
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

  // F16661 · _loadShareInbox
  function make16661(env) {
    return H.capture(function _loadShareInbox() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27204(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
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

  // F16662 · refreshShareInbox
  function make16662(env) {
    return H.capture(function refreshShareInbox() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F16663 · _refreshShareInbox
  function make16663(env) {
    return H.capture(function _refreshShareInbox() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27205(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F16664 · ingestSharedContent
  function make16664(env) {
    return H.capture(function ingestSharedContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F16665 · _ingestSharedContent
  function make16665(env) {
    return H.capture(function _ingestSharedContent() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27206(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F16666 · removeShareInboxItem
  function make16666(env) {
    return H.capture(function removeShareInboxItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r4 = r2[7];
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = [];
      }
      r5 = r4.filter;
      r3 = make27207(r3);
      r3 = Reflect.apply(r5, r4, [r3]);
      r5 = r3.length;
      r4 = r4.length;
      if (!(r5 === r4)) {
        r2[7] = r3;
        r3 = r2[12];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, []);
        r2 = r2[21];
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16667 · clearShareInbox
  function make16667(env) {
    return H.capture(function clearShareInbox() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[8];
      if (!(r0)) {
        r3 = [];
        r2[7] = r3;
        r3 = r2[12];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, []);
        r2 = r2[21];
        r2 = Reflect.apply(r2, r0, []);
        r0 = true;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F16668 · subscribeShareInbox
  function make16668(env) {
    return H.capture(function subscribeShareInbox(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[10];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27208(scope);
    }, env);
  }

  // F16669 · shareInboxSnapshot
  function make16669(env) {
    return H.capture(function shareInboxSnapshot() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[7];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[11];
      }
      return r1;
    }, env);
  }

  // F27199
  function make27199(env) {
    return H.capture(function fn27199(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34126(scope));
    }, env);
  }

  // F27200
  function make27200(env) {
    return H.capture(function fn27200(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make34127(scope));
    }, env);
  }

  // F27201
  function make27201(env) {
    return H.capture(function fn27201() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make34128(scope));
    }, env);
  }

  // F27202
  function make27202(env) {
    return H.capture(function fn27202() {
      env[9] = null;
      return void 0;
    }, env);
  }

  // F27203
  function make27203(env) {
    return H.capture(function fn27203() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make34129(scope));
    }, env);
  }

  // F27204
  function make27204(env) {
    return H.capture(function fn27204() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make34130(scope));
    }, env);
  }

  // F27205
  function make27205(env) {
    return H.capture(function fn27205() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      const value2 = H.generator(make34131(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27206
  function make27206(env) {
    return H.capture(function fn27206(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make34132(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27207
  function make27207(env) {
    return H.capture(function fn27207(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F27208
  function make27208(env) {
    return H.capture(function fn27208() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F34126 · ?anon_0_
  function make34126(env) {
    return H.capture(function fn34126(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 429; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = "";
              r8 = globalThis;
              if (r6 === r7) { block = 395; continue; }
            case 55:
              handler = 354;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 170; continue; }
              if (r5 === r6) { block = 164; continue; }
              if (r4 === r6) { block = 141; continue; }
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 109; continue; }
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 354;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 132:
              handler = 354;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 141:
              handler = 354;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 164:
              handler = 354;
              r1[3] = r12;
              block = 258; continue;
            case 170:
              handler = 354;
              if (r3 === r5) { block = 345; continue; }
              if (r3 === r4) { block = 326; continue; }
              r1[2] = r11;
              r13 = H.scope(null);
              r1[1] = r13;
              r15 = r1[0];
              r13[0] = r10;
              r14 = r15.replace;
              r6 = new RegExp("^file:\\/\\/", "");
              r14 = Reflect.apply(r14, r15, [r6, r9]);
              r13[0] = r14;
              r1[3] = r5;
              r6 = H.globalValue("decodeURIComponent");
              r6 = Reflect.apply(r6, r10, [r14]);
              r13[0] = r6;
              r1[3] = r12;
            case 258:
              handler = 354;
              r6 = r1[1];
              r13 = r1[2];
              r1[3] = r4;
              r13 = r13[4];
              r13 = r13.default;
              r14 = r13.fs;
              r13 = r14.exists;
              r6 = r6[0];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 326:
              handler = 354;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 345:
              handler = 354;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 354:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 386; continue; }
              if (r5 === r13) { block = 377; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 377:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 386:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 395:
              handler = -1;
              if (r3 === r5) { block = 427; continue; }
              if (r3 === r4) { block = 415; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 415:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 427:
              handler = -1;
              throw r0;
            case 429:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34127 · ?anon_0_
  function make34127(env) {
    return H.capture(function fn34127(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 515; continue; }
              r0 = arg2;
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 481; continue; }
            case 49:
              handler = 446;
              r2 = r4;
              r1[9] = r4;
              r11 = r1[8];
              if (r10 === r11) { block = 150; continue; }
              if (r5 === r11) { block = 130; continue; }
              if (r3 === r5) { block = 121; continue; }
              if (r3 === r4) { block = 91; continue; }
              if (r0) { block = 301; continue; }
              r1[7] = r10;
              block = 220; continue;
            case 91:
              handler = 446;
              r1[7] = r10;
              r11 = r1[2];
              H.close(r11, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 121:
              handler = 446;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 130:
              handler = 446;
              r11 = r1[6];
              r6 = r11;
              r1[7] = r10;
              r12 = r1[2];
              H.close(r12, true);
              throw r11;
            case 150:
              handler = 446;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 418; continue; }
              r1[5] = r8;
              r13 = H.scope(null);
              r1[4] = r13;
              r11 = r1[0];
              r12 = r1[1];
              r13[0] = r12;
              r13[2] = r9;
              r12 = [];
              r13[1] = r12;
              r1[3] = r11;
              r12 = r11;
              r11 = H.begin(r12);
              r1[3] = r12;
              r1[2] = r11;
            case 220:
              handler = 446;
              r12 = r1[3];
              r11 = r1[2];
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r1[2] = r11;
              if (r11 === r9) { block = 391; continue; }
              r12 = r1[4];
              r11 = r1[5];
              r1[7] = r5;
              r12[2] = r13;
              r13 = r12[0];
              r12 = r12[2];
              r12 = r12.receivedAt;
              r12 = r13 - r12;
              r11 = r11[6];
              if (r12 > r11) { block = 382; continue; }
              r11 = r1[4];
              r11 = r11[2];
              r11 = r11.uri;
              if (r11) { block = 329; continue; }
            case 301:
              handler = 446;
              r11 = r1[4];
              r13 = r11[1];
              r12 = r13.push;
              r11 = r11[2];
              r11 = Reflect.apply(r12, r13, [r11]);
              r1[7] = r10;
              block = 220; continue;
            case 329:
              handler = 446;
              r11 = r1[4];
              r12 = r1[5];
              r12 = r12[14];
              r11 = r11[2];
              r11 = r11.uri;
              r12 = Reflect.apply(r12, r9, [r11]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 382:
              handler = 446;
              r1[7] = r10;
              block = 220; continue;
            case 391:
              handler = 446;
              r11 = r1[4];
              r12 = r11[1];
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 418:
              handler = 446;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 437:
              handler = 446;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 446:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[6] = r11;
              r11 = r1[7];
              if (r10 === r11) { block = 472; continue; }
              r1[8] = r5;
              block = 49; continue;
            case 472:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 481:
              handler = -1;
              if (r3 === r5) { block = 513; continue; }
              if (r3 === r4) { block = 501; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 501:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 513:
              handler = -1;
              throw r0;
            case 515:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F34128 · ?anon_0_
  function make34128(env) {
    return H.capture(function fn34128() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 610; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = false;
              r9 = true;
              r8 = globalThis;
              if (r6 === r7) { block = 576; continue; }
            case 55:
              handler = 548;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r13 === r6) { block = 427; continue; }
              if (r5 === r6) { block = 380; continue; }
              if (r4 === r6) { block = 309; continue; }
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 277; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r14 = r6[1];
              if (r14) { block = 122; continue; }
              r14 = [];
              block = 142; continue;
            case 122:
              handler = 548;
              r16 = H.globalValue("JSON");
              r15 = r16.parse;
              r6 = r6[1];
              r14 = Reflect.apply(r15, r16, [r6]);
            case 142:
              handler = 548;
              r6 = r1[0];
              r6[2] = r14;
              r15 = H.globalValue("Array");
              r14 = r15.isArray;
              r6 = r6[2];
              r6 = Reflect.apply(r14, r15, [r6]);
              if (r6) { block = 179; continue; }
              r14 = [];
              block = 205; continue;
            case 179:
              handler = 548;
              r15 = r1[0];
              r6 = r1[1];
              r16 = r15[2];
              r15 = r16.filter;
              r6 = r6[13];
              r14 = Reflect.apply(r15, r16, [r6]);
            case 205:
              handler = 548;
              r6 = r1[0];
              r6[0] = r14;
              r1[2] = r13;
              r14 = r1[1];
              r15 = r14[16];
              r14 = r6[0];
              r16 = H.globalValue("Date");
              r6 = r16.now;
              r6 = Reflect.apply(r6, r16, []);
              r14 = Reflect.apply(r15, r11, [r14, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 277:
              handler = 548;
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 300:
              handler = 548;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 309:
              handler = 548;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 352; continue; }
              r6 = r1[1];
              r6[7] = r0;
              r6 = r6[12];
              r6 = Reflect.apply(r6, r11, []);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 352:
              handler = 548;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 371:
              handler = 548;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 380:
              handler = 548;
              r6 = r1[1];
              r1[2] = r13;
              r14 = [];
              r6[7] = r14;
              r6[8] = r9;
              r6 = r6[12];
              r6 = Reflect.apply(r6, r11, []);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 427:
              handler = 548;
              if (r3 === r5) { block = 539; continue; }
              if (r3 === r4) { block = 520; continue; }
              r1[1] = r12;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r11;
              r6[1] = r11;
              r6[2] = r11;
              r12[8] = r10;
              r1[2] = r5;
              r6 = r12[3];
              r15 = r6.default;
              r14 = r15.getItem;
              r6 = r12[5];
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 520:
              handler = 548;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 539:
              handler = 548;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 548:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 567; continue; }
              r1[3] = r5;
              block = 55; continue;
            case 567:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 576:
              handler = -1;
              if (r3 === r5) { block = 608; continue; }
              if (r3 === r4) { block = 596; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 596:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 608:
              handler = -1;
              throw r0;
            case 610:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F34129 · ?anon_0_
  function make34129(env) {
    return H.capture(function fn34129() {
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
              if (r0 === r4) { block = 346; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = globalThis;
              r8 = null;
              if (r6 === r7) { block = 312; continue; }
            case 51:
              handler = 284;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 152; continue; }
              if (r5 === r6) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 97:
              handler = 284;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 120:
              handler = 284;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 129:
              handler = 284;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 152:
              handler = 284;
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 256; continue; }
              r1[3] = r5;
              r6 = r10[3];
              r14 = r6.default;
              r13 = r14.setItem;
              r12 = r10[5];
              r16 = H.globalValue("JSON");
              r15 = r16.stringify;
              r6 = r10[7];
              r1[0] = r6;
              if (!(r6 == r8)) { block = 214; continue; }
              r6 = [];
              r1[0] = r6;
            case 214:
              handler = 284;
              r6 = r1[0];
              r6 = Reflect.apply(r15, r16, [r6]);
              r12 = Reflect.apply(r13, r14, [r12, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 256:
              handler = 284;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 275:
              handler = 284;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 284:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 303; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 303:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 312:
              handler = -1;
              if (r3 === r5) { block = 344; continue; }
              if (r3 === r4) { block = 332; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 332:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 344:
              handler = -1;
              throw r0;
            case 346:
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

  // F34130 · ?anon_0_
  function make34130(env) {
    return H.capture(function fn34130() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 279; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 242; continue; }
              handler = 231;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 148; continue; }
              r5 = 1;
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 120; continue; }
              r5 = r1[1];
              r7 = r5[7];
              r1[0] = r7;
              r5 = null;
              if (!(r7 == r5)) { block = 97; continue; }
              r5 = r1[1];
              r5 = r5[11];
              r1[0] = r5;
            case 97:
              handler = 231;
              r7 = r1[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 120:
              handler = 231;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 139:
              handler = 231;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 148:
              handler = 231;
              r5 = 1;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 203; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = r7[20];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 203:
              handler = 231;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 222:
              handler = 231;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 231:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 242:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 265; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 265:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 277:
              handler = -1;
              throw r0;
            case 279:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F34131 · ?anon_0_
  function make34131(env) {
    return H.capture(function fn34131() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 752; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r15 = 0;
              r14 = void 0;
              r5 = 1;
              r13 = globalThis;
              r12 = env.p;
              r11 = false;
              r10 = 4;
              r9 = true;
              r8 = null;
              if (r6 === r7) { block = 718; continue; }
            case 60:
              handler = 690;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r15 === r6) { block = 574; continue; }
              if (r5 === r6) { block = 475; continue; }
              if (r4 === r6) { block = 408; continue; }
              if (r7 === r6) { block = 310; continue; }
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 278; continue; }
              r6 = r1[2];
              r6[2] = r0;
              r16 = r6[2];
              if (r16) { block = 134; continue; }
              r16 = [];
              block = 154; continue;
            case 134:
              handler = 690;
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r6 = r6[2];
              r16 = Reflect.apply(r17, r18, [r6]);
            case 154:
              handler = 690;
              r6 = r1[2];
              r6[3] = r16;
              r17 = H.globalValue("Array");
              r16 = r17.isArray;
              r6 = r6[3];
              r6 = Reflect.apply(r16, r17, [r6]);
              if (r6) { block = 191; continue; }
              r16 = [];
              block = 217; continue;
            case 191:
              handler = 690;
              r17 = r1[2];
              r6 = r1[3];
              r18 = r17[3];
              r17 = r18.filter;
              r6 = r6[13];
              r16 = Reflect.apply(r17, r18, [r6]);
            case 217:
              handler = 690;
              r6 = r1[2];
              r6[1] = r16;
              r1[4] = r15;
              r16 = r1[3];
              r17 = r16[16];
              r16 = r6[1];
              r6 = r6[0];
              r16 = Reflect.apply(r17, r14, [r16, r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 278:
              handler = 690;
              r1[4] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 301:
              handler = 690;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 310:
              handler = 690;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 380; continue; }
              r6 = r1[3];
              r6[7] = r0;
              r16 = r6[12];
              r16 = Reflect.apply(r16, r14, []);
              r6 = r6[8];
              if (r6) { block = 353; continue; }
              r6 = r1[3];
              r6 = r6[21];
              r6 = Reflect.apply(r6, r14, []);
            case 353:
              handler = 690;
              r6 = r1[3];
              r16 = r6[7];
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 380:
              handler = 690;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 399:
              handler = 690;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 408:
              handler = 690;
              r6 = r1[3];
              r1[4] = r15;
              r6[8] = r9;
              r16 = r6[12];
              r16 = Reflect.apply(r16, r14, []);
              r6 = r6[7];
              r1[1] = r6;
              if (!(r6 == r8)) { block = 452; continue; }
              r6 = r1[3];
              r6 = r6[11];
              r1[1] = r6;
            case 452:
              handler = 690;
              r16 = r1[1];
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 475:
              handler = 690;
              if (r3 === r5) { block = 565; continue; }
              if (r3 === r4) { block = 546; continue; }
              r6 = r1[3];
              r6[8] = r11;
              r1[4] = r5;
              r16 = r6[3];
              r17 = r16.default;
              r16 = r17.getItem;
              r6 = r6[5];
              r16 = Reflect.apply(r16, r17, [r6]);
              r1[5] = r10;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 546:
              handler = 690;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 565:
              handler = 690;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 574:
              handler = 690;
              if (r3 === r5) { block = 681; continue; }
              if (r3 === r4) { block = 662; continue; }
              r1[3] = r12;
              r6 = H.scope(null);
              r1[2] = r6;
              r6[0] = r14;
              r16 = r1[0];
              if (!(r16 === r14)) { block = 623; continue; }
              r18 = H.globalValue("Date");
              r17 = r18.now;
              r16 = Reflect.apply(r17, r18, []);
            case 623:
              handler = 690;
              r6[0] = r16;
              r6[1] = r14;
              r6[2] = r14;
              r6[3] = r14;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 662:
              handler = 690;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 681:
              handler = 690;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 690:
              handler = -1;
              r6 = caught;
              r16 = r1[4];
              if (r15 === r16) { block = 709; continue; }
              r1[5] = r4;
              block = 60; continue;
            case 709:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 718:
              handler = -1;
              if (r3 === r5) { block = 750; continue; }
              if (r3 === r4) { block = 738; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 738:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 750:
              handler = -1;
              throw r0;
            case 752:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34132 · ?anon_0_
  function make34132(env) {
    return H.capture(function fn34132(arg1) {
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
              if (r0 === r4) { block = 850; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 813; continue; }
              handler = 802;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r13 = 0;
              if (r13 === r7) { block = 657; continue; }
              r5 = 1;
              if (r5 === r7) { block = 580; continue; }
              if (r4 === r7) { block = 115; continue; }
              if (r3 === r5) { block = 106; continue; }
              r10 = r0;
              if (!(r3 === r4)) { block = 361; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 106:
              handler = 802;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 115:
              handler = 802;
              if (r3 === r5) { block = 571; continue; }
              if (r3 === r4) { block = 552; continue; }
              r7 = r1[3];
              r7 = r7[0];
              r7 = r7.length;
              if (r7 === r13) { block = 529; continue; }
              r7 = r1[4];
              r8 = r7[7];
              r1[2] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 175; continue; }
              r7 = [];
              r1[2] = r7;
            case 175:
              handler = 802;
              r7 = r1[3];
              r8 = r1[4];
              r9 = r1[2];
              r7[2] = r9;
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r11 = r8.sharedContentToFiles;
              r8 = r7[0];
              r8 = Reflect.apply(r11, r9, [r8]);
              r7[3] = r8;
              r8 = [];
              r7[4] = r8;
              r8 = [];
              r7[5] = r8;
              r12 = r7[0];
              r11 = r12.forEach;
              r8 = make37443(r7);
              r8 = Reflect.apply(r11, r12, [r8]);
              r7 = r7[4];
              r7 = r7.length;
              if (!(r7 > r13)) { block = 325; continue; }
              r11 = r1[3];
              r7 = r1[4];
              r15 = r11[4];
              r8 = [];
              r16 = r8;
              r14 = 0;
              r14 = H.append(r16, r15, r14);
              r15 = r11[2];
              r16 = r8;
              r11 = H.append(r16, r15, r14);
              r7[7] = r8;
              r7 = r7[12];
              r7 = Reflect.apply(r7, r9, []);
            case 325:
              handler = 802;
              r7 = r1[4];
              r7 = r7[8];
              r8 = r1[3];
              r8 = r8[4];
              if (r7) { block = 510; continue; }
              r7 = r8.length;
              r7 = r7 > r13;
              r10 = true;
              if (r7) { block = 471; continue; }
            case 361:
              handler = 802;
              r7 = r1[3];
              r7[6] = r10;
              r10 = r7[6];
              if (!r10) { block = 444; continue; }
              r7 = r7[5];
              r7 = r7.length;
              if (!(r7 > r13)) { block = 444; continue; }
              r7 = r1[3];
              r10 = r1[4];
              r12 = r10[0];
              r10 = r10[1];
              r10 = r10[4];
              r11 = void 0;
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.ackSharedContent;
              r15 = r7[5];
              r7 = [];
              r16 = r7;
              r14 = 0;
              r12 = H.append(r16, r15, r14);
              r7 = Reflect.apply(r10, r11, [r7]);
            case 444:
              handler = 802;
              r7 = r1[3];
              r10 = r7[4];
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r10;
              return r7;
            case 471:
              handler = 802;
              r7 = r1[4];
              r7 = r7[21];
              r9 = Reflect.apply(r7, r9, []);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 510:
              handler = 802;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 529:
              handler = 802;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r8 = [];
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 552:
              handler = 802;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 571:
              handler = 802;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 580:
              handler = 802;
              if (r3 === r5) { block = 648; continue; }
              if (r3 === r4) { block = 629; continue; }
              r7 = r1[4];
              r8 = r7[20];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 629:
              handler = 802;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 648:
              handler = 802;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 657:
              handler = 802;
              r5 = 1;
              if (r3 === r5) { block = 793; continue; }
              if (r3 === r4) { block = 774; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 727; continue; }
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r9 = Reflect.apply(r10, r11, []);
            case 727:
              handler = 802;
              r8[1] = r9;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 774:
              handler = 802;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 793:
              handler = 802;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 802:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 813:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 848; continue; }
              if (r3 === r4) { block = 836; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 836:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 848:
              handler = -1;
              throw r0;
            case 850:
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

  // F37443
  function make37443(env) {
    return H.capture(function fn37443(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = H.scope(null);
      r6 = arg1;
      r9 = r6.uri;
      r3[0] = r9;
      r8 = r6.text;
      r3[1] = r8;
      r2 = r6.id;
      r4 = "";
      r1 = r4;
      if (!(!(typeof r2 === "string"))) {
        r2 = r6.id;
        r1 = r4;
        if (r2) {
          r1 = r6.id;
        }
      }
      r4 = env;
      r3[2] = r1;
      if (r1) {
        r5 = r4[5];
        r2 = r5.push;
        r2 = Reflect.apply(r2, r5, [r1]);
      }
      r7 = r4[2];
      r5 = r7.some;
      r2 = make38569(r3);
      r2 = Reflect.apply(r5, r7, [r2]);
      if (!(r2)) {
        r7 = r4[4];
        r5 = r7.some;
        r3 = make38570(r3);
        r2 = Reflect.apply(r5, r7, [r3]);
      }
      if (!(r2)) {
        r14 = arg2;
        r2 = r4[3];
        r5 = r2[r14];
        r7 = r6.source;
        r3 = r4[4];
        r2 = r3.push;
        r10 = r1;
        if (!(r10)) {
          r13 = r4[1];
          r1 = globalThis;
          r1 = H.globalValue("HermesInternal");
          r12 = r1.concat;
          r11 = "-";
          r1 = "local-";
          r10 = Reflect.apply(r12, r1, [r13, r11, r14]);
        }
        r1 = {id: null, name: null, mediaType: null, kind: null};
        r1.id = r10;
        r10 = r5.name;
        r1.name = r10;
        r6 = r6.mediaType;
        r1.mediaType = r6;
        r5 = r5.kind;
        r1.kind = r5;
        if (!(r9)) {
          r5 = {};
        } else {
          r6 = {uri: null};
          r6.uri = r9;
          r5 = r6;
        }
        r17 = r1;
        r16 = r5;
        r5 = H.spread(r17, r16);
        if (!(r8)) {
          r5 = {};
        } else {
          r6 = {text: null};
          r6.text = r8;
          r5 = r6;
        }
        r17 = r1;
        r16 = r5;
        r5 = H.spread(r17, r16);
        if (!(r7)) {
          r5 = {};
        } else {
          r6 = {source: null};
          r6.source = r7;
          r5 = r6;
        }
        r17 = r1;
        r16 = r5;
        r5 = H.spread(r17, r16);
        r4 = r4[1];
        H.own(r1, "receivedAt", r4);
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38569
  function make38569(env) {
    return H.capture(function fn38569(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r4 = r3[2];
            if (!r4) { block = 22; continue; }
            r1 = r2.id;
            if (r1 === r4) { block = 75; continue; }
          case 22:
            r4 = r3[0];
            if (!r4) { block = 38; continue; }
            r1 = r2.uri;
            if (r1 === r4) { block = 71; continue; }
          case 38:
            r1 = globalThis;
            r1 = H.globalValue("Boolean");
            r3 = r3[1];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r3]);
            if (!r1) { block = 69; continue; }
            r2 = r2.text;
            r1 = r2 === r3;
          case 69:
            return r1;
          case 71:
            r0 = true;
            return r0;
          case 75:
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F38570
  function make38570(env) {
    return H.capture(function fn38570(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r4 = r3[0];
            if (!r4) { block = 22; continue; }
            r1 = r2.uri;
            if (r1 === r4) { block = 55; continue; }
          case 22:
            r1 = globalThis;
            r1 = H.globalValue("Boolean");
            r3 = r3[1];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r3]);
            if (!r1) { block = 53; continue; }
            r2 = r2.text;
            r1 = r2 === r3;
          case 53:
            return r1;
          case 55:
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  return make2414(void 0);
};
