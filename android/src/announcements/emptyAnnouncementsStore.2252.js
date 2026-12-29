// Metro 2252 · emptyAnnouncementsStore
module.exports = function(H) {
  // F2253
  function make2253(env) {
    return H.capture(function module2252(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_emptyAnnouncementsStore = make15827(void 0);
      scope[4] = fn_emptyAnnouncementsStore;
      scope[5] = make15828(void 0);
      const fn_announcementTextFromServer = make15829(scope);
      scope[6] = fn_announcementTextFromServer;
      scope[7] = make15830(void 0);
      const fn_announcementTargetFromServer = make15831(scope);
      scope[8] = fn_announcementTargetFromServer;
      const fn_announcementFromServer = make15832(scope);
      scope[9] = fn_announcementFromServer;
      const fn_announcementsFromServer = make15833(scope);
      scope[10] = fn_announcementsFromServer;
      scope[11] = make15835(void 0);
      const fn_announcementVisible = make15837(void 0);
      scope[12] = fn_announcementVisible;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ANNOUNCEMENTS_CHECK_INTERVAL_MS = void 0;
      exports.ANNOUNCEMENTS_LIST_KEY = void 0;
      exports.ANNOUNCEMENTS_STORE_KEY = void 0;
      exports.announcementFromServer = fn_announcementFromServer;
      exports.announcementMarkAllRead = make15840(void 0);
      exports.announcementMarkUrgentSeen = make15842(void 0);
      exports.announcementStoreWithList = make15843(void 0);
      exports.announcementTargetFromServer = fn_announcementTargetFromServer;
      exports.announcementTextFromServer = fn_announcementTextFromServer;
      exports.announcementUnreadCount = make15839(scope);
      exports.announcementUrgentDue = make15841(scope);
      exports.announcementVisible = fn_announcementVisible;
      exports.announcementsCheckDue = make15844(scope);
      exports.announcementsFromServer = fn_announcementsFromServer;
      exports.emptyAnnouncementsStore = fn_emptyAnnouncementsStore;
      exports.parseAnnouncementsManifest = make15834(scope);
      exports.parseAnnouncementsStore = make15836(scope);
      exports.selectAnnouncements = make15838(void 0);
      exports.ANNOUNCEMENTS_STORE_KEY = "dsh.announcements.store.v2";
      exports.ANNOUNCEMENTS_LIST_KEY = "announcements";
      scope[2] = "announcements";
      exports.ANNOUNCEMENTS_CHECK_INTERVAL_MS = 14400000;
      scope[3] = 14400000;
      return void 0;
    }, env);
  }

  // F15827 · emptyAnnouncementsStore
  function make15827(env) {
    return H.capture(function emptyAnnouncementsStore() {
      const value = {list: null, seenIds: null, urgentSeenIds: null, fetchedAt: null};
      const value2 = [];
      value.list = value2;
      const value3 = [];
      value.seenIds = value3;
      const value4 = [];
      value.urgentSeenIds = value4;
      return value;
    }, env);
  }

  // F15828 · usableText
  function make15828(env) {
    return H.capture(function usableText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r3.length;
        r0 = 0;
        r1 = r2 > r0;
        r2 = null;
        if (r1) {
          r2 = r3;
        }
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F15829 · announcementTextFromServer
  function make15829(env) {
    return H.capture(function announcementTextFromServer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = arg1;
              r5 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (typeof r1 === "string") { block = 246; continue; }
              if (!r1) { block = 242; continue; }
              if (!(typeof r1 === "object")) { block = 242; continue; }
              r0 = globalThis;
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r3 = Reflect.apply(r3, r4, [r1]);
              if (r3) { block = 242; continue; }
              r3 = {};
              r6 = H.globalValue("Object");
              r4 = r6.entries;
              r10 = Reflect.apply(r4, r6, [r1]);
              r4 = r10;
              r6 = H.begin(r4);
            case 84:
              handler = -1;
              r10 = r4;
              step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
              r10 = r6;
              if (r10 === r5) { block = 205; continue; }
              handler = 198;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r5;
              r12 = void 0;
              if (r11) { block = 126; continue; }
              r12 = r14;
            case 126:
              handler = 198;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 159; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r5;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 159; continue; }
              r12 = r14;
              r11 = r13;
            case 159:
              handler = 198;
              r8 = r12;
              if (r11) { block = 168; continue; }
              H.close(r10, false);
            case 168:
              handler = 198;
              r11 = r2[5];
              r10 = r8;
              r10 = Reflect.apply(r11, r5, [r10]);
              r7 = r10;
              if (!r10) { block = 196; continue; }
              r11 = r9;
              r10 = r7;
              r3[r11] = r10;
            case 196:
              handler = 198;
              block = 84; continue;
            case 198:
              handler = -1;
              r4 = caught;
              H.close(r6, true);
              throw r4;
            case 205:
              handler = -1;
              r4 = H.globalValue("Object");
              r0 = r4.keys;
              r0 = Reflect.apply(r0, r4, [r3]);
              r4 = r0.length;
              r0 = 0;
              r4 = r4 > r0;
              r0 = null;
              if (!r4) { block = 240; continue; }
              r0 = r3;
            case 240:
              handler = -1;
              return r0;
            case 242:
              handler = -1;
              r0 = null;
              return r0;
            case 246:
              handler = -1;
              r0 = r2[5];
              r3 = Reflect.apply(r0, r5, [r1]);
              r0 = null;
              if (!r3) { block = 293; continue; }
              r1 = {};
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[0];
              r2 = Reflect.apply(r4, r5, [r2]);
              r2 = r2.SOURCE_LANGUAGE;
              H.own(r1, r2, r3, true);
              r0 = r1;
            case 293:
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

  // F15830 · codes
  function make15830(env) {
    return H.capture(function codes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r4 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r0 = Reflect.apply(r0, r2, [r1]);
              if (r0) { block = 30; continue; }
              return r4;
            case 30:
              handler = -1;
              r0 = [];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 42:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 144; continue; }
              handler = 137;
              r5 = r6;
              if (!(typeof r6 === "string")) { block = 135; continue; }
              r7 = r5;
              r6 = r7.trim;
              r6 = Reflect.apply(r6, r7, []);
              r6 = r6.length;
              if (!(r6 > r1)) { block = 135; continue; }
              r7 = r0.includes;
              r8 = r5;
              r6 = r8.trim;
              r6 = Reflect.apply(r6, r8, []);
              r6 = Reflect.apply(r7, r0, [r6]);
              if (r6) { block = 135; continue; }
              r7 = r0.push;
              r8 = r5;
              r6 = r8.trim;
              r6 = Reflect.apply(r6, r8, []);
              r6 = Reflect.apply(r7, r0, [r6]);
            case 135:
              handler = 137;
              block = 42; continue;
            case 137:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 144:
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

  // F15831 · announcementTargetFromServer
  function make15831(env) {
    return H.capture(function announcementTargetFromServer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r4 = globalThis;
          r3 = H.globalValue("Array");
          r2 = r3.isArray;
          r2 = Reflect.apply(r2, r3, [r5]);
          if (!(r2)) {
            r3 = r5.min_build;
            r2 = null;
            r7 = null;
            if (!(!(typeof r3 === "number"))) {
              r8 = H.globalValue("Number");
              r6 = r8.isFinite;
              r6 = Reflect.apply(r6, r8, [r3]);
              r7 = null;
              if (r6) {
                r8 = H.globalValue("Number");
                r6 = r8.isSafeInteger;
                r6 = Reflect.apply(r6, r8, [r3]);
                r7 = null;
                if (r6) {
                  r0 = 0;
                  r1 = r3 > r0;
                  r7 = null;
                  if (r1) {
                    r7 = r3;
                  }
                }
              }
            }
            r3 = r5.max_build;
            r6 = null;
            if (!(!(typeof r3 === "number"))) {
              r9 = H.globalValue("Number");
              r8 = r9.isFinite;
              r8 = Reflect.apply(r8, r9, [r3]);
              r6 = null;
              if (r8) {
                r9 = H.globalValue("Number");
                r8 = r9.isSafeInteger;
                r8 = Reflect.apply(r8, r9, [r3]);
                r6 = null;
                if (r8) {
                  r0 = 0;
                  r1 = r3 > r0;
                  r6 = null;
                  if (r1) {
                    r6 = r3;
                  }
                }
              }
            }
            r3 = {};
            if (!(r7 === r2)) {
              r3.min_build = r7;
            }
            if (!(r6 === r2)) {
              r3.max_build = r6;
            }
            r6 = env;
            r6 = r6[7];
            r7 = r5.channels;
            r1 = void 0;
            r7 = Reflect.apply(r6, r1, [r7]);
            if (r7) {
              r8 = r7.length;
              r0 = 0;
              if (!(!(r8 > r0))) {
                r3.channels = r7;
              }
            }
            r5 = r5.languages;
            r5 = Reflect.apply(r6, r1, [r5]);
            if (r5) {
              r6 = r5.length;
              r0 = 0;
              if (!(!(r6 > r0))) {
                r3.languages = r5;
              }
            }
            r5 = H.globalValue("Object");
            r4 = r5.keys;
            r4 = Reflect.apply(r4, r5, [r3]);
            r4 = r4.length;
            r0 = 0;
            r1 = r4 > r0;
            r2 = null;
            if (r1) {
              r2 = r3;
            }
            return r2;
          }
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F15832 · announcementFromServer
  function make15832(env) {
    return H.capture(function announcementFromServer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arg1;
      if (r4) {
        if (!(!(typeof r4 === "object"))) {
          r3 = r4.id;
          if (!(!(typeof r3 === "number"))) {
            r6 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isFinite;
            r3 = r4.id;
            r3 = Reflect.apply(r5, r7, [r3]);
            if (r3) {
              r7 = H.globalValue("Number");
              r5 = r7.isSafeInteger;
              r3 = r4.id;
              r3 = Reflect.apply(r5, r7, [r3]);
              if (r3) {
                r3 = r4.id;
                r0 = 0;
                if (!(r3 <= r0)) {
                  r5 = env;
                  r7 = r4.title_i18n;
                  r3 = r4.title;
                  r9 = r5[6];
                  r1 = void 0;
                  r8 = Reflect.apply(r9, r1, [r7]);
                  r12 = Reflect.apply(r9, r1, [r3]);
                  r7 = r12;
                  if (r8) {
                    if (r12) {
                      r11 = r5[0];
                      r3 = r5[1];
                      r10 = r3[0];
                      r10 = Reflect.apply(r11, r1, [r10]);
                      r10 = r10.SOURCE_LANGUAGE;
                      r10 = r8[r10];
                      if (!(r10)) {
                        r10 = r3[0];
                        r10 = Reflect.apply(r11, r1, [r10]);
                        r10 = r10.SOURCE_LANGUAGE;
                        r10 = r12[r10];
                        if (r10) {
                          r3 = r3[0];
                          r3 = Reflect.apply(r11, r1, [r3]);
                          r3 = r3.SOURCE_LANGUAGE;
                          r8[r3] = r10;
                        }
                      }
                    }
                    r10 = H.globalValue("Object");
                    r3 = r10.keys;
                    r3 = Reflect.apply(r3, r10, [r8]);
                    r3 = r3.length;
                    r2 = r3 > r0;
                    r3 = null;
                    if (r2) {
                      r3 = r8;
                    }
                    r7 = r3;
                  }
                  if (!(r7)) {
                    r2 = null;
                    return r2;
                  }
                  r3 = {id: null, title: null, body: null, published_at: null, target: null, urgent: null};
                  r8 = r4.id;
                  r3.id = r8;
                  r3.title = r7;
                  r8 = r4.body_i18n;
                  r7 = r4.body;
                  r8 = Reflect.apply(r9, r1, [r8]);
                  r12 = Reflect.apply(r9, r1, [r7]);
                  r7 = r12;
                  if (r8) {
                    if (r12) {
                      r11 = r5[0];
                      r9 = r5[1];
                      r10 = r9[0];
                      r10 = Reflect.apply(r11, r1, [r10]);
                      r10 = r10.SOURCE_LANGUAGE;
                      r10 = r8[r10];
                      if (!(r10)) {
                        r10 = r9[0];
                        r10 = Reflect.apply(r11, r1, [r10]);
                        r10 = r10.SOURCE_LANGUAGE;
                        r10 = r12[r10];
                        if (r10) {
                          r9 = r9[0];
                          r9 = Reflect.apply(r11, r1, [r9]);
                          r9 = r9.SOURCE_LANGUAGE;
                          r8[r9] = r10;
                        }
                      }
                    }
                    r9 = H.globalValue("Object");
                    r6 = r9.keys;
                    r6 = Reflect.apply(r6, r9, [r8]);
                    r6 = r6.length;
                    r2 = r6 > r0;
                    r6 = null;
                    if (r2) {
                      r6 = r8;
                    }
                    r7 = r6;
                  }
                  r6 = null;
                  if (!(!(r7 == r6))) {
                    r7 = {};
                  }
                  r3.body = r7;
                  r7 = r4.published_at;
                  r6 = null;
                  if (!(!(typeof r7 === "string"))) {
                    r6 = r4.published_at;
                  }
                  r3.published_at = r6;
                  r6 = r5[8];
                  r5 = r4.target;
                  r5 = Reflect.apply(r6, r1, [r5]);
                  r3.target = r5;
                  r4 = r4.urgent;
                  r1 = true;
                  r1 = r4 === r1;
                  r3.urgent = r1;
                  return r3;
                }
              }
            }
          }
          r1 = null;
          return r1;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F15833 · announcementsFromServer
  function make15833(env) {
    return H.capture(function announcementsFromServer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r1 = arg1;
              r4 = void 0;
              r5 = void 0;
              r0 = null;
              r0 = r1 == r0;
              r2 = void 0;
              if (r0) { block = 29; continue; }
              r0 = r6[2];
              r2 = r1[r0];
            case 29:
              handler = -1;
              r0 = globalThis;
              r3 = H.globalValue("Array");
              r1 = r3.isArray;
              r1 = Reflect.apply(r1, r3, [r2]);
              r7 = r2;
              if (r1) { block = 59; continue; }
              r1 = [];
              return r1;
            case 59:
              handler = -1;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r11 = r1;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r1 = r7;
              r2 = H.begin(r1);
            case 90:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 179; continue; }
              handler = 172;
              r7 = r6[9];
              r7 = Reflect.apply(r7, r4, [r8]);
              r5 = r7;
              if (!r7) { block = 170; continue; }
              r8 = r3.has;
              r7 = r5;
              r7 = r7.id;
              r7 = Reflect.apply(r8, r3, [r7]);
              if (r7) { block = 170; continue; }
              r9 = r3.add;
              r8 = r5;
              r7 = r8.id;
              r7 = Reflect.apply(r9, r3, [r7]);
              r7 = r0.push;
              r7 = Reflect.apply(r7, r0, [r8]);
              block = 90; continue;
            case 170:
              handler = 172;
              block = 90; continue;
            case 172:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 179:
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

  // F15834 · parseAnnouncementsManifest
  function make15834(env) {
    return H.capture(function parseAnnouncementsManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              r0 = void 0;
              handler = 107;
              r5 = arg1;
              r3 = globalThis;
              r4 = H.globalValue("JSON");
              r1 = r4.parse;
              r0 = Reflect.apply(r1, r4, [r5]);
              handler = -1;
              r1 = r0;
              if (!r1) { block = 103; continue; }
              r1 = r0;
              if (!(typeof r1 === "object")) { block = 103; continue; }
              r6 = r0;
              r4 = r6.schema;
              r1 = 1;
              if (!(r4 === r1)) { block = 99; continue; }
              r1 = env;
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r3 = r1[2];
              r3 = r6[r3];
              r3 = Reflect.apply(r4, r5, [r3]);
              if (!r3) { block = 99; continue; }
              r1 = r1[10];
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 99:
              handler = -1;
              r0 = null;
              return r0;
            case 103:
              handler = -1;
              r0 = null;
              return r0;
            case 107:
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

  // F15835 · idSet
  function make15835(env) {
    return H.capture(function idSet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r5 = void 0;
              r6 = void 0;
              r4 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 34; continue; }
              return r0;
            case 34:
              handler = -1;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 42:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 135; continue; }
              handler = 128;
              r6 = r7;
              if (!(typeof r7 === "number")) { block = 126; continue; }
              r9 = H.globalValue("Number");
              r8 = r9.isSafeInteger;
              r7 = r6;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (!r7) { block = 126; continue; }
              r7 = r6;
              if (!(r7 > r1)) { block = 126; continue; }
              r8 = r0.includes;
              r7 = r6;
              r7 = Reflect.apply(r8, r0, [r7]);
              if (r7) { block = 126; continue; }
              r8 = r0.push;
              r7 = r6;
              r7 = Reflect.apply(r8, r0, [r7]);
            case 126:
              handler = 128;
              block = 42; continue;
            case 128:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 135:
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

  // F15836 · parseAnnouncementsStore
  function make15836(env) {
    return H.capture(function parseAnnouncementsStore(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = arg1;
              r1 = void 0;
              r2 = void 0;
              r7 = void 0;
              if (r6) { block = 25; continue; }
              r3 = r0[4];
              r3 = Reflect.apply(r3, r1, []);
              return r3;
            case 25:
              handler = 288;
              r5 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r2 = Reflect.apply(r3, r4, [r6]);
              handler = -1;
              r3 = r2;
              if (!r3) { block = 278; continue; }
              r3 = r2;
              if (!(typeof r3 === "object")) { block = 278; continue; }
              r4 = r2;
              r3 = [];
              r8 = H.globalValue("Array");
              r6 = r8.isArray;
              r2 = r4.list;
              r2 = Reflect.apply(r6, r8, [r2]);
              if (!r2) { block = 158; continue; }
              r8 = r4.list;
              r2 = r8;
              r6 = H.begin(r2);
            case 107:
              handler = -1;
              r8 = r2;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r8 = r6;
              if (r8 === r1) { block = 158; continue; }
              handler = 151;
              r8 = r0[9];
              r8 = Reflect.apply(r8, r1, [r9]);
              r7 = r8;
              if (!r8) { block = 149; continue; }
              r9 = r3.push;
              r8 = r7;
              r8 = Reflect.apply(r9, r3, [r8]);
            case 149:
              handler = 151;
              block = 107; continue;
            case 151:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 158:
              handler = -1;
              r2 = {list: null, seenIds: null, urgentSeenIds: null, fetchedAt: null};
              r2.list = r3;
              r6 = r0[11];
              r3 = r4.seenIds;
              r3 = Reflect.apply(r6, r1, [r3]);
              r2.seenIds = r3;
              r3 = r4.urgentSeenIds;
              r3 = Reflect.apply(r6, r1, [r3]);
              r2.urgentSeenIds = r3;
              r7 = r4.fetchedAt;
              r3 = null;
              if (!(typeof r7 === "number")) { block = 272; continue; }
              r8 = H.globalValue("Number");
              r7 = r8.isFinite;
              r5 = r4.fetchedAt;
              r5 = Reflect.apply(r7, r8, [r5]);
              r3 = null;
              if (!r5) { block = 272; continue; }
              r7 = r4.fetchedAt;
              r5 = 0;
              r5 = r7 > r5;
              r3 = null;
              if (!r5) { block = 272; continue; }
              r3 = r4.fetchedAt;
            case 272:
              handler = -1;
              r2.fetchedAt = r3;
              return r2;
            case 278:
              handler = -1;
              r2 = r0[4];
              r2 = Reflect.apply(r2, r1, []);
              return r2;
            case 288:
              handler = -1;
              r2 = caught;
              r0 = r0[4];
              r0 = Reflect.apply(r0, r1, []);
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

  // F15837 · announcementVisible
  function make15837(env) {
    return H.capture(function announcementVisible(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.target;
            if (r3) { block = 15; continue; }
            r1 = true;
            return r1;
          case 15:
            r2 = arg2;
            r4 = r3.min_build;
            r1 = void 0;
            if (r4 === r1) { block = 49; continue; }
            r5 = r2.build;
            r4 = r3.min_build;
            if (r5 < r4) { block = 192; continue; }
          case 49:
            r4 = r3.max_build;
            if (r4 === r1) { block = 75; continue; }
            r5 = r2.build;
            r4 = r3.max_build;
            if (r5 > r4) { block = 188; continue; }
          case 75:
            r4 = r3.channels;
            if (!r4) { block = 129; continue; }
            r4 = r3.channels;
            r4 = r4.length;
            r0 = 0;
            if (!(r4 > r0)) { block = 129; continue; }
            r6 = r3.channels;
            r5 = r6.includes;
            r4 = r2.channel;
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 129; continue; }
            r1 = false;
            return r1;
          case 129:
            r4 = r3.languages;
            if (!r4) { block = 184; continue; }
            r4 = r3.languages;
            r4 = r4.length;
            r0 = 0;
            if (!(r4 > r0)) { block = 184; continue; }
            r4 = r3.languages;
            r3 = r4.includes;
            r2 = r2.language;
            r2 = Reflect.apply(r3, r4, [r2]);
            if (r2) { block = 184; continue; }
            r1 = false;
            return r1;
          case 184:
            r1 = true;
            return r1;
          case 188:
            r1 = false;
            return r1;
          case 192:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F15838 · selectAnnouncements
  function make15838(env) {
    return H.capture(function selectAnnouncements(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_filter = arg1.filter;
      const value = make26219(scope);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F15839 · announcementUnreadCount
  function make15839(env) {
    return H.capture(function announcementUnreadCount(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r6 = arg1;
              r5 = arg2;
              r4 = void 0;
              r7 = void 0;
              r0 = 0;
              r1 = r6.list;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 1;
            case 30:
              handler = -1;
              r9 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r4) { block = 110; continue; }
              handler = 103;
              r7 = r9;
              r11 = r6.seenIds;
              r10 = r11.includes;
              r9 = r9.id;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (r9) { block = 101; continue; }
              if (!r5) { block = 92; continue; }
              r10 = r8[12];
              r9 = r7;
              r9 = Reflect.apply(r10, r4, [r9, r5]);
              if (r9) { block = 92; continue; }
              block = 30; continue;
            case 92:
              handler = 103;
              r9 = r0;
              r0 = r9 + r1;
              block = 30; continue;
            case 101:
              handler = 103;
              block = 30; continue;
            case 103:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 110:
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

  // F15840 · announcementMarkAllRead
  function make15840(env) {
    return H.capture(function announcementMarkAllRead(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r6 = r2.list;
      r4 = H.scope(env);
      r5 = arg2;
      r4[0] = r5;
      r5 = r6.filter;
      r4 = make26219(r4);
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.map;
      r1 = void 0;
      r4 = make26220(r1);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.filter;
      r3 = make26221(r3);
      r5 = Reflect.apply(r4, r5, [r3]);
      r3 = r5.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = {};
        r9 = r3;
        r8 = r2;
        r4 = H.spread(r9, r8);
        r8 = r2.seenIds;
        r4 = [];
        r9 = r4;
        r7 = 0;
        r7 = H.append(r9, r8, r7);
        r9 = r4;
        r8 = r5;
        r0 = H.append(r9, r8, r7);
        H.own(r3, "seenIds", r4);
        return r3;
      }
      return r2;
    }, env);
  }

  // F15841 · announcementUrgentDue
  function make15841(env) {
    return H.capture(function announcementUrgentDue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r6 = arg1;
              r5 = arg2;
              r4 = void 0;
              r7 = void 0;
              r3 = null;
              r0 = null;
              r9 = r6.list;
              r1 = r9;
              r2 = H.begin(r1);
            case 29:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r4) { block = 141; continue; }
              handler = 134;
              r7 = r9;
              r9 = r9.urgent;
              if (!r9) { block = 132; continue; }
              r11 = r6.urgentSeenIds;
              r10 = r11.includes;
              r9 = r7;
              r9 = r9.id;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (r9) { block = 132; continue; }
              r10 = r8[12];
              r9 = r7;
              r9 = Reflect.apply(r10, r4, [r9, r5]);
              if (r9) { block = 100; continue; }
              block = 29; continue;
            case 100:
              handler = 134;
              r9 = r0;
              if (r9 === r3) { block = 127; continue; }
              r9 = r7;
              r10 = r9.id;
              r9 = r0;
              r9 = r9.id;
              if (!(r10 < r9)) { block = 130; continue; }
            case 127:
              handler = 134;
              r0 = r7;
            case 130:
              handler = 134;
              block = 29; continue;
            case 132:
              handler = 134;
              block = 29; continue;
            case 134:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 141:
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

  // F15842 · announcementMarkUrgentSeen
  function make15842(env) {
    return H.capture(function announcementMarkUrgentSeen(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r4 = arg2;
      r0 = 0;
      if (!(r4 <= r0)) {
        r3 = r1.urgentSeenIds;
        r2 = r3.includes;
        r2 = Reflect.apply(r2, r3, [r4]);
        if (!(r2)) {
          r2 = {};
          r8 = r2;
          r7 = r1;
          r3 = H.spread(r8, r7);
          r7 = r1.urgentSeenIds;
          r3 = [];
          r8 = r3;
          r6 = 0;
          r0 = H.append(r8, r7, r6);
          H.own(r3, r0, r4, true);
          H.own(r2, "urgentSeenIds", r3);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F15843 · announcementStoreWithList
  function make15843(env) {
    return H.capture(function announcementStoreWithList(arg1, arg2, arg3) {
      const value = {};
      H.spread(value, arg1);
      const value2 = [];
      H.append(value2, arg2, 0);
      H.own(value, "list", value2);
      const get_seenIds = arg1.seenIds;
      H.own(value, "seenIds", get_seenIds);
      const get_urgentSeenIds = arg1.urgentSeenIds;
      H.own(value, "urgentSeenIds", get_urgentSeenIds);
      H.own(value, "fetchedAt", arg3);
      return value;
    }, env);
  }

  // F15844 · announcementsCheckDue
  function make15844(env) {
    return H.capture(function announcementsCheckDue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arguments[2];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r2 = env;
        r3 = r2[3];
      }
      r4 = arg1;
      r1 = null;
      if (!(r4 === r1)) {
        r2 = globalThis;
        r5 = H.globalValue("Number");
        r2 = r5.isFinite;
        r2 = Reflect.apply(r2, r5, [r4]);
        if (r2) {
          r0 = 0;
          if (!(r4 <= r0)) {
            r2 = arg2;
            if (!(r2 < r4)) {
              r2 = r2 - r4;
              r1 = r2 >= r3;
              return r1;
            }
            r1 = true;
            return r1;
          }
        }
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F26219
  function make26219(env) {
    return H.capture(function fn26219(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r6 = r6[0];
            r7 = arg1;
            r7 = r7.target;
            r1 = true;
            if (!r7) { block = 204; continue; }
            r8 = r7.min_build;
            r3 = void 0;
            if (r8 === r3) { block = 59; continue; }
            r9 = r6.build;
            r8 = r7.min_build;
            r4 = r9 < r8;
            r1 = false;
            if (r4) { block = 204; continue; }
          case 59:
            r8 = r7.max_build;
            if (r8 === r3) { block = 90; continue; }
            r9 = r6.build;
            r8 = r7.max_build;
            r3 = r9 > r8;
            r1 = false;
            if (r3) { block = 204; continue; }
          case 90:
            r8 = r7.channels;
            if (!r8) { block = 142; continue; }
            r8 = r7.channels;
            r8 = r8.length;
            r0 = 0;
            if (!(r8 > r0)) { block = 142; continue; }
            r10 = r7.channels;
            r9 = r10.includes;
            r8 = r6.channel;
            r8 = Reflect.apply(r9, r10, [r8]);
            r1 = false;
            if (!r8) { block = 204; continue; }
          case 142:
            r8 = r7.languages;
            r1 = true;
            if (!r8) { block = 204; continue; }
            r8 = r7.languages;
            r8 = r8.length;
            r0 = 0;
            r3 = r8 > r0;
            r1 = true;
            if (!r3) { block = 204; continue; }
            r8 = r7.languages;
            r7 = r8.includes;
            r6 = r6.language;
            r6 = Reflect.apply(r7, r8, [r6]);
            r1 = true;
            if (r6) { block = 204; continue; }
            r1 = false;
          case 204:
            return r1;
        }
      }
    }, env);
  }

  // F26220
  function make26220(env) {
    return H.capture(function fn26220(arg1) {
      return arg1.id;
    }, env);
  }

  // F26221
  function make26221(env) {
    return H.capture(function fn26221(arg1) {
      const value = env[0];
      const get_seenIds = value.seenIds;
      const get_includes = get_seenIds.includes;
      const value2 = Reflect.apply(get_includes, get_seenIds, [arg1]);
      return !value2;
    }, env);
  }

  return make2253(void 0);
};
