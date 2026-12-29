// Metro 2907 · useAttachmentUri
module.exports = function(H) {
  // F2908
  function make2908(env) {
    return H.capture(function module2907(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAttachmentUri = make18748(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18748 · useAttachmentUri
  function make18748(env) {
    return H.capture(function useAttachmentUri(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r13 = H.scope(env);
            r17 = arg1;
            r13[0] = r17;
            r15 = arg2;
            r13[1] = r15;
            r16 = arg3;
            r13[2] = r16;
            r11 = arg4;
            r13[3] = r11;
            r9 = arg5;
            r13[4] = r9;
            r12 = r4[0];
            r7 = r4[1];
            r5 = r7[1];
            r1 = void 0;
            r5 = Reflect.apply(r12, r1, [r5]);
            r5 = r5.c;
            r0 = 23;
            r6 = Reflect.apply(r5, r1, [r0]);
            r5 = r6[0];
            if (!(r5 === r17)) { block = 95; continue; }
            r5 = r6[1];
            if (!(r5 === r15)) { block = 95; continue; }
            r10 = r6[2];
            block = 150; continue;
          case 95:
            r5 = void 0;
            if (!r17) { block = 127; continue; }
            r5 = void 0;
            if (!r15) { block = 127; continue; }
            r8 = {session: null, sessionId: null};
            r14 = r17.session;
            r8.session = r14;
            r8.sessionId = r15;
            r5 = r8;
          case 127:
            r0 = 0;
            r6[r0] = r17;
            r0 = 1;
            r6[r0] = r15;
            r0 = 2;
            r6[r0] = r5;
            r10 = r5;
          case 150:
            r5 = r6[3];
            if (!(r5 === r16)) { block = 180; continue; }
            r5 = r6[4];
            if (!(r5 === r11)) { block = 180; continue; }
            r5 = r6[5];
            if (!(r5 === r9)) { block = 180; continue; }
            r5 = r6[6];
            block = 241; continue;
          case 180:
            r8 = void 0;
            if (!r16) { block = 210; continue; }
            r14 = {attachmentId: null, mediaType: null, seedData: null};
            r14.attachmentId = r16;
            r14.mediaType = r11;
            r14.seedData = r9;
            r8 = r14;
          case 210:
            r0 = 3;
            r6[r0] = r16;
            r0 = 4;
            r6[r0] = r11;
            r0 = 5;
            r6[r0] = r9;
            r0 = 6;
            r6[r0] = r8;
            r5 = r8;
          case 241:
            r8 = r7[2];
            r8 = Reflect.apply(r12, r1, [r8]);
            r8 = r8.useImageResource;
            r7 = r7[3];
            r7 = Reflect.apply(r12, r1, [r7]);
            r21 = r7.attachmentResource;
            r22 = void 0;
            r20 = r10;
            r19 = r5;
            r18 = r17;
            r8 = Reflect.apply(r8, r22, [r21, r20, r19, r18]);
            r7 = r6[7];
            if (!(r7 === r17)) { block = 336; continue; }
            r7 = r6[8];
            if (!(r7 === r16)) { block = 336; continue; }
            r7 = r6[9];
            if (!(r7 === r11)) { block = 336; continue; }
            r7 = r6[10];
            if (!(r7 === r9)) { block = 336; continue; }
            r7 = r6[11];
            if (!(r7 === r15)) { block = 336; continue; }
            r12 = r6[12];
            r7 = r6[13];
            block = 420; continue;
          case 336:
            r13 = make29601(r13);
            r14 = [];
            r14[0] = r17;
            r14[1] = r15;
            r14[2] = r16;
            r14[3] = r11;
            r14[4] = r9;
            r0 = 7;
            r6[r0] = r17;
            r0 = 8;
            r6[r0] = r16;
            r0 = 9;
            r6[r0] = r11;
            r0 = 10;
            r6[r0] = r9;
            r0 = 11;
            r6[r0] = r15;
            r0 = 12;
            r6[r0] = r13;
            r0 = 13;
            r6[r0] = r14;
            r7 = r14;
            r12 = r13;
          case 420:
            r4 = r4[2];
            r4 = r4.useEffect;
            r4 = Reflect.apply(r4, r1, [r12, r7]);
            r12 = r8.view;
            r4 = r6[14];
            if (!(r4 === r12)) { block = 490; continue; }
            r4 = r6[15];
            if (!(r4 === r11)) { block = 490; continue; }
            r4 = r6[16];
            if (!(r4 === r10)) { block = 490; continue; }
            r4 = r6[17];
            if (!(r4 === r9)) { block = 490; continue; }
            r4 = r6[18];
            if (!(r4 === r5)) { block = 490; continue; }
            r7 = r6[19];
            block = 729; continue;
          case 490:
            r2 = null;
            r3 = r12 == r2;
            r13 = void 0;
            if (r3) { block = 506; continue; }
            r13 = r12.phase;
          case 506:
            r4 = "ready";
            if (!(r13 === r4)) { block = 525; continue; }
            r4 = r12.uri;
            if (r4) { block = 662; continue; }
          case 525:
            if (r9) { block = 611; continue; }
            if (!r10) { block = 599; continue; }
            if (!r5) { block = 599; continue; }
            r3 = r12 == r2;
            r13 = void 0;
            if (r3) { block = 548; continue; }
            r13 = r12.phase;
          case 548:
            r4 = "missing";
            if (!(r13 === r4)) { block = 565; continue; }
            r4 = r12.retryAt;
            if (!r4) { block = 599; continue; }
          case 565:
            r2 = r12 == r2;
            r13 = void 0;
            if (r2) { block = 579; continue; }
            r13 = r12.phase;
          case 579:
            r4 = "tooLarge";
            if (r13 === r4) { block = 599; continue; }
            r4 = {status: "loading"};
            block = 609; continue;
          case 599:
            r4 = {status: "missing"};
          case 609:
            block = 660; continue;
          case 611:
            r13 = {status: "ready", uri: null};
            r14 = globalThis;
            r14 = H.globalValue("HermesInternal");
            r16 = r14.concat;
            r15 = ";base64,";
            r14 = "data:";
            r14 = Reflect.apply(r16, r14, [r11, r15, r9]);
            r13.uri = r14;
            r4 = r13;
          case 660:
            block = 684; continue;
          case 662:
            r13 = {status: "ready", uri: null};
            r14 = r12.uri;
            r13.uri = r14;
            r4 = r13;
          case 684:
            r0 = 14;
            r6[r0] = r12;
            r0 = 15;
            r6[r0] = r11;
            r0 = 16;
            r6[r0] = r10;
            r0 = 17;
            r6[r0] = r9;
            r0 = 18;
            r6[r0] = r5;
            r0 = 19;
            r6[r0] = r4;
            r7 = r4;
          case 729:
            r5 = r6[20];
            r4 = r8.retry;
            if (!(r5 === r4)) { block = 757; continue; }
            r4 = r6[21];
            if (!(r4 === r7)) { block = 757; continue; }
            r4 = r6[22];
            block = 807; continue;
          case 757:
            r5 = {view: null, retry: null};
            r5.view = r7;
            r9 = r8.retry;
            r5.retry = r9;
            r8 = r8.retry;
            r0 = 20;
            r6[r0] = r8;
            r0 = 21;
            r6[r0] = r7;
            r0 = 22;
            r6[r0] = r5;
            r4 = r5;
          case 807:
            return r4;
        }
      }
    }, env);
  }

  // F29601 · t2
  function make29601(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r2 = r1[0];
      if (r2) {
        r6 = r1[1];
        if (r6) {
          r5 = r1[2];
          if (r5) {
            r4 = r1[4];
            if (r4) {
              r3 = env.p;
              r7 = r3[0];
              r3 = r3[1];
              r3 = r3[3];
              r0 = void 0;
              r3 = Reflect.apply(r7, r0, [r3]);
              r3 = r3.seedAttachment;
              r12 = r2.session;
              r9 = r1[3];
              r13 = void 0;
              r11 = r6;
              r10 = r5;
              r8 = r4;
              r1 = Reflect.apply(r3, r13, [r12, r11, r10, r9, r8]);
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2908(void 0);
};
