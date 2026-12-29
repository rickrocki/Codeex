// Metro 2461 · useAnnouncementAudience
module.exports = function(H) {
  // F2462
  function make2462(env) {
    return H.capture(function module2461(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_useAnnouncementAudience = make16983(scope);
      scope[4] = fn_useAnnouncementAudience;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnnouncementAudience = fn_useAnnouncementAudience;
      exports.useAnnouncementUnread = make16984(scope);
      exports.useAnnouncements = make16982(scope);
      exports.useUrgentAnnouncementNotice = make16986(scope);
      exports.useVisibleAnnouncements = make16985(scope);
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
      return void 0;
    }, env);
  }

  // F16982 · useAnnouncements
  function make16982(env) {
    return H.capture(function useAnnouncements() {
      const value = env[3];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_subscribeAnnouncements = value5.subscribeAnnouncements;
      const value6 = value3[3];
      const value7 = value2(value6);
      const get_announcementsSnapshot = value7.announcementsSnapshot;
      return get_useSyncExternalStore(get_subscribeAnnouncements, get_announcementsSnapshot);
    }, env);
  }

  // F16983 · useAnnouncementAudience
  function make16983(env) {
    return H.capture(function useAnnouncementAudience() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r8 = r2[0];
      r3 = r2[1];
      r2 = r3[4];
      r1 = void 0;
      r2 = Reflect.apply(r8, r1, [r2]);
      r2 = r2.c;
      r0 = 4;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = r3[5];
      r2 = Reflect.apply(r8, r1, [r2]);
      r2 = r2.useLanguage;
      r5 = Reflect.apply(r2, r1, []);
      r7 = r4[0];
      r2 = globalThis;
      r9 = H.globalValue("Symbol");
      r6 = r9.for;
      r10 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r6, r9, [r10]);
      if (!(r7 === r6)) {
        r6 = r4[0];
      } else {
        r7 = r3[6];
        r7 = Reflect.apply(r8, r1, [r7]);
        r7 = r7.buildChannel;
        r7 = Reflect.apply(r7, r1, []);
        r0 = 0;
        r4[r0] = r7;
        r6 = r7;
      }
      r7 = H.globalValue("Number");
      r3 = r3[7];
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = r3.APP_BUILD_NUMBER;
      r3 = Reflect.apply(r7, r1, [r3]);
      r8 = r4[1];
      r9 = H.globalValue("Symbol");
      r7 = r9.for;
      r7 = Reflect.apply(r7, r9, [r10]);
      if (!(r8 === r7)) {
        r7 = r4[1];
      } else {
        r8 = H.globalValue("Number");
        r2 = r8.isFinite;
        r8 = Reflect.apply(r2, r8, [r3]);
        r2 = 0;
        if (r8) {
          r2 = r3;
        }
        r0 = 1;
        r4[r0] = r2;
        r7 = r2;
      }
      r2 = r4[2];
      if (!(!(r2 === r5))) {
        r2 = r4[3];
      } else {
        r3 = {build: null, channel: null, language: null};
        r3.build = r7;
        r3.channel = r6;
        r3.language = r5;
        r0 = 2;
        r4[r0] = r5;
        r0 = 3;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F16984 · useAnnouncementUnread
  function make16984(env) {
    return H.capture(function useAnnouncementUnread() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r7 = r2[0];
            r3 = r2[1];
            r4 = r3[4];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2[3];
            r8 = r5.useSyncExternalStore;
            r5 = r3[3];
            r5 = Reflect.apply(r7, r1, [r5]);
            r6 = r5.subscribeAnnouncements;
            r5 = r3[3];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.announcementsSnapshot;
            r5 = Reflect.apply(r8, r1, [r6, r5]);
            r2 = r2[4];
            r6 = Reflect.apply(r2, r1, []);
            r2 = r4[0];
            if (!(r2 === r6)) { block = 111; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 111; continue; }
            r2 = r4[2];
            block = 155; continue;
          case 111:
            r3 = r3[8];
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.announcementUnreadCount;
            r3 = Reflect.apply(r3, r1, [r5, r6]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 155:
            return r2;
        }
      }
    }, env);
  }

  // F16985 · useVisibleAnnouncements
  function make16985(env) {
    return H.capture(function useVisibleAnnouncements() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r7 = r2[0];
            r3 = r2[1];
            r4 = r3[4];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2[3];
            r8 = r5.useSyncExternalStore;
            r5 = r3[3];
            r5 = Reflect.apply(r7, r1, [r5]);
            r6 = r5.subscribeAnnouncements;
            r5 = r3[3];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.announcementsSnapshot;
            r5 = Reflect.apply(r8, r1, [r6, r5]);
            r2 = r2[4];
            r6 = Reflect.apply(r2, r1, []);
            r2 = r4[0];
            if (!(r2 === r6)) { block = 117; continue; }
            r8 = r4[1];
            r2 = r5.list;
            if (!(r8 === r2)) { block = 117; continue; }
            r2 = r4[2];
            block = 173; continue;
          case 117:
            r3 = r3[8];
            r3 = Reflect.apply(r7, r1, [r3]);
            r7 = r3.selectAnnouncements;
            r3 = r5.list;
            r3 = Reflect.apply(r7, r1, [r3, r6]);
            r0 = 0;
            r4[r0] = r6;
            r5 = r5.list;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 173:
            return r2;
        }
      }
    }, env);
  }

  // F16986 · useUrgentAnnouncementNotice
  function make16986(env) {
    return H.capture(function useUrgentAnnouncementNotice() {
      const scope = H.scope(env);
      const value = env[3];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_subscribeAnnouncements = value5.subscribeAnnouncements;
      const value6 = value3[3];
      const value7 = value2(value6);
      const get_announcementsSnapshot = value7.announcementsSnapshot;
      const value8 = get_useSyncExternalStore(get_subscribeAnnouncements, get_announcementsSnapshot);
      scope[0] = value8;
      const value9 = env[4];
      const value10 = value9();
      scope[1] = value10;
      const value11 = value3[5];
      const value12 = value2(value11);
      const get_useLanguage = value12.useLanguage;
      const value13 = get_useLanguage();
      scope[2] = value13;
      const value14 = value3[9];
      const value15 = value2(value14);
      const get_useDialog = value15.useDialog;
      const value16 = get_useDialog();
      const get_notice = value16.notice;
      scope[3] = get_notice;
      const get_useRef = value.useRef;
      const value17 = get_useRef(false);
      scope[4] = value17;
      const get_useEffect = value.useEffect;
      const value18 = [];
      value18[0] = value8;
      value18[1] = value10;
      value18[2] = value13;
      value18[3] = get_notice;
      const value19 = make27392(scope);
      get_useEffect(value19, value18);
      return void 0;
    }, env);
  }

  // F27392
  function make27392(env) {
    return H.capture(function fn27392() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = r5[4];
      r2 = r4.current;
      r0 = void 0;
      if (!(r2)) {
        r2 = H.scope(env);
        r3 = env.p;
        r7 = r3[0];
        r6 = r3[1];
        r6 = r6[8];
        r6 = Reflect.apply(r7, r0, [r6]);
        r7 = r6.announcementUrgentDue;
        r6 = r5[0];
        r5 = r5[1];
        r5 = Reflect.apply(r7, r0, [r6, r5]);
        r2[0] = r5;
        if (!(r5)) {
          return r0;
        }
        r1 = true;
        r4.current = r1;
        r3 = r3[2];
        r3 = r3.default;
        r2 = make34266(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F34266
  function make34266(env) {
    return H.capture(function fn34266() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37543(scope));
    }, env);
  }

  // F37543 · ?anon_0_
  function make37543(env) {
    return H.capture(function fn37543() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 826; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = null;
              r9 = false;
              r8 = env.p;
              if (r13 === r7) { block = 792; continue; }
            case 53:
              handler = 757;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[5];
              if (r12 === r13) { block = 413; continue; }
              if (r5 === r13) { block = 382; continue; }
              if (r4 === r13) { block = 245; continue; }
              if (r3 === r5) { block = 236; continue; }
              if (r3 === r4) { block = 195; continue; }
              r14 = r1[1];
              r13 = r1[2];
              r15 = r13.p.p;
              r17 = r15[0];
              r16 = r15[1];
              r16 = r16[8];
              r16 = Reflect.apply(r17, r11, [r16]);
              r16 = r16.announcementUrgentDue;
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r17, r11, [r15]);
              r15 = r15.announcementsSnapshot;
              r15 = Reflect.apply(r15, r11, []);
              r13 = r13.p;
              r13 = r13[1];
              r13 = Reflect.apply(r16, r11, [r15, r13]);
              r14[0] = r13;
              r13 = r1[1];
              r14 = r13[0];
              if (r14) { block = 471; continue; }
              block = 536; continue;
            case 195:
              handler = 757;
              r1[4] = r12;
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[4];
              r14.current = r9;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 236:
              handler = 757;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 245:
              handler = 757;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 332; continue; }
              r14 = r1[1];
              r15 = r1[2];
              r15 = r15.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r11, [r15]);
              r15 = r15.markUrgentAnnouncementSeen;
              r14 = r14[0];
              r14 = r14.id;
              r15 = Reflect.apply(r15, r11, [r14]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 332:
              handler = 757;
              r1[4] = r12;
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[4];
              r14.current = r9;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 373:
              handler = 757;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 382:
              handler = 757;
              r15 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r12;
              r15 = r15.p;
              r15 = r15[4];
              r15.current = r9;
              throw r14;
            case 413:
              handler = 757;
              if (r3 === r5) { block = 748; continue; }
              if (r3 === r4) { block = 729; continue; }
              r1[2] = r8;
              r15 = H.scope(null);
              r1[1] = r15;
              r15[1] = r11;
              r15[2] = r11;
              r1[4] = r5;
              r14 = r8[0];
              r15[0] = r14;
              r14 = r15[0];
              r13 = r15;
              if (!r14) { block = 536; continue; }
            case 471:
              handler = 757;
              r14 = r1[2];
              r15 = r14.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[10];
              r15 = Reflect.apply(r16, r11, [r15]);
              r16 = r15.pickLocalizedText;
              r15 = r13[0];
              r15 = r15.title;
              r14 = r14.p;
              r14 = r14[2];
              r14 = Reflect.apply(r16, r11, [r15, r14]);
              r13[1] = r14;
              r13 = r13[1];
              if (r13) { block = 577; continue; }
            case 536:
              handler = 757;
              r1[4] = r12;
              r13 = r1[2];
              r13 = r13.p;
              r13 = r13[4];
              r13.current = r9;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 577:
              handler = 757;
              r14 = r1[1];
              r13 = r1[2];
              r15 = r13.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[10];
              r15 = Reflect.apply(r16, r11, [r15]);
              r15 = r15.pickLocalizedText;
              r14 = r14[0];
              r14 = r14.body;
              r13 = r13.p;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r11, [r14, r13]);
              r1[0] = r13;
              if (!(r13 == r10)) { block = 647; continue; }
              r1[0] = r11;
            case 647:
              handler = 757;
              r15 = r1[1];
              r13 = r1[2];
              r14 = r1[0];
              r15[2] = r14;
              r13 = r13.p;
              r14 = r13[3];
              r13 = {title: null, message: null, dismissible: false};
              r16 = r15[1];
              r13.title = r16;
              r15 = r15[2];
              r13.message = r15;
              r14 = Reflect.apply(r14, r11, [r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 729:
              handler = 757;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 748:
              handler = 757;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 757:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 783; continue; }
              r1[5] = r5;
              block = 53; continue;
            case 783:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 792:
              handler = -1;
              if (r3 === r5) { block = 824; continue; }
              if (r3 === r4) { block = 812; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 812:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 824:
              handler = -1;
              throw r0;
            case 826:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2462(void 0);
};
