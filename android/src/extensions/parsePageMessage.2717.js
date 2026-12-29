// Metro 2717 · parsePageMessage
module.exports = function(H) {
  // F2718
  function make2718(env) {
    return H.capture(function module2717(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make18063(scope);
      scope[13] = make18065(scope);
      scope[14] = make18066(void 0);
      scope[15] = make18067(void 0);
      const fn_parsePageMessage = make18068(scope);
      scope[16] = fn_parsePageMessage;
      const fn_dataReplyScripts = make18070(void 0);
      scope[17] = fn_dataReplyScripts;
      const fn_netReplyScripts = make18076(void 0);
      scope[18] = fn_netReplyScripts;
      const fn_droppedMessageOf = make18079(scope);
      scope[20] = fn_droppedMessageOf;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CARD_TEXT_LIMIT = void 0;
      exports.EXTENSION_PROTOCOL_VERSION = void 0;
      exports.FILE_BYTES_LIMIT = void 0;
      exports.FILE_MESSAGE_LIMIT = void 0;
      exports.HAPTIC_TAP_STYLES = void 0;
      exports.HOST_REQUEST_MESSAGE_LIMIT = void 0;
      exports.MAX_MESSAGE_BYTES = void 0;
      exports.STORE_MESSAGE_LIMIT = void 0;
      exports.bootstrapScript = make18069(scope);
      exports.capabilityOf = make18062(void 0);
      exports.cardStateBody = make18077(void 0);
      exports.dataReplyScripts = fn_dataReplyScripts;
      exports.debugHookScript = make18081(void 0);
      exports.deviceNameScript = make18074(void 0);
      exports.dropReplyScripts = make18080(scope);
      exports.droppedMessageOf = fn_droppedMessageOf;
      exports.explainPageMessage = make18078(scope);
      exports.messageLimitOf = make18064(scope);
      exports.netReplyScripts = fn_netReplyScripts;
      exports.parsePageMessage = fn_parsePageMessage;
      exports.pickFailScript = make18072(void 0);
      exports.pickReplyScripts = make18071(void 0);
      exports.replyScript = make18075(void 0);
      exports.staysInsidePage = make18073(void 0);
      exports.EXTENSION_PROTOCOL_VERSION = "1";
      scope[2] = "1";
      exports.MAX_MESSAGE_BYTES = 65536;
      scope[3] = 65536;
      exports.HOST_REQUEST_MESSAGE_LIMIT = 2097152;
      scope[4] = 2097152;
      exports.STORE_MESSAGE_LIMIT = 8388608;
      scope[5] = 8388608;
      exports.FILE_BYTES_LIMIT = 8388608;
      scope[6] = 8388608;
      const global_Math = H.globalValue("Math");
      const get_ceil = global_Math.ceil;
      const get_6666666665 = 2796202.6666666665;
      const value2 = Reflect.apply(get_ceil, global_Math, [get_6666666665]);
      const value3 = value2 * 4;
      const value4 = value3 + 4096;
      exports.FILE_MESSAGE_LIMIT = value4;
      scope[7] = value4;
      scope[8] = 33554432;
      exports.CARD_TEXT_LIMIT = 200;
      scope[9] = 200;
      const value5 = ["light", "medium", "success", "warning"];
      exports.HAPTIC_TAP_STYLES = value5;
      scope[10] = value5;
      scope[11] = make18082(void 0);
      const value6 = ["ready", "error", "close", "card", "request", "action", "fetch", "pickFile", "saveFile", "clipboardWrite", "shareFile", "hapticTap", "netFetch", "store", "account", "page", "url"];
      scope[19] = value6;
      return void 0;
    }, env);
  }

  // F18062 · capabilityOf
  function make18062(env) {
    return H.capture(function capabilityOf(arg1) {
      var r0, r1;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r1 = r1.kind;
            switch (r1) {
              case "card": block = 132; break;
              case "dock": block = 124; break;
              case "request": block = 116; break;
              case "action": block = 108; break;
              case "fetch": block = 100; break;
              case "pickFile": block = 92; break;
              case "saveFile": block = 84; break;
              case "clipboardWrite": block = 76; break;
              case "shareFile": block = 68; break;
              case "hapticTap": block = 60; break;
              case "close": block = 56; break;
              case "page": block = 52; break;
              case "url": block = 48; break;
              case "netFetch": block = 40; break;
              case "store": block = 34; break;
              case "account": block = 26; break;
              default: block = 140;
            }
            continue;
          case 26:
            r1 = "account.read";
            return r1;
          case 34:
            r1 = "storage";
            return r1;
          case 40:
            r1 = "net.fetch";
            return r1;
          case 48:
            r0 = null;
            return r0;
          case 52:
            r0 = null;
            return r0;
          case 56:
            r0 = null;
            return r0;
          case 60:
            r1 = "haptic.tap";
            return r1;
          case 68:
            r1 = "share.file";
            return r1;
          case 76:
            r1 = "clipboard.write";
            return r1;
          case 84:
            r1 = "file.save";
            return r1;
          case 92:
            r1 = "file.pick";
            return r1;
          case 100:
            r1 = "host.data";
            return r1;
          case 108:
            r1 = "host.action";
            return r1;
          case 116:
            r1 = "content.read";
            return r1;
          case 124:
            r1 = "card.write";
            return r1;
          case 132:
            r1 = "card.write";
            return r1;
          case 140:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F18063 · textField
  function make18063(env) {
    return H.capture(function textField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arguments[1];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r3 = env;
        r6 = r3[9];
      }
      r4 = arg1;
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.trim;
        r5 = Reflect.apply(r3, r4, []);
        r4 = "";
        r3 = void 0;
        if (!(r5 === r4)) {
          r4 = r5.slice;
          r0 = 0;
          r3 = Reflect.apply(r4, r5, [r0, r6]);
        }
        return r3;
      }
      return r1;
    }, env);
  }

  // F18064 · messageLimitOf
  function make18064(env) {
    return H.capture(function messageLimitOf(arg1, arg2) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg1;
            r2 = "saveFile";
            if (r3 === r2) { block = 77; continue; }
            r2 = "shareFile";
            if (r3 === r2) { block = 77; continue; }
            r2 = "fetch";
            if (r3 === r2) { block = 71; continue; }
            r2 = "netFetch";
            if (r3 === r2) { block = 71; continue; }
            r2 = "store";
            if (!(r3 === r2)) { block = 59; continue; }
            r3 = arg2;
            r2 = "set";
            if (r3 === r2) { block = 65; continue; }
          case 59:
            r0 = r1[3];
            return r0;
          case 65:
            r0 = r1[5];
            return r0;
          case 71:
            r0 = r1[4];
            return r0;
          case 77:
            r0 = r1[7];
            return r0;
        }
      }
    }, env);
  }

  // F18065 · exceedsLimit
  function make18065(env) {
    return H.capture(function exceedsLimit(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg2;
            r2 = arg1;
            r2 = r2.length;
            r4 = "saveFile";
            if (r5 === r4) { block = 85; continue; }
            r4 = "shareFile";
            if (r5 === r4) { block = 85; continue; }
            r4 = "fetch";
            if (r5 === r4) { block = 79; continue; }
            r4 = "netFetch";
            if (r5 === r4) { block = 79; continue; }
            r4 = "store";
            if (!(r5 === r4)) { block = 67; continue; }
            r5 = arg3;
            r4 = "set";
            if (r5 === r4) { block = 73; continue; }
          case 67:
            r0 = r3[3];
            block = 89; continue;
          case 73:
            r0 = r3[5];
            block = 89; continue;
          case 79:
            r0 = r3[4];
            block = 89; continue;
          case 85:
            r0 = r3[7];
          case 89:
            r0 = r2 > r0;
            return r0;
        }
      }
    }, env);
  }

  // F18066 · base64BytesOf
  function make18066(env) {
    return H.capture(function base64BytesOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arg1;
            r9 = r11.length;
            r5 = 1;
            r0 = r9 - r5;
            r6 = 0;
            r2 = 0;
            if (!(r6 <= r0)) { block = 97; continue; }
            r9 = r11.charCodeAt;
            r9 = Reflect.apply(r9, r11, [r0]);
            r7 = 61;
            r8 = 2;
            r1 = r0;
            r0 = 0;
            r2 = 0;
            if (!(r9 === r7)) { block = 97; continue; }
          case 51:
            r3 = r0 + r5;
            r4 = r1 - r5;
            r2 = r3;
            if (!(r6 <= r4)) { block = 97; continue; }
            r9 = r11.charCodeAt;
            r9 = Reflect.apply(r9, r11, [r4]);
            r2 = r3;
            if (!(r9 === r7)) { block = 97; continue; }
            r1 = r4;
            r0 = r3;
            r2 = r0;
            if (r2 < r8) { block = 51; continue; }
          case 97:
            r9 = globalThis;
            r10 = H.globalValue("Math");
            r9 = r10.floor;
            r11 = r11.length;
            r1 = r11 - r2;
            r0 = 4;
            r2 = 3;
            r2 = r1 * r2;
            r2 = r2 / r0;
            r9 = Reflect.apply(r9, r10, [r2]);
            return r9;
        }
      }
    }, env);
  }

  // F18067 · isBase64Text
  function make18067(env) {
    return H.capture(function isBase64Text(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r3 = r6.length;
      r1 = 0;
      r3 = r3 > r1;
      if (r3) {
        r4 = r6.length;
        r0 = 4;
        r0 = r4 % r0;
        r3 = r0 === r1;
      }
      if (r3) {
        r5 = new RegExp("^[A-Za-z0-9+/]+={0,2}$", "");
        r4 = r5.test;
        r3 = Reflect.apply(r4, r5, [r6]);
      }
      return r3;
    }, env);
  }

  // F18068 · parsePageMessage
  function make18068(env) {
    return H.capture(function parsePageMessage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arguments[1];
              r2 = void 0;
              if (!(r3 === r2)) { block = 35; continue; }
              r4 = r1[0];
              r0 = r1[1];
              r0 = r0[0];
              r0 = Reflect.apply(r4, r2, [r0]);
              r3 = r0.sourceErrorText;
            case 35:
              handler = -1;
              r9 = arg1;
              r0 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              if (!(typeof r9 === "string")) { block = 3369; continue; }
              r5 = r9.length;
              r4 = r1[7];
              if (r5 > r4) { block = 3365; continue; }
              handler = 3359;
              r5 = globalThis;
              r6 = H.globalValue("JSON");
              r4 = r6.parse;
              r0 = Reflect.apply(r4, r6, [r9]);
              handler = -1;
              r6 = r1[11];
              r4 = r0;
              r4 = Reflect.apply(r6, r2, [r4]);
              if (r4) { block = 107; continue; }
              r4 = null;
              return r4;
            case 107:
              handler = -1;
              r8 = r1[13];
              r4 = r0;
              r7 = r4.kind;
              r4 = r4.op;
              r4 = Reflect.apply(r8, r2, [r9, r7, r4]);
              if (r4) { block = 3355; continue; }
              r4 = r0;
              r4 = r4.kind;
              switch (r4) {
                case "ready": block = 3339; break;
                case "error": block = 3287; break;
                case "close": block = 3275; break;
                case "url": block = 3226; break;
                case "page": block = 3125; break;
                case "card": block = 3016; break;
                case "dock": block = 2964; break;
                case "request": block = 2902; break;
                case "action": block = 2765; break;
                case "fetch": block = 2338; break;
                case "pickFile": block = 2165; break;
                case "saveFile": block = 1840; break;
                case "clipboardWrite": block = 1750; break;
                case "shareFile": block = 1425; break;
                case "hapticTap": block = 1282; break;
                case "netFetch": block = 634; break;
                case "account": block = 419; break;
                case "store": block = 164; break;
                default: block = 3351;
              }
              continue;
            case 164:
              handler = -1;
              r8 = r1[12];
              r4 = r0;
              r7 = r4.id;
              r4 = 64;
              r9 = Reflect.apply(r8, r2, [r7, r4]);
              if (r9 === r2) { block = 415; continue; }
              r4 = r0;
              r8 = r4.op;
              r4 = "get";
              if (r8 === r4) { block = 244; continue; }
              r7 = "set";
              if (r8 === r7) { block = 244; continue; }
              r7 = "remove";
              if (r8 === r7) { block = 244; continue; }
              r7 = "keys";
              if (r8 === r7) { block = 244; continue; }
              r7 = "clear";
              if (!(r8 === r7)) { block = 411; continue; }
            case 244:
              handler = -1;
              if (r8 === r4) { block = 284; continue; }
              r4 = "set";
              if (r8 === r4) { block = 284; continue; }
              r4 = "remove";
              if (r8 === r4) { block = 284; continue; }
              r4 = {kind: "store", id: null, op: null};
              r4.id = r9;
              r4.op = r8;
              return r4;
            case 284:
              handler = -1;
              r4 = r0;
              r10 = r4.key;
              r4 = "";
              r7 = r4;
              if (!(typeof r10 === "string")) { block = 315; continue; }
              r10 = r0;
              r7 = r10.key;
            case 315:
              handler = -1;
              if (r7 === r4) { block = 407; continue; }
              r4 = "set";
              if (r8 === r4) { block = 351; continue; }
              r4 = {kind: "store", id: null, op: null, key: null};
              r4.id = r9;
              r4.op = r8;
              r4.key = r7;
              return r4;
            case 351:
              handler = -1;
              r4 = r0;
              r4 = r4.value;
              if (!(typeof r4 === "string")) { block = 403; continue; }
              r4 = {kind: "store", id: null, op: null, key: null, value: null};
              r4.id = r9;
              r4.op = r8;
              r4.key = r7;
              r7 = r0;
              r7 = r7.value;
              r4.value = r7;
              return r4;
            case 403:
              handler = -1;
              r4 = null;
              return r4;
            case 407:
              handler = -1;
              r4 = null;
              return r4;
            case 411:
              handler = -1;
              r4 = null;
              return r4;
            case 415:
              handler = -1;
              r4 = null;
              return r4;
            case 419:
              handler = -1;
              r7 = r1[12];
              r4 = r0;
              r4 = r4.id;
              r11 = 64;
              r9 = Reflect.apply(r7, r2, [r4, r11]);
              if (r9 === r2) { block = 630; continue; }
              r4 = r0;
              r7 = r4.op;
              r4 = "balance";
              if (!(r7 === r4)) { block = 630; continue; }
              r4 = r0;
              r7 = r4.locale;
              r4 = "";
              r10 = r4;
              if (!(typeof r7 === "string")) { block = 509; continue; }
              r7 = r0;
              r8 = r7.locale;
              r7 = r8.trim;
              r10 = Reflect.apply(r7, r8, []);
            case 509:
              handler = -1;
              r8 = "zh-CN";
              if (r10 === r4) { block = 532; continue; }
              r7 = r10.slice;
              r4 = 0;
              r8 = Reflect.apply(r7, r10, [r4, r11]);
            case 532:
              handler = -1;
              r4 = r0;
              r4 = r4.timezoneOffsetSeconds;
              r7 = 0;
              if (r4 === r2) { block = 602; continue; }
              r4 = r0;
              r4 = r4.timezoneOffsetSeconds;
              if (!(typeof r4 === "number")) { block = 626; continue; }
              r11 = H.globalValue("Number");
              r10 = r11.isInteger;
              r4 = r0;
              r4 = r4.timezoneOffsetSeconds;
              r4 = Reflect.apply(r10, r11, [r4]);
              if (!r4) { block = 626; continue; }
              r4 = r0;
              r7 = r4.timezoneOffsetSeconds;
            case 602:
              handler = -1;
              r4 = {kind: "account", id: null, op: "balance", locale: null, timezoneOffsetSeconds: null};
              r4.id = r9;
              r4.locale = r8;
              r4.timezoneOffsetSeconds = r7;
              return r4;
            case 626:
              handler = -1;
              r4 = null;
              return r4;
            case 630:
              handler = -1;
              r4 = null;
              return r4;
            case 634:
              handler = -1;
              r9 = r1[12];
              r4 = r0;
              r8 = r4.id;
              r7 = 96;
              r11 = Reflect.apply(r9, r2, [r8, r7]);
              r4 = r4.url;
              r16 = "";
              r10 = r16;
              if (!(typeof r4 === "string")) { block = 692; continue; }
              r4 = r0;
              r7 = r4.url;
              r4 = r7.trim;
              r10 = Reflect.apply(r4, r7, []);
            case 692:
              handler = -1;
              if (r11 === r2) { block = 1278; continue; }
              r7 = new RegExp("^https?:\\/\\/", "i");
              r4 = r7.test;
              r4 = Reflect.apply(r4, r7, [r10]);
              if (!r4) { block = 1278; continue; }
              r7 = r10.length;
              r4 = 4096;
              if (r7 > r4) { block = 1278; continue; }
              r4 = r0;
              r4 = r4.method;
              r7 = "GET";
              if (!(typeof r4 === "string")) { block = 796; continue; }
              r4 = r0;
              r8 = r4.method;
              r4 = r8.trim;
              r8 = Reflect.apply(r4, r8, []);
              r4 = r8.toUpperCase;
              r7 = Reflect.apply(r4, r8, []);
            case 796:
              handler = -1;
              r8 = new RegExp("^[A-Z]{1,8}$", "");
              r4 = r8.test;
              r4 = Reflect.apply(r4, r8, [r7]);
              r9 = r7;
              if (r4) { block = 830; continue; }
              r4 = null;
              return r4;
            case 830:
              handler = -1;
              r8 = {};
              r4 = r0;
              r4 = r4.headers;
              r4 = Reflect.apply(r6, r2, [r4]);
              if (!r4) { block = 1077; continue; }
              r15 = 0;
              r19 = 0;
              r7 = H.globalValue("Object");
              r6 = r7.entries;
              r4 = r0;
              r4 = r4.headers;
              r4 = Reflect.apply(r6, r7, [r4]);
              r14 = r4;
              r6 = H.begin(r14);
              r13 = 1024;
              r12 = 1;
              r7 = 64;
              r4 = 32;
            case 900:
              handler = -1;
              r20 = r14;
              step = H.next(r6); if (step) { r21 = step.value; } else { r6 = r21 = void 0; };
              r20 = r6;
              if (r20 === r2) { block = 1077; continue; }
              handler = 1070;
              r23 = r21;
              r20 = H.begin(r23);
              r21 = r23;
              step = H.next(r20); if (step) { r24 = step.value; } else { r20 = r24 = void 0; };
              r21 = r20;
              r21 = r21 === r2;
              r22 = void 0;
              if (r21) { block = 945; continue; }
              r22 = r24;
            case 945:
              handler = 1070;
              r18 = r22;
              r22 = void 0;
              if (r21) { block = 978; continue; }
              step = H.next(r20); if (step) { r24 = step.value; } else { r20 = r24 = void 0; };
              r23 = r20;
              r23 = r23 === r2;
              r22 = void 0;
              r21 = r23;
              if (r23) { block = 978; continue; }
              r22 = r24;
              r21 = r23;
            case 978:
              handler = 1070;
              r17 = r22;
              if (r21) { block = 987; continue; }
              H.close(r20, false);
            case 987:
              handler = 1070;
              r20 = r19;
              if (r20 >= r4) { block = 1062; continue; }
              r20 = r17;
              if (!(typeof r20 === "string")) { block = 1057; continue; }
              r20 = r18;
              if (r20 === r16) { block = 1057; continue; }
              r20 = r18;
              r20 = r20.length;
              if (r20 > r7) { block = 1057; continue; }
              r21 = r18;
              r22 = r17;
              r20 = r22.slice;
              r20 = Reflect.apply(r20, r22, [r15, r13]);
              r8[r21] = r20;
              r20 = r19;
              r19 = r20 + r12;
              block = 900; continue;
            case 1057:
              handler = 1070;
              block = 900; continue;
            case 1062:
              handler = -1;
              r4 = r6;
              H.close(r4, false);
              block = 1077; continue;
            case 1070:
              handler = -1;
              r4 = caught;
              H.close(r6, true);
              throw r4;
            case 1077:
              handler = -1;
              r4 = r0;
              r4 = r4.body;
              r7 = void 0;
              if (!(typeof r4 === "string")) { block = 1103; continue; }
              r4 = r0;
              r7 = r4.body;
            case 1103:
              handler = -1;
              r4 = r0;
              r4 = r4.contentType;
              r6 = void 0;
              if (!(typeof r4 === "string")) { block = 1147; continue; }
              r4 = r0;
              r14 = r4.contentType;
              r13 = r14.slice;
              r12 = 128;
              r4 = 0;
              r6 = Reflect.apply(r13, r14, [r4, r12]);
            case 1147:
              handler = -1;
              r4 = {kind: "netFetch", id: null, url: null, method: null};
              r4.id = r11;
              r4.url = r10;
              r4.method = r9;
              r9 = H.globalValue("Object");
              r5 = r9.keys;
              r5 = Reflect.apply(r5, r9, [r8]);
              r9 = r5.length;
              r5 = 0;
              if (r9 === r5) { block = 1208; continue; }
              r5 = {headers: null};
              r5.headers = r8;
              block = 1210; continue;
            case 1208:
              handler = -1;
              r5 = {};
            case 1210:
              handler = -1;
              r27 = r4;
              r26 = r5;
              r5 = H.spread(r27, r26);
              if (r7 === r2) { block = 1236; continue; }
              r5 = {body: null};
              r5.body = r7;
              block = 1238; continue;
            case 1236:
              handler = -1;
              r5 = {};
            case 1238:
              handler = -1;
              r27 = r4;
              r26 = r5;
              r5 = H.spread(r27, r26);
              if (r6 === r2) { block = 1264; continue; }
              r5 = {contentType: null};
              r5.contentType = r6;
              block = 1266; continue;
            case 1264:
              handler = -1;
              r5 = {};
            case 1266:
              handler = -1;
              r27 = r4;
              r26 = r5;
              r5 = H.spread(r27, r26);
              return r4;
            case 1278:
              handler = -1;
              r4 = null;
              return r4;
            case 1282:
              handler = -1;
              r4 = r0;
              r5 = r4.id;
              r7 = r1[12];
              r6 = r4.id;
              r4 = 64;
              r4 = Reflect.apply(r7, r2, [r6, r4]);
              if (r5 === r2) { block = 1316; continue; }
              if (r4 === r2) { block = 1421; continue; }
            case 1316:
              handler = -1;
              r5 = r0;
              r6 = r5.style;
              r7 = "light";
              r5 = r7;
              if (!(typeof r6 === "string")) { block = 1375; continue; }
              r9 = r1[10];
              r8 = r9.includes;
              r6 = r0;
              r6 = r6.style;
              r6 = Reflect.apply(r8, r9, [r6]);
              r5 = r7;
              if (!r6) { block = 1375; continue; }
              r6 = r0;
              r5 = r6.style;
            case 1375:
              handler = -1;
              if (r4 === r2) { block = 1391; continue; }
              r6 = {id: null};
              r6.id = r4;
              block = 1393; continue;
            case 1391:
              handler = -1;
              r6 = {};
            case 1393:
              handler = -1;
              r4 = {kind: "hapticTap"};
              r27 = r4;
              r26 = r6;
              r6 = H.spread(r27, r26);
              H.own(r4, "style", r5);
              return r4;
            case 1421:
              handler = -1;
              r4 = null;
              return r4;
            case 1425:
              handler = -1;
              r5 = r1[12];
              r4 = r0;
              r6 = r4.id;
              r4 = 64;
              r9 = Reflect.apply(r5, r2, [r6, r4]);
              if (r9 === r2) { block = 1746; continue; }
              r4 = r0;
              r4 = r4.name;
              r8 = 200;
              r7 = Reflect.apply(r5, r2, [r4, r8]);
              r4 = null;
              if (!(r7 == r4)) { block = 1480; continue; }
              r7 = "download";
            case 1480:
              handler = -1;
              r6 = r7.split;
              r5 = new RegExp("[\\\\/]", "");
              r7 = Reflect.apply(r6, r7, [r5]);
              r6 = r7.filter;
              r5 = make28652(r2);
              r6 = Reflect.apply(r6, r7, [r5]);
              r5 = r6.pop;
              r10 = Reflect.apply(r5, r6, []);
              if (!(r10 == r4)) { block = 1537; continue; }
              r10 = "download";
            case 1537:
              handler = -1;
              r7 = r10.replace;
              r6 = "";
              r5 = new RegExp("^\\.+", "");
              r7 = Reflect.apply(r7, r10, [r5, r6]);
              r5 = r7.slice;
              r12 = 0;
              r8 = Reflect.apply(r5, r7, [r12, r8]);
              if (r8) { block = 1586; continue; }
              r8 = "download";
            case 1586:
              handler = -1;
              r5 = r0;
              r5 = r5.base64;
              if (!(typeof r5 === "string")) { block = 1612; continue; }
              r5 = r0;
              r6 = r5.base64;
            case 1612:
              handler = -1;
              r5 = r1[15];
              r5 = Reflect.apply(r5, r2, [r6]);
              if (!r5) { block = 1744; continue; }
              r5 = r1[14];
              r7 = Reflect.apply(r5, r2, [r6]);
              r5 = r1[6];
              if (r7 > r5) { block = 1744; continue; }
              r5 = r0;
              r5 = r5.mimeType;
              r7 = void 0;
              if (!(typeof r5 === "string")) { block = 1692; continue; }
              r5 = r0;
              r10 = r5.mimeType;
              r5 = r10.trim;
              r11 = Reflect.apply(r5, r10, []);
              r10 = r11.slice;
              r5 = 128;
              r7 = Reflect.apply(r10, r11, [r12, r5]);
            case 1692:
              handler = -1;
              r5 = {kind: "shareFile", id: null, name: null, base64: null};
              r5.id = r9;
              r5.name = r8;
              r5.base64 = r6;
              if (r7 === r2) { block = 1730; continue; }
              r6 = {mimeType: null};
              r6.mimeType = r7;
              block = 1732; continue;
            case 1730:
              handler = -1;
              r6 = {};
            case 1732:
              handler = -1;
              r27 = r5;
              r26 = r6;
              r6 = H.spread(r27, r26);
              return r5;
            case 1744:
              handler = -1;
              return r4;
            case 1746:
              handler = -1;
              r4 = null;
              return r4;
            case 1750:
              handler = -1;
              r6 = r1[12];
              r4 = r0;
              r5 = r4.id;
              r4 = 64;
              r5 = Reflect.apply(r6, r2, [r5, r4]);
              if (r5 === r2) { block = 1836; continue; }
              r4 = r0;
              r4 = r4.text;
              if (!(typeof r4 === "string")) { block = 1836; continue; }
              r4 = {kind: "clipboardWrite", id: null, text: null};
              r4.id = r5;
              r5 = r0;
              r8 = r5.text;
              r7 = r8.slice;
              r6 = r1[3];
              r5 = 0;
              r5 = Reflect.apply(r7, r8, [r5, r6]);
              r4.text = r5;
              return r4;
            case 1836:
              handler = -1;
              r4 = null;
              return r4;
            case 1840:
              handler = -1;
              r5 = r1[12];
              r4 = r0;
              r6 = r4.id;
              r4 = 64;
              r9 = Reflect.apply(r5, r2, [r6, r4]);
              if (r9 === r2) { block = 2161; continue; }
              r4 = r0;
              r4 = r4.name;
              r8 = 200;
              r7 = Reflect.apply(r5, r2, [r4, r8]);
              r4 = null;
              if (!(r7 == r4)) { block = 1895; continue; }
              r7 = "download";
            case 1895:
              handler = -1;
              r6 = r7.split;
              r5 = new RegExp("[\\\\/]", "");
              r7 = Reflect.apply(r6, r7, [r5]);
              r6 = r7.filter;
              r5 = make28651(r2);
              r6 = Reflect.apply(r6, r7, [r5]);
              r5 = r6.pop;
              r10 = Reflect.apply(r5, r6, []);
              if (!(r10 == r4)) { block = 1952; continue; }
              r10 = "download";
            case 1952:
              handler = -1;
              r7 = r10.replace;
              r5 = "";
              r6 = new RegExp("^\\.+", "");
              r7 = Reflect.apply(r7, r10, [r6, r5]);
              r6 = r7.slice;
              r12 = 0;
              r8 = Reflect.apply(r6, r7, [r12, r8]);
              if (r8) { block = 2001; continue; }
              r8 = "download";
            case 2001:
              handler = -1;
              r6 = r0;
              r7 = r6.base64;
              r6 = r5;
              if (!(typeof r7 === "string")) { block = 2030; continue; }
              r7 = r0;
              r6 = r7.base64;
            case 2030:
              handler = -1;
              if (r6 === r5) { block = 2159; continue; }
              r5 = r1[14];
              r7 = Reflect.apply(r5, r2, [r6]);
              r5 = r1[6];
              if (r7 > r5) { block = 2157; continue; }
              r5 = r0;
              r5 = r5.mimeType;
              r7 = void 0;
              if (!(typeof r5 === "string")) { block = 2105; continue; }
              r5 = r0;
              r10 = r5.mimeType;
              r5 = r10.trim;
              r11 = Reflect.apply(r5, r10, []);
              r10 = r11.slice;
              r5 = 128;
              r7 = Reflect.apply(r10, r11, [r12, r5]);
            case 2105:
              handler = -1;
              r5 = {kind: "saveFile", id: null, name: null, base64: null};
              r5.id = r9;
              r5.name = r8;
              r5.base64 = r6;
              if (r7 === r2) { block = 2143; continue; }
              r6 = {mimeType: null};
              r6.mimeType = r7;
              block = 2145; continue;
            case 2143:
              handler = -1;
              r6 = {};
            case 2145:
              handler = -1;
              r27 = r5;
              r26 = r6;
              r6 = H.spread(r27, r26);
              return r5;
            case 2157:
              handler = -1;
              return r4;
            case 2159:
              handler = -1;
              return r4;
            case 2161:
              handler = -1;
              r4 = null;
              return r4;
            case 2165:
              handler = -1;
              r6 = r1[12];
              r4 = r0;
              r5 = r4.id;
              r4 = 64;
              r7 = Reflect.apply(r6, r2, [r5, r4]);
              if (r7 === r2) { block = 2334; continue; }
              r4 = r0;
              r4 = r4.accept;
              r5 = "";
              r6 = r5;
              if (!(typeof r4 === "string")) { block = 2251; continue; }
              r4 = r0;
              r8 = r4.accept;
              r4 = r8.trim;
              r10 = Reflect.apply(r4, r8, []);
              r9 = r10.slice;
              r8 = 128;
              r4 = 0;
              r6 = Reflect.apply(r9, r10, [r4, r8]);
            case 2251:
              handler = -1;
              r4 = {kind: "pickFile", id: null};
              r4.id = r7;
              r7 = r0;
              r8 = r7.multiple;
              r7 = true;
              if (r8 === r7) { block = 2284; continue; }
              r7 = {};
              block = 2294; continue;
            case 2284:
              handler = -1;
              r7 = {multiple: true};
            case 2294:
              handler = -1;
              r27 = r4;
              r26 = r7;
              r7 = H.spread(r27, r26);
              if (r6 === r5) { block = 2320; continue; }
              r5 = {accept: null};
              r5.accept = r6;
              block = 2322; continue;
            case 2320:
              handler = -1;
              r5 = {};
            case 2322:
              handler = -1;
              r27 = r4;
              r26 = r5;
              r5 = H.spread(r27, r26);
              return r4;
            case 2334:
              handler = -1;
              r4 = null;
              return r4;
            case 2338:
              handler = -1;
              r6 = r1[12];
              r4 = r0;
              r7 = r4.id;
              r5 = 96;
              r10 = Reflect.apply(r6, r2, [r7, r5]);
              r5 = r4.service;
              r4 = 64;
              r9 = Reflect.apply(r6, r2, [r5, r4]);
              if (r10 === r2) { block = 2761; continue; }
              if (r9 === r2) { block = 2761; continue; }
              r5 = new RegExp("^[A-Za-z0-9._-]{1,64}$", "");
              r4 = r5.test;
              r4 = Reflect.apply(r4, r5, [r9]);
              if (!r4) { block = 2761; continue; }
              r4 = r0;
              r5 = r4.path;
              r4 = "";
              r8 = r4;
              if (!(typeof r5 === "string")) { block = 2458; continue; }
              r5 = r0;
              r6 = r5.path;
              r5 = r6.trim;
              r8 = Reflect.apply(r5, r6, []);
            case 2458:
              handler = -1;
              if (r8 === r4) { block = 2757; continue; }
              r5 = r8.startsWith;
              r4 = "/";
              r4 = Reflect.apply(r5, r8, [r4]);
              if (!r4) { block = 2757; continue; }
              r5 = r8.startsWith;
              r4 = "//";
              r4 = Reflect.apply(r5, r8, [r4]);
              if (r4) { block = 2757; continue; }
              r5 = r8.length;
              r4 = 4096;
              if (r5 > r4) { block = 2757; continue; }
              r4 = r0;
              r4 = r4.method;
              r5 = "GET";
              if (!(typeof r4 === "string")) { block = 2572; continue; }
              r4 = r0;
              r6 = r4.method;
              r4 = r6.trim;
              r6 = Reflect.apply(r4, r6, []);
              r4 = r6.toUpperCase;
              r5 = Reflect.apply(r4, r6, []);
            case 2572:
              handler = -1;
              r6 = new RegExp("^[A-Z]{1,8}$", "");
              r4 = r6.test;
              r4 = Reflect.apply(r4, r6, [r5]);
              if (r4) { block = 2603; continue; }
              r4 = null;
              return r4;
            case 2603:
              handler = -1;
              r4 = r0;
              r4 = r4.body;
              r7 = void 0;
              if (!(typeof r4 === "string")) { block = 2629; continue; }
              r4 = r0;
              r7 = r4.body;
            case 2629:
              handler = -1;
              r4 = r0;
              r4 = r4.contentType;
              r6 = void 0;
              if (!(typeof r4 === "string")) { block = 2673; continue; }
              r4 = r0;
              r13 = r4.contentType;
              r12 = r13.slice;
              r11 = 128;
              r4 = 0;
              r6 = Reflect.apply(r12, r13, [r4, r11]);
            case 2673:
              handler = -1;
              r4 = {kind: "fetch", id: null, service: null, path: null, method: null};
              r4.id = r10;
              r4.service = r9;
              r4.path = r8;
              r4.method = r5;
              if (r7 === r2) { block = 2715; continue; }
              r5 = {body: null};
              r5.body = r7;
              block = 2717; continue;
            case 2715:
              handler = -1;
              r5 = {};
            case 2717:
              handler = -1;
              r27 = r4;
              r26 = r5;
              r5 = H.spread(r27, r26);
              if (r6 === r2) { block = 2743; continue; }
              r5 = {contentType: null};
              r5.contentType = r6;
              block = 2745; continue;
            case 2743:
              handler = -1;
              r5 = {};
            case 2745:
              handler = -1;
              r27 = r4;
              r26 = r5;
              r5 = H.spread(r27, r26);
              return r4;
            case 2757:
              handler = -1;
              r4 = null;
              return r4;
            case 2761:
              handler = -1;
              r4 = null;
              return r4;
            case 2765:
              handler = -1;
              r7 = r1[12];
              r4 = r0;
              r6 = r4.id;
              r5 = 64;
              r6 = Reflect.apply(r7, r2, [r6, r5]);
              r4 = r4.action;
              r5 = Reflect.apply(r7, r2, [r4, r5]);
              if (r6 === r2) { block = 2898; continue; }
              if (r5 === r2) { block = 2898; continue; }
              r7 = new RegExp("^[A-Za-z0-9._-]{1,64}$", "");
              r4 = r7.test;
              r4 = Reflect.apply(r4, r7, [r5]);
              if (!r4) { block = 2898; continue; }
              r4 = {kind: "action", id: null, action: null};
              r4.id = r6;
              r4.action = r5;
              r5 = r0;
              r5 = r5.params;
              if (r5 === r2) { block = 2884; continue; }
              r5 = {params: null};
              r6 = r0;
              r6 = r6.params;
              r5.params = r6;
              block = 2886; continue;
            case 2884:
              handler = -1;
              r5 = {};
            case 2886:
              handler = -1;
              r27 = r4;
              r26 = r5;
              r5 = H.spread(r27, r26);
              return r4;
            case 2898:
              handler = -1;
              r4 = null;
              return r4;
            case 2902:
              handler = -1;
              r6 = r1[12];
              r4 = r0;
              r5 = r4.id;
              r4 = 64;
              r5 = Reflect.apply(r6, r2, [r5, r4]);
              if (r5 === r2) { block = 2960; continue; }
              r4 = r0;
              r6 = r4.what;
              r4 = "content";
              if (!(r6 === r4)) { block = 2960; continue; }
              r4 = {kind: "request", id: null, what: "content"};
              r4.id = r5;
              return r4;
            case 2960:
              handler = -1;
              r4 = null;
              return r4;
            case 2964:
              handler = -1;
              r4 = {kind: "dock", content: null};
              r6 = r1[0];
              r5 = r1[1];
              r5 = r5[1];
              r5 = Reflect.apply(r6, r2, [r5]);
              r6 = r5.normalizeDockContent;
              r5 = r0;
              r5 = r5.content;
              r5 = Reflect.apply(r6, r2, [r5]);
              r4.content = r5;
              return r4;
            case 3016:
              handler = -1;
              r6 = r1[12];
              r5 = r0;
              r4 = r5.title;
              r4 = Reflect.apply(r6, r2, [r4]);
              r5 = r5.detail;
              r6 = Reflect.apply(r6, r2, [r5]);
              r5 = r4 === r2;
              if (!r5) { block = 3054; continue; }
              if (r6 === r2) { block = 3121; continue; }
            case 3054:
              handler = -1;
              if (r5) { block = 3069; continue; }
              r5 = {title: null};
              r5.title = r4;
              block = 3071; continue;
            case 3069:
              handler = -1;
              r5 = {};
            case 3071:
              handler = -1;
              r4 = {kind: "card"};
              r27 = r4;
              r26 = r5;
              r5 = H.spread(r27, r26);
              if (r6 === r2) { block = 3107; continue; }
              r5 = {detail: null};
              r5.detail = r6;
              block = 3109; continue;
            case 3107:
              handler = -1;
              r5 = {};
            case 3109:
              handler = -1;
              r27 = r4;
              r26 = r5;
              r5 = H.spread(r27, r26);
              return r4;
            case 3121:
              handler = -1;
              r4 = null;
              return r4;
            case 3125:
              handler = -1;
              r4 = r0;
              r4 = r4.swipe;
              if (r4 === r2) { block = 3172; continue; }
              r4 = r0;
              r5 = r4.swipe;
              r4 = "on";
              if (r5 === r4) { block = 3172; continue; }
              r4 = r0;
              r5 = r4.swipe;
              r4 = "off";
              if (!(r5 === r4)) { block = 3222; continue; }
            case 3172:
              handler = -1;
              r4 = r0;
              r4 = r4.swipe;
              if (r4 === r2) { block = 3210; continue; }
              r4 = {kind: "page", swipe: null};
              r5 = r0;
              r5 = r5.swipe;
              r4.swipe = r5;
              block = 3220; continue;
            case 3210:
              handler = -1;
              r4 = {kind: "page"};
            case 3220:
              handler = -1;
              return r4;
            case 3222:
              handler = -1;
              r4 = null;
              return r4;
            case 3226:
              handler = -1;
              r6 = r1[12];
              r4 = r0;
              r5 = r4.url;
              r4 = 2000;
              r6 = Reflect.apply(r6, r2, [r5, r4]);
              r4 = null;
              if (r6 === r2) { block = 3273; continue; }
              r5 = {kind: "url", url: null};
              r5.url = r6;
              r4 = r5;
            case 3273:
              handler = -1;
              return r4;
            case 3275:
              handler = -1;
              r4 = {kind: "close"};
              return r4;
            case 3287:
              handler = -1;
              r4 = r1[12];
              r1 = r0.message;
              r0 = 500;
              r1 = Reflect.apply(r4, r2, [r1, r0]);
              r0 = null;
              if (!(r1 == r0)) { block = 3323; continue; }
              r0 = "err.ext.noReason";
              r1 = Reflect.apply(r3, r2, [r0]);
            case 3323:
              handler = -1;
              r0 = {kind: "error", message: null};
              r0.message = r1;
              return r0;
            case 3339:
              handler = -1;
              r0 = {kind: "ready"};
              return r0;
            case 3351:
              handler = -1;
              r0 = null;
              return r0;
            case 3355:
              handler = -1;
              r0 = null;
              return r0;
            case 3359:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 3365:
              handler = -1;
              r0 = null;
              return r0;
            case 3369:
              handler = -1;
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

  // F18069 · bootstrapScript
  function make18069(env) {
    return H.capture(function bootstrapScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      r7 = env;
      r6 = arg1;
      r10 = {protocolVersion: null, slug: null, versionName: null, capabilities: null, content: null, hostData: null, device: null, env: null, theme: null};
      r5 = r7[2];
      r10.protocolVersion = r5;
      r5 = r6.slug;
      r10.slug = r5;
      r5 = r6.versionName;
      r10.versionName = r5;
      r27 = r6.capabilities;
      r5 = [];
      r0 = 0;
      r28 = r5;
      r26 = 0;
      r1 = H.append(r28, r27, r26);
      r10.capabilities = r5;
      r5 = r6.content;
      r2 = null;
      if (!(!(r5 == r2))) {
        r5 = null;
      }
      r10.content = r5;
      r5 = r6.hostData;
      if (!(!(r5 == r2))) {
        r5 = null;
      }
      r10.hostData = r5;
      r8 = r6.device;
      r5 = null;
      if (r8) {
        r8 = {deviceId: null, name: null};
        r9 = r6.device;
        r9 = r9.deviceId;
        r8.deviceId = r9;
        r9 = r6.device;
        r9 = r9.name;
        if (!(!(r9 == r2))) {
          r9 = null;
        }
        r8.name = r9;
        r5 = r8;
      }
      r10.device = r5;
      r5 = r6.env;
      r3 = r5 == r2;
      r4 = void 0;
      r8 = void 0;
      if (!(r3)) {
        r8 = r5.hasDevice;
      }
      r5 = {hasDevice: null, conversationId: null, deviceId: null};
      r3 = true;
      r3 = r8 === r3;
      r5.hasDevice = r3;
      r9 = r6.env;
      r3 = r9 == r2;
      r8 = void 0;
      if (!(r3)) {
        r8 = r9.conversationId;
      }
      if (!(!(r8 == r2))) {
        r8 = null;
      }
      r5.conversationId = r8;
      r9 = r6.env;
      r3 = r9 == r2;
      r8 = void 0;
      if (!(r3)) {
        r8 = r9.deviceId;
      }
      if (!(!(r8 == r2))) {
        r11 = r6.device;
        r3 = r11 == r2;
        r9 = void 0;
        if (!(r3)) {
          r9 = r11.deviceId;
        }
        r8 = r9;
      }
      if (!(!(r8 == r2))) {
        r8 = null;
      }
      r5.deviceId = r8;
      r10.env = r5;
      r8 = r6.theme;
      r5 = null;
      if (r8) {
        r8 = {};
        r27 = r6.theme;
        r28 = r8;
        r9 = H.spread(r28, r27);
        r5 = r8;
      }
      r10.theme = r5;
      r5 = globalThis;
      r9 = H.globalValue("JSON");
      r8 = r9.stringify;
      r16 = Reflect.apply(r8, r9, [r10]);
      r9 = r6.topInset;
      if (!(!(r9 == r2))) {
        r9 = 0;
      }
      if (!(!(r9 === r4))) {
        r9 = 0;
      }
      r10 = H.globalValue("Number");
      r8 = r10.isFinite;
      r8 = Reflect.apply(r8, r10, [r9]);
      r10 = r9;
      r11 = 0;
      if (r8) {
        r2 = r10 > r0;
        r11 = 0;
        if (r2) {
          r9 = H.globalValue("Math");
          r8 = r9.round;
          r11 = Reflect.apply(r8, r9, [r10]);
        }
      }
      r8 = H.globalValue("HermesInternal");
      r10 = r8.concat;
      r9 = "px');\n    if (!root.style.getPropertyValue('--dsh-safe-left')) root.style.setProperty('--dsh-safe-left', 'env(safe-area-inset-left, 0px)');\n    if (!root.style.getPropertyValue('--dsh-safe-right')) root.style.setProperty('--dsh-safe-right', 'env(safe-area-inset-right, 0px)');\n    if (!root.style.getPropertyValue('--dsh-safe-bottom')) root.style.setProperty('--dsh-safe-bottom', 'env(safe-area-inset-bottom, 0px)');\n  } catch (error) { /* 页面自己写坏了样式不关这一层 */ }\n})();\ntrue;";
      r8 = "\n(function () {\n  try {\n    var root = document.documentElement;\n    if (!root) return;\n    // 只在页面还没自己定过时才写：作者显式设了自己那份，按他的来。\n    if (!root.style.getPropertyValue('--dsh-safe-top')) root.style.setProperty('--dsh-safe-top', '";
      r15 = Reflect.apply(r10, r8, [r11, r9]);
      r8 = r6.theme;
      r14 = "";
      if (r8) {
        r8 = r7[0];
        r7 = r7[1];
        r7 = r7[2];
        r7 = Reflect.apply(r8, r4, [r7]);
        r7 = r7.shellThemeScript;
        r6 = r6.theme;
        r14 = Reflect.apply(r7, r4, [r6]);
      }
      r5 = H.globalValue("HermesInternal");
      r13 = r5.concat;
      r17 = "\ntrue;";
      r18 = H.text[51];
      r10 = "\n";
      r20 = H.text[52];
      r21 = "\nwindow.__dshReply = function (id, ok, payload) {\n  try {\n    var detail = { id: id, ok: ok === true, payload: payload === undefined ? null : payload };\n    if (typeof window.dispatchEvent === 'function' && typeof window.CustomEvent === 'function') {\n      window.dispatchEvent(new window.CustomEvent('dsh-extension-reply', { detail: detail }));\n    }\n  } catch (error) { /* 页面自己没接住就算了，别把注入脚本弄崩 */ }\n};\n";
      r24 = "\n(function () {\n  try {\n    if (window.__dshUrlWatched) return;\n    window.__dshUrlWatched = true;\n    var last = '';\n    function report() {\n      try {\n        var url = String(window.location.href || '');\n        if (url === last) return;\n        last = url;\n        if (window.ReactNativeWebView && typeof window.ReactNativeWebView.postMessage === 'function') {\n          window.ReactNativeWebView.postMessage(JSON.stringify({ kind: 'url', url: url }));\n        }\n      } catch (error) { /* 报不出去也不能让页面挂掉 */ }\n    }\n    var wrap = function (name) {\n      var original = history[name];\n      if (typeof original !== 'function') return;\n      history[name] = function () {\n        var result = original.apply(this, arguments);\n        report();\n        return result;\n      };\n    };\n    wrap('pushState');\n    wrap('replaceState');\n    window.addEventListener('popstate', report);\n    window.addEventListener('hashchange', report);\n    // 首帧也报一次：页面可能一进来就停在子路由上（直接打开某个画布）。\n    report();\n  } catch (error) { /* 同上 */ }\n})();\ntrue;";
      r27 = ";\n";
      r29 = "\nwindow.__DSH_EXTENSION__ = ";
      r28 = r16;
      r26 = r15;
      r25 = r10;
      r23 = r10;
      r22 = r14;
      r19 = r10;
      r5 = Reflect.apply(r13, r29, [r28, r27, r26, r25, r24, r23, r22, r21, r20, r19, r18, r17]);
      return r5;
    }, env);
  }

  // F18070 · dataReplyScripts
  function make18070(env) {
    return H.capture(function dataReplyScripts(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg3;
            r5 = globalThis;
            r7 = H.globalValue("Number");
            r4 = r6.status;
            r3 = void 0;
            r14 = Reflect.apply(r7, r3, [r4]);
            if (r14) { block = 28; continue; }
            r14 = 0;
          case 28:
            r9 = H.globalValue("JSON");
            r8 = r9.stringify;
            r7 = r6.headers;
            r3 = null;
            if (!(r7 == r3)) { block = 52; continue; }
            r7 = {};
          case 52:
            r10 = arg1;
            r4 = arg2;
            r8 = Reflect.apply(r8, r9, [r7]);
            r9 = H.globalValue("JSON");
            r7 = r9.stringify;
            r13 = Reflect.apply(r7, r9, [r10]);
            r12 = "false";
            if (!r4) { block = 92; continue; }
            r12 = "true";
          case 92:
            r7 = H.globalValue("JSON");
            r4 = r7.stringify;
            r17 = Reflect.apply(r4, r7, [r8]);
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r9 = "); true;";
            r11 = ", ";
            r24 = "window.__dshDataBegin && window.__dshDataBegin(";
            r23 = r13;
            r22 = r11;
            r21 = r12;
            r20 = r11;
            r19 = r14;
            r18 = r11;
            r16 = r9;
            r7 = Reflect.apply(r7, r24, [r23, r22, r21, r20, r19, r18, r17, r16]);
            r4 = [];
            r4[0] = r7;
            r7 = r6.body;
            r8 = "";
            if (!(typeof r7 === "string")) { block = 190; continue; }
            r8 = r6.body;
          case 190:
            r6 = r8.length;
            r0 = 0;
            r3 = r0 < r6;
            r2 = 32768;
            r7 = "window.__dshDataChunk && window.__dshDataChunk(";
            if (!r3) { block = 312; continue; }
          case 216:
            r6 = r8.slice;
            r1 = r0 + r2;
            r15 = Reflect.apply(r6, r8, [r0, r1]);
            r12 = r4.push;
            r13 = H.globalValue("JSON");
            r6 = r13.stringify;
            r14 = Reflect.apply(r6, r13, [r10]);
            r13 = H.globalValue("JSON");
            r6 = r13.stringify;
            r21 = Reflect.apply(r6, r13, [r15]);
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r24 = r7;
            r23 = r14;
            r22 = r11;
            r20 = r9;
            r6 = Reflect.apply(r6, r24, [r23, r22, r21, r20]);
            r6 = Reflect.apply(r12, r4, [r6]);
            r6 = r8.length;
            r0 = r1;
            if (r0 < r6) { block = 216; continue; }
          case 312:
            r6 = r4.push;
            r8 = H.globalValue("JSON");
            r7 = r8.stringify;
            r8 = Reflect.apply(r7, r8, [r10]);
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "window.__dshDataEnd && window.__dshDataEnd(";
            r5 = Reflect.apply(r7, r5, [r8, r9]);
            r5 = Reflect.apply(r6, r4, [r5]);
            return r4;
        }
      }
    }, env);
  }

  // F18071 · pickReplyScripts
  function make18071(env) {
    return H.capture(function pickReplyScripts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r1 = globalThis;
              r2 = H.globalValue("JSON");
              r0 = r2.stringify;
              r3 = Reflect.apply(r0, r2, [r6]);
              r0 = H.globalValue("HermesInternal");
              r2 = r0.concat;
              r5 = "); true;";
              r0 = "window.__dshPickBegin && window.__dshPickBegin(";
              r2 = Reflect.apply(r2, r0, [r3, r5]);
              r0 = [];
              r0[0] = r2;
              r8 = arg2;
              r3 = H.begin(r8);
              r7 = ", ";
              r4 = "window.__dshPickFile && window.__dshPickFile(";
              r2 = void 0;
            case 76:
              handler = -1;
              r9 = r8;
              step = H.next(r3); if (step) { r15 = step.value; } else { r3 = r15 = void 0; };
              r9 = r3;
              if (r9 === r2) { block = 184; continue; }
              handler = 177;
              r10 = r0.push;
              r11 = H.globalValue("JSON");
              r9 = r11.stringify;
              r12 = Reflect.apply(r9, r11, [r6]);
              r13 = H.globalValue("JSON");
              r11 = r13.stringify;
              r14 = H.globalValue("JSON");
              r9 = r14.stringify;
              r9 = Reflect.apply(r9, r14, [r15]);
              r17 = Reflect.apply(r11, r13, [r9]);
              r9 = H.globalValue("HermesInternal");
              r9 = r9.concat;
              r20 = r4;
              r19 = r12;
              r18 = r7;
              r16 = r5;
              r9 = Reflect.apply(r9, r20, [r19, r18, r17, r16]);
              r9 = Reflect.apply(r10, r0, [r9]);
              block = 76; continue;
            case 177:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 184:
              handler = -1;
              r2 = r0.push;
              r4 = H.globalValue("JSON");
              r3 = r4.stringify;
              r4 = Reflect.apply(r3, r4, [r6]);
              r1 = H.globalValue("HermesInternal");
              r3 = r1.concat;
              r1 = "window.__dshPickEnd && window.__dshPickEnd(";
              r1 = Reflect.apply(r3, r1, [r4, r5]);
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F18072 · pickFailScript
  function make18072(env) {
    return H.capture(function pickFailScript(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arg3;
      r1 = globalThis;
      r5 = H.globalValue("JSON");
      r3 = r5.stringify;
      r2 = arg1;
      r7 = Reflect.apply(r3, r5, [r2]);
      r5 = H.globalValue("JSON");
      r3 = r5.stringify;
      r2 = arg2;
      r6 = Reflect.apply(r3, r5, [r2]);
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r9 = Reflect.apply(r2, r3, [r4]);
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r8 = "); true;";
      r2 = ", ";
      r14 = "window.__dshPickFailed && window.__dshPickFailed(";
      r13 = r7;
      r12 = r2;
      r11 = r6;
      r10 = r2;
      r1 = Reflect.apply(r4, r14, [r13, r12, r11, r10, r9, r8]);
      return r1;
    }, env);
  }

  // F18073 · staysInsidePage
  function make18073(env) {
    return H.capture(function staysInsidePage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = arg1;
      if (!(!(typeof r7 === "string"))) {
        r4 = "";
        if (!(r7 === r4)) {
          r6 = r7.startsWith;
          r5 = "about:";
          r5 = Reflect.apply(r6, r7, [r5]);
          if (!(r5)) {
            r5 = arg2;
            r8 = r5.kind;
            r6 = "file";
            if (!(r8 === r6)) {
              r8 = r5.origin;
              r5 = r8.endsWith;
              r9 = "/";
              r6 = Reflect.apply(r5, r8, [r9]);
              r5 = r8;
              if (r6) {
                r6 = r8.slice;
                r0 = -1;
                r1 = 0;
                r5 = Reflect.apply(r6, r8, [r1, r0]);
              }
              if (!(r7 === r5)) {
                r6 = globalThis;
                r8 = H.globalValue("HermesInternal");
                r8 = r8.concat;
                r8 = Reflect.apply(r8, r4, [r5, r9]);
                if (!(r7 === r8)) {
                  r8 = r7.startsWith;
                  r6 = H.globalValue("HermesInternal");
                  r6 = r6.concat;
                  r6 = Reflect.apply(r6, r4, [r5, r9]);
                  r6 = Reflect.apply(r8, r7, [r6]);
                  if (!(r6)) {
                    r2 = false;
                    return r2;
                  }
                  r6 = r7.slice;
                  r5 = r5.length;
                  r6 = Reflect.apply(r6, r7, [r5]);
                  r2 = r6 !== r4;
                  if (r2) {
                    r5 = r6.startsWith;
                    r4 = "//";
                    r4 = Reflect.apply(r5, r6, [r4]);
                    r2 = !r4;
                  }
                  return r2;
                }
              }
              r2 = true;
              return r2;
            }
            r5 = new RegExp("^(data|blob):", "i");
            r4 = r5.test;
            r4 = Reflect.apply(r4, r5, [r7]);
            if (!(r4)) {
              r5 = new RegExp("^[a-z][a-z0-9+.-]*:", "i");
              r4 = r5.test;
              r5 = Reflect.apply(r4, r5, [r7]);
              r4 = !r5;
              if (r5) {
                r6 = r7.startsWith;
                r5 = "file:";
                r4 = Reflect.apply(r6, r7, [r5]);
              }
              return r4;
            }
            r2 = true;
            return r2;
          }
          r2 = true;
          return r2;
        }
      }
      r2 = false;
      return r2;
    }, env);
  }

  // F18074 · deviceNameScript
  function make18074(env) {
    return H.capture(function deviceNameScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = globalThis;
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r1 = arg1;
      r3 = Reflect.apply(r2, r3, [r1]);
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = "; } catch (e) {} true;";
      r0 = "try { var d = window.__DSH_EXTENSION__ && window.__DSH_EXTENSION__.device; if (d) d.name = ";
      r0 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F18075 · replyScript
  function make18075(env) {
    return H.capture(function replyScript(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = globalThis;
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r2 = arg1;
      r7 = Reflect.apply(r3, r4, [r2]);
      r6 = "false";
      r2 = arg2;
      if (r2) {
        r6 = "true";
      }
      r4 = arg3;
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = null;
      }
      r9 = Reflect.apply(r2, r3, [r4]);
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r8 = "); true;";
      r2 = ", ";
      r14 = "window.__dshReply && window.__dshReply(";
      r13 = r7;
      r12 = r2;
      r11 = r6;
      r10 = r2;
      r1 = Reflect.apply(r4, r14, [r13, r12, r11, r10, r9, r8]);
      return r1;
    }, env);
  }

  // F18076 · netReplyScripts
  function make18076(env) {
    return H.capture(function netReplyScripts(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r6 = arg3;
            r5 = globalThis;
            r4 = arg2;
            if (r4) { block = 114; continue; }
            r7 = H.globalValue("JSON");
            r4 = r7.stringify;
            r12 = Reflect.apply(r4, r7, [r10]);
            r8 = H.globalValue("JSON");
            r7 = r8.stringify;
            r9 = r6.body;
            r4 = r9.slice;
            r0 = 300;
            r2 = 0;
            r4 = Reflect.apply(r4, r9, [r2, r0]);
            r19 = Reflect.apply(r7, r8, [r4]);
            r4 = H.globalValue("HermesInternal");
            r9 = r4.concat;
            r18 = "); true;";
            r20 = ", ";
            r22 = "window.__dshNetFail && window.__dshNetFail(";
            r21 = r12;
            r7 = Reflect.apply(r9, r22, [r21, r20, r19, r18]);
            r4 = [];
            r4[0] = r7;
            return r4;
          case 114:
            r7 = H.globalValue("Number");
            r4 = r6.status;
            r3 = void 0;
            r13 = Reflect.apply(r7, r3, [r4]);
            if (r13) { block = 137; continue; }
            r13 = 0;
          case 137:
            r8 = H.globalValue("JSON");
            r7 = r8.stringify;
            r4 = r6.headers;
            r3 = null;
            if (!(r4 == r3)) { block = 161; continue; }
            r4 = {};
          case 161:
            r8 = Reflect.apply(r7, r8, [r4]);
            r7 = H.globalValue("JSON");
            r4 = r7.stringify;
            r12 = Reflect.apply(r4, r7, [r10]);
            r7 = H.globalValue("JSON");
            r4 = r7.stringify;
            r17 = Reflect.apply(r4, r7, [r8]);
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r9 = "); true;";
            r11 = ", ";
            r22 = "window.__dshNetBegin && window.__dshNetBegin(";
            r21 = r12;
            r20 = r11;
            r19 = r13;
            r18 = r11;
            r16 = r9;
            r7 = Reflect.apply(r7, r22, [r21, r20, r19, r18, r17, r16]);
            r4 = [];
            r4[0] = r7;
            r7 = r6.body;
            r8 = "";
            if (!(typeof r7 === "string")) { block = 274; continue; }
            r8 = r6.body;
          case 274:
            r6 = r8.length;
            r0 = 0;
            r3 = r0 < r6;
            r2 = 32768;
            r7 = "window.__dshNetChunk && window.__dshNetChunk(";
            if (!r3) { block = 396; continue; }
          case 300:
            r6 = r8.slice;
            r1 = r0 + r2;
            r15 = Reflect.apply(r6, r8, [r0, r1]);
            r12 = r4.push;
            r13 = H.globalValue("JSON");
            r6 = r13.stringify;
            r14 = Reflect.apply(r6, r13, [r10]);
            r13 = H.globalValue("JSON");
            r6 = r13.stringify;
            r19 = Reflect.apply(r6, r13, [r15]);
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r22 = r7;
            r21 = r14;
            r20 = r11;
            r18 = r9;
            r6 = Reflect.apply(r6, r22, [r21, r20, r19, r18]);
            r6 = Reflect.apply(r12, r4, [r6]);
            r6 = r8.length;
            r0 = r1;
            if (r0 < r6) { block = 300; continue; }
          case 396:
            r6 = r4.push;
            r8 = H.globalValue("JSON");
            r7 = r8.stringify;
            r8 = Reflect.apply(r7, r8, [r10]);
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "window.__dshNetEnd && window.__dshNetEnd(";
            r5 = Reflect.apply(r7, r5, [r8, r9]);
            r5 = Reflect.apply(r6, r4, [r5]);
            return r4;
        }
      }
    }, env);
  }

  // F18077 · cardStateBody
  function make18077(env) {
    return H.capture(function cardStateBody(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = {sessionId: null, cardId: null, extension: null};
      r3 = r2.sessionId;
      r1.sessionId = r3;
      r3 = r2.cardId;
      r1.cardId = r3;
      r3 = r2.extension;
      r1.extension = r3;
      r3 = r2.title;
      r0 = void 0;
      if (!(r3 === r0)) {
        r3 = r2.title;
        r1.title = r3;
      }
      r3 = r2.detail;
      if (!(r3 === r0)) {
        r2 = r2.detail;
        r1.detail = r2;
      }
      return r1;
    }, env);
  }

  // F18078 · explainPageMessage
  function make18078(env) {
    return H.capture(function explainPageMessage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r1 = void 0;
              r3 = void 0;
              if (!(typeof r2 === "string")) { block = 226; continue; }
              r0 = env;
              r5 = r2.length;
              r4 = r0[7];
              if (r5 > r4) { block = 214; continue; }
              handler = 200;
              r4 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.parse;
              r3 = Reflect.apply(r4, r5, [r2]);
              handler = -1;
              r5 = r0[11];
              r4 = r3;
              r4 = Reflect.apply(r5, r1, [r4]);
              if (r4) { block = 79; continue; }
              r4 = {ok: false, reason: "not-json"};
              return r4;
            case 79:
              handler = -1;
              r4 = r3;
              r5 = r4.kind;
              if (!(typeof r5 === "string")) { block = 188; continue; }
              r6 = r0[19];
              r4 = r6.includes;
              r4 = Reflect.apply(r4, r6, [r5]);
              if (!r4) { block = 188; continue; }
              r4 = r0[13];
              r3 = r3.op;
              r3 = Reflect.apply(r4, r1, [r2, r5, r3]);
              if (r3) { block = 176; continue; }
              r0 = r0[16];
              r1 = Reflect.apply(r0, r1, [r2]);
              r0 = null;
              if (r1 === r0) { block = 164; continue; }
              r0 = {ok: true, kind: null};
              r1 = r1.kind;
              r0.kind = r1;
              return r0;
            case 164:
              handler = -1;
              r0 = {ok: false, reason: "bad-fields"};
              return r0;
            case 176:
              handler = -1;
              r0 = {ok: false, reason: "oversize"};
              return r0;
            case 188:
              handler = -1;
              r0 = {ok: false, reason: "unknown-kind"};
              return r0;
            case 200:
              handler = -1;
              r0 = caught;
              r0 = {ok: false, reason: "not-json"};
              return r0;
            case 214:
              handler = -1;
              r0 = {ok: false, reason: "oversize"};
              return r0;
            case 226:
              handler = -1;
              r0 = {ok: false, reason: "not-json"};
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

  // F18079 · droppedMessageOf
  function make18079(env) {
    return H.capture(function droppedMessageOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r4 = void 0;
              r0 = void 0;
              if (!(typeof r5 === "string")) { block = 196; continue; }
              r1 = env;
              r3 = r5.length;
              r2 = r1[8];
              if (r3 > r2) { block = 192; continue; }
              handler = 186;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r0 = Reflect.apply(r2, r3, [r5]);
              handler = -1;
              r3 = r1[11];
              r2 = r0;
              r2 = Reflect.apply(r3, r4, [r2]);
              if (r2) { block = 71; continue; }
              r2 = null;
              return r2;
            case 71:
              handler = -1;
              r2 = r0;
              r3 = r2.kind;
              if (!(typeof r3 === "string")) { block = 182; continue; }
              r2 = r1[19];
              r1 = r2.includes;
              r1 = Reflect.apply(r1, r2, [r3]);
              if (!r1) { block = 182; continue; }
              r1 = r0;
              r4 = r1.id;
              r1 = "";
              r2 = r1;
              if (!(typeof r4 === "string")) { block = 157; continue; }
              r4 = r0.id;
              r0 = r4.trim;
              r6 = Reflect.apply(r0, r4, []);
              r5 = r6.slice;
              r4 = 96;
              r0 = 0;
              r2 = Reflect.apply(r5, r6, [r0, r4]);
            case 157:
              handler = -1;
              r0 = null;
              if (r2 === r1) { block = 180; continue; }
              r1 = {kind: null, id: null};
              r1.kind = r3;
              r1.id = r2;
              r0 = r1;
            case 180:
              handler = -1;
              return r0;
            case 182:
              handler = -1;
              r0 = null;
              return r0;
            case 186:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 192:
              handler = -1;
              r0 = null;
              return r0;
            case 196:
              handler = -1;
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

  // F18080 · dropReplyScripts
  function make18080(env) {
    return H.capture(function dropReplyScripts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r4 = env;
      r3 = r4[20];
      r1 = void 0;
      r2 = arg1;
      r3 = Reflect.apply(r3, r1, [r2]);
      r0 = null;
      if (!(r3 === r0)) {
        r6 = arg2;
        r5 = "bad-message";
        r2 = "oversize";
        if (!(!(r6 === r2))) {
          r5 = "message-too-large";
        }
        r2 = globalThis;
        r9 = H.globalValue("JSON");
        r8 = r9.stringify;
        r7 = {code: null, reason: null};
        r7.code = r5;
        r7.reason = r6;
        r9 = Reflect.apply(r8, r9, [r7]);
        r8 = r3.kind;
        r7 = "pickFile";
        if (!(r7 === r8)) {
          r7 = "netFetch";
          if (!(r7 === r8)) {
            r7 = "fetch";
            if (!(r7 === r8)) {
              r7 = "clipboardWrite";
              if (!(r7 === r8)) {
                r7 = "shareFile";
                if (!(r7 === r8)) {
                  r7 = "hapticTap";
                  if (!(!(r7 === r8))) {
                  }
                }
              }
              r10 = r3.id;
              r8 = {code: null, message: null};
              r8.code = r5;
              r8.message = r6;
              r7 = H.globalValue("JSON");
              r6 = r7.stringify;
              r13 = Reflect.apply(r6, r7, [r10]);
              r7 = H.globalValue("JSON");
              r6 = r7.stringify;
              r15 = Reflect.apply(r6, r7, [r8]);
              r6 = H.globalValue("HermesInternal");
              r11 = r6.concat;
              r14 = "); true;";
              r8 = ", ";
              r17 = "false";
              r20 = "window.__dshReply && window.__dshReply(";
              r19 = r13;
              r18 = r8;
              r16 = r8;
              r7 = Reflect.apply(r11, r20, [r19, r18, r17, r16, r15, r14]);
              r6 = [];
              r6[0] = r7;
              return r6;
            }
            r8 = r4[17];
            r7 = r3.id;
            r6 = {status: 0, headers: null, body: null};
            r10 = {};
            r6.headers = r10;
            r6.body = r9;
            r0 = false;
            r6 = Reflect.apply(r8, r1, [r7, r0, r6]);
            return r6;
          }
          r7 = r4[18];
          r6 = r3.id;
          r4 = {status: 0, headers: null, body: null};
          r8 = {};
          r4.headers = r8;
          r4.body = r5;
          r0 = false;
          r4 = Reflect.apply(r7, r1, [r6, r0, r4]);
          return r4;
        }
        r6 = r3.id;
        r4 = H.globalValue("JSON");
        r3 = r4.stringify;
        r8 = Reflect.apply(r3, r4, [r6]);
        r4 = H.globalValue("JSON");
        r3 = r4.stringify;
        r17 = Reflect.apply(r3, r4, [r5]);
        r5 = H.globalValue("JSON");
        r4 = r5.stringify;
        r3 = "";
        r15 = Reflect.apply(r4, r5, [r3]);
        r2 = H.globalValue("HermesInternal");
        r5 = r2.concat;
        r14 = "); true;";
        r3 = ", ";
        r20 = "window.__dshPickFailed && window.__dshPickFailed(";
        r19 = r8;
        r18 = r3;
        r16 = r3;
        r3 = Reflect.apply(r5, r20, [r19, r18, r17, r16, r15, r14]);
        r2 = [];
        r2[0] = r3;
        return r2;
      }
      r2 = [];
      return r2;
    }, env);
  }

  // F18081 · debugHookScript
  function make18081(env) {
    return H.capture(function debugHookScript() {
      var r0;
      r0 = "\n(function () {\n  if (window.__dshDebugHooked) return true;\n  window.__dshDebugHooked = true;\n  function send(level, text) {\n    try {\n      window.ReactNativeWebView.postMessage(JSON.stringify({ kind: 'debug', level: level, text: String(text).slice(0, 1000) }));\n    } catch (error) { /* 面板发不出去不影响页面 */ }\n  }\n  function join(args) {\n    var parts = [];\n    for (var i = 0; i < args.length; i += 1) {\n      var value = args[i];\n      try { parts.push(typeof value === 'string' ? value : JSON.stringify(value)); }\n      catch (error) { parts.push(String(value)); }\n    }\n    return parts.join(' ');\n  }\n  ['log', 'info', 'warn', 'error'].forEach(function (level) {\n    var original = console[level];\n    console[level] = function () {\n      send(level, join(arguments));\n      if (original) original.apply(console, arguments);\n    };\n  });\n  window.addEventListener('error', function (event) {\n    var where = event && event.filename ? ' @' + event.filename + ':' + (event.lineno || 0) : '';\n    send('error', (event && event.message ? event.message : String(event)) + where);\n  });\n  window.addEventListener('unhandledrejection', function (event) {\n    var reason = event && event.reason;\n    send('error', 'unhandled rejection: ' + (reason && reason.message ? reason.message : String(reason)));\n  });\n  true;\n})();\ntrue;";
      return r0;
    }, env);
  }

  // F18082 · isRecord
  function make18082(env) {
    return H.capture(function isRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F28651
  function make28651(env) {
    return H.capture(function fn28651(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F28652
  function make28652(env) {
    return H.capture(function fn28652(arg1) {
      return arg1 !== "";
    }, env);
  }

  return make2718(void 0);
};
