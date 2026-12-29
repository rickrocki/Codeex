// Metro 2891 · useAlbumInbox
module.exports = function(H) {
  // F2892
  function make2892(env) {
    return H.capture(function module2891(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[20] = make18669(scope);
      const fn_getRecentPhoto = make18670(scope);
      scope[21] = fn_getRecentPhoto;
      scope[22] = make18673(scope);
      scope[23] = make18674(scope);
      scope[24] = make18675(scope);
      scope[25] = make18676(scope);
      scope[26] = make18677(scope);
      scope[27] = make18678(scope);
      scope[28] = make18679(scope);
      scope[29] = make18680(scope);
      const fn_checkRecentPhoto = make18681(scope);
      scope[30] = fn_checkRecentPhoto;
      const fn_dismissRecentPhoto = make18682(scope);
      scope[31] = fn_dismissRecentPhoto;
      const fn_consumeRecentPhoto = make18683(scope);
      scope[32] = fn_consumeRecentPhoto;
      scope[33] = make18684(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.checkRecentPhoto = fn_checkRecentPhoto;
      exports.consumeRecentPhoto = fn_consumeRecentPhoto;
      exports.dismissRecentPhoto = fn_dismissRecentPhoto;
      exports.getRecentPhoto = fn_getRecentPhoto;
      exports.stashPendingPhotoAttach = make18671(scope);
      exports.takePendingPhotoAttach = make18672(scope);
      exports.useAlbumInbox = make18685(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      metroRequire(value9);
      scope[5] = 4000;
      scope[6] = 1500;
      scope[7] = null;
      scope[8] = null;
      scope[9] = null;
      scope[10] = false;
      scope[11] = null;
      scope[12] = false;
      scope[13] = 0;
      scope[14] = null;
      scope[15] = null;
      scope[16] = false;
      scope[17] = false;
      const global_Set = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[18] = value11;
      const global_Map = H.globalValue("Map");
      const value12 = Reflect.construct(global_Map, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[19] = value13;
      scope[34] = make18686(void 0);
      return void 0;
    }, env);
  }

  // F18669 · notify
  function make18669(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r3 = void 0;
              r1 = env;
              r7 = r1[18];
              r4 = [];
              r6 = 0;
              r8 = r4;
              r1 = H.append(r8, r7, r6);
              r1 = r4;
              r2 = H.begin(r1);
            case 30:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 67; continue; }
              handler = 60;
              r3 = r4;
              handler = 56;
              r4 = r3;
              r4 = Reflect.apply(r4, r0, []);
              block = 58; continue;
            case 56:
              handler = 60;
              r4 = caught;
            case 58:
              handler = 60;
              block = 30; continue;
            case 60:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 67:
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

  // F18670 · getRecentPhoto
  function make18670(env) {
    return H.capture(function getRecentPhoto() {
      return env[7];
    }, env);
  }

  // F18671 · stashPendingPhotoAttach
  function make18671(env) {
    return H.capture(function stashPendingPhotoAttach(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      if (r4) {
        r1 = env;
        r3 = arg2;
        r2 = r1[19];
        r1 = r2.set;
        r1 = Reflect.apply(r1, r2, [r4, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F18672 · takePendingPhotoAttach
  function make18672(env) {
    return H.capture(function takePendingPhotoAttach(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r3 = r1[19];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (r1) {
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F18673 · loadSeen
  function make18673(env) {
    return H.capture(function loadSeen() {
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

  // F18674 · _loadSeen
  function make18674(env) {
    return H.capture(function _loadSeen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29520(r4);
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

  // F18675 · askedBefore
  function make18675(env) {
    return H.capture(function askedBefore() {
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

  // F18676 · _askedBefore
  function make18676(env) {
    return H.capture(function _askedBefore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29521(r4);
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

  // F18677 · warnLimitedOnce
  function make18677(env) {
    return H.capture(function warnLimitedOnce() {
      var r0, r1, r2;
      r2 = env;
      r0 = r2[17];
      r1 = void 0;
      if (!(r0)) {
        r0 = true;
        r2[17] = r0;
        return r1;
      }
      return r1;
    }, env);
  }

  // F18678 · offer
  function make18678(env) {
    return H.capture(function offer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r6 = arg1;
      r7 = r5[7];
      r3 = null;
      r0 = r7 === r3;
      if (!(r0)) {
        r8 = r6.takenAt;
        r7 = r5[7];
        r7 = r7.takenAt;
        r2 = r8 > r7;
        if (r2) {
          r7 = r6.id;
          r1 = true;
          if (r7) {
            r8 = r6.id;
            r7 = r5[7];
            r7 = r7.id;
            r1 = r8 !== r7;
          }
          r2 = r1;
        }
        r0 = r2;
      }
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r5[7] = r6;
      r6 = r5[14];
      if (!(r6 === r3)) {
        r6 = globalThis;
        r7 = H.globalValue("clearTimeout");
        r6 = r5[14];
        r3 = void 0;
        r6 = Reflect.apply(r7, r3, [r6]);
      }
      r6 = globalThis;
      r8 = H.globalValue("setTimeout");
      r7 = r5[0];
      r6 = r5[1];
      r6 = r6[5];
      r3 = void 0;
      r6 = Reflect.apply(r7, r3, [r6]);
      r7 = r6.ALBUM_INBOX_TTL_MS;
      r6 = make29523(r5);
      r6 = Reflect.apply(r8, r3, [r6, r7]);
      r5[14] = r6;
      r5 = r5[20];
      r0 = Reflect.apply(r5, r3, []);
      return r3;
    }, env);
  }

  // F18679 · runCheck
  function make18679(env) {
    return H.capture(function runCheck(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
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

  // F18680 · _runCheck
  function make18680(env) {
    return H.capture(function _runCheck() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29524(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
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

  // F18681 · checkRecentPhoto
  function make18681(env) {
    return H.capture(function checkRecentPhoto() {
      const value = env[28];
      value(true, false);
      return void 0;
    }, env);
  }

  // F18682 · dismissRecentPhoto
  function make18682(env) {
    return H.capture(function dismissRecentPhoto() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r6 = r3[7];
      r2 = null;
      r0 = r6 !== r2;
      if (r0) {
        r4 = r3[14];
        if (!(r4 === r2)) {
          r4 = globalThis;
          r5 = H.globalValue("clearTimeout");
          r4 = r3[14];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r3[14] = r2;
        }
        r4 = r3[15];
        if (!(r4 === r2)) {
          r4 = globalThis;
          r5 = H.globalValue("clearTimeout");
          r4 = r3[15];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r3[15] = r2;
        }
        r3[7] = r2;
        if (r0) {
          r8 = r3[0];
          r4 = r3[1];
          r5 = r4[5];
          r0 = void 0;
          r5 = Reflect.apply(r8, r0, [r5]);
          r5 = r5.seenFromPhoto;
          r5 = Reflect.apply(r5, r0, [r6]);
          r3[8] = r5;
          r5 = r3[4];
          r7 = r5.default;
          r6 = r7.setItem;
          r5 = r4[5];
          r5 = Reflect.apply(r8, r0, [r5]);
          r5 = r5.ALBUM_INBOX_LAST_KEY;
          r4 = r4[5];
          r4 = Reflect.apply(r8, r0, [r4]);
          r8 = r4.serializeAlbumSeen;
          r4 = r3[8];
          r4 = Reflect.apply(r8, r0, [r4]);
          r6 = Reflect.apply(r6, r7, [r5, r4]);
          r5 = r6.catch;
          r4 = make29522(r0);
          r4 = Reflect.apply(r5, r6, [r4]);
        }
        r3 = r3[20];
        r0 = void 0;
        r0 = Reflect.apply(r3, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F18683 · consumeRecentPhoto
  function make18683(env) {
    return H.capture(function consumeRecentPhoto(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r6 = r3[7];
      r2 = null;
      r0 = r6 !== r2;
      if (r0) {
        r4 = arg1;
        if (!(!(r6 === r4))) {
          r4 = r3[14];
          if (!(r4 === r2)) {
            r4 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r4 = r3[14];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r3[14] = r2;
          }
          r4 = r3[15];
          if (!(r4 === r2)) {
            r4 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r4 = r3[15];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r3[15] = r2;
          }
          r3[7] = r2;
          if (r0) {
            r8 = r3[0];
            r4 = r3[1];
            r5 = r4[5];
            r0 = void 0;
            r5 = Reflect.apply(r8, r0, [r5]);
            r5 = r5.seenFromPhoto;
            r5 = Reflect.apply(r5, r0, [r6]);
            r3[8] = r5;
            r5 = r3[4];
            r7 = r5.default;
            r6 = r7.setItem;
            r5 = r4[5];
            r5 = Reflect.apply(r8, r0, [r5]);
            r5 = r5.ALBUM_INBOX_LAST_KEY;
            r4 = r4[5];
            r4 = Reflect.apply(r8, r0, [r4]);
            r8 = r4.serializeAlbumSeen;
            r4 = r3[8];
            r4 = Reflect.apply(r8, r0, [r4]);
            r6 = Reflect.apply(r6, r7, [r5, r4]);
            r5 = r6.catch;
            r4 = make29522(r0);
            r4 = Reflect.apply(r5, r6, [r4]);
          }
          r3 = r3[20];
          r0 = void 0;
          r0 = Reflect.apply(r3, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F18684 · subscribe
  function make18684(env) {
    return H.capture(function subscribe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = H.scope(env);
      r6 = arg1;
      r2[0] = r6;
      r5 = r3[18];
      r4 = r5.add;
      r4 = Reflect.apply(r4, r5, [r6]);
      r0 = r3[12];
      if (!(r0)) {
        r1 = true;
        r3[12] = r1;
        r5 = r3[0];
        r4 = r3[1];
        r6 = r4[7];
        r0 = void 0;
        r6 = Reflect.apply(r5, r0, [r6]);
        r7 = r6.onAppResume;
        r6 = make29526(r3);
        r6 = Reflect.apply(r7, r0, [r6]);
        r4 = r4[6];
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.subscribeAlbumChange;
        r4 = make29527(r3);
        r4 = Reflect.apply(r5, r0, [r4]);
        r3 = r3[28];
        r3 = Reflect.apply(r3, r0, [r1, r1]);
      }
      r2 = make29528(r2);
      return r2;
    }, env);
  }

  // F18685 · useAlbumInbox
  function make18685(env) {
    return H.capture(function useAlbumInbox(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = H.scope(env);
      r1 = arg1;
      r5 = false;
      r3[0] = r5;
      r7 = r1.attach;
      r0 = void 0;
      r3[1] = r0;
      r3[2] = r0;
      r4 = r2[3];
      r8 = r4.useSyncExternalStore;
      if (!(r5)) {
        r6 = r2[34];
      } else {
        r6 = r2[33];
      }
      r1 = r2[21];
      r1 = Reflect.apply(r8, r0, [r6, r1, r1]);
      r6 = r4.useRef;
      r6 = Reflect.apply(r6, r0, [r5]);
      r3[1] = r6;
      r9 = r4.useEffect;
      r8 = [];
      r8[0] = r5;
      r6 = make29529(r3);
      r6 = Reflect.apply(r9, r0, [r6, r8]);
      r6 = r4.useRef;
      r6 = Reflect.apply(r6, r0, [r7]);
      r3[2] = r6;
      r6.current = r7;
      r6 = r4.useCallback;
      r4 = r2[2];
      r4 = r4.default;
      r3 = make29530(r3);
      r4 = Reflect.apply(r4, r0, [r3]);
      r3 = [];
      r3 = Reflect.apply(r6, r0, [r4, r3]);
      r4 = null;
      if (r5) {
        r4 = r1;
      }
      r1 = {photo: null, attach: null, check: null, dismiss: null};
      r1.photo = r4;
      r1.attach = r3;
      r3 = r2[30];
      r1.check = r3;
      r2 = r2[31];
      r1.dismiss = r2;
      return r1;
    }, env);
  }

  // F18686 · subscribeDisabled
  function make18686(env) {
    return H.capture(function subscribeDisabled() {
      return make29531(void 0);
    }, env);
  }

  // F29520
  function make29520(env) {
    return H.capture(function fn29520() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make35339(scope));
    }, env);
  }

  // F29521
  function make29521(env) {
    return H.capture(function fn29521() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make35340(scope));
    }, env);
  }

  // F29522
  function make29522(env) {
    return H.capture(function fn29522() {
      return void 0;
    }, env);
  }

  // F29523
  function make29523(env) {
    return H.capture(function fn29523() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r2 = null;
      r3[14] = r2;
      r6 = r3[7];
      r0 = r6 !== r2;
      if (r0) {
        r4 = r3[15];
        if (!(r4 === r2)) {
          r4 = globalThis;
          r5 = H.globalValue("clearTimeout");
          r4 = r3[15];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r3[15] = r2;
        }
        r3[7] = r2;
        if (r0) {
          r8 = r3[0];
          r4 = r3[1];
          r5 = r4[5];
          r0 = void 0;
          r5 = Reflect.apply(r8, r0, [r5]);
          r5 = r5.seenFromPhoto;
          r5 = Reflect.apply(r5, r0, [r6]);
          r3[8] = r5;
          r5 = r3[4];
          r7 = r5.default;
          r6 = r7.setItem;
          r5 = r4[5];
          r5 = Reflect.apply(r8, r0, [r5]);
          r5 = r5.ALBUM_INBOX_LAST_KEY;
          r4 = r4[5];
          r4 = Reflect.apply(r8, r0, [r4]);
          r8 = r4.serializeAlbumSeen;
          r4 = r3[8];
          r4 = Reflect.apply(r8, r0, [r4]);
          r6 = Reflect.apply(r6, r7, [r5, r4]);
          r5 = r6.catch;
          r4 = make29522(r0);
          r4 = Reflect.apply(r5, r6, [r4]);
        }
        r3 = r3[20];
        r0 = void 0;
        r0 = Reflect.apply(r3, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29524
  function make29524(env) {
    return H.capture(function fn29524(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make35341(scope));
    }, env);
  }

  // F29525
  function make29525(env) {
    return H.capture(function fn29525() {
      env[15] = null;
      const value = env[28];
      value(true, true);
      return void 0;
    }, env);
  }

  // F29526
  function make29526(env) {
    return H.capture(function fn29526() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = r4[28];
      r2 = false;
      r0 = true;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r0, r2]);
      r3 = r4[15];
      r0 = null;
      if (!(!(r3 === r0))) {
        r3 = globalThis;
        r5 = H.globalValue("setTimeout");
        r0 = r4[6];
        r3 = make29525(r4);
        r3 = Reflect.apply(r5, r1, [r3, r0]);
        r4[15] = r3;
      }
      return r1;
    }, env);
  }

  // F29527
  function make29527(env) {
    return H.capture(function fn29527() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[28];
      r0 = true;
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r0, r0]);
      r2 = r3[15];
      r0 = null;
      if (!(!(r2 === r0))) {
        r2 = globalThis;
        r4 = H.globalValue("setTimeout");
        r0 = r3[6];
        r2 = make29525(r3);
        r2 = Reflect.apply(r4, r1, [r2, r0]);
        r3[15] = r2;
      }
      return r1;
    }, env);
  }

  // F29528
  function make29528(env) {
    return H.capture(function fn29528() {
      const get_p = env.p;
      const value = get_p[18];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F29529
  function make29529(env) {
    return H.capture(function fn29529() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[0];
      if (r4) {
        r5 = r3[1];
        r5 = r5.current;
        if (!(r5)) {
          r5 = env.p;
          r5 = r5[28];
          r1 = false;
          r2 = true;
          r0 = void 0;
          r5 = Reflect.apply(r5, r0, [r2, r1]);
        }
      }
      r3 = r3[1];
      r3.current = r4;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29530
  function make29530(env) {
    return H.capture(function fn29530() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make35342(scope));
    }, env);
  }

  // F29531
  function make29531(env) {
    return H.capture(function fn29531() {
      return void 0;
    }, env);
  }

  // F35339 · ?anon_0_
  function make35339(env) {
    return H.capture(function fn35339() {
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
              if (r0 === r4) { block = 404; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r6 === r7) { block = 370; continue; }
            case 51:
              handler = 342;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 172; continue; }
              if (r5 === r6) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 101; continue; }
              r6 = r1[0];
              r12 = r1[1];
              r6 = Reflect.apply(r6, r10, [r0]);
              r12[8] = r6;
              r1[2] = r11;
              block = 145; continue;
            case 101:
              handler = 342;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 124:
              handler = 342;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 133:
              handler = 342;
              r6 = r1[1];
              r1[2] = r11;
              r6[8] = r8;
            case 145:
              handler = 342;
              r6 = r1[1];
              r12 = r6[8];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 172:
              handler = 342;
              if (r3 === r5) { block = 333; continue; }
              if (r3 === r4) { block = 314; continue; }
              r1[1] = r9;
              r6 = r9[8];
              if (!(r6 === r8)) { block = 291; continue; }
              r1[2] = r5;
              r14 = r9[0];
              r6 = r9[1];
              r12 = r6[5];
              r12 = Reflect.apply(r14, r10, [r12]);
              r12 = r12.parseAlbumSeen;
              r1[0] = r12;
              r12 = r9[4];
              r13 = r12.default;
              r12 = r13.getItem;
              r6 = r6[5];
              r6 = Reflect.apply(r14, r10, [r6]);
              r6 = r6.ALBUM_INBOX_LAST_KEY;
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 291:
              handler = 342;
              r12 = r9[8];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 314:
              handler = 342;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 333:
              handler = 342;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 342:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 361; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 361:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 370:
              handler = -1;
              if (r3 === r5) { block = 402; continue; }
              if (r3 === r4) { block = 390; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 390:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 402:
              handler = -1;
              throw r0;
            case 404:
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

  // F35340 · ?anon_0_
  function make35340(env) {
    return H.capture(function fn35340() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 384; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r10 = null;
              r9 = true;
              r8 = "1";
              r8 = r0 === r8;
              if (r6 === r7) { block = 350; continue; }
            case 63:
              handler = 322;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r13 === r6) { block = 174; continue; }
              if (r5 === r6) { block = 136; continue; }
              if (r3 === r5) { block = 127; continue; }
              if (r3 === r4) { block = 104; continue; }
              r6 = r1[0];
              r6[9] = r8;
              r1[2] = r13;
              block = 151; continue;
            case 104:
              handler = 322;
              r1[2] = r13;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 127:
              handler = 322;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 136:
              handler = 322;
              r14 = r1[0];
              r1[2] = r13;
              r14[9] = r9;
              r6 = r14;
            case 151:
              handler = 322;
              r14 = r6[9];
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 174:
              handler = 322;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 294; continue; }
              r1[0] = r11;
              r6 = r11[9];
              if (!(r6 === r10)) { block = 271; continue; }
              r1[2] = r5;
              r6 = r11[4];
              r15 = r6.default;
              r14 = r15.getItem;
              r16 = r11[0];
              r6 = r11[1];
              r6 = r6[5];
              r6 = Reflect.apply(r16, r12, [r6]);
              r6 = r6.ALBUM_INBOX_ASKED_KEY;
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 271:
              handler = 322;
              r14 = r11[9];
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 294:
              handler = 322;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 313:
              handler = 322;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 322:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 341; continue; }
              r1[1] = r5;
              block = 63; continue;
            case 341:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 350:
              handler = -1;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 370; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 370:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 382:
              handler = -1;
              throw r0;
            case 384:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F35341 · ?anon_0_
  function make35341(env) {
    return H.capture(function fn35341(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1559; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = true;
              r20 = void 0;
              r19 = 1000;
              r18 = globalThis;
              r17 = env.p;
              r16 = false;
              r15 = 6;
              r14 = 4;
              r13 = "granted";
              r12 = "limited";
              r11 = 7;
              r10 = "1";
              r9 = 5;
              r8 = null;
              if (r23 === r7) { block = 1525; continue; }
            case 91:
              handler = 1477;
              r2 = r4;
              r1[7] = r4;
              r23 = r1[6];
              if (r22 === r23) { block = 1184; continue; }
              if (r5 === r23) { block = 1163; continue; }
              if (r4 === r23) { block = 1124; continue; }
              if (r7 === r23) { block = 914; continue; }
              if (r14 === r23) { block = 703; continue; }
              if (r9 === r23) { block = 512; continue; }
              if (r15 === r23) { block = 396; continue; }
              if (r3 === r5) { block = 387; continue; }
              if (r3 === r4) { block = 356; continue; }
              r25 = r1[2];
              r25[4] = r0;
              r23 = r25[4];
              if (r23 === r8) { block = 325; continue; }
              r23 = r1[3];
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[5];
              r23 = Reflect.apply(r24, r20, [r23]);
              r24 = r23.shouldOfferAlbumPhoto;
              r23 = {photo: null, seen: null, now: null};
              r26 = r25[4];
              r23.photo = r26;
              r25 = r25[3];
              r23.seen = r25;
              r26 = H.globalValue("Date");
              r25 = r26.now;
              r25 = Reflect.apply(r25, r26, []);
              r23.now = r25;
              r23 = Reflect.apply(r24, r20, [r23]);
              if (r23) { block = 295; continue; }
              r1[5] = r22;
              r23 = r1[3];
              r23[10] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 295:
              handler = 1477;
              r23 = r1[2];
              r24 = r1[3];
              r24 = r24[27];
              r23 = r23[4];
              r23 = Reflect.apply(r24, r20, [r23]);
              r1[5] = r5;
              block = 1132; continue;
            case 325:
              handler = 1477;
              r1[5] = r22;
              r23 = r1[3];
              r23[10] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 356:
              handler = 1477;
              r1[5] = r22;
              r23 = r1[3];
              r23[10] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 387:
              handler = 1477;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 396:
              handler = 1477;
              if (r3 === r5) { block = 503; continue; }
              if (r3 === r4) { block = 472; continue; }
              if (r0) { block = 1014; continue; }
              r23 = r1[3];
              r23[9] = r21;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[6];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.requestAlbumAccess;
              r24 = Reflect.apply(r23, r20, []);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 472:
              handler = 1477;
              r1[5] = r22;
              r23 = r1[3];
              r23[10] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 503:
              handler = 1477;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 512:
              handler = 1477;
              if (r3 === r5) { block = 694; continue; }
              if (r3 === r4) { block = 663; continue; }
              r23 = r1[2];
              r24 = r1[3];
              r23[2] = r0;
              r25 = r24[4];
              r26 = r25.default;
              r25 = r26.setItem;
              r27 = r24[0];
              r24 = r24[1];
              r24 = r24[5];
              r24 = Reflect.apply(r27, r20, [r24]);
              r24 = r24.ALBUM_INBOX_ASKED_KEY;
              r26 = Reflect.apply(r25, r26, [r24, r10]);
              r25 = r26.catch;
              r24 = make37907(r20);
              r24 = Reflect.apply(r25, r26, [r24]);
              r23 = r23[2];
              if (!(r23 === r12)) { block = 617; continue; }
              r23 = r1[3];
              r23 = r23[26];
              r23 = Reflect.apply(r23, r20, []);
            case 617:
              handler = 1477;
              r23 = r1[2];
              r23 = r23[2];
              if (r23 === r13) { block = 968; continue; }
              r1[5] = r22;
              r23 = r1[3];
              r23[10] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 663:
              handler = 1477;
              r1[5] = r22;
              r23 = r1[3];
              r23[10] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 694:
              handler = 1477;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 703:
              handler = 1477;
              if (r3 === r5) { block = 905; continue; }
              if (r3 === r4) { block = 874; continue; }
              r26 = r1[2];
              r23 = r1[3];
              r26[3] = r0;
              r25 = H.globalValue("Promise");
              r24 = r25.race;
              r28 = r23[0];
              r27 = r23[1];
              r27 = r27[6];
              r27 = Reflect.apply(r28, r20, [r27]);
              r27 = r27.latestAlbumPhoto;
              r28 = r26[1];
              r29 = r23[0];
              r23 = r23[1];
              r23 = r23[5];
              r23 = Reflect.apply(r29, r20, [r23]);
              r23 = r23.ALBUM_INBOX_MAX_AGE_MS;
              r23 = r28 - r23;
              r27 = Reflect.apply(r27, r20, [r23]);
              r23 = [];
              r23[0] = r27;
              r28 = H.globalValue("Promise");
              r27 = void 0;
              r26 = r26.p;
              r31 = make37908(r26);
              r32 = r27;
              r26 = Reflect.construct(r28, [r31]);
              r26 = H.isObject(r26) ? r26 : r27;
              r23[1] = r26;
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 874:
              handler = 1477;
              r1[5] = r22;
              r23 = r1[3];
              r23[10] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 905:
              handler = 1477;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 914:
              handler = 1477;
              if (r3 === r5) { block = 1115; continue; }
              if (r3 === r4) { block = 1084; continue; }
              r23 = r1[2];
              r23[2] = r0;
              r23 = r23[2];
              if (!(r23 === r12)) { block = 956; continue; }
              r23 = r1[3];
              r23 = r23[26];
              r23 = Reflect.apply(r23, r20, []);
            case 956:
              handler = 1477;
              r23 = r1[2];
              r24 = r23[2];
              if (!(r24 === r13)) { block = 1007; continue; }
            case 968:
              handler = 1477;
              r24 = r1[3];
              r24 = r24[22];
              r25 = Reflect.apply(r24, r20, []);
              r1[6] = r14;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1007:
              handler = 1477;
              r23 = r23[0];
              if (r23) { block = 1045; continue; }
            case 1014:
              handler = 1477;
              r1[5] = r22;
              r23 = r1[3];
              r23[10] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1045:
              handler = 1477;
              r23 = r1[3];
              r23 = r23[24];
              r24 = Reflect.apply(r23, r20, []);
              r1[6] = r15;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1084:
              handler = 1477;
              r1[5] = r22;
              r23 = r1[3];
              r23[10] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1115:
              handler = 1477;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1124:
              handler = 1477;
              r6 = r1[4];
              r1[5] = r5;
            case 1132:
              handler = 1477;
              r1[5] = r22;
              r23 = r1[3];
              r23[10] = r16;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1163:
              handler = 1477;
              r24 = r1[3];
              r23 = r1[4];
              r6 = r23;
              r1[5] = r22;
              r24[10] = r16;
              throw r23;
            case 1184:
              handler = 1477;
              if (r3 === r5) { block = 1468; continue; }
              if (r3 === r4) { block = 1449; continue; }
              r1[3] = r17;
              r25 = H.scope(r17);
              r1[2] = r25;
              r23 = r1[0];
              r25[0] = r23;
              r24 = r1[1];
              r25[1] = r20;
              r25[2] = r20;
              r25[3] = r20;
              r25[4] = r20;
              r23 = r17[10];
              if (r23) { block = 1430; continue; }
              r26 = H.globalValue("Date");
              r23 = r26.now;
              r23 = Reflect.apply(r23, r26, []);
              r25[1] = r23;
              if (r24) { block = 1304; continue; }
              r24 = r17[13];
              r24 = r23 - r24;
              if (!(r24 < r19)) { block = 1304; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 1304:
              handler = 1477;
              r17[13] = r23;
              r24 = r17[0];
              r23 = r17[1];
              r23 = r23[6];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.canCatchAlbumPhoto;
              r23 = Reflect.apply(r23, r20, []);
              if (r23) { block = 1368; continue; }
              r23 = r17[16];
              if (r23) { block = 1349; continue; }
              r17[16] = r21;
            case 1349:
              handler = 1477;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1368:
              handler = 1477;
              r17[10] = r21;
              r1[5] = r4;
              r24 = r17[0];
              r23 = r17[1];
              r23 = r23[6];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.albumAccess;
              r24 = Reflect.apply(r23, r20, []);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1430:
              handler = 1477;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1449:
              handler = 1477;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1468:
              handler = 1477;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1477:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[4] = r23;
              r23 = r1[5];
              if (r22 === r23) { block = 1516; continue; }
              if (r5 === r23) { block = 1507; continue; }
              r1[6] = r4;
              block = 91; continue;
            case 1507:
              handler = -1;
              r1[6] = r5;
              block = 91; continue;
            case 1516:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1525:
              handler = -1;
              if (r3 === r5) { block = 1557; continue; }
              if (r3 === r4) { block = 1545; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1545:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1557:
              handler = -1;
              throw r0;
            case 1559:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35342 · ?anon_0_
  function make35342(env) {
    return H.capture(function fn35342() {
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
              if (r0 === r4) { block = 547; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p;
              r8 = null;
              if (r13 === r7) { block = 513; continue; }
            case 55:
              handler = 465;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 290; continue; }
              if (r5 === r13) { block = 249; continue; }
              if (r4 === r13) { block = 194; continue; }
              if (r3 === r5) { block = 185; continue; }
              if (r3 === r4) { block = 134; continue; }
              r13 = r1[0];
              r13[1] = r0;
              r14 = r13[1];
              if (!r14) { block = 128; continue; }
              r14 = r1[1];
              r14 = r14.p;
              r14 = r14[32];
              r13 = r13[0];
              r13 = Reflect.apply(r14, r10, [r13]);
            case 128:
              handler = 465;
              r1[3] = r5;
              block = 198; continue;
            case 134:
              handler = 465;
              r1[3] = r12;
              r14 = r1[0];
              r13 = r1[1];
              r13 = r13.p;
              r15 = r13[11];
              r14 = r14[0];
              if (!(r15 === r14)) { block = 166; continue; }
              r13[11] = r8;
            case 166:
              handler = 465;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 185:
              handler = 465;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 194:
              handler = 465;
              r1[3] = r5;
            case 198:
              handler = 465;
              r1[3] = r12;
              r14 = r1[0];
              r13 = r1[1];
              r13 = r13.p;
              r15 = r13[11];
              r14 = r14[0];
              if (!(r15 === r14)) { block = 230; continue; }
              r13[11] = r8;
            case 230:
              handler = 465;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 249:
              handler = 465;
              r15 = r1[0];
              r14 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r14 = r14.p;
              r16 = r14[11];
              r15 = r15[0];
              if (!(r16 === r15)) { block = 288; continue; }
              r14[11] = r8;
            case 288:
              handler = 465;
              throw r13;
            case 290:
              handler = 465;
              if (r3 === r5) { block = 456; continue; }
              if (r3 === r4) { block = 437; continue; }
              r1[1] = r11;
              r13 = H.scope(null);
              r1[0] = r13;
              r13[0] = r10;
              r13[1] = r10;
              r14 = r9[21];
              r15 = Reflect.apply(r14, r10, []);
              r13[0] = r15;
              if (r15 === r8) { block = 418; continue; }
              r13 = r9[11];
              if (r13 === r15) { block = 399; continue; }
              r9[11] = r15;
              r1[3] = r4;
              r14 = r11[2];
              r13 = r14.current;
              r14 = Reflect.apply(r13, r14, [r15]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 399:
              handler = 465;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 418:
              handler = 465;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 437:
              handler = 465;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 456:
              handler = 465;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 465:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 504; continue; }
              if (r5 === r13) { block = 495; continue; }
              r1[4] = r4;
              block = 55; continue;
            case 495:
              handler = -1;
              r1[4] = r5;
              block = 55; continue;
            case 504:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 513:
              handler = -1;
              if (r3 === r5) { block = 545; continue; }
              if (r3 === r4) { block = 533; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 533:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 545:
              handler = -1;
              throw r0;
            case 547:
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

  // F37907
  function make37907(env) {
    return H.capture(function fn37907() {
      return void 0;
    }, env);
  }

  // F37908
  function make37908(env) {
    return H.capture(function fn37908(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[5];
      const value2 = make38764(scope);
      return global_setTimeout(value2, value);
    }, env);
  }

  // F38764
  function make38764(env) {
    return H.capture(function fn38764() {
      const value = env[0];
      return value(null);
    }, env);
  }

  return make2892(void 0);
};
