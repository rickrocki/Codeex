// Metro 2251 · announcementManifestUrls
module.exports = function(H) {
  // F2252
  function make2252(env) {
    return H.capture(function module2251(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_announcementManifestUrls = make15807(scope);
      scope[6] = fn_announcementManifestUrls;
      scope[12] = make15808(scope);
      scope[13] = make15809(scope);
      scope[14] = make15810(scope);
      scope[15] = make15811(scope);
      scope[16] = make15812(scope);
      scope[17] = make15816(scope);
      scope[18] = make15817(scope);
      scope[19] = make15818(scope);
      scope[20] = make15819(scope);
      const fn_refreshAnnouncements = make15820(scope);
      scope[21] = fn_refreshAnnouncements;
      scope[22] = make15822(scope);
      scope[23] = make15824(scope);
      scope[24] = make15826(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.announcementManifestUrls = fn_announcementManifestUrls;
      exports.announcementUnread = make15815(scope);
      exports.announcementsSnapshot = make15814(scope);
      exports.markAnnouncementsRead = make15823(scope);
      exports.markUrgentAnnouncementSeen = make15825(scope);
      exports.refreshAnnouncements = fn_refreshAnnouncements;
      exports.refreshAnnouncementsIfDue = make15821(scope);
      exports.subscribeAnnouncements = make15813(scope);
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
      scope[4] = 10000;
      scope[5] = "https://github.com/WNLUO/dsh-mobile-plugin/releases/download/announcements/announcements.json";
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_emptyAnnouncementsStore = imported5.emptyAnnouncementsStore;
      const value9 = get_emptyAnnouncementsStore();
      scope[7] = value9;
      scope[8] = false;
      scope[9] = null;
      scope[10] = null;
      const global_Set = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[11] = value11;
      return void 0;
    }, env);
  }

  // F15807 · announcementManifestUrls
  function make15807(env) {
    return H.capture(function announcementManifestUrls() {
      const value = env[5];
      const value2 = [];
      value2[0] = value;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "https://gh-proxy.org/", [value]);
      value2[1] = value3;
      value2[2] = "https://ai-hub.wnluo.com/announcements.json";
      return value2;
    }, env);
  }

  // F15808 · notify
  function make15808(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[11];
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

  // F15809 · setStore
  function make15809(env) {
    return H.capture(function setStore(arg1) {
      env[7] = arg1;
      const value = env[12];
      value();
      return void 0;
    }, env);
  }

  // F15810 · persist
  function make15810(env) {
    return H.capture(function persist(arg1) {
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

  // F15811 · _persist
  function make15811(env) {
    return H.capture(function _persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26208(r4);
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

  // F15812 · ensureLoaded
  function make15812(env) {
    return H.capture(function ensureLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[8];
      if (!(r0)) {
        r2 = r1[9];
        if (!(r2)) {
          r3 = r1[2];
          r4 = r3.default;
          r0 = void 0;
          r3 = make26209(r1);
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = Reflect.apply(r3, r0, []);
          r1[9] = r3;
          return r3;
        }
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r1 = r1[7];
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F15813 · subscribeAnnouncements
  function make15813(env) {
    return H.capture(function subscribeAnnouncements(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = H.scope(env);
            r5 = arg1;
            r1[0] = r5;
            r4 = r2[11];
            r3 = r4.add;
            r3 = Reflect.apply(r3, r4, [r5]);
            r0 = r2[8];
            if (r0) { block = 75; continue; }
            r4 = r2[9];
            if (r4) { block = 97; continue; }
            r3 = r2[2];
            r5 = r3.default;
            r0 = void 0;
            r3 = make26209(r2);
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = Reflect.apply(r3, r0, []);
            r2[9] = r3;
            r4 = r3;
            block = 97; continue;
          case 75:
            r3 = globalThis;
            r5 = H.globalValue("Promise");
            r3 = r5.resolve;
            r2 = r2[7];
            r4 = Reflect.apply(r3, r5, [r2]);
          case 97:
            r3 = r4.then;
            r2 = make26210(r1);
            r2 = Reflect.apply(r3, r4, [r2]);
            r1 = make26211(r1);
            return r1;
        }
      }
    }, env);
  }

  // F15814 · announcementsSnapshot
  function make15814(env) {
    return H.capture(function announcementsSnapshot() {
      return env[7];
    }, env);
  }

  // F15815 · announcementUnread
  function make15815(env) {
    return H.capture(function announcementUnread(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_announcementUnreadCount = value4.announcementUnreadCount;
      const value5 = env[7];
      return get_announcementUnreadCount(value5, arg1);
    }, env);
  }

  // F15816 · fetchOne
  function make15816(env) {
    return H.capture(function fetchOne(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F15817 · _fetchOne
  function make15817(env) {
    return H.capture(function _fetchOne() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26212(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F15818 · fetchAnnouncements
  function make15818(env) {
    return H.capture(function fetchAnnouncements() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F15819 · _fetchAnnouncements
  function make15819(env) {
    return H.capture(function _fetchAnnouncements() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26213(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F15820 · refreshAnnouncements
  function make15820(env) {
    return H.capture(function refreshAnnouncements() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[10];
      if (!(r1)) {
        r2 = r3[2];
        r4 = r2.default;
        r0 = void 0;
        r2 = make26214(r3);
        r2 = Reflect.apply(r4, r0, [r2]);
        r5 = Reflect.apply(r2, r0, []);
        r4 = r5.finally;
        r2 = make26215(r3);
        r2 = Reflect.apply(r4, r5, [r2]);
        r3[10] = r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F15821 · refreshAnnouncementsIfDue
  function make15821(env) {
    return H.capture(function refreshAnnouncementsIfDue() {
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

  // F15822 · _refreshAnnouncementsIfDue
  function make15822(env) {
    return H.capture(function _refreshAnnouncementsIfDue() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26216(r4);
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

  // F15823 · markAnnouncementsRead
  function make15823(env) {
    return H.capture(function markAnnouncementsRead(arg1) {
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

  // F15824 · _markAnnouncementsRead
  function make15824(env) {
    return H.capture(function _markAnnouncementsRead() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26217(r4);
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

  // F15825 · markUrgentAnnouncementSeen
  function make15825(env) {
    return H.capture(function markUrgentAnnouncementSeen(arg1) {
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

  // F15826 · _markUrgentAnnouncementSeen
  function make15826(env) {
    return H.capture(function _markUrgentAnnouncementSeen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26218(r4);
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

  // F26208
  function make26208(env) {
    return H.capture(function fn26208(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33622(scope));
    }, env);
  }

  // F26209
  function make26209(env) {
    return H.capture(function fn26209() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make33623(scope));
    }, env);
  }

  // F26210
  function make26210(env) {
    return H.capture(function fn26210() {
      const value = env[0];
      return value();
    }, env);
  }

  // F26211
  function make26211(env) {
    return H.capture(function fn26211() {
      const get_p = env.p;
      const value = get_p[11];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26212
  function make26212(env) {
    return H.capture(function fn26212(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33624(scope));
    }, env);
  }

  // F26213
  function make26213(env) {
    return H.capture(function fn26213() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33625(scope));
    }, env);
  }

  // F26214
  function make26214(env) {
    return H.capture(function fn26214() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make33626(scope));
    }, env);
  }

  // F26215
  function make26215(env) {
    return H.capture(function fn26215() {
      env[10] = null;
      return void 0;
    }, env);
  }

  // F26216
  function make26216(env) {
    return H.capture(function fn26216() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make33627(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F26217
  function make26217(env) {
    return H.capture(function fn26217(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33628(scope));
    }, env);
  }

  // F26218
  function make26218(env) {
    return H.capture(function fn26218(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33629(scope));
    }, env);
  }

  // F33622 · ?anon_0_
  function make33622(env) {
    return H.capture(function fn33622(arg1) {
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
              if (r0 === r4) { block = 344; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 310; continue; }
            case 51:
              handler = 282;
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
              handler = 282;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 282;
              r1[3] = r11;
            case 120:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 282;
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 254; continue; }
              r16 = r1[0];
              r6 = r10[13];
              r6 = Reflect.apply(r6, r9, [r16]);
              r1[3] = r5;
              r6 = r10[3];
              r14 = r6.default;
              r13 = r14.setItem;
              r12 = r10[0];
              r6 = r10[1];
              r6 = r6[3];
              r6 = Reflect.apply(r12, r9, [r6]);
              r12 = r6.ANNOUNCEMENTS_STORE_KEY;
              r15 = H.globalValue("JSON");
              r6 = r15.stringify;
              r6 = Reflect.apply(r6, r15, [r16]);
              r12 = Reflect.apply(r13, r14, [r12, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 254:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 273:
              handler = 282;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 282:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 301; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 301:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 310:
              handler = -1;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 330; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 330:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 342:
              handler = -1;
              throw r0;
            case 344:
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

  // F33623 · ?anon_0_
  function make33623(env) {
    return H.capture(function fn33623() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 443; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = true;
              r8 = null;
              if (r6 === r7) { block = 409; continue; }
            case 53:
              handler = 381;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 253; continue; }
              if (r5 === r6) { block = 174; continue; }
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 142; continue; }
              r6 = r1[0];
              r14 = r1[1];
              r6[0] = r0;
              r13 = r14[13];
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r10, [r14]);
              r14 = r14.parseAnnouncementsStore;
              r6 = r6[0];
              r6 = Reflect.apply(r14, r10, [r6]);
              r6 = Reflect.apply(r13, r10, [r6]);
              r1[2] = r12;
              block = 218; continue;
            case 142:
              handler = 381;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 165:
              handler = 381;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 174:
              handler = 381;
              r6 = r1[1];
              r1[2] = r12;
              r13 = r6[13];
              r14 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r14, r10, [r6]);
              r6 = r6.emptyAnnouncementsStore;
              r6 = Reflect.apply(r6, r10, []);
              r6 = Reflect.apply(r13, r10, [r6]);
            case 218:
              handler = 381;
              r6 = r1[1];
              r6[8] = r9;
              r6[9] = r8;
              r13 = r6[7];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 253:
              handler = 381;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 353; continue; }
              r1[1] = r11;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r1[2] = r5;
              r6 = r11[3];
              r14 = r6.default;
              r13 = r14.getItem;
              r15 = r11[0];
              r6 = r11[1];
              r6 = r6[3];
              r6 = Reflect.apply(r15, r10, [r6]);
              r6 = r6.ANNOUNCEMENTS_STORE_KEY;
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 353:
              handler = 381;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 372:
              handler = 381;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 381:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 400; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 400:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 409:
              handler = -1;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 429; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 429:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 441:
              handler = -1;
              throw r0;
            case 443:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F33624 · ?anon_0_
  function make33624(env) {
    return H.capture(function fn33624(arg1) {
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
              if (r0 === r4) { block = 588; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 551; continue; }
              handler = 540;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 382; continue; }
              r5 = 1;
              if (r5 === r7) { block = 223; continue; }
              if (r3 === r5) { block = 214; continue; }
              if (r3 === r4) { block = 195; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.parseAnnouncementsManifest;
              r8 = r7[1];
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[2] = r8;
              r7 = r7[2];
              if (r7) { block = 168; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = void 0;
              r15 = "announcements manifest shape unknown";
              r16 = r8;
              r7 = Reflect.construct(r9, [r15]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 168:
              handler = 540;
              r7 = r1[1];
              r8 = r7[2];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 195:
              handler = 540;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 214:
              handler = 540;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 223:
              handler = 540;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 354; continue; }
              r7 = r1[1];
              r7[0] = r0;
              r7 = r7[0];
              r8 = r7.ok;
              r7 = r1[1];
              if (r8) { block = 314; continue; }
              r8 = globalThis;
              r10 = H.globalValue("Error");
              r9 = r7[0];
              r11 = r9.status;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "announcements HTTP ";
              r15 = Reflect.apply(r9, r8, [r11]);
              r9 = void 0;
              r16 = r9;
              r8 = Reflect.construct(r10, [r15]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 314:
              handler = 540;
              r8 = r7[0];
              r7 = r8.text;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 354:
              handler = 540;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 373:
              handler = 540;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 382:
              handler = 540;
              r5 = 1;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 512; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r11 = r1[0];
              r10 = void 0;
              r8[0] = r10;
              r8[1] = r10;
              r8[2] = r10;
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[4];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.requestWithTimeout;
              r8 = {headers: null};
              r12 = {accept: "application/json"};
              r8.headers = r12;
              r7 = r7[4];
              r7 = Reflect.apply(r9, r10, [r11, r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 512:
              handler = 540;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 531:
              handler = 540;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 540:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 551:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 586; continue; }
              if (r3 === r4) { block = 574; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 574:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 586:
              handler = -1;
              throw r0;
            case 588:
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

  // F33625 · ?anon_0_
  function make33625(env) {
    return H.capture(function fn33625() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 368; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = globalThis;
              r8 = void 0;
              if (r6 === r7) { block = 334; continue; }
            case 51:
              handler = 306;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 152; continue; }
              if (r5 === r6) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 101; continue; }
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 101:
              handler = 306;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 124:
              handler = 306;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 133:
              handler = 306;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 152:
              handler = 306;
              if (r3 === r5) { block = 297; continue; }
              if (r3 === r4) { block = 278; continue; }
              r1[0] = r11;
              r12 = H.globalValue("Set");
              r6 = r10[6];
              r17 = Reflect.apply(r6, r8, []);
              r14 = void 0;
              r18 = r14;
              r6 = Reflect.construct(r12, [r17]);
              r13 = [];
              r15 = r1[0];
              r16 = H.isObject(r6) ? r6 : r14;
              r17 = r13;
              r6 = H.append(r17, r16, r15);
              r1[0] = r6;
              r12 = r13.map;
              r6 = make37293(r10);
              r13 = Reflect.apply(r12, r13, [r6]);
              r1[3] = r5;
              r12 = H.globalValue("Promise");
              r6 = r12.any;
              r12 = Reflect.apply(r6, r12, [r13]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 278:
              handler = 306;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 297:
              handler = 306;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 306:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 325; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 325:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 334:
              handler = -1;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 354; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 354:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 366:
              handler = -1;
              throw r0;
            case 368:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F33626 · ?anon_0_
  function make33626(env) {
    return H.capture(function fn33626() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 519; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 482; continue; }
              handler = 471;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 374; continue; }
              r5 = 1;
              if (r5 === r7) { block = 297; continue; }
              if (r4 === r7) { block = 124; continue; }
              if (r3 === r5) { block = 115; continue; }
              if (r3 === r4) { block = 96; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: true, done: true};
              return r7;
            case 96:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 115:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 124:
              handler = 471;
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 269; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r8 = r7[0];
              if (r8) { block = 172; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {value: false, done: true};
              return r8;
            case 172:
              handler = 471;
              r10 = r1[1];
              r9 = r10[14];
              r12 = r10[0];
              r8 = r10[1];
              r11 = r8[3];
              r8 = void 0;
              r11 = Reflect.apply(r12, r8, [r11]);
              r12 = r11.announcementStoreWithList;
              r11 = r10[7];
              r10 = r7[0];
              r7 = globalThis;
              r13 = H.globalValue("Date");
              r7 = r13.now;
              r7 = Reflect.apply(r7, r13, []);
              r7 = Reflect.apply(r12, r8, [r11, r10, r7]);
              r8 = Reflect.apply(r9, r8, [r7]);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 269:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 288:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 297:
              handler = 471;
              if (r3 === r5) { block = 365; continue; }
              if (r3 === r4) { block = 346; continue; }
              r7 = r1[1];
              r8 = r7[19];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 346:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 365:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 374:
              handler = 471;
              r5 = 1;
              if (r3 === r5) { block = 462; continue; }
              if (r3 === r4) { block = 443; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 443:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 462:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 471:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 482:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 505; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 505:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 517:
              handler = -1;
              throw r0;
            case 519:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F33627 · ?anon_0_
  function make33627(env) {
    return H.capture(function fn33627() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 581; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 544; continue; }
              handler = 533;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 415; continue; }
              r5 = 1;
              if (r5 === r7) { block = 285; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 533;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 533;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 128:
              handler = 533;
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 257; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r9 = r8[3];
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r10 = r9.announcementsCheckDue;
              r9 = r7[1];
              r9 = r9.fetchedAt;
              r7 = r7[0];
              r7 = Reflect.apply(r10, r8, [r9, r7]);
              if (r7) { block = 218; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 218:
              handler = 533;
              r7 = r1[2];
              r7 = r7[21];
              r8 = Reflect.apply(r7, r8, []);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 257:
              handler = 533;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 276:
              handler = 533;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 285:
              handler = 533;
              if (r3 === r5) { block = 406; continue; }
              if (r3 === r4) { block = 387; continue; }
              r7 = r1[2];
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.isAppActive;
              r7 = Reflect.apply(r7, r8, []);
              if (r7) { block = 348; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 348:
              handler = 533;
              r7 = r1[2];
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 387:
              handler = 533;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 406:
              handler = 533;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 415:
              handler = 533;
              r5 = 1;
              if (r3 === r5) { block = 524; continue; }
              if (r3 === r4) { block = 505; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 474; continue; }
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r9 = Reflect.apply(r10, r11, []);
            case 474:
              handler = 533;
              r8[0] = r9;
              r8[1] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 505:
              handler = 533;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 524:
              handler = 533;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 533:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 544:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 579; continue; }
              if (r3 === r4) { block = 567; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 567:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 579:
              handler = -1;
              throw r0;
            case 581:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33628 · ?anon_0_
  function make33628(env) {
    return H.capture(function fn33628(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 454; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 417; continue; }
              handler = 406;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 297; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 406;
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 269; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r11 = r8.announcementMarkAllRead;
              r10 = r7[1];
              r8 = r7[0];
              r8 = Reflect.apply(r11, r9, [r10, r8]);
              r7[2] = r8;
              r8 = r7[2];
              r7 = r7[1];
              if (r8 === r7) { block = 250; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8[14];
              r7 = r7[2];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 250:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 269:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 288:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 297:
              handler = 406;
              r5 = 1;
              if (r3 === r5) { block = 397; continue; }
              if (r3 === r4) { block = 378; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 378:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 397:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 406:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 417:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 452; continue; }
              if (r3 === r4) { block = 440; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 440:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 452:
              handler = -1;
              throw r0;
            case 454:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33629 · ?anon_0_
  function make33629(env) {
    return H.capture(function fn33629(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 454; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 417; continue; }
              handler = 406;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 297; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 406;
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 269; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r11 = r8.announcementMarkUrgentSeen;
              r10 = r7[1];
              r8 = r7[0];
              r8 = Reflect.apply(r11, r9, [r10, r8]);
              r7[2] = r8;
              r8 = r7[2];
              r7 = r7[1];
              if (r8 === r7) { block = 250; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8[14];
              r7 = r7[2];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 250:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 269:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 288:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 297:
              handler = 406;
              r5 = 1;
              if (r3 === r5) { block = 397; continue; }
              if (r3 === r4) { block = 378; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r7 = r7[16];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 378:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 397:
              handler = 406;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 406:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 417:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 452; continue; }
              if (r3 === r4) { block = 440; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 440:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 452:
              handler = -1;
              throw r0;
            case 454:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37293
  function make37293(env) {
    return H.capture(function fn37293(arg1) {
      const value = env[17];
      return value(arg1);
    }, env);
  }

  return make2252(void 0);
};
