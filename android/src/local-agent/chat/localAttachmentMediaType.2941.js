// Metro 2941 · localAttachmentMediaType
module.exports = function(H) {
  // F2942
  function make2942(env) {
    return H.capture(function module2941(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_localAttachmentMediaType = make18939(scope);
      scope[1] = fn_localAttachmentMediaType;
      const fn_localAttachmentUri = make18940(void 0);
      scope[2] = fn_localAttachmentUri;
      scope[3] = make18941(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.localAttachmentMediaType = fn_localAttachmentMediaType;
      exports.localAttachmentUri = fn_localAttachmentUri;
      exports.localChatMessages = make18942(scope);
      exports.localMediaTypeForName = make18938(scope);
      const value2 = {png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml", heic: "image/heic", pdf: "application/pdf", txt: "text/plain", md: "text/markdown", markdown: "text/markdown", json: "application/json", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", mp4: "video/mp4", m4v: "video/x-m4v", mov: "video/quicktime", webm: "video/webm", avi: "video/x-msvideo"};
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F18938 · localMediaTypeForName
  function make18938(env) {
    return H.capture(function localMediaTypeForName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[1];
      r3 = void 0;
      if (!(!(r5 === r3))) {
        r5 = "file";
      }
      r6 = arg1;
      r4 = r6.split;
      r2 = ".";
      r4 = Reflect.apply(r4, r6, [r2]);
      r2 = r4.pop;
      r4 = Reflect.apply(r2, r4, []);
      r0 = null;
      r1 = r4 == r0;
      r3 = void 0;
      if (!(r1)) {
        r2 = r4.toLowerCase;
        r3 = Reflect.apply(r2, r4, []);
      }
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r2 = env;
      r2 = r2[0];
      r2 = r2[r3];
      if (!(!(r2 == r0))) {
        r3 = "application/octet-stream";
        r4 = "image";
        if (!(!(r5 === r4))) {
          r3 = "image/jpeg";
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F18939 · localAttachmentMediaType
  function make18939(env) {
    return H.capture(function localAttachmentMediaType(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r6 = r2.name;
      r2 = r2.kind;
      r5 = "file";
      r4 = "image";
      if (!(!(r2 === r4))) {
        r5 = r4;
      }
      r3 = r6.split;
      r2 = ".";
      r3 = Reflect.apply(r3, r6, [r2]);
      r2 = r3.pop;
      r6 = Reflect.apply(r2, r3, []);
      r0 = null;
      r1 = r6 == r0;
      r3 = void 0;
      if (!(r1)) {
        r2 = r6.toLowerCase;
        r3 = Reflect.apply(r2, r6, []);
      }
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r2 = env;
      r2 = r2[0];
      r2 = r2[r3];
      if (!(!(r2 == r0))) {
        r3 = "application/octet-stream";
        if (!(!(r5 === r4))) {
          r3 = "image/jpeg";
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F18940 · localAttachmentUri
  function make18940(env) {
    return H.capture(function localAttachmentUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r0 = r1.path;
      if (!(r0)) {
        r0 = r1.remoteUrl;
        return r0;
      }
      r3 = r1.path;
      r0 = r3.startsWith;
      r2 = "file://";
      r0 = Reflect.apply(r0, r3, [r2]);
      r1 = r1.path;
      if (!(r0)) {
        r0 = globalThis;
        r0 = H.globalValue("HermesInternal");
        r0 = r0.concat;
        r0 = Reflect.apply(r0, r2, [r1]);
      } else {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F18941 · toolCallBlockOf
  function make18941(env) {
    return H.capture(function toolCallBlockOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r0 = {type: "tool-call", callId: null, name: null, state: null};
      r1 = r3.id;
      r0.callId = r1;
      r1 = r3.name;
      r0.name = r1;
      r4 = r3.status;
      r1 = "ok";
      r2 = "done";
      if (!(r4 === r2)) {
        r4 = r3.status;
        r1 = "running";
        r2 = "failed";
        if (!(!(r4 === r2))) {
          r1 = "error";
        }
      }
      r0.state = r1;
      r1 = r3.detail;
      if (!(r1)) {
        r1 = {};
      } else {
        r2 = {output: null};
        r3 = r3.detail;
        r2.output = r3;
        r1 = r2;
      }
      r7 = r0;
      r6 = r1;
      r1 = H.spread(r7, r6);
      return r0;
    }, env);
  }

  // F18942 · localChatMessages
  function make18942(env) {
    return H.capture(function localChatMessages(arg1) {
      const scope = H.scope(env);
      scope[0] = 0;
      const get_map = arg1.map;
      const value = make29771(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F29771
  function make29771(env) {
    return H.capture(function fn29771(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r10 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r3 = r1.role;
              r2 = "user";
              if (!(r3 === r2)) { block = 42; continue; }
              r3 = r0[0];
              r2 = 1;
              r2 = r3 + r2;
              r0[0] = r2;
            case 42:
              handler = -1;
              r4 = r0[0];
              if (r4) { block = 52; continue; }
              r4 = 1;
            case 52:
              handler = -1;
              r5 = [];
              r0 = r1.text;
              if (!r0) { block = 93; continue; }
              r2 = r5.push;
              r0 = {type: "text", text: null};
              r3 = r1.text;
              r0.text = r3;
              r0 = Reflect.apply(r2, r5, [r0]);
            case 93:
              handler = -1;
              r0 = r1.thinking;
              if (!r0) { block = 132; continue; }
              r2 = r5.push;
              r0 = {type: "reasoning", text: null};
              r3 = r1.thinking;
              r0.text = r3;
              r0 = Reflect.apply(r2, r5, [r0]);
            case 132:
              handler = -1;
              r3 = r1.steps;
              r8 = null;
              if (!(r3 == r8)) { block = 148; continue; }
              r3 = [];
            case 148:
              handler = -1;
              r0 = r3;
              r2 = H.begin(r0);
              r9 = env.p;
            case 157:
              handler = -1;
              r3 = r0;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r3 = r2;
              if (r3 === r10) { block = 199; continue; }
              handler = 192;
              r6 = r5.push;
              r3 = r9[3];
              r3 = Reflect.apply(r3, r10, [r7]);
              r3 = Reflect.apply(r6, r5, [r3]);
              block = 157; continue;
            case 192:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 199:
              handler = -1;
              r3 = [];
              r2 = [];
              r0 = r1.attachments;
              r7 = r0;
              r6 = H.begin(r7);
              r0 = "image";
            case 223:
              handler = -1;
              r14 = r7;
              step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
              r15 = r6;
              if (r15 === r10) { block = 467; continue; }
              handler = 460;
              r13 = r14;
              r15 = r9[2];
              r12 = Reflect.apply(r15, r10, [r14]);
              r15 = r9[1];
              r11 = Reflect.apply(r15, r10, [r14]);
              r14 = r14.kind;
              if (!(r14 === r0)) { block = 276; continue; }
              r14 = r12;
              if (r14) { block = 333; continue; }
            case 276:
              handler = 460;
              r15 = r2.push;
              r14 = {name: null, mediaType: null, size: null, uri: null};
              r16 = r13;
              r17 = r16.name;
              r14.name = r17;
              r17 = r11;
              r14.mediaType = r17;
              r16 = r16.size;
              r14.size = r16;
              r16 = r12;
              r14.uri = r16;
              r14 = Reflect.apply(r15, r2, [r14]);
              block = 455; continue;
            case 333:
              handler = 460;
              r15 = r3.push;
              r14 = {mediaType: null, uri: null};
              r16 = r11;
              r14.mediaType = r16;
              r16 = r12;
              r14.uri = r16;
              r16 = r13;
              r16 = r16.name;
              if (r16) { block = 373; continue; }
              r16 = {};
              block = 394; continue;
            case 373:
              handler = 460;
              r17 = {name: null};
              r18 = r13;
              r18 = r18.name;
              r17.name = r18;
              r16 = r17;
            case 394:
              handler = 460;
              r20 = r14;
              r19 = r16;
              r16 = H.spread(r20, r19);
              r16 = r13;
              r16 = r16.size;
              if (r16) { block = 419; continue; }
              r16 = {};
              block = 440; continue;
            case 419:
              handler = 460;
              r17 = {bytes: null};
              r18 = r13;
              r18 = r18.size;
              r17.bytes = r18;
              r16 = r17;
            case 440:
              handler = 460;
              r20 = r14;
              r19 = r16;
              r16 = H.spread(r20, r19);
              r14 = Reflect.apply(r15, r3, [r14]);
            case 455:
              handler = 460;
              block = 223; continue;
            case 460:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 467:
              handler = -1;
              r7 = arg2;
              r0 = {id: null, role: null, text: null, blocks: null, seq: null, time: null, turn: null, localStatus: null, localErrorCode: null, localStopped: null, localThinking: null};
              r6 = r1.id;
              r0.id = r6;
              r6 = r1.role;
              r0.role = r6;
              r6 = r1.text;
              r0.text = r6;
              r0.blocks = r5;
              r5 = 1;
              r6 = r7 + r5;
              r0.seq = r6;
              r6 = r1.at;
              if (!(r6 == r8)) { block = 535; continue; }
              r6 = r7 + r5;
            case 535:
              handler = -1;
              r0.time = r6;
              r0.turn = r4;
              r4 = r1.status;
              r0.localStatus = r4;
              r4 = r1.errorCode;
              r0.localErrorCode = r4;
              r6 = r1.stopped;
              r4 = true;
              r4 = r6 === r4;
              r0.localStopped = r4;
              r4 = r1.thinking;
              r0.localThinking = r4;
              r4 = r1.siblingCount;
              if (!(r4 > r5)) { block = 630; continue; }
              r4 = {count: null, index: null};
              r5 = r1.siblingCount;
              r4.count = r5;
              r5 = r1.siblingIndex;
              r4.index = r5;
              r0.localSiblings = r4;
            case 630:
              handler = -1;
              r4 = r3.length;
              if (!r4) { block = 644; continue; }
              r0.images = r3;
            case 644:
              handler = -1;
              r3 = r2.length;
              if (!r3) { block = 658; continue; }
              r0.localFiles = r2;
            case 658:
              handler = -1;
              r2 = r1.steps;
              if (!r2) { block = 695; continue; }
              r2 = r1.steps;
              r2 = r2.length;
              if (!r2) { block = 695; continue; }
              r2 = r1.steps;
              r0.localSteps = r2;
            case 695:
              handler = -1;
              r2 = r1.usage;
              if (!r2) { block = 716; continue; }
              r2 = r1.usage;
              r0.usage = r2;
            case 716:
              handler = -1;
              r2 = r1.timing;
              if (!r2) { block = 737; continue; }
              r1 = r1.timing;
              r0.timing = r1;
            case 737:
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

  return make2942(void 0);
};
