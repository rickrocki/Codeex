// Metro 2439 · parseUploadResume
module.exports = function(H) {
  // F2440
  function make2440(env) {
    return H.capture(function module2439(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_parseUploadResume = make16868(void 0);
      scope[2] = fn_parseUploadResume;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HOST_STAGING_TTL_MS = void 0;
      exports.UPLOAD_COMPLETION_TTL_MS = void 0;
      exports.UPLOAD_RESUME_MAX_ENTRIES = void 0;
      exports.UPLOAD_RESUME_TTL_MS = void 0;
      exports.advanceUploadResume = make16867(void 0);
      exports.dropUploadResume = make16872(void 0);
      exports.parseUploadResume = fn_parseUploadResume;
      exports.parseUploadResumeTable = make16869(scope);
      exports.putUploadResume = make16871(scope);
      exports.serializeUploadResumeTable = make16870(void 0);
      exports.uploadResumeKey = make16865(void 0);
      exports.usableUploadResume = make16866(scope);
      exports.HOST_STAGING_TTL_MS = 604800000;
      exports.UPLOAD_RESUME_TTL_MS = 601200000;
      scope[0] = 601200000;
      exports.UPLOAD_COMPLETION_TTL_MS = 604800000;
      scope[1] = 604800000;
      exports.UPLOAD_RESUME_MAX_ENTRIES = 32;
      scope[3] = 32;
      return void 0;
    }, env);
  }

  // F16865 · uploadResumeKey
  function make16865(env) {
    return H.capture(function uploadResumeKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r5 = arg1;
      r3 = r5.dest;
      r12 = "";
      r11 = r12;
      if (r3) {
        r3 = r5.dest;
        r3 = r3.destPath;
        r11 = r12;
        if (!(!(typeof r3 === "string"))) {
          r3 = r5.dest;
          r11 = r3.destPath;
        }
      }
      r3 = r5.dest;
      r10 = r12;
      if (r3) {
        r3 = r5.dest;
        r3 = r3.sessionId;
        r10 = r12;
        if (!(!(typeof r3 === "string"))) {
          r3 = r5.dest;
          r10 = r3.sessionId;
        }
      }
      r4 = globalThis;
      r6 = H.globalValue("Number");
      r3 = r5.mtime;
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r3]);
      r0 = 0;
      r2 = r3 > r0;
      r9 = 0;
      if (r2) {
        r7 = H.globalValue("Math");
        r6 = r7.round;
        r8 = H.globalValue("Number");
        r3 = r5.mtime;
        r3 = Reflect.apply(r8, r1, [r3]);
        r9 = Reflect.apply(r6, r7, [r3]);
      }
      r7 = r5.path;
      r8 = H.globalValue("Math");
      r6 = r8.max;
      r14 = H.globalValue("Math");
      r13 = r14.round;
      r3 = r5.size;
      r3 = Reflect.apply(r13, r14, [r3]);
      r21 = Reflect.apply(r6, r8, [r0, r3]);
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r8 = "\u0000";
      r24 = r12;
      r23 = r7;
      r22 = r8;
      r20 = r8;
      r19 = r9;
      r18 = r8;
      r17 = r11;
      r16 = r8;
      r15 = r10;
      r7 = Reflect.apply(r3, r24, [r23, r22, r21, r20, r19, r18, r17, r16, r15]);
      r6 = r5.transferId;
      r3 = r7;
      if (!(!(typeof r6 === "string"))) {
        r6 = r5.transferId;
        r3 = r7;
        if (r6) {
          r6 = r5.transferId;
          r4 = H.globalValue("HermesInternal");
          r5 = r4.concat;
          r4 = "transfer:";
          r3 = Reflect.apply(r5, r4, [r6, r8, r7]);
        }
      }
      return r3;
    }, env);
  }

  // F16866 · usableUploadResume
  function make16866(env) {
    return H.capture(function usableUploadResume(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (r4) { block = 10; continue; }
            r2 = null;
            return r2;
          case 10:
            r6 = arg2;
            r7 = r4.key;
            r5 = r6.key;
            if (!(r7 === r5)) { block = 705; continue; }
            r7 = r4.total;
            r5 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.round;
            r6 = r6.total;
            r6 = Reflect.apply(r10, r11, [r6]);
            r1 = 0;
            r6 = Reflect.apply(r8, r9, [r1, r6]);
            if (!(r7 === r6)) { block = 701; continue; }
            r6 = r4.uploadId;
            if (r6) { block = 97; continue; }
            r2 = null;
            return r2;
          case 97:
            r8 = H.globalValue("Number");
            r7 = r8.isSafeInteger;
            r6 = r4.received;
            r6 = Reflect.apply(r7, r8, [r6]);
            if (!r6) { block = 697; continue; }
            r6 = r4.received;
            if (r6 < r1) { block = 697; continue; }
            r8 = H.globalValue("Number");
            r7 = r8.isSafeInteger;
            r6 = r4.sentBytes;
            r6 = Reflect.apply(r7, r8, [r6]);
            if (!r6) { block = 693; continue; }
            r6 = r4.sentBytes;
            if (r6 < r1) { block = 693; continue; }
            r7 = r4.sentBytes;
            r6 = r4.total;
            if (r7 > r6) { block = 689; continue; }
            r7 = r4.sentBytes;
            r6 = r4.total;
            if (r7 === r6) { block = 234; continue; }
            r6 = r4.sentBytes;
            r0 = 3;
            r0 = r6 % r0;
            if (!(r0 === r1)) { block = 685; continue; }
          case 234:
            r6 = r4.received;
            if (!(r6 === r1)) { block = 257; continue; }
            r6 = r4.sentBytes;
            if (!(r6 === r1)) { block = 681; continue; }
          case 257:
            r6 = r4.received;
            if (!(r6 > r1)) { block = 280; continue; }
            r6 = r4.sentBytes;
            if (r6 === r1) { block = 677; continue; }
          case 280:
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r6 = r4.at;
            r6 = Reflect.apply(r7, r8, [r6]);
            if (!r6) { block = 673; continue; }
            r6 = r4.at;
            if (r6 <= r1) { block = 673; continue; }
            r6 = r4.chunkSize;
            r2 = void 0;
            if (r6 === r2) { block = 393; continue; }
            r8 = H.globalValue("Number");
            r7 = r8.isSafeInteger;
            r6 = r4.chunkSize;
            r6 = Reflect.apply(r7, r8, [r6]);
            if (!r6) { block = 669; continue; }
            r6 = r4.chunkSize;
            r0 = 3;
            if (r6 < r0) { block = 669; continue; }
            r6 = r4.chunkSize;
            r0 = r6 % r0;
            if (!(r0 === r1)) { block = 669; continue; }
          case 393:
            r6 = r4.pendingBytes;
            if (r6 === r2) { block = 473; continue; }
            r7 = H.globalValue("Number");
            r6 = r7.isSafeInteger;
            r5 = r4.pendingBytes;
            r5 = Reflect.apply(r6, r7, [r5]);
            if (!r5) { block = 665; continue; }
            r5 = r4.pendingBytes;
            if (r5 < r1) { block = 665; continue; }
            r6 = r4.pendingBytes;
            r7 = r4.total;
            r5 = r4.sentBytes;
            r5 = r7 - r5;
            if (r6 > r5) { block = 665; continue; }
          case 473:
            r6 = r4.sentBytes;
            r5 = r4.total;
            if (!(r6 < r5)) { block = 514; continue; }
            r5 = r4.chunkSize;
            if (r5 === r2) { block = 661; continue; }
            r5 = r4.pendingBytes;
            if (r5 === r2) { block = 661; continue; }
          case 514:
            r5 = r4.pendingBytes;
            if (!r5) { block = 565; continue; }
            r6 = r4.sentBytes;
            r5 = r4.pendingBytes;
            r6 = r6 + r5;
            r5 = r4.total;
            if (r6 === r5) { block = 565; continue; }
            r5 = r4.pendingBytes;
            r0 = 3;
            r0 = r5 % r0;
            if (!(r0 === r1)) { block = 657; continue; }
          case 565:
            r5 = r4.completed;
            if (!r5) { block = 609; continue; }
            r6 = r4.sentBytes;
            r5 = r4.total;
            if (!(r6 === r5)) { block = 653; continue; }
            r5 = r4.completed;
            r6 = r5.bytes;
            r5 = r4.total;
            if (!(r6 === r5)) { block = 653; continue; }
          case 609:
            r5 = env;
            r6 = r4.completed;
            if (r6) { block = 627; continue; }
            r2 = r5[0];
            block = 631; continue;
          case 627:
            r2 = r5[1];
          case 631:
            r6 = arg3;
            r5 = r4.at;
            r5 = r6 - r5;
            if (r5 >= r2) { block = 649; continue; }
            return r4;
          case 649:
            r2 = null;
            return r2;
          case 653:
            r2 = null;
            return r2;
          case 657:
            r2 = null;
            return r2;
          case 661:
            r2 = null;
            return r2;
          case 665:
            r2 = null;
            return r2;
          case 669:
            r2 = null;
            return r2;
          case 673:
            r2 = null;
            return r2;
          case 677:
            r2 = null;
            return r2;
          case 681:
            r2 = null;
            return r2;
          case 685:
            r2 = null;
            return r2;
          case 689:
            r2 = null;
            return r2;
          case 693:
            r2 = null;
            return r2;
          case 697:
            r2 = null;
            return r2;
          case 701:
            r2 = null;
            return r2;
          case 705:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F16867 · advanceUploadResume
  function make16867(env) {
    return H.capture(function advanceUploadResume(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r4 = arg2;
      r2 = {};
      r7 = r2;
      r6 = r3;
      r5 = H.spread(r7, r6);
      r5 = r4.received;
      H.own(r2, "received", r5);
      r5 = r4.sentBytes;
      H.own(r2, "sentBytes", r5);
      r4 = r4.chunkSize;
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = r3.chunkSize;
      }
      r3 = arg3;
      H.own(r2, "chunkSize", r4);
      r0 = 0;
      H.own(r2, "pendingBytes", r0);
      H.own(r2, "at", r3);
      r1 = void 0;
      H.own(r2, "completed", r1);
      return r2;
    }, env);
  }

  // F16868 · parseUploadResume
  function make16868(env) {
    return H.capture(function parseUploadResume(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            if (!r8) { block = 1020; continue; }
            if (!(typeof r8 === "object")) { block = 1020; continue; }
            r7 = r8.key;
            r21 = "";
            r17 = r21;
            if (!(typeof r7 === "string")) { block = 42; continue; }
            r17 = r8.key;
          case 42:
            r7 = r8.uploadId;
            r16 = r21;
            if (!(typeof r7 === "string")) { block = 65; continue; }
            r16 = r8.uploadId;
          case 65:
            r7 = r8.total;
            r0 = NaN;
            r11 = r0;
            if (!(typeof r7 === "number")) { block = 125; continue; }
            r7 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r7 = r8.total;
            r7 = Reflect.apply(r9, r10, [r7]);
            r11 = r0;
            if (!r7) { block = 125; continue; }
            r11 = r8.total;
          case 125:
            r7 = r8.received;
            r15 = r0;
            if (!(typeof r7 === "number")) { block = 178; continue; }
            r7 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r7 = r8.received;
            r7 = Reflect.apply(r9, r10, [r7]);
            r15 = r0;
            if (!r7) { block = 178; continue; }
            r15 = r8.received;
          case 178:
            r7 = r8.sentBytes;
            r14 = r0;
            if (!(typeof r7 === "number")) { block = 231; continue; }
            r7 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r7 = r8.sentBytes;
            r7 = Reflect.apply(r9, r10, [r7]);
            r14 = r0;
            if (!r7) { block = 231; continue; }
            r14 = r8.sentBytes;
          case 231:
            r7 = r8.at;
            r9 = r0;
            if (!(typeof r7 === "number")) { block = 281; continue; }
            r7 = globalThis;
            r12 = H.globalValue("Number");
            r10 = r12.isFinite;
            r7 = r8.at;
            r7 = Reflect.apply(r10, r12, [r7]);
            r9 = r0;
            if (!r7) { block = 281; continue; }
            r9 = r8.at;
          case 281:
            if (!r17) { block = 287; continue; }
            if (r16) { block = 291; continue; }
          case 287:
            r3 = null;
            return r3;
          case 291:
            r7 = globalThis;
            r12 = H.globalValue("Number");
            r10 = r12.isSafeInteger;
            r10 = Reflect.apply(r10, r12, [r11]);
            if (!r10) { block = 1016; continue; }
            r2 = 0;
            if (r11 < r2) { block = 1016; continue; }
            r12 = H.globalValue("Number");
            r10 = r12.isSafeInteger;
            r10 = Reflect.apply(r10, r12, [r15]);
            if (!r10) { block = 1012; continue; }
            if (r15 < r2) { block = 1012; continue; }
            r12 = H.globalValue("Number");
            r10 = r12.isSafeInteger;
            r10 = Reflect.apply(r10, r12, [r14]);
            if (!r10) { block = 1008; continue; }
            if (r14 < r2) { block = 1008; continue; }
            if (r14 > r11) { block = 1008; continue; }
            r12 = H.globalValue("Number");
            r10 = r12.isFinite;
            r10 = Reflect.apply(r10, r12, [r9]);
            if (!r10) { block = 1004; continue; }
            if (r9 <= r2) { block = 1004; continue; }
            r10 = r8.chunkSize;
            r4 = void 0;
            r13 = void 0;
            if (r10 === r4) { block = 489; continue; }
            r12 = r8.chunkSize;
            r10 = r0;
            if (!(typeof r12 === "number")) { block = 486; continue; }
            r19 = H.globalValue("Number");
            r18 = r19.isFinite;
            r12 = r8.chunkSize;
            r12 = Reflect.apply(r18, r19, [r12]);
            r10 = r0;
            if (!r12) { block = 486; continue; }
            r10 = r8.chunkSize;
          case 486:
            r13 = r10;
          case 489:
            r10 = r8.pendingBytes;
            r12 = void 0;
            if (r10 === r4) { block = 555; continue; }
            r18 = r8.pendingBytes;
            r10 = r0;
            if (!(typeof r18 === "number")) { block = 552; continue; }
            r20 = H.globalValue("Number");
            r19 = r20.isFinite;
            r18 = r8.pendingBytes;
            r18 = Reflect.apply(r19, r20, [r18]);
            r10 = r0;
            if (!r18) { block = 552; continue; }
            r10 = r8.pendingBytes;
          case 552:
            r12 = r10;
          case 555:
            r6 = r13 !== r4;
            if (!r6) { block = 606; continue; }
            r18 = H.globalValue("Number");
            r10 = r18.isSafeInteger;
            r10 = Reflect.apply(r10, r18, [r13]);
            if (!r10) { block = 1000; continue; }
            r1 = 3;
            if (r13 < r1) { block = 1000; continue; }
            r1 = r13 % r1;
            if (!(r1 === r2)) { block = 1000; continue; }
          case 606:
            r3 = r12 !== r4;
            if (!r3) { block = 654; continue; }
            r18 = H.globalValue("Number");
            r10 = r18.isSafeInteger;
            r10 = Reflect.apply(r10, r18, [r12]);
            if (!r10) { block = 996; continue; }
            if (r12 < r2) { block = 996; continue; }
            r10 = r11 - r14;
            if (r12 > r10) { block = 996; continue; }
          case 654:
            r18 = r8.completed;
            r10 = null;
            if (!r18) { block = 687; continue; }
            r18 = r8.completed;
            r10 = null;
            if (!(typeof r18 === "object")) { block = 687; continue; }
            r10 = r8.completed;
          case 687:
            r20 = r21;
            if (!r10) { block = 714; continue; }
            r18 = r10.path;
            r20 = r21;
            if (!(typeof r18 === "string")) { block = 714; continue; }
            r20 = r10.path;
          case 714:
            r19 = r21;
            if (!r10) { block = 741; continue; }
            r18 = r10.name;
            r19 = r21;
            if (!(typeof r18 === "string")) { block = 741; continue; }
            r19 = r10.name;
          case 741:
            r18 = r0;
            if (!r10) { block = 768; continue; }
            r21 = r10.bytes;
            r18 = r0;
            if (!(typeof r21 === "number")) { block = 768; continue; }
            r18 = r10.bytes;
          case 768:
            r10 = void 0;
            if (!r20) { block = 834; continue; }
            r10 = void 0;
            if (!r19) { block = 834; continue; }
            r21 = H.globalValue("Number");
            r7 = r21.isSafeInteger;
            r7 = Reflect.apply(r7, r21, [r18]);
            r10 = void 0;
            if (!r7) { block = 834; continue; }
            r5 = r18 >= r2;
            r10 = void 0;
            if (!r5) { block = 834; continue; }
            r7 = {path: null, name: null, bytes: null};
            r7.path = r20;
            r7.name = r19;
            r7.bytes = r18;
            r10 = r7;
          case 834:
            r7 = {key: null, uploadId: null, received: null, sentBytes: null, total: null, at: null};
            r7.key = r17;
            r7.uploadId = r16;
            r7.received = r15;
            r7.sentBytes = r14;
            r7.total = r11;
            r7.at = r9;
            if (r6) { block = 875; continue; }
            r9 = {};
            block = 888; continue;
          case 875:
            r11 = {chunkSize: null};
            r11.chunkSize = r13;
            r9 = r11;
          case 888:
            r23 = r7;
            r22 = r9;
            r9 = H.spread(r23, r22);
            if (r3) { block = 905; continue; }
            r9 = {};
            block = 918; continue;
          case 905:
            r11 = {pendingBytes: null};
            r11.pendingBytes = r12;
            r9 = r11;
          case 918:
            r23 = r7;
            r22 = r9;
            r9 = H.spread(r23, r22);
            r8 = r8.byteAck;
            r3 = true;
            if (r8 === r3) { block = 944; continue; }
            r8 = {};
            block = 954; continue;
          case 944:
            r8 = {byteAck: true};
          case 954:
            r23 = r7;
            r22 = r8;
            r8 = H.spread(r23, r22);
            if (r10) { block = 971; continue; }
            r8 = {};
            block = 984; continue;
          case 971:
            r9 = {completed: null};
            r9.completed = r10;
            r8 = r9;
          case 984:
            r23 = r7;
            r22 = r8;
            r8 = H.spread(r23, r22);
            return r7;
          case 996:
            r3 = null;
            return r3;
          case 1000:
            r3 = null;
            return r3;
          case 1004:
            r3 = null;
            return r3;
          case 1008:
            r3 = null;
            return r3;
          case 1012:
            r3 = null;
            return r3;
          case 1016:
            r3 = null;
            return r3;
          case 1020:
            r3 = null;
            return r3;
        }
      }
    }, env);
  }

  // F16869 · parseUploadResumeTable
  function make16869(env) {
    return H.capture(function parseUploadResumeTable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r9 = arg1;
              r3 = void 0;
              r1 = void 0;
              r6 = void 0;
              r5 = void 0;
              r4 = void 0;
              if (r9) { block = 23; continue; }
              r0 = {};
              return r0;
            case 23:
              handler = 258;
              r2 = globalThis;
              r8 = H.globalValue("JSON");
              r0 = r8.parse;
              r1 = Reflect.apply(r0, r8, [r9]);
              handler = -1;
              r0 = r1;
              if (!r0) { block = 254; continue; }
              r0 = r1;
              if (!(typeof r0 === "object")) { block = 254; continue; }
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r0 = r1;
              r0 = Reflect.apply(r8, r9, [r0]);
              if (r0) { block = 254; continue; }
              r0 = {};
              r8 = H.globalValue("Object");
              r2 = r8.entries;
              r8 = Reflect.apply(r2, r8, [r1]);
              r1 = r8;
              r2 = H.begin(r1);
            case 110:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r3) { block = 252; continue; }
              handler = 245;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r3;
              r10 = void 0;
              if (r9) { block = 155; continue; }
              r10 = r12;
            case 155:
              handler = 245;
              r6 = r10;
              r10 = void 0;
              if (r9) { block = 188; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r3;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 188; continue; }
              r10 = r12;
              r9 = r11;
            case 188:
              handler = 245;
              r5 = r10;
              if (r9) { block = 197; continue; }
              H.close(r8, false);
            case 197:
              handler = 245;
              r9 = r7[2];
              r8 = r5;
              r8 = Reflect.apply(r9, r3, [r8]);
              r4 = r8;
              if (!r8) { block = 240; continue; }
              r8 = r4;
              r9 = r8.key;
              r8 = r6;
              if (!(r9 === r8)) { block = 240; continue; }
              r9 = r6;
              r8 = r4;
              r0[r9] = r8;
            case 240:
              handler = 245;
              block = 110; continue;
            case 245:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 252:
              handler = -1;
              return r0;
            case 254:
              handler = -1;
              r0 = {};
              return r0;
            case 258:
              handler = -1;
              r0 = caught;
              r0 = {};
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

  // F16870 · serializeUploadResumeTable
  function make16870(env) {
    return H.capture(function serializeUploadResumeTable(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      return Reflect.apply(get_stringify, global_JSON, [arg1]);
    }, env);
  }

  // F16871 · putUploadResume
  function make16871(env) {
    return H.capture(function putUploadResume(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = H.scope(null);
              r2 = arg2;
              r0 = {};
              r6 = arg1;
              r7 = r0;
              r1 = H.spread(r7, r6);
              r1 = r2.key;
              H.own(r0, r1, r2, true);
              r3[0] = r0;
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r1 = Reflect.apply(r1, r2, [r0]);
              r4 = r1.length;
              r2 = env;
              r2 = r2[3];
              if (r4 <= r2) { block = 144; continue; }
              r4 = r1.sort;
              r3 = make27313(r3);
              r4 = Reflect.apply(r4, r1, [r3]);
              r3 = r4.slice;
              r1 = r1.length;
              r2 = r1 - r2;
              r1 = 0;
              r1 = Reflect.apply(r3, r4, [r1, r2]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 114:
              handler = -1;
              r4 = r3;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 142; continue; }
              handler = 135;
              r4 = delete r0[r4];
              block = 114; continue;
            case 135:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 142:
              handler = -1;
              return r0;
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

  // F16872 · dropUploadResume
  function make16872(env) {
    return H.capture(function dropUploadResume(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = arg2;
      r0 = r2 in r3;
      if (!(r0)) {
        return r3;
      }
      r1 = {};
      r5 = r1;
      r4 = r3;
      r3 = H.spread(r5, r4);
      r0 = delete r1[r2];
      return r1;
    }, env);
  }

  // F27313
  function make27313(env) {
    return H.capture(function fn27313(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg1];
      const get_at = value2.at;
      const value3 = value[arg2];
      const get_at2 = value3.at;
      return get_at - get_at2;
    }, env);
  }

  return make2440(void 0);
};
