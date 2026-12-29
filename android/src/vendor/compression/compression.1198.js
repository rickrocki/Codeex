// Metro 1198 · compression
module.exports = function(H) {
  // F1199
  function make1199(env) {
    return H.capture(function module1198(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(env);
              r4 = exports;
              r0 = void 0;
              r1 = make9105(r0);
              r2[68] = r1;
              r16 = make9106(r2);
              r2[71] = r16;
              r15 = make9107(r2);
              r2[72] = r15;
              r10 = make9108(r2);
              r2[75] = r10;
              r9 = make9109(r2);
              r2[76] = r9;
              r12 = make9110(r2);
              r11 = make9111(r2);
              r2[78] = r11;
              r14 = make9112(r2);
              r2[81] = r14;
              r13 = make9113(r2);
              r2[82] = r13;
              r1 = make9115(r2);
              r2[84] = r1;
              r6 = make9116(r2);
              r2[87] = r6;
              r5 = make9117(r2);
              r2[88] = r5;
              r7 = make9120(r2);
              r2[95] = r7;
              r8 = make9121(r2);
              r2[96] = r8;
              r3 = globalThis;
              r20 = H.globalValue("Object");
              r19 = r20.defineProperty;
              r18 = "__esModule";
              r17 = {value: true};
              r17 = Reflect.apply(r19, r20, [r4, r18, r17]);
              r4.AsyncCompress = r0;
              r4.AsyncDecompress = r0;
              r4.AsyncDeflate = r0;
              r4.AsyncGunzip = r0;
              r4.AsyncGzip = r0;
              r4.AsyncInflate = r0;
              r4.AsyncUnzipInflate = r0;
              r4.AsyncUnzlib = r0;
              r4.AsyncZipDeflate = r0;
              r4.AsyncZlib = r0;
              r4.Compress = r0;
              r4.DecodeUTF8 = r0;
              r4.Decompress = r0;
              r4.Deflate = r0;
              r4.EncodeUTF8 = r0;
              r4.FlateErrorCode = r0;
              r4.Gunzip = r0;
              r4.Gzip = r0;
              r4.Inflate = r0;
              r4.Unzip = r0;
              r4.UnzipInflate = r0;
              r4.UnzipPassThrough = r0;
              r4.Unzlib = r0;
              r4.Zip = r0;
              r4.ZipDeflate = r0;
              r4.ZipPassThrough = r0;
              r4.Zlib = r0;
              r17 = make9118(r2);
              r4.decompress = r17;
              r17 = make9119(r2);
              r4.decompressSync = r17;
              r4.deflate = r16;
              r4.deflateSync = r15;
              r4.gunzip = r14;
              r4.gunzipSync = r13;
              r4.gzip = r12;
              r4.compress = r12;
              r4.gzipSync = r11;
              r4.compressSync = r11;
              r4.inflate = r10;
              r4.inflateSync = r9;
              r4.strFromU8 = r8;
              r4.strToU8 = r7;
              r7 = make9124(r2);
              r4.unzip = r7;
              r7 = make9125(r2);
              r4.unzipSync = r7;
              r4.unzlib = r6;
              r4.unzlibSync = r5;
              r5 = make9122(r2);
              r4.zip = r5;
              r5 = make9123(r2);
              r4.zipSync = r5;
              r5 = make9114(r2);
              r4.zlib = r5;
              r4.zlibSync = r1;
              r1 = {};
              r2[0] = r1;
              r1 = make9126(r2);
              r2[1] = r1;
              r6 = H.globalValue("Uint8Array");
              r2[2] = r6;
              r1 = H.globalValue("Uint16Array");
              r2[3] = r1;
              r9 = H.globalValue("Int32Array");
              r2[4] = r9;
              r7 = void 0;
              r26 = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0];
              r27 = r7;
              r5 = Reflect.construct(r6, [r26]);
              r5 = H.isObject(r5) ? r5 : r7;
              r2[5] = r5;
              r8 = void 0;
              r26 = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0];
              r27 = r8;
              r7 = Reflect.construct(r6, [r26]);
              r8 = H.isObject(r7) ? r7 : r8;
              r2[6] = r8;
              r10 = void 0;
              r26 = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
              r27 = r10;
              r7 = Reflect.construct(r6, [r26]);
              r7 = H.isObject(r7) ? r7 : r10;
              r2[7] = r7;
              r7 = make9127(r2);
              r21 = 2;
              r5 = Reflect.apply(r7, r0, [r5, r21]);
              r12 = r5.b;
              r2[8] = r12;
              r11 = r5.r;
              r2[9] = r11;
              r10 = 28;
              r5 = 258;
              r12[r10] = r5;
              r11[r5] = r10;
              r5 = 0;
              r7 = Reflect.apply(r7, r0, [r8, r5]);
              r8 = r7.b;
              r2[10] = r8;
              r7 = r7.r;
              r2[11] = r7;
              r7 = void 0;
              r20 = 32768;
              r27 = r7;
              r26 = r20;
              r1 = Reflect.construct(r1, [r26]);
              r19 = H.isObject(r1) ? r1 : r7;
              r2[12] = r19;
              r1 = 1;
              r18 = 21845;
              r17 = 43690;
              r16 = 13107;
              r15 = 52428;
              r14 = 4;
              r12 = 3855;
              r11 = 61680;
              r13 = 8;
              r10 = 255;
              r8 = 65280;
              r7 = 0;
            case 812:
              handler = -1;
              r22 = r7 & r18;
              r23 = r22 << r1;
              r22 = r7 & r17;
              r22 = r22 >> r1;
              r22 = r22 | r23;
              r23 = r22 & r16;
              r23 = r23 << r21;
              r22 = r22 & r15;
              r22 = r22 >> r21;
              r22 = r22 | r23;
              r23 = r22 & r12;
              r23 = r23 << r14;
              r22 = r22 & r11;
              r22 = r22 >> r14;
              r22 = r22 | r23;
              r23 = r22 & r10;
              r23 = r23 << r13;
              r22 = r22 & r8;
              r22 = r22 >> r13;
              r22 = r22 | r23;
              r22 = r22 >> r1;
              r19[r7] = r22;
              r7 = r7 + r1;
              if (r7 < r20) { block = 812; continue; }
              r10 = make9128(r2);
              r2[13] = r10;
              r11 = void 0;
              r8 = 288;
              r27 = r11;
              r26 = r8;
              r7 = Reflect.construct(r6, [r26]);
              r12 = H.isObject(r7) ? r7 : r11;
              r2[14] = r12;
              r18 = 144;
              r11 = 9;
              r17 = 256;
              r16 = 7;
              r15 = 280;
              r14 = 0;
            case 968:
              handler = -1;
              r12[r14] = r13;
              r14 = r14 + r1;
              r7 = r18;
              if (r14 < r7) { block = 968; continue; }
            case 983:
              handler = -1;
              r12[r7] = r11;
              r7 = r7 + r1;
              r14 = r17;
              if (r7 < r14) { block = 983; continue; }
            case 998:
              handler = -1;
              r12[r14] = r16;
              r14 = r14 + r1;
              r7 = r15;
              if (r14 < r7) { block = 998; continue; }
            case 1013:
              handler = -1;
              r12[r7] = r13;
              r7 = r7 + r1;
              if (r7 < r8) { block = 1013; continue; }
              r8 = void 0;
              r14 = 32;
              r27 = r8;
              r26 = r14;
              r7 = Reflect.construct(r6, [r26]);
              r8 = H.isObject(r7) ? r7 : r8;
              r2[15] = r8;
              r7 = 5;
              r13 = 0;
            case 1055:
              handler = -1;
              r8[r13] = r7;
              r13 = r13 + r1;
              if (r13 < r14) { block = 1055; continue; }
              r13 = Reflect.apply(r10, r0, [r12, r11, r5]);
              r2[16] = r13;
              r11 = Reflect.apply(r10, r0, [r12, r11, r1]);
              r2[17] = r11;
              r11 = Reflect.apply(r10, r0, [r8, r7, r5]);
              r2[18] = r11;
              r7 = Reflect.apply(r10, r0, [r8, r7, r1]);
              r2[19] = r7;
              r7 = make9129(r0);
              r2[20] = r7;
              r7 = make9130(r0);
              r2[21] = r7;
              r7 = make9131(r0);
              r2[22] = r7;
              r7 = make9132(r0);
              r2[23] = r7;
              r7 = make9133(r2);
              r2[24] = r7;
              r7 = {UnexpectedEOF: 0, InvalidBlockType: 1, InvalidLengthLiteral: 2, InvalidDistance: 3, StreamFinished: 4, NoStreamHandler: 5, InvalidHeader: 6, NoCallback: 7, InvalidUTF8: 8, InvalidExtraField: 9, InvalidDate: 10, FilenameTooLong: 11, StreamFinishing: 12, InvalidZipData: 13, UnknownCompressionMethod: 14, CommentTooLong: 15};
              r4.FlateErrorCode = r7;
              r7 = ["unexpected EOF", "invalid block type", "invalid length/literal", "invalid distance", "stream finished", "no stream handler"];
              r8 = "no callback";
              r7[7] = r8;
              r8 = "invalid UTF-8 data";
              r7[8] = r8;
              r8 = "invalid extra field";
              r7[9] = r8;
              r8 = "date not in range 1980-2099";
              r7[10] = r8;
              r8 = "filename too long";
              r7[11] = r8;
              r8 = "stream finishing";
              r7[12] = r8;
              r8 = "invalid zip data";
              r7[13] = r8;
              r8 = "comment too long";
              r7[14] = r8;
              r2[25] = r7;
              r7 = make9134(r2);
              r2[26] = r7;
              r7 = make9135(r2);
              r2[27] = r7;
              r7 = make9136(r0);
              r2[28] = r7;
              r7 = make9137(r0);
              r2[29] = r7;
              r7 = make9138(r2);
              r2[30] = r7;
              r7 = make9139(r2);
              r2[31] = r7;
              r7 = make9140(r2);
              r2[32] = r7;
              r7 = make9141(r0);
              r2[33] = r7;
              r7 = make9142(r2);
              r2[34] = r7;
              r7 = make9143(r2);
              r2[35] = r7;
              r8 = void 0;
              r26 = [65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632];
              r27 = r8;
              r7 = Reflect.construct(r9, [r26]);
              r7 = H.isObject(r7) ? r7 : r8;
              r2[36] = r7;
              r7 = void 0;
              r27 = r7;
              r26 = 0;
              r6 = Reflect.construct(r6, [r26]);
              r8 = H.isObject(r6) ? r6 : r7;
              r2[37] = r8;
              r6 = make9144(r2);
              r2[38] = r6;
              r6 = make9145(r0);
              r6 = Reflect.apply(r6, r0, []);
              r2[39] = r6;
              r6 = make9146(r2);
              r2[40] = r6;
              r6 = make9147(r0);
              r2[41] = r6;
              r6 = make9148(r2);
              r2[42] = r6;
              r6 = make9149(r0);
              r2[43] = r6;
              r6 = make9150(r0);
              r2[44] = r6;
              r6 = [];
              r2[45] = r6;
              r6 = make9151(r2);
              r2[46] = r6;
              r6 = make9152(r2);
              r2[47] = r6;
              r6 = make9153(r2);
              r2[48] = r6;
              r6 = make9154(r2);
              r2[49] = r6;
              r6 = make9155(r2);
              r2[50] = r6;
              r6 = make9156(r2);
              r2[51] = r6;
              r6 = make9157(r2);
              r2[52] = r6;
              r6 = make9158(r0);
              r2[53] = r6;
              r6 = make9159(r2);
              r2[54] = r6;
              r6 = make9160(r2);
              r2[55] = r6;
              r6 = make9161(r2);
              r2[56] = r6;
              r6 = make9162(r0);
              r2[57] = r6;
              r6 = make9163(r0);
              r2[58] = r6;
              r6 = make9164(r2);
              r2[59] = r6;
              r6 = make9165(r0);
              r2[60] = r6;
              r6 = make9166(r0);
              r2[61] = r6;
              r6 = make9167(r2);
              r2[62] = r6;
              r6 = make9168(r2);
              r2[63] = r6;
              r6 = make9169(r0);
              r2[64] = r6;
              r6 = make9170(r0);
              r2[65] = r6;
              r6 = make9171(r2);
              r2[66] = r6;
              r6 = make9172(r2);
              r2[67] = r6;
              r6 = make9173(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.Deflate = r6;
              r2[69] = r6;
              r6 = make9174(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.AsyncDeflate = r6;
              r2[70] = r6;
              r6 = make9175(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.Inflate = r6;
              r2[73] = r6;
              r6 = make9176(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.AsyncInflate = r6;
              r2[74] = r6;
              r6 = make9177(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.Gzip = r6;
              r4.Compress = r6;
              r2[77] = r6;
              r6 = make9178(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.AsyncGzip = r6;
              r4.AsyncCompress = r6;
              r6 = make9179(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.Gunzip = r6;
              r2[79] = r6;
              r6 = make9180(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.AsyncGunzip = r6;
              r2[80] = r6;
              r6 = make9181(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.Zlib = r6;
              r2[83] = r6;
              r6 = make9182(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.AsyncZlib = r6;
              r6 = make9183(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.Unzlib = r6;
              r2[85] = r6;
              r6 = make9184(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.AsyncUnzlib = r6;
              r2[86] = r6;
              r6 = make9185(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.Decompress = r6;
              r2[89] = r6;
              r6 = make9186(r2);
              r6 = Reflect.apply(r6, r0, []);
              r4.AsyncDecompress = r6;
              r6 = make9187(r2);
              r2[90] = r6;
              r7 = r3.TextEncoder;
              r6 = !(typeof r7 === "undefined");
              if (typeof r7 === "undefined") { block = 1994; continue; }
              r7 = H.globalValue("TextEncoder");
              r9 = void 0;
              r27 = r9;
              r7 = Reflect.construct(r7, []);
              r6 = H.isObject(r7) ? r7 : r9;
            case 1994:
              handler = -1;
              r2[91] = r6;
              r6 = r3.TextDecoder;
              r7 = !(typeof r6 === "undefined");
              if (typeof r6 === "undefined") { block = 2038; continue; }
              r6 = H.globalValue("TextDecoder");
              r9 = void 0;
              r27 = r9;
              r6 = Reflect.construct(r6, []);
              r7 = H.isObject(r6) ? r6 : r9;
            case 2038:
              handler = -1;
              r2[92] = r7;
              r2[93] = r5;
              handler = 2074;
              r6 = r7.decode;
              r5 = {stream: true};
              r5 = Reflect.apply(r6, r7, [r8, r5]);
              r2[93] = r1;
              block = 2076; continue;
            case 2074:
              handler = -1;
              r1 = caught;
            case 2076:
              handler = -1;
              r1 = make9188(r2);
              r2[94] = r1;
              r1 = make9189(r2);
              r1 = Reflect.apply(r1, r0, []);
              r4.DecodeUTF8 = r1;
              r1 = make9190(r2);
              r1 = Reflect.apply(r1, r0, []);
              r4.EncodeUTF8 = r1;
              r1 = make9191(r0);
              r2[97] = r1;
              r1 = make9192(r2);
              r2[98] = r1;
              r1 = make9193(r2);
              r2[99] = r1;
              r1 = make9194(r0);
              r2[100] = r1;
              r1 = make9195(r2);
              r2[101] = r1;
              r1 = make9196(r2);
              r2[102] = r1;
              r1 = make9197(r2);
              r2[103] = r1;
              r1 = make9198(r0);
              r2[104] = r1;
              r1 = make9199(r2);
              r2[105] = r1;
              r1 = make9200(r0);
              r2[106] = r1;
              r1 = make9201(r2);
              r2[107] = r1;
              r1 = make9202(r2);
              r1 = Reflect.apply(r1, r0, []);
              r4.ZipPassThrough = r1;
              r2[108] = r1;
              r1 = make9203(r2);
              r1 = Reflect.apply(r1, r0, []);
              r4.ZipDeflate = r1;
              r1 = make9204(r2);
              r1 = Reflect.apply(r1, r0, []);
              r4.AsyncZipDeflate = r1;
              r1 = make9205(r2);
              r1 = Reflect.apply(r1, r0, []);
              r4.Zip = r1;
              r1 = make9206(r0);
              r1 = Reflect.apply(r1, r0, []);
              r4.UnzipPassThrough = r1;
              r2[109] = r1;
              r1 = make9207(r2);
              r1 = Reflect.apply(r1, r0, []);
              r4.UnzipInflate = r1;
              r1 = make9208(r2);
              r1 = Reflect.apply(r1, r0, []);
              r4.AsyncUnzipInflate = r1;
              r1 = make9209(r2);
              r1 = Reflect.apply(r1, r0, []);
              r4.Unzip = r1;
              r1 = r3.queueMicrotask;
              if (typeof r1 === "function") { block = 2384; continue; }
              r1 = r3.setTimeout;
              if (typeof r1 === "function") { block = 2376; continue; }
              r1 = make9210(r0);
              block = 2382; continue;
            case 2376:
              handler = -1;
              r1 = H.globalValue("setTimeout");
            case 2382:
              handler = -1;
              block = 2390; continue;
            case 2384:
              handler = -1;
              r1 = H.globalValue("queueMicrotask");
            case 2390:
              handler = -1;
              r2[110] = r1;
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

  // F9105 · StrmOpt
  function make9105(env) {
    return H.capture(function StrmOpt(arg1, arg2) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = arg2;
      r0 = r3;
      if (!(!(typeof r0 === "function"))) {
        r0 = {};
        r2 = r3;
      }
      r1 = H.thisArg(this);
      r1.ondata = r2;
      return r0;
    }, env);
  }

  // F9106 · deflate
  function make9106(env) {
    return H.capture(function deflate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = arg2;
      r5 = arg3;
      r4 = r3;
      if (!(r5)) {
        r4 = {};
        r5 = r3;
      }
      r2 = env;
      if (!(!(typeof r5 === "function"))) {
        r3 = r2[55];
        r6 = r2[48];
        r10 = [];
        r10[0] = r6;
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r3 = H.invalid(r15);
        }
        r8 = arg1;
        r13 = make21786(r2);
        r3 = H.scope(null);
        r3[0] = r5;
        r7 = r2[46];
        r12 = 0;
        r14 = "onmessage=$x$";
        r16 = void 0;
        r11 = make21812(r3);
        r15 = r10;
        r7 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
        r3[1] = r7;
        r6 = r7.postMessage;
        r5 = [];
        r5[0] = r8;
        r5[1] = r4;
        r4 = r4.consume;
        if (!(r4)) {
          r4 = [];
        } else {
          r9 = r8.buffer;
          r8 = [];
          r8[0] = r9;
          r4 = r8;
        }
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r3 = make21813(r3);
        return r3;
      }
      r5 = r2[26];
      if (!(typeof r5 === "function")) {
        r15 = "Trying to call a non-function";
        r3 = H.invalid(r15);
      }
      r3 = globalThis;
      r6 = H.globalValue("Error");
      r2 = r2[25];
      r15 = r2[7];
      r4 = void 0;
      r16 = r4;
      r2 = Reflect.construct(r6, [r15]);
      r2 = H.isObject(r2) ? r2 : r4;
      r0 = 7;
      r2.code = r0;
      r4 = H.globalValue("Error");
      r4 = r4.captureStackTrace;
      if (r4) {
        r4 = H.globalValue("Error");
        r3 = r4.captureStackTrace;
        r3 = Reflect.apply(r3, r4, [r2, r5]);
      }
      throw r2;
    }, env);
  }

  // F9107 · deflateSync
  function make9107(env) {
    return H.capture(function deflateSync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg2;
      r2 = env;
      r3 = r2[42];
      if (!(r4)) {
        r4 = {};
      }
      r8 = arg1;
      r9 = void 0;
      r7 = r4;
      r6 = 0;
      r5 = 0;
      r2 = Reflect.apply(r3, r9, [r8, r7, r6, r5]);
      return r2;
    }, env);
  }

  // F9108 · inflate
  function make9108(env) {
    return H.capture(function inflate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = arg2;
      r5 = arg3;
      r4 = r3;
      if (!(r5)) {
        r4 = {};
        r5 = r3;
      }
      r2 = env;
      if (!(!(typeof r5 === "function"))) {
        r3 = r2[55];
        r6 = r2[47];
        r10 = [];
        r10[0] = r6;
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r3 = H.invalid(r15);
        }
        r8 = arg1;
        r13 = make21787(r2);
        r3 = H.scope(null);
        r3[0] = r5;
        r7 = r2[46];
        r12 = 1;
        r14 = "onmessage=$x$";
        r16 = void 0;
        r11 = make21812(r3);
        r15 = r10;
        r7 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
        r3[1] = r7;
        r6 = r7.postMessage;
        r5 = [];
        r5[0] = r8;
        r5[1] = r4;
        r4 = r4.consume;
        if (!(r4)) {
          r4 = [];
        } else {
          r9 = r8.buffer;
          r8 = [];
          r8[0] = r9;
          r4 = r8;
        }
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r3 = make21813(r3);
        return r3;
      }
      r5 = r2[26];
      if (!(typeof r5 === "function")) {
        r15 = "Trying to call a non-function";
        r3 = H.invalid(r15);
      }
      r3 = globalThis;
      r6 = H.globalValue("Error");
      r2 = r2[25];
      r15 = r2[7];
      r4 = void 0;
      r16 = r4;
      r2 = Reflect.construct(r6, [r15]);
      r2 = H.isObject(r2) ? r2 : r4;
      r0 = 7;
      r2.code = r0;
      r4 = H.globalValue("Error");
      r4 = r4.captureStackTrace;
      if (r4) {
        r4 = H.globalValue("Error");
        r3 = r4.captureStackTrace;
        r3 = Reflect.apply(r3, r4, [r2, r5]);
      }
      throw r2;
    }, env);
  }

  // F9109 · inflateSync
  function make9109(env) {
    return H.capture(function inflateSync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg2;
      r2 = env;
      r5 = r2[27];
      r4 = r1;
      if (r1) {
        r4 = r1.out;
      }
      r3 = r1;
      if (r3) {
        r3 = r1.dictionary;
      }
      r9 = arg1;
      r8 = {i: 2};
      r10 = void 0;
      r7 = r4;
      r6 = r3;
      r1 = Reflect.apply(r5, r10, [r9, r8, r7, r6]);
      return r1;
    }, env);
  }

  // F9110 · gzip
  function make9110(env) {
    return H.capture(function gzip(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = arg2;
      r5 = arg3;
      r4 = r3;
      if (!(r5)) {
        r4 = {};
        r5 = r3;
      }
      r2 = env;
      if (!(!(typeof r5 === "function"))) {
        r3 = r2[55];
        r6 = r2[48];
        r10 = [];
        r10[0] = r6;
        r6 = r2[49];
        r10[1] = r6;
        r6 = make21788(r2);
        r10[2] = r6;
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r3 = H.invalid(r15);
        }
        r8 = arg1;
        r13 = make21789(r2);
        r3 = H.scope(null);
        r3[0] = r5;
        r7 = r2[46];
        r12 = 2;
        r14 = "onmessage=$x$";
        r16 = void 0;
        r11 = make21812(r3);
        r15 = r10;
        r7 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
        r3[1] = r7;
        r6 = r7.postMessage;
        r5 = [];
        r5[0] = r8;
        r5[1] = r4;
        r4 = r4.consume;
        if (!(r4)) {
          r4 = [];
        } else {
          r9 = r8.buffer;
          r8 = [];
          r8[0] = r9;
          r4 = r8;
        }
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r3 = make21813(r3);
        return r3;
      }
      r5 = r2[26];
      if (!(typeof r5 === "function")) {
        r15 = "Trying to call a non-function";
        r3 = H.invalid(r15);
      }
      r3 = globalThis;
      r6 = H.globalValue("Error");
      r2 = r2[25];
      r15 = r2[7];
      r4 = void 0;
      r16 = r4;
      r2 = Reflect.construct(r6, [r15]);
      r2 = H.isObject(r2) ? r2 : r4;
      r0 = 7;
      r2.code = r0;
      r4 = H.globalValue("Error");
      r4 = r4.captureStackTrace;
      if (r4) {
        r4 = H.globalValue("Error");
        r3 = r4.captureStackTrace;
        r3 = Reflect.apply(r3, r4, [r2, r5]);
      }
      throw r2;
    }, env);
  }

  // F9111 · gzipSync
  function make9111(env) {
    return H.capture(function gzipSync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg2;
            if (r12) { block = 8; continue; }
            r12 = {};
          case 8:
            r8 = env;
            r6 = r8[40];
            if (typeof r6 === "function") { block = 33; continue; }
            r17 = "Trying to call a non-function";
            r6 = H.invalid(r17);
          case 33:
            r10 = arg1;
            r6 = H.scope(env);
            r0 = -1;
            r6[0] = r0;
            r11 = {p: null, d: null};
            r7 = make21808(r6);
            r11.p = r7;
            r6 = make21809(r6);
            r11.d = r6;
            r7 = r10.length;
            r6 = r11.p;
            r6 = Reflect.apply(r6, r11, [r10]);
            r9 = r8[42];
            r6 = r8[65];
            if (typeof r6 === "function") { block = 115; continue; }
            r17 = "Trying to call a non-function";
            r6 = H.invalid(r17);
          case 115:
            r13 = r12.filename;
            r6 = 0;
            if (!r13) { block = 144; continue; }
            r13 = r12.filename;
            r13 = r13.length;
            r0 = 1;
            r6 = r13 + r0;
          case 144:
            r1 = 8;
            r5 = void 0;
            r0 = 10;
            r15 = r0 + r6;
            r18 = void 0;
            r17 = r10;
            r16 = r12;
            r14 = r1;
            r6 = Reflect.apply(r9, r18, [r17, r16, r15, r14]);
            r9 = r6.length;
            r10 = r8[62];
            r5 = Reflect.apply(r10, r5, [r6, r12]);
            r8 = r8[60];
            r0 = r9 - r1;
            r10 = r11.d;
            r10 = Reflect.apply(r10, r11, []);
            if (typeof r8 === "function") { block = 221; continue; }
            r17 = "Trying to call a non-function";
            r11 = H.invalid(r17);
          case 221:
            r2 = 1;
            if (!r10) { block = 242; continue; }
          case 227:
            r6[r0] = r10;
            r10 = r10 >>> r1;
            r0 = r0 + r2;
            if (r10) { block = 227; continue; }
          case 242:
            r0 = 4;
            r0 = r9 - r0;
            if (typeof r8 === "function") { block = 267; continue; }
            r17 = "Trying to call a non-function";
            r8 = H.invalid(r17);
          case 267:
            if (!r7) { block = 285; continue; }
          case 270:
            r6[r0] = r7;
            r7 = r7 >>> r1;
            r0 = r0 + r2;
            if (r7) { block = 270; continue; }
          case 285:
            return r6;
        }
      }
    }, env);
  }

  // F9112 · gunzip
  function make9112(env) {
    return H.capture(function gunzip(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = arg2;
      r5 = arg3;
      r4 = r3;
      if (!(r5)) {
        r4 = {};
        r5 = r3;
      }
      r2 = env;
      if (!(!(typeof r5 === "function"))) {
        r3 = r2[55];
        r6 = r2[47];
        r10 = [];
        r10[0] = r6;
        r6 = r2[50];
        r10[1] = r6;
        r6 = make21790(r2);
        r10[2] = r6;
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r3 = H.invalid(r15);
        }
        r8 = arg1;
        r13 = make21791(r2);
        r3 = H.scope(null);
        r3[0] = r5;
        r7 = r2[46];
        r12 = 3;
        r14 = "onmessage=$x$";
        r16 = void 0;
        r11 = make21812(r3);
        r15 = r10;
        r7 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
        r3[1] = r7;
        r6 = r7.postMessage;
        r5 = [];
        r5[0] = r8;
        r5[1] = r4;
        r4 = r4.consume;
        if (!(r4)) {
          r4 = [];
        } else {
          r9 = r8.buffer;
          r8 = [];
          r8[0] = r9;
          r4 = r8;
        }
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r3 = make21813(r3);
        return r3;
      }
      r5 = r2[26];
      if (!(typeof r5 === "function")) {
        r15 = "Trying to call a non-function";
        r3 = H.invalid(r15);
      }
      r3 = globalThis;
      r6 = H.globalValue("Error");
      r2 = r2[25];
      r15 = r2[7];
      r4 = void 0;
      r16 = r4;
      r2 = Reflect.construct(r6, [r15]);
      r2 = H.isObject(r2) ? r2 : r4;
      r0 = 7;
      r2.code = r0;
      r4 = H.globalValue("Error");
      r4 = r4.captureStackTrace;
      if (r4) {
        r4 = H.globalValue("Error");
        r3 = r4.captureStackTrace;
        r3 = Reflect.apply(r3, r4, [r2, r5]);
      }
      throw r2;
    }, env);
  }

  // F9113 · gunzipSync
  function make9113(env) {
    return H.capture(function gunzipSync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r6 = env;
      r9 = arg1;
      r7 = r6[63];
      r5 = void 0;
      r2 = Reflect.apply(r7, r5, [r9]);
      r7 = r9.length;
      r0 = r7 - r2;
      r7 = r6[64];
      if (!(typeof r7 === "function")) {
        r16 = "Trying to call a non-function";
        r7 = H.invalid(r16);
      }
      r1 = 8;
      r4 = r0 - r1;
      r7 = r9.length;
      r0 = 4;
      r0 = r7 - r0;
      r8 = r9[r0];
      r0 = 3;
      r0 = r7 - r0;
      r10 = r9[r0];
      r1 = r10 << r1;
      r3 = r8 | r1;
      r1 = 2;
      r1 = r7 - r1;
      r8 = r9[r1];
      r1 = 16;
      r1 = r8 << r1;
      r0 = 1;
      r0 = r7 - r0;
      r7 = r9[r0];
      r0 = 24;
      r0 = r7 << r0;
      r1 = r3 | r1;
      r1 = r1 | r0;
      r1 = r1 >>> 0;
      r0 = 0;
      if (!(r4 < r0)) {
        r0 = 1032;
        r0 = r4 * r0;
        if (!(r0 < r1)) {
          r7 = arg2;
          r11 = r6[27];
          r8 = r9.subarray;
          r0 = -8;
          r10 = Reflect.apply(r8, r9, [r2, r0]);
          r9 = r7;
          if (r7) {
            r9 = r7.out;
          }
          if (!(r9)) {
            r8 = r6[2];
            r12 = void 0;
            r17 = r12;
            r16 = r1;
            r8 = Reflect.construct(r8, [r16]);
            r9 = H.isObject(r8) ? r8 : r12;
          }
          r8 = r7;
          if (r8) {
            r8 = r7.dictionary;
          }
          r15 = {i: 2};
          r17 = void 0;
          r16 = r10;
          r14 = r9;
          r13 = r8;
          r7 = Reflect.apply(r11, r17, [r16, r15, r14, r13]);
          return r7;
        }
      }
      r9 = r6[26];
      if (!(typeof r9 === "function")) {
        r16 = "Trying to call a non-function";
        r6 = H.invalid(r16);
      }
      r7 = globalThis;
      r10 = H.globalValue("Error");
      r8 = void 0;
      r16 = "invalid gzip data";
      r17 = r8;
      r6 = Reflect.construct(r10, [r16]);
      r6 = H.isObject(r6) ? r6 : r8;
      r1 = 6;
      r6.code = r1;
      r8 = H.globalValue("Error");
      r8 = r8.captureStackTrace;
      if (r8) {
        r8 = H.globalValue("Error");
        r7 = r8.captureStackTrace;
        r7 = Reflect.apply(r7, r8, [r6, r9]);
      }
      throw r6;
    }, env);
  }

  // F9114 · zlib
  function make9114(env) {
    return H.capture(function zlib(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = arg2;
      r5 = arg3;
      r4 = r3;
      if (!(r5)) {
        r4 = {};
        r5 = r3;
      }
      r2 = env;
      if (!(!(typeof r5 === "function"))) {
        r3 = r2[55];
        r6 = r2[48];
        r10 = [];
        r10[0] = r6;
        r6 = r2[51];
        r10[1] = r6;
        r6 = make21792(r2);
        r10[2] = r6;
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r3 = H.invalid(r15);
        }
        r8 = arg1;
        r13 = make21793(r2);
        r3 = H.scope(null);
        r3[0] = r5;
        r7 = r2[46];
        r12 = 4;
        r14 = "onmessage=$x$";
        r16 = void 0;
        r11 = make21812(r3);
        r15 = r10;
        r7 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
        r3[1] = r7;
        r6 = r7.postMessage;
        r5 = [];
        r5[0] = r8;
        r5[1] = r4;
        r4 = r4.consume;
        if (!(r4)) {
          r4 = [];
        } else {
          r9 = r8.buffer;
          r8 = [];
          r8[0] = r9;
          r4 = r8;
        }
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r3 = make21813(r3);
        return r3;
      }
      r5 = r2[26];
      if (!(typeof r5 === "function")) {
        r15 = "Trying to call a non-function";
        r3 = H.invalid(r15);
      }
      r3 = globalThis;
      r6 = H.globalValue("Error");
      r2 = r2[25];
      r15 = r2[7];
      r4 = void 0;
      r16 = r4;
      r2 = Reflect.construct(r6, [r15]);
      r2 = H.isObject(r2) ? r2 : r4;
      r0 = 7;
      r2.code = r0;
      r4 = H.globalValue("Error");
      r4 = r4.captureStackTrace;
      if (r4) {
        r4 = H.globalValue("Error");
        r3 = r4.captureStackTrace;
        r3 = Reflect.apply(r3, r4, [r2, r5]);
      }
      throw r2;
    }, env);
  }

  // F9115 · zlibSync
  function make9115(env) {
    return H.capture(function zlibSync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg2;
            if (r10) { block = 8; continue; }
            r10 = {};
          case 8:
            r7 = env;
            r6 = r7[41];
            if (typeof r6 === "function") { block = 33; continue; }
            r15 = "Trying to call a non-function";
            r6 = H.invalid(r15);
          case 33:
            r8 = arg1;
            r6 = H.scope(null);
            r2 = 1;
            r6[0] = r2;
            r1 = 0;
            r6[1] = r1;
            r9 = {p: null, d: null};
            r11 = make21810(r6);
            r9.p = r11;
            r6 = make21811(r6);
            r9.d = r6;
            r6 = r9.p;
            r6 = Reflect.apply(r6, r9, [r8]);
            r6 = r7[42];
            r11 = r10.dictionary;
            r0 = 2;
            if (!r11) { block = 109; continue; }
            r0 = 6;
          case 109:
            r1 = 4;
            r5 = void 0;
            r16 = void 0;
            r15 = r8;
            r14 = r10;
            r13 = r0;
            r12 = r1;
            r6 = Reflect.apply(r6, r16, [r15, r14, r13, r12]);
            r8 = r7[66];
            r5 = Reflect.apply(r8, r5, [r6, r10]);
            r8 = r7[60];
            r7 = r6.length;
            r0 = r7 - r1;
            r7 = r9.d;
            r7 = Reflect.apply(r7, r9, []);
            if (typeof r8 === "function") { block = 182; continue; }
            r15 = "Trying to call a non-function";
            r8 = H.invalid(r15);
          case 182:
            r1 = 8;
            if (!r7) { block = 203; continue; }
          case 188:
            r6[r0] = r7;
            r7 = r7 >>> r1;
            r0 = r0 + r2;
            if (r7) { block = 188; continue; }
          case 203:
            return r6;
        }
      }
    }, env);
  }

  // F9116 · unzlib
  function make9116(env) {
    return H.capture(function unzlib(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = arg2;
      r5 = arg3;
      r4 = r3;
      if (!(r5)) {
        r4 = {};
        r5 = r3;
      }
      r2 = env;
      if (!(!(typeof r5 === "function"))) {
        r3 = r2[55];
        r6 = r2[47];
        r10 = [];
        r10[0] = r6;
        r6 = r2[52];
        r10[1] = r6;
        r6 = make21794(r2);
        r10[2] = r6;
        if (!(typeof r3 === "function")) {
          r15 = "Trying to call a non-function";
          r3 = H.invalid(r15);
        }
        r8 = arg1;
        r13 = make21795(r2);
        r3 = H.scope(null);
        r3[0] = r5;
        r7 = r2[46];
        r12 = 5;
        r14 = "onmessage=$x$";
        r16 = void 0;
        r11 = make21812(r3);
        r15 = r10;
        r7 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
        r3[1] = r7;
        r6 = r7.postMessage;
        r5 = [];
        r5[0] = r8;
        r5[1] = r4;
        r4 = r4.consume;
        if (!(r4)) {
          r4 = [];
        } else {
          r9 = r8.buffer;
          r8 = [];
          r8[0] = r9;
          r4 = r8;
        }
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r3 = make21813(r3);
        return r3;
      }
      r5 = r2[26];
      if (!(typeof r5 === "function")) {
        r15 = "Trying to call a non-function";
        r3 = H.invalid(r15);
      }
      r3 = globalThis;
      r6 = H.globalValue("Error");
      r2 = r2[25];
      r15 = r2[7];
      r4 = void 0;
      r16 = r4;
      r2 = Reflect.construct(r6, [r15]);
      r2 = H.isObject(r2) ? r2 : r4;
      r0 = 7;
      r2.code = r0;
      r4 = H.globalValue("Error");
      r4 = r4.captureStackTrace;
      if (r4) {
        r4 = H.globalValue("Error");
        r3 = r4.captureStackTrace;
        r3 = Reflect.apply(r3, r4, [r2, r5]);
      }
      throw r2;
    }, env);
  }

  // F9117 · unzlibSync
  function make9117(env) {
    return H.capture(function unzlibSync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = env;
      r5 = arg1;
      r3 = arg2;
      r7 = r6[27];
      r4 = r5.subarray;
      r8 = r6[67];
      r6 = r3;
      if (r3) {
        r6 = r3.dictionary;
      }
      r2 = void 0;
      r0 = Reflect.apply(r8, r2, [r5, r6]);
      r1 = -4;
      r6 = Reflect.apply(r4, r5, [r0, r1]);
      r5 = r3;
      if (r3) {
        r5 = r3.out;
      }
      r4 = r3;
      if (r4) {
        r4 = r3.dictionary;
      }
      r12 = {i: 2};
      r14 = void 0;
      r13 = r6;
      r11 = r5;
      r10 = r4;
      r3 = Reflect.apply(r7, r14, [r13, r12, r11, r10]);
      return r3;
    }, env);
  }

  // F9118 · decompress
  function make9118(env) {
    return H.capture(function decompress(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg2;
            r10 = arg3;
            r9 = r6;
            if (r10) { block = 17; continue; }
            r9 = {};
            r10 = r6;
          case 17:
            r5 = env;
            if (!(typeof r10 === "function")) { block = 168; continue; }
            r8 = arg1;
            r6 = r8[0];
            r2 = 31;
            if (!(r6 == r2)) { block = 64; continue; }
            r6 = r8[1];
            r0 = 139;
            if (!(r6 == r0)) { block = 64; continue; }
            r6 = r8[2];
            r0 = 8;
            if (r6 == r0) { block = 153; continue; }
          case 64:
            r6 = r8[0];
            r0 = 15;
            r1 = r6 & r0;
            r0 = 8;
            if (!(r1 === r0)) { block = 138; continue; }
            r6 = r8[0];
            r1 = 4;
            r3 = r6 >> r1;
            r1 = 7;
            if (r1 < r3) { block = 138; continue; }
            r6 = r8[0];
            r0 = r6 << r0;
            r6 = r8[1];
            r0 = r0 | r6;
            r0 = r0 % r2;
            if (r0) { block = 138; continue; }
            r6 = r5[87];
            r4 = void 0;
            r6 = Reflect.apply(r6, r4, [r8, r9, r10]);
            block = 151; continue;
          case 138:
            r7 = r5[75];
            r4 = void 0;
            r6 = Reflect.apply(r7, r4, [r8, r9, r10]);
          case 151:
            block = 166; continue;
          case 153:
            r7 = r5[81];
            r4 = void 0;
            r6 = Reflect.apply(r7, r4, [r8, r9, r10]);
          case 166:
            return r6;
          case 168:
            r8 = r5[26];
            if (typeof r8 === "function") { block = 190; continue; }
            r13 = "Trying to call a non-function";
            r6 = H.invalid(r13);
          case 190:
            r6 = globalThis;
            r9 = H.globalValue("Error");
            r5 = r5[25];
            r13 = r5[7];
            r7 = void 0;
            r14 = r7;
            r5 = Reflect.construct(r9, [r13]);
            r5 = H.isObject(r5) ? r5 : r7;
            r0 = 7;
            r5.code = r0;
            r7 = H.globalValue("Error");
            r7 = r7.captureStackTrace;
            if (!r7) { block = 263; continue; }
            r7 = H.globalValue("Error");
            r6 = r7.captureStackTrace;
            r6 = Reflect.apply(r6, r7, [r5, r8]);
          case 263:
            throw r5;
        }
      }
    }, env);
  }

  // F9119 · decompressSync
  function make9119(env) {
    return H.capture(function decompressSync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = arg1;
            r7 = arg2;
            r5 = r8[0];
            r2 = 31;
            if (!(r5 == r2)) { block = 45; continue; }
            r5 = r8[1];
            r0 = 139;
            if (!(r5 == r0)) { block = 45; continue; }
            r5 = r8[2];
            r0 = 8;
            if (r5 == r0) { block = 251; continue; }
          case 45:
            r5 = r8[0];
            r0 = 15;
            r1 = r5 & r0;
            r0 = 8;
            if (!(r1 === r0)) { block = 200; continue; }
            r5 = r8[0];
            r1 = 4;
            r3 = r5 >> r1;
            r1 = 7;
            if (r1 < r3) { block = 200; continue; }
            r5 = r8[0];
            r0 = r5 << r0;
            r5 = r8[1];
            r0 = r0 | r5;
            r0 = r0 % r2;
            if (r0) { block = 200; continue; }
            r12 = r6[27];
            r5 = r8.subarray;
            r10 = r6[67];
            r9 = r7;
            if (!r7) { block = 133; continue; }
            r9 = r7.dictionary;
          case 133:
            r4 = void 0;
            r2 = Reflect.apply(r10, r4, [r8, r9]);
            r0 = -4;
            r11 = Reflect.apply(r5, r8, [r2, r0]);
            r10 = r7;
            if (!r7) { block = 165; continue; }
            r10 = r7.out;
          case 165:
            r9 = r7;
            if (!r7) { block = 177; continue; }
            r9 = r7.dictionary;
          case 177:
            r15 = {i: 2};
            r17 = void 0;
            r16 = r11;
            r14 = r10;
            r13 = r9;
            r5 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
            block = 249; continue;
          case 200:
            r12 = r6[27];
            r11 = r7;
            if (!r7) { block = 216; continue; }
            r11 = r7.out;
          case 216:
            r10 = r7;
            if (!r10) { block = 228; continue; }
            r10 = r7.dictionary;
          case 228:
            r15 = {i: 2};
            r17 = void 0;
            r16 = r8;
            r14 = r11;
            r13 = r10;
            r5 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
          case 249:
            block = 263; continue;
          case 251:
            r6 = r6[82];
            r4 = void 0;
            r5 = Reflect.apply(r6, r4, [r8, r7]);
          case 263:
            return r5;
        }
      }
    }, env);
  }

  // F9120 · strToU8
  function make9120(env) {
    return H.capture(function strToU8(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r30 = env;
            r32 = arg1;
            r38 = arg2;
            if (r38) { block = 603; continue; }
            r33 = r30[91];
            if (r33) { block = 590; continue; }
            r37 = r32.length;
            r35 = r30[2];
            r31 = r32.length;
            r34 = r32.length;
            r3 = 1;
            r17 = r34 >> r3;
            r45 = r31 + r17;
            r34 = void 0;
            r46 = r34;
            r31 = Reflect.construct(r35, [r45]);
            r35 = H.isObject(r31) ? r31 : r34;
            r17 = 0;
            r29 = r17 < r37;
            r13 = 6;
            r18 = 192;
            r9 = 63;
            r10 = 128;
            r14 = 1023;
            r19 = 65536;
            r20 = 10;
            r21 = 240;
            r22 = 18;
            r15 = 12;
            r23 = 224;
            r26 = 57344;
            r27 = 55295;
            r28 = 2048;
            r24 = 8;
            r25 = 5;
            r7 = 0;
            r31 = r35;
            r5 = 0;
            r36 = 0;
            r34 = r31;
            if (!r29) { block = 521; continue; }
          case 157:
            r41 = r31.length;
            r0 = r7 + r25;
            r11 = r7;
            r40 = r35;
            r43 = r31;
            r8 = r5;
            r39 = r43;
            if (!(r0 > r41)) { block = 236; continue; }
            r41 = r30[2];
            r0 = r37 - r8;
            r42 = void 0;
            r2 = r0 << r3;
            r0 = r11 + r24;
            r45 = r0 + r2;
            r46 = r42;
            r41 = Reflect.construct(r41, [r45]);
            r41 = H.isObject(r41) ? r41 : r42;
            r42 = r41.set;
            r42 = Reflect.apply(r42, r41, [r43]);
            r40 = r41;
            r39 = r40;
          case 236:
            r41 = r32.charCodeAt;
            r41 = Reflect.apply(r41, r32, [r8]);
            if (r41 < r10) { block = 484; continue; }
            if (r38) { block = 484; continue; }
            if (r41 < r28) { block = 447; continue; }
            if (!(r41 > r27)) { block = 275; continue; }
            if (r41 < r26) { block = 335; continue; }
          case 275:
            r0 = r41 >> r15;
            r2 = r11 + r3;
            r0 = r23 | r0;
            r40[r11] = r0;
            r0 = r41 >> r13;
            r6 = r2 + r3;
            r0 = r0 & r9;
            r0 = r10 | r0;
            r40[r2] = r0;
            r0 = r41 & r9;
            r2 = r6 + r3;
            r0 = r10 | r0;
            r40[r6] = r0;
            r0 = r8;
            block = 495; continue;
          case 335:
            r1 = r41 & r14;
            r42 = r32.charCodeAt;
            r6 = r8 + r3;
            r42 = Reflect.apply(r42, r32, [r6]);
            r4 = r42 & r14;
            r1 = r1 << r20;
            r1 = r19 + r1;
            r4 = r1 | r4;
            r12 = r11 + r3;
            r1 = r4 >> r22;
            r1 = r21 | r1;
            r40[r11] = r1;
            r16 = r12 + r3;
            r1 = r4 >> r15;
            r1 = r1 & r9;
            r1 = r10 | r1;
            r40[r12] = r1;
            r12 = r16 + r3;
            r1 = r4 >> r13;
            r1 = r1 & r9;
            r1 = r10 | r1;
            r40[r16] = r1;
            r2 = r12 + r3;
            r4 = r4 & r9;
            r4 = r10 | r4;
            r40[r12] = r4;
            r0 = r6;
            block = 495; continue;
          case 447:
            r6 = r41 >> r13;
            r4 = r11 + r3;
            r6 = r18 | r6;
            r40[r11] = r6;
            r1 = r41 & r9;
            r2 = r4 + r3;
            r1 = r10 | r1;
            r40[r4] = r1;
            r0 = r8;
            block = 495; continue;
          case 484:
            r2 = r11 + r3;
            r40[r11] = r41;
            r0 = r8;
          case 495:
            r5 = r0 + r3;
            r7 = r2;
            r35 = r40;
            r31 = r39;
            r36 = r7;
            r34 = r31;
            if (r5 < r37) { block = 157; continue; }
          case 521:
            r31 = r30[24];
            if (typeof r31 === "function") { block = 543; continue; }
            r45 = "Trying to call a non-function";
            r31 = H.invalid(r45);
          case 543:
            r31 = r34.length;
            if (!(r36 > r31)) { block = 557; continue; }
            r36 = r34.length;
          case 557:
            r35 = r30[2];
            r31 = r34.subarray;
            r45 = Reflect.apply(r31, r34, [r17, r36]);
            r34 = void 0;
            r46 = r34;
            r31 = Reflect.construct(r35, [r45]);
            r31 = H.isObject(r31) ? r31 : r34;
            return r31;
          case 590:
            r31 = r33.encode;
            r31 = Reflect.apply(r31, r33, [r32]);
            return r31;
          case 603:
            r33 = r30[2];
            r45 = r32.length;
            r31 = void 0;
            r46 = r31;
            r30 = Reflect.construct(r33, [r45]);
            r30 = H.isObject(r30) ? r30 : r31;
            r31 = r32.length;
            r5 = 0;
            r29 = r5 < r31;
            r17 = 1;
            if (!r29) { block = 672; continue; }
          case 644:
            r31 = r32.charCodeAt;
            r31 = Reflect.apply(r31, r32, [r5]);
            r30[r5] = r31;
            r5 = r5 + r17;
            r31 = r32.length;
            if (r5 < r31) { block = 644; continue; }
          case 672:
            return r30;
        }
      }
    }, env);
  }

  // F9121 · strFromU8
  function make9121(env) {
    return H.capture(function strFromU8(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r5 = arg2;
            if (r5) { block = 167; continue; }
            r5 = env;
            r6 = r5[92];
            if (r6) { block = 154; continue; }
            r7 = r5[94];
            r3 = void 0;
            r8 = Reflect.apply(r7, r3, [r9]);
            r7 = r8.s;
            r8 = r8.r;
            r8 = r8.length;
            if (r8) { block = 57; continue; }
            return r7;
          case 57:
            r10 = r5[26];
            if (typeof r10 === "function") { block = 79; continue; }
            r13 = "Trying to call a non-function";
            r7 = H.invalid(r13);
          case 79:
            r7 = globalThis;
            r11 = H.globalValue("Error");
            r5 = r5[25];
            r13 = r5[8];
            r8 = void 0;
            r14 = r8;
            r5 = Reflect.construct(r11, [r13]);
            r5 = H.isObject(r5) ? r5 : r8;
            r2 = 8;
            r5.code = r2;
            r8 = H.globalValue("Error");
            r8 = r8.captureStackTrace;
            if (!r8) { block = 152; continue; }
            r8 = H.globalValue("Error");
            r7 = r8.captureStackTrace;
            r7 = Reflect.apply(r7, r8, [r5, r10]);
          case 152:
            throw r5;
          case 154:
            r5 = r6.decode;
            r5 = Reflect.apply(r5, r6, [r9]);
            return r5;
          case 167:
            r5 = r9.length;
            r0 = 0;
            r4 = r0 < r5;
            r7 = "";
            r8 = globalThis;
            r2 = 16384;
            r3 = null;
            r5 = r7;
            if (!r4) { block = 256; continue; }
          case 198:
            r6 = H.globalValue("String");
            r11 = r6.fromCharCode;
            r10 = r11.apply;
            r6 = r9.subarray;
            r1 = r0 + r2;
            r6 = Reflect.apply(r6, r9, [r0, r1]);
            r6 = Reflect.apply(r10, r11, [r3, r6]);
            r7 = r7 + r6;
            r6 = r9.length;
            r5 = r7;
            r0 = r1;
            if (r0 < r6) { block = 198; continue; }
          case 256:
            return r5;
        }
      }
    }, env);
  }

  // F9122 · zip
  function make9122(env) {
    return H.capture(function zip(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = H.scope(env);
            r5 = arg2;
            r4 = arg3;
            r8[0] = r4;
            r10 = r5;
            if (r4) { block = 28; continue; }
            r8[0] = r5;
            r10 = {};
            r4 = r5;
          case 28:
            r3 = env;
            if (!(typeof r4 === "function")) { block = 255; continue; }
            r9 = arg1;
            r4 = globalThis;
            r6 = H.globalValue("Object");
            r5 = r6.create;
            r1 = null;
            r7 = Reflect.apply(r5, r6, [r1]);
            r8[1] = r7;
            r6 = r3[90];
            r13 = "";
            r1 = void 0;
            r15 = void 0;
            r14 = r9;
            r12 = r7;
            r11 = r10;
            r2 = Reflect.apply(r6, r15, [r14, r13, r12, r11]);
            r6 = H.globalValue("Object");
            r5 = r6.keys;
            r5 = Reflect.apply(r5, r6, [r7]);
            r8[2] = r5;
            r7 = r5.length;
            r8[3] = r7;
            r6 = 0;
            r8[4] = r6;
            r8[5] = r6;
            r8[6] = r7;
            r9 = H.globalValue("Array");
            r14 = r8[3];
            r5 = void 0;
            r15 = r5;
            r4 = Reflect.construct(r9, [r14]);
            r4 = H.isObject(r4) ? r4 : r5;
            r8[7] = r4;
            r4 = [];
            r8[8] = r4;
            r4 = make21796(r8);
            r8[9] = r4;
            r5 = make21797(r8);
            r8[10] = r5;
            r9 = r3[110];
            r5 = make21798(r8);
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = make21799(r8);
            r8[11] = r5;
            r9 = r8[3];
            if (r9) { block = 223; continue; }
            r5 = Reflect.apply(r5, r1, []);
          case 223:
            r5 = make21800(r8);
            r2 = r6 < r7;
            r6 = 0;
            if (!r2) { block = 253; continue; }
          case 237:
            r2 = Reflect.apply(r5, r1, [r6]);
            r9 = r8[12];
            r6 = H.inc(r9);
            if (r6 < r7) { block = 237; continue; }
          case 253:
            return r4;
          case 255:
            r6 = r3[26];
            if (typeof r6 === "function") { block = 277; continue; }
            r14 = "Trying to call a non-function";
            r4 = H.invalid(r14);
          case 277:
            r4 = globalThis;
            r7 = H.globalValue("Error");
            r3 = r3[25];
            r14 = r3[7];
            r5 = void 0;
            r15 = r5;
            r3 = Reflect.construct(r7, [r14]);
            r3 = H.isObject(r3) ? r3 : r5;
            r0 = 7;
            r3.code = r0;
            r5 = H.globalValue("Error");
            r5 = r5.captureStackTrace;
            if (!r5) { block = 350; continue; }
            r5 = H.globalValue("Error");
            r4 = r5.captureStackTrace;
            r4 = Reflect.apply(r4, r5, [r3, r6]);
          case 350:
            throw r3;
        }
      }
    }, env);
  }

  // F9123 · zipSync
  function make9123(env) {
    return H.capture(function zipSync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r23 = arg2;
            if (r23) { block = 8; continue; }
            r23 = {};
          case 8:
            r19 = env;
            r22 = arg1;
            r20 = globalThis;
            r18 = H.globalValue("Object");
            r17 = r18.create;
            r15 = null;
            r27 = Reflect.apply(r17, r18, [r15]);
            r18 = [];
            r21 = r19[90];
            r52 = "";
            r15 = void 0;
            r54 = void 0;
            r53 = r22;
            r51 = r27;
            r50 = r23;
            r16 = Reflect.apply(r21, r54, [r53, r52, r51, r50]);
            r25 = r27;
            r2 = 0;
            r6 = 20;
            r9 = 28;
            r5 = 4294967295.0;
            r10 = 46;
            r7 = -1;
            r11 = 30;
            r4 = 65535;
            r1 = 4;
            r8 = 8;
            r23 = 0;
            r17 = 0;
            r22 = 0;
            r21 = 0;
            r26 = H.keys(r25); r13 = 0; r14 = r26 && r26.length;
            if (r26 === void 0) { block = 1067; continue; }
          case 127:
            r31 = r23;
            r30 = r17;
            r22 = r31;
            r21 = r30;
            r24 = r26[r13++];
            if (r24 === void 0) { block = 1067; continue; }
            r34 = r24;
            r28 = r27[r34];
            r35 = r28[0];
            r41 = r28[1];
            r28 = r41.level;
            r16 = r28 == r2;
            r0 = r8;
            if (!r16) { block = 184; continue; }
            r0 = 0;
          case 184:
            r28 = r19[95];
            r42 = Reflect.apply(r28, r15, [r34]);
            r36 = r42.length;
            r39 = r41.comment;
            r38 = r39;
            if (!r38) { block = 215; continue; }
            r38 = Reflect.apply(r28, r15, [r39]);
          case 215:
            r32 = 0;
            if (!r38) { block = 225; continue; }
            r32 = r38.length;
          case 225:
            r28 = r19[103];
            r43 = r41.extra;
            if (typeof r28 === "function") { block = 253; continue; }
            r53 = "Trying to call a non-function";
            r28 = H.invalid(r53);
          case 253:
            r33 = 0;
            if (!r43) { block = 310; continue; }
            r37 = r43;
            r28 = 0;
            r33 = 0;
            r40 = H.keys(r37); r12 = 0; r3 = r40 && r40.length;
            if (r40 === void 0) { block = 310; continue; }
          case 273:
            r45 = r28;
            r33 = r45;
            r29 = r40[r12++];
            if (r29 === void 0) { block = 310; continue; }
            r44 = r29;
            r44 = r43[r44];
            r44 = r44.length;
            r44 = r44 + r1;
            r28 = r45 + r44;
            block = 273; continue;
          case 310:
            if (r33 > r4) { block = 972; continue; }
            if (r36 > r4) { block = 877; continue; }
            if (r32 > r4) { block = 782; continue; }
            r43 = r35;
            if (!r0) { block = 365; continue; }
            r29 = r19[42];
            r28 = r41;
            if (r28) { block = 349; continue; }
            r28 = {};
          case 349:
            r54 = void 0;
            r53 = r35;
            r52 = r28;
            r51 = 0;
            r50 = 0;
            r43 = Reflect.apply(r29, r54, [r53, r52, r51, r50]);
          case 365:
            r37 = r43.length;
            r28 = r19[40];
            if (typeof r28 === "function") { block = 392; continue; }
            r53 = "Trying to call a non-function";
            r28 = H.invalid(r53);
          case 392:
            r28 = H.scope(env);
            r28[0] = r7;
            r45 = {p: null, d: null};
            r29 = make21808(r28);
            r45.p = r29;
            r28 = make21809(r28);
            r45.d = r28;
            r28 = r45.p;
            r28 = Reflect.apply(r28, r45, [r35]);
            r29 = r18.push;
            r28 = r19[43];
            r40 = {size: null, crc: null, c: null, f: null, m: null, u: null, o: null, compression: null};
            r44 = r35.length;
            r40.size = r44;
            r44 = r45.d;
            r44 = Reflect.apply(r44, r45, []);
            r40.crc = r44;
            r40.c = r43;
            r40.f = r42;
            r40.m = r38;
            r34 = r34.length;
            r34 = r36 != r34;
            if (r34) { block = 510; continue; }
            if (!r38) { block = 507; continue; }
            r39 = r39.length;
            r38 = r39 != r32;
          case 507:
            r34 = r38;
          case 510:
            r40.u = r34;
            r40.o = r30;
            r40.compression = r0;
            if (typeof r28 === "function") { block = 540; continue; }
            r53 = "Trying to call a non-function";
            r28 = H.invalid(r53);
          case 540:
            r28 = {};
            r38 = r41;
            r39 = H.keys(r38); r3 = 0; r0 = r39 && r39.length;
            if (r39 === void 0) { block = 575; continue; }
          case 553:
            r34 = r39[r3++];
            if (r34 === void 0) { block = 575; continue; }
            r43 = r34;
            r42 = r41[r43];
            r28[r43] = r42;
            block = 553; continue;
          case 575:
            r38 = r40;
            r39 = H.keys(r38); r3 = 0; r0 = r39 && r39.length;
            if (r39 === void 0) { block = 608; continue; }
          case 586:
            r34 = r39[r3++];
            if (r34 === void 0) { block = 608; continue; }
            r42 = r34;
            r41 = r40[r42];
            r28[r42] = r41;
            block = 586; continue;
          case 608:
            r28 = Reflect.apply(r29, r18, [r28]);
            r28 = r11 + r36;
            r34 = r19[104];
            r39 = r35.length;
            if (typeof r34 === "function") { block = 644; continue; }
            r53 = "Trying to call a non-function";
            r29 = H.invalid(r53);
          case 644:
            r38 = H.globalValue("Math");
            r29 = r38.max;
            r29 = Reflect.apply(r29, r38, [r39, r37, r7]);
            r16 = r29 > r5;
            r0 = 0;
            if (!r16) { block = 674; continue; }
            r0 = r6;
          case 674:
            r28 = r28 + r33;
            r28 = r28 + r0;
            r28 = r28 + r37;
            r29 = r28 + r10;
            r29 = r29 + r36;
            r36 = r35.length;
            if (typeof r34 === "function") { block = 717; continue; }
            r53 = "Trying to call a non-function";
            r34 = H.invalid(r53);
          case 717:
            r35 = H.globalValue("Math");
            r34 = r35.max;
            r34 = Reflect.apply(r34, r35, [r36, r37, r30]);
            r16 = r34 > r5;
            r0 = 0;
            if (!r16) { block = 757; continue; }
            r3 = r9;
            if (!(r30 < r2)) { block = 754; continue; }
            r3 = r6;
          case 754:
            r0 = r3;
          case 757:
            r29 = r29 + r33;
            r29 = r29 + r0;
            r29 = r29 + r32;
            r23 = r31 + r29;
            r17 = r30 + r28;
            block = 127; continue;
          case 782:
            r25 = r19[26];
            if (typeof r25 === "function") { block = 804; continue; }
            r53 = "Trying to call a non-function";
            r17 = H.invalid(r53);
          case 804:
            r24 = H.globalValue("Error");
            r17 = r19[25];
            r53 = r17[15];
            r23 = void 0;
            r54 = r23;
            r17 = Reflect.construct(r24, [r53]);
            r17 = H.isObject(r17) ? r17 : r23;
            r8 = 15;
            r17.code = r8;
            r23 = H.globalValue("Error");
            r23 = r23.captureStackTrace;
            if (!r23) { block = 875; continue; }
            r24 = H.globalValue("Error");
            r23 = r24.captureStackTrace;
            r23 = Reflect.apply(r23, r24, [r17, r25]);
          case 875:
            throw r17;
          case 877:
            r25 = r19[26];
            if (typeof r25 === "function") { block = 899; continue; }
            r53 = "Trying to call a non-function";
            r17 = H.invalid(r53);
          case 899:
            r24 = H.globalValue("Error");
            r17 = r19[25];
            r53 = r17[11];
            r23 = void 0;
            r54 = r23;
            r17 = Reflect.construct(r24, [r53]);
            r17 = H.isObject(r17) ? r17 : r23;
            r8 = 11;
            r17.code = r8;
            r23 = H.globalValue("Error");
            r23 = r23.captureStackTrace;
            if (!r23) { block = 970; continue; }
            r24 = H.globalValue("Error");
            r23 = r24.captureStackTrace;
            r23 = Reflect.apply(r23, r24, [r17, r25]);
          case 970:
            throw r17;
          case 972:
            r24 = r19[26];
            if (typeof r24 === "function") { block = 994; continue; }
            r53 = "Trying to call a non-function";
            r17 = H.invalid(r53);
          case 994:
            r25 = H.globalValue("Error");
            r17 = r19[25];
            r53 = r17[9];
            r23 = void 0;
            r54 = r23;
            r17 = Reflect.construct(r25, [r53]);
            r17 = H.isObject(r17) ? r17 : r23;
            r8 = 9;
            r17.code = r8;
            r23 = H.globalValue("Error");
            r23 = r23.captureStackTrace;
            if (!r23) { block = 1065; continue; }
            r23 = H.globalValue("Error");
            r20 = r23.captureStackTrace;
            r20 = Reflect.apply(r20, r23, [r17, r24]);
          case 1065:
            throw r17;
          case 1067:
            r23 = r19[2];
            r20 = r19[106];
            r17 = r18.length;
            if (typeof r20 === "function") { block = 1098; continue; }
            r53 = "Trying to call a non-function";
            r20 = H.invalid(r53);
          case 1098:
            if (r17 > r4) { block = 1109; continue; }
            r4 = 22;
            if (!(r21 > r5)) { block = 1112; continue; }
          case 1109:
            r4 = 98;
          case 1112:
            r20 = void 0;
            r53 = r22 + r4;
            r54 = r20;
            r17 = Reflect.construct(r23, [r53]);
            r17 = H.isObject(r17) ? r17 : r20;
            r20 = r18.length;
            r16 = r2 < r20;
            r5 = 1;
            r4 = 0;
            r24 = r21;
            r20 = r24;
            if (!r16) { block = 1289; continue; }
          case 1157:
            r30 = r18[r4];
            r26 = r17.set;
            r25 = r30.c;
            r29 = r19[105];
            r52 = r30.o;
            r50 = r30.f;
            r49 = r30.u;
            r23 = r30.c;
            r48 = r23.length;
            r54 = void 0;
            r53 = r17;
            r51 = r30;
            r47 = r7;
            r23 = Reflect.apply(r29, r54, [r53, r52, r51, r50, r49, r48, r47]);
            r23 = Reflect.apply(r26, r17, [r25, r23]);
            r50 = r30.f;
            r49 = r30.u;
            r23 = r30.c;
            r48 = r23.length;
            r47 = r30.o;
            r46 = r30.m;
            r54 = void 0;
            r53 = r17;
            r52 = r24;
            r51 = r30;
            r24 = Reflect.apply(r29, r54, [r53, r52, r51, r50, r49, r48, r47, r46]);
            r4 = r4 + r5;
            r23 = r18.length;
            r20 = r24;
            if (r4 < r23) { block = 1157; continue; }
          case 1289:
            r49 = r22 - r21;
            r19 = r19[107];
            r50 = r18.length;
            r54 = void 0;
            r53 = r17;
            r52 = r20;
            r51 = 0;
            r48 = r21;
            r15 = Reflect.apply(r19, r54, [r53, r52, r51, r50, r49, r48]);
            return r17;
        }
      }
    }, env);
  }

  // F9124 · unzip
  function make9124(env) {
    return H.capture(function unzip(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = H.scope(env);
            r20 = arg1;
            r19[0] = r20;
            r21 = arg2;
            r18 = arg3;
            r19[1] = r18;
            r24 = r21;
            if (r18) { block = 35; continue; }
            r19[1] = r21;
            r24 = {};
            r18 = r21;
          case 35:
            r17 = env;
            if (!(typeof r18 === "function")) { block = 1075; continue; }
            r18 = [];
            r19[2] = r18;
            r18 = make21801(r19);
            r19[3] = r18;
            r21 = globalThis;
            r23 = H.globalValue("Object");
            r22 = r23.create;
            r16 = null;
            r25 = Reflect.apply(r22, r23, [r16]);
            r19[4] = r25;
            r22 = make21802(r19);
            r19[5] = r22;
            r23 = r17[110];
            r14 = void 0;
            r22 = make21803(r19);
            r22 = Reflect.apply(r23, r14, [r22]);
            r26 = r20.length;
            r19[6] = r26;
            r5 = 22;
            r3 = r26 - r5;
            r27 = r17[58];
            if (typeof r27 === "function") { block = 150; continue; }
            r32 = "Trying to call a non-function";
            r22 = H.invalid(r32);
          case 150:
            r22 = r20[r3];
            r6 = 1;
            r5 = r3 + r6;
            r23 = r20[r5];
            r7 = 8;
            r5 = r23 << r7;
            r12 = r22 | r5;
            r10 = 2;
            r5 = r3 + r10;
            r22 = r20[r5];
            r5 = 16;
            r0 = r22 << r5;
            r11 = 3;
            r9 = r3 + r11;
            r22 = r20[r9];
            r9 = 24;
            r1 = r22 << r9;
            r0 = r12 | r0;
            r0 = r0 | r1;
            r0 = r0 >>> 0;
            r13 = 101010256;
            r12 = 65558;
            r23 = 0;
            r1 = r3;
            r22 = r27;
            r3 = r1;
            r27 = r22;
            if (r0 === r13) { block = 371; continue; }
          case 253:
            r0 = r1;
            if (r0 < r23) { block = 970; continue; }
            r2 = r26 - r0;
            if (r12 < r2) { block = 970; continue; }
            r28 = r17[58];
            if (typeof r28 === "function") { block = 296; continue; }
            r32 = "Trying to call a non-function";
            r29 = H.invalid(r32);
          case 296:
            r2 = r0 - r6;
            r29 = r20[r2];
            r0 = r2 + r6;
            r30 = r20[r0];
            r0 = r30 << r7;
            r8 = r29 | r0;
            r0 = r2 + r10;
            r29 = r20[r0];
            r0 = r29 << r5;
            r4 = r2 + r11;
            r29 = r20[r4];
            r4 = r29 << r9;
            r0 = r8 | r0;
            r0 = r0 | r4;
            r0 = r0 >>> 0;
            r1 = r2;
            r22 = r28;
            r3 = r1;
            r27 = r22;
            if (!(r0 === r13)) { block = 253; continue; }
          case 371:
            r26 = r17[57];
            if (typeof r26 === "function") { block = 393; continue; }
            r32 = "Trying to call a non-function";
            r26 = H.invalid(r32);
          case 393:
            r0 = r3 + r7;
            r26 = r20[r0];
            r0 = r0 + r6;
            r28 = r20[r0];
            r0 = r28 << r7;
            r0 = r26 | r0;
            r19[7] = r0;
            r0 = r3 + r5;
            r26 = Reflect.apply(r27, r14, [r20, r0]);
            r19[8] = r26;
            r0 = 20;
            r0 = r3 - r0;
            r26 = Reflect.apply(r27, r14, [r20, r0]);
            r0 = 117853008;
            if (!(r26 == r0)) { block = 884; continue; }
            r26 = r17[59];
            if (typeof r26 === "function") { block = 483; continue; }
            r32 = "Trying to call a non-function";
            r28 = H.invalid(r32);
          case 483:
            if (typeof r22 === "function") { block = 501; continue; }
            r32 = "Trying to call a non-function";
            r28 = H.invalid(r32);
          case 501:
            r0 = 12;
            r0 = r3 - r0;
            r28 = r20[r0];
            r3 = r0 + r6;
            r29 = r20[r3];
            r3 = r29 << r7;
            r12 = r28 | r3;
            r3 = r0 + r10;
            r28 = r20[r3];
            r3 = r28 << r5;
            r1 = r0 + r11;
            r28 = r20[r1];
            r1 = r28 << r9;
            r3 = r12 | r3;
            r3 = r3 | r1;
            r1 = r3 >>> 0;
            if (typeof r22 === "function") { block = 581; continue; }
            r32 = "Trying to call a non-function";
            r28 = H.invalid(r32);
          case 581:
            r12 = 4;
            r3 = r0 + r12;
            r28 = r20[r3];
            r0 = r3 + r6;
            r29 = r20[r0];
            r0 = r29 << r7;
            r13 = r28 | r0;
            r0 = r3 + r10;
            r28 = r20[r0];
            r0 = r28 << r5;
            r3 = r3 + r11;
            r28 = r20[r3];
            r3 = r28 << r9;
            r0 = r13 | r0;
            r0 = r0 | r3;
            r0 = r0 >>> 0;
            r3 = 4294967296.0;
            r0 = r0 * r3;
            r1 = r1 + r0;
            r28 = Reflect.apply(r27, r14, [r20, r1]);
            r0 = 101075792;
            if (!(r28 == r0)) { block = 884; continue; }
            r0 = 32;
            r0 = r1 + r0;
            r27 = Reflect.apply(r27, r14, [r20, r0]);
            r19[7] = r27;
            if (typeof r26 === "function") { block = 715; continue; }
            r32 = "Trying to call a non-function";
            r26 = H.invalid(r32);
          case 715:
            if (typeof r22 === "function") { block = 733; continue; }
            r32 = "Trying to call a non-function";
            r26 = H.invalid(r32);
          case 733:
            r0 = 48;
            r1 = r1 + r0;
            r26 = r20[r1];
            r0 = r1 + r6;
            r27 = r20[r0];
            r0 = r27 << r7;
            r2 = r26 | r0;
            r0 = r1 + r10;
            r26 = r20[r0];
            r0 = r26 << r5;
            r13 = r1 + r11;
            r26 = r20[r13];
            r13 = r26 << r9;
            r0 = r2 | r0;
            r0 = r0 | r13;
            r0 = r0 >>> 0;
            if (typeof r22 === "function") { block = 813; continue; }
            r32 = "Trying to call a non-function";
            r22 = H.invalid(r32);
          case 813:
            r1 = r1 + r12;
            r22 = r20[r1];
            r6 = r1 + r6;
            r26 = r20[r6];
            r7 = r26 << r7;
            r7 = r22 | r7;
            r10 = r1 + r10;
            r22 = r20[r10];
            r5 = r22 << r5;
            r1 = r1 + r11;
            r20 = r20[r1];
            r9 = r20 << r9;
            r5 = r7 | r5;
            r5 = r5 | r9;
            r5 = r5 >>> 0;
            r5 = r5 * r3;
            r5 = r0 + r5;
            r19[8] = r5;
          case 884:
            r22 = r19[7];
            if (r22) { block = 903; continue; }
            r20 = r19[5];
            r20 = Reflect.apply(r20, r14, [r16, r25]);
            block = 968; continue;
          case 903:
            r19[9] = r22;
            r20 = r24;
            if (!r24) { block = 918; continue; }
            r20 = r24.filter;
          case 918:
            r19[10] = r20;
            r20 = r24;
            if (!r20) { block = 934; continue; }
            r20 = r24.filenameDecoder;
          case 934:
            r19[11] = r20;
            r20 = make21804(r19);
            r15 = r23 < r22;
            r23 = 0;
            if (!r15) { block = 968; continue; }
          case 952:
            r15 = Reflect.apply(r20, r14, [r23]);
            r24 = r19[12];
            r23 = H.inc(r24);
            if (r23 < r22) { block = 952; continue; }
          case 968:
            return r18;
          case 970:
            r20 = r19[5];
            r23 = r17[26];
            if (typeof r23 === "function") { block = 996; continue; }
            r32 = "Trying to call a non-function";
            r19 = H.invalid(r32);
          case 996:
            r24 = H.globalValue("Error");
            r19 = r17[25];
            r32 = r19[13];
            r22 = void 0;
            r33 = r22;
            r19 = Reflect.construct(r24, [r32]);
            r19 = H.isObject(r19) ? r19 : r22;
            r5 = 13;
            r19.code = r5;
            r22 = H.globalValue("Error");
            r22 = r22.captureStackTrace;
            if (!r22) { block = 1067; continue; }
            r22 = H.globalValue("Error");
            r21 = r22.captureStackTrace;
            r21 = Reflect.apply(r21, r22, [r19, r23]);
          case 1067:
            r19 = Reflect.apply(r20, r14, [r19, r16]);
            return r18;
          case 1075:
            r20 = r17[26];
            if (typeof r20 === "function") { block = 1097; continue; }
            r32 = "Trying to call a non-function";
            r18 = H.invalid(r32);
          case 1097:
            r18 = globalThis;
            r21 = H.globalValue("Error");
            r17 = r17[25];
            r32 = r17[7];
            r19 = void 0;
            r33 = r19;
            r17 = Reflect.construct(r21, [r32]);
            r17 = H.isObject(r17) ? r17 : r19;
            r5 = 7;
            r17.code = r5;
            r19 = H.globalValue("Error");
            r19 = r19.captureStackTrace;
            if (!r19) { block = 1170; continue; }
            r19 = H.globalValue("Error");
            r18 = r19.captureStackTrace;
            r18 = Reflect.apply(r18, r19, [r17, r20]);
          case 1170:
            throw r17;
        }
      }
    }, env);
  }

  // F9125 · unzipSync
  function make9125(env) {
    return H.capture(function unzipSync(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r25 = arg1;
            r18 = globalThis;
            r20 = H.globalValue("Object");
            r19 = r20.create;
            r15 = null;
            r19 = Reflect.apply(r19, r20, [r15]);
            r24 = r25.length;
            r2 = 22;
            r5 = r24 - r2;
            r20 = r17[58];
            if (typeof r20 === "function") { block = 60; continue; }
            r41 = "Trying to call a non-function";
            r21 = H.invalid(r41);
          case 60:
            r21 = r25[r5];
            r6 = 1;
            r2 = r5 + r6;
            r22 = r25[r2];
            r9 = 8;
            r2 = r22 << r9;
            r13 = r21 | r2;
            r8 = 2;
            r2 = r5 + r8;
            r21 = r25[r2];
            r2 = 16;
            r0 = r21 << r2;
            r3 = 3;
            r11 = r5 + r3;
            r21 = r25[r11];
            r11 = 24;
            r1 = r21 << r11;
            r0 = r13 | r0;
            r0 = r0 | r1;
            r0 = r0 >>> 0;
            r14 = 101010256;
            r10 = 65558;
            r13 = 0;
            r1 = r5;
            r21 = r20;
            r5 = r1;
            r20 = r21;
            if (r0 === r14) { block = 281; continue; }
          case 163:
            r0 = r1;
            if (r0 < r13) { block = 1503; continue; }
            r4 = r24 - r0;
            if (r10 < r4) { block = 1503; continue; }
            r22 = r17[58];
            if (typeof r22 === "function") { block = 206; continue; }
            r41 = "Trying to call a non-function";
            r23 = H.invalid(r41);
          case 206:
            r4 = r0 - r6;
            r23 = r25[r4];
            r0 = r4 + r6;
            r26 = r25[r0];
            r0 = r26 << r9;
            r12 = r23 | r0;
            r0 = r4 + r8;
            r23 = r25[r0];
            r0 = r23 << r2;
            r7 = r4 + r3;
            r23 = r25[r7];
            r7 = r23 << r11;
            r0 = r12 | r0;
            r0 = r0 | r7;
            r0 = r0 >>> 0;
            r1 = r4;
            r21 = r22;
            r5 = r1;
            r20 = r21;
            if (!(r0 === r14)) { block = 163; continue; }
          case 281:
            r22 = r17[57];
            if (typeof r22 === "function") { block = 303; continue; }
            r41 = "Trying to call a non-function";
            r22 = H.invalid(r41);
          case 303:
            r0 = r5 + r9;
            r22 = r25[r0];
            r0 = r0 + r6;
            r23 = r25[r0];
            r0 = r23 << r9;
            r14 = r22 | r0;
            r15 = void 0;
            r0 = r5 + r2;
            r28 = Reflect.apply(r20, r15, [r25, r0]);
            r0 = 20;
            r0 = r5 - r0;
            r26 = Reflect.apply(r20, r15, [r25, r0]);
            r0 = 117853008;
            r23 = r28;
            r22 = r14;
            if (!(r26 == r0)) { block = 795; continue; }
            r26 = r17[59];
            if (typeof r26 === "function") { block = 393; continue; }
            r41 = "Trying to call a non-function";
            r27 = H.invalid(r41);
          case 393:
            if (typeof r21 === "function") { block = 411; continue; }
            r41 = "Trying to call a non-function";
            r27 = H.invalid(r41);
          case 411:
            r0 = 12;
            r0 = r5 - r0;
            r27 = r25[r0];
            r5 = r0 + r6;
            r29 = r25[r5];
            r5 = r29 << r9;
            r10 = r27 | r5;
            r5 = r0 + r8;
            r27 = r25[r5];
            r5 = r27 << r2;
            r1 = r0 + r3;
            r27 = r25[r1];
            r1 = r27 << r11;
            r5 = r10 | r5;
            r5 = r5 | r1;
            r1 = r5 >>> 0;
            if (typeof r21 === "function") { block = 491; continue; }
            r41 = "Trying to call a non-function";
            r27 = H.invalid(r41);
          case 491:
            r10 = 4;
            r5 = r0 + r10;
            r27 = r25[r5];
            r0 = r5 + r6;
            r29 = r25[r0];
            r0 = r29 << r9;
            r4 = r27 | r0;
            r0 = r5 + r8;
            r27 = r25[r0];
            r0 = r27 << r2;
            r5 = r5 + r3;
            r27 = r25[r5];
            r5 = r27 << r11;
            r0 = r4 | r0;
            r0 = r0 | r5;
            r0 = r0 >>> 0;
            r5 = 4294967296.0;
            r0 = r0 * r5;
            r1 = r1 + r0;
            r27 = Reflect.apply(r20, r15, [r25, r1]);
            r0 = 101075792;
            r23 = r28;
            r22 = r14;
            if (!(r27 == r0)) { block = 795; continue; }
            r0 = 32;
            r0 = r1 + r0;
            r20 = Reflect.apply(r20, r15, [r25, r0]);
            if (typeof r26 === "function") { block = 627; continue; }
            r41 = "Trying to call a non-function";
            r26 = H.invalid(r41);
          case 627:
            if (typeof r21 === "function") { block = 645; continue; }
            r41 = "Trying to call a non-function";
            r26 = H.invalid(r41);
          case 645:
            r0 = 48;
            r1 = r1 + r0;
            r26 = r25[r1];
            r0 = r1 + r6;
            r27 = r25[r0];
            r0 = r27 << r9;
            r4 = r26 | r0;
            r0 = r1 + r8;
            r26 = r25[r0];
            r0 = r26 << r2;
            r14 = r1 + r3;
            r26 = r25[r14];
            r14 = r26 << r11;
            r0 = r4 | r0;
            r0 = r0 | r14;
            r0 = r0 >>> 0;
            if (typeof r21 === "function") { block = 725; continue; }
            r41 = "Trying to call a non-function";
            r21 = H.invalid(r41);
          case 725:
            r10 = r1 + r10;
            r21 = r25[r10];
            r1 = r10 + r6;
            r26 = r25[r1];
            r1 = r26 << r9;
            r1 = r21 | r1;
            r8 = r10 + r8;
            r21 = r25[r8];
            r2 = r21 << r2;
            r10 = r10 + r3;
            r21 = r25[r10];
            r11 = r21 << r11;
            r2 = r1 | r2;
            r2 = r2 | r11;
            r2 = r2 >>> 0;
            r2 = r2 * r5;
            r23 = r0 + r2;
            r22 = r20;
          case 795:
            if (r22) { block = 800; continue; }
            return r19;
          case 800:
            r26 = arg2;
            r21 = r26;
            if (!r26) { block = 814; continue; }
            r21 = r26.filter;
          case 814:
            r20 = r26;
            if (!r20) { block = 826; continue; }
            r20 = r26.filenameDecoder;
          case 826:
            r16 = r13 < r22;
            r1 = 1032;
            r11 = 28;
            r5 = 30;
            r0 = 26;
            r2 = 0;
            if (!r16) { block = 1406; continue; }
          case 853:
            r26 = r17[101];
            r29 = Reflect.apply(r26, r15, [r25, r23, r20]);
            r32 = r29[0];
            r34 = r29[1];
            r27 = r29[2];
            r31 = r29[3];
            r28 = r29[4];
            r26 = r29[5];
            r33 = r29[6];
            r35 = r29[7];
            r29 = r17[98];
            r10 = r2;
            if (typeof r29 === "function") { block = 921; continue; }
            r41 = "Trying to call a non-function";
            r29 = H.invalid(r41);
          case 921:
            r29 = r35 + r5;
            r30 = r17[57];
            r37 = r35 + r0;
            if (typeof r30 === "function") { block = 951; continue; }
            r41 = "Trying to call a non-function";
            r36 = H.invalid(r41);
          case 951:
            r36 = r25[r37];
            r37 = r37 + r6;
            r37 = r25[r37];
            r3 = r37 << r9;
            r8 = r36 | r3;
            r35 = r35 + r11;
            if (typeof r30 === "function") { block = 993; continue; }
            r41 = "Trying to call a non-function";
            r30 = H.invalid(r41);
          case 993:
            r30 = r25[r35];
            r35 = r35 + r6;
            r35 = r25[r35];
            r3 = r35 << r9;
            r3 = r30 | r3;
            if (r26 > r24) { block = 1408; continue; }
            r29 = r29 + r8;
            r30 = r29 + r3;
            r29 = r30 + r27;
            if (r29 > r24) { block = 1408; continue; }
            if (!(r32 == r9)) { block = 1054; continue; }
            r3 = r27 * r1;
            if (r31 > r3) { block = 1408; continue; }
          case 1054:
            if (!r21) { block = 1102; continue; }
            r29 = {name: null, compression: null, mtime: null, attrs: null, size: null, originalSize: null};
            r29.name = r28;
            r29.compression = r32;
            r29.mtime = r34;
            r29.attrs = r33;
            r29.size = r27;
            r29.originalSize = r31;
            r29 = Reflect.apply(r21, r15, [r29]);
            if (!r29) { block = 1392; continue; }
          case 1102:
            if (r32) { block = 1194; continue; }
            r29 = r17[24];
            r35 = r30 + r27;
            if (typeof r29 === "function") { block = 1131; continue; }
            r41 = "Trying to call a non-function";
            r29 = H.invalid(r41);
          case 1131:
            r33 = r30;
            if (!(r33 < r13)) { block = 1140; continue; }
            r33 = 0;
          case 1140:
            r29 = r25.length;
            if (!(r35 > r29)) { block = 1154; continue; }
            r35 = r25.length;
          case 1154:
            r34 = r17[2];
            r29 = r25.subarray;
            r41 = Reflect.apply(r29, r25, [r33, r35]);
            r33 = void 0;
            r42 = r33;
            r29 = Reflect.construct(r34, [r41]);
            r29 = H.isObject(r29) ? r29 : r33;
            r19[r28] = r29;
            block = 1392; continue;
          case 1194:
            if (r32 == r9) { block = 1309; continue; }
            r34 = r17[26];
            r29 = "unknown compression type ";
            r33 = r29 + r32;
            if (typeof r34 === "function") { block = 1230; continue; }
            r41 = "Trying to call a non-function";
            r29 = H.invalid(r41);
          case 1230:
            r29 = H.globalValue("Error");
            if (r33) { block = 1247; continue; }
            r32 = r17[25];
            r33 = r32[14];
          case 1247:
            r32 = void 0;
            r42 = r32;
            r41 = r33;
            r29 = Reflect.construct(r29, [r41]);
            r29 = H.isObject(r29) ? r29 : r32;
            r3 = 14;
            r29.code = r3;
            r32 = H.globalValue("Error");
            r32 = r32.captureStackTrace;
            if (!r32) { block = 1307; continue; }
            r33 = H.globalValue("Error");
            r32 = r33.captureStackTrace;
            r32 = Reflect.apply(r32, r33, [r29, r34]);
          case 1307:
            throw r29;
          case 1309:
            r29 = r25.subarray;
            r27 = r30 + r27;
            r32 = Reflect.apply(r29, r25, [r30, r27]);
            r27 = {out: null};
            r29 = r17[2];
            r30 = void 0;
            r42 = r30;
            r41 = r31;
            r29 = Reflect.construct(r29, [r41]);
            r29 = H.isObject(r29) ? r29 : r30;
            r27.out = r29;
            r31 = r17[27];
            r39 = r27.out;
            r38 = r27.dictionary;
            r40 = {i: 2};
            r42 = void 0;
            r41 = r32;
            r27 = Reflect.apply(r31, r42, [r41, r40, r39, r38]);
            r19[r28] = r27;
          case 1392:
            r2 = r10 + r6;
            r23 = r26;
            if (r2 < r22) { block = 853; continue; }
          case 1406:
            return r19;
          case 1408:
            r22 = r17[26];
            if (typeof r22 === "function") { block = 1430; continue; }
            r41 = "Trying to call a non-function";
            r19 = H.invalid(r41);
          case 1430:
            r21 = H.globalValue("Error");
            r19 = r17[25];
            r41 = r19[13];
            r20 = void 0;
            r42 = r20;
            r19 = Reflect.construct(r21, [r41]);
            r19 = H.isObject(r19) ? r19 : r20;
            r2 = 13;
            r19.code = r2;
            r20 = H.globalValue("Error");
            r20 = r20.captureStackTrace;
            if (!r20) { block = 1501; continue; }
            r21 = H.globalValue("Error");
            r20 = r21.captureStackTrace;
            r20 = Reflect.apply(r20, r21, [r19, r22]);
          case 1501:
            throw r19;
          case 1503:
            r20 = r17[26];
            if (typeof r20 === "function") { block = 1525; continue; }
            r41 = "Trying to call a non-function";
            r19 = H.invalid(r41);
          case 1525:
            r21 = H.globalValue("Error");
            r17 = r17[25];
            r41 = r17[13];
            r19 = void 0;
            r42 = r19;
            r17 = Reflect.construct(r21, [r41]);
            r17 = H.isObject(r17) ? r17 : r19;
            r2 = 13;
            r17.code = r2;
            r19 = H.globalValue("Error");
            r19 = r19.captureStackTrace;
            if (!r19) { block = 1596; continue; }
            r19 = H.globalValue("Error");
            r18 = r19.captureStackTrace;
            r18 = Reflect.apply(r18, r19, [r17, r20]);
          case 1596:
            throw r17;
        }
      }
    }, env);
  }

  // F9126 · wk
  function make9126(env) {
    return H.capture(function wk(arg1, arg2, arg3, arg4) {
    }, env);
  }

  // F9127 · freb
  function make9127(env) {
    return H.capture(function freb(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r10 = arg1;
            r8 = arg2;
            r9 = r7[3];
            r11 = void 0;
            r4 = 31;
            r13 = r11;
            r12 = r4;
            r9 = Reflect.construct(r9, [r12]);
            r9 = H.isObject(r9) ? r9 : r11;
            r5 = 1;
            r2 = 0;
          case 39:
            r6 = r2 - r5;
            r11 = r10[r6];
            r6 = r5 << r11;
            r11 = r8 + r6;
            r9[r2] = r11;
            r2 = r2 + r5;
            r8 = r11;
            if (r2 < r4) { block = 39; continue; }
            r10 = r7[4];
            r12 = r9[30];
            r8 = void 0;
            r13 = r8;
            r7 = Reflect.construct(r10, [r12]);
            r8 = H.isObject(r7) ? r7 : r8;
            r6 = 30;
            r4 = 5;
            r2 = r5;
          case 102:
            r10 = r9[r2];
            r3 = r2 + r5;
            r7 = r9[r3];
            r1 = r2;
            if (!(r10 < r7)) { block = 152; continue; }
          case 121:
            r7 = r9[r1];
            r7 = r10 - r7;
            r0 = r7 << r4;
            r0 = r0 | r1;
            r8[r10] = r0;
            r10 = H.inc(r10);
            r7 = r9[r3];
            if (r10 < r7) { block = 121; continue; }
          case 152:
            r2 = r3;
            if (r2 < r6) { block = 102; continue; }
            r7 = {b: null, r: null};
            r7.b = r9;
            r7.r = r8;
            return r7;
        }
      }
    }, env);
  }

  // F9128 · hMap
  function make9128(env) {
    return H.capture(function hMap(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r14 = arg1;
            r13 = arg2;
            r12 = r14.length;
            r9 = r15[3];
            r10 = void 0;
            r21 = r10;
            r20 = r13;
            r9 = Reflect.construct(r9, [r20]);
            r9 = H.isObject(r9) ? r9 : r10;
            r6 = 0;
            r8 = r6 < r12;
            r4 = 1;
            r0 = 0;
            if (!r8) { block = 87; continue; }
          case 50:
            r10 = r14[r0];
            r1 = r0;
            if (!r10) { block = 79; continue; }
            r10 = r14[r1];
            r3 = r10 - r4;
            r10 = r9[r3];
            r10 = H.inc(r10);
            r9[r3] = r10;
          case 79:
            r0 = r1 + r4;
            if (r0 < r12) { block = 50; continue; }
          case 87:
            r10 = r15[3];
            r11 = void 0;
            r21 = r11;
            r20 = r13;
            r10 = Reflect.construct(r10, [r20]);
            r11 = H.isObject(r10) ? r10 : r11;
            r8 = r4 < r13;
            r0 = r4;
            if (!r8) { block = 151; continue; }
          case 119:
            r1 = r0 - r4;
            r16 = r11[r1];
            r10 = r9[r1];
            r10 = r16 + r10;
            r1 = r10 << r4;
            r11[r0] = r1;
            r0 = r0 + r4;
            if (r0 < r13) { block = 119; continue; }
          case 151:
            r9 = arg3;
            r10 = r15[3];
            if (r9) { block = 269; continue; }
            r16 = void 0;
            r21 = r16;
            r20 = r12;
            r9 = Reflect.construct(r10, [r20]);
            r16 = H.isObject(r9) ? r9 : r16;
            r8 = r6 < r12;
            r1 = 15;
            r0 = 0;
            r9 = r16;
            if (!r8) { block = 416; continue; }
          case 197:
            r17 = r14[r0];
            r3 = r0;
            if (!r17) { block = 253; continue; }
            r18 = r15[12];
            r17 = r14[r3];
            r2 = r17 - r4;
            r17 = r11[r2];
            r17 = H.numeric(r17);
            r19 = H.inc(r17);
            r11[r2] = r19;
            r17 = r18[r17];
            r18 = r14[r3];
            r2 = r1 - r18;
            r2 = r17 >> r2;
            r16[r3] = r2;
          case 253:
            r0 = r3 + r4;
            r9 = r16;
            if (r0 < r12) { block = 197; continue; }
            block = 416; continue;
          case 269:
            r20 = r4 << r13;
            r16 = void 0;
            r21 = r16;
            r10 = Reflect.construct(r10, [r20]);
            r10 = H.isObject(r10) ? r10 : r16;
            r0 = 15;
            r1 = r0 - r13;
            r8 = r6 < r12;
            r0 = 4;
            r6 = 0;
            r9 = r10;
            if (!r8) { block = 416; continue; }
          case 310:
            r16 = r14[r6];
            r3 = r6;
            if (!r16) { block = 405; continue; }
            r16 = r14[r3];
            r2 = r3 << r0;
            r7 = r2 | r16;
            r16 = r14[r3];
            r17 = r13 - r16;
            r16 = r14[r3];
            r2 = r16 - r4;
            r16 = r11[r2];
            r16 = H.numeric(r16);
            r18 = H.inc(r16);
            r11[r2] = r18;
            r16 = r16 << r17;
            r2 = r4 << r17;
            r2 = r2 - r4;
            r2 = r16 | r2;
            if (!(r16 <= r2)) { block = 405; continue; }
          case 382:
            r17 = r15[12];
            r17 = r17[r16];
            r5 = r17 >> r1;
            r10[r5] = r7;
            r16 = H.inc(r16);
            if (r16 <= r2) { block = 382; continue; }
          case 405:
            r6 = r3 + r4;
            r9 = r10;
            if (r6 < r12) { block = 310; continue; }
          case 416:
            return r9;
        }
      }
    }, env);
  }

  // F9129 · max
  function make9129(env) {
    return H.capture(function max(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r6 = r7[0];
            r5 = r7.length;
            r2 = 1;
            r3 = r2 < r5;
            r0 = r2;
            r4 = r6;
            if (!r3) { block = 65; continue; }
          case 28:
            r5 = r7[r0];
            r1 = r0;
            r8 = r6;
            if (!(r5 > r8)) { block = 46; continue; }
            r8 = r7[r1];
          case 46:
            r0 = r1 + r2;
            r5 = r7.length;
            r6 = r8;
            r4 = r6;
            if (r0 < r5) { block = 28; continue; }
          case 65:
            return r4;
        }
      }
    }, env);
  }

  // F9130 · bits
  function make9130(env) {
    return H.capture(function bits(arg1, arg2, arg3) {
      const value = arg2 / 8;
      const value2 = value | 0;
      const value3 = arg1[value2];
      const value4 = value2 + 1;
      const value5 = arg1[value4];
      const value6 = value5 << 8;
      const value7 = value3 | value6;
      const value8 = arg2 & 7;
      const value9 = value7 >> value8;
      return value9 & arg3;
    }, env);
  }

  // F9131 · bits16
  function make9131(env) {
    return H.capture(function bits16(arg1, arg2) {
      const value = arg2 / 8;
      const value2 = value | 0;
      const value3 = arg1[value2];
      const value4 = value2 + 1;
      const value5 = arg1[value4];
      const value6 = value5 << 8;
      const value7 = value3 | value6;
      const value8 = value2 + 2;
      const value9 = arg1[value8];
      const value10 = value9 << 16;
      const value11 = arg2 & 7;
      const value12 = value7 | value10;
      return value12 >> value11;
    }, env);
  }

  // F9132 · shft
  function make9132(env) {
    return H.capture(function shft(arg1) {
      const value = arg1 + 7;
      const value2 = value / 8;
      return value2 | 0;
    }, env);
  }

  // F9133 · slc
  function make9133(env) {
    return H.capture(function slc(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg2;
            r1 = null;
            if (r6 == r1) { block = 15; continue; }
            r0 = 0;
            if (!(r6 < r0)) { block = 17; continue; }
          case 15:
            r6 = 0;
          case 17:
            r5 = arg1;
            r3 = arg3;
            if (r3 == r1) { block = 36; continue; }
            r2 = r5.length;
            if (!(r3 > r2)) { block = 41; continue; }
          case 36:
            r3 = r5.length;
          case 41:
            r2 = env;
            r4 = r2[2];
            r2 = r5.subarray;
            r8 = Reflect.apply(r2, r5, [r6, r3]);
            r3 = void 0;
            r9 = r3;
            r2 = Reflect.construct(r4, [r8]);
            r2 = H.isObject(r2) ? r2 : r3;
            return r2;
        }
      }
    }, env);
  }

  // F9134 · err
  function make9134(env) {
    return H.capture(function err(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = arg1;
      r5 = arg2;
      r2 = globalThis;
      r0 = H.globalValue("Error");
      if (!(r5)) {
        r4 = r1[25];
        r5 = r4[r3];
      }
      r4 = void 0;
      r8 = r4;
      r7 = r5;
      r0 = Reflect.construct(r0, [r7]);
      r0 = H.isObject(r0) ? r0 : r4;
      r0.code = r3;
      r3 = H.globalValue("Error");
      r3 = r3.captureStackTrace;
      if (r3) {
        r3 = H.globalValue("Error");
        r2 = r3.captureStackTrace;
        r1 = r1[26];
        r1 = Reflect.apply(r2, r3, [r0, r1]);
      }
      r1 = arg3;
      if (!(r1)) {
        throw r0;
      }
      return r0;
    }, env);
  }

  // F9135 · inflt
  function make9135(env) {
    return H.capture(function inflt(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r61 = arg1;
            r60 = arg4;
            r59 = r61.length;
            r16 = 0;
            r58 = 0;
            if (!r60) { block = 23; continue; }
            r58 = r60.length;
          case 23:
            r57 = arg2;
            r44 = arg3;
            r10 = 8;
            r33 = r59 * r10;
            r41 = !r44;
            r56 = r57.i;
            if (!r44) { block = 55; continue; }
            r29 = 2;
            r41 = r56 != r29;
          case 55:
            r55 = r57.f;
            if (r55) { block = 66; continue; }
            r55 = 0;
          case 66:
            r54 = r57.p;
            if (r54) { block = 77; continue; }
            r54 = 0;
          case 77:
            r53 = r57.b;
            if (r53) { block = 88; continue; }
            r53 = 0;
          case 88:
            r42 = env;
            r52 = r57.l;
            r51 = r57.d;
            r50 = r57.m;
            r49 = r57.n;
            if (!r59) { block = 123; continue; }
            if (!r55) { block = 174; continue; }
            if (r52) { block = 174; continue; }
          case 123:
            if (r44) { block = 149; continue; }
            r43 = r42[2];
            r45 = void 0;
            r98 = r45;
            r97 = 0;
            r43 = Reflect.construct(r43, [r97]);
            r43 = H.isObject(r43) ? r43 : r45;
            block = 172; continue;
          case 149:
            r46 = r44.subarray;
            r45 = r57.b;
            if (r45) { block = 166; continue; }
            r45 = 0;
          case 166:
            r43 = Reflect.apply(r46, r44, [r16, r45]);
          case 172:
            return r43;
          case 174:
            r48 = r44;
            if (r48) { block = 206; continue; }
            r43 = r42[2];
            r29 = 3;
            r97 = r59 * r29;
            r45 = void 0;
            r98 = r45;
            r43 = Reflect.construct(r43, [r97]);
            r48 = H.isObject(r43) ? r43 : r45;
          case 206:
            r5 = 1;
            r43 = globalThis;
            r14 = 2;
            r22 = 131072;
            r20 = 16;
            r12 = 7;
            r19 = 15;
            r13 = 3;
            r17 = 4;
            r23 = 257;
            r24 = 254;
            r34 = 264;
            r35 = 256;
            r38 = null;
            r27 = 5;
            r30 = 9;
            r39 = void 0;
            r25 = 11;
            r26 = 127;
            r36 = 18;
            r37 = 17;
            r28 = 31;
            r31 = 14;
            r32 = 19;
            r29 = 10;
          case 290:
            r78 = r48;
            r69 = r49;
            r68 = r50;
            r67 = r51;
            r66 = r52;
            r70 = r53;
            r46 = r54;
            r76 = r55;
            r74 = r69;
            r73 = r68;
            r72 = r67;
            r79 = r66;
            r45 = r46;
            if (r66) { block = 2122; continue; }
            r75 = r42[21];
            if (typeof r75 === "function") { block = 357; continue; }
            r97 = "Trying to call a non-function";
            r47 = H.invalid(r97);
          case 357:
            r18 = r46 / r10;
            r18 = r18 | 0;
            r47 = r61[r18];
            r18 = r18 + r5;
            r62 = r61[r18];
            r18 = r62 << r10;
            r11 = r47 | r18;
            r18 = r46 & r12;
            r47 = r46 + r5;
            if (typeof r75 === "function") { block = 410; continue; }
            r97 = "Trying to call a non-function";
            r62 = H.invalid(r97);
          case 410:
            r18 = r11 >> r18;
            r18 = r18 & r5;
            r11 = r47 / r10;
            r11 = r11 | 0;
            r62 = r61[r11];
            r11 = r11 + r5;
            r63 = r61[r11];
            r11 = r63 << r10;
            r6 = r62 | r11;
            r11 = r47 & r12;
            r11 = r6 >> r11;
            r11 = r11 & r13;
            r82 = r46 + r13;
            if (r11) { block = 811; continue; }
            r46 = r42[23];
            if (typeof r46 === "function") { block = 489; continue; }
            r97 = "Trying to call a non-function";
            r46 = H.invalid(r97);
          case 489:
            r46 = r82 + r12;
            r6 = r46 / r10;
            r6 = r6 | 0;
            r7 = r6 + r17;
            r6 = r7 - r17;
            r46 = r61[r6];
            r6 = r7 - r13;
            r47 = r61[r6];
            r6 = r47 << r10;
            r2 = r46 | r6;
            r6 = r7 + r2;
            if (r6 > r59) { block = 707; continue; }
            r46 = r78;
            if (!r41) { block = 617; continue; }
            r65 = r70 + r2;
            r71 = r78.length;
            r47 = r78;
            if (!(r65 > r71)) { block = 614; continue; }
            r64 = r42[2];
            r63 = H.globalValue("Math");
            r62 = r63.max;
            r0 = r71 * r14;
            r97 = Reflect.apply(r62, r63, [r0, r65]);
            r63 = void 0;
            r98 = r63;
            r62 = Reflect.construct(r64, [r97]);
            r62 = H.isObject(r62) ? r62 : r63;
            r63 = r62.set;
            r63 = Reflect.apply(r63, r62, [r78]);
            r47 = r62;
          case 614:
            r46 = r47;
          case 617:
            r62 = r46.set;
            r63 = r61.subarray;
            r64 = H.globalValue("Math");
            r47 = r64.min;
            r65 = r46.length;
            r65 = r7 + r65;
            r0 = r65 - r70;
            r47 = Reflect.apply(r47, r64, [r6, r0]);
            r47 = Reflect.apply(r63, r61, [r7, r47]);
            r47 = Reflect.apply(r62, r46, [r47, r70]);
            r62 = r70 + r2;
            r57.b = r62;
            r65 = r6 * r10;
            r57.p = r65;
            r57.f = r18;
            r63 = r46;
            r64 = r18;
            block = 3410; continue;
          case 707:
            r47 = r78;
            r46 = r70;
            if (!r56) { block = 3491; continue; }
            r81 = r42[26];
            if (typeof r81 === "function") { block = 741; continue; }
            r97 = "Trying to call a non-function";
            r71 = H.invalid(r97);
          case 741:
            r80 = H.globalValue("Error");
            r71 = r42[25];
            r97 = r71[0];
            r77 = void 0;
            r98 = r77;
            r71 = Reflect.construct(r80, [r97]);
            r71 = H.isObject(r71) ? r71 : r77;
            r71.code = r16;
            r77 = H.globalValue("Error");
            r77 = r77.captureStackTrace;
            if (!r77) { block = 809; continue; }
            r80 = H.globalValue("Error");
            r77 = r80.captureStackTrace;
            r77 = Reflect.apply(r77, r80, [r71, r81]);
          case 809:
            throw r71;
          case 811:
            if (r11 === r5) { block = 1979; continue; }
            if (r11 === r14) { block = 914; continue; }
            r81 = r42[26];
            if (typeof r81 === "function") { block = 844; continue; }
            r97 = "Trying to call a non-function";
            r71 = H.invalid(r97);
          case 844:
            r80 = H.globalValue("Error");
            r71 = r42[25];
            r97 = r71[1];
            r77 = void 0;
            r98 = r77;
            r71 = Reflect.construct(r80, [r97]);
            r71 = H.isObject(r71) ? r71 : r77;
            r71.code = r5;
            r77 = H.globalValue("Error");
            r77 = r77.captureStackTrace;
            if (!r77) { block = 912; continue; }
            r80 = H.globalValue("Error");
            r77 = r80.captureStackTrace;
            r77 = Reflect.apply(r77, r80, [r71, r81]);
          case 912:
            throw r71;
          case 914:
            if (typeof r75 === "function") { block = 932; continue; }
            r97 = "Trying to call a non-function";
            r71 = H.invalid(r97);
          case 932:
            r11 = r82 / r10;
            r11 = r11 | 0;
            r71 = r61[r11];
            r11 = r11 + r5;
            r77 = r61[r11];
            r11 = r77 << r10;
            r6 = r71 | r11;
            if (typeof r75 === "function") { block = 977; continue; }
            r97 = "Trying to call a non-function";
            r71 = H.invalid(r97);
          case 977:
            r71 = r82 + r29;
            r11 = r71 / r10;
            r11 = r11 | 0;
            r77 = r61[r11];
            r11 = r11 + r5;
            r80 = r61[r11];
            r11 = r80 << r10;
            r2 = r77 | r11;
            if (typeof r75 === "function") { block = 1026; continue; }
            r97 = "Trying to call a non-function";
            r75 = H.invalid(r97);
          case 1026:
            r11 = r82 & r12;
            r11 = r6 >> r11;
            r11 = r11 & r28;
            r11 = r11 + r23;
            r6 = r71 & r12;
            r6 = r2 >> r6;
            r6 = r6 & r19;
            r6 = r6 + r17;
            r71 = r82 + r27;
            r2 = r71 / r10;
            r2 = r2 | 0;
            r75 = r61[r2];
            r2 = r2 + r5;
            r77 = r61[r2];
            r2 = r77 << r10;
            r7 = r75 | r2;
            r2 = r71 & r12;
            r2 = r7 >> r2;
            r2 = r2 & r28;
            r2 = r11 + r2;
            r7 = r2 + r5;
            r71 = r82 + r31;
            r77 = r42[2];
            r80 = void 0;
            r98 = r80;
            r97 = r7;
            r75 = Reflect.construct(r77, [r97]);
            r81 = void 0;
            r98 = r81;
            r97 = r32;
            r77 = Reflect.construct(r77, [r97]);
            r81 = H.isObject(r77) ? r77 : r81;
            r2 = 0;
            if (!(r16 < r6)) { block = 1247; continue; }
          case 1155:
            r77 = r42[7];
            r77 = r77[r2];
            r83 = r42[21];
            r0 = r2;
            if (typeof r83 === "function") { block = 1188; continue; }
            r97 = "Trying to call a non-function";
            r83 = H.invalid(r97);
          case 1188:
            r4 = r0 * r13;
            r83 = r71 + r4;
            r4 = r83 / r10;
            r4 = r4 | 0;
            r84 = r61[r4];
            r4 = r4 + r5;
            r85 = r61[r4];
            r4 = r85 << r10;
            r21 = r84 | r4;
            r4 = r83 & r12;
            r4 = r21 >> r4;
            r4 = r4 & r12;
            r81[r77] = r4;
            r2 = r0 + r5;
            if (r2 < r6) { block = 1155; continue; }
          case 1247:
            r77 = r42[20];
            if (typeof r77 === "function") { block = 1269; continue; }
            r97 = "Trying to call a non-function";
            r77 = H.invalid(r97);
          case 1269:
            r84 = r81[0];
            r83 = r81.length;
            r40 = r5 < r83;
            r2 = r5;
            r77 = r84;
            if (!r40) { block = 1328; continue; }
          case 1291:
            r83 = r81[r2];
            r0 = r2;
            r85 = r84;
            if (!(r83 > r85)) { block = 1309; continue; }
            r85 = r81[r0];
          case 1309:
            r2 = r0 + r5;
            r83 = r81.length;
            r84 = r85;
            r77 = r84;
            if (r2 < r83) { block = 1291; continue; }
          case 1328:
            r80 = H.isObject(r75) ? r75 : r80;
            r6 = r6 * r13;
            r71 = r71 + r6;
            r6 = r5 << r77;
            r2 = r6 - r5;
            r75 = r42[13];
            r77 = Reflect.apply(r75, r39, [r81, r77, r5]);
            r6 = 0;
            r75 = r71;
            r71 = r75;
            if (!(r16 < r7)) { block = 1778; continue; }
          case 1374:
            r81 = r42[21];
            r15 = r6;
            r83 = r75;
            if (typeof r81 === "function") { block = 1402; continue; }
            r97 = "Trying to call a non-function";
            r84 = H.invalid(r97);
          case 1402:
            r0 = r83 / r10;
            r0 = r0 | 0;
            r84 = r61[r0];
            r0 = r0 + r5;
            r85 = r61[r0];
            r0 = r85 << r10;
            r4 = r84 | r0;
            r0 = r83 & r12;
            r0 = r4 >> r0;
            r0 = r0 & r2;
            r84 = r77[r0];
            r0 = r84 & r19;
            r83 = r83 + r0;
            r21 = r84 >> r17;
            if (r21 < r20) { block = 1751; continue; }
            if (r21 === r20) { block = 1630; continue; }
            if (r21 === r37) { block = 1561; continue; }
            r4 = 0;
            r85 = 0;
            r84 = r83;
            if (!(r21 === r36)) { block = 1703; continue; }
            if (typeof r81 === "function") { block = 1507; continue; }
            r97 = "Trying to call a non-function";
            r86 = H.invalid(r97);
          case 1507:
            r0 = r83 / r10;
            r0 = r0 | 0;
            r86 = r61[r0];
            r0 = r0 + r5;
            r87 = r61[r0];
            r0 = r87 << r10;
            r1 = r86 | r0;
            r0 = r83 & r12;
            r0 = r1 >> r0;
            r0 = r0 & r26;
            r4 = r25 + r0;
            r84 = r83 + r12;
            r85 = 0;
            block = 1703; continue;
          case 1561:
            if (typeof r81 === "function") { block = 1579; continue; }
            r97 = "Trying to call a non-function";
            r86 = H.invalid(r97);
          case 1579:
            r0 = r83 / r10;
            r0 = r0 | 0;
            r86 = r61[r0];
            r0 = r0 + r5;
            r87 = r61[r0];
            r0 = r87 << r10;
            r1 = r86 | r0;
            r0 = r83 & r12;
            r0 = r1 >> r0;
            r0 = r0 & r12;
            r4 = r13 + r0;
            r84 = r83 + r13;
            r85 = 0;
            block = 1703; continue;
          case 1630:
            if (typeof r81 === "function") { block = 1648; continue; }
            r97 = "Trying to call a non-function";
            r81 = H.invalid(r97);
          case 1648:
            r0 = r83 / r10;
            r0 = r0 | 0;
            r81 = r61[r0];
            r0 = r0 + r5;
            r86 = r61[r0];
            r0 = r86 << r10;
            r1 = r81 | r0;
            r0 = r83 & r12;
            r0 = r1 >> r0;
            r0 = r0 & r13;
            r4 = r13 + r0;
            r84 = r83 + r14;
            r1 = r15 - r5;
            r85 = r80[r1];
          case 1703:
            r3 = r4 - r5;
            r1 = r15;
            r0 = r1;
            r81 = r84;
            if (!r4) { block = 1762; continue; }
          case 1719:
            r9 = r1 + r5;
            r80[r1] = r85;
            r8 = r3 - r5;
            r4 = r3;
            r3 = r8;
            r1 = r9;
            r0 = r1;
            r81 = r84;
            if (r4) { block = 1719; continue; }
            block = 1762; continue;
          case 1751:
            r0 = r15 + r5;
            r80[r15] = r21;
            r81 = r83;
          case 1762:
            r6 = r0;
            r75 = r81;
            r71 = r75;
            if (r6 < r7) { block = 1374; continue; }
          case 1778:
            r75 = r80.subarray;
            r75 = Reflect.apply(r75, r80, [r16, r11]);
            r77 = r80.subarray;
            r83 = Reflect.apply(r77, r80, [r11]);
            r77 = r42[20];
            if (typeof r77 === "function") { block = 1823; continue; }
            r97 = "Trying to call a non-function";
            r80 = H.invalid(r97);
          case 1823:
            r84 = r75[0];
            r81 = r75.length;
            r40 = r5 < r81;
            r11 = r5;
            r80 = r84;
            if (!r40) { block = 1882; continue; }
          case 1845:
            r81 = r75[r11];
            r6 = r11;
            r85 = r84;
            if (!(r81 > r85)) { block = 1863; continue; }
            r85 = r75[r6];
          case 1863:
            r11 = r6 + r5;
            r81 = r75.length;
            r84 = r85;
            r80 = r84;
            if (r11 < r81) { block = 1845; continue; }
          case 1882:
            if (typeof r77 === "function") { block = 1900; continue; }
            r97 = "Trying to call a non-function";
            r77 = H.invalid(r97);
          case 1900:
            r84 = r83[0];
            r81 = r83.length;
            r40 = r5 < r81;
            r11 = r5;
            r81 = r84;
            if (!r40) { block = 1959; continue; }
          case 1922:
            r77 = r83[r11];
            r6 = r11;
            r85 = r84;
            if (!(r77 > r85)) { block = 1940; continue; }
            r85 = r83[r6];
          case 1940:
            r11 = r6 + r5;
            r77 = r83.length;
            r84 = r85;
            r81 = r84;
            if (r11 < r77) { block = 1922; continue; }
          case 1959:
            r77 = r42[13];
            r75 = Reflect.apply(r77, r39, [r75, r80, r5]);
            r77 = Reflect.apply(r77, r39, [r83, r81, r5]);
            block = 1996; continue;
          case 1979:
            r75 = r42[17];
            r77 = r42[19];
            r81 = r27;
            r80 = r30;
            r71 = r82;
          case 1996:
            r74 = r81;
            r73 = r80;
            r72 = r77;
            r79 = r75;
            r45 = r71;
            r76 = r18;
            if (!(r45 > r33)) { block = 2122; continue; }
            r47 = r78;
            r46 = r70;
            if (!r56) { block = 3491; continue; }
            r80 = r42[26];
            if (typeof r80 === "function") { block = 2052; continue; }
            r97 = "Trying to call a non-function";
            r71 = H.invalid(r97);
          case 2052:
            r77 = H.globalValue("Error");
            r71 = r42[25];
            r97 = r71[0];
            r75 = void 0;
            r98 = r75;
            r71 = Reflect.construct(r77, [r97]);
            r71 = H.isObject(r71) ? r71 : r75;
            r71.code = r16;
            r75 = H.globalValue("Error");
            r75 = r75.captureStackTrace;
            if (!r75) { block = 2120; continue; }
            r77 = H.globalValue("Error");
            r75 = r77.captureStackTrace;
            r75 = Reflect.apply(r75, r77, [r71, r80]);
          case 2120:
            throw r71;
          case 2122:
            r84 = r78;
            if (!r41) { block = 2200; continue; }
            r81 = r70 + r22;
            r82 = r78.length;
            r71 = r78;
            if (!(r81 > r82)) { block = 2197; continue; }
            r80 = r42[2];
            r77 = H.globalValue("Math");
            r75 = r77.max;
            r18 = r82 * r14;
            r97 = Reflect.apply(r75, r77, [r18, r81]);
            r77 = void 0;
            r98 = r77;
            r75 = Reflect.construct(r80, [r97]);
            r75 = H.isObject(r75) ? r75 : r77;
            r77 = r75.set;
            r77 = Reflect.apply(r77, r75, [r78]);
            r71 = r75;
          case 2197:
            r84 = r71;
          case 2200:
            r18 = r5 << r73;
            r11 = r18 - r5;
            r18 = r5 << r74;
            r18 = r18 - r5;
            r83 = r45;
            r82 = r70;
            r81 = r83;
          case 2225:
            r90 = r42[22];
            r75 = r84;
            r80 = r83;
            r70 = r82;
            r71 = r81;
            if (typeof r90 === "function") { block = 2259; continue; }
            r97 = "Trying to call a non-function";
            r45 = H.invalid(r97);
          case 2259:
            r6 = r71 / r10;
            r6 = r6 | 0;
            r45 = r61[r6];
            r2 = r6 + r5;
            r77 = r61[r2];
            r2 = r77 << r10;
            r7 = r45 | r2;
            r6 = r6 + r14;
            r45 = r61[r6];
            r6 = r45 << r20;
            r2 = r71 & r12;
            r6 = r7 | r6;
            r6 = r6 >> r2;
            r6 = r6 & r11;
            r45 = r79[r6];
            r6 = r45 >> r17;
            r2 = r45 & r19;
            r78 = r71 + r2;
            if (r78 > r33) { block = 3302; continue; }
            if (r45) { block = 2432; continue; }
            r85 = r42[26];
            if (typeof r85 === "function") { block = 2362; continue; }
            r97 = "Trying to call a non-function";
            r45 = H.invalid(r97);
          case 2362:
            r77 = H.globalValue("Error");
            r45 = r42[25];
            r97 = r45[2];
            r71 = void 0;
            r98 = r71;
            r45 = Reflect.construct(r77, [r97]);
            r45 = H.isObject(r45) ? r45 : r71;
            r45.code = r14;
            r71 = H.globalValue("Error");
            r71 = r71.captureStackTrace;
            if (!r71) { block = 2430; continue; }
            r77 = H.globalValue("Error");
            r71 = r77.captureStackTrace;
            r71 = Reflect.apply(r71, r77, [r45, r85]);
          case 2430:
            throw r45;
          case 2432:
            if (r6 < r35) { block = 3269; continue; }
            r77 = r78;
            r71 = null;
            r45 = r77;
            if (r6 === r35) { block = 3317; continue; }
            r85 = r6 - r24;
            r86 = r78;
            if (!(r34 < r6)) { block = 2562; continue; }
            r2 = r6 - r23;
            r87 = r42[5];
            r87 = r87[r2];
            r88 = r42[21];
            r7 = r5 << r87;
            if (typeof r88 === "function") { block = 2503; continue; }
            r97 = "Trying to call a non-function";
            r88 = H.invalid(r97);
          case 2503:
            r7 = r7 - r5;
            r0 = r78 / r10;
            r0 = r0 | 0;
            r88 = r61[r0];
            r0 = r0 + r5;
            r89 = r61[r0];
            r0 = r89 << r10;
            r0 = r88 | r0;
            r88 = r42[8];
            r88 = r88[r2];
            r2 = r78 & r12;
            r2 = r0 >> r2;
            r2 = r2 & r7;
            r85 = r2 + r88;
            r86 = r78 + r87;
          case 2562:
            if (typeof r90 === "function") { block = 2580; continue; }
            r97 = "Trying to call a non-function";
            r87 = H.invalid(r97);
          case 2580:
            r2 = r86 / r10;
            r2 = r2 | 0;
            r87 = r61[r2];
            r7 = r2 + r5;
            r88 = r61[r7];
            r7 = r88 << r10;
            r0 = r87 | r7;
            r2 = r2 + r14;
            r87 = r61[r2];
            r2 = r87 << r20;
            r7 = r86 & r12;
            r2 = r0 | r2;
            r2 = r2 >> r7;
            r2 = r2 & r18;
            r87 = r72[r2];
            r2 = r87 >> r17;
            if (r87) { block = 2738; continue; }
            r92 = r42[26];
            if (typeof r92 === "function") { block = 2668; continue; }
            r97 = "Trying to call a non-function";
            r88 = H.invalid(r97);
          case 2668:
            r91 = H.globalValue("Error");
            r88 = r42[25];
            r97 = r88[3];
            r89 = void 0;
            r98 = r89;
            r88 = Reflect.construct(r91, [r97]);
            r88 = H.isObject(r88) ? r88 : r89;
            r88.code = r13;
            r89 = H.globalValue("Error");
            r89 = r89.captureStackTrace;
            if (!r89) { block = 2736; continue; }
            r91 = H.globalValue("Error");
            r89 = r91.captureStackTrace;
            r89 = Reflect.apply(r89, r91, [r88, r92]);
          case 2736:
            throw r88;
          case 2738:
            r7 = r87 & r19;
            r89 = r86 + r7;
            r86 = r42[10];
            r87 = r86[r2];
            r92 = r87;
            r88 = r89;
            if (!(r13 < r2)) { block = 2861; continue; }
            r86 = r42[6];
            r86 = r86[r2];
            if (typeof r90 === "function") { block = 2790; continue; }
            r97 = "Trying to call a non-function";
            r90 = H.invalid(r97);
          case 2790:
            r2 = r89 / r10;
            r2 = r2 | 0;
            r90 = r61[r2];
            r7 = r2 + r5;
            r91 = r61[r7];
            r7 = r91 << r10;
            r4 = r90 | r7;
            r2 = r2 + r14;
            r90 = r61[r2];
            r2 = r90 << r20;
            r7 = r5 << r86;
            r7 = r7 - r5;
            r0 = r89 & r12;
            r2 = r4 | r2;
            r2 = r2 >> r0;
            r2 = r2 & r7;
            r92 = r87 + r2;
            r88 = r89 + r86;
          case 2861:
            if (r88 > r33) { block = 3162; continue; }
            r91 = r75;
            if (!r41) { block = 2946; continue; }
            r93 = r70 + r22;
            r94 = r75.length;
            r86 = r75;
            if (!(r93 > r94)) { block = 2943; continue; }
            r90 = r42[2];
            r89 = H.globalValue("Math");
            r87 = r89.max;
            r2 = r94 * r14;
            r97 = Reflect.apply(r87, r89, [r2, r93]);
            r89 = void 0;
            r98 = r89;
            r87 = Reflect.construct(r90, [r97]);
            r87 = H.isObject(r87) ? r87 : r89;
            r89 = r87.set;
            r89 = Reflect.apply(r89, r87, [r75]);
            r86 = r87;
          case 2943:
            r91 = r86;
          case 2946:
            r90 = r70 + r85;
            r86 = r70;
            if (!(r70 < r92)) { block = 3018; continue; }
            r89 = r58 - r92;
            r87 = H.globalValue("Math");
            r85 = r87.min;
            r87 = Reflect.apply(r85, r87, [r92, r90]);
            r85 = r89 + r70;
            if (r85 < r16) { block = 3070; continue; }
            r85 = r70;
            r86 = r85;
            if (!(r70 < r87)) { block = 3018; continue; }
          case 2996:
            r93 = r89 + r85;
            r93 = r60[r93];
            r91[r85] = r93;
            r85 = H.inc(r85);
            r86 = r85;
            if (r86 < r87) { block = 2996; continue; }
          case 3018:
            r89 = r86;
            r87 = r91;
            r85 = r88;
            r86 = r89;
            if (!(r86 < r90)) { block = 3285; continue; }
          case 3037:
            r93 = r89 - r92;
            r93 = r91[r93];
            r91[r89] = r93;
            r89 = H.inc(r89);
            r87 = r91;
            r85 = r88;
            r86 = r89;
            if (r86 < r90) { block = 3037; continue; }
            block = 3285; continue;
          case 3070:
            r92 = r42[26];
            if (typeof r92 === "function") { block = 3092; continue; }
            r97 = "Trying to call a non-function";
            r89 = H.invalid(r97);
          case 3092:
            r91 = H.globalValue("Error");
            r89 = r42[25];
            r97 = r89[3];
            r90 = void 0;
            r98 = r90;
            r89 = Reflect.construct(r91, [r97]);
            r89 = H.isObject(r89) ? r89 : r90;
            r89.code = r13;
            r90 = H.globalValue("Error");
            r90 = r90.captureStackTrace;
            if (!r90) { block = 3160; continue; }
            r91 = H.globalValue("Error");
            r90 = r91.captureStackTrace;
            r90 = Reflect.apply(r90, r91, [r89, r92]);
          case 3160:
            throw r89;
          case 3162:
            r77 = r80;
            r71 = r79;
            r45 = r88;
            if (!r56) { block = 3317; continue; }
            r91 = r42[26];
            if (typeof r91 === "function") { block = 3199; continue; }
            r97 = "Trying to call a non-function";
            r88 = H.invalid(r97);
          case 3199:
            r90 = H.globalValue("Error");
            r88 = r42[25];
            r97 = r88[0];
            r89 = void 0;
            r98 = r89;
            r88 = Reflect.construct(r90, [r97]);
            r88 = H.isObject(r88) ? r88 : r89;
            r88.code = r16;
            r89 = H.globalValue("Error");
            r89 = r89.captureStackTrace;
            if (!r89) { block = 3267; continue; }
            r90 = H.globalValue("Error");
            r89 = r90.captureStackTrace;
            r89 = Reflect.apply(r89, r90, [r88, r91]);
          case 3267:
            throw r88;
          case 3269:
            r89 = H.numeric(r70);
            r86 = H.inc(r89);
            r75[r89] = r6;
            r87 = r75;
            r85 = r78;
          case 3285:
            r84 = r87;
            r82 = r86;
            r83 = r85;
            r81 = r83;
            block = 2225; continue;
          case 3302:
            r77 = r80;
            r71 = r79;
            r45 = r78;
            if (r56) { block = 3593; continue; }
          case 3317:
            r57.l = r71;
            r57.p = r77;
            r57.b = r70;
            r57.f = r76;
            r63 = r75;
            r69 = r74;
            r68 = r73;
            r67 = r72;
            r62 = r70;
            r65 = r45;
            r64 = r76;
            r66 = r71;
            if (!r66) { block = 3410; continue; }
            r57.m = r73;
            r57.d = r72;
            r57.n = r74;
            r63 = r75;
            r69 = r74;
            r68 = r73;
            r67 = r72;
            r66 = r71;
            r62 = r70;
            r65 = r45;
            r64 = r5;
          case 3410:
            r47 = r63;
            r46 = r62;
            if (r64) { block = 3491; continue; }
            r48 = r63;
            r49 = r69;
            r50 = r68;
            r51 = r67;
            r52 = r66;
            r53 = r62;
            r54 = r65;
            r55 = r64;
            if (r41) { block = 290; continue; }
            r45 = r63.length;
            r48 = r63;
            r49 = r69;
            r50 = r68;
            r51 = r67;
            r52 = r66;
            r53 = r62;
            r54 = r65;
            r55 = r64;
            r47 = r48;
            r46 = r53;
            if (r46 < r45) { block = 290; continue; }
          case 3491:
            r45 = r47.length;
            if (r46 == r45) { block = 3579; continue; }
            if (r44) { block = 3579; continue; }
            r44 = r42[24];
            if (typeof r44 === "function") { block = 3525; continue; }
            r97 = "Trying to call a non-function";
            r44 = H.invalid(r97);
          case 3525:
            if (r46 == r38) { block = 3541; continue; }
            r44 = r47.length;
            r45 = r46;
            if (!(r45 > r44)) { block = 3546; continue; }
          case 3541:
            r45 = r47.length;
          case 3546:
            r48 = r42[2];
            r44 = r47.subarray;
            r97 = Reflect.apply(r44, r47, [r16, r45]);
            r45 = void 0;
            r98 = r45;
            r44 = Reflect.construct(r48, [r97]);
            r44 = H.isObject(r44) ? r44 : r45;
            block = 3591; continue;
          case 3579:
            r45 = r47.subarray;
            r44 = Reflect.apply(r45, r47, [r16, r46]);
          case 3591:
            return r44;
          case 3593:
            r45 = r42[26];
            if (typeof r45 === "function") { block = 3615; continue; }
            r97 = "Trying to call a non-function";
            r44 = H.invalid(r97);
          case 3615:
            r46 = H.globalValue("Error");
            r42 = r42[25];
            r97 = r42[0];
            r44 = void 0;
            r98 = r44;
            r42 = Reflect.construct(r46, [r97]);
            r42 = H.isObject(r42) ? r42 : r44;
            r42.code = r16;
            r44 = H.globalValue("Error");
            r44 = r44.captureStackTrace;
            if (!r44) { block = 3683; continue; }
            r44 = H.globalValue("Error");
            r43 = r44.captureStackTrace;
            r43 = Reflect.apply(r43, r44, [r42, r45]);
          case 3683:
            throw r42;
        }
      }
    }, env);
  }

  // F9136 · wbits
  function make9136(env) {
    return H.capture(function wbits(arg1, arg2, arg3) {
      const value = arg2 & 7;
      const value2 = arg3 << value;
      const value3 = arg2 / 8;
      const value4 = value3 | 0;
      const value5 = arg1[value4];
      const value6 = value5 | value2;
      arg1[value4] = value6;
      const value7 = value4 + 1;
      const value8 = arg1[value7];
      const value9 = value2 >> 8;
      const value10 = value8 | value9;
      arg1[value7] = value10;
      return void 0;
    }, env);
  }

  // F9137 · wbits16
  function make9137(env) {
    return H.capture(function wbits16(arg1, arg2, arg3) {
      const value = arg2 & 7;
      const value2 = arg3 << value;
      const value3 = arg2 / 8;
      const value4 = value3 | 0;
      const value5 = arg1[value4];
      const value6 = value5 | value2;
      arg1[value4] = value6;
      const value7 = value4 + 1;
      const value8 = arg1[value7];
      const value9 = value2 >> 8;
      const value10 = value8 | value9;
      arg1[value7] = value10;
      const value11 = value4 + 2;
      const value12 = arg1[value11];
      const value13 = value2 >> 16;
      const value14 = value12 | value13;
      arg1[value11] = value14;
      return void 0;
    }, env);
  }

  // F9138 · hTree
  function make9138(env) {
    return H.capture(function hTree(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = arg1;
            r18 = [];
            r16 = r17.length;
            r13 = 0;
            r14 = r13 < r16;
            r7 = 1;
            r6 = 0;
            if (!r14) { block = 77; continue; }
          case 26:
            r16 = r17[r6];
            r8 = r6;
            if (!r16) { block = 64; continue; }
            r19 = r18.push;
            r16 = {s: null, f: null};
            r16.s = r8;
            r20 = r17[r8];
            r16.f = r20;
            r16 = Reflect.apply(r19, r18, [r16]);
          case 64:
            r6 = r8 + r7;
            r16 = r17.length;
            if (r6 < r16) { block = 26; continue; }
          case 77:
            r17 = env;
            r16 = r18.length;
            r19 = r18.slice;
            r21 = Reflect.apply(r19, r18, []);
            if (r16 <= r7) { block = 1080; continue; }
            r20 = r18.sort;
            r14 = void 0;
            r19 = make21806(r14);
            r19 = Reflect.apply(r20, r18, [r19]);
            r20 = r18.push;
            r19 = {s: -1, f: 25001};
            r19 = Reflect.apply(r20, r18, [r19]);
            r22 = r18[0];
            r20 = r18[1];
            r19 = {s: -1, f: null, l: null, r: null};
            r24 = r22.f;
            r23 = r20.f;
            r23 = r24 + r23;
            r19.f = r23;
            r19.l = r22;
            r19.r = r20;
            r18[r13] = r19;
            r0 = r16 - r7;
            r6 = 2;
            r3 = r6;
            r5 = r7;
            r1 = 0;
            r8 = r5;
            if (r7 === r0) { block = 392; continue; }
          case 213:
            r19 = r18[r1];
            r20 = r19.f;
            r19 = r18[r3];
            r19 = r19.f;
            r12 = r3;
            r0 = r5;
            r4 = r1;
            if (r20 < r19) { block = 258; continue; }
            r9 = r12 + r7;
            r10 = r4;
            r2 = r12;
            block = 268; continue;
          case 258:
            r10 = r4 + r7;
            r9 = r12;
            r2 = r4;
          case 268:
            r22 = r18[r2];
            if (r10 === r0) { block = 300; continue; }
            r19 = r18[r10];
            r20 = r19.f;
            r19 = r18[r9];
            r19 = r19.f;
            if (r20 < r19) { block = 312; continue; }
          case 300:
            r11 = r9 + r7;
            r4 = r10;
            r2 = r9;
            block = 322; continue;
          case 312:
            r4 = r10 + r7;
            r11 = r9;
            r2 = r10;
          case 322:
            r20 = r18[r2];
            r5 = r0 + r7;
            r19 = {s: -1, f: null, l: null, r: null};
            r24 = r22.f;
            r23 = r20.f;
            r23 = r24 + r23;
            r19.f = r23;
            r19.l = r22;
            r19.r = r20;
            r18[r0] = r19;
            r0 = r16 - r7;
            r3 = r11;
            r1 = r4;
            r8 = r5;
            if (!(r8 === r0)) { block = 213; continue; }
          case 392:
            r19 = r21[0];
            r20 = r19.s;
            r15 = r7 < r16;
            r0 = r7;
            r19 = r20;
            if (!r15) { block = 456; continue; }
          case 414:
            r22 = r21[r0];
            r23 = r22.s;
            r22 = r20;
            r1 = r0;
            if (!(r23 > r22)) { block = 442; continue; }
            r23 = r21[r1];
            r22 = r23.s;
          case 442:
            r0 = r1 + r7;
            r20 = r22;
            r19 = r20;
            if (r0 < r16) { block = 414; continue; }
          case 456:
            r25 = H.scope(null);
            r22 = r17[3];
            r35 = r19 + r7;
            r20 = void 0;
            r36 = r20;
            r19 = Reflect.construct(r22, [r35]);
            r23 = H.isObject(r19) ? r19 : r20;
            r25[0] = r23;
            r31 = r17[31];
            r8 = r8 - r7;
            r19 = r18[r8];
            if (typeof r31 === "function") { block = 519; continue; }
            r35 = "Trying to call a non-function";
            r20 = H.invalid(r35);
          case 519:
            r20 = r19.s;
            r8 = -1;
            if (r20 == r8) { block = 550; continue; }
            r20 = r19.s;
            r23[r20] = r13;
            r24 = 0;
            block = 749; continue;
          case 550:
            r28 = globalThis;
            r26 = H.globalValue("Math");
            r22 = r26.max;
            r27 = r19.l;
            if (typeof r31 === "function") { block = 587; continue; }
            r35 = "Trying to call a non-function";
            r20 = H.invalid(r35);
          case 587:
            r20 = r27.s;
            if (r20 == r8) { block = 610; continue; }
            r20 = r27.s;
            r23[r20] = r7;
            r20 = r7;
            block = 653; continue;
          case 610:
            r32 = H.globalValue("Math");
            r30 = r32.max;
            r29 = r27.l;
            r29 = Reflect.apply(r31, r14, [r29, r23, r6]);
            r27 = r27.r;
            r27 = Reflect.apply(r31, r14, [r27, r23, r6]);
            r20 = Reflect.apply(r30, r32, [r29, r27]);
          case 653:
            r27 = r19.r;
            if (typeof r31 === "function") { block = 677; continue; }
            r35 = "Trying to call a non-function";
            r19 = H.invalid(r35);
          case 677:
            r19 = r27.s;
            if (r19 == r8) { block = 700; continue; }
            r19 = r27.s;
            r23[r19] = r7;
            r19 = r7;
            block = 743; continue;
          case 700:
            r30 = H.globalValue("Math");
            r29 = r30.max;
            r28 = r27.l;
            r28 = Reflect.apply(r31, r14, [r28, r23, r6]);
            r27 = r27.r;
            r27 = Reflect.apply(r31, r14, [r27, r23, r6]);
            r19 = Reflect.apply(r29, r30, [r28, r27]);
          case 743:
            r24 = Reflect.apply(r22, r26, [r20, r19]);
          case 749:
            r19 = arg2;
            r20 = r24;
            if (!(r20 > r19)) { block = 1042; continue; }
            r22 = r24 - r19;
            r5 = r7 << r22;
            r26 = r21.sort;
            r25 = make21807(r25);
            r25 = Reflect.apply(r26, r21, [r25]);
            r14 = r13 < r16;
            r1 = 0;
            r0 = 0;
            r6 = 0;
            r8 = 0;
            if (!r14) { block = 867; continue; }
          case 800:
            r25 = r21[r0];
            r25 = r25.s;
            r26 = r23[r25];
            r4 = r1;
            r3 = r0;
            r6 = r4;
            r8 = r3;
            if (!(r26 > r19)) { block = 867; continue; }
            r26 = r23[r25];
            r26 = r24 - r26;
            r2 = r7 << r26;
            r2 = r5 - r2;
            r1 = r4 + r2;
            r23[r25] = r19;
            r0 = r3 + r7;
            r6 = r1;
            r8 = r0;
            if (r8 < r16) { block = 800; continue; }
          case 867:
            r1 = r6 >> r22;
            r0 = r8;
            r8 = r0;
            r6 = r1;
            if (!(r13 < r6)) { block = 965; continue; }
          case 884:
            r22 = r21[r0];
            r25 = r22.s;
            r22 = r23[r25];
            r11 = r1;
            r2 = r0;
            if (r22 < r19) { block = 916; continue; }
            r3 = r2 + r7;
            r5 = r11;
            block = 949; continue;
          case 916:
            r22 = r23[r25];
            r22 = H.numeric(r22);
            r24 = H.inc(r22);
            r23[r25] = r24;
            r22 = r19 - r22;
            r4 = r22 - r7;
            r4 = r7 << r4;
            r5 = r11 - r4;
            r3 = r2;
          case 949:
            r1 = r5;
            r0 = r3;
            r8 = r0;
            r6 = r1;
            if (r13 < r6) { block = 884; continue; }
          case 965:
            r20 = r19;
            if (!(r13 <= r8)) { block = 1042; continue; }
            r20 = r19;
            if (!r6) { block = 1042; continue; }
          case 978:
            r22 = r21[r8];
            r24 = r22.s;
            r22 = r23[r24];
            r5 = r6;
            r1 = r8;
            r0 = r5;
            if (!(r22 == r19)) { block = 1019; continue; }
            r22 = r23[r24];
            r22 = H.dec(r22);
            r23[r24] = r22;
            r0 = r5 + r7;
          case 1019:
            r1 = r1 - r7;
            r20 = r19;
            if (!(r13 <= r1)) { block = 1042; continue; }
            r8 = r1;
            r20 = r19;
            r6 = r0;
            if (r6) { block = 978; continue; }
          case 1042:
            r19 = {t: null, l: null};
            r21 = r17[2];
            r22 = void 0;
            r36 = r22;
            r35 = r23;
            r21 = Reflect.construct(r21, [r35]);
            r21 = H.isObject(r21) ? r21 : r22;
            r19.t = r21;
            r19.l = r20;
            return r19;
          case 1080:
            if (!r16) { block = 1092; continue; }
            r18 = r18[0];
            r16 = r18.s;
          case 1092:
            r19 = r17[2];
            r35 = r16 + r7;
            r18 = void 0;
            r36 = r18;
            r17 = Reflect.construct(r19, [r35]);
            r17 = H.isObject(r17) ? r17 : r18;
            r17[r16] = r7;
            r16 = {t: null, l: 1};
            r16.t = r17;
            return r16;
        }
      }
    }, env);
  }

  // F9139 · ln
  function make9139(env) {
    return H.capture(function ln(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = arg1;
      r9 = arg2;
      r3 = arg3;
      r2 = r7.s;
      r0 = -1;
      if (!(r2 == r0)) {
        r2 = r7.s;
        r9[r2] = r3;
        r2 = r3;
      } else {
        r4 = env;
        r5 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.max;
        r8 = r4[31];
        r10 = r7.l;
        r0 = 1;
        r4 = r3 + r0;
        r1 = void 0;
        r4 = Reflect.apply(r8, r1, [r10, r9, r4]);
        r7 = r7.r;
        r3 = r3 + r0;
        r3 = Reflect.apply(r8, r1, [r7, r9, r3]);
        r2 = Reflect.apply(r5, r6, [r4, r3]);
      }
      return r2;
    }, env);
  }

  // F9140 · lc
  function make9140(env) {
    return H.capture(function lc(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r31 = arg1;
            r29 = r31.length;
            r30 = r29;
            if (!r30) { block = 55; continue; }
            r33 = H.dec(r29);
            r29 = r31[r33];
            r32 = r33;
            r30 = r32;
            if (r29) { block = 55; continue; }
          case 30:
            r29 = r32;
            r30 = r29;
            if (!r30) { block = 55; continue; }
            r33 = H.dec(r29);
            r29 = r31[r33];
            r32 = r33;
            r30 = r32;
            if (!r29) { block = 30; continue; }
          case 55:
            r29 = env;
            r29 = r29[3];
            r30 = H.inc(r30);
            r32 = void 0;
            r37 = r32;
            r36 = r30;
            r29 = Reflect.construct(r29, [r36]);
            r32 = H.isObject(r29) ? r29 : r32;
            r29 = r31[0];
            r17 = 0;
            r6 = 1;
            r20 = 8208;
            r15 = 5;
            r18 = 3;
            r24 = 2;
            r8 = 6;
            r25 = 8304;
            r21 = 28690;
            r22 = 11;
            r23 = 12305;
            r26 = 10;
            r9 = 138;
            r27 = 32754;
            r10 = 0;
            r11 = r6;
            r12 = r11;
            r19 = 0;
            if (!(r6 <= r30)) { block = 461; continue; }
          case 160:
            r33 = r31[r11];
            r13 = r10;
            r16 = r11;
            r14 = r12;
            r34 = r29;
            if (!(r33 == r34)) { block = 187; continue; }
            if (!(r16 == r30)) { block = 428; continue; }
          case 187:
            if (r34) { block = 290; continue; }
            if (!(r24 < r14)) { block = 290; continue; }
            r4 = r13;
            r3 = r14;
            r5 = r4;
            r0 = r3;
            if (!(r9 < r14)) { block = 235; continue; }
          case 210:
            r1 = r4 + r6;
            r32[r4] = r27;
            r3 = r3 - r9;
            r4 = r1;
            r5 = r4;
            r0 = r3;
            if (r9 < r0) { block = 210; continue; }
          case 235:
            r3 = r5;
            r4 = r0;
            if (!(r24 < r4)) { block = 379; continue; }
            if (r26 < r0) { block = 266; continue; }
            r2 = r0 - r18;
            r2 = r2 << r15;
            r2 = r2 | r23;
            block = 278; continue;
          case 266:
            r0 = r0 - r22;
            r0 = r0 << r15;
            r2 = r0 | r21;
          case 278:
            r3 = r5 + r6;
            r32[r5] = r2;
            r4 = 0;
            block = 379; continue;
          case 290:
            r3 = r13;
            r4 = r14;
            if (!(r18 < r4)) { block = 379; continue; }
            r1 = r13 + r6;
            r32[r13] = r34;
            r0 = r14 - r6;
            r5 = r1;
            r2 = r0;
            if (!(r8 < r2)) { block = 347; continue; }
          case 322:
            r7 = r1 + r6;
            r32[r1] = r25;
            r0 = r0 - r8;
            r1 = r7;
            r5 = r1;
            r2 = r0;
            if (r8 < r2) { block = 322; continue; }
          case 347:
            r3 = r5;
            r4 = r2;
            if (!(r24 < r4)) { block = 379; continue; }
            r3 = r5 + r6;
            r2 = r2 - r18;
            r2 = r2 << r15;
            r2 = r2 | r20;
            r32[r5] = r2;
            r4 = 0;
          case 379:
            r2 = r4 - r6;
            r0 = r3;
            r3 = r0;
            if (!r4) { block = 419; continue; }
          case 392:
            r5 = r0 + r6;
            r32[r0] = r34;
            r1 = r2 - r6;
            r4 = r2;
            r0 = r5;
            r2 = r1;
            r3 = r0;
            if (r4) { block = 392; continue; }
          case 419:
            r33 = r31[r16];
            r4 = r6;
            block = 438; continue;
          case 428:
            r4 = r14 + r6;
            r3 = r13;
            r33 = r34;
          case 438:
            r11 = r16 + r6;
            r10 = r3;
            r12 = r4;
            r29 = r33;
            r19 = r10;
            if (r11 <= r30) { block = 160; continue; }
          case 461:
            r29 = {c: null, n: null};
            r31 = r32.subarray;
            r31 = Reflect.apply(r31, r32, [r17, r19]);
            r29.c = r31;
            r29.n = r30;
            return r29;
        }
      }
    }, env);
  }

  // F9141 · clen
  function make9141(env) {
    return H.capture(function clen(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = arg2;
            r7 = r8.length;
            r2 = 0;
            r6 = r2 < r7;
            r3 = 1;
            r0 = 0;
            r1 = 0;
            if (!r6) { block = 59; continue; }
          case 27:
            r10 = r9[r0];
            r7 = r8[r0];
            r7 = r10 * r7;
            r1 = r1 + r7;
            r0 = r0 + r3;
            r7 = r8.length;
            r2 = r1;
            if (r0 < r7) { block = 27; continue; }
          case 59:
            return r2;
        }
      }
    }, env);
  }

  // F9142 · wfblk
  function make9142(env) {
    return H.capture(function wfblk(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg3;
            r8 = r10.length;
            r9 = env;
            r9 = r9[23];
            r1 = 2;
            r11 = arg2;
            r11 = r11 + r1;
            if (typeof r9 === "function") { block = 43; continue; }
            r12 = "Trying to call a non-function";
            r9 = H.invalid(r12);
          case 43:
            r9 = arg1;
            r5 = 8;
            r2 = 7;
            r11 = r11 + r2;
            r2 = r11 / r5;
            r3 = r2 | 0;
            r9[r3] = r8;
            r4 = 1;
            r0 = r3 + r4;
            r2 = r8 >> r5;
            r9[r0] = r2;
            r11 = r9[r3];
            r2 = 255;
            r6 = r11 ^ r2;
            r1 = r3 + r1;
            r9[r1] = r6;
            r11 = r9[r0];
            r0 = r11 ^ r2;
            r2 = 3;
            r2 = r3 + r2;
            r9[r2] = r0;
            r0 = 0;
            r7 = r0 < r8;
            r2 = 4;
            if (!r7) { block = 156; continue; }
          case 132:
            r11 = r10[r0];
            r1 = r3 + r0;
            r1 = r1 + r2;
            r9[r1] = r11;
            r0 = r0 + r4;
            if (r0 < r8) { block = 132; continue; }
          case 156:
            r2 = r3 + r2;
            r8 = r2 + r8;
            r5 = r8 * r5;
            return r5;
        }
      }
    }, env);
  }

  // F9143 · wblk
  function make9143(env) {
    return H.capture(function wblk(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r29 = env;
            r38 = arg4;
            r26 = r29[28];
            r27 = arg11;
            r30 = H.numeric(r27);
            if (typeof r26 === "function") { block = 34; continue; }
            r54 = "Trying to call a non-function";
            r26 = H.invalid(r54);
          case 34:
            r28 = arg2;
            r26 = arg3;
            r50 = arg5;
            r49 = arg6;
            r11 = 7;
            r5 = r30 & r11;
            r21 = r26 << r5;
            r5 = 8;
            r16 = r30 / r5;
            r16 = r16 | 0;
            r26 = r28[r16];
            r17 = r26 | r21;
            r28[r16] = r17;
            r7 = 1;
            r16 = r16 + r7;
            r26 = r28[r16];
            r21 = r21 >> r5;
            r21 = r26 | r21;
            r28[r16] = r21;
            r21 = 256;
            r26 = r50[r21];
            r26 = H.inc(r26);
            r50[r21] = r26;
            r26 = r29[30];
            r23 = 15;
            r24 = void 0;
            r27 = Reflect.apply(r26, r24, [r50, r23]);
            r44 = r27.t;
            r41 = r27.l;
            r26 = Reflect.apply(r26, r24, [r49, r23]);
            r43 = r26.t;
            r40 = r26.l;
            r26 = r29[32];
            r27 = Reflect.apply(r26, r24, [r44]);
            r46 = r27.c;
            r47 = r27.n;
            r26 = Reflect.apply(r26, r24, [r43]);
            r45 = r26.c;
            r35 = r26.n;
            r26 = r29[3];
            r27 = void 0;
            r10 = 19;
            r55 = r27;
            r54 = r10;
            r26 = Reflect.construct(r26, [r54]);
            r36 = H.isObject(r26) ? r26 : r27;
            r26 = r46.length;
            r17 = 0;
            r25 = r17 < r26;
            r15 = 31;
            r16 = 0;
            if (!r25) { block = 274; continue; }
          case 242:
            r26 = r46[r16];
            r8 = r26 & r15;
            r26 = r36[r8];
            r26 = H.inc(r26);
            r36[r8] = r26;
            r16 = r16 + r7;
            r26 = r46.length;
            if (r16 < r26) { block = 242; continue; }
          case 274:
            r26 = r45.length;
            r25 = r17 < r26;
            r16 = 0;
            if (!r25) { block = 320; continue; }
          case 288:
            r26 = r45[r16];
            r8 = r26 & r15;
            r26 = r36[r8];
            r26 = H.inc(r26);
            r36[r8] = r26;
            r16 = r16 + r7;
            r26 = r45.length;
            if (r16 < r26) { block = 288; continue; }
          case 320:
            r26 = r29[30];
            r26 = Reflect.apply(r26, r24, [r36, r11]);
            r42 = r26.t;
            r48 = r26.l;
            r26 = r29[7];
            r26 = r26[18];
            r26 = r42[r26];
            r16 = 4;
            r8 = r10;
            r20 = r8;
            if (r26) { block = 401; continue; }
          case 365:
            r10 = r8 - r7;
            r20 = r10;
            if (!(r16 < r10)) { block = 401; continue; }
            r26 = r29[7];
            r9 = r10 - r7;
            r26 = r26[r9];
            r26 = r42[r26];
            r8 = r10;
            r20 = r8;
            if (!r26) { block = 365; continue; }
          case 401:
            r27 = arg10;
            r18 = 5;
            r34 = r27 + r18;
            r33 = r29[33];
            r26 = r29[14];
            if (typeof r33 === "function") { block = 437; continue; }
            r54 = "Trying to call a non-function";
            r31 = H.invalid(r54);
          case 437:
            r31 = r26.length;
            r25 = r17 < r31;
            r9 = 0;
            r8 = 0;
            r10 = 0;
            if (!r25) { block = 487; continue; }
          case 455:
            r32 = r50[r9];
            r31 = r26[r9];
            r31 = r32 * r31;
            r8 = r8 + r31;
            r9 = r9 + r7;
            r31 = r26.length;
            r10 = r8;
            if (r9 < r31) { block = 455; continue; }
          case 487:
            r37 = r29[15];
            if (typeof r33 === "function") { block = 509; continue; }
            r54 = "Trying to call a non-function";
            r31 = H.invalid(r54);
          case 509:
            r31 = r37.length;
            r25 = r17 < r31;
            r12 = 0;
            r9 = 0;
            r8 = 0;
            if (!r25) { block = 559; continue; }
          case 527:
            r32 = r49[r12];
            r31 = r37[r12];
            r31 = r32 * r31;
            r9 = r9 + r31;
            r12 = r12 + r7;
            r31 = r37.length;
            r8 = r9;
            if (r12 < r31) { block = 527; continue; }
          case 559:
            r31 = arg7;
            r8 = r10 + r8;
            r32 = r8 + r31;
            if (typeof r33 === "function") { block = 588; continue; }
            r54 = "Trying to call a non-function";
            r39 = H.invalid(r54);
          case 588:
            r39 = r44.length;
            r25 = r17 < r39;
            r9 = 0;
            r8 = 0;
            r10 = 0;
            if (!r25) { block = 638; continue; }
          case 606:
            r51 = r50[r9];
            r39 = r44[r9];
            r39 = r51 * r39;
            r8 = r8 + r39;
            r9 = r9 + r7;
            r39 = r44.length;
            r10 = r8;
            if (r9 < r39) { block = 606; continue; }
          case 638:
            if (typeof r33 === "function") { block = 656; continue; }
            r54 = "Trying to call a non-function";
            r39 = H.invalid(r54);
          case 656:
            r39 = r43.length;
            r25 = r17 < r39;
            r12 = 0;
            r9 = 0;
            r8 = 0;
            if (!r25) { block = 706; continue; }
          case 674:
            r50 = r49[r12];
            r39 = r43[r12];
            r39 = r50 * r39;
            r9 = r9 + r39;
            r12 = r12 + r7;
            r39 = r43.length;
            r8 = r9;
            if (r12 < r39) { block = 674; continue; }
          case 706:
            r8 = r10 + r8;
            r31 = r8 + r31;
            if (typeof r33 === "function") { block = 732; continue; }
            r54 = "Trying to call a non-function";
            r33 = H.invalid(r54);
          case 732:
            r33 = r42.length;
            r25 = r17 < r33;
            r10 = 0;
            r8 = 0;
            r1 = 0;
            if (!r25) { block = 782; continue; }
          case 750:
            r39 = r36[r10];
            r33 = r42[r10];
            r33 = r39 * r33;
            r8 = r8 + r33;
            r10 = r10 + r7;
            r33 = r42.length;
            r1 = r8;
            if (r10 < r33) { block = 750; continue; }
          case 782:
            r33 = arg9;
            r30 = H.inc(r30);
            r13 = 14;
            r31 = r31 + r13;
            r8 = 3;
            r12 = r8 * r20;
            r31 = r31 + r12;
            r39 = r36[16];
            r9 = 2;
            r4 = r9 * r39;
            r39 = r36[17];
            r3 = r8 * r39;
            r36 = r36[18];
            r10 = r11 * r36;
            r31 = r31 + r1;
            r31 = r31 + r4;
            r31 = r31 + r3;
            r31 = r31 + r10;
            if (!(r33 >= r17)) { block = 868; continue; }
            r10 = r34 << r8;
            if (!(r10 <= r32)) { block = 868; continue; }
            if (r10 <= r31) { block = 2330; continue; }
          case 868:
            r34 = r29[28];
            if (typeof r34 === "function") { block = 890; continue; }
            r54 = "Trying to call a non-function";
            r36 = H.invalid(r54);
          case 890:
            r25 = r31 < r32;
            r3 = r7 + r25;
            r10 = r30 & r11;
            r10 = r3 << r10;
            r3 = r30 / r5;
            r3 = r3 | 0;
            r31 = r28[r3];
            r4 = r31 | r10;
            r28[r3] = r4;
            r3 = r3 + r7;
            r31 = r28[r3];
            r10 = r10 >> r5;
            r10 = r31 | r10;
            r28[r3] = r10;
            r10 = r30 + r9;
            if (r25) { block = 968; continue; }
            r32 = r29[16];
            r36 = r29[18];
            r31 = r10;
            block = 1623; continue;
          case 968:
            r39 = r29[13];
            r41 = Reflect.apply(r39, r24, [r44, r41, r17]);
            r40 = Reflect.apply(r39, r24, [r43, r40, r17]);
            r39 = Reflect.apply(r39, r24, [r42, r48, r17]);
            r3 = 257;
            r4 = r47 - r3;
            if (typeof r34 === "function") { block = 1021; continue; }
            r54 = "Trying to call a non-function";
            r47 = H.invalid(r54);
          case 1021:
            r3 = r10 & r11;
            r3 = r4 << r3;
            r4 = r10 / r5;
            r4 = r4 | 0;
            r47 = r28[r4];
            r1 = r47 | r3;
            r28[r4] = r1;
            r4 = r4 + r7;
            r47 = r28[r4];
            r3 = r3 >> r5;
            r3 = r47 | r3;
            r28[r4] = r3;
            r1 = r35 - r7;
            if (typeof r34 === "function") { block = 1090; continue; }
            r54 = "Trying to call a non-function";
            r35 = H.invalid(r54);
          case 1090:
            r4 = r10 + r18;
            r3 = r4 & r11;
            r3 = r1 << r3;
            r4 = r4 / r5;
            r4 = r4 | 0;
            r35 = r28[r4];
            r1 = r35 | r3;
            r28[r4] = r1;
            r4 = r4 + r7;
            r35 = r28[r4];
            r3 = r3 >> r5;
            r3 = r35 | r3;
            r28[r4] = r3;
            if (typeof r34 === "function") { block = 1159; continue; }
            r54 = "Trying to call a non-function";
            r34 = H.invalid(r54);
          case 1159:
            r3 = 10;
            r4 = r10 + r3;
            r1 = r20 - r16;
            r3 = r4 & r11;
            r3 = r1 << r3;
            r4 = r4 / r5;
            r4 = r4 | 0;
            r34 = r28[r4];
            r1 = r34 | r3;
            r28[r4] = r1;
            r4 = r4 + r7;
            r34 = r28[r4];
            r3 = r3 >> r5;
            r3 = r34 | r3;
            r28[r4] = r3;
            r10 = r10 + r13;
            r13 = 0;
            if (!(r17 < r20)) { block = 1327; continue; }
          case 1227:
            r35 = r29[28];
            r34 = r29[7];
            r34 = r34[r13];
            r34 = r42[r34];
            r3 = r13;
            if (typeof r35 === "function") { block = 1264; continue; }
            r54 = "Trying to call a non-function";
            r35 = H.invalid(r54);
          case 1264:
            r4 = r8 * r3;
            r1 = r10 + r4;
            r4 = r1 & r11;
            r4 = r34 << r4;
            r1 = r1 / r5;
            r1 = r1 | 0;
            r34 = r28[r1];
            r0 = r34 | r4;
            r28[r1] = r0;
            r1 = r1 + r7;
            r34 = r28[r1];
            r4 = r4 >> r5;
            r4 = r34 | r4;
            r28[r1] = r4;
            r13 = r3 + r7;
            if (r13 < r20) { block = 1227; continue; }
          case 1327:
            r35 = r10 + r12;
            r34 = [];
            r34[0] = r46;
            r34[1] = r45;
            r13 = 127;
            r12 = 12;
            r10 = 0;
          case 1351:
            r48 = r34[r10];
            r45 = r48.length;
            r24 = r17 < r45;
            r20 = r10;
            r47 = r35;
            r3 = 0;
            r45 = r47;
            if (!r24) { block = 1594; continue; }
          case 1381:
            r46 = r48[r3];
            r1 = r46 & r15;
            r50 = r29[28];
            r46 = r39[r1];
            r4 = r3;
            r49 = r47;
            if (typeof r50 === "function") { block = 1421; continue; }
            r54 = "Trying to call a non-function";
            r51 = H.invalid(r54);
          case 1421:
            r0 = r49 & r11;
            r0 = r46 << r0;
            r2 = r49 / r5;
            r2 = r2 | 0;
            r46 = r28[r2];
            r6 = r46 | r0;
            r28[r2] = r6;
            r2 = r2 + r7;
            r46 = r28[r2];
            r0 = r0 >> r5;
            r0 = r46 | r0;
            r28[r2] = r0;
            r46 = r42[r1];
            r46 = r49 + r46;
            r49 = r46;
            if (!(r23 < r1)) { block = 1572; continue; }
            r51 = r48[r4];
            r1 = r51 >> r18;
            if (typeof r50 === "function") { block = 1509; continue; }
            r54 = "Trying to call a non-function";
            r50 = H.invalid(r54);
          case 1509:
            r0 = r1 & r13;
            r1 = r46 & r11;
            r1 = r0 << r1;
            r0 = r46 / r5;
            r0 = r0 | 0;
            r50 = r28[r0];
            r2 = r50 | r1;
            r28[r0] = r2;
            r0 = r0 + r7;
            r50 = r28[r0];
            r1 = r1 >> r5;
            r1 = r50 | r1;
            r28[r0] = r1;
            r50 = r48[r4];
            r1 = r50 >> r12;
            r49 = r46 + r1;
          case 1572:
            r3 = r4 + r7;
            r46 = r48.length;
            r47 = r49;
            r45 = r47;
            if (r3 < r46) { block = 1381; continue; }
          case 1594:
            r10 = r20 + r7;
            r35 = r45;
            r37 = r43;
            r36 = r40;
            r26 = r44;
            r32 = r41;
            r31 = r35;
            if (r10 < r9) { block = 1351; continue; }
          case 1623:
            r35 = arg8;
            r24 = r17 < r35;
            r4 = 8191;
            r13 = 16;
            r3 = 23;
            r20 = 18;
            r23 = 257;
            r12 = 255;
            r34 = r31;
            r10 = 0;
            r31 = r34;
            if (!r24) { block = 2227; continue; }
          case 1668:
            r42 = r38[r10];
            r1 = r10;
            r43 = r34;
            if (r42 > r12) { block = 1788; continue; }
            r40 = r29[29];
            r39 = r32[r42];
            if (typeof r40 === "function") { block = 1708; continue; }
            r54 = "Trying to call a non-function";
            r40 = H.invalid(r54);
          case 1708:
            r0 = r43 & r11;
            r0 = r39 << r0;
            r2 = r43 / r5;
            r2 = r2 | 0;
            r39 = r28[r2];
            r6 = r39 | r0;
            r28[r2] = r6;
            r14 = r2 + r7;
            r39 = r28[r14];
            r6 = r0 >> r5;
            r6 = r39 | r6;
            r28[r14] = r6;
            r2 = r2 + r9;
            r39 = r28[r2];
            r0 = r0 >> r13;
            r0 = r39 | r0;
            r28[r2] = r0;
            r39 = r26[r42];
            r39 = r43 + r39;
            block = 2210; continue;
          case 1788:
            r0 = r42 >> r20;
            r0 = r0 & r15;
            r40 = r29[29];
            r2 = r0 + r23;
            r41 = r32[r2];
            if (typeof r40 === "function") { block = 1826; continue; }
            r54 = "Trying to call a non-function";
            r44 = H.invalid(r54);
          case 1826:
            r6 = r43 & r11;
            r6 = r41 << r6;
            r14 = r43 / r5;
            r14 = r14 | 0;
            r41 = r28[r14];
            r19 = r41 | r6;
            r28[r14] = r19;
            r22 = r14 + r7;
            r41 = r28[r22];
            r19 = r6 >> r5;
            r19 = r41 | r19;
            r28[r22] = r19;
            r14 = r14 + r9;
            r41 = r28[r14];
            r6 = r6 >> r13;
            r6 = r41 | r6;
            r28[r14] = r6;
            r41 = r26[r2];
            r44 = r43 + r41;
            r43 = r44;
            if (!(r11 < r0)) { block = 1997; continue; }
            r41 = r29[28];
            r2 = r42 >> r3;
            if (typeof r41 === "function") { block = 1934; continue; }
            r54 = "Trying to call a non-function";
            r41 = H.invalid(r54);
          case 1934:
            r6 = r2 & r15;
            r2 = r44 & r11;
            r2 = r6 << r2;
            r6 = r44 / r5;
            r6 = r6 | 0;
            r41 = r28[r6];
            r14 = r41 | r2;
            r28[r6] = r14;
            r6 = r6 + r7;
            r41 = r28[r6];
            r2 = r2 >> r5;
            r2 = r41 | r2;
            r28[r6] = r2;
            r41 = r29[5];
            r41 = r41[r0];
            r43 = r44 + r41;
          case 1997:
            r0 = r42 & r15;
            r41 = r36[r0];
            if (typeof r40 === "function") { block = 2023; continue; }
            r54 = "Trying to call a non-function";
            r44 = H.invalid(r54);
          case 2023:
            r2 = r43 & r11;
            r2 = r41 << r2;
            r6 = r43 / r5;
            r6 = r6 | 0;
            r41 = r28[r6];
            r14 = r41 | r2;
            r28[r6] = r14;
            r19 = r6 + r7;
            r41 = r28[r19];
            r14 = r2 >> r5;
            r14 = r41 | r14;
            r28[r19] = r14;
            r6 = r6 + r9;
            r41 = r28[r6];
            r2 = r2 >> r13;
            r2 = r41 | r2;
            r28[r6] = r2;
            r41 = r37[r0];
            r41 = r43 + r41;
            r39 = r41;
            if (!(r8 < r0)) { block = 2210; continue; }
            r2 = r42 >> r18;
            if (typeof r40 === "function") { block = 2127; continue; }
            r54 = "Trying to call a non-function";
            r40 = H.invalid(r54);
          case 2127:
            r6 = r2 & r4;
            r2 = r41 & r11;
            r2 = r6 << r2;
            r6 = r41 / r5;
            r6 = r6 | 0;
            r40 = r28[r6];
            r14 = r40 | r2;
            r28[r6] = r14;
            r19 = r6 + r7;
            r40 = r28[r19];
            r14 = r2 >> r5;
            r14 = r40 | r14;
            r28[r19] = r14;
            r6 = r6 + r9;
            r40 = r28[r6];
            r2 = r2 >> r13;
            r2 = r40 | r2;
            r28[r6] = r2;
            r40 = r29[6];
            r40 = r40[r0];
            r39 = r41 + r40;
          case 2210:
            r10 = r1 + r7;
            r34 = r39;
            r31 = r34;
            if (r10 < r35) { block = 1668; continue; }
          case 2227:
            r34 = r29[29];
            r32 = r32[r21];
            if (typeof r34 === "function") { block = 2253; continue; }
            r54 = "Trying to call a non-function";
            r34 = H.invalid(r54);
          case 2253:
            r10 = r31 & r11;
            r10 = r32 << r10;
            r12 = r31 / r5;
            r12 = r12 | 0;
            r32 = r28[r12];
            r23 = r32 | r10;
            r28[r12] = r23;
            r20 = r12 + r7;
            r32 = r28[r20];
            r23 = r10 >> r5;
            r23 = r32 | r23;
            r28[r20] = r23;
            r12 = r12 + r9;
            r32 = r28[r12];
            r10 = r10 >> r13;
            r10 = r32 | r10;
            r28[r12] = r10;
            r26 = r26[r21];
            r26 = r31 + r26;
            return r26;
          case 2330:
            r32 = arg1;
            r26 = r29[34];
            r31 = r32.subarray;
            r27 = r33 + r27;
            r27 = Reflect.apply(r31, r32, [r33, r27]);
            if (typeof r26 === "function") { block = 2371; continue; }
            r54 = "Trying to call a non-function";
            r26 = H.invalid(r54);
          case 2371:
            r26 = r27.length;
            r29 = r29[23];
            r21 = r30 + r9;
            if (typeof r29 === "function") { block = 2402; continue; }
            r54 = "Trying to call a non-function";
            r29 = H.invalid(r54);
          case 2402:
            r21 = r21 + r11;
            r21 = r21 / r5;
            r21 = r21 | 0;
            r28[r21] = r26;
            r10 = r21 + r7;
            r11 = r26 >> r5;
            r28[r10] = r11;
            r29 = r28[r21];
            r11 = 255;
            r12 = r29 ^ r11;
            r9 = r21 + r9;
            r28[r9] = r12;
            r29 = r28[r10];
            r11 = r29 ^ r11;
            r8 = r21 + r8;
            r28[r8] = r11;
            r24 = r17 < r26;
            r17 = 0;
            if (!r24) { block = 2497; continue; }
          case 2473:
            r29 = r27[r17];
            r8 = r21 + r17;
            r8 = r8 + r16;
            r28[r8] = r29;
            r17 = r17 + r7;
            if (r17 < r26) { block = 2473; continue; }
          case 2497:
            r21 = r21 + r16;
            r26 = r21 + r26;
            r5 = r26 * r5;
            return r5;
        }
      }
    }, env);
  }

  // F9144 · dflt
  function make9144(env) {
    return H.capture(function dflt(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105, r106, r107, r108;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r66 = arg1;
            r53 = arg6;
            r47 = r53.z;
            r46 = null;
            if (r47 == r46) { block = 26; continue; }
            r59 = r53.z;
            block = 31; continue;
          case 26:
            r59 = r66.length;
          case 31:
            r47 = env;
            r48 = arg4;
            r51 = arg5;
            r54 = r47[2];
            r50 = r48 + r59;
            r49 = globalThis;
            r55 = H.globalValue("Math");
            r52 = r55.ceil;
            r44 = 7000;
            r26 = r59 / r44;
            r52 = Reflect.apply(r52, r55, [r26]);
            r8 = 1;
            r52 = r8 + r52;
            r26 = 5;
            r26 = r26 * r52;
            r50 = r50 + r26;
            r100 = r50 + r51;
            r52 = void 0;
            r101 = r52;
            r50 = Reflect.construct(r54, [r100]);
            r50 = H.isObject(r50) ? r50 : r52;
            r54 = r50.subarray;
            r52 = r50.length;
            r52 = r52 - r51;
            r57 = Reflect.apply(r54, r50, [r48, r52]);
            r58 = r53.l;
            r52 = r53.r;
            if (r52) { block = 152; continue; }
            r52 = 0;
          case 152:
            r40 = 7;
            r15 = r52 & r40;
            r60 = r53.w;
            if (r60) { block = 170; continue; }
            r60 = 0;
          case 170:
            r55 = arg2;
            if (r55) { block = 465; continue; }
            r56 = H.globalValue("Math");
            r54 = r56.max;
            r52 = r60 + r58;
            r56 = Reflect.apply(r54, r56, [r59, r52]);
            r25 = 4;
            r32 = 8;
            r35 = 65535;
            r36 = 2;
            r28 = 255;
            r27 = 3;
            r31 = 0;
            r54 = r60;
            r26 = r15;
            r52 = r26;
            if (!(r60 < r56)) { block = 454; continue; }
          case 239:
            r64 = r54 + r35;
            r61 = r54;
            r23 = r26;
            if (!(r64 >= r59)) { block = 267; continue; }
            r19 = r23 / r32;
            r19 = r19 | 0;
            r57[r19] = r58;
            r64 = r59;
          case 267:
            r62 = r47[34];
            r63 = r66.subarray;
            r63 = Reflect.apply(r63, r66, [r61, r64]);
            if (typeof r62 === "function") { block = 301; continue; }
            r100 = "Trying to call a non-function";
            r62 = H.invalid(r100);
          case 301:
            r62 = r63.length;
            r64 = r47[23];
            if (typeof r64 === "function") { block = 328; continue; }
            r100 = "Trying to call a non-function";
            r64 = H.invalid(r100);
          case 328:
            r23 = r23 + r8;
            r23 = r23 + r36;
            r23 = r23 + r40;
            r23 = r23 / r32;
            r23 = r23 | 0;
            r57[r23] = r62;
            r19 = r23 + r8;
            r10 = r62 >> r32;
            r57[r19] = r10;
            r64 = r57[r23];
            r39 = r64 ^ r28;
            r10 = r23 + r36;
            r57[r10] = r39;
            r64 = r57[r19];
            r10 = r64 ^ r28;
            r19 = r23 + r27;
            r57[r19] = r10;
            r46 = r31 < r62;
            r19 = 0;
            if (!r46) { block = 428; continue; }
          case 404:
            r64 = r63[r19];
            r10 = r23 + r19;
            r10 = r10 + r25;
            r57[r10] = r64;
            r19 = r19 + r8;
            if (r19 < r62) { block = 404; continue; }
          case 428:
            r23 = r23 + r25;
            r62 = r23 + r62;
            r26 = r62 * r32;
            r54 = r61 + r35;
            r52 = r26;
            if (r54 < r56) { block = 239; continue; }
          case 454:
            r53.i = r59;
            block = 1955; continue;
          case 465:
            if (!r15) { block = 487; continue; }
            r54 = r53.r;
            r26 = 3;
            r31 = r54 >> r26;
            r26 = 0;
            r57[r26] = r31;
          case 487:
            r62 = arg3;
            r54 = r47[36];
            r26 = r55 - r8;
            r54 = r54[r26];
            r26 = 13;
            r41 = r54 >> r26;
            r26 = 8191;
            r31 = r54 & r26;
            r26 = r8 << r62;
            r54 = r53.p;
            if (r54) { block = 557; continue; }
            r55 = r47[3];
            r56 = void 0;
            r100 = 32768;
            r101 = r56;
            r55 = Reflect.construct(r55, [r100]);
            r54 = H.isObject(r55) ? r55 : r56;
          case 557:
            r34 = r26 - r8;
            r55 = r53.h;
            if (r55) { block = 593; continue; }
            r56 = r47[3];
            r61 = void 0;
            r100 = r34 + r8;
            r101 = r61;
            r56 = Reflect.construct(r56, [r100]);
            r55 = H.isObject(r56) ? r56 : r61;
          case 593:
            r61 = H.globalValue("Math");
            r56 = r61.ceil;
            r26 = 3;
            r27 = r62 / r26;
            r73 = Reflect.apply(r56, r61, [r27]);
            r24 = 2;
            r37 = r24 * r73;
            r56 = r47[4];
            r67 = void 0;
            r100 = 25000;
            r101 = r67;
            r65 = Reflect.construct(r56, [r100]);
            r56 = r47[3];
            r64 = void 0;
            r100 = 288;
            r101 = r64;
            r63 = Reflect.construct(r56, [r100]);
            r62 = void 0;
            r100 = 32;
            r101 = r62;
            r56 = Reflect.construct(r56, [r100]);
            r61 = r53.i;
            if (r61) { block = 691; continue; }
            r61 = 0;
          case 691:
            r65 = H.isObject(r65) ? r65 : r67;
            r64 = H.isObject(r63) ? r63 : r64;
            r63 = H.isObject(r56) ? r56 : r62;
            r56 = r61 + r24;
            r45 = r56 < r59;
            r14 = 0;
            r42 = 18;
            r43 = 268435456;
            r38 = 31;
            r39 = 257;
            r10 = 32767;
            r19 = r31 - r8;
            r23 = 258;
            r25 = 286;
            r32 = 30;
            r35 = 423;
            r36 = 24576;
            r71 = r61;
            r72 = r60;
            r28 = 0;
            r70 = 0;
            r27 = 0;
            r69 = r72;
            r56 = r15;
            r62 = r69;
            r31 = 0;
            r68 = r71;
            r61 = 0;
            r67 = r62;
            r60 = r56;
            if (!r45) { block = 1778; continue; }
          case 808:
            r75 = r66[r71];
            r74 = r71 + r8;
            r74 = r66[r74];
            r74 = r74 << r73;
            r74 = r75 ^ r74;
            r75 = r71 + r24;
            r75 = r66[r75];
            r15 = r75 << r37;
            r15 = r74 ^ r15;
            r21 = r15 & r34;
            r17 = r71 & r10;
            r86 = r55[r21];
            r54[r17] = r86;
            r55[r21] = r17;
            r89 = r72;
            r4 = r28;
            r77 = r71;
            r88 = r70;
            r16 = r27;
            r80 = r69;
            r85 = r56;
            r78 = r89;
            r30 = r4;
            r76 = r88;
            r29 = r16;
            r74 = r85;
            r75 = r80;
            if (!(r75 <= r77)) { block = 1725; continue; }
            r87 = r59 - r77;
            if (r44 < r16) { block = 937; continue; }
            r82 = r89;
            r12 = r4;
            r81 = r88;
            r15 = r16;
            r79 = r85;
            if (!(r36 < r4)) { block = 1042; continue; }
          case 937:
            if (r87 > r35) { block = 959; continue; }
            r82 = r89;
            r12 = r4;
            r81 = r88;
            r15 = r16;
            r79 = r85;
            if (r58) { block = 1042; continue; }
          case 959:
            r84 = r47[35];
            r91 = r77 - r89;
            r101 = void 0;
            r100 = r66;
            r99 = r57;
            r98 = 0;
            r97 = r65;
            r96 = r64;
            r95 = r63;
            r94 = r88;
            r93 = r4;
            r92 = r89;
            r90 = r85;
            r83 = Reflect.apply(r84, r101, [r100, r99, r98, r97, r96, r95, r94, r93, r92, r91, r90]);
            r16 = 0;
          case 1004:
            r64[r16] = r14;
            r16 = r16 + r8;
            r4 = 0;
            if (r16 < r25) { block = 1004; continue; }
          case 1018:
            r63[r4] = r14;
            r4 = r4 + r8;
            r82 = r77;
            r12 = 0;
            r81 = 0;
            r15 = 0;
            r79 = r83;
            if (r4 < r32) { block = 1018; continue; }
          case 1042:
            r18 = r17 - r86;
            r16 = 0;
            r4 = r24;
            if (!(r87 > r24)) { block = 1560; continue; }
            r20 = r18 & r10;
            r18 = r77 - r20;
            r84 = r66[r18];
            r33 = r18 + r8;
            r83 = r66[r33];
            r83 = r83 << r73;
            r83 = r84 ^ r83;
            r18 = r18 + r24;
            r84 = r66[r18];
            r18 = r84 << r37;
            r18 = r83 ^ r18;
            r18 = r18 & r34;
            r16 = 0;
            r4 = r24;
            if (!(r21 === r18)) { block = 1560; continue; }
            r84 = H.globalValue("Math");
            r83 = r84.min;
            r83 = Reflect.apply(r83, r84, [r41, r87]);
            r33 = r83 - r8;
            r84 = H.globalValue("Math");
            r83 = r84.min;
            r85 = Reflect.apply(r83, r84, [r10, r77]);
            r84 = H.globalValue("Math");
            r83 = r84.min;
            r84 = Reflect.apply(r83, r84, [r23, r87]);
            r45 = r20 <= r85;
            r16 = 0;
            r4 = r24;
            if (!r45) { block = 1560; continue; }
            r16 = 0;
            r4 = r24;
            if (!r19) { block = 1560; continue; }
            r45 = r17 != r86;
            r21 = r19;
            r18 = 0;
            r17 = r24;
            r16 = 0;
            r4 = r17;
            if (!r45) { block = 1560; continue; }
          case 1222:
            r83 = r77 + r17;
            r88 = r66[r83];
            r83 = r77 + r17;
            r9 = r83 - r20;
            r87 = r66[r9];
            r7 = r20;
            r22 = r21;
            r5 = r18;
            r2 = r17;
            r89 = r86;
            r11 = r5;
            r9 = r2;
            r83 = r89;
            if (!(r88 == r87)) { block = 1493; continue; }
            r45 = r14 < r84;
            r6 = 0;
            if (!r45) { block = 1354; continue; }
            r87 = r77 + r14;
            r88 = r66[r87];
            r87 = r77 + r14;
            r0 = r87 - r7;
            r87 = r66[r0];
            r45 = r88 == r87;
            r0 = 0;
            r6 = 0;
            if (!r45) { block = 1354; continue; }
          case 1313:
            r1 = r0 + r8;
            r6 = r1;
            if (!(r1 < r84)) { block = 1354; continue; }
            r87 = r77 + r1;
            r88 = r66[r87];
            r87 = r77 + r1;
            r3 = r87 - r7;
            r87 = r66[r3];
            r0 = r1;
            r6 = r0;
            if (r88 == r87) { block = 1313; continue; }
          case 1354:
            r11 = r5;
            r83 = r89;
            r9 = r2;
            if (!(r9 < r6)) { block = 1493; continue; }
            r16 = r7;
            r4 = r6;
            if (r33 < r4) { block = 1560; continue; }
            r88 = H.globalValue("Math");
            r87 = r88.min;
            r2 = r6 - r24;
            r88 = Reflect.apply(r87, r88, [r7, r2]);
            r45 = r14 < r88;
            r5 = 0;
            r2 = 0;
            r87 = r89;
            r11 = r7;
            r9 = r6;
            r83 = r87;
            if (!r45) { block = 1493; continue; }
          case 1427:
            r0 = r77 - r7;
            r0 = r0 + r2;
            r3 = r0 & r10;
            r89 = r54[r3];
            r0 = r3 - r89;
            r13 = r0 & r10;
            r1 = r5;
            r0 = r2;
            r89 = r87;
            if (!(r1 < r13)) { block = 1470; continue; }
            r1 = r13;
            r89 = r3;
          case 1470:
            r2 = r0 + r8;
            r5 = r1;
            r87 = r89;
            r11 = r7;
            r9 = r6;
            r83 = r87;
            if (r2 < r88) { block = 1427; continue; }
          case 1493:
            r87 = r54[r83];
            r88 = r83 - r87;
            r2 = r88 & r10;
            r2 = r7 + r2;
            r16 = r11;
            r4 = r9;
            if (!(r2 <= r85)) { block = 1560; continue; }
            r22 = r22 - r8;
            r16 = r11;
            r4 = r9;
            if (!r22) { block = 1560; continue; }
            r20 = r2;
            r21 = r22;
            r18 = r11;
            r17 = r9;
            r16 = r18;
            r4 = r17;
            r86 = r87;
            if (!(r83 == r86)) { block = 1222; continue; }
          case 1560:
            r17 = r12 + r8;
            if (r16) { block = 1610; continue; }
            r83 = r66[r77];
            r65[r12] = r83;
            r84 = r66[r77];
            r83 = r64[r84];
            r83 = H.inc(r83);
            r64[r84] = r83;
            r78 = r82;
            r30 = r17;
            r76 = r81;
            r29 = r15;
            r75 = r80;
            r74 = r79;
            block = 1725; continue;
          case 1610:
            r83 = r47[9];
            r80 = r83[r4];
            r18 = r80 << r42;
            r80 = r47[11];
            r84 = r80[r16];
            r18 = r43 | r18;
            r18 = r18 | r84;
            r65[r12] = r18;
            r83 = r83[r4];
            r18 = r83 & r38;
            r80 = r80[r16];
            r16 = r80 & r38;
            r80 = r47[5];
            r83 = r80[r18];
            r80 = r47[6];
            r80 = r80[r16];
            r80 = r83 + r80;
            r76 = r81 + r80;
            r18 = r39 + r18;
            r80 = r64[r18];
            r80 = H.inc(r80);
            r64[r18] = r80;
            r80 = r63[r16];
            r80 = H.inc(r80);
            r63[r16] = r80;
            r75 = r77 + r4;
            r29 = r15 + r8;
            r78 = r82;
            r30 = r17;
            r74 = r79;
          case 1725:
            r77 = H.inc(r77);
            r15 = r77 + r24;
            r72 = r78;
            r28 = r30;
            r70 = r76;
            r27 = r29;
            r69 = r75;
            r56 = r74;
            r71 = r77;
            r62 = r72;
            r31 = r28;
            r68 = r71;
            r61 = r70;
            r67 = r69;
            r60 = r56;
            if (r15 < r59) { block = 808; continue; }
          case 1778:
            r56 = H.globalValue("Math");
            r49 = r56.max;
            r56 = Reflect.apply(r49, r56, [r68, r67]);
            r15 = r31;
            r31 = r15;
            r49 = r56;
            if (!(r49 < r59)) { block = 1851; continue; }
          case 1808:
            r27 = r15 + r8;
            r67 = r66[r56];
            r65[r15] = r67;
            r68 = r66[r56];
            r67 = r64[r68];
            r67 = H.inc(r67);
            r64[r68] = r67;
            r56 = H.inc(r56);
            r15 = r27;
            r31 = r15;
            r49 = r56;
            if (r49 < r59) { block = 1808; continue; }
          case 1851:
            r59 = r47[35];
            r91 = r49 - r62;
            r101 = void 0;
            r100 = r66;
            r99 = r57;
            r98 = r58;
            r97 = r65;
            r96 = r64;
            r95 = r63;
            r94 = r61;
            r93 = r31;
            r92 = r62;
            r90 = r60;
            r56 = Reflect.apply(r59, r101, [r100, r99, r98, r97, r96, r95, r94, r93, r92, r91, r90]);
            r52 = r56;
            if (r58) { block = 1955; continue; }
            r31 = 8;
            r31 = r56 / r31;
            r31 = r31 | 0;
            r57 = r57[r31];
            r31 = r57 << r26;
            r26 = r56 & r40;
            r26 = r26 | r31;
            r53.r = r26;
            r52 = r56 - r40;
            r53.h = r55;
            r53.p = r54;
            r53.i = r49;
          case 1955:
            r49 = r47[24];
            r53 = r47[23];
            if (typeof r53 === "function") { block = 1981; continue; }
            r100 = "Trying to call a non-function";
            r53 = H.invalid(r100);
          case 1981:
            r26 = 8;
            r52 = r52 + r40;
            r26 = r52 / r26;
            r26 = r26 | 0;
            r48 = r48 + r26;
            r48 = r48 + r51;
            if (typeof r49 === "function") { block = 2021; continue; }
            r100 = "Trying to call a non-function";
            r49 = H.invalid(r100);
          case 2021:
            r49 = r50.length;
            if (!(r48 > r49)) { block = 2035; continue; }
            r48 = r50.length;
          case 2035:
            r49 = r47[2];
            r47 = r50.subarray;
            r26 = 0;
            r100 = Reflect.apply(r47, r50, [r26, r48]);
            r48 = void 0;
            r101 = r48;
            r47 = Reflect.construct(r49, [r100]);
            r47 = H.isObject(r47) ? r47 : r48;
            return r47;
        }
      }
    }, env);
  }

  // F9145
  function make9145(env) {
    return H.capture(function fn9145() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = globalThis;
            r11 = H.globalValue("Int32Array");
            r12 = void 0;
            r10 = 256;
            r14 = r12;
            r13 = r10;
            r11 = Reflect.construct(r11, [r13]);
            r11 = H.isObject(r11) ? r11 : r12;
            r4 = 1;
            r9 = 8;
            r6 = -306674912;
            r7 = 0;
          case 46:
            r8 = r7;
            r3 = r9;
            r1 = r8;
          case 55:
            r0 = r1 & r4;
            r5 = r3;
            r2 = r1;
            if (!r0) { block = 71; continue; }
            r0 = r6;
          case 71:
            r2 = r2 >>> r4;
            r2 = r0 ^ r2;
            r3 = r5 - r4;
            r1 = r2;
            if (r3) { block = 55; continue; }
            r11[r8] = r2;
            r7 = r8 + r4;
            if (r7 < r10) { block = 46; continue; }
            return r11;
        }
      }
    }, env);
  }

  // F9146 · crc
  function make9146(env) {
    return H.capture(function crc() {
      const scope = H.scope(env);
      const value = -1;
      scope[0] = value;
      const value2 = {p: null, d: null};
      value2.p = make21808(scope);
      value2.d = make21809(scope);
      return value2;
    }, env);
  }

  // F9147 · adler
  function make9147(env) {
    return H.capture(function adler() {
      const scope = H.scope(env);
      scope[0] = 1;
      scope[1] = 0;
      const value = {p: null, d: null};
      value.p = make21810(scope);
      value.d = make21811(scope);
      return value;
    }, env);
  }

  // F9148 · dopt
  function make9148(env) {
    return H.capture(function dopt(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r4 = env;
      r12 = arg1;
      r3 = arg2;
      r9 = arg5;
      r8 = r12;
      if (!(r9)) {
        r6 = {l: 1};
        r5 = r3.dictionary;
        r9 = r6;
        r8 = r12;
        if (r5) {
          r7 = r3.dictionary;
          r5 = r7.subarray;
          r0 = -32768;
          r7 = Reflect.apply(r5, r7, [r0]);
          r11 = r4[2];
          r10 = r7.length;
          r5 = r12.length;
          r23 = r10 + r5;
          r10 = void 0;
          r24 = r10;
          r5 = Reflect.construct(r11, [r23]);
          r5 = H.isObject(r5) ? r5 : r10;
          r10 = r5.set;
          r10 = Reflect.apply(r10, r5, [r7]);
          r11 = r5.set;
          r10 = r7.length;
          r10 = Reflect.apply(r11, r5, [r12, r10]);
          r7 = r7.length;
          r6.w = r7;
          r9 = r6;
          r8 = r5;
        }
      }
      r7 = r4[38];
      r4 = r3.level;
      r1 = null;
      r2 = r4 == r1;
      r6 = 6;
      if (!(r2)) {
        r6 = r3.level;
      }
      r4 = r3.mem;
      if (!(r4 == r1)) {
        r3 = r3.mem;
        r0 = 12;
        r5 = r0 + r3;
      } else {
        r4 = r9.l;
        r3 = 20;
        if (r4) {
          r11 = globalThis;
          r10 = H.globalValue("Math");
          r4 = r10.ceil;
          r13 = H.globalValue("Math");
          r12 = r13.max;
          r15 = H.globalValue("Math");
          r14 = r15.min;
          r17 = H.globalValue("Math");
          r16 = r17.log;
          r11 = r8.length;
          r11 = Reflect.apply(r16, r17, [r11]);
          r0 = 13;
          r11 = Reflect.apply(r14, r15, [r0, r11]);
          r0 = 8;
          r11 = Reflect.apply(r12, r13, [r0, r11]);
          r0 = 1.5;
          r0 = r11 * r0;
          r3 = Reflect.apply(r4, r10, [r0]);
        }
        r5 = r3;
      }
      r20 = arg3;
      r19 = arg4;
      r24 = void 0;
      r23 = r8;
      r22 = r6;
      r21 = r5;
      r18 = r9;
      r3 = Reflect.apply(r7, r24, [r23, r22, r21, r20, r19, r18]);
      return r3;
    }, env);
  }

  // F9149 · mrg
  function make9149(env) {
    return H.capture(function mrg(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r2 = {};
            r4 = r6;
            r5 = H.keys(r4); r0 = 0; r1 = r5 && r5.length;
            if (r5 === void 0) { block = 38; continue; }
          case 16:
            r3 = r5[r0++];
            if (r3 === void 0) { block = 38; continue; }
            r8 = r3;
            r7 = r6[r8];
            r2[r8] = r7;
            block = 16; continue;
          case 38:
            r6 = arg2;
            r4 = r6;
            r5 = H.keys(r4); r0 = 0; r1 = r5 && r5.length;
            if (r5 === void 0) { block = 74; continue; }
          case 52:
            r3 = r5[r0++];
            if (r3 === void 0) { block = 74; continue; }
            r8 = r3;
            r7 = r6[r8];
            r2[r8] = r7;
            block = 52; continue;
          case 74:
            return r2;
        }
      }
    }, env);
  }

  // F9150 · wcln
  function make9150(env) {
    return H.capture(function wcln(arg1, arg2, arg3) {
    }, env);
  }

  // F9151 · wrkr
  function make9151(env) {
    return H.capture(function wrkr(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r18 = arg4;
            r15 = r12[45];
            r13 = r15[r18];
            if (r13) { block = 545; continue; }
            r30 = arg1;
            r16 = {};
            r13 = r30.length;
            r7 = 0;
            r10 = r7 < r13;
            r29 = "";
            r1 = 1;
            r11 = void 0;
            r28 = "[";
            r27 = "]";
            r26 = ",";
            r3 = 8;
            r25 = " ";
            r24 = "(";
            r23 = ";";
            r22 = ".prototype.";
            r21 = "=";
            r20 = "[native code]";
            r9 = -1;
            r19 = globalThis;
            r6 = 0;
            r14 = r29;
            r17 = r14;
            if (!r10) { block = 520; continue; }
          case 116:
            r31 = r12[44];
            r32 = r30[r6];
            r8 = r6;
            r13 = r14;
            if (typeof r31 === "function") { block = 148; continue; }
            r48 = "Trying to call a non-function";
            r31 = H.invalid(r48);
          case 148:
            r34 = Reflect.apply(r32, r11, []);
            r31 = r32.toString;
            r35 = Reflect.apply(r31, r32, []);
            r33 = r35.slice;
            r31 = r35.indexOf;
            r31 = Reflect.apply(r31, r35, [r28]);
            r32 = r31 + r1;
            r31 = r35.lastIndexOf;
            r31 = Reflect.apply(r31, r35, [r27]);
            r33 = Reflect.apply(r33, r35, [r32, r31]);
            r32 = r33.replace;
            r31 = new RegExp("\\s+", "g");
            r32 = Reflect.apply(r32, r33, [r31, r29]);
            r31 = r32.split;
            r33 = Reflect.apply(r31, r32, [r26]);
            r31 = r34.length;
            r10 = r7 < r31;
            r0 = 0;
            r32 = r13;
            r31 = r32;
            if (!r10) { block = 498; continue; }
          case 255:
            r42 = r34[r0];
            r41 = r33[r0];
            r2 = r0;
            r37 = r32;
            if (typeof r42 === "function") { block = 289; continue; }
            r16[r41] = r42;
            r35 = r37;
            block = 476; continue;
          case 289:
            r36 = r23 + r41;
            r13 = H.globalValue("HermesInternal");
            r13 = r13.concat;
            r36 = Reflect.apply(r13, r37, [r36, r21]);
            r13 = r42.toString;
            r39 = Reflect.apply(r13, r42, []);
            r13 = r42.prototype;
            if (r13) { block = 336; continue; }
            r35 = r36 + r39;
            block = 476; continue;
          case 336:
            r13 = r39.indexOf;
            r13 = Reflect.apply(r13, r39, [r20]);
            if (!(r13 == r9)) { block = 435; continue; }
            r43 = r36 + r39;
            r38 = r42.prototype;
            r13 = r43;
            r35 = r13;
            r40 = H.keys(r38); r4 = 0; r5 = r40 && r40.length;
            if (r40 === void 0) { block = 476; continue; }
          case 373:
            r44 = r13;
            r35 = r44;
            r37 = r40[r4++];
            if (r37 === void 0) { block = 476; continue; }
            r46 = r37;
            r43 = r23 + r41;
            r43 = r43 + r22;
            r43 = r43 + r46;
            r45 = r42.prototype;
            r46 = r45[r46];
            r45 = r46.toString;
            r45 = Reflect.apply(r45, r46, []);
            r43 = r43 + r21;
            r43 = r43 + r45;
            r13 = r44 + r43;
            block = 373; continue;
          case 435:
            r13 = r39.indexOf;
            r13 = Reflect.apply(r13, r39, [r25, r3]);
            r38 = r13 + r1;
            r37 = r39.slice;
            r13 = r39.indexOf;
            r13 = Reflect.apply(r13, r39, [r24, r38]);
            r13 = Reflect.apply(r37, r39, [r38, r13]);
            r35 = r36 + r13;
          case 476:
            r0 = r2 + r1;
            r13 = r34.length;
            r32 = r35;
            r31 = r32;
            if (r0 < r13) { block = 255; continue; }
          case 498:
            r6 = r8 + r1;
            r13 = r30.length;
            r14 = r31;
            r17 = r14;
            if (r6 < r13) { block = 116; continue; }
          case 520:
            r13 = r12[45];
            r14 = {c: null, e: null};
            r14.c = r17;
            r14.e = r16;
            r13[r18] = r14;
            r15 = r13;
          case 545:
            r13 = r12[43];
            r14 = r15[r18];
            r19 = r14.e;
            if (typeof r13 === "function") { block = 577; continue; }
            r48 = "Trying to call a non-function";
            r13 = H.invalid(r48);
          case 577:
            r20 = {};
            r14 = {};
            r16 = r20;
            r17 = H.keys(r16); r9 = 0; r6 = r17 && r17.length;
            if (r17 === void 0) { block = 614; continue; }
          case 592:
            r13 = r17[r9++];
            if (r13 === void 0) { block = 614; continue; }
            r22 = r13;
            r21 = r20[r22];
            r14[r22] = r21;
            block = 592; continue;
          case 614:
            r16 = r19;
            r17 = H.keys(r16); r9 = 0; r6 = r17 && r17.length;
            if (r17 === void 0) { block = 647; continue; }
          case 625:
            r13 = r17[r9++];
            if (r13 === void 0) { block = 647; continue; }
            r21 = r13;
            r20 = r19[r21];
            r14[r21] = r20;
            block = 625; continue;
          case 647:
            r16 = arg2;
            r19 = arg3;
            r13 = r12[1];
            r15 = r15[r18];
            r17 = r15.c;
            r15 = ";$x$=";
            r17 = r17 + r15;
            r15 = r19.toString;
            r15 = Reflect.apply(r15, r19, []);
            r17 = r17 + r15;
            r15 = ";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];";
            r15 = r17 + r15;
            r21 = r15 + r16;
            if (typeof r13 === "function") { block = 721; continue; }
            r48 = "Trying to call a non-function";
            r13 = H.invalid(r48);
          case 721:
            r15 = arg5;
            r13 = H.scope(null);
            r13[0] = r15;
            r15 = globalThis;
            r16 = H.globalValue("Worker");
            r17 = r12[0];
            r12 = r17[r18];
            if (r12) { block = 829; continue; }
            r20 = H.globalValue("URL");
            r19 = r20.createObjectURL;
            r23 = H.globalValue("Blob");
            r22 = [];
            r15 = "};addEventListener(\"error\",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})";
            r15 = r21 + r15;
            r22[0] = r15;
            r21 = void 0;
            r47 = {type: "text/javascript"};
            r49 = r21;
            r48 = r22;
            r15 = Reflect.construct(r23, [r48, r47]);
            r15 = H.isObject(r15) ? r15 : r21;
            r15 = Reflect.apply(r19, r20, [r15]);
            r17[r18] = r15;
            r12 = r15;
          case 829:
            r15 = void 0;
            r49 = r15;
            r48 = r12;
            r12 = Reflect.construct(r16, [r48]);
            r12 = H.isObject(r12) ? r12 : r15;
            r13 = make21805(r13);
            r12.onmessage = r13;
            r13 = r12.postMessage;
            r13 = Reflect.apply(r13, r12, [r14]);
            return r12;
        }
      }
    }, env);
  }

  // F9152 · bInflt
  function make9152(env) {
    return H.capture(function bInflt() {
      const value = env[2];
      const value2 = [];
      value2[0] = value;
      const value3 = env[3];
      value2[1] = value3;
      const value4 = env[4];
      value2[2] = value4;
      const value5 = env[5];
      value2[3] = value5;
      const value6 = env[6];
      value2[4] = value6;
      const value7 = env[7];
      value2[5] = value7;
      const value8 = env[8];
      value2[6] = value8;
      const value9 = env[10];
      value2[7] = value9;
      const value10 = env[17];
      value2[8] = value10;
      const value11 = env[19];
      value2[9] = value11;
      const value12 = env[12];
      value2[10] = value12;
      const value13 = env[25];
      value2[11] = value13;
      const value14 = env[13];
      value2[12] = value14;
      const value15 = env[20];
      value2[13] = value15;
      const value16 = env[21];
      value2[14] = value16;
      const value17 = env[22];
      value2[15] = value17;
      const value18 = env[23];
      value2[16] = value18;
      const value19 = env[24];
      value2[17] = value19;
      const value20 = env[26];
      value2[18] = value20;
      const value21 = env[27];
      value2[19] = value21;
      const value22 = env[76];
      value2[20] = value22;
      const value23 = env[53];
      value2[21] = value23;
      const value24 = env[54];
      value2[22] = value24;
      return value2;
    }, env);
  }

  // F9153 · bDflt
  function make9153(env) {
    return H.capture(function bDflt() {
      const value = env[2];
      const value2 = [];
      value2[0] = value;
      const value3 = env[3];
      value2[1] = value3;
      const value4 = env[4];
      value2[2] = value4;
      const value5 = env[5];
      value2[3] = value5;
      const value6 = env[6];
      value2[4] = value6;
      const value7 = env[7];
      value2[5] = value7;
      const value8 = env[9];
      value2[6] = value8;
      const value9 = env[11];
      value2[7] = value9;
      const value10 = env[16];
      value2[8] = value10;
      const value11 = env[14];
      value2[9] = value11;
      const value12 = env[18];
      value2[10] = value12;
      const value13 = env[15];
      value2[11] = value13;
      const value14 = env[12];
      value2[12] = value14;
      const value15 = env[36];
      value2[13] = value15;
      const value16 = env[37];
      value2[14] = value16;
      const value17 = env[13];
      value2[15] = value17;
      const value18 = env[28];
      value2[16] = value18;
      const value19 = env[29];
      value2[17] = value19;
      const value20 = env[30];
      value2[18] = value20;
      const value21 = env[31];
      value2[19] = value21;
      const value22 = env[32];
      value2[20] = value22;
      const value23 = env[33];
      value2[21] = value23;
      const value24 = env[34];
      value2[22] = value24;
      const value25 = env[35];
      value2[23] = value25;
      const value26 = env[23];
      value2[24] = value26;
      const value27 = env[24];
      value2[25] = value27;
      const value28 = env[38];
      value2[26] = value28;
      const value29 = env[42];
      value2[27] = value29;
      const value30 = env[72];
      value2[28] = value30;
      const value31 = env[53];
      value2[29] = value31;
      return value2;
    }, env);
  }

  // F9154 · gze
  function make9154(env) {
    return H.capture(function gze() {
      const value = env[62];
      const value2 = [];
      value2[0] = value;
      const value3 = env[65];
      value2[1] = value3;
      const value4 = env[60];
      value2[2] = value4;
      const value5 = env[40];
      value2[3] = value5;
      const value6 = env[39];
      value2[4] = value6;
      return value2;
    }, env);
  }

  // F9155 · guze
  function make9155(env) {
    return H.capture(function guze() {
      const value = env[63];
      const value2 = [];
      value2[0] = value;
      const value3 = env[64];
      value2[1] = value3;
      return value2;
    }, env);
  }

  // F9156 · zle
  function make9156(env) {
    return H.capture(function zle() {
      const value = env[66];
      const value2 = [];
      value2[0] = value;
      const value3 = env[60];
      value2[1] = value3;
      const value4 = env[41];
      value2[2] = value4;
      return value2;
    }, env);
  }

  // F9157 · zule
  function make9157(env) {
    return H.capture(function zule() {
      const value = env[67];
      const value2 = [];
      value2[0] = value;
      return value2;
    }, env);
  }

  // F9158 · pbf
  function make9158(env) {
    return H.capture(function pbf(arg1) {
      const global_postMessage = H.globalValue("postMessage");
      const get_buffer = arg1.buffer;
      const value = [];
      value[0] = get_buffer;
      return global_postMessage(arg1, value);
    }, env);
  }

  // F9159 · gopt
  function make9159(env) {
    return H.capture(function gopt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r0 = r2;
      if (r0) {
        r3 = r2.size;
        if (r3) {
          r1 = env;
          r5 = r1[2];
          r6 = r2.size;
          r4 = void 0;
          r7 = r4;
          r1 = Reflect.construct(r5, [r6]);
          r3 = H.isObject(r1) ? r1 : r4;
        }
        r1 = {out: null, dictionary: null};
        r1.out = r3;
        r2 = r2.dictionary;
        r1.dictionary = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F9160 · cbify
  function make9160(env) {
    return H.capture(function cbify(arg1, arg2, arg3, arg4, arg5, arg6) {
    }, env);
  }

  // F9161 · astrmify
  function make9161(env) {
    return H.capture(function astrmify(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
    }, env);
  }

  // F9162 · b2
  function make9162(env) {
    return H.capture(function b2(arg1, arg2) {
    }, env);
  }

  // F9163 · b4
  function make9163(env) {
    return H.capture(function b4(arg1, arg2) {
      const value = arg1[arg2];
      const value2 = arg2 + 1;
      const value3 = arg1[value2];
      const value4 = value3 << 8;
      const value5 = value | value4;
      const value6 = arg2 + 2;
      const value7 = arg1[value6];
      const value8 = value7 << 16;
      const value9 = arg2 + 3;
      const value10 = arg1[value9];
      const value11 = value10 << 24;
      const value12 = value5 | value8;
      const value13 = value12 | value11;
      return value13 >>> 0;
    }, env);
  }

  // F9164 · b8
  function make9164(env) {
    return H.capture(function b8(arg1, arg2) {
    }, env);
  }

  // F9165 · wbytes
  function make9165(env) {
    return H.capture(function wbytes(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = arg2;
            r3 = arg3;
            r0 = 8;
            if (!r3) { block = 29; continue; }
          case 15:
            r5[r4] = r3;
            r3 = r3 >>> r0;
            r4 = H.inc(r4);
            if (r3) { block = 15; continue; }
          case 29:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F9166 · wbytes8
  function make9166(env) {
    return H.capture(function wbytes8(arg1, arg2, arg3) {
    }, env);
  }

  // F9167 · gzh
  function make9167(env) {
    return H.capture(function gzh(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r13 = arg2;
            r9 = r13.filename;
            r0 = 0;
            r4 = 31;
            r10[r0] = r4;
            r3 = 1;
            r4 = 139;
            r10[r3] = r4;
            r6 = 2;
            r2 = 8;
            r10[r6] = r2;
            r8 = r13.level;
            r7 = r8 < r6;
            r1 = 4;
            r4 = r1;
            if (r7) { block = 84; continue; }
            r8 = r13.level;
            r5 = 9;
            r7 = r8 == r5;
            r5 = 0;
            if (!r7) { block = 81; continue; }
            r5 = r6;
          case 81:
            r4 = r5;
          case 84:
            r10[r2] = r4;
            r5 = 9;
            r4 = 3;
            r10[r5] = r4;
            r8 = r13.mtime;
            if (r8 == r0) { block = 227; continue; }
            r8 = env;
            r11 = r8[60];
            r14 = globalThis;
            r12 = H.globalValue("Math");
            r8 = r12.floor;
            r15 = H.globalValue("Date");
            r13 = r13.mtime;
            if (r13) { block = 158; continue; }
            r16 = H.globalValue("Date");
            r14 = r16.now;
            r13 = Reflect.apply(r14, r16, []);
          case 158:
            r14 = void 0;
            r18 = r14;
            r17 = r13;
            r13 = Reflect.construct(r15, [r17]);
            r5 = 1000;
            r13 = H.isObject(r13) ? r13 : r14;
            r5 = r13 / r5;
            r8 = Reflect.apply(r8, r12, [r5]);
            if (typeof r11 === "function") { block = 209; continue; }
            r17 = "Trying to call a non-function";
            r11 = H.invalid(r17);
          case 209:
            if (!r8) { block = 227; continue; }
          case 212:
            r10[r1] = r8;
            r8 = r8 >>> r2;
            r1 = r1 + r3;
            if (r8) { block = 212; continue; }
          case 227:
            if (!r9) { block = 283; continue; }
            r10[r4] = r2;
            r8 = r9.length;
            r7 = r0 <= r8;
            r4 = 10;
            r0 = 0;
            if (!r7) { block = 283; continue; }
          case 251:
            r8 = r9.charCodeAt;
            r8 = Reflect.apply(r8, r9, [r0]);
            r2 = r0 + r4;
            r10[r2] = r8;
            r0 = r0 + r3;
            r8 = r9.length;
            if (r0 <= r8) { block = 251; continue; }
          case 283:
            r7 = void 0;
            return r7;
        }
      }
    }, env);
  }

  // F9168 · gzs
  function make9168(env) {
    return H.capture(function gzs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = r9[0];
            r0 = 31;
            if (!(r8 == r0)) { block = 168; continue; }
            r8 = r9[1];
            r0 = 139;
            if (!(r8 == r0)) { block = 168; continue; }
            r8 = r9[2];
            r0 = 8;
            if (!(r8 == r0)) { block = 168; continue; }
            r8 = r9[3];
            r5 = 4;
            r4 = r8 & r5;
            r1 = 10;
            r2 = r1;
            if (!r4) { block = 92; continue; }
            r10 = r9[10];
            r11 = r9[11];
            r0 = r11 << r0;
            r4 = r10 | r0;
            r0 = 2;
            r0 = r4 + r0;
            r2 = r1 + r0;
          case 92:
            r0 = 3;
            r0 = r8 >> r0;
            r5 = r8 >> r5;
            r4 = 1;
            r5 = r5 & r4;
            r0 = r0 & r4;
            r1 = r0 + r5;
            r5 = 0;
            r0 = r2;
            r2 = r0;
            if (!(r5 < r1)) { block = 155; continue; }
          case 130:
            r3 = r0 + r4;
            r10 = r9[r0];
            r7 = !r10;
            r1 = r1 - r7;
            r0 = r3;
            r2 = r0;
            if (r5 < r1) { block = 130; continue; }
          case 155:
            r0 = 2;
            r0 = r8 & r0;
            r0 = r2 + r0;
            return r0;
          case 168:
            r8 = env;
            r11 = r8[26];
            if (typeof r11 === "function") { block = 193; continue; }
            r14 = "Trying to call a non-function";
            r8 = H.invalid(r14);
          case 193:
            r9 = globalThis;
            r12 = H.globalValue("Error");
            r10 = void 0;
            r14 = "invalid gzip data";
            r15 = r10;
            r8 = Reflect.construct(r12, [r14]);
            r8 = H.isObject(r8) ? r8 : r10;
            r0 = 6;
            r8.code = r0;
            r10 = H.globalValue("Error");
            r10 = r10.captureStackTrace;
            if (!r10) { block = 264; continue; }
            r10 = H.globalValue("Error");
            r9 = r10.captureStackTrace;
            r9 = Reflect.apply(r9, r10, [r8, r11]);
          case 264:
            throw r8;
        }
      }
    }, env);
  }

  // F9169 · gzl
  function make9169(env) {
    return H.capture(function gzl(arg1) {
      const get_length = arg1.length;
      const value = get_length - 4;
      const value2 = arg1[value];
      const value3 = get_length - 3;
      const value4 = arg1[value3];
      const value5 = value4 << 8;
      const value6 = value2 | value5;
      const value7 = get_length - 2;
      const value8 = arg1[value7];
      const value9 = value8 << 16;
      const value10 = get_length - 1;
      const value11 = arg1[value10];
      const value12 = value11 << 24;
      const value13 = value6 | value9;
      const value14 = value13 | value12;
      return value14 >>> 0;
    }, env);
  }

  // F9170 · gzhl
  function make9170(env) {
    return H.capture(function gzhl(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.filename;
      r1 = 0;
      if (r3) {
        r2 = r2.filename;
        r2 = r2.length;
        r0 = 1;
        r1 = r2 + r0;
      }
      r0 = 10;
      r1 = r0 + r1;
      return r1;
    }, env);
  }

  // F9171 · zlh
  function make9171(env) {
    return H.capture(function zlh(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg2;
            r6 = r8.level;
            r0 = 0;
            r5 = r6 == r0;
            r3 = 0;
            if (r5) { block = 55; continue; }
            r1 = 6;
            r5 = r6 < r1;
            r1 = 1;
            if (r5) { block = 52; continue; }
            r2 = 9;
            r5 = r6 == r2;
            r2 = 2;
            if (!r5) { block = 49; continue; }
            r2 = 3;
          case 49:
            r1 = r2;
          case 52:
            r3 = r1;
          case 55:
            r7 = arg1;
            r1 = 120;
            r7[r0] = r1;
            r6 = r8.dictionary;
            if (!r6) { block = 77; continue; }
            r6 = 32;
          case 77:
            r1 = 6;
            r1 = r3 << r1;
            r1 = r1 | r6;
            r3 = 1;
            r7[r3] = r1;
            r6 = r7[1];
            r9 = r7[0];
            r1 = 8;
            r2 = r9 << r1;
            r9 = r7[1];
            r2 = r2 | r9;
            r4 = 31;
            r2 = r2 % r4;
            r2 = r4 - r2;
            r2 = r6 | r2;
            r7[r3] = r2;
            r6 = r8.dictionary;
            if (!r6) { block = 281; continue; }
            r6 = env;
            r9 = r6[41];
            if (typeof r9 === "function") { block = 174; continue; }
            r12 = "Trying to call a non-function";
            r9 = H.invalid(r12);
          case 174:
            r10 = H.scope(null);
            r10[0] = r3;
            r10[1] = r0;
            r9 = {p: null, d: null};
            r11 = make21810(r10);
            r9.p = r11;
            r10 = make21811(r10);
            r9.d = r10;
            r10 = r9.p;
            r8 = r8.dictionary;
            r8 = Reflect.apply(r10, r9, [r8]);
            r8 = r6[60];
            r6 = r9.d;
            r6 = Reflect.apply(r6, r9, []);
            if (typeof r8 === "function") { block = 260; continue; }
            r12 = "Trying to call a non-function";
            r8 = H.invalid(r12);
          case 260:
            r0 = 2;
            if (!r6) { block = 281; continue; }
          case 266:
            r7[r0] = r6;
            r6 = r6 >>> r1;
            r0 = r0 + r3;
            if (r6) { block = 266; continue; }
          case 281:
            r5 = void 0;
            return r5;
        }
      }
    }, env);
  }

  // F9172 · zls
  function make9172(env) {
    return H.capture(function zls(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r6 = arg1;
      r7 = r6[0];
      r0 = 15;
      r1 = r7 & r0;
      r0 = 8;
      if (!(!(r1 === r0))) {
        r7 = r6[0];
        r2 = 4;
        r3 = r7 >> r2;
        r1 = 7;
        if (!(r1 < r3)) {
          r7 = r6[0];
          r0 = r7 << r0;
          r7 = r6[1];
          r1 = r0 | r7;
          r0 = 31;
          r0 = r1 % r0;
          if (!(r0)) {
            r7 = arg2;
            r8 = r6[1];
            r0 = 5;
            r1 = r8 >> r0;
            r0 = 1;
            r1 = r1 & r0;
            r4 = !r7;
            r0 = +r4;
            if (!(r1 === r0)) {
              r7 = r6[1];
              r0 = 3;
              r0 = r7 >> r0;
              r1 = 2;
              r0 = r0 & r2;
              r0 = r0 + r1;
              return r0;
            }
            r9 = r5[26];
            r6 = r6[1];
            r0 = 32;
            r0 = r6 & r0;
            r11 = "unexpected";
            if (r0) {
              r11 = "need";
            }
            r7 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r10 = r6.concat;
            r8 = " dictionary";
            r6 = "invalid zlib data: ";
            r6 = Reflect.apply(r10, r6, [r11, r8]);
            if (!(typeof r9 === "function")) {
              r13 = "Trying to call a non-function";
              r8 = H.invalid(r13);
            }
            r10 = H.globalValue("Error");
            if (!(r6)) {
              r8 = r5[25];
              r6 = r8[6];
            }
            r8 = void 0;
            r14 = r8;
            r13 = r6;
            r6 = Reflect.construct(r10, [r13]);
            r6 = H.isObject(r6) ? r6 : r8;
            r0 = 6;
            r6.code = r0;
            r8 = H.globalValue("Error");
            r8 = r8.captureStackTrace;
            if (r8) {
              r8 = H.globalValue("Error");
              r7 = r8.captureStackTrace;
              r7 = Reflect.apply(r7, r8, [r6, r9]);
            }
            throw r6;
          }
        }
      }
      r8 = r5[26];
      if (!(typeof r8 === "function")) {
        r13 = "Trying to call a non-function";
        r5 = H.invalid(r13);
      }
      r6 = globalThis;
      r9 = H.globalValue("Error");
      r7 = void 0;
      r13 = "invalid zlib data";
      r14 = r7;
      r5 = Reflect.construct(r9, [r13]);
      r5 = H.isObject(r5) ? r5 : r7;
      r0 = 6;
      r5.code = r0;
      r7 = H.globalValue("Error");
      r7 = r7.captureStackTrace;
      if (r7) {
        r7 = H.globalValue("Error");
        r6 = r7.captureStackTrace;
        r6 = Reflect.apply(r6, r7, [r5, r8]);
      }
      throw r5;
    }, env);
  }

  // F9173
  function make9173(env) {
    return H.capture(function fn9173() {
      const fn_Deflate = make21818(env);
      const get_prototype = fn_Deflate.prototype;
      get_prototype.p = make21819(env);
      const get_prototype2 = fn_Deflate.prototype;
      get_prototype2.push = make21820(env);
      const get_prototype3 = fn_Deflate.prototype;
      get_prototype3.flush = make21821(env);
      return fn_Deflate;
    }, env);
  }

  // F9174
  function make9174(env) {
    return H.capture(function fn9174() {
      return make21822(env);
    }, env);
  }

  // F9175
  function make9175(env) {
    return H.capture(function fn9175() {
      const fn_Inflate = make21823(env);
      const get_prototype = fn_Inflate.prototype;
      get_prototype.e = make21824(env);
      const get_prototype2 = fn_Inflate.prototype;
      get_prototype2.c = make21825(env);
      const get_prototype3 = fn_Inflate.prototype;
      get_prototype3.push = make21826(void 0);
      return fn_Inflate;
    }, env);
  }

  // F9176
  function make9176(env) {
    return H.capture(function fn9176() {
      return make21827(env);
    }, env);
  }

  // F9177
  function make9177(env) {
    return H.capture(function fn9177() {
      const fn_Gzip = make21828(env);
      const get_prototype = fn_Gzip.prototype;
      get_prototype.push = make21829(env);
      const get_prototype2 = fn_Gzip.prototype;
      get_prototype2.p = make21830(env);
      const get_prototype3 = fn_Gzip.prototype;
      get_prototype3.flush = make21831(env);
      return fn_Gzip;
    }, env);
  }

  // F9178
  function make9178(env) {
    return H.capture(function fn9178() {
      return make21832(env);
    }, env);
  }

  // F9179
  function make9179(env) {
    return H.capture(function fn9179() {
      const fn_Gunzip = make21833(env);
      const get_prototype = fn_Gunzip.prototype;
      get_prototype.push = make21834(env);
      return fn_Gunzip;
    }, env);
  }

  // F9180
  function make9180(env) {
    return H.capture(function fn9180() {
      return make21835(env);
    }, env);
  }

  // F9181
  function make9181(env) {
    return H.capture(function fn9181() {
      const fn_Zlib = make21836(env);
      const get_prototype = fn_Zlib.prototype;
      get_prototype.push = make21837(env);
      const get_prototype2 = fn_Zlib.prototype;
      get_prototype2.p = make21838(env);
      const get_prototype3 = fn_Zlib.prototype;
      get_prototype3.flush = make21839(env);
      return fn_Zlib;
    }, env);
  }

  // F9182
  function make9182(env) {
    return H.capture(function fn9182() {
      return make21840(env);
    }, env);
  }

  // F9183
  function make9183(env) {
    return H.capture(function fn9183() {
      const fn_Unzlib = make21841(env);
      const get_prototype = fn_Unzlib.prototype;
      get_prototype.push = make21842(env);
      return fn_Unzlib;
    }, env);
  }

  // F9184
  function make9184(env) {
    return H.capture(function fn9184() {
      return make21843(env);
    }, env);
  }

  // F9185
  function make9185(env) {
    return H.capture(function fn9185() {
      const fn_Decompress = make21844(env);
      const get_prototype = fn_Decompress.prototype;
      get_prototype.i = make21845(void 0);
      const get_prototype2 = fn_Decompress.prototype;
      get_prototype2.push = make21846(env);
      return fn_Decompress;
    }, env);
  }

  // F9186
  function make9186(env) {
    return H.capture(function fn9186() {
      const fn_AsyncDecompress = make21847(env);
      const get_prototype = fn_AsyncDecompress.prototype;
      get_prototype.i = make21848(void 0);
      const get_prototype2 = fn_AsyncDecompress.prototype;
      get_prototype2.push = make21849(env);
      return fn_AsyncDecompress;
    }, env);
  }

  // F9187 · fltn
  function make9187(env) {
    return H.capture(function fltn(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r15 = arg1;
            r14 = arg2;
            r13 = arg3;
            r12 = arg4;
            r10 = r15;
            r8 = "/";
            r5 = void 0;
            r7 = globalThis;
            r11 = H.keys(r10); r3 = 0; r4 = r11 && r11.length;
            if (r11 === void 0) { block = 295; continue; }
          case 37:
            r9 = r11[r3++];
            if (r9 === void 0) { block = 295; continue; }
            r18 = r9;
            r17 = r15[r18];
            r18 = r14 + r18;
            r20 = H.globalValue("Array");
            r19 = r20.isArray;
            r21 = Reflect.apply(r19, r20, [r17]);
            r19 = r12;
            r20 = r17;
            if (!r21) { block = 186; continue; }
            r21 = r16[43];
            r25 = r17[1];
            if (typeof r21 === "function") { block = 111; continue; }
            r31 = "Trying to call a non-function";
            r21 = H.invalid(r31);
          case 111:
            r21 = {};
            r23 = r12;
            r24 = H.keys(r23); r0 = 0; r1 = r24 && r24.length;
            if (r24 === void 0) { block = 146; continue; }
          case 124:
            r22 = r24[r0++];
            if (r22 === void 0) { block = 146; continue; }
            r27 = r22;
            r26 = r12[r27];
            r21[r27] = r26;
            block = 124; continue;
          case 146:
            r23 = r25;
            r24 = H.keys(r23); r0 = 0; r1 = r24 && r24.length;
            if (r24 === void 0) { block = 179; continue; }
          case 157:
            r22 = r24[r0++];
            if (r22 === void 0) { block = 179; continue; }
            r27 = r22;
            r26 = r25[r27];
            r21[r27] = r26;
            block = 157; continue;
          case 179:
            r20 = r17[0];
            r19 = r21;
          case 186:
            r21 = H.globalValue("ArrayBuffer");
            r17 = r21.isView;
            r17 = Reflect.apply(r17, r21, [r20]);
            if (r17) { block = 274; continue; }
            r21 = r18 + r8;
            r17 = r16[2];
            r23 = void 0;
            r32 = r23;
            r31 = 0;
            r22 = Reflect.construct(r17, [r31]);
            r17 = [];
            r22 = H.isObject(r22) ? r22 : r23;
            r17[0] = r22;
            r17[1] = r19;
            r13[r21] = r17;
            r17 = r16[90];
            r32 = void 0;
            r31 = r20;
            r30 = r21;
            r29 = r13;
            r28 = r12;
            r6 = Reflect.apply(r17, r32, [r31, r30, r29, r28]);
            block = 37; continue;
          case 274:
            r17 = [];
            r17[0] = r20;
            r17[1] = r19;
            r13[r18] = r17;
            block = 37; continue;
          case 295:
            return r5;
        }
      }
    }, env);
  }

  // F9188 · dutf8
  function make9188(env) {
    return H.capture(function dutf8(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r31 = arg1;
            r22 = 0;
            r28 = "";
            r10 = 15;
            r5 = 1;
            r7 = 63;
            r12 = 65536;
            r9 = 6;
            r11 = 12;
            r13 = 18;
            r27 = globalThis;
            r14 = 56320;
            r15 = 1023;
            r16 = 55296;
            r17 = 10;
            r18 = 31;
            r23 = 3;
            r19 = 127;
            r20 = 223;
            r21 = 239;
            r2 = 0;
          case 73:
            r3 = r2 + r5;
            r30 = r31[r2];
            r24 = r30 > r19;
            r25 = r30 > r20;
            r26 = r30 > r21;
            r4 = r24 + r25;
            r4 = r4 + r26;
            r32 = r31.length;
            r0 = r3 + r4;
            r29 = r28;
            if (r0 > r32) { block = 379; continue; }
            if (r4) { block = 149; continue; }
            r33 = H.globalValue("String");
            r32 = r33.fromCharCode;
            r32 = Reflect.apply(r32, r33, [r30]);
            r28 = r29 + r32;
            r2 = r3;
            block = 73; continue;
          case 149:
            if (r4 === r23) { block = 268; continue; }
            r33 = H.globalValue("String");
            r32 = r33.fromCharCode;
            r4 = r4 & r5;
            if (r4) { block = 230; continue; }
            r0 = r30 & r10;
            r1 = r3 + r5;
            r34 = r31[r3];
            r6 = r34 & r7;
            r2 = r1 + r5;
            r34 = r31[r1];
            r1 = r34 & r7;
            r6 = r6 << r9;
            r0 = r0 << r11;
            r0 = r0 | r6;
            r0 = r0 | r1;
            r34 = Reflect.apply(r32, r33, [r0]);
            r28 = r29 + r34;
            block = 73; continue;
          case 230:
            r0 = r30 & r18;
            r2 = r3 + r5;
            r34 = r31[r3];
            r1 = r34 & r7;
            r0 = r0 << r9;
            r0 = r0 | r1;
            r32 = Reflect.apply(r32, r33, [r0]);
            r28 = r29 + r32;
            block = 73; continue;
          case 268:
            r0 = r30 & r10;
            r4 = r3 + r5;
            r30 = r31[r3];
            r8 = r30 & r7;
            r1 = r4 + r5;
            r30 = r31[r4];
            r6 = r30 & r7;
            r2 = r1 + r5;
            r30 = r31[r1];
            r1 = r30 & r7;
            r6 = r6 << r9;
            r8 = r8 << r11;
            r0 = r0 << r13;
            r0 = r0 | r8;
            r0 = r0 | r6;
            r0 = r0 | r1;
            r0 = r0 - r12;
            r32 = H.globalValue("String");
            r30 = r32.fromCharCode;
            r1 = r0 & r15;
            r1 = r14 | r1;
            r0 = r0 >> r17;
            r0 = r16 | r0;
            r30 = Reflect.apply(r30, r32, [r0, r1]);
            r28 = r29 + r30;
            block = 73; continue;
          case 379:
            r28 = env;
            r27 = {s: null, r: null};
            r27.s = r29;
            r29 = r28[24];
            if (typeof r29 === "function") { block = 414; continue; }
            r36 = "Trying to call a non-function";
            r29 = H.invalid(r36);
          case 414:
            r3 = r3 - r5;
            if (!(r3 < r22)) { block = 424; continue; }
            r3 = 0;
          case 424:
            r29 = r31.length;
            r30 = r28[2];
            r28 = r31.subarray;
            r36 = Reflect.apply(r28, r31, [r3, r29]);
            r29 = void 0;
            r37 = r29;
            r28 = Reflect.construct(r30, [r36]);
            r28 = H.isObject(r28) ? r28 : r29;
            r27.r = r28;
            return r27;
        }
      }
    }, env);
  }

  // F9189
  function make9189(env) {
    return H.capture(function fn9189() {
      const fn_DecodeUTF8 = make21850(env);
      const get_prototype = fn_DecodeUTF8.prototype;
      get_prototype.push = make21851(env);
      return fn_DecodeUTF8;
    }, env);
  }

  // F9190
  function make9190(env) {
    return H.capture(function fn9190() {
      const fn_EncodeUTF8 = make21852(void 0);
      const get_prototype = fn_EncodeUTF8.prototype;
      get_prototype.push = make21853(env);
      return fn_EncodeUTF8;
    }, env);
  }

  // F9191 · dbf
  function make9191(env) {
    return H.capture(function dbf(arg1) {
    }, env);
  }

  // F9192 · slzh
  function make9192(env) {
    return H.capture(function slzh(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg2;
      r0 = 30;
      r4 = r6 + r0;
      r5 = env;
      r5 = r5[57];
      r0 = 26;
      r9 = r6 + r0;
      if (!(typeof r5 === "function")) {
        r10 = "Trying to call a non-function";
        r7 = H.invalid(r10);
      }
      r7 = arg1;
      r8 = r7[r9];
      r2 = 1;
      r9 = r9 + r2;
      r9 = r7[r9];
      r0 = 8;
      r1 = r9 << r0;
      r1 = r8 | r1;
      r3 = 28;
      r6 = r6 + r3;
      if (!(typeof r5 === "function")) {
        r10 = "Trying to call a non-function";
        r5 = H.invalid(r10);
      }
      r4 = r4 + r1;
      r5 = r7[r6];
      r6 = r6 + r2;
      r6 = r7[r6];
      r0 = r6 << r0;
      r0 = r5 | r0;
      r4 = r4 + r0;
      return r4;
    }, env);
  }

  // F9193 · dzs
  function make9193(env) {
    return H.capture(function dzs(arg1, arg2, arg3) {
    }, env);
  }

  // F9194 · rzd
  function make9194(env) {
    return H.capture(function rzd(arg1) {
    }, env);
  }

  // F9195 · zh
  function make9195(env) {
    return H.capture(function zh(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      r27 = env;
      r19 = arg2;
      r23 = r27[57];
      r1 = 28;
      r18 = r19 + r1;
      if (!(typeof r23 === "function")) {
        r36 = "Trying to call a non-function";
        r17 = H.invalid(r36);
      }
      r20 = arg1;
      r17 = r20[r18];
      r5 = 1;
      r18 = r18 + r5;
      r18 = r20[r18];
      r3 = 8;
      r1 = r18 << r3;
      r0 = r17 | r1;
      r1 = 30;
      r18 = r19 + r1;
      if (!(typeof r23 === "function")) {
        r36 = "Trying to call a non-function";
        r17 = H.invalid(r36);
      }
      r17 = r20[r18];
      r18 = r18 + r5;
      r18 = r20[r18];
      r1 = r18 << r3;
      r8 = r17 | r1;
      r17 = r27[99];
      r22 = r20.subarray;
      r1 = 46;
      r21 = r19 + r1;
      r18 = r19 + r1;
      r18 = r18 + r0;
      r18 = Reflect.apply(r22, r20, [r21, r18]);
      r22 = r19 + r3;
      if (!(typeof r23 === "function")) {
        r36 = "Trying to call a non-function";
        r21 = H.invalid(r36);
      }
      r21 = r20[r22];
      r22 = r22 + r5;
      r22 = r20[r22];
      r4 = r22 << r3;
      r9 = r21 | r4;
      if (!(typeof r17 === "function")) {
        r36 = "Trying to call a non-function";
        r17 = H.invalid(r36);
      }
      r4 = 2048;
      r4 = r9 & r4;
      r15 = void 0;
      if (!(r4)) {
        r17 = arg3;
        if (!(r17)) {
          r21 = r27[96];
          r16 = true;
          r24 = Reflect.apply(r21, r15, [r18, r16]);
        } else {
          r24 = Reflect.apply(r17, r15, [r18]);
        }
      } else {
        r17 = r27[96];
        r24 = Reflect.apply(r17, r15, [r18]);
      }
      r22 = r19 + r1;
      r17 = r27[102];
      r21 = r27[58];
      r1 = 20;
      r18 = r19 + r1;
      if (!(typeof r21 === "function")) {
        r36 = "Trying to call a non-function";
        r25 = H.invalid(r36);
      }
      r25 = r20[r18];
      r26 = r18 + r5;
      r26 = r20[r26];
      r1 = r26 << r3;
      r6 = r25 | r1;
      r12 = 2;
      r25 = r18 + r12;
      r25 = r20[r25];
      r1 = 16;
      r2 = r25 << r1;
      r9 = 3;
      r18 = r18 + r9;
      r18 = r20[r18];
      r4 = 24;
      r7 = r18 << r4;
      r2 = r6 | r2;
      r2 = r2 | r7;
      r7 = r2 >>> 0;
      r18 = r19 + r4;
      if (!(typeof r21 === "function")) {
        r36 = "Trying to call a non-function";
        r25 = H.invalid(r36);
      }
      r25 = r20[r18];
      r26 = r18 + r5;
      r26 = r20[r26];
      r2 = r26 << r3;
      r11 = r25 | r2;
      r25 = r18 + r12;
      r25 = r20[r25];
      r2 = r25 << r1;
      r18 = r18 + r9;
      r18 = r20[r18];
      r6 = r18 << r4;
      r2 = r11 | r2;
      r2 = r2 | r6;
      r2 = r2 >>> 0;
      r6 = 42;
      r18 = r19 + r6;
      if (!(typeof r21 === "function")) {
        r36 = "Trying to call a non-function";
        r25 = H.invalid(r36);
      }
      r22 = r22 + r0;
      r25 = r20[r18];
      r26 = r18 + r5;
      r26 = r20[r26];
      r0 = r26 << r3;
      r11 = r25 | r0;
      r25 = r18 + r12;
      r25 = r20[r25];
      r0 = r25 << r1;
      r18 = r18 + r9;
      r18 = r20[r18];
      r6 = r18 << r4;
      r0 = r11 | r0;
      r0 = r0 | r6;
      r31 = r0 >>> 0;
      r37 = void 0;
      r36 = r20;
      r35 = r22;
      r34 = r8;
      r33 = r7;
      r32 = r2;
      r17 = Reflect.apply(r17, r37, [r36, r35, r34, r33, r32, r31]);
      r26 = r17[0];
      r25 = r17[1];
      r18 = r17[2];
      r0 = 10;
      r28 = r19 + r0;
      if (!(typeof r23 === "function")) {
        r36 = "Trying to call a non-function";
        r17 = H.invalid(r36);
      }
      r17 = r20[r28];
      r28 = r28 + r5;
      r28 = r20[r28];
      r0 = r28 << r3;
      r0 = r17 | r0;
      r17 = [];
      r17[0] = r0;
      r27 = r27[100];
      r0 = 12;
      r28 = r19 + r0;
      if (!(typeof r21 === "function")) {
        r36 = "Trying to call a non-function";
        r29 = H.invalid(r36);
      }
      r29 = r20[r28];
      r30 = r28 + r5;
      r30 = r20[r30];
      r0 = r30 << r3;
      r7 = r29 | r0;
      r29 = r28 + r12;
      r29 = r20[r29];
      r0 = r29 << r1;
      r28 = r28 + r9;
      r28 = r20[r28];
      r2 = r28 << r4;
      r0 = r7 | r0;
      r0 = r0 | r2;
      r10 = r0 >>> 0;
      if (!(typeof r27 === "function")) {
        r36 = "Trying to call a non-function";
        r27 = H.invalid(r36);
      }
      r27 = globalThis;
      r27 = H.globalValue("Date");
      r28 = void 0;
      r2 = 31;
      r0 = r10 & r2;
      r31 = r0 << r5;
      r7 = 63;
      r0 = 5;
      r0 = r10 >> r0;
      r32 = r0 & r7;
      r0 = 11;
      r0 = r10 >> r0;
      r33 = r0 & r2;
      r0 = r10 >> r1;
      r34 = r0 & r2;
      r2 = 15;
      r0 = 21;
      r0 = r10 >> r0;
      r0 = r0 & r2;
      r35 = r0 - r5;
      r13 = 1980;
      r0 = 25;
      r0 = r10 >> r0;
      r36 = r0 + r13;
      r37 = r28;
      r27 = Reflect.construct(r27, [r36, r35, r34, r33, r32, r31]);
      r27 = H.isObject(r27) ? r27 : r28;
      r17[1] = r27;
      r17[2] = r26;
      r17[3] = r25;
      r17[4] = r24;
      r0 = 32;
      r24 = r19 + r0;
      if (!(typeof r23 === "function")) {
        r36 = "Trying to call a non-function";
        r23 = H.invalid(r36);
      }
      r22 = r22 + r8;
      r23 = r20[r24];
      r24 = r24 + r5;
      r24 = r20[r24];
      r8 = r24 << r3;
      r8 = r23 | r8;
      r22 = r22 + r8;
      r17[5] = r22;
      r8 = 38;
      r19 = r19 + r8;
      if (!(typeof r21 === "function")) {
        r36 = "Trying to call a non-function";
        r21 = H.invalid(r36);
      }
      r21 = r20[r19];
      r22 = r19 + r5;
      r22 = r20[r22];
      r3 = r22 << r3;
      r3 = r21 | r3;
      r21 = r19 + r12;
      r21 = r20[r21];
      r1 = r21 << r1;
      r19 = r19 + r9;
      r19 = r20[r19];
      r4 = r19 << r4;
      r1 = r3 | r1;
      r1 = r1 | r4;
      r1 = r1 >>> 0;
      r17[6] = r1;
      r17[7] = r18;
      return r17;
    }, env);
  }

  // F9196 · z64hs
  function make9196(env) {
    return H.capture(function z64hs(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r16 = arg1;
            r21 = arg2;
            r19 = arg4;
            r18 = arg5;
            r14 = arg6;
            r1 = 4294967295.0;
            r11 = r19 == r1;
            r10 = r18 == r1;
            r12 = r14 == r1;
            r13 = arg3;
            r20 = r21 + r13;
            r1 = r11 + r10;
            r1 = r1 + r12;
            if (!r1) { block = 191; continue; }
            r3 = 4;
            r13 = r21 + r3;
            r1 = 1;
            r2 = 8;
            r6 = 2;
            if (!(r13 < r20)) { block = 191; continue; }
          case 81:
            r13 = r17[57];
            r15 = r21;
            if (typeof r13 === "function") { block = 106; continue; }
            r24 = "Trying to call a non-function";
            r22 = H.invalid(r24);
          case 106:
            r22 = r16[r15];
            r23 = r15 + r1;
            r23 = r16[r23];
            r0 = r23 << r2;
            r0 = r22 | r0;
            if (r0 === r1) { block = 215; continue; }
            r22 = r15 + r6;
            if (typeof r13 === "function") { block = 152; continue; }
            r24 = "Trying to call a non-function";
            r13 = H.invalid(r24);
          case 152:
            r13 = r16[r22];
            r22 = r22 + r1;
            r22 = r16[r22];
            r0 = r22 << r2;
            r0 = r13 | r0;
            r0 = r3 + r0;
            r22 = r15 + r0;
            r13 = r22 + r3;
            r21 = r22;
            if (r13 < r20) { block = 81; continue; }
          case 191:
            r13 = [];
            r13[0] = r19;
            r13[1] = r18;
            r13[2] = r14;
            r0 = 0;
            r13[3] = r0;
            return r13;
          case 215:
            if (!r11) { block = 436; continue; }
            r20 = r17[59];
            r13 = r15 + r3;
            if (typeof r20 === "function") { block = 247; continue; }
            r24 = "Trying to call a non-function";
            r20 = H.invalid(r24);
          case 247:
            r20 = r17[58];
            if (typeof r20 === "function") { block = 269; continue; }
            r24 = "Trying to call a non-function";
            r21 = H.invalid(r24);
          case 269:
            r0 = r2 * r10;
            r13 = r13 + r0;
            r21 = r16[r13];
            r22 = r13 + r1;
            r22 = r16[r22];
            r0 = r22 << r2;
            r9 = r21 | r0;
            r21 = r13 + r6;
            r21 = r16[r21];
            r0 = 16;
            r4 = r21 << r0;
            r8 = 3;
            r21 = r13 + r8;
            r21 = r16[r21];
            r5 = 24;
            r7 = r21 << r5;
            r4 = r9 | r4;
            r4 = r4 | r7;
            r4 = r4 >>> 0;
            if (typeof r20 === "function") { block = 359; continue; }
            r24 = "Trying to call a non-function";
            r20 = H.invalid(r24);
          case 359:
            r13 = r13 + r3;
            r20 = r16[r13];
            r21 = r13 + r1;
            r21 = r16[r21];
            r7 = r21 << r2;
            r7 = r20 | r7;
            r20 = r13 + r6;
            r20 = r16[r20];
            r0 = r20 << r0;
            r13 = r13 + r8;
            r13 = r16[r13];
            r5 = r13 << r5;
            r0 = r7 | r0;
            r0 = r0 | r5;
            r5 = r0 >>> 0;
            r0 = 4294967296.0;
            r0 = r5 * r0;
            r19 = r4 + r0;
          case 436:
            r13 = [];
            r13[0] = r19;
            if (!r10) { block = 657; continue; }
            r20 = r17[59];
            r19 = r15 + r3;
            if (typeof r20 === "function") { block = 476; continue; }
            r24 = "Trying to call a non-function";
            r20 = H.invalid(r24);
          case 476:
            r20 = r17[58];
            if (typeof r20 === "function") { block = 498; continue; }
            r24 = "Trying to call a non-function";
            r21 = H.invalid(r24);
          case 498:
            r21 = r16[r19];
            r22 = r19 + r1;
            r22 = r16[r22];
            r0 = r22 << r2;
            r9 = r21 | r0;
            r21 = r19 + r6;
            r21 = r16[r21];
            r0 = 16;
            r4 = r21 << r0;
            r8 = 3;
            r21 = r19 + r8;
            r21 = r16[r21];
            r5 = 24;
            r7 = r21 << r5;
            r4 = r9 | r4;
            r4 = r4 | r7;
            r4 = r4 >>> 0;
            if (typeof r20 === "function") { block = 580; continue; }
            r24 = "Trying to call a non-function";
            r20 = H.invalid(r24);
          case 580:
            r19 = r19 + r3;
            r20 = r16[r19];
            r21 = r19 + r1;
            r21 = r16[r21];
            r7 = r21 << r2;
            r7 = r20 | r7;
            r20 = r19 + r6;
            r20 = r16[r20];
            r0 = r20 << r0;
            r19 = r19 + r8;
            r19 = r16[r19];
            r5 = r19 << r5;
            r0 = r7 | r0;
            r0 = r0 | r5;
            r5 = r0 >>> 0;
            r0 = 4294967296.0;
            r0 = r5 * r0;
            r18 = r4 + r0;
          case 657:
            r13[1] = r18;
            if (!r12) { block = 886; continue; }
            r18 = r17[59];
            r15 = r15 + r3;
            if (typeof r18 === "function") { block = 693; continue; }
            r24 = "Trying to call a non-function";
            r18 = H.invalid(r24);
          case 693:
            r17 = r17[58];
            if (typeof r17 === "function") { block = 715; continue; }
            r24 = "Trying to call a non-function";
            r18 = H.invalid(r24);
          case 715:
            r0 = r10 + r11;
            r0 = r2 * r0;
            r15 = r15 + r0;
            r18 = r16[r15];
            r19 = r15 + r1;
            r19 = r16[r19];
            r0 = r19 << r2;
            r9 = r18 | r0;
            r18 = r15 + r6;
            r18 = r16[r18];
            r0 = 16;
            r4 = r18 << r0;
            r7 = 3;
            r18 = r15 + r7;
            r18 = r16[r18];
            r5 = 24;
            r8 = r18 << r5;
            r4 = r9 | r4;
            r4 = r4 | r8;
            r4 = r4 >>> 0;
            if (typeof r17 === "function") { block = 809; continue; }
            r24 = "Trying to call a non-function";
            r17 = H.invalid(r24);
          case 809:
            r15 = r15 + r3;
            r17 = r16[r15];
            r18 = r15 + r1;
            r18 = r16[r18];
            r2 = r18 << r2;
            r2 = r17 | r2;
            r17 = r15 + r6;
            r17 = r16[r17];
            r0 = r17 << r0;
            r15 = r15 + r7;
            r15 = r16[r15];
            r5 = r15 << r5;
            r0 = r2 | r0;
            r0 = r0 | r5;
            r5 = r0 >>> 0;
            r0 = 4294967296.0;
            r0 = r5 * r0;
            r14 = r4 + r0;
          case 886:
            r13[2] = r14;
            r13[3] = r1;
            return r13;
        }
      }
    }, env);
  }

  // F9197 · exfl
  function make9197(env) {
    return H.capture(function exfl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r4 = 0;
            if (!r9) { block = 63; continue; }
            r7 = r9;
            r0 = 4;
            r5 = 0;
            r4 = 0;
            r8 = H.keys(r7); r2 = 0; r3 = r8 && r8.length;
            if (r8 === void 0) { block = 63; continue; }
          case 26:
            r11 = r5;
            r4 = r11;
            r6 = r8[r2++];
            if (r6 === void 0) { block = 63; continue; }
            r10 = r6;
            r10 = r9[r10];
            r10 = r10.length;
            r10 = r10 + r0;
            r5 = r11 + r10;
            block = 26; continue;
          case 63:
            r0 = 65535;
            if (r4 > r0) { block = 75; continue; }
            return r4;
          case 75:
            r4 = env;
            r7 = r4[26];
            if (typeof r7 === "function") { block = 100; continue; }
            r13 = "Trying to call a non-function";
            r5 = H.invalid(r13);
          case 100:
            r5 = globalThis;
            r8 = H.globalValue("Error");
            r4 = r4[25];
            r13 = r4[9];
            r6 = void 0;
            r14 = r6;
            r4 = Reflect.construct(r8, [r13]);
            r4 = H.isObject(r4) ? r4 : r6;
            r0 = 9;
            r4.code = r0;
            r6 = H.globalValue("Error");
            r6 = r6.captureStackTrace;
            if (!r6) { block = 173; continue; }
            r6 = H.globalValue("Error");
            r5 = r6.captureStackTrace;
            r5 = Reflect.apply(r5, r6, [r4, r7]);
          case 173:
            throw r4;
        }
      }
    }, env);
  }

  // F9198 · z64es
  function make9198(env) {
    return H.capture(function z64es(arg1, arg2, arg3) {
    }, env);
  }

  // F9199 · wzh
  function make9199(env) {
    return H.capture(function wzh(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = arg4;
            r21 = arg8;
            r15 = r19.length;
            r18 = r21;
            if (!r18) { block = 22; continue; }
            r18 = r21.length;
          case 22:
            r14 = env;
            r23 = arg3;
            r32 = r23.extra;
            r35 = r23.size;
            if (!r32) { block = 52; continue; }
            r16 = r32[1];
            if (r16) { block = 1813; continue; }
          case 52:
            r33 = arg7;
            r22 = r14[60];
            r3 = 0;
            r13 = r33 >= r3;
            r4 = 67324752;
            if (!r13) { block = 80; continue; }
            r4 = 33639248;
          case 80:
            if (typeof r22 === "function") { block = 98; continue; }
            r43 = "Trying to call a non-function";
            r16 = H.invalid(r43);
          case 98:
            r20 = arg1;
            r16 = arg2;
            r1 = 8;
            r17 = r16;
            if (!r4) { block = 127; continue; }
          case 113:
            r20[r17] = r4;
            r4 = r4 >>> r1;
            r17 = H.inc(r17);
            if (r4) { block = 113; continue; }
          case 127:
            r8 = 4;
            r17 = r16 + r8;
            r16 = r17;
            if (!(r33 >= r3)) { block = 170; continue; }
            r17 = H.numeric(r17);
            r4 = 20;
            r20[r17] = r4;
            r17 = H.inc(r17);
            r25 = H.numeric(r17);
            r16 = H.inc(r25);
            r24 = r23.os;
            r20[r25] = r24;
          case 170:
            r34 = arg6;
            r5 = 20;
            r20[r16] = r5;
            r9 = 2;
            r16 = r16 + r9;
            r17 = H.numeric(r16);
            r16 = r23.flag;
            r6 = 1;
            r4 = r16 << r6;
            r13 = r34 < r3;
            if (!r13) { block = 213; continue; }
            r13 = r1;
          case 213:
            r24 = arg5;
            r16 = H.inc(r17);
            r4 = r4 | r13;
            r20[r17] = r4;
            r17 = H.numeric(r16);
            if (!r24) { block = 236; continue; }
            r24 = r1;
          case 236:
            r16 = H.inc(r17);
            r20[r17] = r24;
            r16 = H.numeric(r16);
            r17 = r23.compression;
            r20[r16] = r17;
            r16 = H.inc(r16);
            r17 = H.numeric(r16);
            r16 = r23.compression;
            r4 = r16 >> r1;
            r20[r17] = r4;
            r16 = globalThis;
            r26 = H.globalValue("Date");
            r24 = r23.mtime;
            r13 = null;
            if (r24 == r13) { block = 304; continue; }
            r24 = r23.mtime;
            block = 319; continue;
          case 304:
            r27 = H.globalValue("Date");
            r25 = r27.now;
            r24 = Reflect.apply(r25, r27, []);
          case 319:
            r25 = void 0;
            r44 = r25;
            r43 = r24;
            r24 = Reflect.construct(r26, [r43]);
            r26 = H.isObject(r24) ? r24 : r25;
            r24 = r26.getFullYear;
            r24 = Reflect.apply(r24, r26, []);
            r4 = 1980;
            r11 = r24 - r4;
            if (r11 < r3) { block = 1718; continue; }
            r4 = 119;
            if (r4 < r11) { block = 1718; continue; }
            r24 = r26.getMonth;
            r24 = Reflect.apply(r24, r26, []);
            r24 = r24 + r6;
            r25 = r26.getDate;
            r25 = Reflect.apply(r25, r26, []);
            r10 = 16;
            r12 = r25 << r10;
            r25 = r26.getHours;
            r25 = Reflect.apply(r25, r26, []);
            r4 = 11;
            r7 = r25 << r4;
            r25 = r26.getMinutes;
            r25 = Reflect.apply(r25, r26, []);
            r4 = 5;
            r2 = r25 << r4;
            r25 = r26.getSeconds;
            r25 = Reflect.apply(r25, r26, []);
            r0 = r25 >> r6;
            if (typeof r22 === "function") { block = 471; continue; }
            r43 = "Trying to call a non-function";
            r25 = H.invalid(r43);
          case 471:
            r17 = H.inc(r17);
            r4 = 25;
            r11 = r11 << r4;
            r4 = 21;
            r4 = r24 << r4;
            r4 = r11 | r4;
            r4 = r4 | r12;
            r4 = r4 | r7;
            r4 = r4 | r2;
            r4 = r4 | r0;
            r24 = r17;
            if (!r4) { block = 528; continue; }
          case 514:
            r20[r24] = r4;
            r4 = r4 >>> r1;
            r24 = H.inc(r24);
            if (r4) { block = 514; continue; }
          case 528:
            r4 = r17 + r8;
            r24 = r32;
            r17 = r33;
            if (!(r34 >= r3)) { block = 1090; continue; }
            r25 = r14[104];
            if (typeof r25 === "function") { block = 567; continue; }
            r43 = "Trying to call a non-function";
            r25 = H.invalid(r43);
          case 567:
            r26 = H.globalValue("Math");
            r25 = r26.max;
            r25 = Reflect.apply(r25, r26, [r35, r34, r33]);
            r0 = 4294967295.0;
            r13 = r25 > r0;
            r2 = 0;
            if (!r13) { block = 620; continue; }
            r13 = r33 < r3;
            r7 = 28;
            if (!r13) { block = 617; continue; }
            r7 = r5;
          case 617:
            r2 = r7;
          case 620:
            r27 = r35;
            r26 = r32;
            r25 = r33;
            r28 = r34;
            if (!r2) { block = 953; continue; }
            r29 = r14[2];
            r31 = void 0;
            r43 = r2 - r8;
            r44 = r31;
            r30 = Reflect.construct(r29, [r43]);
            r29 = r14[43];
            r38 = r32;
            if (r32) { block = 669; continue; }
            r38 = {};
          case 669:
            r32 = H.isObject(r30) ? r30 : r31;
            r37 = {"1": null};
            r37[1] = r32;
            if (typeof r29 === "function") { block = 701; continue; }
            r43 = "Trying to call a non-function";
            r29 = H.invalid(r43);
          case 701:
            r30 = {};
            r31 = r38;
            r36 = H.keys(r31); r7 = 0; r2 = r36 && r36.length;
            if (r36 === void 0) { block = 736; continue; }
          case 714:
            r29 = r36[r7++];
            if (r29 === void 0) { block = 736; continue; }
            r40 = r29;
            r39 = r38[r40];
            r30[r40] = r39;
            block = 714; continue;
          case 736:
            r31 = r37;
            r36 = H.keys(r31); r7 = 0; r2 = r36 && r36.length;
            if (r36 === void 0) { block = 769; continue; }
          case 747:
            r29 = r36[r7++];
            if (r29 === void 0) { block = 769; continue; }
            r39 = r29;
            r38 = r37[r39];
            r30[r39] = r38;
            block = 747; continue;
          case 769:
            r31 = r14[61];
            if (typeof r31 === "function") { block = 791; continue; }
            r43 = "Trying to call a non-function";
            r29 = H.invalid(r43);
          case 791:
            r7 = 256;
            r29 = r35;
            r2 = 0;
            if (!r35) { block = 828; continue; }
          case 805:
            r5 = r29 % r7;
            r32[r2] = r5;
            r5 = r29 - r5;
            r29 = r5 / r7;
            r2 = r2 + r6;
            if (r29) { block = 805; continue; }
          case 828:
            if (typeof r31 === "function") { block = 846; continue; }
            r43 = "Trying to call a non-function";
            r29 = H.invalid(r43);
          case 846:
            r29 = r34;
            r2 = r1;
            if (!r34) { block = 878; continue; }
          case 855:
            r5 = r29 % r7;
            r32[r2] = r5;
            r5 = r29 - r5;
            r29 = r5 / r7;
            r2 = r2 + r6;
            if (r29) { block = 855; continue; }
          case 878:
            r29 = r33;
            if (!(r33 >= r3)) { block = 941; continue; }
            if (typeof r31 === "function") { block = 903; continue; }
            r43 = "Trying to call a non-function";
            r31 = H.invalid(r43);
          case 903:
            r31 = r33;
            r2 = r10;
            r29 = r0;
            if (!r33) { block = 941; continue; }
          case 915:
            r5 = r31 % r7;
            r32[r2] = r5;
            r5 = r31 - r5;
            r31 = r5 / r7;
            r2 = r2 + r6;
            r29 = r0;
            if (r31) { block = 915; continue; }
          case 941:
            r25 = r29;
            r27 = r0;
            r26 = r30;
            r28 = r27;
          case 953:
            r29 = r23.crc;
            if (typeof r22 === "function") { block = 977; continue; }
            r43 = "Trying to call a non-function";
            r30 = H.invalid(r43);
          case 977:
            r0 = r4;
            if (!r29) { block = 998; continue; }
          case 983:
            r20[r0] = r29;
            r29 = r29 >>> r1;
            r0 = r0 + r6;
            if (r29) { block = 983; continue; }
          case 998:
            if (typeof r22 === "function") { block = 1016; continue; }
            r43 = "Trying to call a non-function";
            r29 = H.invalid(r43);
          case 1016:
            r0 = r4 + r8;
            if (!r28) { block = 1038; continue; }
          case 1023:
            r20[r0] = r28;
            r28 = r28 >>> r1;
            r0 = r0 + r6;
            if (r28) { block = 1023; continue; }
          case 1038:
            if (typeof r22 === "function") { block = 1056; continue; }
            r43 = "Trying to call a non-function";
            r28 = H.invalid(r43);
          case 1056:
            r0 = r4 + r1;
            r24 = r26;
            r17 = r25;
            if (!r27) { block = 1090; continue; }
          case 1069:
            r20[r0] = r27;
            r27 = r27 >>> r1;
            r0 = r0 + r6;
            r24 = r26;
            r17 = r25;
            if (r27) { block = 1069; continue; }
          case 1090:
            if (typeof r22 === "function") { block = 1108; continue; }
            r43 = "Trying to call a non-function";
            r25 = H.invalid(r43);
          case 1108:
            r0 = 12;
            r0 = r4 + r0;
            r25 = r15;
            if (!r25) { block = 1136; continue; }
          case 1121:
            r20[r0] = r25;
            r25 = r25 >>> r1;
            r0 = r0 + r6;
            if (r25) { block = 1121; continue; }
          case 1136:
            r25 = r14[103];
            if (typeof r25 === "function") { block = 1158; continue; }
            r43 = "Trying to call a non-function";
            r25 = H.invalid(r43);
          case 1158:
            r25 = 0;
            if (!r24) { block = 1215; continue; }
            r28 = r24;
            r26 = 0;
            r25 = 0;
            r29 = H.keys(r28); r2 = 0; r0 = r29 && r29.length;
            if (r29 === void 0) { block = 1215; continue; }
          case 1178:
            r31 = r26;
            r25 = r31;
            r27 = r29[r2++];
            if (r27 === void 0) { block = 1215; continue; }
            r30 = r27;
            r30 = r24[r30];
            r30 = r30.length;
            r30 = r30 + r8;
            r26 = r31 + r30;
            block = 1178; continue;
          case 1215:
            r0 = 65535;
            if (r25 > r0) { block = 1623; continue; }
            if (typeof r22 === "function") { block = 1246; continue; }
            r43 = "Trying to call a non-function";
            r26 = H.invalid(r43);
          case 1246:
            r0 = 14;
            r2 = r4 + r0;
            if (!r25) { block = 1271; continue; }
          case 1256:
            r20[r2] = r25;
            r25 = r25 >>> r1;
            r2 = r2 + r6;
            if (r25) { block = 1256; continue; }
          case 1271:
            r10 = r4 + r10;
            r4 = r10;
            if (!(r17 >= r3)) { block = 1423; continue; }
            if (typeof r22 === "function") { block = 1303; continue; }
            r43 = "Trying to call a non-function";
            r25 = H.invalid(r43);
          case 1303:
            r3 = r10;
            r25 = r18;
            if (!r25) { block = 1327; continue; }
          case 1312:
            r20[r3] = r25;
            r25 = r25 >>> r1;
            r3 = r3 + r6;
            if (r25) { block = 1312; continue; }
          case 1327:
            r23 = r23.attrs;
            if (typeof r22 === "function") { block = 1351; continue; }
            r43 = "Trying to call a non-function";
            r25 = H.invalid(r43);
          case 1351:
            r3 = 6;
            r3 = r10 + r3;
            if (!r23) { block = 1376; continue; }
          case 1361:
            r20[r3] = r23;
            r23 = r23 >>> r1;
            r3 = r3 + r6;
            if (r23) { block = 1361; continue; }
          case 1376:
            if (typeof r22 === "function") { block = 1394; continue; }
            r43 = "Trying to call a non-function";
            r22 = H.invalid(r43);
          case 1394:
            r3 = 10;
            r3 = r10 + r3;
            if (!r17) { block = 1419; continue; }
          case 1404:
            r20[r3] = r17;
            r17 = r17 >>> r1;
            r3 = r3 + r6;
            if (r17) { block = 1404; continue; }
          case 1419:
            r4 = r10 + r0;
          case 1423:
            r17 = r20.set;
            r17 = Reflect.apply(r17, r20, [r19, r4]);
            r15 = r4 + r15;
            r22 = r24;
            r17 = r15;
            r23 = H.keys(r22); r10 = 0; r4 = r23 && r23.length;
            if (r23 === void 0) { block = 1600; continue; }
          case 1455:
            r26 = r15;
            r17 = r26;
            r19 = r23[r10++];
            if (r19 === void 0) { block = 1600; continue; }
            r28 = r19;
            r29 = r24[r28];
            r25 = r29.length;
            r27 = r14[60];
            r0 = +r28;
            if (typeof r27 === "function") { block = 1510; continue; }
            r43 = "Trying to call a non-function";
            r28 = H.invalid(r43);
          case 1510:
            r28 = r26;
            if (!r0) { block = 1530; continue; }
          case 1516:
            r20[r28] = r0;
            r0 = r0 >>> r1;
            r28 = H.inc(r28);
            if (r0) { block = 1516; continue; }
          case 1530:
            if (typeof r27 === "function") { block = 1548; continue; }
            r43 = "Trying to call a non-function";
            r27 = H.invalid(r43);
          case 1548:
            r28 = r26 + r9;
            r27 = r25;
            if (!r27) { block = 1572; continue; }
          case 1558:
            r20[r28] = r27;
            r27 = r27 >>> r1;
            r28 = H.inc(r28);
            if (r27) { block = 1558; continue; }
          case 1572:
            r28 = r20.set;
            r27 = r26 + r8;
            r27 = Reflect.apply(r28, r20, [r29, r27]);
            r25 = r8 + r25;
            r15 = r26 + r25;
            block = 1455; continue;
          case 1600:
            r15 = r17;
            if (!r18) { block = 1621; continue; }
            r19 = r20.set;
            r19 = Reflect.apply(r19, r20, [r21, r17]);
            r15 = r17 + r18;
          case 1621:
            return r15;
          case 1623:
            r19 = r14[26];
            if (typeof r19 === "function") { block = 1645; continue; }
            r43 = "Trying to call a non-function";
            r15 = H.invalid(r43);
          case 1645:
            r18 = H.globalValue("Error");
            r15 = r14[25];
            r43 = r15[9];
            r17 = void 0;
            r44 = r17;
            r15 = Reflect.construct(r18, [r43]);
            r15 = H.isObject(r15) ? r15 : r17;
            r4 = 9;
            r15.code = r4;
            r17 = H.globalValue("Error");
            r17 = r17.captureStackTrace;
            if (!r17) { block = 1716; continue; }
            r18 = H.globalValue("Error");
            r17 = r18.captureStackTrace;
            r17 = Reflect.apply(r17, r18, [r15, r19]);
          case 1716:
            throw r15;
          case 1718:
            r18 = r14[26];
            if (typeof r18 === "function") { block = 1740; continue; }
            r43 = "Trying to call a non-function";
            r15 = H.invalid(r43);
          case 1740:
            r19 = H.globalValue("Error");
            r15 = r14[25];
            r43 = r15[10];
            r17 = void 0;
            r44 = r17;
            r15 = Reflect.construct(r19, [r43]);
            r15 = H.isObject(r15) ? r15 : r17;
            r4 = 10;
            r15.code = r4;
            r17 = H.globalValue("Error");
            r17 = r17.captureStackTrace;
            if (!r17) { block = 1811; continue; }
            r17 = H.globalValue("Error");
            r16 = r17.captureStackTrace;
            r16 = Reflect.apply(r16, r17, [r15, r18]);
          case 1811:
            throw r15;
          case 1813:
            r17 = r14[26];
            if (typeof r17 === "function") { block = 1835; continue; }
            r43 = "Trying to call a non-function";
            r15 = H.invalid(r43);
          case 1835:
            r15 = globalThis;
            r18 = H.globalValue("Error");
            r14 = r14[25];
            r43 = r14[9];
            r16 = void 0;
            r44 = r16;
            r14 = Reflect.construct(r18, [r43]);
            r14 = H.isObject(r14) ? r14 : r16;
            r4 = 9;
            r14.code = r4;
            r16 = H.globalValue("Error");
            r16 = r16.captureStackTrace;
            if (!r16) { block = 1908; continue; }
            r16 = H.globalValue("Error");
            r15 = r16.captureStackTrace;
            r15 = Reflect.apply(r15, r16, [r14, r17]);
          case 1908:
            throw r14;
        }
      }
    }, env);
  }

  // F9200 · zfl
  function make9200(env) {
    return H.capture(function zfl(arg1, arg2) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = 65535;
            r3 = arg1;
            if (r3 > r0) { block = 36; continue; }
            r3 = arg2;
            r0 = 4294967295.0;
            r2 = r3 > r0;
            r0 = 22;
            if (!r2) { block = 39; continue; }
          case 36:
            r0 = 98;
          case 39:
            return r0;
        }
      }
    }, env);
  }

  // F9201 · wzf
  function make9201(env) {
    return H.capture(function wzf(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = arg1;
            r11 = arg2;
            r20 = arg4;
            r19 = arg5;
            r18 = arg6;
            r2 = 65535;
            if (r20 > r2) { block = 57; continue; }
            r1 = 4294967295.0;
            r12 = r19;
            r13 = r20;
            r7 = r11;
            r8 = r18;
            if (!(r8 > r1)) { block = 505; continue; }
          case 57:
            r15 = r10[60];
            r1 = 101075792;
            r3 = 8;
            r14 = r11;
            if (typeof r15 === "function") { block = 91; continue; }
            r21 = "Trying to call a non-function";
            r16 = H.invalid(r21);
          case 91:
            r9[r14] = r1;
            r1 = r1 >>> r3;
            r14 = H.inc(r14);
            if (r1) { block = 91; continue; }
            r1 = 4;
            r14 = r11 + r1;
            r1 = 44;
            r9[r14] = r1;
            r1 = 12;
            r14 = r11 + r1;
            r1 = 14;
            r16 = r11 + r1;
            r1 = 45;
            r9[r16] = r1;
            r9[r14] = r1;
            r16 = r10[61];
            r1 = 24;
            r17 = r11 + r1;
            if (typeof r16 === "function") { block = 173; continue; }
            r21 = "Trying to call a non-function";
            r14 = H.invalid(r21);
          case 173:
            r1 = 256;
            r14 = r20;
            if (!r20) { block = 207; continue; }
          case 185:
            r0 = r14 % r1;
            r9[r17] = r0;
            r0 = r14 - r0;
            r14 = r0 / r1;
            r17 = H.inc(r17);
            if (r14) { block = 185; continue; }
          case 207:
            r0 = 32;
            r17 = r11 + r0;
            if (typeof r16 === "function") { block = 232; continue; }
            r21 = "Trying to call a non-function";
            r14 = H.invalid(r21);
          case 232:
            r14 = r20;
            if (!r20) { block = 260; continue; }
          case 238:
            r0 = r14 % r1;
            r9[r17] = r0;
            r0 = r14 - r0;
            r14 = r0 / r1;
            r17 = H.inc(r17);
            if (r14) { block = 238; continue; }
          case 260:
            r0 = 40;
            r17 = r11 + r0;
            if (typeof r16 === "function") { block = 285; continue; }
            r21 = "Trying to call a non-function";
            r14 = H.invalid(r21);
          case 285:
            r14 = r19;
            if (!r19) { block = 313; continue; }
          case 291:
            r0 = r14 % r1;
            r9[r17] = r0;
            r0 = r14 - r0;
            r14 = r0 / r1;
            r17 = H.inc(r17);
            if (r14) { block = 291; continue; }
          case 313:
            r0 = 48;
            r17 = r11 + r0;
            if (typeof r16 === "function") { block = 338; continue; }
            r21 = "Trying to call a non-function";
            r14 = H.invalid(r21);
          case 338:
            r14 = r18;
            if (!r18) { block = 366; continue; }
          case 344:
            r0 = r14 % r1;
            r9[r17] = r0;
            r0 = r14 - r0;
            r14 = r0 / r1;
            r17 = H.inc(r17);
            if (r14) { block = 344; continue; }
          case 366:
            r0 = 56;
            r14 = r11 + r0;
            r0 = 117853008;
            if (typeof r15 === "function") { block = 397; continue; }
            r21 = "Trying to call a non-function";
            r15 = H.invalid(r21);
          case 397:
            r9[r14] = r0;
            r0 = r0 >>> r3;
            r14 = H.inc(r14);
            if (r0) { block = 397; continue; }
            r14 = arg3;
            r0 = 64;
            r15 = r11 + r0;
            r14 = r11 + r14;
            if (typeof r16 === "function") { block = 443; continue; }
            r21 = "Trying to call a non-function";
            r16 = H.invalid(r21);
          case 443:
            if (!r14) { block = 468; continue; }
          case 446:
            r0 = r14 % r1;
            r9[r15] = r0;
            r0 = r14 - r0;
            r14 = r0 / r1;
            r15 = H.inc(r15);
            if (r14) { block = 446; continue; }
          case 468:
            r1 = 72;
            r14 = r11 + r1;
            r1 = 1;
            r9[r14] = r1;
            r1 = 76;
            r7 = r11 + r1;
            r8 = 4294967295.0;
            r12 = r8;
            r13 = r2;
          case 505:
            r10 = r10[60];
            r1 = 101010256;
            r2 = 8;
            r11 = r7;
            if (typeof r10 === "function") { block = 539; continue; }
            r21 = "Trying to call a non-function";
            r14 = H.invalid(r21);
          case 539:
            r9[r11] = r1;
            r1 = r1 >>> r2;
            r11 = H.inc(r11);
            if (r1) { block = 539; continue; }
            r14 = r7 + r2;
            if (typeof r10 === "function") { block = 575; continue; }
            r21 = "Trying to call a non-function";
            r11 = H.invalid(r21);
          case 575:
            r11 = r13;
            if (!r13) { block = 595; continue; }
          case 581:
            r9[r14] = r11;
            r11 = r11 >>> r2;
            r14 = H.inc(r14);
            if (r11) { block = 581; continue; }
          case 595:
            r1 = 10;
            r11 = r7 + r1;
            if (typeof r10 === "function") { block = 620; continue; }
            r21 = "Trying to call a non-function";
            r14 = H.invalid(r21);
          case 620:
            if (!r13) { block = 637; continue; }
          case 623:
            r9[r11] = r13;
            r13 = r13 >>> r2;
            r11 = H.inc(r11);
            if (r13) { block = 623; continue; }
          case 637:
            r1 = 12;
            r11 = r7 + r1;
            if (typeof r10 === "function") { block = 662; continue; }
            r21 = "Trying to call a non-function";
            r13 = H.invalid(r21);
          case 662:
            if (!r12) { block = 679; continue; }
          case 665:
            r9[r11] = r12;
            r12 = r12 >>> r2;
            r11 = H.inc(r11);
            if (r12) { block = 665; continue; }
          case 679:
            r1 = 16;
            r7 = r7 + r1;
            if (typeof r10 === "function") { block = 704; continue; }
            r21 = "Trying to call a non-function";
            r10 = H.invalid(r21);
          case 704:
            if (!r8) { block = 721; continue; }
          case 707:
            r9[r7] = r8;
            r8 = r8 >>> r2;
            r7 = H.inc(r7);
            if (r8) { block = 707; continue; }
          case 721:
            r6 = void 0;
            return r6;
        }
      }
    }, env);
  }

  // F9202
  function make9202(env) {
    return H.capture(function fn9202() {
      const fn_ZipPassThrough = make21854(env);
      const get_prototype = fn_ZipPassThrough.prototype;
      get_prototype.process = make21855(void 0);
      const get_prototype2 = fn_ZipPassThrough.prototype;
      get_prototype2.push = make21856(env);
      return fn_ZipPassThrough;
    }, env);
  }

  // F9203
  function make9203(env) {
    return H.capture(function fn9203() {
      const fn_ZipDeflate = make21857(env);
      const get_prototype = fn_ZipDeflate.prototype;
      get_prototype.process = make21858(void 0);
      const get_prototype2 = fn_ZipDeflate.prototype;
      get_prototype2.push = make21859(env);
      return fn_ZipDeflate;
    }, env);
  }

  // F9204
  function make9204(env) {
    return H.capture(function fn9204() {
      const fn_AsyncZipDeflate = make21860(env);
      const get_prototype = fn_AsyncZipDeflate.prototype;
      get_prototype.process = make21861(void 0);
      const get_prototype2 = fn_AsyncZipDeflate.prototype;
      get_prototype2.push = make21862(env);
      return fn_AsyncZipDeflate;
    }, env);
  }

  // F9205
  function make9205(env) {
    return H.capture(function fn9205() {
      const fn_Zip = make21863(void 0);
      const get_prototype = fn_Zip.prototype;
      get_prototype.add = make21864(env);
      const get_prototype2 = fn_Zip.prototype;
      get_prototype2.end = make21865(env);
      const get_prototype3 = fn_Zip.prototype;
      get_prototype3.e = make21866(env);
      const get_prototype4 = fn_Zip.prototype;
      get_prototype4.terminate = make21867(void 0);
      return fn_Zip;
    }, env);
  }

  // F9206
  function make9206(env) {
    return H.capture(function fn9206() {
      const fn_UnzipPassThrough = make21868(void 0);
      const get_prototype = fn_UnzipPassThrough.prototype;
      get_prototype.push = make21869(void 0);
      fn_UnzipPassThrough.compression = 0;
      return fn_UnzipPassThrough;
    }, env);
  }

  // F9207
  function make9207(env) {
    return H.capture(function fn9207() {
      const fn_UnzipInflate = make21870(env);
      const get_prototype = fn_UnzipInflate.prototype;
      get_prototype.push = make21871(void 0);
      fn_UnzipInflate.compression = 8;
      return fn_UnzipInflate;
    }, env);
  }

  // F9208
  function make9208(env) {
    return H.capture(function fn9208() {
      const fn_AsyncUnzipInflate = make21872(env);
      const get_prototype = fn_AsyncUnzipInflate.prototype;
      get_prototype.push = make21873(env);
      fn_AsyncUnzipInflate.compression = 8;
      return fn_AsyncUnzipInflate;
    }, env);
  }

  // F9209
  function make9209(env) {
    return H.capture(function fn9209() {
      const fn_Unzip = make21874(env);
      const get_prototype = fn_Unzip.prototype;
      get_prototype.push = make21875(env);
      const get_prototype2 = fn_Unzip.prototype;
      get_prototype2.register = make21876(void 0);
      return fn_Unzip;
    }, env);
  }

  // F9210
  function make9210(env) {
    return H.capture(function fn9210(arg1) {
      arg1();
      return void 0;
    }, env);
  }

  // F21786
  function make21786(env) {
    return H.capture(function fn21786(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = arg1;
      r2 = r3[53];
      r5 = r4.data;
      r5 = r5[0];
      r4 = r4.data;
      r4 = r4[1];
      r3 = r3[42];
      if (!(r4)) {
        r4 = {};
      }
      r1 = void 0;
      r11 = void 0;
      r10 = r5;
      r9 = r4;
      r8 = 0;
      r7 = 0;
      r4 = Reflect.apply(r3, r11, [r10, r9, r8, r7]);
      if (!(typeof r2 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r2 = globalThis;
      r3 = H.globalValue("postMessage");
      r5 = r4.buffer;
      r2 = [];
      r2[0] = r5;
      r2 = Reflect.apply(r3, r1, [r4, r2]);
      return r2;
    }, env);
  }

  // F21787
  function make21787(env) {
    return H.capture(function fn21787(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r4 = arg1;
      r1 = r3[53];
      r2 = r4.data;
      r6 = r2[0];
      r2 = r3[54];
      r4 = r4.data;
      r5 = r4[1];
      if (!(typeof r2 === "function")) {
        r13 = "Trying to call a non-function";
        r2 = H.invalid(r13);
      }
      r2 = r5;
      if (r2) {
        r7 = r5.size;
        if (r7) {
          r9 = r3[2];
          r13 = r5.size;
          r8 = void 0;
          r14 = r8;
          r4 = Reflect.construct(r9, [r13]);
          r7 = H.isObject(r4) ? r4 : r8;
        }
        r4 = {out: null, dictionary: null};
        r4.out = r7;
        r5 = r5.dictionary;
        r4.dictionary = r5;
        r2 = r4;
      }
      r5 = r3[27];
      r4 = r2;
      if (r2) {
        r4 = r2.out;
      }
      r3 = r2;
      if (r3) {
        r3 = r2.dictionary;
      }
      r12 = {i: 2};
      r0 = void 0;
      r14 = void 0;
      r13 = r6;
      r11 = r4;
      r10 = r3;
      r3 = Reflect.apply(r5, r14, [r13, r12, r11, r10]);
      if (!(typeof r1 === "function")) {
        r13 = "Trying to call a non-function";
        r1 = H.invalid(r13);
      }
      r1 = globalThis;
      r2 = H.globalValue("postMessage");
      r4 = r3.buffer;
      r1 = [];
      r1[0] = r4;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F21788
  function make21788(env) {
    return H.capture(function fn21788() {
      const value = env[78];
      const value2 = [];
      value2[0] = value;
      return value2;
    }, env);
  }

  // F21789
  function make21789(env) {
    return H.capture(function fn21789(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = arg1;
      r1 = r3[53];
      r4 = r3[78];
      r3 = r2.data;
      r3 = r3[0];
      r2 = r2.data;
      r2 = r2[1];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3, r2]);
      if (!(typeof r1 === "function")) {
        r6 = "Trying to call a non-function";
        r1 = H.invalid(r6);
      }
      r1 = globalThis;
      r2 = H.globalValue("postMessage");
      r4 = r3.buffer;
      r1 = [];
      r1[0] = r4;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F21790
  function make21790(env) {
    return H.capture(function fn21790() {
      const value = env[82];
      const value2 = [];
      value2[0] = value;
      return value2;
    }, env);
  }

  // F21791
  function make21791(env) {
    return H.capture(function fn21791(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = arg1;
      r1 = r3[53];
      r4 = r3[82];
      r3 = r2.data;
      r3 = r3[0];
      r2 = r2.data;
      r2 = r2[1];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3, r2]);
      if (!(typeof r1 === "function")) {
        r6 = "Trying to call a non-function";
        r1 = H.invalid(r6);
      }
      r1 = globalThis;
      r2 = H.globalValue("postMessage");
      r4 = r3.buffer;
      r1 = [];
      r1[0] = r4;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F21792
  function make21792(env) {
    return H.capture(function fn21792() {
      const value = env[84];
      const value2 = [];
      value2[0] = value;
      return value2;
    }, env);
  }

  // F21793
  function make21793(env) {
    return H.capture(function fn21793(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r9 = arg1;
            r7 = r8[53];
            r10 = r9.data;
            r10 = r10[0];
            r9 = r9.data;
            r12 = r9[1];
            if (r12) { block = 33; continue; }
            r12 = {};
          case 33:
            r9 = r8[41];
            if (typeof r9 === "function") { block = 55; continue; }
            r17 = "Trying to call a non-function";
            r9 = H.invalid(r17);
          case 55:
            r9 = H.scope(null);
            r2 = 1;
            r9[0] = r2;
            r1 = 0;
            r9[1] = r1;
            r11 = {p: null, d: null};
            r13 = make21810(r9);
            r11.p = r13;
            r9 = make21811(r9);
            r11.d = r9;
            r9 = r11.p;
            r9 = Reflect.apply(r9, r11, [r10]);
            r9 = r8[42];
            r13 = r12.dictionary;
            r0 = 2;
            if (!r13) { block = 128; continue; }
            r0 = 6;
          case 128:
            r1 = 4;
            r5 = void 0;
            r18 = void 0;
            r17 = r10;
            r16 = r12;
            r15 = r0;
            r14 = r1;
            r9 = Reflect.apply(r9, r18, [r17, r16, r15, r14]);
            r10 = r8[66];
            r6 = Reflect.apply(r10, r5, [r9, r12]);
            r10 = r8[60];
            r8 = r9.length;
            r0 = r8 - r1;
            r8 = r11.d;
            r8 = Reflect.apply(r8, r11, []);
            if (typeof r10 === "function") { block = 201; continue; }
            r17 = "Trying to call a non-function";
            r10 = H.invalid(r17);
          case 201:
            r1 = 8;
            if (!r8) { block = 222; continue; }
          case 207:
            r9[r0] = r8;
            r8 = r8 >>> r1;
            r0 = r0 + r2;
            if (r8) { block = 207; continue; }
          case 222:
            if (typeof r7 === "function") { block = 240; continue; }
            r17 = "Trying to call a non-function";
            r7 = H.invalid(r17);
          case 240:
            r7 = globalThis;
            r8 = H.globalValue("postMessage");
            r10 = r9.buffer;
            r7 = [];
            r7[0] = r10;
            r7 = Reflect.apply(r8, r5, [r9, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F21794
  function make21794(env) {
    return H.capture(function fn21794() {
      const value = env[88];
      const value2 = [];
      value2[0] = value;
      return value2;
    }, env);
  }

  // F21795
  function make21795(env) {
    return H.capture(function fn21795(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r7 = env;
      r5 = arg1;
      r3 = r7[53];
      r4 = r5.data;
      r6 = r4[0];
      r4 = r7[54];
      r5 = r5.data;
      r8 = r5[1];
      if (!(typeof r4 === "function")) {
        r15 = "Trying to call a non-function";
        r4 = H.invalid(r15);
      }
      r4 = r8;
      if (r4) {
        r9 = r8.size;
        if (r9) {
          r11 = r7[2];
          r15 = r8.size;
          r10 = void 0;
          r16 = r10;
          r5 = Reflect.construct(r11, [r15]);
          r9 = H.isObject(r5) ? r5 : r10;
        }
        r5 = {out: null, dictionary: null};
        r5.out = r9;
        r8 = r8.dictionary;
        r5.dictionary = r8;
        r4 = r5;
      }
      r8 = r7[27];
      r5 = r6.subarray;
      r9 = r7[67];
      r7 = r4;
      if (r4) {
        r7 = r4.dictionary;
      }
      r2 = void 0;
      r0 = Reflect.apply(r9, r2, [r6, r7]);
      r1 = -4;
      r7 = Reflect.apply(r5, r6, [r0, r1]);
      r6 = r4;
      if (r4) {
        r6 = r4.out;
      }
      r5 = r4;
      if (r5) {
        r5 = r4.dictionary;
      }
      r14 = {i: 2};
      r16 = void 0;
      r15 = r7;
      r13 = r6;
      r12 = r5;
      r5 = Reflect.apply(r8, r16, [r15, r14, r13, r12]);
      if (!(typeof r3 === "function")) {
        r15 = "Trying to call a non-function";
        r3 = H.invalid(r15);
      }
      r3 = globalThis;
      r4 = H.globalValue("postMessage");
      r6 = r5.buffer;
      r3 = [];
      r3[0] = r6;
      r3 = Reflect.apply(r4, r2, [r5, r3]);
      return r3;
    }, env);
  }

  // F21796 · tAll
  function make21796(env) {
    return H.capture(function tAll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = r5[8];
            r4 = r4.length;
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 49; continue; }
          case 24:
            r4 = r5[8];
            r6 = r4[r0];
            r6 = Reflect.apply(r6, r4, []);
            r0 = r0 + r1;
            r4 = r4.length;
            if (r0 < r4) { block = 24; continue; }
          case 49:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F21797 · cbd
  function make21797(env) {
    return H.capture(function cbd(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const get_p = env.p;
      const value = get_p[110];
      const value2 = make31317(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F21798
  function make21798(env) {
    return H.capture(function fn21798() {
      const value = env[0];
      env[10] = value;
      return void 0;
    }, env);
  }

  // F21799 · cbf
  function make21799(env) {
    return H.capture(function cbf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = env.p;
              r6 = r1[2];
              r7 = r0[5];
              r4 = r1[106];
              r5 = r0[6];
              r2 = r0[4];
              r3 = void 0;
              r2 = Reflect.apply(r4, r3, [r5, r2]);
              r4 = void 0;
              r26 = r7 + r2;
              r27 = r4;
              r2 = Reflect.construct(r6, [r26]);
              r4 = H.isObject(r2) ? r2 : r4;
              r8 = r0[4];
              r2 = r0[5];
              r7 = 0;
              r5 = r7 < r5;
              r10 = 1;
              r9 = -1;
              r6 = 0;
              if (!r5) { block = 227; continue; }
            case 84:
              handler = -1;
              r5 = r0[7];
              r18 = r5[r6];
              r5 = r6;
              handler = 276;
              r13 = r4.set;
              r12 = r18.c;
              r17 = r1[105];
              r25 = r18.o;
              r23 = r18.f;
              r22 = r18.u;
              r11 = r18.c;
              r21 = r11.length;
              r27 = void 0;
              r26 = r4;
              r24 = r18;
              r20 = r9;
              r11 = Reflect.apply(r17, r27, [r26, r25, r24, r23, r22, r21, r20]);
              r11 = Reflect.apply(r13, r4, [r12, r11]);
              r25 = r0[4];
              r23 = r18.f;
              r22 = r18.u;
              r11 = r18.c;
              r21 = r11.length;
              r20 = r18.o;
              r19 = r18.m;
              r27 = void 0;
              r26 = r4;
              r24 = r18;
              r11 = Reflect.apply(r17, r27, [r26, r25, r24, r23, r22, r21, r20, r19]);
              r0[4] = r11;
              handler = -1;
              r6 = r5 + r10;
              r5 = r0[6];
              if (r6 < r5) { block = 84; continue; }
            case 227:
              handler = -1;
              r22 = r2 - r8;
              r5 = r1[107];
              r25 = r0[4];
              r1 = r0[7];
              r23 = r1.length;
              r27 = void 0;
              r26 = r4;
              r24 = 0;
              r21 = r8;
              r1 = Reflect.apply(r5, r27, [r26, r25, r24, r23, r22, r21]);
              r2 = r0[10];
              r1 = null;
              r1 = Reflect.apply(r2, r3, [r1, r4]);
              return r3;
            case 276:
              handler = -1;
              r2 = caught;
              r1 = r0[10];
              r0 = null;
              r0 = Reflect.apply(r1, r3, [r2, r0]);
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

  // F21800 · _loop_1
  function make21800(env) {
    return H.capture(function _loop_1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = H.scope(env);
              r3 = arg1;
              r1[0] = r3;
              r0 = r2[2];
              r4 = r0[r3];
              r1[1] = r4;
              r0 = r2[1];
              r0 = r0[r4];
              r9 = r0[0];
              r1[2] = r9;
              r8 = r0[1];
              r1[3] = r8;
              r3 = env.p;
              r5 = r3[40];
              r0 = void 0;
              r7 = Reflect.apply(r5, r0, []);
              r1[4] = r7;
              r6 = r9.length;
              r1[5] = r6;
              r5 = r7.p;
              r5 = Reflect.apply(r5, r7, [r9]);
              r7 = r3[95];
              r4 = Reflect.apply(r7, r0, [r4]);
              r1[6] = r4;
              r11 = r4.length;
              r1[7] = r11;
              r5 = r8.comment;
              r1[8] = r5;
              r4 = r5;
              if (!r4) { block = 129; continue; }
              r4 = Reflect.apply(r7, r0, [r5]);
            case 129:
              handler = -1;
              r1[9] = r4;
              r5 = 0;
              r10 = 0;
              if (!r4) { block = 145; continue; }
              r10 = r4.length;
            case 145:
              handler = -1;
              r1[10] = r10;
              r4 = r8.level;
              r7 = r4 == r5;
              r4 = 8;
              if (!r7) { block = 167; continue; }
              r4 = 0;
            case 167:
              handler = -1;
              r1[12] = r4;
              r5 = make31318(r1);
              r1[13] = r5;
              handler = 303;
              r12 = r3[103];
              r7 = r8.extra;
              r7 = Reflect.apply(r12, r0, [r7]);
              r1[11] = r7;
              r7 = 65535;
              if (!(r11 > r7)) { block = 221; continue; }
              r12 = r3[26];
              r11 = 11;
              r11 = Reflect.apply(r12, r0, [r11]);
            case 221:
              handler = 303;
              if (!(r10 > r7)) { block = 237; continue; }
              r10 = r3[26];
              r7 = 15;
              r7 = Reflect.apply(r10, r0, [r7]);
            case 237:
              handler = 303;
              if (r4) { block = 250; continue; }
              r4 = null;
              r4 = Reflect.apply(r5, r0, [r4, r9]);
              block = 301; continue;
            case 250:
              handler = 303;
              r4 = 160000;
              if (r6 < r4) { block = 287; continue; }
              r7 = r2[8];
              r6 = r7.push;
              r4 = r3[71];
              r4 = Reflect.apply(r4, r0, [r9, r8, r5]);
              r4 = Reflect.apply(r6, r7, [r4]);
              block = 301; continue;
            case 287:
              handler = 303;
              r4 = r3[110];
              r3 = make31319(r1);
              r3 = Reflect.apply(r4, r0, [r3]);
            case 301:
              handler = 303;
              block = 313; continue;
            case 303:
              handler = -1;
              r4 = caught;
              r3 = null;
              r3 = Reflect.apply(r5, r0, [r4, r3]);
            case 313:
              handler = -1;
              r1 = r1[0];
              r2[12] = r1;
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

  // F21801 · tAll
  function make21801(env) {
    return H.capture(function tAll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = r5[2];
            r4 = r4.length;
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 49; continue; }
          case 24:
            r4 = r5[2];
            r6 = r4[r0];
            r6 = Reflect.apply(r6, r4, []);
            r0 = r0 + r1;
            r4 = r4.length;
            if (r0 < r4) { block = 24; continue; }
          case 49:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F21802 · cbd
  function make21802(env) {
    return H.capture(function cbd(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const get_p = env.p;
      const value = get_p[110];
      const value2 = make31320(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F21803
  function make21803(env) {
    return H.capture(function fn21803() {
      const value = env[1];
      env[5] = value;
      return void 0;
    }, env);
  }

  // F21804 · _loop_3
  function make21804(env) {
    return H.capture(function _loop_3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = H.scope(env);
              r0 = arg1;
              r1[0] = r0;
              r0 = void 0;
              r14 = void 0;
              r6 = void 0;
              r13 = void 0;
              r4 = void 0;
              r10 = void 0;
              r11 = void 0;
              r8 = void 0;
              r5 = make31321(r1);
              r1[2] = r5;
              handler = 456;
              r3 = env.p;
              r15 = r3[101];
              r12 = r2[0];
              r9 = r2[8];
              r7 = r2[11];
              r15 = Reflect.apply(r15, r0, [r12, r9, r7]);
              r6 = r15[0];
              r13 = r15[1];
              r7 = r15[2];
              r4 = r7;
              r1[3] = r7;
              r7 = r15[3];
              r10 = r7;
              r1[4] = r7;
              r9 = r15[4];
              r7 = r15[5];
              r11 = r15[6];
              r16 = r15[7];
              r15 = r3[98];
              r15 = Reflect.apply(r15, r0, [r12, r16]);
              r8 = r15;
              r1[5] = r15;
              r14 = r9;
              r1[1] = r9;
              r2[8] = r7;
              r9 = r2[6];
              if (r7 > r9) { block = 190; continue; }
              r15 = r8;
              r7 = r4;
              r7 = r15 + r7;
              if (r7 > r9) { block = 190; continue; }
              r9 = r6;
              r7 = 8;
              if (!(r9 == r7)) { block = 202; continue; }
              r9 = r10;
              r15 = r4;
              r7 = 1032;
              r7 = r15 * r7;
              if (!(r9 > r7)) { block = 202; continue; }
            case 190:
              handler = 456;
              r9 = r3[26];
              r7 = 13;
              r7 = Reflect.apply(r9, r0, [r7]);
            case 202:
              handler = 456;
              r9 = r2[10];
              if (!r9) { block = 273; continue; }
              r7 = {name: null, compression: null, mtime: null, attrs: null, size: null, originalSize: null};
              r7.name = r14;
              r14 = r6;
              r7.compression = r14;
              r7.mtime = r13;
              r7.attrs = r11;
              r11 = r4;
              r7.size = r11;
              r11 = r10;
              r7.originalSize = r11;
              r7 = Reflect.apply(r9, r0, [r7]);
              if (r7) { block = 273; continue; }
              r7 = null;
              r7 = Reflect.apply(r5, r0, [r7, r7]);
              block = 454; continue;
            case 273:
              handler = 456;
              r7 = r6;
              if (r7) { block = 313; continue; }
              r11 = r3[24];
              r9 = r8;
              r7 = r4;
              r7 = r9 + r7;
              r9 = Reflect.apply(r11, r0, [r12, r9, r7]);
              r7 = null;
              r7 = Reflect.apply(r5, r0, [r7, r9]);
              block = 454; continue;
            case 313:
              handler = 456;
              r9 = r6;
              r7 = 8;
              if (r9 == r7) { block = 351; continue; }
              r9 = r3[26];
              r7 = r6;
              r6 = "unknown compression type ";
              r7 = r6 + r7;
              r6 = 14;
              r6 = Reflect.apply(r9, r0, [r6, r7]);
              block = 454; continue;
            case 351:
              handler = 456;
              r7 = r10;
              r6 = 524288;
              if (r7 < r6) { block = 440; continue; }
              r7 = r4;
              r9 = r10;
              r6 = 0.8;
              r6 = r6 * r9;
              if (r7 > r6) { block = 440; continue; }
              r7 = r2[2];
              r6 = r7.push;
              r9 = r3[75];
              r11 = r3[24];
              r4 = r8 + r4;
              r8 = Reflect.apply(r11, r0, [r12, r8, r4]);
              r4 = {size: null, consume: true};
              r4.size = r10;
              r4 = Reflect.apply(r9, r0, [r8, r4, r5]);
              r4 = Reflect.apply(r6, r7, [r4]);
              block = 454; continue;
            case 440:
              handler = 456;
              r4 = r3[110];
              r3 = make31322(r1);
              r3 = Reflect.apply(r4, r0, [r3]);
            case 454:
              handler = 456;
              block = 466; continue;
            case 456:
              handler = -1;
              r4 = caught;
              r3 = null;
              r3 = Reflect.apply(r5, r0, [r4, r3]);
            case 466:
              handler = -1;
              r1 = r1[0];
              r2[12] = r1;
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

  // F21805
  function make21805(env) {
    return H.capture(function fn21805(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = arg1;
      r5 = r3.data;
      r4 = r5.$e$;
      if (!(r4)) {
        r3 = r2[0];
        r1 = null;
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1, r5]);
      } else {
        r3 = globalThis;
        r6 = H.globalValue("Error");
        r8 = r4[0];
        r5 = void 0;
        r9 = r5;
        r3 = Reflect.construct(r6, [r8]);
        r3 = H.isObject(r3) ? r3 : r5;
        r5 = r4[1];
        r3.code = r5;
        r4 = r4[2];
        r3.stack = r4;
        r2 = r2[0];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r3, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21806
  function make21806(env) {
    return H.capture(function fn21806(arg1, arg2) {
      const get_f = arg1.f;
      const get_f2 = arg2.f;
      return get_f - get_f2;
    }, env);
  }

  // F21807
  function make21807(env) {
    return H.capture(function fn21807(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r1 = arg2;
      r0 = env;
      r4 = r0[0];
      r0 = r1.s;
      r3 = r4[r0];
      r0 = r2.s;
      r0 = r4[r0];
      r0 = r3 - r0;
      if (!(r0)) {
        r2 = r2.f;
        r1 = r1.f;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F21808 · p
  function make21808(env) {
    return H.capture(function p(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r12 = arg1;
            r0 = r9[0];
            r10 = r12.length;
            r1 = 0;
            r8 = r1 < r10;
            r11 = env.p;
            r4 = 255;
            r5 = 8;
            r6 = 1;
            r3 = r0;
            if (!r8) { block = 83; continue; }
          case 39:
            r10 = r11[39];
            r13 = r12[r1];
            r2 = r0 & r4;
            r2 = r2 ^ r13;
            r10 = r10[r2];
            r2 = r0 >>> r5;
            r0 = r10 ^ r2;
            r1 = r1 + r6;
            r10 = r12.length;
            r3 = r0;
            if (r1 < r10) { block = 39; continue; }
          case 83:
            r9[0] = r3;
            r8 = void 0;
            return r8;
        }
      }
    }, env);
  }

  // F21809 · d
  function make21809(env) {
    return H.capture(function d() {
      const value = env[0];
      return ~value;
    }, env);
  }

  // F21810 · p
  function make21810(env) {
    return H.capture(function p(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r18 = arg1;
            r5 = r16[0];
            r4 = r16[1];
            r17 = r18.length;
            r13 = r17 | 0;
            r7 = 15;
            r8 = 16;
            r9 = 65535;
            r17 = globalThis;
            r14 = 2655;
            r2 = 1;
            r12 = r4;
            r11 = r5;
            r3 = 0;
            if (r3 === r13) { block = 177; continue; }
          case 57:
            r20 = H.globalValue("Math");
            r19 = r20.min;
            r1 = r3 + r14;
            r23 = Reflect.apply(r19, r20, [r1, r13]);
            r0 = r3;
            r22 = r4;
            r21 = r5;
            r19 = r22;
            r20 = r21;
            r1 = r0;
            if (!(r1 < r23)) { block = 132; continue; }
          case 100:
            r24 = r18[r0];
            r24 = r21 + r24;
            r22 = r22 + r24;
            r0 = r0 + r2;
            r21 = r24;
            r19 = r22;
            r20 = r21;
            r1 = r0;
            if (r1 < r23) { block = 100; continue; }
          case 132:
            r0 = r20 >> r8;
            r6 = r7 * r0;
            r0 = r20 & r9;
            r5 = r0 + r6;
            r6 = r19 >> r8;
            r10 = r7 * r6;
            r6 = r19 & r9;
            r4 = r6 + r10;
            r3 = r1;
            r12 = r4;
            r11 = r5;
            if (!(r3 === r13)) { block = 57; continue; }
          case 177:
            r16[0] = r11;
            r16[1] = r12;
            r15 = void 0;
            return r15;
        }
      }
    }, env);
  }

  // F21811 · d
  function make21811(env) {
    return H.capture(function d() {
      const value = env[0];
      const value2 = value % 65521;
      env[0] = value2;
      const value3 = env[1];
      const value4 = value3 % 65521;
      env[1] = value4;
      const value5 = value4 >> 8;
      const value6 = value4 & 255;
      const value7 = value6 << 8;
      const value8 = value2 & 65280;
      const value9 = value8 << 8;
      const value10 = value2 & 255;
      const value11 = value10 << 24;
      const value12 = value11 | value9;
      const value13 = value12 | value7;
      return value13 | value5;
    }, env);
  }

  // F21812
  function make21812(env) {
    return H.capture(function fn21812(arg1, arg2) {
      const value = env[1];
      const get_terminate = value.terminate;
      Reflect.apply(get_terminate, value, []);
      const value2 = env[0];
      value2(arg1, arg2);
      return void 0;
    }, env);
  }

  // F21813
  function make21813(env) {
    return H.capture(function fn21813() {
      const value = env[1];
      const get_terminate = value.terminate;
      Reflect.apply(get_terminate, value, []);
      return void 0;
    }, env);
  }

  // F21814
  function make21814(env) {
    return H.capture(function fn21814(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[0];
            r4 = r5.ondata;
            if (r4) { block = 116; continue; }
            r4 = env.p;
            r8 = r4[26];
            if (typeof r8 === "function") { block = 41; continue; }
            r12 = "Trying to call a non-function";
            r6 = H.invalid(r12);
          case 41:
            r6 = globalThis;
            r9 = H.globalValue("Error");
            r4 = r4[25];
            r12 = r4[5];
            r7 = void 0;
            r13 = r7;
            r4 = Reflect.construct(r9, [r12]);
            r4 = H.isObject(r4) ? r4 : r7;
            r0 = 5;
            r4.code = r0;
            r7 = H.globalValue("Error");
            r7 = r7.captureStackTrace;
            if (!r7) { block = 114; continue; }
            r7 = H.globalValue("Error");
            r6 = r7.captureStackTrace;
            r6 = Reflect.apply(r6, r7, [r4, r8]);
          case 114:
            throw r4;
          case 116:
            r4 = arg1;
            if (r4) { block = 302; continue; }
            r6 = arg2;
            r7 = globalThis;
            r8 = H.globalValue("Array");
            r7 = r8.isArray;
            r7 = Reflect.apply(r7, r8, [r6]);
            if (r7) { block = 165; continue; }
            r7 = r3[1];
            r2 = void 0;
            r7 = Reflect.apply(r7, r2, [r6]);
            block = 331; continue;
          case 165:
            r7 = r6.length;
            r0 = 1;
            if (r7 == r0) { block = 222; continue; }
            r7 = r6[1];
            if (!r7) { block = 199; continue; }
            r1 = r3[2];
            r0 = 2;
            r0 = r1 | r0;
            r3[2] = r0;
          case 199:
            r9 = r5.ondata;
            r8 = r6[0];
            r7 = r6[1];
            r7 = Reflect.apply(r9, r5, [r4, r8, r7]);
            block = 331; continue;
          case 222:
            r8 = r5.queuedSize;
            r7 = r6[0];
            r7 = r8 - r7;
            r5.queuedSize = r7;
            r7 = r5.ondrain;
            if (!r7) { block = 266; continue; }
            r7 = r5.ondrain;
            r6 = r6[0];
            r6 = Reflect.apply(r7, r5, [r6]);
          case 266:
            r1 = r3[2];
            r0 = 3;
            if (!(r1 === r0)) { block = 331; continue; }
            r6 = r5.queuedSize;
            if (r6) { block = 331; continue; }
            r7 = r3[3];
            r6 = r7.terminate;
            r6 = Reflect.apply(r6, r7, []);
            block = 331; continue;
          case 302:
            r6 = r3[3];
            r3 = r6.terminate;
            r3 = Reflect.apply(r3, r6, []);
            r3 = r5.ondata;
            r2 = null;
            r3 = Reflect.apply(r3, r5, [r4, r2, r2]);
          case 331:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F21815
  function make21815(env) {
    return H.capture(function fn21815(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r6 = r4[0];
      r3 = r6.ondata;
      if (!(r3)) {
        r5 = env.p;
        r3 = r5[26];
        if (!(typeof r3 === "function")) {
          r13 = "Trying to call a non-function";
          r3 = H.invalid(r13);
        }
        r7 = globalThis;
        r9 = H.globalValue("Error");
        r3 = r5[25];
        r13 = r3[5];
        r8 = void 0;
        r14 = r8;
        r3 = Reflect.construct(r9, [r13]);
        r3 = H.isObject(r3) ? r3 : r8;
        r0 = 5;
        r3.code = r0;
        r8 = H.globalValue("Error");
        r8 = r8.captureStackTrace;
        if (r8) {
          r8 = H.globalValue("Error");
          r7 = r8.captureStackTrace;
          r5 = r5[26];
          r5 = Reflect.apply(r7, r8, [r3, r5]);
        }
        throw r3;
      }
      r0 = r4[2];
      if (r0) {
        r5 = r6.ondata;
        r7 = env.p;
        r3 = r7[26];
        if (!(typeof r3 === "function")) {
          r13 = "Trying to call a non-function";
          r3 = H.invalid(r13);
        }
        r8 = globalThis;
        r10 = H.globalValue("Error");
        r3 = r7[25];
        r13 = r3[4];
        r9 = void 0;
        r14 = r9;
        r3 = Reflect.construct(r10, [r13]);
        r3 = H.isObject(r3) ? r3 : r9;
        r0 = 4;
        r3.code = r0;
        r9 = H.globalValue("Error");
        r9 = r9.captureStackTrace;
        if (r9) {
          r9 = H.globalValue("Error");
          r8 = r9.captureStackTrace;
          r7 = r7[26];
          r7 = Reflect.apply(r8, r9, [r3, r7]);
        }
        r2 = null;
        r3 = Reflect.apply(r5, r6, [r3, r2, r2]);
      }
      r7 = arg1;
      r3 = arg2;
      r8 = r6.queuedSize;
      r5 = r7.length;
      r5 = r8 + r5;
      r6.queuedSize = r5;
      if (r3) {
        r1 = r4[2];
        r0 = 1;
        r0 = r1 | r0;
        r4[2] = r0;
      }
      r6 = r4[3];
      r5 = r6.postMessage;
      r4 = [];
      r4[0] = r7;
      r4[1] = r3;
      r3 = globalThis;
      r3 = H.globalValue("Object");
      r3 = r3.prototype;
      r9 = r3.toString;
      r8 = r9.call;
      r3 = r7.buffer;
      if (!(r8 === Function.prototype.call)) {
        r8 = Reflect.apply(r8, r9, [r3]);
      } else {
        r8 = Reflect.apply(r9, r3, []);
      }
      r3 = "[object ArrayBuffer]";
      if (!(r8 == r3)) {
        r3 = [];
      } else {
        r8 = r7.buffer;
        r7 = [];
        r7[0] = r8;
        r3 = r7;
      }
      r3 = Reflect.apply(r5, r6, [r4, r3]);
      r2 = void 0;
      return r2;
    }, env);
  }

  // F21816
  function make21816(env) {
    return H.capture(function fn21816() {
      const value = env[3];
      const get_terminate = value.terminate;
      Reflect.apply(get_terminate, value, []);
      return void 0;
    }, env);
  }

  // F21817
  function make21817(env) {
    return H.capture(function fn21817(arg1) {
      const value = env[3];
      const get_postMessage = value.postMessage;
      const value2 = [0];
      value2[1] = arg1;
      Reflect.apply(get_postMessage, value, [value2]);
      return void 0;
    }, env);
  }

  // F21818 · Deflate
  function make21818(env) {
    return H.capture(function Deflate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = arg2;
      r3 = r5;
      if (!(!(typeof r3 === "function"))) {
        r3 = {};
        r2 = r5;
      }
      r4 = H.thisArg(this);
      r4.ondata = r2;
      if (!(r3)) {
        r3 = {};
      }
      r2 = env;
      r4.o = r3;
      r3 = {l: 0, z: 0};
      r4.s = r3;
      r2 = r2[2];
      r3 = void 0;
      r6 = 98304;
      r7 = r3;
      r2 = Reflect.construct(r2, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      r4.b = r2;
      r2 = r4.o;
      r2 = r2.dictionary;
      if (r2) {
        r2 = r4.o;
        r3 = r2.dictionary;
        r2 = r3.subarray;
        r0 = -32768;
        r2 = Reflect.apply(r2, r3, [r0]);
        r5 = r4.b;
        r3 = r5.set;
        r3 = Reflect.apply(r3, r5, [r2]);
        r3 = r4.s;
        r4 = r4.s;
        r2 = r2.length;
        r4.w = r2;
        r3.z = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21819
  function make21819(env) {
    return H.capture(function fn21819(arg1, arg2) {
      const value = H.thisArg(this);
      const get_ondata = value.ondata;
      const value2 = env[42];
      const get_o = value.o;
      const get_s = value.s;
      const value3 = value2(arg1, get_o, 0, 0, get_s);
      Reflect.apply(get_ondata, value, [value3, arg2]);
      return void 0;
    }, env);
  }

  // F21820
  function make21820(env) {
    return H.capture(function fn21820(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.thisArg(this);
            r3 = env;
            r4 = r5.ondata;
            if (r4) { block = 111; continue; }
            r8 = r3[26];
            if (typeof r8 === "function") { block = 36; continue; }
            r12 = "Trying to call a non-function";
            r4 = H.invalid(r12);
          case 36:
            r6 = globalThis;
            r9 = H.globalValue("Error");
            r4 = r3[25];
            r12 = r4[5];
            r7 = void 0;
            r13 = r7;
            r4 = Reflect.construct(r9, [r12]);
            r4 = H.isObject(r4) ? r4 : r7;
            r0 = 5;
            r4.code = r0;
            r7 = H.globalValue("Error");
            r7 = r7.captureStackTrace;
            if (!r7) { block = 109; continue; }
            r7 = H.globalValue("Error");
            r6 = r7.captureStackTrace;
            r6 = Reflect.apply(r6, r7, [r4, r8]);
          case 109:
            throw r4;
          case 111:
            r4 = r5.s;
            r4 = r4.l;
            if (r4) { block = 733; continue; }
            r6 = arg1;
            r7 = r6.length;
            r4 = r5.s;
            r4 = r4.z;
            r7 = r7 + r4;
            r4 = r5.b;
            r4 = r4.length;
            if (r7 > r4) { block = 225; continue; }
            r9 = r5.b;
            r8 = r9.set;
            r4 = r5.s;
            r4 = r4.z;
            r4 = Reflect.apply(r8, r9, [r6, r4]);
            r8 = r5.s;
            r9 = r8.z;
            r4 = r6.length;
            r4 = r9 + r4;
            r8.z = r4;
            block = 562; continue;
          case 225:
            r4 = r5.b;
            r4 = r4.length;
            r0 = 2;
            r1 = r0 * r4;
            r0 = 32768;
            r1 = r1 - r0;
            if (!(r7 > r1)) { block = 333; continue; }
            r4 = r3[2];
            r1 = -32768;
            r12 = r7 & r1;
            r7 = void 0;
            r13 = r7;
            r4 = Reflect.construct(r4, [r12]);
            r4 = H.isObject(r4) ? r4 : r7;
            r8 = r4.set;
            r10 = r5.b;
            r9 = r10.subarray;
            r7 = r5.s;
            r7 = r7.z;
            r1 = 0;
            r7 = Reflect.apply(r9, r10, [r1, r7]);
            r7 = Reflect.apply(r8, r4, [r7]);
            r5.b = r4;
          case 333:
            r4 = r5.b;
            r7 = r4.length;
            r4 = r5.s;
            r4 = r4.z;
            r7 = r7 - r4;
            r10 = r5.b;
            r9 = r10.set;
            r4 = r6.subarray;
            r1 = 0;
            r8 = Reflect.apply(r4, r6, [r1, r7]);
            r4 = r5.s;
            r4 = r4.z;
            r4 = Reflect.apply(r9, r10, [r8, r4]);
            r8 = r5.s;
            r4 = r5.b;
            r4 = r4.length;
            r8.z = r4;
            r8 = r5.p;
            r4 = r5.b;
            r2 = false;
            r4 = Reflect.apply(r8, r5, [r4, r2]);
            r9 = r5.b;
            r8 = r9.set;
            r10 = r5.b;
            r4 = r10.subarray;
            r1 = -32768;
            r4 = Reflect.apply(r4, r10, [r1]);
            r4 = Reflect.apply(r8, r9, [r4]);
            r9 = r5.b;
            r8 = r9.set;
            r4 = r6.subarray;
            r4 = Reflect.apply(r4, r6, [r7]);
            r4 = Reflect.apply(r8, r9, [r4, r0]);
            r4 = r5.s;
            r6 = r6.length;
            r6 = r6 - r7;
            r1 = r6 + r0;
            r4.z = r1;
            r4 = r5.s;
            r1 = 32766;
            r4.i = r1;
            r4 = r5.s;
            r4.w = r0;
          case 562:
            r4 = arg2;
            r6 = r5.s;
            r0 = 1;
            r0 = r4 & r0;
            r6.l = r0;
            r6 = r5.s;
            r7 = r6.z;
            r6 = r5.s;
            r6 = r6.w;
            r0 = 8191;
            r6 = r6 + r0;
            if (r7 > r6) { block = 622; continue; }
            if (!r4) { block = 694; continue; }
          case 622:
            r8 = r5.p;
            r7 = r5.b;
            r6 = r4;
            if (r6) { block = 642; continue; }
            r6 = false;
          case 642:
            r6 = Reflect.apply(r8, r5, [r7, r6]);
            r7 = r5.s;
            r6 = r5.s;
            r6 = r6.i;
            r7.w = r6;
            r6 = r5.s;
            r7 = r6.i;
            r0 = 2;
            r0 = r7 - r0;
            r6.i = r0;
          case 694:
            if (!r4) { block = 729; continue; }
            r4 = {l: 1};
            r5.o = r4;
            r5.s = r4;
            r4 = r3[37];
            r5.b = r4;
          case 729:
            r2 = void 0;
            return r2;
          case 733:
            r6 = r3[26];
            if (typeof r6 === "function") { block = 755; continue; }
            r12 = "Trying to call a non-function";
            r4 = H.invalid(r12);
          case 755:
            r4 = globalThis;
            r7 = H.globalValue("Error");
            r3 = r3[25];
            r12 = r3[4];
            r5 = void 0;
            r13 = r5;
            r3 = Reflect.construct(r7, [r12]);
            r3 = H.isObject(r3) ? r3 : r5;
            r0 = 4;
            r3.code = r0;
            r5 = H.globalValue("Error");
            r5 = r5.captureStackTrace;
            if (!r5) { block = 828; continue; }
            r5 = H.globalValue("Error");
            r4 = r5.captureStackTrace;
            r4 = Reflect.apply(r4, r5, [r3, r6]);
          case 828:
            throw r3;
        }
      }
    }, env);
  }

  // F21821
  function make21821(env) {
    return H.capture(function fn21821(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = H.thisArg(this);
            r11 = env;
            r12 = r14.ondata;
            if (r12) { block = 111; continue; }
            r16 = r11[26];
            if (typeof r16 === "function") { block = 36; continue; }
            r19 = "Trying to call a non-function";
            r12 = H.invalid(r19);
          case 36:
            r13 = globalThis;
            r17 = H.globalValue("Error");
            r12 = r11[25];
            r19 = r12[5];
            r15 = void 0;
            r20 = r15;
            r12 = Reflect.construct(r17, [r19]);
            r12 = H.isObject(r12) ? r12 : r15;
            r4 = 5;
            r12.code = r4;
            r15 = H.globalValue("Error");
            r15 = r15.captureStackTrace;
            if (!r15) { block = 109; continue; }
            r15 = H.globalValue("Error");
            r13 = r15.captureStackTrace;
            r13 = Reflect.apply(r13, r15, [r12, r16]);
          case 109:
            throw r12;
          case 111:
            r12 = r14.s;
            r12 = r12.l;
            if (r12) { block = 487; continue; }
            r12 = arg1;
            r15 = r14.p;
            r13 = r14.b;
            r9 = false;
            r13 = Reflect.apply(r15, r14, [r13, r9]);
            r15 = r14.s;
            r13 = r14.s;
            r13 = r13.i;
            r15.w = r13;
            r13 = r14.s;
            r15 = r13.i;
            r1 = 2;
            r4 = r15 - r1;
            r13.i = r4;
            if (!r12) { block = 483; continue; }
            r12 = r11[2];
            r13 = void 0;
            r19 = 6;
            r20 = r13;
            r12 = Reflect.construct(r12, [r19]);
            r15 = H.isObject(r12) ? r12 : r13;
            r12 = r14.s;
            r12 = r12.r;
            r6 = 3;
            r4 = r12 >> r6;
            r7 = 0;
            r15[r7] = r4;
            r12 = r11[34];
            r13 = r14.s;
            r13 = r13.r;
            r3 = 7;
            r4 = r13 & r3;
            r13 = r11[37];
            if (typeof r12 === "function") { block = 293; continue; }
            r19 = "Trying to call a non-function";
            r12 = H.invalid(r19);
          case 293:
            r12 = r13.length;
            r16 = r11[23];
            if (typeof r16 === "function") { block = 320; continue; }
            r19 = "Trying to call a non-function";
            r16 = H.invalid(r19);
          case 320:
            r5 = 1;
            r4 = r4 + r5;
            r2 = r4 + r1;
            r4 = 8;
            r2 = r2 + r3;
            r2 = r2 / r4;
            r3 = r2 | 0;
            r15[r3] = r12;
            r0 = r3 + r5;
            r2 = r12 >> r4;
            r15[r0] = r2;
            r16 = r15[r3];
            r2 = 255;
            r8 = r16 ^ r2;
            r1 = r3 + r1;
            r15[r1] = r8;
            r16 = r15[r0];
            r0 = r16 ^ r2;
            r2 = r3 + r6;
            r15[r2] = r0;
            r10 = r7 < r12;
            r2 = 4;
            r0 = 0;
            if (!r10) { block = 432; continue; }
          case 408:
            r16 = r13[r0];
            r1 = r3 + r0;
            r1 = r1 + r2;
            r15[r1] = r16;
            r0 = r0 + r5;
            if (r0 < r12) { block = 408; continue; }
          case 432:
            r2 = r3 + r2;
            r16 = r2 + r12;
            r12 = r14.s;
            r12.r = r7;
            r13 = r14.ondata;
            r12 = r15.subarray;
            r4 = r16 * r4;
            r4 = r4 >> r6;
            r12 = Reflect.apply(r12, r15, [r7, r4]);
            r12 = Reflect.apply(r13, r14, [r12, r9]);
          case 483:
            r9 = void 0;
            return r9;
          case 487:
            r14 = r11[26];
            if (typeof r14 === "function") { block = 509; continue; }
            r19 = "Trying to call a non-function";
            r12 = H.invalid(r19);
          case 509:
            r12 = globalThis;
            r15 = H.globalValue("Error");
            r11 = r11[25];
            r19 = r11[4];
            r13 = void 0;
            r20 = r13;
            r11 = Reflect.construct(r15, [r19]);
            r11 = H.isObject(r11) ? r11 : r13;
            r4 = 4;
            r11.code = r4;
            r13 = H.globalValue("Error");
            r13 = r13.captureStackTrace;
            if (!r13) { block = 582; continue; }
            r13 = H.globalValue("Error");
            r12 = r13.captureStackTrace;
            r12 = Reflect.apply(r12, r13, [r11, r14]);
          case 582:
            throw r11;
        }
      }
    }, env);
  }

  // F21822 · AsyncDeflate
  function make21822(env) {
    return H.capture(function AsyncDeflate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = H.thisArg(this);
      r5 = env;
      r11 = arg1;
      r6 = arg2;
      r3 = r5[56];
      r7 = r5[48];
      r10 = [];
      r10[0] = r7;
      r7 = make31323(r5);
      r10[1] = r7;
      r8 = r5[68];
      r7 = r8.call;
      if (!(r7 === Function.prototype.call)) {
        r7 = Reflect.apply(r7, r8, [r4, r11, r6]);
      } else {
        r8 = r6;
        r6 = r11;
        if (!(!(typeof r6 === "function"))) {
          r6 = {};
          r8 = r11;
        }
        r4.ondata = r8;
        r7 = r6;
      }
      if (!(typeof r3 === "function")) {
        r16 = "Trying to call a non-function";
        r3 = H.invalid(r16);
      }
      r14 = make31324(r5);
      r3 = H.scope(env);
      r3[0] = r4;
      r1 = 0;
      r3[2] = r1;
      r8 = r5[46];
      r13 = 6;
      r15 = "var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}";
      r2 = void 0;
      r12 = make21814(r3);
      r17 = void 0;
      r16 = r10;
      r6 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
      r3[3] = r6;
      r5 = r6.postMessage;
      r5 = Reflect.apply(r5, r6, [r7]);
      r4.queuedSize = r1;
      r5 = make21815(r3);
      r4.push = r5;
      r5 = make21816(r3);
      r4.terminate = r5;
      r3 = make21817(r3);
      r4.flush = r3;
      return r2;
    }, env);
  }

  // F21823 · Inflate
  function make21823(env) {
    return H.capture(function Inflate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r5 = arg2;
      r4 = r6;
      if (!(!(typeof r4 === "function"))) {
        r4 = {};
        r5 = r6;
      }
      r3 = H.thisArg(this);
      r3.ondata = r5;
      r5 = r4;
      if (r5) {
        r5 = r4.dictionary;
      }
      if (r5) {
        r6 = r4.dictionary;
        r4 = r6.subarray;
        r0 = -32768;
        r5 = Reflect.apply(r4, r6, [r0]);
      }
      r7 = 0;
      if (r5) {
        r7 = r5.length;
      }
      r4 = env;
      r6 = {i: 0, b: null};
      r6.b = r7;
      r3.s = r6;
      r4 = r4[2];
      r7 = void 0;
      r8 = 32768;
      r9 = r7;
      r6 = Reflect.construct(r4, [r8]);
      r6 = H.isObject(r6) ? r6 : r7;
      r3.o = r6;
      r6 = void 0;
      r9 = r6;
      r8 = 0;
      r4 = Reflect.construct(r4, [r8]);
      r4 = H.isObject(r4) ? r4 : r6;
      r3.p = r4;
      if (r5) {
        r4 = r3.o;
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F21824
  function make21824(env) {
    return H.capture(function fn21824(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.thisArg(this);
      r2 = env;
      r3 = r4.ondata;
      if (!(r3)) {
        r7 = r2[26];
        if (!(typeof r7 === "function")) {
          r10 = "Trying to call a non-function";
          r3 = H.invalid(r10);
        }
        r5 = globalThis;
        r8 = H.globalValue("Error");
        r3 = r2[25];
        r10 = r3[5];
        r6 = void 0;
        r11 = r6;
        r3 = Reflect.construct(r8, [r10]);
        r3 = H.isObject(r3) ? r3 : r6;
        r0 = 5;
        r3.code = r0;
        r6 = H.globalValue("Error");
        r6 = r6.captureStackTrace;
        if (r6) {
          r6 = H.globalValue("Error");
          r5 = r6.captureStackTrace;
          r5 = Reflect.apply(r5, r6, [r3, r7]);
        }
        throw r3;
      }
      r3 = r4.d;
      if (!(r3)) {
        r7 = arg1;
        r3 = r4.p;
        r3 = r3.length;
        if (!(r3)) {
          r4.p = r7;
        } else {
          r3 = r7.length;
          if (r3) {
            r6 = r2[2];
            r3 = r4.p;
            r5 = r3.length;
            r3 = r7.length;
            r10 = r5 + r3;
            r5 = void 0;
            r11 = r5;
            r3 = Reflect.construct(r6, [r10]);
            r3 = H.isObject(r3) ? r3 : r5;
            r6 = r3.set;
            r5 = r4.p;
            r5 = Reflect.apply(r6, r3, [r5]);
            r6 = r3.set;
            r5 = r4.p;
            r5 = r5.length;
            r5 = Reflect.apply(r6, r3, [r7, r5]);
            r4.p = r3;
          }
        }
        r1 = void 0;
        return r1;
      }
      r5 = r2[26];
      if (!(typeof r5 === "function")) {
        r10 = "Trying to call a non-function";
        r3 = H.invalid(r10);
      }
      r3 = globalThis;
      r6 = H.globalValue("Error");
      r2 = r2[25];
      r10 = r2[4];
      r4 = void 0;
      r11 = r4;
      r2 = Reflect.construct(r6, [r10]);
      r2 = H.isObject(r2) ? r2 : r4;
      r0 = 4;
      r2.code = r0;
      r4 = H.globalValue("Error");
      r4 = r4.captureStackTrace;
      if (r4) {
        r4 = H.globalValue("Error");
        r3 = r4.captureStackTrace;
        r3 = Reflect.apply(r3, r4, [r2, r5]);
      }
      throw r2;
    }, env);
  }

  // F21825
  function make21825(env) {
    return H.capture(function fn21825(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.thisArg(this);
            r6 = arg1;
            r5 = r4.s;
            if (r6) { block = 15; continue; }
            r6 = false;
          case 15:
            r7 = env;
            r4.d = r6;
            r0 = +r6;
            r5.i = r0;
            r5 = r4.s;
            r11 = r5.b;
            r9 = r7[27];
            r8 = r4.p;
            r6 = r4.s;
            r5 = r4.o;
            r2 = void 0;
            r6 = Reflect.apply(r9, r2, [r8, r6, r5]);
            r10 = r4.ondata;
            r5 = r7[24];
            r8 = r4.s;
            r9 = r8.b;
            if (typeof r5 === "function") { block = 113; continue; }
            r14 = "Trying to call a non-function";
            r8 = H.invalid(r14);
          case 113:
            r3 = null;
            if (r11 == r3) { block = 125; continue; }
            r0 = 0;
            if (!(r11 < r0)) { block = 127; continue; }
          case 125:
            r11 = 0;
          case 127:
            if (r9 == r3) { block = 140; continue; }
            r8 = r6.length;
            if (!(r9 > r8)) { block = 145; continue; }
          case 140:
            r9 = r6.length;
          case 145:
            r7 = r7[2];
            r8 = r6.subarray;
            r14 = Reflect.apply(r8, r6, [r11, r9]);
            r11 = void 0;
            r15 = r11;
            r8 = Reflect.construct(r7, [r14]);
            r9 = r4.d;
            r8 = H.isObject(r8) ? r8 : r11;
            r8 = Reflect.apply(r10, r4, [r8, r9]);
            r14 = r6.buffer;
            r13 = r6.byteOffset;
            r8 = void 0;
            r15 = r8;
            r6 = Reflect.construct(r7, [r14, r13]);
            r6 = H.isObject(r6) ? r6 : r8;
            r4.o = r6;
            r6 = r4.s;
            r6 = r6.b;
            r0 = 262144;
            if (!(r6 > r0)) { block = 369; continue; }
            r9 = r4.o;
            r8 = r9.subarray;
            r6 = r4.s;
            r6 = r6.b;
            r0 = 32768;
            r1 = r6 - r0;
            r6 = r4.s;
            r6 = r6.b;
            r9 = Reflect.apply(r8, r9, [r1, r6]);
            r6 = r4.o;
            r6 = r6.length;
            r1 = 1048575;
            if (!(r6 > r1)) { block = 342; continue; }
            r8 = void 0;
            r14 = 524288;
            r15 = r8;
            r6 = Reflect.construct(r7, [r14]);
            r6 = H.isObject(r6) ? r6 : r8;
            r4.o = r6;
          case 342:
            r8 = r4.o;
            r6 = r8.set;
            r6 = Reflect.apply(r6, r8, [r9]);
            r6 = r4.s;
            r6.b = r0;
          case 369:
            r8 = r4.p;
            r6 = r4.s;
            r6 = r6.p;
            r0 = 8;
            r0 = r6 / r0;
            r0 = r0 | 0;
            if (typeof r5 === "function") { block = 414; continue; }
            r14 = "Trying to call a non-function";
            r5 = H.invalid(r14);
          case 414:
            r1 = 0;
            if (!(r0 < r1)) { block = 422; continue; }
            r0 = 0;
          case 422:
            r6 = r8.length;
            r5 = r8.subarray;
            r14 = Reflect.apply(r5, r8, [r0, r6]);
            r6 = void 0;
            r15 = r6;
            r5 = Reflect.construct(r7, [r14]);
            r5 = H.isObject(r5) ? r5 : r6;
            r4.p = r5;
            r4 = r4.s;
            r5 = r4.p;
            r0 = 7;
            r0 = r5 & r0;
            r4.p = r0;
            return r2;
        }
      }
    }, env);
  }

  // F21826
  function make21826(env) {
    return H.capture(function fn21826(arg1, arg2) {
      const value = H.thisArg(this);
      const get_e = value.e;
      Reflect.apply(get_e, value, [arg1]);
      const get_c = value.c;
      Reflect.apply(get_c, value, [arg2]);
      return void 0;
    }, env);
  }

  // F21827 · AsyncInflate
  function make21827(env) {
    return H.capture(function AsyncInflate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = H.thisArg(this);
      r5 = env;
      r11 = arg1;
      r6 = arg2;
      r3 = r5[56];
      r7 = r5[47];
      r10 = [];
      r10[0] = r7;
      r7 = make31325(r5);
      r10[1] = r7;
      r8 = r5[68];
      r7 = r8.call;
      if (!(r7 === Function.prototype.call)) {
        r7 = Reflect.apply(r7, r8, [r4, r11, r6]);
      } else {
        r8 = r6;
        r6 = r11;
        if (!(!(typeof r6 === "function"))) {
          r6 = {};
          r8 = r11;
        }
        r4.ondata = r8;
        r7 = r6;
      }
      if (!(typeof r3 === "function")) {
        r16 = "Trying to call a non-function";
        r3 = H.invalid(r16);
      }
      r14 = make31326(r5);
      r3 = H.scope(env);
      r3[0] = r4;
      r1 = 0;
      r3[2] = r1;
      r8 = r5[46];
      r13 = 7;
      r15 = "var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}";
      r2 = void 0;
      r12 = make21814(r3);
      r17 = void 0;
      r16 = r10;
      r6 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
      r3[3] = r6;
      r5 = r6.postMessage;
      r5 = Reflect.apply(r5, r6, [r7]);
      r4.queuedSize = r1;
      r5 = make21815(r3);
      r4.push = r5;
      r3 = make21816(r3);
      r4.terminate = r3;
      return r2;
    }, env);
  }

  // F21828 · Gzip
  function make21828(env) {
    return H.capture(function Gzip(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[40];
      if (!(typeof r3 === "function")) {
        r11 = "Trying to call a non-function";
        r3 = H.invalid(r11);
      }
      r5 = H.thisArg(this);
      r4 = arg1;
      r3 = arg2;
      r7 = H.scope(env);
      r0 = -1;
      r7[0] = r0;
      r6 = {p: null, d: null};
      r8 = make21808(r7);
      r6.p = r8;
      r7 = make21809(r7);
      r6.d = r7;
      r5.c = r6;
      r0 = 0;
      r5.l = r0;
      r0 = 1;
      r5.v = r0;
      r2 = r2[69];
      r6 = r2.call;
      if (!(r6 === Function.prototype.call)) {
        r6 = Reflect.apply(r6, r2, [r5, r4, r3]);
      } else {
        r2 = Reflect.apply(r2, r5, [r4, r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21829
  function make21829(env) {
    return H.capture(function fn21829(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = H.thisArg(this);
      r3 = arg1;
      r2 = arg2;
      r5 = r4.c;
      r1 = r5.p;
      r1 = Reflect.apply(r1, r5, [r3]);
      r5 = r4.l;
      r1 = r3.length;
      r1 = r5 + r1;
      r4.l = r1;
      r1 = env;
      r1 = r1[69];
      r1 = r1.prototype;
      r1 = r1.push;
      r5 = r1.call;
      if (!(r5 === Function.prototype.call)) {
        r5 = Reflect.apply(r5, r1, [r4, r3, r2]);
      } else {
        r1 = Reflect.apply(r1, r4, [r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21830
  function make21830(env) {
    return H.capture(function fn21830(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = H.thisArg(this);
            r7 = env;
            r15 = r7[42];
            r14 = r10.o;
            r13 = r10.v;
            if (!r13) { block = 88; continue; }
            r8 = r7[65];
            r9 = r10.o;
            if (typeof r8 === "function") { block = 52; continue; }
            r20 = "Trying to call a non-function";
            r8 = H.invalid(r20);
          case 52:
            r11 = r9.filename;
            r8 = 0;
            if (!r11) { block = 81; continue; }
            r9 = r9.filename;
            r9 = r9.length;
            r0 = 1;
            r8 = r9 + r0;
          case 81:
            r0 = 10;
            r13 = r0 + r8;
          case 88:
            r9 = arg2;
            r12 = r9;
            if (!r12) { block = 100; continue; }
            r12 = 8;
          case 100:
            r20 = arg1;
            r16 = r10.s;
            r5 = void 0;
            r21 = void 0;
            r19 = r14;
            r18 = r13;
            r17 = r12;
            r8 = Reflect.apply(r15, r21, [r20, r19, r18, r17, r16]);
            r11 = r10.v;
            if (!r11) { block = 158; continue; }
            r12 = r7[62];
            r11 = r10.o;
            r6 = Reflect.apply(r12, r5, [r8, r11]);
            r0 = 0;
            r10.v = r0;
          case 158:
            if (!r9) { block = 291; continue; }
            r12 = r7[60];
            r11 = r8.length;
            r1 = 8;
            r0 = r11 - r1;
            r13 = r10.c;
            r11 = r13.d;
            r11 = Reflect.apply(r11, r13, []);
            if (typeof r12 === "function") { block = 212; continue; }
            r20 = "Trying to call a non-function";
            r12 = H.invalid(r20);
          case 212:
            r2 = 1;
            if (!r11) { block = 233; continue; }
          case 218:
            r8[r0] = r11;
            r11 = r11 >>> r1;
            r0 = r0 + r2;
            if (r11) { block = 218; continue; }
          case 233:
            r11 = r7[60];
            r7 = r8.length;
            r0 = 4;
            r0 = r7 - r0;
            r7 = r10.l;
            if (typeof r11 === "function") { block = 273; continue; }
            r20 = "Trying to call a non-function";
            r11 = H.invalid(r20);
          case 273:
            if (!r7) { block = 291; continue; }
          case 276:
            r8[r0] = r7;
            r7 = r7 >>> r1;
            r0 = r0 + r2;
            if (r7) { block = 276; continue; }
          case 291:
            r7 = r10.ondata;
            r7 = Reflect.apply(r7, r10, [r8, r9]);
            return r5;
        }
      }
    }, env);
  }

  // F21831
  function make21831(env) {
    return H.capture(function fn21831(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = H.thisArg(this);
      r2 = arg1;
      r1 = env;
      r1 = r1[69];
      r1 = r1.prototype;
      r1 = r1.flush;
      r4 = r1.call;
      if (!(r4 === Function.prototype.call)) {
        r4 = Reflect.apply(r4, r1, [r3, r2]);
      } else {
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21832 · AsyncGzip
  function make21832(env) {
    return H.capture(function AsyncGzip(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = H.thisArg(this);
      r5 = env;
      r11 = arg1;
      r6 = arg2;
      r3 = r5[56];
      r7 = r5[48];
      r10 = [];
      r10[0] = r7;
      r7 = r5[49];
      r10[1] = r7;
      r7 = make31327(r5);
      r10[2] = r7;
      r8 = r5[68];
      r7 = r8.call;
      if (!(r7 === Function.prototype.call)) {
        r7 = Reflect.apply(r7, r8, [r4, r11, r6]);
      } else {
        r8 = r6;
        r6 = r11;
        if (!(!(typeof r6 === "function"))) {
          r6 = {};
          r8 = r11;
        }
        r4.ondata = r8;
        r7 = r6;
      }
      if (!(typeof r3 === "function")) {
        r16 = "Trying to call a non-function";
        r3 = H.invalid(r16);
      }
      r14 = make31328(r5);
      r3 = H.scope(env);
      r3[0] = r4;
      r1 = 0;
      r3[2] = r1;
      r8 = r5[46];
      r13 = 8;
      r15 = "var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}";
      r2 = void 0;
      r12 = make21814(r3);
      r17 = void 0;
      r16 = r10;
      r6 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
      r3[3] = r6;
      r5 = r6.postMessage;
      r5 = Reflect.apply(r5, r6, [r7]);
      r4.queuedSize = r1;
      r5 = make21815(r3);
      r4.push = r5;
      r5 = make21816(r3);
      r4.terminate = r5;
      r3 = make21817(r3);
      r4.flush = r3;
      return r2;
    }, env);
  }

  // F21833 · Gunzip
  function make21833(env) {
    return H.capture(function Gunzip(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = H.thisArg(this);
      r4 = arg1;
      r3 = arg2;
      r0 = 1;
      r5.v = r0;
      r0 = 0;
      r5.r = r0;
      r2 = env;
      r2 = r2[73];
      r6 = r2.call;
      if (!(r6 === Function.prototype.call)) {
        r6 = Reflect.apply(r6, r2, [r5, r4, r3]);
      } else {
        r2 = Reflect.apply(r2, r5, [r4, r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21834
  function make21834(env) {
    return H.capture(function fn21834(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = H.thisArg(this);
            r15 = env;
            r14 = arg1;
            r12 = arg2;
            r2 = 7;
            r3 = 8;
            r4 = 9;
            r1 = 0;
            r5 = 1;
            r9 = void 0;
            r6 = 3;
            r7 = 4;
          case 33:
            r11 = r15[73];
            r16 = r11.prototype;
            r17 = r16.e;
            r18 = r17.call;
            r16 = r14;
            if (r18 === Function.prototype.call) { block = 68; continue; }
            r18 = Reflect.apply(r18, r17, [r13, r16]);
            block = 73; continue;
          case 68:
            r17 = Reflect.apply(r17, r13, [r16]);
          case 73:
            r17 = r13.r;
            r16 = r16.length;
            r16 = r17 + r16;
            r13.r = r16;
            r16 = r13.v;
            if (!r16) { block = 241; continue; }
            r17 = r13.p;
            r16 = r17.subarray;
            r18 = r13.v;
            r0 = r18 - r5;
            r17 = Reflect.apply(r16, r17, [r0]);
            r16 = r17.length;
            r10 = r16 > r6;
            r0 = r7;
            if (!r10) { block = 157; continue; }
            r16 = r15[63];
            r0 = Reflect.apply(r16, r9, [r17]);
          case 157:
            r16 = r17.length;
            if (r0 > r16) { block = 213; continue; }
            r16 = r13.v;
            if (!(r16 > r5)) { block = 218; continue; }
            r16 = r13.onmember;
            if (!r16) { block = 218; continue; }
            r18 = r13.onmember;
            r19 = r13.r;
            r16 = r17.length;
            r16 = r19 - r16;
            r16 = Reflect.apply(r18, r13, [r16]);
            block = 218; continue;
          case 213:
            if (r12) { block = 218; continue; }
            return r9;
          case 218:
            r16 = r17.subarray;
            r16 = Reflect.apply(r16, r17, [r0]);
            r13.p = r16;
            r13.v = r1;
          case 241:
            r16 = r11.prototype;
            r16 = r16.c;
            r17 = r16.call;
            if (r17 === Function.prototype.call) { block = 268; continue; }
            r17 = Reflect.apply(r17, r16, [r13, r1]);
            block = 273; continue;
          case 268:
            r16 = Reflect.apply(r16, r13, [r1]);
          case 273:
            r16 = r13.s;
            r16 = r16.f;
            if (!r16) { block = 421; continue; }
            r16 = r13.s;
            r16 = r16.l;
            if (r16) { block = 421; continue; }
            r17 = r15[23];
            r16 = r13.s;
            r16 = r16.p;
            if (typeof r17 === "function") { block = 337; continue; }
            r21 = "Trying to call a non-function";
            r17 = H.invalid(r21);
          case 337:
            r16 = r16 + r2;
            r0 = r16 / r3;
            r0 = r0 | 0;
            r0 = r0 + r4;
            r13.v = r0;
            r16 = {i: 0};
            r13.s = r16;
            r16 = r15[2];
            r18 = void 0;
            r22 = r18;
            r21 = 0;
            r17 = Reflect.construct(r16, [r21]);
            r17 = H.isObject(r17) ? r17 : r18;
            r13.o = r17;
            r17 = void 0;
            r22 = r17;
            r16 = Reflect.construct(r16, [r21]);
            r14 = H.isObject(r16) ? r16 : r17;
            block = 33; continue;
          case 421:
            if (!r12) { block = 456; continue; }
            r11 = r11.prototype;
            r11 = r11.c;
            r14 = r11.call;
            if (r14 === Function.prototype.call) { block = 451; continue; }
            r14 = Reflect.apply(r14, r11, [r13, r12]);
            block = 456; continue;
          case 451:
            r11 = Reflect.apply(r11, r13, [r12]);
          case 456:
            return r9;
        }
      }
    }, env);
  }

  // F21835 · AsyncGunzip
  function make21835(env) {
    return H.capture(function AsyncGunzip(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r4 = H.thisArg(this);
      r5 = env;
      r3 = H.scope(env);
      r12 = arg1;
      r8 = arg2;
      r3[0] = r4;
      r6 = r5[56];
      r7 = r5[47];
      r10 = [];
      r10[0] = r7;
      r7 = r5[50];
      r10[1] = r7;
      r7 = make31329(r5);
      r10[2] = r7;
      r9 = r5[68];
      r7 = r9.call;
      if (!(r7 === Function.prototype.call)) {
        r7 = Reflect.apply(r7, r9, [r4, r12, r8]);
      } else {
        r9 = r8;
        r8 = r12;
        if (!(!(typeof r8 === "function"))) {
          r8 = {};
          r9 = r12;
        }
        r4.ondata = r9;
        r7 = r8;
      }
      if (!(typeof r6 === "function")) {
        r17 = "Trying to call a non-function";
        r6 = H.invalid(r17);
      }
      r15 = make31330(r5);
      r6 = make31331(r3);
      r3 = H.scope(env);
      r3[0] = r4;
      r3[1] = r6;
      r1 = 0;
      r3[2] = r1;
      r8 = r5[46];
      r14 = 9;
      r16 = "var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}";
      r2 = void 0;
      r13 = make21814(r3);
      r18 = void 0;
      r17 = r10;
      r6 = Reflect.apply(r8, r18, [r17, r16, r15, r14, r13]);
      r3[3] = r6;
      r5 = r6.postMessage;
      r5 = Reflect.apply(r5, r6, [r7]);
      r4.queuedSize = r1;
      r5 = make21815(r3);
      r4.push = r5;
      r3 = make21816(r3);
      r4.terminate = r3;
      return r2;
    }, env);
  }

  // F21836 · Zlib
  function make21836(env) {
    return H.capture(function Zlib(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = r3[41];
      if (!(typeof r4 === "function")) {
        r12 = "Trying to call a non-function";
        r4 = H.invalid(r12);
      }
      r6 = H.thisArg(this);
      r5 = arg1;
      r4 = arg2;
      r8 = H.scope(null);
      r1 = 1;
      r8[0] = r1;
      r0 = 0;
      r8[1] = r0;
      r7 = {p: null, d: null};
      r9 = make21810(r8);
      r7.p = r9;
      r8 = make21811(r8);
      r7.d = r8;
      r6.c = r7;
      r6.v = r1;
      r3 = r3[69];
      r7 = r3.call;
      if (!(r7 === Function.prototype.call)) {
        r7 = Reflect.apply(r7, r3, [r6, r5, r4]);
      } else {
        r3 = Reflect.apply(r3, r6, [r5, r4]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F21837
  function make21837(env) {
    return H.capture(function fn21837(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = H.thisArg(this);
      r3 = arg1;
      r2 = arg2;
      r5 = r4.c;
      r1 = r5.p;
      r1 = Reflect.apply(r1, r5, [r3]);
      r1 = env;
      r1 = r1[69];
      r1 = r1.prototype;
      r1 = r1.push;
      r5 = r1.call;
      if (!(r5 === Function.prototype.call)) {
        r5 = Reflect.apply(r5, r1, [r4, r3, r2]);
      } else {
        r1 = Reflect.apply(r1, r4, [r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21838
  function make21838(env) {
    return H.capture(function fn21838(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = H.thisArg(this);
            r7 = env;
            r15 = r7[42];
            r14 = r10.o;
            r13 = r10.v;
            if (!r13) { block = 48; continue; }
            r8 = r10.o;
            r8 = r8.dictionary;
            r1 = 2;
            if (!r8) { block = 45; continue; }
            r1 = 6;
          case 45:
            r13 = r1;
          case 48:
            r9 = arg2;
            r12 = r9;
            if (!r12) { block = 60; continue; }
            r12 = 4;
          case 60:
            r20 = arg1;
            r16 = r10.s;
            r5 = void 0;
            r21 = void 0;
            r19 = r14;
            r18 = r13;
            r17 = r12;
            r8 = Reflect.apply(r15, r21, [r20, r19, r18, r17, r16]);
            r11 = r10.v;
            if (!r11) { block = 118; continue; }
            r12 = r7[66];
            r11 = r10.o;
            r6 = Reflect.apply(r12, r5, [r8, r11]);
            r1 = 0;
            r10.v = r1;
          case 118:
            if (!r9) { block = 193; continue; }
            r11 = r7[60];
            r7 = r8.length;
            r1 = 4;
            r0 = r7 - r1;
            r12 = r10.c;
            r7 = r12.d;
            r7 = Reflect.apply(r7, r12, []);
            if (typeof r11 === "function") { block = 169; continue; }
            r20 = "Trying to call a non-function";
            r11 = H.invalid(r20);
          case 169:
            r2 = 8;
            r1 = 1;
            if (!r7) { block = 193; continue; }
          case 178:
            r8[r0] = r7;
            r7 = r7 >>> r2;
            r0 = r0 + r1;
            if (r7) { block = 178; continue; }
          case 193:
            r7 = r10.ondata;
            r7 = Reflect.apply(r7, r10, [r8, r9]);
            return r5;
        }
      }
    }, env);
  }

  // F21839
  function make21839(env) {
    return H.capture(function fn21839(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = H.thisArg(this);
      r2 = arg1;
      r1 = env;
      r1 = r1[69];
      r1 = r1.prototype;
      r1 = r1.flush;
      r4 = r1.call;
      if (!(r4 === Function.prototype.call)) {
        r4 = Reflect.apply(r4, r1, [r3, r2]);
      } else {
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21840 · AsyncZlib
  function make21840(env) {
    return H.capture(function AsyncZlib(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = H.thisArg(this);
      r5 = env;
      r11 = arg1;
      r6 = arg2;
      r3 = r5[56];
      r7 = r5[48];
      r10 = [];
      r10[0] = r7;
      r7 = r5[51];
      r10[1] = r7;
      r7 = make31332(r5);
      r10[2] = r7;
      r8 = r5[68];
      r7 = r8.call;
      if (!(r7 === Function.prototype.call)) {
        r7 = Reflect.apply(r7, r8, [r4, r11, r6]);
      } else {
        r8 = r6;
        r6 = r11;
        if (!(!(typeof r6 === "function"))) {
          r6 = {};
          r8 = r11;
        }
        r4.ondata = r8;
        r7 = r6;
      }
      if (!(typeof r3 === "function")) {
        r16 = "Trying to call a non-function";
        r3 = H.invalid(r16);
      }
      r14 = make31333(r5);
      r3 = H.scope(env);
      r3[0] = r4;
      r1 = 0;
      r3[2] = r1;
      r8 = r5[46];
      r13 = 10;
      r15 = "var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}";
      r2 = void 0;
      r12 = make21814(r3);
      r17 = void 0;
      r16 = r10;
      r6 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
      r3[3] = r6;
      r5 = r6.postMessage;
      r5 = Reflect.apply(r5, r6, [r7]);
      r4.queuedSize = r1;
      r5 = make21815(r3);
      r4.push = r5;
      r5 = make21816(r3);
      r4.terminate = r5;
      r3 = make21817(r3);
      r4.flush = r3;
      return r2;
    }, env);
  }

  // F21841 · Unzlib
  function make21841(env) {
    return H.capture(function Unzlib(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = H.thisArg(this);
      r4 = arg1;
      r6 = arg2;
      r5 = env;
      r5 = r5[73];
      r7 = r5.call;
      if (!(r7 === Function.prototype.call)) {
        r7 = Reflect.apply(r7, r5, [r3, r4, r6]);
      } else {
        r5 = Reflect.apply(r5, r3, [r4, r6]);
      }
      r1 = 1;
      r0 = r1;
      if (r4) {
        r4 = r4.dictionary;
        r0 = r1;
        if (r4) {
          r0 = 2;
        }
      }
      r3.v = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F21842
  function make21842(env) {
    return H.capture(function fn21842(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = H.thisArg(this);
            r3 = env;
            r7 = arg1;
            r4 = r3[73];
            r5 = r4.prototype;
            r5 = r5.e;
            r8 = r5.call;
            if (r8 === Function.prototype.call) { block = 40; continue; }
            r8 = Reflect.apply(r8, r5, [r6, r7]);
            block = 45; continue;
          case 40:
            r5 = Reflect.apply(r5, r6, [r7]);
          case 45:
            r5 = arg2;
            r7 = r6.v;
            if (!r7) { block = 144; continue; }
            r7 = r6.p;
            r7 = r7.length;
            r0 = 6;
            if (!(r7 < r0)) { block = 82; continue; }
            if (r5) { block = 82; continue; }
            r2 = void 0;
            return r2;
          case 82:
            r8 = r6.p;
            r7 = r8.subarray;
            r10 = r3[67];
            r9 = r6.p;
            r11 = r6.v;
            r0 = 1;
            r0 = r11 - r0;
            r2 = void 0;
            r0 = Reflect.apply(r10, r2, [r9, r0]);
            r7 = Reflect.apply(r7, r8, [r0]);
            r6.p = r7;
            r0 = 0;
            r6.v = r0;
          case 144:
            if (!r5) { block = 197; continue; }
            r7 = r6.p;
            r7 = r7.length;
            r0 = 4;
            if (r7 < r0) { block = 233; continue; }
            r8 = r6.p;
            r7 = r8.subarray;
            r1 = -4;
            r0 = 0;
            r7 = Reflect.apply(r7, r8, [r0, r1]);
            r6.p = r7;
          case 197:
            r4 = r4.prototype;
            r4 = r4.c;
            r7 = r4.call;
            if (r7 === Function.prototype.call) { block = 224; continue; }
            r7 = Reflect.apply(r7, r4, [r6, r5]);
            block = 229; continue;
          case 224:
            r4 = Reflect.apply(r4, r6, [r5]);
          case 229:
            r2 = void 0;
            return r2;
          case 233:
            r6 = r3[26];
            if (typeof r6 === "function") { block = 255; continue; }
            r13 = "Trying to call a non-function";
            r3 = H.invalid(r13);
          case 255:
            r4 = globalThis;
            r7 = H.globalValue("Error");
            r5 = void 0;
            r13 = "invalid zlib data";
            r14 = r5;
            r3 = Reflect.construct(r7, [r13]);
            r3 = H.isObject(r3) ? r3 : r5;
            r0 = 6;
            r3.code = r0;
            r5 = H.globalValue("Error");
            r5 = r5.captureStackTrace;
            if (!r5) { block = 326; continue; }
            r5 = H.globalValue("Error");
            r4 = r5.captureStackTrace;
            r4 = Reflect.apply(r4, r5, [r3, r6]);
          case 326:
            throw r3;
        }
      }
    }, env);
  }

  // F21843 · AsyncUnzlib
  function make21843(env) {
    return H.capture(function AsyncUnzlib(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = H.thisArg(this);
      r5 = env;
      r11 = arg1;
      r6 = arg2;
      r3 = r5[56];
      r7 = r5[47];
      r10 = [];
      r10[0] = r7;
      r7 = r5[52];
      r10[1] = r7;
      r7 = make31334(r5);
      r10[2] = r7;
      r8 = r5[68];
      r7 = r8.call;
      if (!(r7 === Function.prototype.call)) {
        r7 = Reflect.apply(r7, r8, [r4, r11, r6]);
      } else {
        r8 = r6;
        r6 = r11;
        if (!(!(typeof r6 === "function"))) {
          r6 = {};
          r8 = r11;
        }
        r4.ondata = r8;
        r7 = r6;
      }
      if (!(typeof r3 === "function")) {
        r16 = "Trying to call a non-function";
        r3 = H.invalid(r16);
      }
      r14 = make31335(r5);
      r3 = H.scope(env);
      r3[0] = r4;
      r1 = 0;
      r3[2] = r1;
      r8 = r5[46];
      r13 = 11;
      r15 = "var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}";
      r2 = void 0;
      r12 = make21814(r3);
      r17 = void 0;
      r16 = r10;
      r6 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
      r3[3] = r6;
      r5 = r6.postMessage;
      r5 = Reflect.apply(r5, r6, [r7]);
      r4.queuedSize = r1;
      r5 = make21815(r3);
      r4.push = r5;
      r3 = make21816(r3);
      r4.terminate = r3;
      return r2;
    }, env);
  }

  // F21844 · Decompress
  function make21844(env) {
    return H.capture(function Decompress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.thisArg(this);
      r1 = env;
      r7 = arg1;
      r4 = arg2;
      r5 = r1[68];
      r3 = r5.call;
      if (!(r3 === Function.prototype.call)) {
        r3 = Reflect.apply(r3, r5, [r2, r7, r4]);
      } else {
        r5 = r4;
        r4 = r7;
        if (!(!(typeof r4 === "function"))) {
          r4 = {};
          r5 = r7;
        }
        r2.ondata = r5;
        r3 = r4;
      }
      if (!(r3)) {
        r3 = {};
      }
      r2.o = r3;
      r3 = r1[79];
      r2.G = r3;
      r3 = r1[73];
      r2.I = r3;
      r1 = r1[85];
      r2.Z = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21845
  function make21845(env) {
    return H.capture(function fn21845() {
      const value = H.thisArg(this);
      const scope = H.scope(env);
      scope[0] = value;
      const get_s = value.s;
      get_s.ondata = make31336(scope);
      return void 0;
    }, env);
  }

  // F21846
  function make21846(env) {
    return H.capture(function fn21846(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.thisArg(this);
            r6 = env;
            r7 = r5.ondata;
            if (r7) { block = 111; continue; }
            r10 = r6[26];
            if (typeof r10 === "function") { block = 36; continue; }
            r13 = "Trying to call a non-function";
            r7 = H.invalid(r13);
          case 36:
            r8 = globalThis;
            r11 = H.globalValue("Error");
            r7 = r6[25];
            r13 = r7[5];
            r9 = void 0;
            r14 = r9;
            r7 = Reflect.construct(r11, [r13]);
            r7 = H.isObject(r7) ? r7 : r9;
            r0 = 5;
            r7.code = r0;
            r9 = H.globalValue("Error");
            r9 = r9.captureStackTrace;
            if (!r9) { block = 109; continue; }
            r9 = H.globalValue("Error");
            r8 = r9.captureStackTrace;
            r8 = Reflect.apply(r8, r9, [r7, r10]);
          case 109:
            throw r7;
          case 111:
            r8 = arg1;
            r7 = arg2;
            r9 = r5.s;
            if (r9) { block = 536; continue; }
            r9 = r5.p;
            if (!r9) { block = 151; continue; }
            r9 = r5.p;
            r9 = r9.length;
            if (r9) { block = 159; continue; }
          case 151:
            r5.p = r8;
            block = 242; continue;
          case 159:
            r10 = r6[2];
            r6 = r5.p;
            r9 = r6.length;
            r6 = r8.length;
            r13 = r9 + r6;
            r9 = void 0;
            r14 = r9;
            r6 = Reflect.construct(r10, [r13]);
            r6 = H.isObject(r6) ? r6 : r9;
            r10 = r6.set;
            r9 = r5.p;
            r9 = Reflect.apply(r10, r6, [r9]);
            r10 = r6.set;
            r9 = r5.p;
            r9 = r9.length;
            r9 = Reflect.apply(r10, r6, [r8, r9]);
            r5.p = r6;
          case 242:
            r6 = r5.p;
            r6 = r6.length;
            r0 = 2;
            if (r6 > r0) { block = 266; continue; }
            if (!r7) { block = 552; continue; }
          case 266:
            r6 = r5.p;
            r6 = r6[0];
            r2 = 31;
            if (!(r6 == r2)) { block = 320; continue; }
            r6 = r5.p;
            r6 = r6[1];
            r0 = 139;
            if (!(r6 == r0)) { block = 320; continue; }
            r6 = r5.p;
            r6 = r6[2];
            r0 = 8;
            if (r6 == r0) { block = 461; continue; }
          case 320:
            r6 = r5.p;
            r6 = r6[0];
            r0 = 15;
            r1 = r6 & r0;
            r0 = 8;
            if (!(r1 === r0)) { block = 432; continue; }
            r6 = r5.p;
            r6 = r6[0];
            r1 = 4;
            r3 = r6 >> r1;
            r1 = 7;
            if (r1 < r3) { block = 432; continue; }
            r6 = r5.p;
            r6 = r6[0];
            r0 = r6 << r0;
            r6 = r5.p;
            r6 = r6[1];
            r0 = r0 | r6;
            r0 = r0 % r2;
            if (r0) { block = 432; continue; }
            r10 = r5.Z;
            r13 = r5.o;
            r9 = void 0;
            r14 = r9;
            r6 = Reflect.construct(r10, [r13]);
            r6 = H.isObject(r6) ? r6 : r9;
            block = 459; continue;
          case 432:
            r11 = r5.I;
            r13 = r5.o;
            r10 = void 0;
            r14 = r10;
            r9 = Reflect.construct(r11, [r13]);
            r6 = H.isObject(r9) ? r9 : r10;
          case 459:
            block = 488; continue;
          case 461:
            r11 = r5.G;
            r13 = r5.o;
            r10 = void 0;
            r14 = r10;
            r9 = Reflect.construct(r11, [r13]);
            r6 = H.isObject(r9) ? r9 : r10;
          case 488:
            r5.s = r6;
            r6 = r5.i;
            r6 = Reflect.apply(r6, r5, []);
            r10 = r5.s;
            r9 = r10.push;
            r6 = r5.p;
            r6 = Reflect.apply(r9, r10, [r6, r7]);
            r4 = null;
            r5.p = r4;
            block = 552; continue;
          case 536:
            r6 = r5.s;
            r5 = r6.push;
            r5 = Reflect.apply(r5, r6, [r8, r7]);
          case 552:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F21847 · AsyncDecompress
  function make21847(env) {
    return H.capture(function AsyncDecompress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = H.thisArg(this);
      r2 = env;
      r6 = arg1;
      r5 = arg2;
      r4 = r2[89];
      r7 = r4.call;
      if (!(r7 === Function.prototype.call)) {
        r7 = Reflect.apply(r7, r4, [r3, r6, r5]);
      } else {
        r4 = Reflect.apply(r4, r3, [r6, r5]);
      }
      r0 = 0;
      r3.queuedSize = r0;
      r4 = r2[80];
      r3.G = r4;
      r4 = r2[74];
      r3.I = r4;
      r2 = r2[86];
      r3.Z = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21848
  function make21848(env) {
    return H.capture(function fn21848() {
      const value = H.thisArg(this);
      const scope = H.scope(env);
      scope[0] = value;
      const get_s = value.s;
      get_s.ondata = make31337(scope);
      const get_s2 = value.s;
      get_s2.ondrain = make31338(scope);
      return void 0;
    }, env);
  }

  // F21849
  function make21849(env) {
    return H.capture(function fn21849(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = H.thisArg(this);
      r3 = arg1;
      r2 = arg2;
      r5 = r4.queuedSize;
      r1 = r3.length;
      r1 = r5 + r1;
      r4.queuedSize = r1;
      r1 = env;
      r1 = r1[89];
      r1 = r1.prototype;
      r1 = r1.push;
      r5 = r1.call;
      if (!(r5 === Function.prototype.call)) {
        r5 = Reflect.apply(r5, r1, [r4, r3, r2]);
      } else {
        r1 = Reflect.apply(r1, r4, [r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21850 · DecodeUTF8
  function make21850(env) {
    return H.capture(function DecodeUTF8(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = H.thisArg(this);
      r1 = env;
      r3 = arg1;
      r2.ondata = r3;
      r0 = r1[93];
      if (!(r0)) {
        r1 = r1[37];
        r2.p = r1;
      } else {
        r1 = globalThis;
        r1 = H.globalValue("TextDecoder");
        r3 = void 0;
        r4 = r3;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r3;
        r2.t = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21851
  function make21851(env) {
    return H.capture(function fn21851(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.thisArg(this);
            r4 = env;
            r6 = r5.ondata;
            if (r6) { block = 111; continue; }
            r9 = r4[26];
            if (typeof r9 === "function") { block = 36; continue; }
            r13 = "Trying to call a non-function";
            r6 = H.invalid(r13);
          case 36:
            r7 = globalThis;
            r10 = H.globalValue("Error");
            r6 = r4[25];
            r13 = r6[5];
            r8 = void 0;
            r14 = r8;
            r6 = Reflect.construct(r10, [r13]);
            r6 = H.isObject(r6) ? r6 : r8;
            r0 = 5;
            r6.code = r0;
            r8 = H.globalValue("Error");
            r8 = r8.captureStackTrace;
            if (!r8) { block = 109; continue; }
            r8 = H.globalValue("Error");
            r7 = r8.captureStackTrace;
            r7 = Reflect.apply(r7, r8, [r6, r9]);
          case 109:
            throw r6;
          case 111:
            r10 = arg1;
            r6 = arg2;
            r1 = !r6;
            r1 = !r1;
            r6 = r5.t;
            if (r6) { block = 477; continue; }
            r6 = r5.p;
            if (r6) { block = 240; continue; }
            r9 = r4[26];
            if (typeof r9 === "function") { block = 165; continue; }
            r13 = "Trying to call a non-function";
            r6 = H.invalid(r13);
          case 165:
            r7 = globalThis;
            r11 = H.globalValue("Error");
            r6 = r4[25];
            r13 = r6[4];
            r8 = void 0;
            r14 = r8;
            r6 = Reflect.construct(r11, [r13]);
            r6 = H.isObject(r6) ? r6 : r8;
            r0 = 4;
            r6.code = r0;
            r8 = H.globalValue("Error");
            r8 = r8.captureStackTrace;
            if (!r8) { block = 238; continue; }
            r8 = H.globalValue("Error");
            r7 = r8.captureStackTrace;
            r7 = Reflect.apply(r7, r8, [r6, r9]);
          case 238:
            throw r6;
          case 240:
            r8 = r4[2];
            r6 = r5.p;
            r7 = r6.length;
            r6 = r10.length;
            r13 = r7 + r6;
            r7 = void 0;
            r14 = r7;
            r6 = Reflect.construct(r8, [r13]);
            r7 = H.isObject(r6) ? r6 : r7;
            r8 = r7.set;
            r6 = r5.p;
            r6 = Reflect.apply(r8, r7, [r6]);
            r8 = r7.set;
            r6 = r5.p;
            r6 = r6.length;
            r6 = Reflect.apply(r8, r7, [r10, r6]);
            r6 = r4[94];
            r2 = void 0;
            r6 = Reflect.apply(r6, r2, [r7]);
            r7 = r6.s;
            r6 = r6.r;
            if (r1) { block = 350; continue; }
            r5.p = r6;
            block = 366; continue;
          case 350:
            r6 = r6.length;
            if (r6) { block = 380; continue; }
            r3 = null;
            r5.p = r3;
          case 366:
            r6 = r5.ondata;
            r6 = Reflect.apply(r6, r5, [r7, r1]);
            return r2;
          case 380:
            r9 = r4[26];
            if (typeof r9 === "function") { block = 402; continue; }
            r13 = "Trying to call a non-function";
            r6 = H.invalid(r13);
          case 402:
            r7 = globalThis;
            r11 = H.globalValue("Error");
            r6 = r4[25];
            r13 = r6[8];
            r8 = void 0;
            r14 = r8;
            r6 = Reflect.construct(r11, [r13]);
            r6 = H.isObject(r6) ? r6 : r8;
            r0 = 8;
            r6.code = r0;
            r8 = H.globalValue("Error");
            r8 = r8.captureStackTrace;
            if (!r8) { block = 475; continue; }
            r8 = H.globalValue("Error");
            r7 = r8.captureStackTrace;
            r7 = Reflect.apply(r7, r8, [r6, r9]);
          case 475:
            throw r6;
          case 477:
            r7 = r5.ondata;
            r9 = r5.t;
            r8 = r9.decode;
            r6 = {stream: true};
            r6 = Reflect.apply(r8, r9, [r10, r6]);
            r6 = Reflect.apply(r7, r5, [r6, r1]);
            if (!r1) { block = 550; continue; }
            r7 = r5.t;
            r6 = r7.decode;
            r6 = Reflect.apply(r6, r7, []);
            r6 = r6.length;
            if (r6) { block = 554; continue; }
            r1 = null;
            r5.t = r1;
          case 550:
            r1 = void 0;
            return r1;
          case 554:
            r7 = r4[26];
            if (typeof r7 === "function") { block = 576; continue; }
            r13 = "Trying to call a non-function";
            r5 = H.invalid(r13);
          case 576:
            r5 = globalThis;
            r8 = H.globalValue("Error");
            r4 = r4[25];
            r13 = r4[8];
            r6 = void 0;
            r14 = r6;
            r4 = Reflect.construct(r8, [r13]);
            r4 = H.isObject(r4) ? r4 : r6;
            r0 = 8;
            r4.code = r0;
            r6 = H.globalValue("Error");
            r6 = r6.captureStackTrace;
            if (!r6) { block = 649; continue; }
            r6 = H.globalValue("Error");
            r5 = r6.captureStackTrace;
            r5 = Reflect.apply(r5, r6, [r4, r7]);
          case 649:
            throw r4;
        }
      }
    }, env);
  }

  // F21852 · EncodeUTF8
  function make21852(env) {
    return H.capture(function EncodeUTF8(arg1) {
      const value = H.thisArg(this);
      value.ondata = arg1;
      value.p = "";
      return void 0;
    }, env);
  }

  // F21853
  function make21853(env) {
    return H.capture(function fn21853(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = H.thisArg(this);
      r4 = env;
      r5 = r8.ondata;
      if (!(r5)) {
        r9 = r4[26];
        if (!(typeof r9 === "function")) {
          r13 = "Trying to call a non-function";
          r5 = H.invalid(r13);
        }
        r6 = globalThis;
        r10 = H.globalValue("Error");
        r5 = r4[25];
        r13 = r5[5];
        r7 = void 0;
        r14 = r7;
        r5 = Reflect.construct(r10, [r13]);
        r5 = H.isObject(r5) ? r5 : r7;
        r0 = 5;
        r5.code = r0;
        r7 = H.globalValue("Error");
        r7 = r7.captureStackTrace;
        if (r7) {
          r7 = H.globalValue("Error");
          r6 = r7.captureStackTrace;
          r6 = Reflect.apply(r6, r7, [r5, r9]);
        }
        throw r5;
      }
      r5 = r8.d;
      if (!(r5)) {
        r6 = arg1;
        r7 = arg2;
        r5 = r8.p;
        r6 = r5 + r6;
        r9 = r6;
        if (r6) {
          r9 = r6;
          if (!(r7)) {
            r5 = r6.length;
            r10 = r6.charCodeAt;
            r11 = r6.length;
            r0 = 1;
            r0 = r11 - r0;
            r10 = Reflect.apply(r10, r6, [r0]);
            r0 = 64512;
            r1 = r10 & r0;
            r0 = 55296;
            r2 = r1 === r0;
            r1 = r5 - r2;
            r5 = r6.slice;
            r5 = Reflect.apply(r5, r6, [r1]);
            r8.p = r5;
            r5 = r6.slice;
            r0 = 0;
            r9 = Reflect.apply(r5, r6, [r0, r1]);
          }
        }
        r6 = r8.ondata;
        r5 = r4[95];
        r2 = void 0;
        r5 = Reflect.apply(r5, r2, [r9]);
        if (!(r7)) {
          r7 = false;
        }
        r8.d = r7;
        r5 = Reflect.apply(r6, r8, [r5, r7]);
        return r2;
      }
      r7 = r4[26];
      if (!(typeof r7 === "function")) {
        r13 = "Trying to call a non-function";
        r5 = H.invalid(r13);
      }
      r5 = globalThis;
      r8 = H.globalValue("Error");
      r4 = r4[25];
      r13 = r4[4];
      r6 = void 0;
      r14 = r6;
      r4 = Reflect.construct(r8, [r13]);
      r4 = H.isObject(r4) ? r4 : r6;
      r0 = 4;
      r4.code = r0;
      r6 = H.globalValue("Error");
      r6 = r6.captureStackTrace;
      if (r6) {
        r6 = H.globalValue("Error");
        r5 = r6.captureStackTrace;
        r5 = Reflect.apply(r5, r6, [r4, r7]);
      }
      throw r4;
    }, env);
  }

  // F21854 · ZipPassThrough
  function make21854(env) {
    return H.capture(function ZipPassThrough(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.thisArg(this);
      r3 = arg1;
      r2.filename = r3;
      r3 = env;
      r3 = r3[40];
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r4 = H.scope(env);
      r0 = -1;
      r4[0] = r0;
      r3 = {p: null, d: null};
      r5 = make21808(r4);
      r3.p = r5;
      r4 = make21809(r4);
      r3.d = r4;
      r2.c = r3;
      r0 = 0;
      r2.size = r0;
      r2.compression = r0;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21855
  function make21855(env) {
    return H.capture(function fn21855(arg1, arg2) {
      const value = H.thisArg(this);
      const get_ondata = value.ondata;
      Reflect.apply(get_ondata, value, [null, arg1, arg2]);
      return void 0;
    }, env);
  }

  // F21856
  function make21856(env) {
    return H.capture(function fn21856(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = H.thisArg(this);
      r2 = r5.ondata;
      if (!(r2)) {
        r2 = env;
        r6 = r2[26];
        if (!(typeof r6 === "function")) {
          r9 = "Trying to call a non-function";
          r3 = H.invalid(r9);
        }
        r3 = globalThis;
        r7 = H.globalValue("Error");
        r2 = r2[25];
        r9 = r2[5];
        r4 = void 0;
        r10 = r4;
        r2 = Reflect.construct(r7, [r9]);
        r2 = H.isObject(r2) ? r2 : r4;
        r0 = 5;
        r2.code = r0;
        r4 = H.globalValue("Error");
        r4 = r4.captureStackTrace;
        if (r4) {
          r4 = H.globalValue("Error");
          r3 = r4.captureStackTrace;
          r3 = Reflect.apply(r3, r4, [r2, r6]);
        }
        throw r2;
      }
      r4 = arg1;
      r3 = arg2;
      r6 = r5.c;
      r2 = r6.p;
      r2 = Reflect.apply(r2, r6, [r4]);
      r6 = r5.size;
      r2 = r4.length;
      r2 = r6 + r2;
      r5.size = r2;
      if (r3) {
        r6 = r5.c;
        r2 = r6.d;
        r2 = Reflect.apply(r2, r6, []);
        r5.crc = r2;
      }
      r2 = r5.process;
      if (!(r3)) {
        r3 = false;
      }
      r2 = Reflect.apply(r2, r5, [r4, r3]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21857 · ZipDeflate
  function make21857(env) {
    return H.capture(function ZipDeflate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = H.thisArg(this);
      r8 = H.scope(null);
      r6 = arg2;
      r8[0] = r5;
      if (!(r6)) {
        r6 = {};
      }
      r7 = env;
      r10 = arg1;
      r9 = r7[108];
      r11 = r9.call;
      if (!(r11 === Function.prototype.call)) {
        r11 = Reflect.apply(r11, r9, [r5, r10]);
      } else {
        r9 = Reflect.apply(r9, r5, [r10]);
      }
      r10 = r7[69];
      r9 = void 0;
      r12 = make31339(r8);
      r14 = r9;
      r13 = r6;
      r8 = Reflect.construct(r10, [r13, r12]);
      r8 = H.isObject(r8) ? r8 : r9;
      r5.d = r8;
      r2 = 8;
      r5.compression = r2;
      r7 = r7[97];
      r6 = r6.level;
      if (!(typeof r7 === "function")) {
        r13 = "Trying to call a non-function";
        r7 = H.invalid(r13);
      }
      r3 = 1;
      r4 = r6 == r3;
      r2 = 3;
      if (!(r4)) {
        r1 = 6;
        r4 = r6 < r1;
        r1 = 2;
        if (!(r4)) {
          r0 = 9;
          r4 = r6 == r0;
          r0 = 0;
          if (r4) {
            r0 = r3;
          }
          r1 = r0;
        }
        r2 = r1;
      }
      r5.flag = r2;
      r4 = void 0;
      return r4;
    }, env);
  }

  // F21858
  function make21858(env) {
    return H.capture(function fn21858(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = H.thisArg(this);
              handler = 26;
              r4 = arg1;
              r2 = arg2;
              r1 = r3.d;
              r0 = r1.push;
              r0 = Reflect.apply(r0, r1, [r4, r2]);
              block = 43; continue;
            case 26:
              handler = -1;
              r2 = caught;
              r1 = r3.ondata;
              r0 = null;
              r0 = Reflect.apply(r1, r3, [r2, r0, r0]);
            case 43:
              handler = -1;
              r0 = void 0;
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

  // F21859
  function make21859(env) {
    return H.capture(function fn21859(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = H.thisArg(this);
      r3 = arg1;
      r2 = arg2;
      r1 = env;
      r1 = r1[108];
      r1 = r1.prototype;
      r1 = r1.push;
      r5 = r1.call;
      if (!(r5 === Function.prototype.call)) {
        r5 = Reflect.apply(r5, r1, [r4, r3, r2]);
      } else {
        r1 = Reflect.apply(r1, r4, [r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21860 · AsyncZipDeflate
  function make21860(env) {
    return H.capture(function AsyncZipDeflate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = H.thisArg(this);
      r8 = H.scope(null);
      r5 = arg2;
      r8[0] = r6;
      if (!(r5)) {
        r5 = {};
      }
      r7 = env;
      r10 = arg1;
      r9 = r7[108];
      r11 = r9.call;
      if (!(r11 === Function.prototype.call)) {
        r11 = Reflect.apply(r11, r9, [r6, r10]);
      } else {
        r9 = Reflect.apply(r9, r6, [r10]);
      }
      r10 = r7[70];
      r9 = void 0;
      r12 = make31340(r8);
      r14 = r9;
      r13 = r5;
      r8 = Reflect.construct(r10, [r13, r12]);
      r8 = H.isObject(r8) ? r8 : r9;
      r6.d = r8;
      r2 = 8;
      r6.compression = r2;
      r7 = r7[97];
      r5 = r5.level;
      if (!(typeof r7 === "function")) {
        r13 = "Trying to call a non-function";
        r7 = H.invalid(r13);
      }
      r3 = 1;
      r4 = r5 == r3;
      r2 = 3;
      if (!(r4)) {
        r1 = 6;
        r4 = r5 < r1;
        r1 = 2;
        if (!(r4)) {
          r0 = 9;
          r4 = r5 == r0;
          r0 = 0;
          if (r4) {
            r0 = r3;
          }
          r1 = r0;
        }
        r2 = r1;
      }
      r6.flag = r2;
      r5 = r6.d;
      r5 = r5.terminate;
      r6.terminate = r5;
      r4 = void 0;
      return r4;
    }, env);
  }

  // F21861
  function make21861(env) {
    return H.capture(function fn21861(arg1, arg2) {
      const value = H.thisArg(this);
      const get_d = value.d;
      const get_push = get_d.push;
      Reflect.apply(get_push, get_d, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F21862
  function make21862(env) {
    return H.capture(function fn21862(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = H.thisArg(this);
      r3 = arg1;
      r2 = arg2;
      r1 = env;
      r1 = r1[108];
      r1 = r1.prototype;
      r1 = r1.push;
      r5 = r1.call;
      if (!(r5 === Function.prototype.call)) {
        r5 = Reflect.apply(r5, r1, [r4, r3, r2]);
      } else {
        r1 = Reflect.apply(r1, r4, [r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21863 · Zip
  function make21863(env) {
    return H.capture(function Zip(arg1) {
      const value = H.thisArg(this);
      value.ondata = arg1;
      const value2 = [];
      value.u = value2;
      value.d = 1;
      return void 0;
    }, env);
  }

  // F21864
  function make21864(env) {
    return H.capture(function fn21864(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = H.thisArg(this);
              r3 = env;
              r1 = H.scope(env);
              r2 = arg1;
              r1[0] = r2;
              r0 = void 0;
              r8 = void 0;
              r11 = void 0;
              r14 = void 0;
              r7 = void 0;
              r10 = void 0;
              r6 = void 0;
              r9 = void 0;
              r1[1] = r4;
              r5 = r4.ondata;
              if (r5) { block = 56; continue; }
              r12 = r3[26];
              r5 = 5;
              r5 = Reflect.apply(r12, r0, [r5]);
            case 56:
              handler = 491;
              r12 = r4.d;
              r5 = 2;
              r5 = r12 & r5;
              if (!r5) { block = 106; continue; }
              r12 = r3[26];
              r13 = r4.d;
              r5 = 1;
              r15 = r13 & r5;
              r13 = 4;
              r5 = 8;
              r5 = r15 * r5;
              r5 = r13 + r5;
              r5 = Reflect.apply(r12, r0, [r5]);
            case 106:
              handler = 491;
              r12 = r3[95];
              r5 = r2.filename;
              r5 = Reflect.apply(r12, r0, [r5]);
              r8 = r5;
              r11 = r5.length;
              r13 = r2.comment;
              r14 = r13;
              if (!r13) { block = 149; continue; }
              r5 = r14;
              r13 = Reflect.apply(r12, r0, [r5]);
            case 149:
              handler = 491;
              r7 = r13;
              r5 = 0;
              r12 = 0;
              if (!r13) { block = 167; continue; }
              r13 = r7;
              r12 = r13.length;
            case 167:
              handler = 491;
              r10 = r12;
              r13 = r11;
              r12 = r2.filename;
              r12 = r12.length;
              r12 = r13 != r12;
              if (r12) { block = 212; continue; }
              r13 = r7;
              if (!r13) { block = 209; continue; }
              r15 = r14.length;
              r14 = r10;
              r13 = r15 != r14;
            case 209:
              handler = 491;
              r12 = r13;
            case 212:
              handler = 491;
              r6 = r12;
              r12 = r11;
              r13 = r3[103];
              r11 = r2.extra;
              r11 = Reflect.apply(r13, r0, [r11]);
              r13 = r12 + r11;
              r11 = 30;
              r11 = r13 + r11;
              r9 = r11;
              r1[2] = r11;
              r11 = 65535;
              if (!(r12 > r11)) { block = 273; continue; }
              r13 = r3[26];
              r12 = 11;
              r12 = Reflect.apply(r13, r0, [r12]);
            case 273:
              handler = 491;
              if (!(r10 > r11)) { block = 289; continue; }
              r11 = r3[26];
              r10 = 15;
              r10 = Reflect.apply(r11, r0, [r10]);
            case 289:
              handler = 491;
              r11 = r3[2];
              r22 = r9;
              r10 = void 0;
              r23 = r10;
              r9 = Reflect.construct(r11, [r22]);
              r10 = H.isObject(r9) ? r9 : r10;
              r11 = r3[105];
              r9 = r8;
              r8 = r6;
              r6 = -1;
              r23 = void 0;
              r22 = r10;
              r21 = 0;
              r20 = r2;
              r19 = r9;
              r18 = r8;
              r17 = r6;
              r16 = r6;
              r6 = Reflect.apply(r11, r23, [r22, r21, r20, r19, r18, r17, r16]);
              r6 = [];
              r6[0] = r10;
              r1[3] = r6;
              r6 = make31341(r1);
              r1[4] = r6;
              r6 = r4.d;
              r1[5] = r6;
              r4.d = r5;
              r6 = r4.u;
              r6 = r6.length;
              r1[6] = r6;
              r6 = r3[43];
              r3 = {f: null, u: null, o: null, t: null, r: null};
              r3.f = r9;
              r3.u = r8;
              r3.o = r7;
              r7 = make31342(r1);
              r3.t = r7;
              r7 = make31343(r1);
              r3.r = r7;
              r3 = Reflect.apply(r6, r0, [r2, r3]);
              r1[7] = r3;
              r1[8] = r5;
              r1 = make31344(r1);
              r2.ondata = r1;
              r2 = r4.u;
              r1 = r2.push;
              r1 = Reflect.apply(r1, r2, [r3]);
              block = 508; continue;
            case 491:
              handler = -1;
              r3 = caught;
              r2 = r4.ondata;
              r1 = null;
              r1 = Reflect.apply(r2, r4, [r3, r1, r1]);
            case 508:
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

  // F21865
  function make21865(env) {
    return H.capture(function fn21865() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = H.thisArg(this);
      r7 = H.scope(null);
      r7[0] = r5;
      r3 = r5.d;
      r0 = 2;
      r0 = r3 & r0;
      if (!(r0)) {
        r3 = r5.d;
        if (!(r3)) {
          r6 = r5.u;
          r4 = r6.push;
          r3 = {r: null, t: null};
          r7 = make31345(r7);
          r3.r = r7;
          r2 = void 0;
          r7 = make31346(r2);
          r3.t = r7;
          r3 = Reflect.apply(r4, r6, [r3]);
        } else {
          r3 = r5.e;
          r3 = Reflect.apply(r3, r5, []);
        }
        r0 = 3;
        r5.d = r0;
        r2 = void 0;
        return r2;
      }
      r3 = env;
      r4 = r5.ondata;
      r8 = r3[26];
      r6 = r5.d;
      r0 = 1;
      r1 = r6 & r0;
      if (!(typeof r8 === "function")) {
        r12 = "Trying to call a non-function";
        r6 = H.invalid(r12);
      }
      r0 = 8;
      r1 = r1 * r0;
      r0 = 4;
      r0 = r0 + r1;
      r6 = globalThis;
      r9 = H.globalValue("Error");
      r3 = r3[25];
      r12 = r3[r0];
      r7 = void 0;
      r13 = r7;
      r3 = Reflect.construct(r9, [r12]);
      r3 = H.isObject(r3) ? r3 : r7;
      r3.code = r0;
      r7 = H.globalValue("Error");
      r7 = r7.captureStackTrace;
      if (r7) {
        r7 = H.globalValue("Error");
        r6 = r7.captureStackTrace;
        r6 = Reflect.apply(r6, r7, [r3, r8]);
      }
      r2 = null;
      r3 = Reflect.apply(r4, r5, [r3, r2, r2]);
      r2 = void 0;
      return r2;
    }, env);
  }

  // F21866
  function make21866(env) {
    return H.capture(function fn21866() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = H.thisArg(this);
            r15 = env;
            r21 = r17.u;
            r16 = r21.length;
            r5 = 0;
            r12 = r5 < r16;
            r6 = 1;
            r8 = 20;
            r9 = 28;
            r16 = globalThis;
            r11 = 4294967295.0;
            r2 = 65535;
            r0 = 4;
            r10 = 46;
            r4 = 0;
            r20 = 0;
            r19 = 0;
            r24 = 0;
            r23 = 0;
            if (!r12) { block = 333; continue; }
          case 71:
            r18 = r21[r4];
            r22 = r18.f;
            r22 = r22.length;
            r28 = r10 + r22;
            r22 = r15[103];
            r32 = r18.extra;
            r7 = r4;
            r25 = r20;
            r26 = r19;
            if (typeof r22 === "function") { block = 127; continue; }
            r42 = "Trying to call a non-function";
            r22 = H.invalid(r42);
          case 127:
            r22 = 0;
            if (!r32) { block = 184; continue; }
            r30 = r32;
            r27 = 0;
            r22 = 0;
            r31 = H.keys(r30); r3 = 0; r1 = r31 && r31.length;
            if (r31 === void 0) { block = 184; continue; }
          case 147:
            r34 = r27;
            r22 = r34;
            r29 = r31[r3++];
            if (r29 === void 0) { block = 184; continue; }
            r33 = r29;
            r33 = r32[r33];
            r33 = r33.length;
            r33 = r33 + r0;
            r27 = r34 + r33;
            block = 147; continue;
          case 184:
            if (r22 > r2) { block = 575; continue; }
            r27 = r15[104];
            r31 = r18.size;
            r30 = r18.c;
            if (typeof r27 === "function") { block = 223; continue; }
            r42 = "Trying to call a non-function";
            r27 = H.invalid(r42);
          case 223:
            r29 = H.globalValue("Math");
            r27 = r29.max;
            r27 = Reflect.apply(r27, r29, [r31, r30, r25]);
            r12 = r27 > r11;
            r1 = 0;
            if (!r12) { block = 263; continue; }
            r3 = r9;
            if (!(r25 < r5)) { block = 260; continue; }
            r3 = r8;
          case 260:
            r1 = r3;
          case 263:
            r29 = r18.o;
            r27 = 0;
            if (!r29) { block = 285; continue; }
            r29 = r18.o;
            r27 = r29.length;
          case 285:
            r22 = r28 + r22;
            r22 = r22 + r1;
            r22 = r22 + r27;
            r19 = r26 + r22;
            r18 = r18.b;
            r20 = r25 + r18;
            r4 = r7 + r6;
            r18 = r21.length;
            r24 = r20;
            r23 = r19;
            if (r4 < r18) { block = 71; continue; }
          case 333:
            r20 = r15[2];
            r19 = r15[106];
            r18 = r17.u;
            r18 = r18.length;
            if (typeof r19 === "function") { block = 370; continue; }
            r42 = "Trying to call a non-function";
            r19 = H.invalid(r42);
          case 370:
            if (r18 > r2) { block = 381; continue; }
            r2 = 22;
            if (!(r24 > r11)) { block = 384; continue; }
          case 381:
            r2 = 98;
          case 384:
            r19 = void 0;
            r42 = r23 + r2;
            r43 = r19;
            r18 = Reflect.construct(r20, [r42]);
            r19 = H.isObject(r18) ? r18 : r19;
            r26 = r17.u;
            r18 = r26.length;
            r13 = r5 < r18;
            r12 = void 0;
            r2 = 0;
            r25 = 0;
            r20 = 0;
            r22 = 0;
            r21 = 0;
            if (!r13) { block = 511; continue; }
          case 433:
            r18 = r26[r2];
            r31 = r15[105];
            r39 = r18.f;
            r38 = r18.u;
            r37 = r18.c;
            r35 = r18.o;
            r43 = void 0;
            r42 = r19;
            r41 = r20;
            r40 = r18;
            r36 = r25;
            r20 = Reflect.apply(r31, r43, [r42, r41, r40, r39, r38, r37, r36, r35]);
            r18 = r18.b;
            r25 = r25 + r18;
            r2 = r2 + r6;
            r18 = r26.length;
            r22 = r25;
            r21 = r20;
            if (r2 < r18) { block = 433; continue; }
          case 511:
            r20 = r15[107];
            r18 = r17.u;
            r39 = r18.length;
            r43 = void 0;
            r42 = r19;
            r41 = r21;
            r40 = r24;
            r38 = r23;
            r37 = r22;
            r13 = Reflect.apply(r20, r43, [r42, r41, r40, r39, r38, r37]);
            r18 = r17.ondata;
            r14 = true;
            r13 = null;
            r18 = Reflect.apply(r18, r17, [r13, r19, r14]);
            r2 = 2;
            r17.d = r2;
            return r12;
          case 575:
            r18 = r15[26];
            if (typeof r18 === "function") { block = 597; continue; }
            r42 = "Trying to call a non-function";
            r17 = H.invalid(r42);
          case 597:
            r19 = H.globalValue("Error");
            r15 = r15[25];
            r42 = r15[9];
            r17 = void 0;
            r43 = r17;
            r15 = Reflect.construct(r19, [r42]);
            r15 = H.isObject(r15) ? r15 : r17;
            r2 = 9;
            r15.code = r2;
            r17 = H.globalValue("Error");
            r17 = r17.captureStackTrace;
            if (!r17) { block = 668; continue; }
            r17 = H.globalValue("Error");
            r16 = r17.captureStackTrace;
            r16 = Reflect.apply(r16, r17, [r15, r18]);
          case 668:
            throw r15;
        }
      }
    }, env);
  }

  // F21867
  function make21867(env) {
    return H.capture(function fn21867() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.thisArg(this);
            r6 = r4.u;
            r5 = r6.length;
            r0 = 0;
            r3 = r0 < r5;
            r1 = 1;
            if (!r3) { block = 51; continue; }
          case 25:
            r7 = r6[r0];
            r5 = r7.t;
            r5 = Reflect.apply(r5, r7, []);
            r0 = r0 + r1;
            r5 = r6.length;
            if (r0 < r5) { block = 25; continue; }
          case 51:
            r1 = 2;
            r4.d = r1;
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F21868 · UnzipPassThrough
  function make21868(env) {
    return H.capture(function UnzipPassThrough() {
      return void 0;
    }, env);
  }

  // F21869
  function make21869(env) {
    return H.capture(function fn21869(arg1, arg2) {
      const value = H.thisArg(this);
      const get_ondata = value.ondata;
      Reflect.apply(get_ondata, value, [null, arg1, arg2]);
      return void 0;
    }, env);
  }

  // F21870 · UnzipInflate
  function make21870(env) {
    return H.capture(function UnzipInflate() {
      const value = H.thisArg(this);
      const scope = H.scope(null);
      scope[0] = value;
      const value2 = env[73];
      const value3 = make31347(scope);
      const value4 = Reflect.construct(value2, [value3]);
      const value5 = H.isObject(value4) ? value4 : void 0;
      value.i = value5;
      return void 0;
    }, env);
  }

  // F21871
  function make21871(env) {
    return H.capture(function fn21871(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = H.thisArg(this);
              handler = 27;
              r4 = arg1;
              r2 = arg2;
              r1 = r3.i;
              r0 = r1.push;
              r0 = Reflect.apply(r0, r1, [r4, r2]);
              block = 44; continue;
            case 27:
              handler = -1;
              r2 = caught;
              r1 = r3.ondata;
              r0 = null;
              r0 = Reflect.apply(r1, r3, [r2, r0, r0]);
            case 44:
              handler = -1;
              r0 = void 0;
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

  // F21872 · AsyncUnzipInflate
  function make21872(env) {
    return H.capture(function AsyncUnzipInflate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = H.scope(null);
      r2[0] = r3;
      r0 = 320000;
      r5 = arg2;
      if (!(r5 < r0)) {
        r7 = r4[74];
        r6 = void 0;
        r8 = make31349(r2);
        r9 = r6;
        r5 = Reflect.construct(r7, [r8]);
        r5 = H.isObject(r5) ? r5 : r6;
        r3.i = r5;
        r5 = r3.i;
        r5 = r5.terminate;
        r3.terminate = r5;
      } else {
        r5 = r4[73];
        r4 = void 0;
        r8 = make31348(r2);
        r9 = r4;
        r2 = Reflect.construct(r5, [r8]);
        r2 = H.isObject(r2) ? r2 : r4;
        r3.i = r2;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21873
  function make21873(env) {
    return H.capture(function fn21873(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = H.thisArg(this);
              r5 = arg1;
              r0 = r3.i;
              r0 = r0.terminate;
              r4 = r5;
              if (!r0) { block = 40; continue; }
              r0 = env;
              r2 = r0[24];
              r1 = 0;
              r0 = void 0;
              r4 = Reflect.apply(r2, r0, [r5, r1]);
            case 40:
              handler = 62;
              r2 = arg2;
              r1 = r3.i;
              r0 = r1.push;
              r0 = Reflect.apply(r0, r1, [r4, r2]);
              block = 79; continue;
            case 62:
              handler = -1;
              r2 = caught;
              r1 = r3.ondata;
              r0 = null;
              r0 = Reflect.apply(r1, r3, [r2, r0, r0]);
            case 79:
              handler = -1;
              r0 = void 0;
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

  // F21874 · Unzip
  function make21874(env) {
    return H.capture(function Unzip(arg1) {
      const value = H.thisArg(this);
      value.onfile = arg1;
      const value2 = [];
      const value3 = [];
      value2[0] = value3;
      value.k = value2;
      const value4 = {"0": null};
      const value5 = env[109];
      value4[0] = value5;
      value.o = value4;
      value.c = 0;
      const value6 = env[37];
      value.p = value6;
      return void 0;
    }, env);
  }

  // F21875
  function make21875(env) {
    return H.capture(function fn21875(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r59 = H.thisArg(this);
            r57 = env;
            r63 = H.scope(env);
            r63[0] = r59;
            r58 = r59.onfile;
            if (r58) { block = 118; continue; }
            r62 = r57[26];
            if (typeof r62 === "function") { block = 43; continue; }
            r82 = "Trying to call a non-function";
            r58 = H.invalid(r82);
          case 43:
            r60 = globalThis;
            r64 = H.globalValue("Error");
            r58 = r57[25];
            r82 = r58[5];
            r61 = void 0;
            r83 = r61;
            r58 = Reflect.construct(r64, [r82]);
            r58 = H.isObject(r58) ? r58 : r61;
            r48 = 5;
            r58.code = r48;
            r61 = H.globalValue("Error");
            r61 = r61.captureStackTrace;
            if (!r61) { block = 116; continue; }
            r61 = H.globalValue("Error");
            r60 = r61.captureStackTrace;
            r60 = Reflect.apply(r60, r61, [r58, r62]);
          case 116:
            throw r58;
          case 118:
            r62 = arg1;
            r60 = r59.p;
            r58 = globalThis;
            r27 = 0;
            r15 = 2;
            r29 = 12;
            r28 = 4;
            r16 = 16;
            r7 = 1;
            r8 = 8;
            r13 = 3;
            r17 = 24;
            r47 = 134695760;
            r30 = -2;
            r53 = void 0;
            r61 = "break";
            r31 = -1;
            r55 = true;
            r32 = 2048;
            r33 = 22;
            r24 = 30;
            r34 = 18;
            r21 = 31;
            r35 = 63;
            r36 = 5;
            r37 = 11;
            r38 = 15;
            r39 = 21;
            r40 = 1980;
            r41 = 25;
            r42 = 10;
            r43 = 28;
            r44 = 26;
            r45 = 6;
            r56 = null;
            r49 = 33639248;
            r48 = 67324752;
            if (r60) { block = 346; continue; }
            r66 = r57[26];
            if (typeof r66 === "function") { block = 276; continue; }
            r82 = "Trying to call a non-function";
            r60 = H.invalid(r82);
          case 276:
            r65 = H.globalValue("Error");
            r60 = r57[25];
            r82 = r60[4];
            r64 = void 0;
            r83 = r64;
            r60 = Reflect.construct(r65, [r82]);
            r60 = H.isObject(r60) ? r60 : r64;
            r60.code = r28;
            r64 = H.globalValue("Error");
            r64 = r64.captureStackTrace;
            if (!r64) { block = 344; continue; }
            r65 = H.globalValue("Error");
            r64 = r65.captureStackTrace;
            r64 = Reflect.apply(r64, r65, [r60, r66]);
          case 344:
            throw r60;
          case 346:
            r60 = r59.c;
            r65 = r62;
            if (r60 > r27) { block = 1833; continue; }
            r60 = r59.p;
            r60 = r60.length;
            r66 = r65;
            r64 = r66;
            if (!r60) { block = 483; continue; }
            r60 = r65.length;
            if (r60) { block = 400; continue; }
            r66 = r59.p;
            r64 = r66;
            block = 483; continue;
          case 400:
            r68 = r57[2];
            r60 = r59.p;
            r67 = r60.length;
            r60 = r65.length;
            r82 = r67 + r60;
            r67 = void 0;
            r83 = r67;
            r60 = Reflect.construct(r68, [r82]);
            r60 = H.isObject(r60) ? r60 : r67;
            r68 = r60.set;
            r67 = r59.p;
            r67 = Reflect.apply(r68, r60, [r67]);
            r68 = r60.set;
            r67 = r59.p;
            r67 = r67.length;
            r67 = Reflect.apply(r68, r60, [r65, r67]);
            r66 = r60;
            r64 = r66;
          case 483:
            r60 = r64.length;
            r68 = r59.c;
            r67 = r68;
            if (!r67) { block = 504; continue; }
            r67 = r59.d;
          case 504:
            r3 = r60 - r28;
            r52 = void 0;
            r12 = 0;
            r11 = 0;
            r54 = void 0;
            r22 = 0;
            r23 = 0;
            if (!(r23 < r3)) { block = 1598; continue; }
          case 527:
            r70 = r57[58];
            r51 = r52;
            r4 = r12;
            r10 = r11;
            if (typeof r70 === "function") { block = 558; continue; }
            r82 = "Trying to call a non-function";
            r69 = H.invalid(r82);
          case 558:
            r69 = r66[r4];
            r3 = r4 + r7;
            r71 = r66[r3];
            r3 = r71 << r8;
            r5 = r69 | r3;
            r3 = r4 + r15;
            r69 = r66[r3];
            r3 = r69 << r16;
            r1 = r4 + r13;
            r69 = r66[r1];
            r1 = r69 << r17;
            r3 = r5 | r3;
            r3 = r3 | r1;
            r1 = r3 >>> 0;
            if (r1 === r48) { block = 717; continue; }
            r50 = r51;
            r3 = r4;
            r5 = r10;
            r69 = void 0;
            if (!r68) { block = 1555; continue; }
            if (r1 === r47) { block = 679; continue; }
            r50 = r51;
            r3 = r4;
            r5 = r10;
            r69 = void 0;
            if (!(r1 === r49)) { block = 1555; continue; }
            r59.c = r27;
            r50 = r4;
            r3 = r50;
            r5 = r13;
            r69 = r61;
            block = 1555; continue;
          case 679:
            r51 = r68 == r30;
            if (!r51) { block = 689; continue; }
            r51 = r8;
          case 689:
            r1 = r29 + r51;
            r50 = r4 + r1;
            r59.c = r27;
            r3 = r50;
            r5 = r13;
            r69 = r61;
            block = 1555; continue;
          case 717:
            r59.d = r56;
            r59.c = r27;
            r71 = r57[57];
            if (typeof r71 === "function") { block = 751; continue; }
            r82 = "Trying to call a non-function";
            r72 = H.invalid(r82);
          case 751:
            r1 = r4 + r45;
            r72 = r66[r1];
            r1 = r1 + r7;
            r73 = r66[r1];
            r1 = r73 << r8;
            r14 = r72 | r1;
            if (typeof r71 === "function") { block = 793; continue; }
            r82 = "Trying to call a non-function";
            r72 = H.invalid(r82);
          case 793:
            r73 = H.scope(r63);
            r1 = r4 + r8;
            r72 = r66[r1];
            r1 = r1 + r7;
            r74 = r66[r1];
            r1 = r74 << r8;
            r46 = r72 | r1;
            r73[0] = r46;
            if (typeof r71 === "function") { block = 846; continue; }
            r82 = "Trying to call a non-function";
            r72 = H.invalid(r82);
          case 846:
            r1 = r4 + r44;
            r72 = r66[r1];
            r1 = r1 + r7;
            r74 = r66[r1];
            r1 = r74 << r8;
            r9 = r72 | r1;
            if (typeof r71 === "function") { block = 888; continue; }
            r82 = "Trying to call a non-function";
            r71 = H.invalid(r82);
          case 888:
            r1 = r4 + r43;
            r71 = r66[r1];
            r1 = r1 + r7;
            r72 = r66[r1];
            r1 = r72 << r8;
            r20 = r71 | r1;
            r19 = r4 + r24;
            r1 = r19 + r9;
            r1 = r1 + r20;
            r51 = r60 > r1;
            r10 = r4;
            r1 = r7;
            if (!r51) { block = 1543; continue; }
            r72 = [];
            r73[1] = r72;
            r74 = r59.k;
            r71 = r59.k;
            r71 = r71[0];
            r74[r7] = r71;
            r71 = r59.k;
            r71[r27] = r72;
            r71 = r57[100];
            if (typeof r70 === "function") { block = 1000; continue; }
            r82 = "Trying to call a non-function";
            r72 = H.invalid(r82);
          case 1000:
            r2 = r4 + r42;
            r72 = r66[r2];
            r0 = r2 + r7;
            r74 = r66[r0];
            r0 = r74 << r8;
            r6 = r72 | r0;
            r0 = r2 + r15;
            r72 = r66[r0];
            r0 = r72 << r16;
            r2 = r2 + r13;
            r72 = r66[r2];
            r2 = r72 << r17;
            r0 = r6 | r0;
            r0 = r0 | r2;
            r0 = r0 >>> 0;
            if (typeof r71 === "function") { block = 1077; continue; }
            r82 = "Trying to call a non-function";
            r71 = H.invalid(r82);
          case 1077:
            r71 = H.globalValue("Date");
            r74 = void 0;
            r2 = r0 & r21;
            r77 = r2 << r7;
            r2 = r0 >> r36;
            r78 = r2 & r35;
            r2 = r0 >> r37;
            r79 = r2 & r21;
            r2 = r0 >> r16;
            r80 = r2 & r21;
            r2 = r0 >> r39;
            r2 = r2 & r38;
            r81 = r2 - r7;
            r0 = r0 >> r41;
            r82 = r0 + r40;
            r83 = r74;
            r71 = Reflect.construct(r71, [r82, r81, r80, r79, r78, r77]);
            if (typeof r70 === "function") { block = 1164; continue; }
            r82 = "Trying to call a non-function";
            r72 = H.invalid(r82);
          case 1164:
            r2 = r4 + r34;
            r72 = r66[r2];
            r0 = r2 + r7;
            r75 = r66[r0];
            r0 = r75 << r8;
            r6 = r72 | r0;
            r0 = r2 + r15;
            r72 = r66[r0];
            r0 = r72 << r16;
            r2 = r2 + r13;
            r72 = r66[r2];
            r2 = r72 << r17;
            r0 = r6 | r0;
            r0 = r0 | r2;
            r2 = r0 >>> 0;
            if (typeof r70 === "function") { block = 1241; continue; }
            r82 = "Trying to call a non-function";
            r70 = H.invalid(r82);
          case 1241:
            r6 = r4 + r33;
            r70 = r66[r6];
            r0 = r6 + r7;
            r72 = r66[r0];
            r0 = r72 << r8;
            r18 = r70 | r0;
            r0 = r6 + r15;
            r70 = r66[r0];
            r0 = r70 << r16;
            r6 = r6 + r13;
            r70 = r66[r6];
            r6 = r70 << r17;
            r0 = r18 | r0;
            r0 = r0 | r6;
            r0 = r0 >>> 0;
            r75 = r57[99];
            r70 = r66.subarray;
            r9 = r24 + r9;
            r9 = r4 + r9;
            r72 = Reflect.apply(r70, r66, [r19, r9]);
            r70 = r59.filenameDecoder;
            if (typeof r75 === "function") { block = 1348; continue; }
            r82 = "Trying to call a non-function";
            r75 = H.invalid(r82);
          case 1348:
            r19 = r14 & r32;
            if (r19) { block = 1377; continue; }
            if (r70) { block = 1370; continue; }
            r75 = r57[96];
            r75 = Reflect.apply(r75, r53, [r72, r55]);
            block = 1375; continue;
          case 1370:
            r75 = Reflect.apply(r70, r53, [r72]);
          case 1375:
            block = 1386; continue;
          case 1377:
            r70 = r57[96];
            r75 = Reflect.apply(r70, r53, [r72]);
          case 1386:
            r14 = r14 & r8;
            r73[2] = r75;
            r70 = r57[102];
            r83 = void 0;
            r82 = r66;
            r81 = r9;
            r80 = r20;
            r79 = r2;
            r78 = r0;
            r77 = 0;
            r76 = Reflect.apply(r70, r83, [r82, r81, r80, r79, r78, r77]);
            r72 = r76[0];
            r73[3] = r72;
            r70 = r76[1];
            r73[4] = r70;
            r76 = r76[3];
            if (!r14) { block = 1455; continue; }
            r14 = r31 - r76;
            r73[3] = r14;
            r72 = r14;
          case 1455:
            r74 = H.isObject(r71) ? r71 : r74;
            r59.c = r72;
            r71 = {name: null, compression: null, mtime: null, start: null, terminate: null};
            r71.name = r75;
            r71.compression = r46;
            r71.mtime = r74;
            r74 = make36341(r73);
            r71.start = r74;
            r74 = make36342(r73);
            r71.terminate = r74;
            r73[6] = r71;
            if (!(r72 >= r27)) { block = 1525; continue; }
            r71.size = r72;
            r71.originalSize = r70;
          case 1525:
            r10 = r9 + r20;
            r70 = r59.onfile;
            r70 = Reflect.apply(r70, r59, [r71]);
            r1 = r15;
          case 1543:
            r3 = r10;
            r5 = r1;
            r50 = r4;
            r69 = r61;
          case 1555:
            r54 = r50;
            r22 = r3;
            r23 = r5;
            if (r69 === r61) { block = 1598; continue; }
            r12 = r3 + r7;
            r3 = r60 - r28;
            r52 = r50;
            r11 = r5;
            r54 = r52;
            r23 = r11;
            r22 = r12;
            if (r22 < r3) { block = 527; continue; }
          case 1598:
            r60 = r57[37];
            r59.p = r60;
            if (!(r68 < r27)) { block = 1801; continue; }
            r60 = r64.subarray;
            if (r23) { block = 1632; continue; }
            r66 = Reflect.apply(r60, r64, [r27, r22]);
            block = 1752; continue;
          case 1632:
            r50 = r68 == r30;
            if (!r50) { block = 1642; continue; }
            r50 = r8;
          case 1642:
            r68 = r57[58];
            if (typeof r68 === "function") { block = 1664; continue; }
            r82 = "Trying to call a non-function";
            r68 = H.invalid(r82);
          case 1664:
            r11 = r54 - r16;
            r68 = r64[r11];
            r3 = r11 + r7;
            r69 = r64[r3];
            r3 = r69 << r8;
            r12 = r68 | r3;
            r3 = r11 + r15;
            r68 = r64[r3];
            r3 = r68 << r16;
            r11 = r11 + r13;
            r68 = r64[r11];
            r11 = r68 << r17;
            r3 = r12 | r3;
            r3 = r3 | r11;
            r3 = r3 >>> 0;
            r52 = r3 === r47;
            if (!(r3 === r47)) { block = 1734; continue; }
            r52 = r28;
          case 1734:
            r3 = r54 - r29;
            r3 = r3 - r50;
            r3 = r3 - r52;
            r66 = Reflect.apply(r60, r64, [r27, r3]);
          case 1752:
            if (r67) { block = 1784; continue; }
            r60 = r59.k;
            r52 = r23 === r15;
            r3 = +r52;
            r68 = r60[r3];
            r60 = r68.push;
            r60 = Reflect.apply(r60, r68, [r66]);
            block = 1801; continue;
          case 1784:
            r60 = r67.push;
            r52 = !r23;
            r52 = !r52;
            r60 = Reflect.apply(r60, r67, [r66, r52]);
          case 1801:
            r60 = r64.subarray;
            r60 = Reflect.apply(r60, r64, [r22]);
            r62 = r60;
            if (!(r23 < r15)) { block = 346; continue; }
            r59.p = r60;
            block = 1966; continue;
          case 1833:
            r67 = H.globalValue("Math");
            r66 = r67.min;
            r64 = r59.c;
            r60 = r65.length;
            r64 = Reflect.apply(r66, r67, [r64, r60]);
            r60 = r65.subarray;
            r67 = Reflect.apply(r60, r65, [r27, r64]);
            r60 = r59.c;
            r60 = r60 - r64;
            r59.c = r60;
            r60 = r59.d;
            if (r60) { block = 1917; continue; }
            r60 = r59.k;
            r66 = r60[0];
            r60 = r66.push;
            r60 = Reflect.apply(r60, r66, [r67]);
            block = 1941; continue;
          case 1917:
            r66 = r59.d;
            r60 = r66.push;
            r68 = r59.c;
            r52 = !r68;
            r60 = Reflect.apply(r60, r66, [r67, r52]);
          case 1941:
            r60 = r65.subarray;
            r64 = Reflect.apply(r60, r65, [r64]);
            r60 = r64.length;
            r62 = r64;
            if (r60) { block = 346; continue; }
          case 1966:
            r60 = arg2;
            if (!r60) { block = 1986; continue; }
            r60 = r59.c;
            if (r60) { block = 1988; continue; }
            r59.p = r56;
          case 1986:
            return r53;
          case 1988:
            r60 = r57[26];
            if (typeof r60 === "function") { block = 2010; continue; }
            r82 = "Trying to call a non-function";
            r59 = H.invalid(r82);
          case 2010:
            r61 = H.globalValue("Error");
            r57 = r57[25];
            r82 = r57[13];
            r59 = void 0;
            r83 = r59;
            r57 = Reflect.construct(r61, [r82]);
            r57 = H.isObject(r57) ? r57 : r59;
            r48 = 13;
            r57.code = r48;
            r59 = H.globalValue("Error");
            r59 = r59.captureStackTrace;
            if (!r59) { block = 2081; continue; }
            r59 = H.globalValue("Error");
            r58 = r59.captureStackTrace;
            r58 = Reflect.apply(r58, r59, [r57, r60]);
          case 2081:
            throw r57;
        }
      }
    }, env);
  }

  // F21876
  function make21876(env) {
    return H.capture(function fn21876(arg1) {
      const value = H.thisArg(this);
      const get_o = value.o;
      const get_compression = arg1.compression;
      get_o[get_compression] = arg1;
      return void 0;
    }, env);
  }

  // F31317
  function make31317(env) {
    return H.capture(function fn31317() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const value3 = env[1];
      value(value2, value3);
      return void 0;
    }, env);
  }

  // F31318 · cbl
  function make31318(env) {
    return H.capture(function cbl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r7 = arg1;
            r6 = env.p;
            if (r7) { block = 480; continue; }
            r13 = arg2;
            r17 = r13.length;
            r12 = r6[7];
            r11 = r9[0];
            r10 = env.p.p;
            r8 = r10[43];
            r20 = r9[3];
            r19 = {size: null, crc: null, c: null, f: null, m: null, u: null, o: null, compression: null};
            r16 = r9[5];
            r19.size = r16;
            r15 = r9[4];
            r14 = r15.d;
            r14 = Reflect.apply(r14, r15, []);
            r19.crc = r14;
            r19.c = r13;
            r13 = r9[6];
            r19.f = r13;
            r15 = r9[9];
            r19.m = r15;
            r13 = r9[7];
            r14 = r9[1];
            r14 = r14.length;
            r14 = r13 != r14;
            if (r14) { block = 136; continue; }
            if (!r15) { block = 133; continue; }
            r18 = r9[8];
            r21 = r18.length;
            r18 = r9[10];
            r15 = r21 != r18;
          case 133:
            r14 = r15;
          case 136:
            r19.u = r14;
            r14 = r6[4];
            r19.o = r14;
            r4 = r9[12];
            r19.compression = r4;
            if (typeof r8 === "function") { block = 174; continue; }
            r25 = "Trying to call a non-function";
            r8 = H.invalid(r25);
          case 174:
            r8 = {};
            r15 = r20;
            r18 = H.keys(r15); r0 = 0; r1 = r18 && r18.length;
            if (r18 === void 0) { block = 209; continue; }
          case 187:
            r14 = r18[r0++];
            if (r14 === void 0) { block = 209; continue; }
            r22 = r14;
            r21 = r20[r22];
            r8[r22] = r21;
            block = 187; continue;
          case 209:
            r15 = r19;
            r18 = H.keys(r15); r0 = 0; r1 = r18 && r18.length;
            if (r18 === void 0) { block = 242; continue; }
          case 220:
            r14 = r18[r0++];
            if (r14 === void 0) { block = 242; continue; }
            r21 = r14;
            r20 = r19[r21];
            r8[r21] = r20;
            block = 220; continue;
          case 242:
            r12[r11] = r8;
            r1 = 30;
            r8 = r1 + r13;
            r12 = r9[11];
            r15 = r10[104];
            if (typeof r15 === "function") { block = 279; continue; }
            r25 = "Trying to call a non-function";
            r10 = H.invalid(r25);
          case 279:
            r14 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r1 = -1;
            r10 = Reflect.apply(r10, r11, [r16, r17, r1]);
            r1 = 4294967295.0;
            r4 = r10 > r1;
            r2 = 0;
            r0 = 0;
            if (!r4) { block = 329; continue; }
            r0 = 20;
          case 329:
            r8 = r8 + r12;
            r8 = r8 + r0;
            r10 = r8 + r17;
            r11 = r6[5];
            r0 = 46;
            r8 = r10 + r0;
            r8 = r8 + r13;
            r13 = r6[4];
            if (typeof r15 === "function") { block = 378; continue; }
            r25 = "Trying to call a non-function";
            r15 = H.invalid(r25);
          case 378:
            r15 = H.globalValue("Math");
            r14 = r15.max;
            r14 = Reflect.apply(r14, r15, [r16, r17, r13]);
            r4 = r14 > r1;
            r1 = 0;
            if (!r4) { block = 418; continue; }
            r0 = 28;
            if (!(r13 < r2)) { block = 415; continue; }
            r0 = 20;
          case 415:
            r1 = r0;
          case 418:
            r8 = r8 + r12;
            r12 = r9[10];
            r8 = r8 + r1;
            r8 = r8 + r12;
            r8 = r11 + r8;
            r6[5] = r8;
            r8 = r6[4];
            r8 = r8 + r10;
            r6[4] = r8;
            r8 = r6[3];
            r8 = H.dec(r8);
            r6[3] = r8;
            if (r8) { block = 570; continue; }
            r8 = r6[11];
            r4 = void 0;
            r8 = Reflect.apply(r8, r4, []);
            block = 570; continue;
          case 480:
            r8 = r6[6];
            r9[0] = r8;
            r8 = r6[9];
            if (typeof r8 === "function") { block = 510; continue; }
            r25 = "Trying to call a non-function";
            r8 = H.invalid(r25);
          case 510:
            r8 = r6[8];
            r8 = r8.length;
            r0 = 0;
            r4 = r0 < r8;
            r1 = 1;
            if (!r4) { block = 556; continue; }
          case 531:
            r8 = r6[8];
            r9 = r8[r0];
            r9 = Reflect.apply(r9, r8, []);
            r0 = r0 + r1;
            r8 = r8.length;
            if (r0 < r8) { block = 531; continue; }
          case 556:
            r6 = r6[10];
            r5 = null;
            r4 = void 0;
            r6 = Reflect.apply(r6, r4, [r7, r5]);
          case 570:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F31319
  function make31319(env) {
    return H.capture(function fn31319() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              handler = 40;
              r4 = r0[13];
              r1 = env.p.p;
              r5 = r1[72];
              r2 = r0[2];
              r1 = r0[3];
              r3 = void 0;
              r2 = Reflect.apply(r5, r3, [r2, r1]);
              r1 = null;
              r1 = Reflect.apply(r4, r3, [r1, r2]);
              block = 56; continue;
            case 40:
              handler = -1;
              r3 = caught;
              r2 = r0[13];
              r1 = null;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r3, r1]);
            case 56:
              handler = -1;
              r0 = void 0;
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

  // F31320
  function make31320(env) {
    return H.capture(function fn31320() {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      const value3 = env[1];
      value(value2, value3);
      return void 0;
    }, env);
  }

  // F31321 · cbl
  function make31321(env) {
    return H.capture(function cbl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r6 = arg1;
            if (r6) { block = 67; continue; }
            r9 = arg2;
            if (!r9) { block = 30; continue; }
            r5 = env.p;
            r7 = r5[4];
            r5 = r8[1];
            r7[r5] = r9;
          case 30:
            r5 = env.p;
            r7 = r5[7];
            r7 = H.dec(r7);
            r5[7] = r7;
            if (r7) { block = 160; continue; }
            r7 = r5[5];
            r5 = r5[4];
            r4 = null;
            r3 = void 0;
            r5 = Reflect.apply(r7, r3, [r4, r5]);
            block = 160; continue;
          case 67:
            r5 = env.p;
            r7 = r5[9];
            r8[0] = r7;
            r7 = r5[3];
            if (typeof r7 === "function") { block = 100; continue; }
            r11 = "Trying to call a non-function";
            r7 = H.invalid(r11);
          case 100:
            r7 = r5[2];
            r7 = r7.length;
            r0 = 0;
            r3 = r0 < r7;
            r1 = 1;
            if (!r3) { block = 146; continue; }
          case 121:
            r7 = r5[2];
            r8 = r7[r0];
            r8 = Reflect.apply(r8, r7, []);
            r0 = r0 + r1;
            r7 = r7.length;
            if (r0 < r7) { block = 121; continue; }
          case 146:
            r5 = r5[5];
            r4 = null;
            r3 = void 0;
            r5 = Reflect.apply(r5, r3, [r6, r4]);
          case 160:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F31322
  function make31322(env) {
    return H.capture(function fn31322() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              handler = 96;
              r4 = r0[2];
              r3 = env.p.p;
              r5 = r3[76];
              r1 = env.p;
              r7 = r1[0];
              r6 = r7.subarray;
              r2 = r0[5];
              r1 = r0[3];
              r1 = r2 + r1;
              r2 = Reflect.apply(r6, r7, [r2, r1]);
              r1 = {out: null};
              r7 = r3[2];
              r9 = r0[4];
              r6 = void 0;
              r10 = r6;
              r3 = Reflect.construct(r7, [r9]);
              r3 = H.isObject(r3) ? r3 : r6;
              r1.out = r3;
              r3 = void 0;
              r2 = Reflect.apply(r5, r3, [r2, r1]);
              r1 = null;
              r1 = Reflect.apply(r4, r3, [r1, r2]);
              block = 112; continue;
            case 96:
              handler = -1;
              r3 = caught;
              r2 = r0[2];
              r1 = null;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r3, r1]);
            case 112:
              handler = -1;
              r0 = void 0;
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

  // F31323
  function make31323(env) {
    return H.capture(function fn31323() {
      const value = env[69];
      const value2 = [];
      value2[0] = value;
      return value2;
    }, env);
  }

  // F31324
  function make31324(env) {
    return H.capture(function fn31324(arg1) {
      const value = env[69];
      const value2 = Reflect.construct(value, [arg1]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F31325
  function make31325(env) {
    return H.capture(function fn31325() {
      const value = env[73];
      const value2 = [];
      value2[0] = value;
      return value2;
    }, env);
  }

  // F31326
  function make31326(env) {
    return H.capture(function fn31326(arg1) {
      const value = env[73];
      const value2 = Reflect.construct(value, [arg1]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F31327
  function make31327(env) {
    return H.capture(function fn31327() {
      const value = env[69];
      const value2 = [];
      value2[0] = value;
      const value3 = env[77];
      value2[1] = value3;
      return value2;
    }, env);
  }

  // F31328
  function make31328(env) {
    return H.capture(function fn31328(arg1) {
      const value = env[77];
      const value2 = Reflect.construct(value, [arg1]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F31329
  function make31329(env) {
    return H.capture(function fn31329() {
      const value = env[73];
      const value2 = [];
      value2[0] = value;
      const value3 = env[79];
      value2[1] = value3;
      return value2;
    }, env);
  }

  // F31330
  function make31330(env) {
    return H.capture(function fn31330(arg1) {
      const value = env[79];
      const value2 = Reflect.construct(value, [arg1]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value3.onmember = make36340(void 0);
      return value3;
    }, env);
  }

  // F31331
  function make31331(env) {
    return H.capture(function fn31331(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r3 = r0[0];
      r0 = r3.onmember;
      if (r0) {
        r2 = arg1;
        r1 = r3.onmember;
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F31332
  function make31332(env) {
    return H.capture(function fn31332() {
      const value = env[69];
      const value2 = [];
      value2[0] = value;
      const value3 = env[83];
      value2[1] = value3;
      return value2;
    }, env);
  }

  // F31333
  function make31333(env) {
    return H.capture(function fn31333(arg1) {
      const value = env[83];
      const value2 = Reflect.construct(value, [arg1]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F31334
  function make31334(env) {
    return H.capture(function fn31334() {
      const value = env[73];
      const value2 = [];
      value2[0] = value;
      const value3 = env[85];
      value2[1] = value3;
      return value2;
    }, env);
  }

  // F31335
  function make31335(env) {
    return H.capture(function fn31335(arg1) {
      const value = env[85];
      const value2 = Reflect.construct(value, [arg1]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F31336
  function make31336(env) {
    return H.capture(function fn31336(arg1, arg2) {
      const value = env[0];
      const get_ondata = value.ondata;
      Reflect.apply(get_ondata, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F31337
  function make31337(env) {
    return H.capture(function fn31337(arg1, arg2, arg3) {
      const value = env[0];
      const get_ondata = value.ondata;
      Reflect.apply(get_ondata, value, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F31338
  function make31338(env) {
    return H.capture(function fn31338(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = env;
      r2 = r1[0];
      r1 = r2.queuedSize;
      r1 = r1 - r3;
      r2.queuedSize = r1;
      r1 = r2.ondrain;
      if (r1) {
        r1 = r2.ondrain;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31339
  function make31339(env) {
    return H.capture(function fn31339(arg1, arg2) {
      const value = env[0];
      const get_ondata = value.ondata;
      Reflect.apply(get_ondata, value, [null, arg1, arg2]);
      return void 0;
    }, env);
  }

  // F31340
  function make31340(env) {
    return H.capture(function fn31340(arg1, arg2, arg3) {
      const value = env[0];
      const get_ondata = value.ondata;
      Reflect.apply(get_ondata, value, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F31341 · pAll_1
  function make31341(env) {
    return H.capture(function pAll_1() {
    }, env);
  }

  // F31342 · t
  function make31342(env) {
    return H.capture(function t() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r1 = r2.terminate;
      if (r1) {
        r1 = r2.terminate;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31343 · r
  function make31343(env) {
    return H.capture(function r() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = r6[4];
            if (typeof r7 === "function") { block = 25; continue; }
            r13 = "Trying to call a non-function";
            r7 = H.invalid(r13);
          case 25:
            r8 = r6[3];
            r7 = r8.length;
            r0 = 0;
            r5 = r0 < r7;
            r4 = false;
            r3 = null;
            r1 = 1;
            if (!r5) { block = 84; continue; }
          case 50:
            r10 = r8[r0];
            r9 = r6[1];
            r7 = r9.ondata;
            r7 = Reflect.apply(r7, r9, [r3, r10, r4]);
            r0 = r0 + r1;
            r7 = r8.length;
            if (r0 < r7) { block = 50; continue; }
          case 84:
            r7 = [];
            r6[3] = r7;
            r7 = r6[5];
            if (!r7) { block = 152; continue; }
            r8 = r6[1];
            r9 = r8.u;
            r7 = r6[6];
            r7 = r7 + r1;
            r7 = r9[r7];
            if (r7) { block = 132; continue; }
            r8.d = r1;
            block = 152; continue;
          case 132:
            r8 = env.p;
            r8 = r8[110];
            r7 = r7.r;
            r3 = void 0;
            r7 = Reflect.apply(r8, r3, [r7]);
          case 152:
            r6[5] = r1;
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F31344
  function make31344(env) {
    return H.capture(function fn31344(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r14 = arg1;
            r13 = arg2;
            r12 = arg3;
            if (r14) { block = 560; continue; }
            r15 = r10[8];
            r11 = r13.length;
            r11 = r15 + r11;
            r10[8] = r11;
            r15 = r10[3];
            r11 = r15.push;
            r11 = Reflect.apply(r11, r15, [r13]);
            if (r12) { block = 156; continue; }
            r11 = r10[5];
            if (!r11) { block = 587; continue; }
            r11 = r10[4];
            if (typeof r11 === "function") { block = 84; continue; }
            r21 = "Trying to call a non-function";
            r11 = H.invalid(r21);
          case 84:
            r15 = r10[3];
            r11 = r15.length;
            r0 = 0;
            r9 = r0 < r11;
            r8 = false;
            r7 = null;
            r3 = 1;
            if (!r9) { block = 143; continue; }
          case 109:
            r17 = r15[r0];
            r16 = r10[1];
            r11 = r16.ondata;
            r11 = Reflect.apply(r11, r16, [r7, r17, r8]);
            r0 = r0 + r3;
            r11 = r15.length;
            if (r0 < r11) { block = 109; continue; }
          case 143:
            r11 = [];
            r10[3] = r11;
            block = 587; continue;
          case 156:
            r11 = globalThis;
            r18 = H.globalValue("Math");
            r17 = r18.max;
            r16 = r10[8];
            r11 = r10[0];
            r15 = r11.size;
            r15 = Reflect.apply(r17, r18, [r16, r15]);
            r3 = 4294967295.0;
            r7 = r15 > r3;
            r15 = env.p;
            r16 = r15[2];
            r4 = 16;
            r3 = r4;
            if (!r7) { block = 221; continue; }
            r3 = 24;
          case 221:
            r17 = void 0;
            r22 = r17;
            r21 = r3;
            r16 = Reflect.construct(r16, [r21]);
            r17 = H.isObject(r16) ? r16 : r17;
            r16 = r15[60];
            r2 = 134695760;
            r0 = 8;
            r3 = 1;
            r1 = 0;
            if (typeof r16 === "function") { block = 275; continue; }
            r21 = "Trying to call a non-function";
            r16 = H.invalid(r21);
          case 275:
            r17[r1] = r2;
            r2 = r2 >>> r0;
            r1 = r1 + r3;
            if (r2) { block = 275; continue; }
            r18 = r15[60];
            r16 = r11.crc;
            if (typeof r18 === "function") { block = 318; continue; }
            r21 = "Trying to call a non-function";
            r18 = H.invalid(r21);
          case 318:
            r1 = 4;
            if (!r16) { block = 339; continue; }
          case 324:
            r17[r1] = r16;
            r16 = r16 >>> r0;
            r1 = r1 + r3;
            if (r16) { block = 324; continue; }
          case 339:
            r18 = r15[61];
            r16 = r10[8];
            if (typeof r18 === "function") { block = 365; continue; }
            r21 = "Trying to call a non-function";
            r18 = H.invalid(r21);
          case 365:
            r1 = 256;
            if (!r16) { block = 397; continue; }
          case 374:
            r2 = r16 % r1;
            r17[r0] = r2;
            r2 = r16 - r2;
            r16 = r2 / r1;
            r0 = r0 + r3;
            if (r16) { block = 374; continue; }
          case 397:
            r16 = r15[61];
            r0 = 12;
            if (!r7) { block = 410; continue; }
            r0 = r4;
          case 410:
            r15 = r11.size;
            if (typeof r16 === "function") { block = 433; continue; }
            r21 = "Trying to call a non-function";
            r16 = H.invalid(r21);
          case 433:
            if (!r15) { block = 459; continue; }
          case 436:
            r4 = r15 % r1;
            r17[r0] = r4;
            r4 = r15 - r4;
            r15 = r4 / r1;
            r0 = r0 + r3;
            if (r15) { block = 436; continue; }
          case 459:
            r16 = r10[3];
            r15 = r16.push;
            r15 = Reflect.apply(r15, r16, [r17]);
            r15 = r10[7];
            r16 = r10[8];
            r15.c = r16;
            r18 = r10[2];
            r16 = r10[8];
            r17 = r17.length;
            r16 = r18 + r16;
            r16 = r16 + r17;
            r15.b = r16;
            r16 = r11.crc;
            r15.crc = r16;
            r11 = r11.size;
            r15.size = r11;
            r11 = r10[5];
            if (!r11) { block = 554; continue; }
            r11 = r15.r;
            r11 = Reflect.apply(r11, r15, []);
          case 554:
            r10[5] = r3;
            block = 587; continue;
          case 560:
            r11 = r10[1];
            r10 = r11.ondata;
            r10 = Reflect.apply(r10, r11, [r14, r13, r12]);
            r10 = r11.terminate;
            r10 = Reflect.apply(r10, r11, []);
          case 587:
            r7 = void 0;
            return r7;
        }
      }
    }, env);
  }

  // F31345 · r
  function make31345(env) {
    return H.capture(function r() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[0];
      r3 = r4.d;
      r0 = 1;
      r1 = r3 & r0;
      if (!(r1)) {
        r2 = void 0;
        return r2;
      }
      r5 = r4.u;
      r3 = r5.splice;
      r1 = -1;
      r3 = Reflect.apply(r3, r5, [r1, r0]);
      r3 = r4.e;
      r3 = Reflect.apply(r3, r4, []);
      r2 = void 0;
      return r2;
    }, env);
  }

  // F31346 · t
  function make31346(env) {
    return H.capture(function t() {
      return void 0;
    }, env);
  }

  // F31347
  function make31347(env) {
    return H.capture(function fn31347(arg1, arg2) {
      const value = env[0];
      const get_ondata = value.ondata;
      Reflect.apply(get_ondata, value, [null, arg1, arg2]);
      return void 0;
    }, env);
  }

  // F31348
  function make31348(env) {
    return H.capture(function fn31348(arg1, arg2) {
      const value = env[0];
      const get_ondata = value.ondata;
      Reflect.apply(get_ondata, value, [null, arg1, arg2]);
      return void 0;
    }, env);
  }

  // F31349
  function make31349(env) {
    return H.capture(function fn31349(arg1, arg2, arg3) {
      const value = env[0];
      const get_ondata = value.ondata;
      Reflect.apply(get_ondata, value, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F36340
  function make36340(env) {
    return H.capture(function fn36340(arg1) {
      const global_postMessage = H.globalValue("postMessage");
      return global_postMessage(arg1);
    }, env);
  }

  // F36341 · start
  function make36341(env) {
    return H.capture(function start() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r9 = r5[6];
            r6 = r9.ondata;
            if (r6) { block = 120; continue; }
            r7 = env.p.p;
            r6 = r7[26];
            if (typeof r6 === "function") { block = 41; continue; }
            r18 = "Trying to call a non-function";
            r6 = H.invalid(r18);
          case 41:
            r8 = globalThis;
            r11 = H.globalValue("Error");
            r6 = r7[25];
            r18 = r6[5];
            r10 = void 0;
            r19 = r10;
            r6 = Reflect.construct(r11, [r18]);
            r6 = H.isObject(r6) ? r6 : r10;
            r1 = 5;
            r6.code = r1;
            r10 = H.globalValue("Error");
            r10 = r10.captureStackTrace;
            if (!r10) { block = 118; continue; }
            r10 = H.globalValue("Error");
            r8 = r10.captureStackTrace;
            r7 = r7[26];
            r7 = Reflect.apply(r8, r10, [r6, r7]);
          case 118:
            throw r6;
          case 120:
            r11 = r5[3];
            if (r11) { block = 156; continue; }
            r7 = r9.ondata;
            r6 = env.p.p;
            r6 = r6[37];
            r4 = true;
            r3 = null;
            r6 = Reflect.apply(r7, r9, [r3, r6, r4]);
            block = 505; continue;
          case 156:
            r6 = env.p;
            r7 = r6[0];
            r7 = r7.o;
            r3 = r5[0];
            r10 = r7[r3];
            if (r10) { block = 316; continue; }
            r8 = r9.ondata;
            r12 = env.p.p;
            r7 = r12[26];
            if (typeof r7 === "function") { block = 214; continue; }
            r18 = "Trying to call a non-function";
            r7 = H.invalid(r18);
          case 214:
            r7 = "unknown compression type ";
            r15 = r7 + r3;
            r13 = globalThis;
            r7 = H.globalValue("Error");
            if (r15) { block = 243; continue; }
            r14 = r12[25];
            r15 = r14[14];
          case 243:
            r14 = void 0;
            r19 = r14;
            r18 = r15;
            r7 = Reflect.construct(r7, [r18]);
            r7 = H.isObject(r7) ? r7 : r14;
            r1 = 14;
            r7.code = r1;
            r14 = H.globalValue("Error");
            r14 = r14.captureStackTrace;
            if (!r14) { block = 307; continue; }
            r14 = H.globalValue("Error");
            r13 = r14.captureStackTrace;
            r12 = r12[26];
            r12 = Reflect.apply(r13, r14, [r7, r12]);
          case 307:
            r3 = null;
            r7 = Reflect.apply(r8, r9, [r7, r3, r3]);
          case 316:
            r0 = 0;
            if (r11 < r0) { block = 350; continue; }
            r18 = r5[2];
            r16 = r5[4];
            r8 = void 0;
            r19 = r8;
            r17 = r11;
            r7 = Reflect.construct(r10, [r18, r17, r16]);
            r8 = H.isObject(r7) ? r7 : r8;
            block = 369; continue;
          case 350:
            r18 = r5[2];
            r9 = void 0;
            r19 = r9;
            r7 = Reflect.construct(r10, [r18]);
            r8 = H.isObject(r7) ? r7 : r9;
          case 369:
            r5[5] = r8;
            r7 = make38196(r5);
            r8.ondata = r7;
            r8 = r5[1];
            r7 = r8.length;
            r4 = r0 < r7;
            r3 = false;
            r1 = 1;
            r0 = 0;
            if (!r4) { block = 439; continue; }
          case 407:
            r10 = r8[r0];
            r9 = r5[5];
            r7 = r9.push;
            r7 = Reflect.apply(r7, r9, [r10, r3]);
            r0 = r0 + r1;
            r7 = r8.length;
            if (r0 < r7) { block = 407; continue; }
          case 439:
            r6 = r6[0];
            r7 = r6.k;
            r8 = r7[0];
            r7 = r5[1];
            if (!(r8 == r7)) { block = 469; continue; }
            r7 = r6.c;
            if (r7) { block = 495; continue; }
          case 469:
            r9 = r5[5];
            r8 = r9.push;
            r7 = env.p.p;
            r7 = r7[37];
            r3 = true;
            r7 = Reflect.apply(r8, r9, [r7, r3]);
            block = 505; continue;
          case 495:
            r5 = r5[5];
            r6.d = r5;
          case 505:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F36342 · terminate
  function make36342(env) {
    return H.capture(function terminate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[5];
      if (r2) {
        r2 = r2.terminate;
        if (r2) {
          r2 = r1[5];
          r1 = r2.terminate;
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38196
  function make38196(env) {
    return H.capture(function fn38196(arg1, arg2, arg3) {
      const value = env[6];
      const get_ondata = value.ondata;
      Reflect.apply(get_ondata, value, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  return make1199(void 0);
};
