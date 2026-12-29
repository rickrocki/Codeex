// Metro 2892 · parseAlbumSeen
module.exports = function(H) {
  // F2893
  function make2893(env) {
    return H.capture(function module2892(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ALBUM_INBOX_ASKED_KEY = void 0;
      exports.ALBUM_INBOX_LAST_KEY = void 0;
      exports.ALBUM_INBOX_MAX_AGE_MS = void 0;
      exports.ALBUM_INBOX_TTL_MS = void 0;
      exports.parseAlbumSeen = make18687(void 0);
      exports.seenFromPhoto = make18690(void 0);
      exports.serializeAlbumSeen = make18688(void 0);
      exports.shouldOfferAlbumPhoto = make18689(scope);
      exports.ALBUM_INBOX_TTL_MS = 60000;
      exports.ALBUM_INBOX_MAX_AGE_MS = 900000;
      scope[0] = 900000;
      exports.ALBUM_INBOX_LAST_KEY = "album-inbox.last";
      exports.ALBUM_INBOX_ASKED_KEY = "album-inbox.asked";
      return void 0;
    }, env);
  }

  // F18687 · parseAlbumSeen
  function make18687(env) {
    return H.capture(function parseAlbumSeen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r0 = void 0;
              r2 = void 0;
              r3 = void 0;
              if (r7) { block = 16; continue; }
              r1 = null;
              return r1;
            case 16:
              handler = 181;
              r1 = globalThis;
              r6 = H.globalValue("JSON");
              r4 = r6.parse;
              r4 = Reflect.apply(r4, r6, [r7]);
              r0 = r4;
              r4 = r4.takenAt;
              if (typeof r4 === "number") { block = 65; continue; }
              r4 = H.globalValue("Number");
              r6 = r4.NaN;
              block = 74; continue;
            case 65:
              handler = 181;
              r4 = r0;
              r6 = r4.takenAt;
            case 74:
              handler = 181;
              r2 = r6;
              r4 = H.globalValue("Number");
              r1 = r4.isFinite;
              r1 = Reflect.apply(r1, r4, [r6]);
              if (r1) { block = 100; continue; }
              handler = -1;
              r1 = null;
              return r1;
            case 100:
              handler = 181;
              r1 = r0;
              r4 = r1.id;
              r1 = void 0;
              if (!(typeof r4 === "string")) { block = 136; continue; }
              r4 = r0;
              r4 = r4.id;
              r1 = void 0;
              if (!r4) { block = 136; continue; }
              r1 = r0.id;
            case 136:
              handler = 181;
              r3 = r1;
              r0 = {takenAt: null};
              r0.takenAt = r2;
              if (r1) { block = 156; continue; }
              r1 = {};
              block = 169; continue;
            case 156:
              handler = 181;
              r2 = {id: null};
              r2.id = r3;
              r1 = r2;
            case 169:
              handler = 181;
              r9 = r0;
              r8 = r1;
              r1 = H.spread(r9, r8);
              handler = -1;
              return r0;
            case 181:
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

  // F18688 · serializeAlbumSeen
  function make18688(env) {
    return H.capture(function serializeAlbumSeen(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      return Reflect.apply(get_stringify, global_JSON, [arg1]);
    }, env);
  }

  // F18689 · shouldOfferAlbumPhoto
  function make18689(env) {
    return H.capture(function shouldOfferAlbumPhoto(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = r4.photo;
            r2 = r4.seen;
            r6 = r4.now;
            if (!r3) { block = 199; continue; }
            r4 = r3.uri;
            if (!(typeof r4 === "string")) { block = 199; continue; }
            r5 = r3.uri;
            r4 = "";
            if (r5 === r4) { block = 199; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isFinite;
            r4 = r3.takenAt;
            r4 = Reflect.apply(r5, r7, [r4]);
            if (!r4) { block = 195; continue; }
            r4 = r3.takenAt;
            r0 = 0;
            if (r4 <= r0) { block = 195; continue; }
            r5 = env;
            r4 = r3.takenAt;
            r4 = r6 - r4;
            r1 = r5[0];
            if (r4 > r1) { block = 191; continue; }
            r0 = -60000;
            if (r4 < r0) { block = 187; continue; }
            r4 = r3.id;
            if (!r4) { block = 144; continue; }
            if (!r2) { block = 144; continue; }
            r4 = r2.id;
            if (r4) { block = 171; continue; }
          case 144:
            if (!r2) { block = 163; continue; }
            r5 = r3.takenAt;
            r4 = r2.takenAt;
            if (r5 <= r4) { block = 167; continue; }
          case 163:
            r1 = true;
            return r1;
          case 167:
            r1 = false;
            return r1;
          case 171:
            r3 = r3.id;
            r2 = r2.id;
            r1 = r3 !== r2;
            return r1;
          case 187:
            r1 = false;
            return r1;
          case 191:
            r1 = false;
            return r1;
          case 195:
            r1 = false;
            return r1;
          case 199:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F18690 · seenFromPhoto
  function make18690(env) {
    return H.capture(function seenFromPhoto(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = {takenAt: null};
      r1 = r3.takenAt;
      r0.takenAt = r1;
      r1 = r3.id;
      if (!(r1)) {
        r1 = {};
      } else {
        r2 = {id: null};
        r3 = r3.id;
        r2.id = r3;
        r1 = r2;
      }
      r5 = r0;
      r4 = r1;
      r1 = H.spread(r5, r4);
      return r0;
    }, env);
  }

  return make2893(void 0);
};
