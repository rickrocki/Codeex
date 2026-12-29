// Metro 1122 · transferDayStart
module.exports = function(H) {
  // F1123
  function make1123(env) {
    return H.capture(function module1122(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_transferDayStart = make8307(void 0);
      scope[6] = fn_transferDayStart;
      const fn_emptyTransferLedger = make8308(void 0);
      scope[8] = fn_emptyTransferLedger;
      scope[9] = make8309(scope);
      scope[10] = make8310(scope);
      scope[11] = make8311(scope);
      scope[12] = make8312(scope);
      scope[13] = make8313(void 0);
      scope[14] = make8314(scope);
      scope[15] = make8315(scope);
      scope[16] = make8319(scope);
      scope[17] = make8320(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TRANSFER_CATEGORIES = void 0;
      exports.TRANSFER_DETAILS = void 0;
      exports.TRANSFER_LINES = void 0;
      exports.TRANSFER_MAX_DAYS = void 0;
      exports.TRANSFER_NETS = void 0;
      exports.appendTransferBytes = make8318(scope);
      exports.buildTransferReport = make8321(scope);
      exports.categoryOfDetail = make8302(scope);
      exports.classifyApiTraffic = make8322(scope);
      exports.deviceKeyOfSession = make8305(void 0);
      exports.emptyTransferLedger = fn_emptyTransferLedger;
      exports.lineOfChannel = make8303(scope);
      exports.netOfNetworkType = make8304(void 0);
      exports.parseTransferLedger = make8316(scope);
      exports.serializeTransferLedger = make8317(void 0);
      exports.transferDayStart = fn_transferDayStart;
      exports.utf8Bytes = make8306(void 0);
      const value2 = ["chat", "image", "file", "misc"];
      exports.TRANSFER_CATEGORIES = value2;
      scope[0] = value2;
      const value3 = ["textSent", "textReply", "stepRead", "imageUpload", "imageAttachment", "fileUpload", "fileDownload", "videoStream", "sessionList", "sessionOp", "statusCheck", "workspace", "gitOps", "modelPrefs", "panelData", "subagents", "pairing", "heartbeat", "poll"];
      exports.TRANSFER_DETAILS = value3;
      scope[1] = value3;
      const value4 = ["direct", "relay", "unknown"];
      exports.TRANSFER_LINES = value4;
      scope[2] = value4;
      const value5 = ["wifi", "cellular", "other"];
      exports.TRANSFER_NETS = value5;
      scope[3] = value5;
      const value6 = {textSent: "chat", textReply: "chat", stepRead: "chat", imageUpload: "image", imageAttachment: "image", fileUpload: "file", fileDownload: "file", videoStream: "file", sessionList: "misc", sessionOp: "misc", statusCheck: "misc", workspace: "misc", gitOps: "misc", modelPrefs: "misc", panelData: "misc", subagents: "misc", pairing: "misc", heartbeat: "misc", poll: "misc"};
      scope[4] = value6;
      const value7 = {lan: "direct", ipv6: "direct", direct: "direct", tcp: "direct", p2p: "direct", relay: "relay", custom: "relay", cloudflare: "relay", tunnel: "relay", mqtt: "relay", public: "relay"};
      scope[5] = value7;
      exports.TRANSFER_MAX_DAYS = 31;
      scope[7] = 31;
      scope[18] = 86400000;
      const value8 = ["/upload/", "/session/local-image", "/session/file", "/session/archive", "/file/read", "/file/stat", "/session/stream", "/events/stream", "/mux", "/preview", "/voice/stream"];
      scope[19] = value8;
      const value9 = ["/session/send", "/subagents/prompt"];
      scope[20] = value9;
      const value10 = ["/session/messages", "/session/head", "/session/delivery"];
      scope[21] = value10;
      const value11 = ["/session/step", "/session/turn-steps", "/session/turn-outline", "/session/changes", "/session/run-timeline", "/session/answer-sources", "/session/stop-summary"];
      scope[22] = value11;
      const value12 = ["/sessions", "/session"];
      scope[23] = value12;
      const value13 = ["/status", "/health", "/connection-info", "/tunnel", "/monitor", "/p2p/", "/relay/", "/network-", "/device-profile", "/learning-switches", "/history-key", "/device-credential/", "/sync/"];
      scope[24] = value13;
      const value14 = ["/workspaces", "/workspace/", "/directory/", "/file-references", "/session-references", "/file/create", "/file/delete", "/file/rename", "/project/writes"];
      scope[25] = value14;
      const value15 = ["/git/"];
      scope[26] = value15;
      const value16 = ["/session/models", "/session/select-model", "/session/model-option", "/llm/", "/channels", "/model-meta", "/agent-presets", "/commands", "/skills", "/skill/", "/credentials"];
      scope[27] = value16;
      const value17 = ["/stats/", "/session/stats", "/session-log", "/session/artifacts", "/plugins", "/plugin/", "/extension/", "/inbox/", "/narration", "/paired-devices", "/schedule/", "/host-settings", "/deepseek-account", "/host-web"];
      scope[28] = value17;
      const value18 = ["/subagents"];
      scope[29] = value18;
      const value19 = ["/pair", "/remote-computers/", "/blob"];
      scope[30] = value19;
      const value20 = ["/session/", "/subagents/", "/question/", "/approval/", "/action-card/", "/jobs/"];
      scope[31] = value20;
      return void 0;
    }, env);
  }

  // F8302 · categoryOfDetail
  function make8302(env) {
    return H.capture(function categoryOfDetail(arg1) {
      const value = env[4];
      return value[arg1];
    }, env);
  }

  // F8303 · lineOfChannel
  function make8303(env) {
    return H.capture(function lineOfChannel(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r3 = "unknown";
      r1 = r3;
      if (!(!(typeof r4 === "string"))) {
        r2 = env;
        r2 = r2[5];
        r2 = r2[r4];
        r0 = null;
        if (!(!(r2 == r0))) {
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F8304 · netOfNetworkType
  function make8304(env) {
    return H.capture(function netOfNetworkType(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = "wifi";
      if (!(r3 === r0)) {
        r1 = "other";
        r2 = "cellular";
        if (!(!(r3 === r2))) {
          r1 = r2;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F8305 · deviceKeyOfSession
  function make8305(env) {
    return H.capture(function deviceKeyOfSession(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r0 = null;
      r0 = r1 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r1.instanceId;
      }
      r1 = "";
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F8306 · utf8Bytes
  function make8306(env) {
    return H.capture(function utf8Bytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = arg1;
            r20 = r21.length;
            r9 = 0;
            r19 = r9 < r20;
            r6 = 1;
            r10 = 2;
            r11 = 4;
            r8 = 3;
            r12 = 57343;
            r13 = 56320;
            r14 = 56319;
            r15 = 55296;
            r16 = 2048;
            r17 = 128;
            r2 = 0;
            r3 = 0;
            if (!r19) { block = 196; continue; }
          case 69:
            r20 = r21.charCodeAt;
            r20 = Reflect.apply(r20, r21, [r2]);
            r4 = r2;
            r5 = r3;
            if (r20 < r17) { block = 170; continue; }
            if (r20 < r16) { block = 161; continue; }
            if (!(r20 >= r15)) { block = 115; continue; }
            if (!(r20 <= r14)) { block = 115; continue; }
            r7 = r4 + r6;
            r20 = r21.length;
            if (r7 < r20) { block = 124; continue; }
          case 115:
            r0 = r5 + r8;
            r1 = r4;
            block = 177; continue;
          case 124:
            r20 = r21.charCodeAt;
            r20 = Reflect.apply(r20, r21, [r7]);
            if (!(r20 >= r13)) { block = 143; continue; }
            if (r20 <= r12) { block = 152; continue; }
          case 143:
            r0 = r5 + r8;
            r1 = r4;
            block = 177; continue;
          case 152:
            r0 = r5 + r11;
            r1 = r7;
            block = 177; continue;
          case 161:
            r0 = r5 + r10;
            r1 = r4;
            block = 177; continue;
          case 170:
            r0 = r5 + r6;
            r1 = r4;
          case 177:
            r2 = r1 + r6;
            r20 = r21.length;
            r3 = r0;
            r9 = r3;
            if (r2 < r20) { block = 69; continue; }
          case 196:
            return r9;
        }
      }
    }, env);
  }

  // F8307 · transferDayStart
  function make8307(env) {
    return H.capture(function transferDayStart(arg1) {
      const global_Date = H.globalValue("Date");
      const value = Reflect.construct(global_Date, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const global_Date2 = H.globalValue("Date");
      const get_getFullYear = value2.getFullYear;
      const value3 = Reflect.apply(get_getFullYear, value2, []);
      const get_getMonth = value2.getMonth;
      const value4 = Reflect.apply(get_getMonth, value2, []);
      const get_getDate = value2.getDate;
      const value5 = Reflect.apply(get_getDate, value2, []);
      const value6 = Reflect.construct(global_Date2, [value3, value4, value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      const get_getTime = value7.getTime;
      return Reflect.apply(get_getTime, value7, []);
    }, env);
  }

  // F8308 · emptyTransferLedger
  function make8308(env) {
    return H.capture(function emptyTransferLedger() {
      const value = {days: null};
      const value2 = [];
      value.days = value2;
      return value;
    }, env);
  }

  // F8309 · validCategory
  function make8309(env) {
    return H.capture(function validCategory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = null;
      if (!(!(typeof r2 === "string"))) {
        r3 = env;
        r4 = r3[0];
        r3 = r4.includes;
        r3 = Reflect.apply(r3, r4, [r2]);
        r1 = null;
        if (r3) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F8310 · validDetail
  function make8310(env) {
    return H.capture(function validDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = null;
      if (!(!(typeof r2 === "string"))) {
        r3 = env;
        r4 = r3[1];
        r3 = r4.includes;
        r3 = Reflect.apply(r3, r4, [r2]);
        r1 = null;
        if (r3) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F8311 · validLine
  function make8311(env) {
    return H.capture(function validLine(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = null;
      if (!(!(typeof r2 === "string"))) {
        r3 = env;
        r4 = r3[2];
        r3 = r4.includes;
        r3 = Reflect.apply(r3, r4, [r2]);
        r1 = null;
        if (r3) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F8312 · validNet
  function make8312(env) {
    return H.capture(function validNet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = null;
      if (!(!(typeof r2 === "string"))) {
        r3 = env;
        r4 = r3[3];
        r3 = r4.includes;
        r3 = Reflect.apply(r3, r4, [r2]);
        r1 = null;
        if (r3) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F8313 · validBytes
  function make8313(env) {
    return H.capture(function validBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r3 = null;
      if (!(!(typeof r6 === "number"))) {
        r4 = globalThis;
        r7 = H.globalValue("Number");
        r5 = r7.isFinite;
        r5 = Reflect.apply(r5, r7, [r6]);
        r3 = null;
        if (r5) {
          r0 = 0;
          r2 = r6 > r0;
          r3 = null;
          if (r2) {
            r5 = H.globalValue("Math");
            r4 = r5.floor;
            r3 = Reflect.apply(r4, r5, [r6]);
          }
        }
      }
      return r3;
    }, env);
  }

  // F8314 · readMatrix
  function make8314(env) {
    return H.capture(function readMatrix(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r16 = env;
              r3 = arg1;
              r7 = arg2;
              r6 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = {};
              if (!r3) { block = 441; continue; }
              if (!(typeof r3 === "object")) { block = 441; continue; }
              r5 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r1 = Reflect.apply(r1, r2, [r3]);
              r4 = r1;
              r2 = H.begin(r4);
              r3 = 0;
              r1 = null;
            case 71:
              handler = -1;
              r17 = r4;
              step = H.next(r2); if (step) { r18 = step.value; } else { r2 = r18 = void 0; };
              r17 = r2;
              if (r17 === r6) { block = 439; continue; }
              handler = 432;
              r20 = r18;
              r17 = H.begin(r20);
              r18 = r20;
              step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
              r18 = r17;
              r18 = r18 === r6;
              r19 = void 0;
              if (r18) { block = 116; continue; }
              r19 = r21;
            case 116:
              handler = 432;
              r15 = r19;
              r19 = void 0;
              if (r18) { block = 149; continue; }
              step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
              r20 = r17;
              r20 = r20 === r6;
              r19 = void 0;
              r18 = r20;
              if (r20) { block = 149; continue; }
              r19 = r21;
              r18 = r20;
            case 149:
              handler = 432;
              r14 = r19;
              if (r18) { block = 158; continue; }
              H.close(r17, false);
            case 158:
              handler = 432;
              r17 = r15;
              r17 = Reflect.apply(r7, r6, [r17]);
              r13 = r17;
              if (!r17) { block = 427; continue; }
              r17 = r14;
              if (!r17) { block = 427; continue; }
              r17 = r14;
              if (!(typeof r17 === "object")) { block = 427; continue; }
              r12 = {};
              r19 = H.globalValue("Object");
              r18 = r19.entries;
              r17 = r14;
              r19 = Reflect.apply(r18, r19, [r17]);
              r17 = r19;
              r18 = H.begin(r17);
            case 222:
              handler = 432;
              r19 = r17;
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r19 = r18;
              if (r19 === r6) { block = 384; continue; }
              handler = 377;
              r22 = r20;
              r19 = H.begin(r22);
              r20 = r22;
              step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
              r20 = r19;
              r20 = r20 === r6;
              r21 = void 0;
              if (r20) { block = 267; continue; }
              r21 = r23;
            case 267:
              handler = 377;
              r11 = r21;
              r21 = void 0;
              if (r20) { block = 300; continue; }
              step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
              r22 = r19;
              r22 = r22 === r6;
              r21 = void 0;
              r20 = r22;
              if (r22) { block = 300; continue; }
              r21 = r23;
              r20 = r22;
            case 300:
              handler = 377;
              r10 = r21;
              if (r20) { block = 309; continue; }
              H.close(r19, false);
            case 309:
              handler = 377;
              r20 = r16[11];
              r19 = r11;
              r19 = Reflect.apply(r20, r6, [r19]);
              r9 = r19;
              r21 = r16[13];
              r20 = r10;
              r8 = Reflect.apply(r21, r6, [r20]);
              if (!r19) { block = 372; continue; }
              r19 = r8;
              if (r19 === r1) { block = 372; continue; }
              r21 = r12;
              r20 = r9;
              r22 = r21[r20];
              if (r22) { block = 361; continue; }
              r22 = 0;
            case 361:
              handler = 377;
              r19 = r8;
              r19 = r22 + r19;
              r21[r20] = r19;
            case 372:
              handler = 377;
              block = 222; continue;
            case 377:
              handler = 432;
              r17 = caught;
              H.close(r18, true);
              throw r17;
            case 384:
              handler = 432;
              r19 = H.globalValue("Object");
              r18 = r19.keys;
              r17 = r12;
              r17 = Reflect.apply(r18, r19, [r17]);
              r17 = r17.length;
              if (!(r17 > r3)) { block = 422; continue; }
              r18 = r13;
              r17 = r12;
              r0[r18] = r17;
            case 422:
              handler = 432;
              block = 71; continue;
            case 427:
              handler = 432;
              block = 71; continue;
            case 432:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 439:
              handler = -1;
              return r0;
            case 441:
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

  // F8315 · readNets
  function make8315(env) {
    return H.capture(function readNets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r3 = arg1;
              r5 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = {};
              if (!r3) { block = 219; continue; }
              if (!(typeof r3 === "object")) { block = 219; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r1 = Reflect.apply(r1, r2, [r3]);
              r4 = r1;
              r2 = H.begin(r4);
              r1 = null;
            case 58:
              handler = -1;
              r11 = r4;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r11 = r2;
              if (r11 === r5) { block = 217; continue; }
              handler = 210;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r5;
              r13 = void 0;
              if (r12) { block = 103; continue; }
              r13 = r15;
            case 103:
              handler = 210;
              r9 = r13;
              r13 = void 0;
              if (r12) { block = 136; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r5;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 136; continue; }
              r13 = r15;
              r12 = r14;
            case 136:
              handler = 210;
              r8 = r13;
              if (r12) { block = 145; continue; }
              H.close(r11, false);
            case 145:
              handler = 210;
              r12 = r10[12];
              r11 = r9;
              r11 = Reflect.apply(r12, r5, [r11]);
              r7 = r11;
              r13 = r10[13];
              r12 = r8;
              r6 = Reflect.apply(r13, r5, [r12]);
              if (!r11) { block = 205; continue; }
              r11 = r6;
              if (r11 === r1) { block = 205; continue; }
              r12 = r7;
              r13 = r0[r12];
              if (r13) { block = 194; continue; }
              r13 = 0;
            case 194:
              handler = 210;
              r11 = r6;
              r11 = r13 + r11;
              r0[r12] = r11;
            case 205:
              handler = 210;
              block = 58; continue;
            case 210:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 217:
              handler = -1;
              return r0;
            case 219:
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

  // F8316 · parseTransferLedger
  function make8316(env) {
    return H.capture(function parseTransferLedger(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r13 = arg1;
              r1 = void 0;
              r4 = void 0;
              r2 = void 0;
              r3 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (r13) { block = 37; continue; }
              r5 = r0[8];
              r5 = Reflect.apply(r5, r1, []);
              return r5;
            case 37:
              handler = 498;
              r6 = globalThis;
              r12 = H.globalValue("JSON");
              r5 = r12.parse;
              r5 = Reflect.apply(r5, r12, [r13]);
              r4 = r5;
              if (!r5) { block = 488; continue; }
              r5 = r4;
              if (!(typeof r5 === "object")) { block = 488; continue; }
              r2 = r4;
              r12 = H.globalValue("Array");
              r5 = r12.isArray;
              r4 = r4.days;
              r4 = Reflect.apply(r5, r12, [r4]);
              if (r4) { block = 113; continue; }
              r4 = r0[8];
              r4 = Reflect.apply(r4, r1, []);
              handler = -1;
              return r4;
            case 113:
              handler = 498;
              r3 = [];
              r2 = r2.days;
              r5 = r2;
              r4 = H.begin(r5);
              r2 = 0;
            case 131:
              handler = 498;
              r12 = r5;
              step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
              r13 = r4;
              if (r13 === r1) { block = 441; continue; }
              handler = 434;
              r11 = r12;
              if (!r12) { block = 429; continue; }
              r12 = r11;
              if (!(typeof r12 === "object")) { block = 429; continue; }
              r12 = r11;
              r10 = r12;
              r12 = r12.day;
              if (!(typeof r12 === "number")) { block = 424; continue; }
              r14 = H.globalValue("Number");
              r13 = r14.isFinite;
              r12 = r10;
              r12 = r12.day;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (!r12) { block = 424; continue; }
              r16 = r0[14];
              r12 = r10;
              r14 = r12.categories;
              r13 = r0[9];
              r14 = Reflect.apply(r16, r1, [r14, r13]);
              r9 = r14;
              r15 = r12.details;
              r13 = r0[10];
              r8 = Reflect.apply(r16, r1, [r15, r13]);
              r13 = r0[15];
              r12 = r12.nets;
              r7 = Reflect.apply(r13, r1, [r12]);
              r13 = H.globalValue("Object");
              r12 = r13.keys;
              r12 = Reflect.apply(r12, r13, [r14]);
              r12 = r12.length;
              if (!(r12 === r2)) { block = 357; continue; }
              r14 = H.globalValue("Object");
              r13 = r14.keys;
              r12 = r8;
              r12 = Reflect.apply(r13, r14, [r12]);
              r12 = r12.length;
              if (!(r12 === r2)) { block = 357; continue; }
              r14 = H.globalValue("Object");
              r13 = r14.keys;
              r12 = r7;
              r12 = Reflect.apply(r13, r14, [r12]);
              r12 = r12.length;
              if (r12 === r2) { block = 419; continue; }
            case 357:
              handler = 434;
              r14 = r3;
              r13 = r14.push;
              r12 = {day: null, categories: null, details: null, nets: null};
              r15 = r10;
              r15 = r15.day;
              r12.day = r15;
              r15 = r9;
              r12.categories = r15;
              r15 = r8;
              r12.details = r15;
              r15 = r7;
              r12.nets = r15;
              r12 = Reflect.apply(r13, r14, [r12]);
              block = 131; continue;
            case 419:
              handler = 434;
              block = 131; continue;
            case 424:
              handler = 434;
              block = 131; continue;
            case 429:
              handler = 434;
              block = 131; continue;
            case 434:
              handler = 498;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 441:
              handler = 498;
              r2 = {days: null};
              r5 = r3;
              r4 = r5.sort;
              r3 = make21337(r1);
              r5 = Reflect.apply(r4, r5, [r3]);
              r4 = r5.slice;
              r3 = r0[7];
              r3 = -r3;
              r3 = Reflect.apply(r4, r5, [r3]);
              r2.days = r3;
              handler = -1;
              return r2;
            case 488:
              handler = 498;
              r2 = r0[8];
              r2 = Reflect.apply(r2, r1, []);
              handler = -1;
              return r2;
            case 498:
              handler = -1;
              r2 = caught;
              r0 = r0[8];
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

  // F8317 · serializeTransferLedger
  function make8317(env) {
    return H.capture(function serializeTransferLedger(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      return Reflect.apply(get_stringify, global_JSON, [arg1]);
    }, env);
  }

  // F8318 · appendTransferBytes
  function make8318(env) {
    return H.capture(function appendTransferBytes(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r10 = arguments[3];
      r3 = void 0;
      if (!(!(r10 === r3))) {
        r10 = "other";
      }
      r7 = H.scope(null);
      r5 = arg1;
      r12 = arg2;
      r7[0] = r3;
      r8 = globalThis;
      r9 = H.globalValue("Number");
      r6 = r9.isFinite;
      r6 = Reflect.apply(r6, r9, [r12]);
      if (!(r6)) {
        return r5;
      }
      r11 = arg3;
      r13 = r11.bytes;
      r2 = null;
      r15 = null;
      if (!(!(typeof r13 === "number"))) {
        r9 = H.globalValue("Number");
        r6 = r9.isFinite;
        r6 = Reflect.apply(r6, r9, [r13]);
        r15 = null;
        if (r6) {
          r0 = 0;
          r4 = r13 > r0;
          r15 = null;
          if (r4) {
            r9 = H.globalValue("Math");
            r6 = r9.floor;
            r15 = Reflect.apply(r6, r9, [r13]);
          }
        }
      }
      r9 = env;
      r6 = r11.category;
      r16 = null;
      if (!(!(typeof r6 === "string"))) {
        r14 = r9[0];
        r13 = r14.includes;
        r13 = Reflect.apply(r13, r14, [r6]);
        r16 = null;
        if (r13) {
          r16 = r6;
        }
      }
      r13 = r11.detail;
      r6 = null;
      if (!(!(typeof r13 === "string"))) {
        r17 = r9[1];
        r14 = r17.includes;
        r14 = Reflect.apply(r14, r17, [r13]);
        r6 = null;
        if (r14) {
          r6 = r13;
        }
      }
      r11 = r11.line;
      r17 = null;
      if (!(!(typeof r11 === "string"))) {
        r14 = r9[2];
        r13 = r14.includes;
        r13 = Reflect.apply(r13, r14, [r11]);
        r17 = null;
        if (r13) {
          r17 = r11;
        }
      }
      r14 = null;
      if (!(!(typeof r10 === "string"))) {
        r13 = r9[3];
        r11 = r13.includes;
        r11 = Reflect.apply(r11, r13, [r10]);
        r14 = null;
        if (r11) {
          r14 = r10;
        }
      }
      if (!(r15 === r2)) {
        if (r16) {
          if (r6) {
            if (r17) {
              if (r14) {
                r10 = H.globalValue("Date");
                r11 = void 0;
                r23 = r11;
                r22 = r12;
                r10 = Reflect.construct(r10, [r22]);
                r10 = H.isObject(r10) ? r10 : r11;
                r13 = H.globalValue("Date");
                r8 = r10.getFullYear;
                r22 = Reflect.apply(r8, r10, []);
                r8 = r10.getMonth;
                r21 = Reflect.apply(r8, r10, []);
                r8 = r10.getDate;
                r20 = Reflect.apply(r8, r10, []);
                r10 = void 0;
                r23 = r10;
                r8 = Reflect.construct(r13, [r22, r21, r20]);
                r10 = H.isObject(r8) ? r8 : r10;
                r8 = r10.getTime;
                r13 = Reflect.apply(r8, r10, []);
                r7[0] = r13;
                r10 = r5.days;
                r8 = r10.slice;
                r8 = Reflect.apply(r8, r10, []);
                r10 = r8.findIndex;
                r7 = make21338(r7);
                r7 = Reflect.apply(r10, r8, [r7]);
                r0 = 0;
                if (!(!(r7 < r0))) {
                  r11 = r8.push;
                  r10 = {day: null, categories: null, details: null, nets: null};
                  r10.day = r13;
                  r12 = {};
                  r10.categories = r12;
                  r12 = {};
                  r10.details = r12;
                  r12 = {};
                  r10.nets = r12;
                  r10 = Reflect.apply(r11, r8, [r10]);
                  r10 = r8.length;
                  r1 = 1;
                  r7 = r10 - r1;
                }
                r18 = r8[r7];
                r12 = {};
                r21 = r18.categories;
                r22 = r12;
                r10 = H.spread(r22, r21);
                r10 = r18.categories;
                r11 = r10[r16];
                if (!(r11)) {
                  r11 = {};
                }
                r10 = {};
                r22 = r10;
                r21 = r11;
                r11 = H.spread(r22, r21);
                H.own(r12, r16, r10, true);
                r11 = {};
                r21 = r18.details;
                r22 = r11;
                r10 = H.spread(r22, r21);
                r10 = r18.details;
                r19 = r10[r6];
                if (!(r19)) {
                  r19 = {};
                }
                r10 = {};
                r22 = r10;
                r21 = r19;
                r19 = H.spread(r22, r21);
                H.own(r11, r6, r10, true);
                r10 = {};
                r21 = r18.nets;
                r22 = r10;
                r18 = H.spread(r22, r21);
                r18 = r12[r16];
                r16 = r12[r16];
                r16 = r16[r17];
                if (!(r16)) {
                  r16 = 0;
                }
                r16 = r16 + r15;
                r18[r17] = r16;
                r16 = r11[r6];
                r6 = r11[r6];
                r6 = r6[r17];
                if (!(r6)) {
                  r6 = 0;
                }
                r6 = r6 + r15;
                r16[r17] = r6;
                r6 = r10[r14];
                if (!(r6)) {
                  r6 = 0;
                }
                r6 = r6 + r15;
                r10[r14] = r6;
                r6 = {day: null, categories: null, details: null, nets: null};
                r6.day = r13;
                r6.categories = r12;
                r6.details = r11;
                r6.nets = r10;
                r8[r7] = r6;
                r7 = r8.sort;
                r6 = make21339(r3);
                r6 = Reflect.apply(r7, r8, [r6]);
                r6 = {days: null};
                r7 = r8.slice;
                r3 = r9[7];
                r0 = -r3;
                r7 = Reflect.apply(r7, r8, [r0]);
                r6.days = r7;
                return r6;
              }
            }
          }
        }
      }
      return r5;
    }, env);
  }

  // F8319 · slicesOf
  function make8319(env) {
    return H.capture(function slicesOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r1 = arg2;
              r0[0] = r1;
              r2 = arguments[2];
              r1 = void 0;
              if (!(r2 === r1)) { block = 21; continue; }
              r2 = false;
            case 21:
              handler = -1;
              r5 = arg1;
              r0[1] = r2;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r2 = [];
              r6 = globalThis;
              r4 = H.globalValue("Object");
              r3 = r4.entries;
              r3 = Reflect.apply(r3, r4, [r5]);
              r5 = r3;
              r4 = H.begin(r5);
              r3 = 0;
            case 64:
              handler = -1;
              r10 = r5;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r10 = r4;
              if (r10 === r1) { block = 257; continue; }
              handler = 250;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r1;
              r12 = void 0;
              if (r11) { block = 109; continue; }
              r12 = r14;
            case 109:
              handler = 250;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 142; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r1;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 142; continue; }
              r12 = r14;
              r11 = r13;
            case 142:
              handler = 250;
              r8 = r12;
              if (r11) { block = 151; continue; }
              H.close(r10, false);
            case 151:
              handler = 250;
              r7 = 0;
              r12 = H.globalValue("Object");
              r11 = r12.values;
              r10 = r8;
              r12 = Reflect.apply(r11, r12, [r10]);
              r10 = r12;
              r11 = H.begin(r10);
            case 178:
              handler = 250;
              r12 = r10;
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r12 = r11;
              if (r12 === r1) { block = 208; continue; }
              handler = 201;
              r12 = r7;
              r7 = r12 + r13;
              block = 178; continue;
            case 201:
              handler = 250;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 208:
              handler = 250;
              r10 = r7;
              if (!(r10 > r3)) { block = 245; continue; }
              r11 = r2.push;
              r10 = {key: null, bytes: null};
              r12 = r9;
              r10.key = r12;
              r12 = r7;
              r10.bytes = r12;
              r10 = Reflect.apply(r11, r2, [r10]);
            case 245:
              handler = 250;
              block = 64; continue;
            case 250:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 257:
              handler = -1;
              r3 = r2.sort;
              r1 = make21340(r1);
              r1 = Reflect.apply(r3, r2, [r1]);
              r1 = r2.map;
              r0 = make21341(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F8320 · netSlices
  function make8320(env) {
    return H.capture(function netSlices(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[3];
      const get_map = value.map;
      const value2 = make21342(scope);
      const value3 = Reflect.apply(get_map, value, [value2]);
      const get_filter = value3.filter;
      const value4 = make21343(void 0);
      const value5 = Reflect.apply(get_filter, value3, [value4]);
      const get_sort = value5.sort;
      const value6 = make21344(void 0);
      return Reflect.apply(get_sort, value5, [value6]);
    }, env);
  }

  // F8321 · buildTransferReport
  function make8321(env) {
    return H.capture(function buildTransferReport(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = H.scope(null);
              r10 = arg3;
              r5 = void 0;
              r3 = void 0;
              r26 = void 0;
              r25 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = globalThis;
              r7 = H.globalValue("Math");
              r6 = r7.max;
              r8 = H.globalValue("Math");
              r4 = r8.floor;
              r1 = arg2;
              r4 = Reflect.apply(r4, r8, [r1]);
              r1 = 1;
              r6 = Reflect.apply(r6, r7, [r1, r4]);
              r4 = r2[6];
              r4 = Reflect.apply(r4, r5, [r10]);
              r0[0] = r4;
              r7 = r6 - r1;
              r1 = r2[18];
              r1 = r7 * r1;
              r11 = r4 - r1;
              r0[1] = r11;
              r1 = arg1;
              r4 = r1.days;
              r1 = r4.filter;
              r0 = make21345(r0);
              r27 = Reflect.apply(r1, r4, [r0]);
              r8 = {};
              r9 = {};
              r7 = {};
              r4 = {};
              r1 = [];
              r13 = 0;
              r3 = 0;
              r0 = r27;
              r12 = H.begin(r0);
            case 160:
              handler = -1;
              r27 = r0;
              step = H.next(r12); if (step) { r27 = step.value; } else { r12 = r27 = void 0; };
              r28 = r12;
              if (r28 === r5) { block = 1061; continue; }
              handler = 1054;
              r26 = r27;
              r25 = 0;
              r29 = H.globalValue("Object");
              r28 = r29.entries;
              r27 = r27.categories;
              r29 = Reflect.apply(r28, r29, [r27]);
              r27 = r29;
              r28 = H.begin(r27);
            case 210:
              handler = 1054;
              r29 = r27;
              step = H.next(r28); if (step) { r30 = step.value; } else { r28 = r30 = void 0; };
              r29 = r28;
              if (r29 === r5) { block = 540; continue; }
              handler = 533;
              r32 = r30;
              r29 = H.begin(r32);
              r30 = r32;
              step = H.next(r29); if (step) { r33 = step.value; } else { r29 = r33 = void 0; };
              r30 = r29;
              r30 = r30 === r5;
              r31 = void 0;
              if (r30) { block = 255; continue; }
              r31 = r33;
            case 255:
              handler = 533;
              r24 = r31;
              r31 = void 0;
              if (r30) { block = 288; continue; }
              step = H.next(r29); if (step) { r33 = step.value; } else { r29 = r33 = void 0; };
              r32 = r29;
              r32 = r32 === r5;
              r31 = void 0;
              r30 = r32;
              if (r32) { block = 288; continue; }
              r31 = r33;
              r30 = r32;
            case 288:
              handler = 533;
              r23 = r31;
              if (r30) { block = 297; continue; }
              H.close(r29, false);
            case 297:
              handler = 533;
              r31 = H.globalValue("Object");
              r30 = r31.entries;
              r29 = r23;
              r31 = Reflect.apply(r30, r31, [r29]);
              r29 = r31;
              r30 = H.begin(r29);
            case 322:
              handler = 533;
              r31 = r29;
              step = H.next(r30); if (step) { r32 = step.value; } else { r30 = r32 = void 0; };
              r31 = r30;
              if (r31 === r5) { block = 528; continue; }
              handler = 521;
              r34 = r32;
              r31 = H.begin(r34);
              r32 = r34;
              step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
              r32 = r31;
              r32 = r32 === r5;
              r33 = void 0;
              if (r32) { block = 367; continue; }
              r33 = r35;
            case 367:
              handler = 521;
              r22 = r33;
              r33 = void 0;
              if (r32) { block = 400; continue; }
              step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
              r34 = r31;
              r34 = r34 === r5;
              r33 = void 0;
              r32 = r34;
              if (r34) { block = 400; continue; }
              r33 = r35;
              r32 = r34;
            case 400:
              handler = 521;
              r21 = r33;
              if (r32) { block = 409; continue; }
              H.close(r31, false);
            case 409:
              handler = 521;
              r32 = r24;
              r31 = r8[r32];
              if (r31) { block = 421; continue; }
              r31 = {};
            case 421:
              handler = 521;
              r8[r32] = r31;
              r31 = r24;
              r33 = r8[r31];
              r32 = r22;
              r31 = r8[r31];
              r34 = r31[r32];
              if (r34) { block = 448; continue; }
              r34 = 0;
            case 448:
              handler = 521;
              r31 = r21;
              r31 = r34 + r31;
              r33[r32] = r31;
              r32 = r22;
              r31 = r7[r32];
              if (r31) { block = 471; continue; }
              r31 = {};
            case 471:
              handler = 521;
              r7[r32] = r31;
              r31 = r22;
              r34 = r7[r31];
              r33 = r24;
              r31 = r7[r31];
              r31 = r31[r33];
              if (r31) { block = 498; continue; }
              r31 = 0;
            case 498:
              handler = 521;
              r32 = r21;
              r31 = r31 + r32;
              r34[r33] = r31;
              r31 = r25;
              r25 = r31 + r32;
              block = 322; continue;
            case 521:
              handler = 533;
              r29 = caught;
              H.close(r30, true);
              throw r29;
            case 528:
              handler = 533;
              block = 210; continue;
            case 533:
              handler = 1054;
              r27 = caught;
              H.close(r28, true);
              throw r27;
            case 540:
              handler = 1054;
              r29 = H.globalValue("Object");
              r28 = r29.entries;
              r27 = r26;
              r27 = r27.details;
              r29 = Reflect.apply(r28, r29, [r27]);
              r27 = r29;
              r28 = H.begin(r27);
            case 571:
              handler = 1054;
              r29 = r27;
              step = H.next(r28); if (step) { r30 = step.value; } else { r28 = r30 = void 0; };
              r29 = r28;
              if (r29 === r5) { block = 844; continue; }
              handler = 837;
              r32 = r30;
              r29 = H.begin(r32);
              r30 = r32;
              step = H.next(r29); if (step) { r33 = step.value; } else { r29 = r33 = void 0; };
              r30 = r29;
              r30 = r30 === r5;
              r31 = void 0;
              if (r30) { block = 616; continue; }
              r31 = r33;
            case 616:
              handler = 837;
              r20 = r31;
              r31 = void 0;
              if (r30) { block = 649; continue; }
              step = H.next(r29); if (step) { r33 = step.value; } else { r29 = r33 = void 0; };
              r32 = r29;
              r32 = r32 === r5;
              r31 = void 0;
              r30 = r32;
              if (r32) { block = 649; continue; }
              r31 = r33;
              r30 = r32;
            case 649:
              handler = 837;
              r19 = r31;
              if (r30) { block = 658; continue; }
              H.close(r29, false);
            case 658:
              handler = 837;
              r31 = H.globalValue("Object");
              r30 = r31.entries;
              r29 = r19;
              r31 = Reflect.apply(r30, r31, [r29]);
              r29 = r31;
              r30 = H.begin(r29);
            case 683:
              handler = 837;
              r31 = r29;
              step = H.next(r30); if (step) { r32 = step.value; } else { r30 = r32 = void 0; };
              r31 = r30;
              if (r31 === r5) { block = 832; continue; }
              handler = 825;
              r34 = r32;
              r31 = H.begin(r34);
              r32 = r34;
              step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
              r32 = r31;
              r32 = r32 === r5;
              r33 = void 0;
              if (r32) { block = 728; continue; }
              r33 = r35;
            case 728:
              handler = 825;
              r18 = r33;
              r33 = void 0;
              if (r32) { block = 761; continue; }
              step = H.next(r31); if (step) { r35 = step.value; } else { r31 = r35 = void 0; };
              r34 = r31;
              r34 = r34 === r5;
              r33 = void 0;
              r32 = r34;
              if (r34) { block = 761; continue; }
              r33 = r35;
              r32 = r34;
            case 761:
              handler = 825;
              r17 = r33;
              if (r32) { block = 770; continue; }
              H.close(r31, false);
            case 770:
              handler = 825;
              r32 = r20;
              r31 = r9[r32];
              if (r31) { block = 782; continue; }
              r31 = {};
            case 782:
              handler = 825;
              r9[r32] = r31;
              r31 = r20;
              r33 = r9[r31];
              r32 = r18;
              r31 = r9[r31];
              r34 = r31[r32];
              if (r34) { block = 809; continue; }
              r34 = 0;
            case 809:
              handler = 825;
              r31 = r17;
              r31 = r34 + r31;
              r33[r32] = r31;
              block = 683; continue;
            case 825:
              handler = 837;
              r29 = caught;
              H.close(r30, true);
              throw r29;
            case 832:
              handler = 837;
              block = 571; continue;
            case 837:
              handler = 1054;
              r27 = caught;
              H.close(r28, true);
              throw r27;
            case 844:
              handler = 1054;
              r29 = H.globalValue("Object");
              r28 = r29.entries;
              r27 = r26;
              r27 = r27.nets;
              if (r27) { block = 869; continue; }
              r27 = {};
            case 869:
              handler = 1054;
              r29 = Reflect.apply(r28, r29, [r27]);
              r27 = r29;
              r28 = H.begin(r27);
            case 880:
              handler = 1054;
              r29 = r27;
              step = H.next(r28); if (step) { r30 = step.value; } else { r28 = r30 = void 0; };
              r29 = r28;
              if (r29 === r5) { block = 996; continue; }
              handler = 989;
              r32 = r30;
              r29 = H.begin(r32);
              r30 = r32;
              step = H.next(r29); if (step) { r33 = step.value; } else { r29 = r33 = void 0; };
              r30 = r29;
              r30 = r30 === r5;
              r31 = void 0;
              if (r30) { block = 922; continue; }
              r31 = r33;
            case 922:
              handler = 989;
              r16 = r31;
              r31 = void 0;
              if (r30) { block = 955; continue; }
              step = H.next(r29); if (step) { r33 = step.value; } else { r29 = r33 = void 0; };
              r32 = r29;
              r32 = r32 === r5;
              r31 = void 0;
              r30 = r32;
              if (r32) { block = 955; continue; }
              r31 = r33;
              r30 = r32;
            case 955:
              handler = 989;
              r15 = r31;
              if (r30) { block = 964; continue; }
              H.close(r29, false);
            case 964:
              handler = 989;
              r30 = r16;
              r31 = r4[r30];
              if (r31) { block = 976; continue; }
              r31 = 0;
            case 976:
              handler = 989;
              r29 = r15;
              r29 = r31 + r29;
              r4[r30] = r29;
              block = 880; continue;
            case 989:
              handler = 1054;
              r27 = caught;
              H.close(r28, true);
              throw r27;
            case 996:
              handler = 1054;
              r27 = r25;
              if (!(r27 > r13)) { block = 1039; continue; }
              r28 = r1.push;
              r27 = {day: null, bytes: null};
              r29 = r26;
              r29 = r29.day;
              r27.day = r29;
              r29 = r25;
              r27.bytes = r29;
              r27 = Reflect.apply(r28, r1, [r27]);
            case 1039:
              handler = 1054;
              r28 = r3;
              r27 = r25;
              r3 = r28 + r27;
              block = 160; continue;
            case 1054:
              handler = -1;
              r0 = caught;
              H.close(r12, true);
              throw r0;
            case 1061:
              handler = -1;
              r12 = r1.sort;
              r0 = make21346(r5);
              r0 = Reflect.apply(r12, r1, [r0]);
              r0 = {fromAt: null, toAt: null, days: null, totalBytes: null, categories: null, details: null, lines: null, nets: null, daily: null};
              r0.fromAt = r11;
              r0.toAt = r10;
              r0.days = r6;
              r0.totalBytes = r3;
              r6 = r2[16];
              r8 = Reflect.apply(r6, r5, [r8, r3]);
              r0.categories = r8;
              r8 = true;
              r8 = Reflect.apply(r6, r5, [r9, r3, r8]);
              r0.details = r8;
              r6 = Reflect.apply(r6, r5, [r7, r3]);
              r0.lines = r6;
              r2 = r2[17];
              r2 = Reflect.apply(r2, r5, [r4, r3]);
              r0.nets = r2;
              r0.daily = r1;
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

  // F8322 · classifyApiTraffic
  function make8322(env) {
    return H.capture(function classifyApiTraffic(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = globalThis;
            r2 = H.globalValue("String");
            if (r3) { block = 18; continue; }
            r3 = "";
          case 18:
            r4 = H.scope(null);
            r1 = void 0;
            r5 = Reflect.apply(r2, r1, [r3]);
            r3 = r5.split;
            r2 = "#";
            r2 = Reflect.apply(r3, r5, [r2]);
            r5 = r2[0];
            r3 = r5.split;
            r2 = "?";
            r2 = Reflect.apply(r3, r5, [r2]);
            r6 = r2[0];
            r4[0] = r6;
            r5 = r6.replace;
            r3 = "";
            r2 = new RegExp("^https?:\\/\\/[^/]+", "");
            r6 = Reflect.apply(r5, r6, [r2, r3]);
            r4[0] = r6;
            r3 = r6.indexOf;
            r2 = "/api/mobile/v1";
            r7 = Reflect.apply(r3, r6, [r2]);
            r0 = 0;
            r3 = r6;
            if (!(r7 >= r0)) { block = 159; continue; }
            r5 = r6.slice;
            r2 = r2.length;
            r2 = r7 + r2;
            r2 = Reflect.apply(r5, r6, [r2]);
            r4[0] = r2;
            r3 = r2;
          case 159:
            if (r3) { block = 166; continue; }
            r1 = null;
            return r1;
          case 166:
            r2 = env;
            r6 = r2[19];
            r5 = r6.some;
            r4 = make21348(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 760; continue; }
            r5 = r2[20];
            r4 = r5.includes;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (r4) { block = 748; continue; }
            r5 = r2[21];
            r4 = r5.includes;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (r4) { block = 736; continue; }
            r5 = r2[22];
            r4 = r5.includes;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (r4) { block = 724; continue; }
            r4 = "/session/attachment";
            if (r3 === r4) { block = 712; continue; }
            r5 = r3.startsWith;
            r4 = "/voice/";
            r4 = Reflect.apply(r5, r3, [r4]);
            if (r4) { block = 700; continue; }
            r5 = r2[23];
            r4 = r5.includes;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (r4) { block = 688; continue; }
            r6 = r2[24];
            r4 = H.scope(null);
            r4[0] = r3;
            r5 = r6.some;
            r4 = make21347(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 676; continue; }
            r6 = r2[25];
            r4 = H.scope(null);
            r4[0] = r3;
            r5 = r6.some;
            r4 = make21347(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 664; continue; }
            r6 = r2[26];
            r4 = H.scope(null);
            r4[0] = r3;
            r5 = r6.some;
            r4 = make21347(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 652; continue; }
            r6 = r2[27];
            r4 = H.scope(null);
            r4[0] = r3;
            r5 = r6.some;
            r4 = make21347(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 640; continue; }
            r6 = r2[28];
            r4 = H.scope(null);
            r4[0] = r3;
            r5 = r6.some;
            r4 = make21347(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 628; continue; }
            r6 = r2[29];
            r4 = H.scope(null);
            r4[0] = r3;
            r5 = r6.some;
            r4 = make21347(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 616; continue; }
            r6 = r2[30];
            r4 = H.scope(null);
            r4[0] = r3;
            r5 = r6.some;
            r4 = make21347(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 604; continue; }
            r4 = r2[31];
            r2 = H.scope(null);
            r2[0] = r3;
            r3 = r4.some;
            r2 = make21347(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            if (r2) { block = 592; continue; }
            r2 = {category: "misc", detail: "poll"};
            return r2;
          case 592:
            r2 = {category: "misc", detail: "sessionOp"};
            return r2;
          case 604:
            r2 = {category: "misc", detail: "pairing"};
            return r2;
          case 616:
            r2 = {category: "misc", detail: "subagents"};
            return r2;
          case 628:
            r2 = {category: "misc", detail: "panelData"};
            return r2;
          case 640:
            r2 = {category: "misc", detail: "modelPrefs"};
            return r2;
          case 652:
            r2 = {category: "misc", detail: "gitOps"};
            return r2;
          case 664:
            r2 = {category: "misc", detail: "workspace"};
            return r2;
          case 676:
            r2 = {category: "misc", detail: "statusCheck"};
            return r2;
          case 688:
            r2 = {category: "misc", detail: "sessionList"};
            return r2;
          case 700:
            r2 = {category: "file", detail: "videoStream"};
            return r2;
          case 712:
            r2 = {category: "image", detail: "imageAttachment"};
            return r2;
          case 724:
            r2 = {category: "chat", detail: "stepRead"};
            return r2;
          case 736:
            r2 = {category: "chat", detail: "textReply"};
            return r2;
          case 748:
            r2 = {category: "chat", detail: "textSent"};
            return r2;
          case 760:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F21337
  function make21337(env) {
    return H.capture(function fn21337(arg1, arg2) {
      const get_day = arg1.day;
      const get_day2 = arg2.day;
      return get_day - get_day2;
    }, env);
  }

  // F21338
  function make21338(env) {
    return H.capture(function fn21338(arg1) {
      const get_day = arg1.day;
      const value = env[0];
      return get_day === value;
    }, env);
  }

  // F21339
  function make21339(env) {
    return H.capture(function fn21339(arg1, arg2) {
      const get_day = arg1.day;
      const get_day2 = arg2.day;
      return get_day - get_day2;
    }, env);
  }

  // F21340
  function make21340(env) {
    return H.capture(function fn21340(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = arg2;
      r3 = r1.bytes;
      r0 = r2.bytes;
      r0 = r3 - r0;
      if (!(r0)) {
        r3 = r2.key;
        r2 = r3.localeCompare;
        r1 = r1.key;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F21341
  function make21341(env) {
    return H.capture(function fn21341(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = arg1;
      r2 = {key: null, bytes: null, share: null};
      r4 = r1.key;
      r2.key = r4;
      r4 = r1.bytes;
      r2.bytes = r4;
      r6 = r3[0];
      r4 = 0;
      r0 = r6 > r4;
      if (r0) {
        r5 = r1.bytes;
        r4 = r5 / r6;
      }
      r2.share = r4;
      r3 = r3[1];
      if (!(r3)) {
        return r2;
      }
      r3 = r1.key;
      r1 = {};
      r8 = r1;
      r7 = r2;
      r2 = H.spread(r8, r7);
      r2 = env.p;
      r2 = r2[4];
      r2 = r2[r3];
      H.own(r1, "category", r2);
      return r1;
    }, env);
  }

  // F21342
  function make21342(env) {
    return H.capture(function fn21342(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r6 = arg1;
      r2 = {key: null, bytes: null, share: null};
      r2.key = r6;
      r4 = r3[0];
      r5 = r4[r6];
      if (!(r5)) {
        r5 = 0;
      }
      r2.bytes = r5;
      r5 = r3[1];
      r0 = 0;
      r1 = r5 > r0;
      r3 = 0;
      if (r1) {
        r4 = r4[r6];
        if (!(r4)) {
          r4 = 0;
        }
        r3 = r4 / r5;
      }
      r2.share = r3;
      return r2;
    }, env);
  }

  // F21343
  function make21343(env) {
    return H.capture(function fn21343(arg1) {
      const get_bytes = arg1.bytes;
      return get_bytes > 0;
    }, env);
  }

  // F21344
  function make21344(env) {
    return H.capture(function fn21344(arg1, arg2) {
      const get_bytes = arg2.bytes;
      const get_bytes2 = arg1.bytes;
      return get_bytes - get_bytes2;
    }, env);
  }

  // F21345
  function make21345(env) {
    return H.capture(function fn21345(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r3 = arg1;
      r4 = r3.day;
      r0 = r2[1];
      r0 = r4 >= r0;
      if (r0) {
        r3 = r3.day;
        r2 = r2[0];
        r0 = r3 <= r2;
      }
      return r0;
    }, env);
  }

  // F21346
  function make21346(env) {
    return H.capture(function fn21346(arg1, arg2) {
      const get_day = arg1.day;
      const get_day2 = arg2.day;
      return get_day - get_day2;
    }, env);
  }

  // F21347
  function make21347(env) {
    return H.capture(function fn21347(arg1) {
      const value = env[0];
      const get_startsWith = value.startsWith;
      return Reflect.apply(get_startsWith, value, [arg1]);
    }, env);
  }

  // F21348
  function make21348(env) {
    return H.capture(function fn21348(arg1) {
      const value = env[0];
      const get_startsWith = value.startsWith;
      return Reflect.apply(get_startsWith, value, [arg1]);
    }, env);
  }

  return make1123(void 0);
};
